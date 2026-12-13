import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import {
	blockIdMarker,
	createReminder,
	findExistingReminder,
	findExistingReview,
	earliestReviewBatch,
	listEvents,
	loadCalendarAuth,
	nextReviewSlot,
	refreshAccessToken,
	reminderWindow,
	reviewMarker,
	scheduleReviewReminder,
	syncDueReminders,
	type CalendarAuth,
	type FetchImpl,
} from "../lib/calendar-bridge.ts";

interface RecordedCall {
	url: string;
	init?: { method?: string; headers?: Record<string, string>; body?: string };
}

function mockFetch(handler: (url: string, init?: RecordedCall["init"]) => { status: number; body: any }) {
	const calls: RecordedCall[] = [];
	const fetchImpl: FetchImpl = async (url, init) => {
		calls.push({ url, init });
		const r = handler(url, init);
		return {
			ok: r.status >= 200 && r.status < 300,
			status: r.status,
			json: async () => r.body,
			text: async () => (typeof r.body === "string" ? r.body : JSON.stringify(r.body)),
		};
	};
	return { calls, fetchImpl };
}

function fakeAuth(accessToken = "token-1", refreshed = "token-2"): CalendarAuth & { refreshes: number } {
	const auth = {
		accessToken,
		refreshes: 0,
		async refreshIfNeeded() {
			auth.refreshes++;
			auth.accessToken = refreshed;
			return refreshed;
		},
	};
	return auth;
}

const BLOCK = "quiz-" + "a".repeat(64);

test("listEvents GETs the events endpoint with the time window and returns items", async () => {
	const { calls, fetchImpl } = mockFetch(() => ({ status: 200, body: { items: [{ id: "evt-1" }, { id: "evt-2" }] } }));
	const events = await listEvents(
		{ calendarId: "primary", timeMin: "2026-01-01T00:00:00Z", timeMax: "2026-12-31T23:59:59Z" },
		{ fetchImpl, auth: fakeAuth() },
	);
	assert.equal(events.length, 2);
	assert.equal(calls.length, 1);
	assert.equal(calls[0].init?.method, "GET");
	assert.equal(calls[0].init?.headers?.Authorization, "Bearer token-1");
	assert.ok(calls[0].url.startsWith("https://www.googleapis.com/calendar/v3/calendars/primary/events?"));
	assert.ok(calls[0].url.includes("timeMin=2026-01-01"));
	assert.ok(calls[0].url.includes("singleEvents=true"));
});

test("findExistingReminder dedups on extendedProperties.private.piFsrsBlockId and on the description marker", async () => {
	const byProp = await findExistingReminder(BLOCK, {
		fetchImpl: mockFetch(() => ({
			status: 200,
			body: { items: [{ id: "evt-x", extendedProperties: { private: { piFsrsBlockId: BLOCK } } }] },
		})).fetchImpl,
		auth: fakeAuth(),
	});
	assert.equal(byProp?.id, "evt-x");

	const byMarker = await findExistingReminder(BLOCK, {
		fetchImpl: mockFetch(() => ({
			status: 200,
			body: { items: [{ id: "evt-y", description: `Révision\n${blockIdMarker(BLOCK)}` }] },
		})).fetchImpl,
		auth: fakeAuth(),
	});
	assert.equal(byMarker?.id, "evt-y");

	const none = await findExistingReminder(BLOCK, {
		fetchImpl: mockFetch(() => ({ status: 200, body: { items: [{ id: "evt-z", description: "unrelated" }] } })).fetchImpl,
		auth: fakeAuth(),
	});
	assert.equal(none, undefined);
});

test("createReminder POSTs the event with the block id in extendedProperties and description, 09:00–09:30 local", async () => {
	const { calls, fetchImpl } = mockFetch(() => ({ status: 200, body: { id: "evt-new" } }));
	const id = await createReminder(
		{ blockId: BLOCK, summary: "Révision FSRS — Algo", description: "Bloc dû.", at: "2026-12-03" },
		{ fetchImpl, auth: fakeAuth() },
	);
	assert.equal(id, "evt-new");
	assert.equal(calls.length, 1);
	assert.equal(calls[0].init?.method, "POST");
	assert.ok(calls[0].url.endsWith("/calendars/primary/events"));
	const payload = JSON.parse(calls[0].init!.body!);
	assert.equal(payload.summary, "Révision FSRS — Algo");
	assert.equal(payload.extendedProperties.private.piFsrsBlockId, BLOCK);
	assert.ok(payload.description.includes(blockIdMarker(BLOCK)));
	assert.equal(payload.start.dateTime, "2026-12-03T09:00:00");
	assert.equal(payload.end.dateTime, "2026-12-03T09:30:00");
	assert.ok(payload.start.timeZone);
});

test("reminderWindow gives a bare date 09:00 local and a full datetime a 30-minute duration", () => {
	const bare = reminderWindow("2026-12-03");
	assert.equal(bare.start.dateTime, "2026-12-03T09:00:00");
	assert.equal(bare.end.dateTime, "2026-12-03T09:30:00");
	const timed = reminderWindow("2026-12-03T14:00:00.000Z");
	assert.equal(timed.end.dateTime, "2026-12-03T14:30:00.000Z");
	assert.throws(() => reminderWindow("not-a-date"));
});

test("syncDueReminders skips blocks with an existing reminder and creates the rest", async () => {
	const existing = { id: "evt-old", extendedProperties: { private: { piFsrsBlockId: BLOCK } } };
	const { calls, fetchImpl } = mockFetch((url, init) => {
		if (init?.method === "POST") return { status: 200, body: { id: "evt-new" } };
		return { status: 200, body: { items: [existing] } };
	});
	const result = await syncDueReminders(
		[
			{ quizBlockId: BLOCK, concept: "Tri", next_review: "2026-12-01" },
			{ quizBlockId: "quiz-" + "b".repeat(64), concept: "Graphes", next_review: "2026-12-02" },
		],
		{ fetchImpl, auth: fakeAuth() },
	);
	assert.deepEqual(result, { created: 1, skipped: 1, errors: [] });
	const posts = calls.filter((c) => c.init?.method === "POST");
	assert.equal(posts.length, 1);
	assert.equal(JSON.parse(posts[0].init!.body!).extendedProperties.private.piFsrsBlockId, "quiz-" + "b".repeat(64));
});

test("syncDueReminders aggregates per-block errors without aborting the sync", async () => {
	const { fetchImpl } = mockFetch((url, init) => {
		if (init?.method === "POST") {
			const payload = JSON.parse(init.body!);
			if (payload.extendedProperties.private.piFsrsBlockId.endsWith("b".repeat(64))) {
				return { status: 500, body: "boom" };
			}
			return { status: 200, body: { id: "evt-ok" } };
		}
		return { status: 200, body: { items: [] } };
	});
	const result = await syncDueReminders(
		[
			{ quizBlockId: "quiz-" + "a".repeat(64), concept: "Tri", next_review: "2026-12-01" },
			{ quizBlockId: "quiz-" + "b".repeat(64), concept: "Graphes", next_review: "2026-12-02" },
		],
		{ fetchImpl, auth: fakeAuth() },
	);
	assert.equal(result.created, 1);
	assert.equal(result.skipped, 0);
	assert.equal(result.errors.length, 1);
	assert.ok(result.errors[0].includes("quiz-" + "b".repeat(64)));
	assert.ok(result.errors[0].includes("500"));
});

test("a 401 triggers one token refresh and retries with the new access token", async () => {
	const auth = fakeAuth();
	let sawFirst = false;
	const { calls, fetchImpl } = mockFetch((_url, init) => {
		if (init?.headers?.Authorization === "Bearer token-1" && !sawFirst) {
			sawFirst = true;
			return { status: 401, body: { error: "invalid_grant" } };
		}
		return { status: 200, body: { items: [] } };
	});
	const events = await listEvents(
		{ timeMin: "2026-01-01T00:00:00Z", timeMax: "2026-12-31T00:00:00Z" },
		{ fetchImpl, auth },
	);
	assert.deepEqual(events, []);
	assert.equal(auth.refreshes, 1);
	assert.equal(calls.length, 2);
	assert.equal(calls[1].init?.headers?.Authorization, "Bearer token-2");
});

test("refreshAccessToken POSTs grant_type=refresh_token to the oauth2 token endpoint", async () => {
	const { calls, fetchImpl } = mockFetch(() => ({ status: 200, body: { access_token: "fresh-token", expires_in: 3600 } }));
	const token = await refreshAccessToken(
		{ clientId: "cid", clientSecret: "csecret", refreshToken: "rtoken" },
		fetchImpl,
	);
	assert.equal(token, "fresh-token");
	assert.equal(calls.length, 1);
	assert.equal(calls[0].url, "https://oauth2.googleapis.com/token");
	assert.equal(calls[0].init?.method, "POST");
	const params = new URLSearchParams(calls[0].init!.body!);
	assert.equal(params.get("grant_type"), "refresh_token");
	assert.equal(params.get("client_id"), "cid");
	assert.equal(params.get("client_secret"), "csecret");
	assert.equal(params.get("refresh_token"), "rtoken");

	const failing = mockFetch(() => ({ status: 400, body: { error: "invalid_grant" } }));
	await assert.rejects(
		() => refreshAccessToken({ clientId: "cid", clientSecret: "csecret", refreshToken: "bad" }, failing.fetchImpl),
		/Token refresh failed \(HTTP 400\)/,
	);
});

test("loadCalendarAuth reads credentials from outside the repo and never persists refreshed tokens", async () => {
	const mcpConfigDir = await fs.mkdtemp(path.join(os.tmpdir(), "pi-cal-mcp-"));
	const tokenDir = await fs.mkdtemp(path.join(os.tmpdir(), "pi-cal-tok-"));
	try {
		await fs.writeFile(
			path.join(mcpConfigDir, "client_secret_123.apps.googleusercontent.com.json"),
			JSON.stringify({ installed: { client_id: "cid", client_secret: "csecret" } }),
		);
		const tokensPath = path.join(tokenDir, "tokens.json");
		// Expired token: forces the refresh path.
		await fs.writeFile(
			tokensPath,
			JSON.stringify({ access_token: "old-token", refresh_token: "rtoken", expiry_date: Date.now() - 1000 }),
		);

		const auth = loadCalendarAuth({ mcpConfigDir, tokenDir });
		assert.equal(auth.accessToken, "old-token");

		const { calls, fetchImpl } = mockFetch(() => ({ status: 200, body: { access_token: "new-token" } }));
		const token = await auth.refreshIfNeeded(fetchImpl);
		assert.equal(token, "new-token");
		assert.equal(calls[0].url, "https://oauth2.googleapis.com/token");
		// The MCP server owns tokens.json: the refreshed token must NOT be written back.
		const onDisk = JSON.parse(await fs.readFile(tokensPath, "utf8"));
		assert.equal(onDisk.access_token, "old-token");

		// A still-valid token is returned without any network call.
		await fs.writeFile(
			tokensPath,
			JSON.stringify({ access_token: "valid-token", refresh_token: "rtoken", expiry_date: Date.now() + 3_600_000 }),
		);
		const auth2 = loadCalendarAuth({ mcpConfigDir, tokenDir });
		const again = await auth2.refreshIfNeeded(fetchImpl);
		assert.equal(again, "valid-token");
		assert.equal(calls.length, 1, "no extra HTTP call for a valid token");

		await assert.rejects(async () => loadCalendarAuth({ mcpConfigDir, tokenDir: path.join(tokenDir, "missing") }), /tokens\.json/);
	} finally {
		await fs.rm(mcpConfigDir, { recursive: true, force: true });
		await fs.rm(tokenDir, { recursive: true, force: true });
	}
});

test("loadCalendarAuth unwraps the profile key (\"normal\") written by the MCP auth command", async () => {
	const mcpConfigDir = await fs.mkdtemp(path.join(os.tmpdir(), "pi-cal-mcp-"));
	const tokenDir = await fs.mkdtemp(path.join(os.tmpdir(), "pi-cal-tok-"));
	try {
		await fs.writeFile(
			path.join(mcpConfigDir, "client_secret_123.apps.googleusercontent.com.json"),
			JSON.stringify({ installed: { client_id: "cid", client_secret: "csecret" } }),
		);
		await fs.writeFile(
			path.join(tokenDir, "tokens.json"),
			JSON.stringify({
				normal: { access_token: "wrapped-token", refresh_token: "rtoken", expiry_date: Date.now() + 3_600_000 },
			}),
		);
		const auth = loadCalendarAuth({ mcpConfigDir, tokenDir });
		assert.equal(auth.accessToken, "wrapped-token");
		const { fetchImpl } = mockFetch(() => ({ status: 200, body: { access_token: "x" } }));
		assert.equal(await auth.refreshIfNeeded(fetchImpl), "wrapped-token", "valid wrapped token needs no refresh");
	} finally {
		await fs.rm(mcpConfigDir, { recursive: true, force: true });
		await fs.rm(tokenDir, { recursive: true, force: true });
	}
});

test("nextReviewSlot uses the review DATE at 09:00, never the raw timestamp", () => {
	const now = new Date(2026, 11, 1, 21, 0, 0); // Dec 1 2026, 21:00 local
	// next_review today at 18:25 -> slot today 09:00 has passed -> tomorrow 09:00
	assert.equal(nextReviewSlot("2026-12-01T18:25:00.000Z", now), "2026-12-02");
	// An overdue card still gets a future reminder, not another past slot.
	assert.equal(nextReviewSlot("2026-11-28T18:25:00.000Z", now), "2026-12-02");
	// next_review today at 08:00, now 07:30 -> today 09:00 is still future
	assert.equal(nextReviewSlot("2026-12-01T08:00:00", new Date(2026, 11, 1, 7, 30, 0)), "2026-12-01");
	// An overdue card before today's reminder slot can still be scheduled today.
	assert.equal(nextReviewSlot("2026-11-28T18:25:00.000Z", new Date(2026, 11, 1, 7, 30, 0)), "2026-12-01");
	// next_review in the future -> its date at 09:00
	assert.equal(nextReviewSlot("2026-12-09T18:03:17.590Z", now), "2026-12-09");
	assert.throws(() => nextReviewSlot("not-a-date", now), /Invalid next_review/);
});

test("earliestReviewBatch selects the earliest future reminder slot, not only already-due cards", () => {
	const now = new Date(2026, 11, 1, 7, 30, 0);
	const batch = earliestReviewBatch([
		{ quizBlockId: "card-later", concept: "Graphes", next_review: "2026-12-02T14:00:00" },
		{ quizBlockId: "card-first-a", concept: "Tri", next_review: "2026-12-01T11:00:00" },
		{ quizBlockId: "card-first-b", concept: "Files", next_review: "2026-12-01T13:00:00" },
	], now);
	assert.deepEqual(batch, {
		at: "2026-12-01",
		nextReview: "2026-12-01T11:00:00",
		dueCount: 2,
		concepts: ["Tri", "Files"],
	});
	assert.equal(earliestReviewBatch([], now), null);
});

test("reviewMarker is stable per subject+date", () => {
	assert.equal(reviewMarker("ArchitectureReseauxTCPIP", "2026-12-02"), "pi-fsrs-review:ArchitectureReseauxTCPIP:2026-12-02");
});

test("scheduleReviewReminder creates ONE event at 09:00 with the review marker and dedups", async () => {
	const now = new Date(2026, 11, 1, 21, 0, 0);
	const realNow = Date.now;
	Date.now = () => now.getTime();
	try {
		const { calls, fetchImpl } = mockFetch((url, init) => {
			if (init?.method === "GET") return { status: 200, body: { items: [] } };
			if (init?.method === "POST") return { status: 200, body: { id: "evt-review-1" } };
			return { status: 404, body: {} };
		});
		const deps = { fetchImpl, auth: fakeAuth(), now };
		const result = await scheduleReviewReminder(
			{ subject: "ArchitectureReseauxTCPIP", nextReview: "2026-12-01T18:25:00.000Z", dueCount: 7, concepts: ["Modèle OSI"] },
			deps,
		);
		assert.deepEqual(result, { created: true, eventId: "evt-review-1", at: "2026-12-02" });
		const post = calls.find((c) => c.init?.method === "POST")!;
		const body = JSON.parse(String(post.init?.body));
		assert.equal(body.summary, "Révision ArchitectureReseauxTCPIP — 7 bloc(s) de quiz dus");
		assert.equal(body.start.dateTime, "2026-12-02T09:00:00");
		assert.equal(body.extendedProperties.private.piFsrsReview, "pi-fsrs-review:ArchitectureReseauxTCPIP:2026-12-02");
		assert.ok(body.description.includes("pi-fsrs-review:ArchitectureReseauxTCPIP:2026-12-02"));

		// Second call on the same subject+date: the GET now returns the existing event -> skipped, no POST.
		const { calls: calls2, fetchImpl: fetch2 } = mockFetch((url, init) => {
			if (init?.method === "GET") {
				return {
					status: 200,
					body: {
						items: [{
							id: "evt-review-1",
							summary: body.summary,
							description: body.description,
							extendedProperties: { private: { piFsrsReview: body.extendedProperties.private.piFsrsReview } },
						}],
					},
				};
			}
			return { status: 200, body: { id: "evt-dup" } };
		});
		const again = await scheduleReviewReminder(
			{ subject: "ArchitectureReseauxTCPIP", nextReview: "2026-12-01T19:00:00.000Z", dueCount: 7 },
			{ fetchImpl: fetch2, auth: fakeAuth(), now },
		);
		assert.equal(again.created, false);
		assert.equal(again.skipped, true);
		assert.equal(again.eventId, "evt-review-1");
		assert.equal(calls2.filter((c) => c.init?.method === "POST").length, 0, "no duplicate event created");
	} finally {
		Date.now = realNow;
	}
});

test("scheduleReviewReminder moves the existing subject reminder when the earliest review date changes", async () => {
	const now = new Date(2026, 11, 1, 7, 30, 0);
	const oldDate = "2026-12-02";
	const oldMarker = reviewMarker("Networks", oldDate);
	const existing = {
		id: "existing-review",
		summary: "Révision Networks",
		description: `old details\n${oldMarker}`,
		extendedProperties: { private: { piFsrsReview: oldMarker } },
	};
	const { calls, fetchImpl } = mockFetch((_url, init) => {
		if (init?.method === "GET") return { status: 200, body: { items: [existing] } };
		if (init?.method === "PATCH") return { status: 200, body: { id: "existing-review" } };
		if (init?.method === "POST") return { status: 200, body: { id: "unexpected-duplicate" } };
		return { status: 404, body: {} };
	});

	const result = await scheduleReviewReminder(
		{ subject: "Networks", nextReview: "2026-12-04T10:00:00", dueCount: 2, concepts: ["IPv4"] },
		{ fetchImpl, auth: fakeAuth(), now },
	);
	assert.deepEqual(result, { created: false, updated: true, eventId: "existing-review", at: "2026-12-04" });
	const patch = calls.find((call) => call.init?.method === "PATCH");
	assert.ok(patch);
	assert.ok(patch.url.endsWith("/events/existing-review"));
	const payload = JSON.parse(String(patch.init?.body));
	assert.equal(payload.start.dateTime, "2026-12-04T09:00:00");
	assert.equal(payload.extendedProperties.private.piFsrsReview, reviewMarker("Networks", "2026-12-04"));
	assert.equal(calls.filter((call) => call.init?.method === "POST").length, 0);
});

test("findExistingReview matches by extendedProperty or description marker", async () => {
	const { fetchImpl } = mockFetch(() => ({
		status: 200,
		body: {
			items: [
				{ id: "a", extendedProperties: { private: { piFsrsReview: reviewMarker("X", "2026-12-02") } } },
				{ id: "b", description: `note\n${reviewMarker("X", "2026-12-03")}` },
			],
		},
	}));
	const deps = { fetchImpl, auth: fakeAuth() };
	assert.equal((await findExistingReview("X", "2026-12-02", deps))?.id, "a");
	assert.equal((await findExistingReview("X", "2026-12-03", deps))?.id, "b");
	assert.equal(await findExistingReview("X", "2026-12-04", deps), undefined);
});
