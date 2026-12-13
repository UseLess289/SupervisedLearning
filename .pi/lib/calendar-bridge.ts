/**
 * calendar-bridge — Google Calendar REST API v3 client for FSRS review reminders.
 *
 * Pi extensions cannot call MCP tools as functions, so this lib talks to the
 * Calendar REST API directly using the same OAuth credentials the configured
 * google-calendar MCP server owns:
 *   - client_secret_*.json in ~/.config/pi-mcp/
 *   - tokens.json in ~/.config/google-calendar-mcp/
 * Both live OUTSIDE the repo and are never copied into it. Refreshed tokens
 * are kept in memory only; the MCP server owns the tokens.json file.
 *
 * The lib is env-free: the PI_CALENDAR=0 switch is checked by the extension.
 * All HTTP goes through an injectable fetchImpl so tests need no network.
 */

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

export const CALENDAR_API_BASE = "https://www.googleapis.com/calendar/v3";
export const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";

/** Marker written into every reminder's description so dedup works even if extendedProperties are stripped. */
export function blockIdMarker(blockId: string): string {
	return `pi-fsrs:${blockId}`;
}

const DEFAULT_START_TIME = "09:00";
const REMINDER_DURATION_MINUTES = 30;

export interface FetchResponse {
	ok: boolean;
	status: number;
	json: () => Promise<any>;
	text: () => Promise<string>;
}

export type FetchImpl = (
	url: string,
	init?: { method?: string; headers?: Record<string, string>; body?: string },
) => Promise<FetchResponse>;

export interface CalendarAuth {
	accessToken: string;
	/** Returns a valid access token, refreshing via the OAuth token endpoint when expired. Never persists the new token. */
	refreshIfNeeded: (fetchImpl?: FetchImpl) => Promise<string>;
}

export interface CalendarEvent {
	id?: string;
	summary?: string;
	description?: string;
	start?: { date?: string; dateTime?: string; timeZone?: string };
	end?: { date?: string; dateTime?: string; timeZone?: string };
	extendedProperties?: { private?: Record<string, string>; shared?: Record<string, string> };
}

// --- Credentials -----------------------------------------------------------

export interface CalendarAuthDirs {
	/** Directory holding client_secret_*.json (default ~/.config/pi-mcp). */
	mcpConfigDir?: string;
	/** Directory holding tokens.json (default ~/.config/google-calendar-mcp). */
	tokenDir?: string;
}

/** Exchange a refresh token for a fresh access token. In-memory result only. */
export async function refreshAccessToken(
	creds: { clientId: string; clientSecret: string; refreshToken: string },
	fetchImpl: FetchImpl = fetch as unknown as FetchImpl,
): Promise<string> {
	const body = new URLSearchParams({
		client_id: creds.clientId,
		client_secret: creds.clientSecret,
		refresh_token: creds.refreshToken,
		grant_type: "refresh_token",
	}).toString();
	const res = await fetchImpl(OAUTH_TOKEN_URL, {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body,
	});
	if (!res.ok) {
		throw new Error(`Token refresh failed (HTTP ${res.status}): ${(await res.text()).slice(0, 300)}`);
	}
	const data = await res.json();
	if (typeof data?.access_token !== "string" || !data.access_token) {
		throw new Error("Token refresh response contained no access_token.");
	}
	return data.access_token;
}

/**
 * Load the configured Google OAuth credentials from outside the repo and
 * return an auth handle. Throws a clear error when the files are missing or
 * malformed.
 */
export function loadCalendarAuth(configDirs: CalendarAuthDirs = {}): CalendarAuth {
	const home = os.homedir();
	const mcpConfigDir = configDirs.mcpConfigDir ?? path.join(home, ".config", "pi-mcp");
	const tokenDir = configDirs.tokenDir ?? path.join(home, ".config", "google-calendar-mcp");

	let secretFile: string | undefined;
	try {
		secretFile = fs.readdirSync(mcpConfigDir).find((f) => f.startsWith("client_secret_") && f.endsWith(".json"));
	} catch {
		// handled by the check below
	}
	if (!secretFile) {
		throw new Error(`No client_secret_*.json found in ${mcpConfigDir}; run the google-calendar MCP auth first.`);
	}
	const secret = JSON.parse(fs.readFileSync(path.join(mcpConfigDir, secretFile), "utf8"));
	const installed = secret.installed ?? secret.web;
	if (!installed?.client_id || !installed?.client_secret) {
		throw new Error(`The client secret file ${secretFile} has neither installed nor web client_id/client_secret.`);
	}

	const tokenPath = path.join(tokenDir, "tokens.json");
	if (!fs.existsSync(tokenPath)) {
		throw new Error(`No tokens.json in ${tokenDir}; run the google-calendar MCP auth first.`);
	}
	const rawTokens = JSON.parse(fs.readFileSync(tokenPath, "utf8"));
	// The @cocal/google-calendar-mcp auth command wraps the token set in a
	// profile key ("normal"); accept both wrapped and flat shapes.
	const tokens = rawTokens?.normal && typeof rawTokens.normal === "object" ? rawTokens.normal : rawTokens;
	if (typeof tokens?.access_token !== "string" || !tokens.access_token || typeof tokens?.refresh_token !== "string" || !tokens.refresh_token) {
		throw new Error(`tokens.json in ${tokenDir} lacks access_token/refresh_token; re-run the google-calendar MCP auth.`);
	}

	const auth: CalendarAuth = {
		accessToken: tokens.access_token,
		async refreshIfNeeded(fetchImpl = fetch as unknown as FetchImpl) {
			const expiry = typeof tokens.expiry_date === "number" ? tokens.expiry_date : 0;
			if (expiry - 60_000 > Date.now()) return auth.accessToken;
			const refreshed = await refreshAccessToken(
				{ clientId: installed.client_id, clientSecret: installed.client_secret, refreshToken: tokens.refresh_token },
				fetchImpl,
			);
			// In memory only — the MCP server owns tokens.json.
			auth.accessToken = refreshed;
			return refreshed;
		},
	};
	return auth;
}

// --- HTTP helper -----------------------------------------------------------

async function calendarRequest(
	pathname: string,
	init: { method?: string; headers?: Record<string, string>; body?: string },
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth },
): Promise<any> {
	const url = `${CALENDAR_API_BASE}${pathname}`;
	const doFetch = (token: string) =>
		deps.fetchImpl(url, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } });
	let res = await doFetch(deps.auth.accessToken);
	if (res.status === 401) {
		const token = await deps.auth.refreshIfNeeded(deps.fetchImpl);
		res = await doFetch(token);
	}
	if (!res.ok) {
		throw new Error(`Calendar API ${init.method ?? "GET"} ${pathname} failed (HTTP ${res.status}): ${(await res.text()).slice(0, 300)}`);
	}
	return res.json();
}

// --- Events ----------------------------------------------------------------

/** GET /calendar/v3/calendars/{calendarId}/events within [timeMin, timeMax]. */
export async function listEvents(
	args: { calendarId?: string; timeMin: string; timeMax: string; maxResults?: number },
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth },
): Promise<CalendarEvent[]> {
	const calendarId = args.calendarId ?? "primary";
	const params = new URLSearchParams({
		timeMin: args.timeMin,
		timeMax: args.timeMax,
		singleEvents: "true",
		orderBy: "startTime",
		maxResults: String(args.maxResults ?? 250),
	});
	const data = await calendarRequest(
		`/calendars/${encodeURIComponent(calendarId)}/events?${params.toString()}`,
		{ method: "GET" },
		deps,
	);
	return Array.isArray(data?.items) ? (data.items as CalendarEvent[]) : [];
}

/** Find an existing pi reminder for a quiz block, by extendedProperty or description marker. */
export async function findExistingReminder(
	blockId: string,
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth; calendarId?: string },
): Promise<CalendarEvent | undefined> {
	const now = new Date();
	const timeMin = new Date(now.getFullYear() - 1, 0, 1).toISOString();
	const timeMax = new Date(now.getFullYear() + 5, 0, 1).toISOString();
	const events = await listEvents({ calendarId: deps.calendarId ?? "primary", timeMin, timeMax, maxResults: 2500 }, deps);
	const marker = blockIdMarker(blockId);
	return events.find(
		(event) =>
			event.extendedProperties?.private?.piFsrsBlockId === blockId ||
			(typeof event.description === "string" && event.description.includes(marker)),
	);
}

export interface ReminderInput {
	blockId: string;
	summary: string;
	description?: string;
	/** "YYYY-MM-DD" (timed at 09:00 local for 30 min) or a full ISO datetime. */
	at: string;
}

function localDateTime(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/** Reminder window: a bare date becomes 09:00–09:30 local; a full datetime gets +30 min. */
export function reminderWindow(at: string): { start: { dateTime: string; timeZone: string }; end: { dateTime: string; timeZone: string } } {
	const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
	if (/^\d{4}-\d{2}-\d{2}$/.test(at)) {
		const startMs = new Date(`${at}T${DEFAULT_START_TIME}:00`).getTime();
		return {
			start: { dateTime: `${at}T${DEFAULT_START_TIME}:00`, timeZone },
			end: { dateTime: localDateTime(new Date(startMs + REMINDER_DURATION_MINUTES * 60_000)), timeZone },
		};
	}
	const startMs = Date.parse(at);
	if (Number.isNaN(startMs)) throw new Error(`Invalid reminder date: ${at}`);
	return {
		start: { dateTime: at, timeZone },
		end: { dateTime: new Date(startMs + REMINDER_DURATION_MINUTES * 60_000).toISOString(), timeZone },
	};
}

/** POST /calendar/v3/calendars/{calendarId}/events — create one reminder; returns the event id. */
export async function createReminder(
	reminder: ReminderInput,
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth; calendarId?: string },
): Promise<string> {
	const calendarId = deps.calendarId ?? "primary";
	const window = reminderWindow(reminder.at);
	const event = {
		summary: reminder.summary,
		description: [reminder.description, blockIdMarker(reminder.blockId)].filter(Boolean).join("\n\n"),
		start: window.start,
		end: window.end,
		extendedProperties: { private: { piFsrsBlockId: reminder.blockId } },
	};
	const created = await calendarRequest(
		`/calendars/${encodeURIComponent(calendarId)}/events`,
		{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(event) },
		deps,
	);
	if (typeof created?.id !== "string" || !created.id) {
		throw new Error("Calendar create-event response contained no event id.");
	}
	return created.id as string;
}

// --- Session review reminder ------------------------------------------------

/** Dedup marker for the single per-session review reminder. */
export function reviewMarker(subject: string, date: string): string {
	return `pi-fsrs-review:${subject}:${date}`;
}

function pad2(n: number): string {
	return String(n).padStart(2, "0");
}

/**
 * Pick the reminder slot for a next_review: the review DATE at 09:00 local
 * (never the raw timestamp — a next_review of today 18:25 would schedule the
 * event in the past). If that slot has already passed, use tomorrow 09:00 so
 * the reminder is always a visible future event. Returns a bare "YYYY-MM-DD".
 */
export function nextReviewSlot(nextReview: string, now: Date = new Date()): string {
	const parsed = Date.parse(nextReview);
	if (Number.isNaN(parsed)) throw new Error(`Invalid next_review: ${nextReview}`);
	const d = new Date(parsed);
	let slot = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, 0, 0, 0);
	const todaySlot = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 0, 0, 0);
	if (slot.getTime() < todaySlot.getTime()) slot = todaySlot;
	if (slot.getTime() <= now.getTime()) {
		slot = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 9, 0, 0, 0);
	}
	return `${slot.getFullYear()}-${pad2(slot.getMonth() + 1)}-${pad2(slot.getDate())}`;
}

export interface ReviewReminderInput {
	subject: string;
	/** Earliest next_review among the subject's due blocks (ISO datetime). */
	nextReview: string;
	/** How many quiz blocks are due; listed in the event description. */
	dueCount: number;
	concepts?: string[];
}

export interface ReviewReminderResult {
	created: boolean;
	updated?: boolean;
	eventId?: string;
	at: string;
	skipped?: boolean;
}

/** Find an existing session review reminder for subject+date (dedup). */
export async function findExistingReview(
	subject: string,
	date: string,
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth; calendarId?: string; now?: Date },
): Promise<CalendarEvent | undefined> {
	const now = deps.now ?? new Date();
	const timeMin = new Date(now.getFullYear() - 1, 0, 1).toISOString();
	const timeMax = new Date(now.getFullYear() + 5, 0, 1).toISOString();
	const events = await listEvents({ calendarId: deps.calendarId ?? "primary", timeMin, timeMax, maxResults: 2500 }, deps);
	const marker = reviewMarker(subject, date);
	return events.find(
		(event) =>
			event.extendedProperties?.private?.piFsrsReview === marker ||
			(typeof event.description === "string" && event.description.includes(marker)),
	);
}

/** Find the current reminder for a subject, regardless of its previous scheduled date. */
export async function findExistingReviewForSubject(
	subject: string,
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth; calendarId?: string; now?: Date },
): Promise<CalendarEvent | undefined> {
	const now = deps.now ?? new Date();
	const timeMin = new Date(now.getFullYear() - 1, 0, 1).toISOString();
	const timeMax = new Date(now.getFullYear() + 5, 0, 1).toISOString();
	const events = await listEvents({ calendarId: deps.calendarId ?? "primary", timeMin, timeMax, maxResults: 2500 }, deps);
	const prefix = `pi-fsrs-review:${subject}:`;
	return events.find((event) =>
		(typeof event.extendedProperties?.private?.piFsrsReview === "string" &&
			event.extendedProperties.private.piFsrsReview.startsWith(prefix)) ||
		(typeof event.description === "string" && event.description.includes(prefix)),
	);
}

/**
 * Create ONE review reminder for a whole lesson: scheduled at the earliest
 * next_review date, 09:00 local (or tomorrow 09:00 if that slot has passed).
 * A subject keeps one reminder: an existing event is skipped for the same
 * date or moved when the earliest review date changes.
 */
export async function scheduleReviewReminder(
	input: ReviewReminderInput,
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth; calendarId?: string; now?: Date },
): Promise<ReviewReminderResult> {
	const calendarId = deps.calendarId ?? "primary";
	const at = nextReviewSlot(input.nextReview, deps.now);
	const existing = await findExistingReviewForSubject(input.subject, deps);
	const concepts = (input.concepts ?? []).filter((c) => c.trim()).slice(0, 10);
	const marker = reviewMarker(input.subject, at);
	const event = {
		summary: `Révision ${input.subject} — ${input.dueCount} bloc(s) de quiz dus`,
		description: [
			`Prochaine révision FSRS pour ${input.subject} (next_review : ${input.nextReview}).`,
			concepts.length ? `Concepts concernés : ${concepts.join(", ")}.` : "",
			marker,
		].filter(Boolean).join("\n"),
		start: reminderWindow(at).start,
		end: reminderWindow(at).end,
		extendedProperties: { private: { piFsrsReview: marker } },
	};
	if (existing) {
		const previousMarker = existing.extendedProperties?.private?.piFsrsReview ??
			(typeof existing.description === "string" ? /pi-fsrs-review:[^\s]+/.exec(existing.description)?.[0] : undefined);
		if (previousMarker === marker) {
			return { created: false, skipped: true, eventId: existing.id, at };
		}
		if (!existing.id) throw new Error(`Existing review reminder for ${input.subject} has no event ID and cannot be updated.`);
		await calendarRequest(
			`/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(existing.id)}`,
			{ method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(event) },
			deps,
		);
		return { created: false, updated: true, eventId: existing.id, at };
	}
	const created = await calendarRequest(
		`/calendars/${encodeURIComponent(calendarId)}/events`,
		{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(event) },
		deps,
	);
	if (typeof created?.id !== "string" || !created.id) {
		throw new Error("Calendar create-event response contained no event id.");
	}
	return { created: true, eventId: created.id, at };
}

// --- Sync ------------------------------------------------------------------

export interface DueBlock {
	quizBlockId: string;
	concept?: string;
	next_review: string;
}

export interface ReviewBatch {
	at: string;
	nextReview: string;
	dueCount: number;
	concepts: string[];
}

/** Group cards by their next visible reminder slot and select the earliest future slot. */
export function earliestReviewBatch(blocks: DueBlock[], now: Date = new Date()): ReviewBatch | null {
	if (blocks.length === 0) return null;
	const slots = blocks.map((block) => ({ block, at: nextReviewSlot(block.next_review, now) }));
	const at = slots.map((slot) => slot.at).sort()[0];
	const batch = slots.filter((slot) => slot.at === at).map((slot) => slot.block);
	const nextReview = batch.map((block) => block.next_review).sort((a, b) => Date.parse(a) - Date.parse(b))[0];
	return {
		at,
		nextReview,
		dueCount: batch.length,
		concepts: [...new Set(batch.map((block) => block.concept).filter((concept): concept is string => Boolean(concept)))],
	};
}

export interface SyncResult {
	created: number;
	skipped: number;
	errors: string[];
}

/**
 * One deduplicated reminder per FSRS-due quiz block: blocks that already have
 * a reminder (matched by block id) are skipped, the rest get one created.
 * Per-block failures are collected in errors and never abort the sync.
 */
export async function syncDueReminders(
	dueBlocks: DueBlock[],
	deps: { fetchImpl: FetchImpl; auth: CalendarAuth; calendarId?: string },
): Promise<SyncResult> {
	const result: SyncResult = { created: 0, skipped: 0, errors: [] };
	for (const block of dueBlocks) {
		try {
			const existing = await findExistingReminder(block.quizBlockId, deps);
			if (existing) {
				result.skipped++;
				continue;
			}
			await createReminder(
				{
					blockId: block.quizBlockId,
					summary: `Révision FSRS — ${block.concept?.trim() || block.quizBlockId}`,
					description: `Bloc de quiz dû à réviser (next_review : ${block.next_review}).`,
					at: block.next_review,
				},
				deps,
			);
			result.created++;
		} catch (err) {
			result.errors.push(`${block.quizBlockId}: ${err instanceof Error ? err.message : String(err)}`);
		}
	}
	return result;
}
