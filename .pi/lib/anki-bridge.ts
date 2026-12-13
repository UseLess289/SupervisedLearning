/**
 * anki-bridge — pure/testable bridge to Anki via the AnkiMCP addon.
 *
 * Two localhost-only transports are supported, auto-detected:
 *   - "mcp": the AnkiMCP addon's embedded MCP streamable-HTTP server
 *     (anki-mcp, default http://127.0.0.1:3141) — JSON-RPC 2.0 tools/call with
 *     `Accept: application/json, text/event-stream`, SSE-framed responses.
 *   - "ankiconnect": a classic AnkiConnect API (default http://127.0.0.1:8765)
 *     — {"action", "version", "params"} envelopes.
 * Candidate URLs: PI_ANKI_URL first, then 8765, then 3141. Every function
 * takes an optional fetchImpl so tests run with Anki closed.
 */

import * as fs from "node:fs/promises";
import * as path from "node:path";

export const ANKI_CONNECT_URL = "http://127.0.0.1:8765";
export const ANKI_MCP_URL = "http://127.0.0.1:3141";

export type FetchImpl = typeof fetch;
export type AnkiTransport = "ankiconnect" | "mcp";

export interface AnkiEndpoint {
	url: string;
	transport: AnkiTransport;
}

export interface AnkiCardInput {
	deck: string;
	front: string;
	back: string;
	tags: string[];
	quizBlockId?: string;
}

export interface CardSpec {
	front: string;
	back: string;
	tags?: string[];
	quizBlockId?: string;
}

export interface CreateCardsInput {
	subject: string;
	cards: CardSpec[];
}

export interface CreateCardsOptions {
	fetchImpl?: FetchImpl;
	now?: Date;
	vaultRoot?: string;
	endpoint?: AnkiEndpoint; // resolved once by createCards when omitted
}

export interface CreateCardsResult {
	mode: "anki" | "tsv";
	transport?: AnkiTransport;
	deck?: string;
	file?: string;
	created: number;
	errors: string[];
}

interface JsonRpcResponse<T = unknown> {
	jsonrpc?: string;
	id?: number | string;
	result?: T;
	error?: { code?: number; message?: string } | string | null;
}

/** Accept "AlgorithmiqueParallele" or "S7/AlgorithmiqueParallele" -> "AlgorithmiqueParallele". */
export function normalizeSubject(subject: string): string {
	const trimmed = subject.trim().replace(/\/+$/, "");
	const name = trimmed.split("/").filter(Boolean).pop() ?? "";
	if (!name) throw new Error(`Invalid subject: ${JSON.stringify(subject)}`);
	return name;
}

/** Parent deck under which every subject deck nests (Anki "::" hierarchy). */
export function ankiDeckRoot(): string {
	return process.env.PI_ANKI_DECK_ROOT?.trim() || "Cours";
}

/** Full deck name for a subject, e.g. "Cours::ArchitectureReseauxTCPIP". */
export function deckForSubject(subject: string): string {
	return `${ankiDeckRoot()}::${normalizeSubject(subject)}`;
}

/** Candidate Anki endpoint URLs, PI_ANKI_URL first. */
export function ankiCandidateUrls(): string[] {
	const fromEnv = process.env.PI_ANKI_URL?.trim();
	return [...new Set([fromEnv, ANKI_CONNECT_URL, ANKI_MCP_URL].filter((u): u is string => Boolean(u)))];
}

/** Parse the JSON payload(s) out of an SSE-framed MCP response body. */
export function parseSseData(body: string): unknown[] {
	const payloads: unknown[] = [];
	for (const line of body.split(/\r?\n/)) {
		if (!line.startsWith("data:")) continue;
		const raw = line.slice(5).trim();
		if (!raw) continue;
		try {
			payloads.push(JSON.parse(raw));
		} catch {
			// ignore non-JSON data lines (e.g. keepalive comments)
		}
	}
	return payloads;
}

function withTimeout(timeoutMs: number): { signal: AbortSignal; cancel: () => void } {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	return { signal: controller.signal, cancel: () => clearTimeout(timer) };
}

/** One MCP JSON-RPC call against a streamable-HTTP endpoint. Returns the `result`. */
export async function mcpRpc<T = unknown>(
	url: string,
	method: string,
	params: Record<string, unknown> | undefined,
	fetchImpl: FetchImpl = fetch,
	timeoutMs = 8000,
	id = 1,
): Promise<T> {
	const { signal, cancel } = withTimeout(timeoutMs);
	try {
		const response = await fetchImpl(url, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json, text/event-stream",
			},
			body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
			signal,
		});
		const text = await response.text();
		if (!response.ok) throw new Error(`MCP endpoint answered HTTP ${response.status}: ${text.slice(0, 200)}`);
		const payloads = parseSseData(text);
		// Some servers answer plain JSON instead of SSE.
		if (payloads.length === 0) {
			try {
				payloads.push(JSON.parse(text));
			} catch {
				throw new Error(`MCP endpoint returned a non-JSON body: ${text.slice(0, 200)}`);
			}
		}
		const message = payloads.map((p) => p as JsonRpcResponse<T>).find((p) => p && (p.result !== undefined || p.error !== undefined && p.error !== null));
		if (!message) throw new Error("MCP endpoint returned no JSON-RPC message.");
		if (message.error) {
			throw new Error(`MCP error: ${typeof message.error === "string" ? message.error : message.error.message ?? JSON.stringify(message.error)}`);
		}
		return message.result as T;
	} finally {
		cancel();
	}
}

/** Invoke an MCP tool and unwrap its content (text is often a JSON string). */
export async function mcpTool<T = unknown>(
	url: string,
	name: string,
	args: Record<string, unknown>,
	fetchImpl: FetchImpl = fetch,
	timeoutMs = 8000,
): Promise<T> {
	const result = await mcpRpc<any>(url, "tools/call", { name, arguments: args }, fetchImpl, timeoutMs);
	if (result?.isError) {
		const text = result.content?.[0]?.text ?? JSON.stringify(result);
		throw new Error(`AnkiMCP tool ${name} failed: ${String(text).slice(0, 300)}`);
	}
	if (result?.structuredContent !== undefined) return result.structuredContent as T;
	const text = result?.content?.[0]?.text;
	if (typeof text === "string") {
		try {
			return JSON.parse(text) as T;
		} catch {
			return text as unknown as T;
		}
	}
	return result as T;
}

/** POST a classic AnkiConnect request {"action", "version", "params"}. */
export async function ankiRpc<T = unknown>(
	action: string,
	params: Record<string, unknown> = {},
	fetchImpl: FetchImpl = fetch,
	timeoutMs = 5000,
	url = ANKI_CONNECT_URL,
): Promise<T> {
	const { signal, cancel } = withTimeout(timeoutMs);
	try {
		const response = await fetchImpl(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ action, version: 6, params }),
			signal,
		});
		if (!response.ok) throw new Error(`AnkiConnect answered HTTP ${response.status}`);
		const payload = (await response.json()) as { result?: T; error?: string | null };
		if (payload.error) throw new Error(`AnkiConnect error: ${payload.error}`);
		return payload.result as T;
	} finally {
		cancel();
	}
}

/** Probe one URL: MCP first (AnkiMCP addon), then classic AnkiConnect. */
export async function probeAnkiEndpoint(url: string, fetchImpl: FetchImpl = fetch): Promise<AnkiEndpoint | null> {
	try {
		const init = await mcpRpc<any>(url, "initialize", {
			protocolVersion: "2025-03-26",
			capabilities: {},
			clientInfo: { name: "pi-anki-bridge", version: "1.0" },
		}, fetchImpl, 3000, 0);
		if (init?.serverInfo) return { url, transport: "mcp" };
	} catch {
		// not an MCP endpoint — fall through to AnkiConnect
	}
	try {
		const version = await ankiRpc<number>("version", {}, fetchImpl, 1500, url);
		if (typeof version === "number" && version > 0) return { url, transport: "ankiconnect" };
	} catch {
		// not reachable
	}
	return null;
}

/** Find a live Anki endpoint across the candidate URLs; null when Anki is closed. */
export async function resolveAnkiEndpoint(fetchImpl: FetchImpl = fetch): Promise<AnkiEndpoint | null> {
	for (const url of ankiCandidateUrls()) {
		const endpoint = await probeAnkiEndpoint(url, fetchImpl);
		if (endpoint) return endpoint;
	}
	return null;
}

export async function isAnkiAvailable(fetchImpl: FetchImpl = fetch): Promise<boolean> {
	return (await resolveAnkiEndpoint(fetchImpl)) !== null;
}

interface McpToolResult {
	note_id?: number;
	noteId?: number;
	id?: number;
	[key: string]: unknown;
}

/** A 2-field note model discovered in the user's Anki (locale-independent). */
export interface AnkiModel {
	modelName: string;
	frontField: string;
	backField: string;
}

async function listModelNames(endpoint: AnkiEndpoint, fetchImpl: FetchImpl): Promise<string[]> {
	if (endpoint.transport === "mcp") {
		const result = await mcpTool<any>(endpoint.url, "model_names", {}, fetchImpl);
		return result?.modelNames ?? result?.model_names ?? [];
	}
	return await ankiRpc<string[]>("modelNames", {}, fetchImpl, 5000, endpoint.url);
}

async function modelFieldNames(endpoint: AnkiEndpoint, fetchImpl: FetchImpl, modelName: string): Promise<string[]> {
	if (endpoint.transport === "mcp") {
		const result = await mcpTool<any>(endpoint.url, "model_field_names", { model_name: modelName }, fetchImpl);
		return result?.field_names ?? result?.fieldNames ?? [];
	}
	return await ankiRpc<string[]>("modelFieldNames", { modelName }, fetchImpl, 5000, endpoint.url);
}

/**
 * Find a basic 2-field note model, independent of the Anki UI locale: prefer
 * "Basic" / "Basic-*", then localized names ("Basique", "Classique", …), then
 * any model with at least two fields. Front/back map to the first two fields.
 */
export async function resolveBasicModel(endpoint: AnkiEndpoint, fetchImpl: FetchImpl = fetch): Promise<AnkiModel> {
	const names = await listModelNames(endpoint, fetchImpl);
	if (!Array.isArray(names) || names.length === 0) throw new Error("Anki returned no note models.");
	const preferred = [
		...names.filter((n) => typeof n === "string" && n === "Basic"),
		...names.filter((n) => typeof n === "string" && /^basic/i.test(n) && n !== "Basic"),
		...names.filter((n) => typeof n === "string" && /basique|classique/i.test(n)),
		...names,
	];
	for (const name of [...new Set(preferred)]) {
		try {
			const fields = await modelFieldNames(endpoint, fetchImpl, name);
			if (Array.isArray(fields) && fields.length >= 2) {
				return { modelName: name, frontField: fields[0], backField: fields[1] };
			}
		} catch {
			// try the next candidate model
		}
	}
	throw new Error("No two-field note model found in Anki; cannot create cards.");
}

/**
 * Add one atomic card. Transport-aware: MCP add_note (anki-mcp) or
 * AnkiConnect addNote. Throws unless the card was actually created, so a
 * failed add is never mistaken for success.
 */
export async function addCard(
	card: AnkiCardInput,
	fetchImpl: FetchImpl = fetch,
	endpoint: AnkiEndpoint = { url: ANKI_CONNECT_URL, transport: "ankiconnect" },
	model: AnkiModel = { modelName: "Basic", frontField: "Front", backField: "Back" },
): Promise<number> {
	const front = card.front.trim();
	const back = card.back.trim();
	if (!front) throw new Error("Card front must be non-empty.");
	if (!back) throw new Error("Card back must be non-empty.");
	const tags = [...new Set(card.tags.map((tag) => tag.trim()).filter(Boolean))];

	if (endpoint.transport === "mcp") {
		const result = await mcpTool<McpToolResult>(endpoint.url, "add_note", {
			deck_name: card.deck,
			model_name: model.modelName,
			fields: { [model.frontField]: front, [model.backField]: back },
			tags,
			allow_duplicate: false,
		}, fetchImpl);
		const id = result?.note_id ?? result?.noteId ?? result?.id;
		if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) {
			throw new Error(`AnkiMCP did not return a note id (got ${JSON.stringify(result)?.slice(0, 200)}).`);
		}
		return id;
	}

	const noteId = await ankiRpc<number>("addNote", {
		note: {
			deckName: card.deck,
			modelName: model.modelName,
			fields: { [model.frontField]: front, [model.backField]: back },
			tags,
		},
	}, fetchImpl, 5000, endpoint.url);
	if (typeof noteId !== "number" || !Number.isInteger(noteId) || noteId <= 0) {
		throw new Error(`AnkiConnect did not return a note id (got ${JSON.stringify(noteId)}).`);
	}
	return noteId;
}

/** Ensure the (possibly hierarchical) deck exists; "already exists" is fine. */
export async function ensureDeck(
	deck: string,
	fetchImpl: FetchImpl = fetch,
	endpoint: AnkiEndpoint = { url: ANKI_CONNECT_URL, transport: "ankiconnect" },
): Promise<void> {
	try {
		if (endpoint.transport === "mcp") {
			await mcpTool(endpoint.url, "create_deck", { deck_name: deck }, fetchImpl);
		} else {
			await ankiRpc("createDeck", { deck }, fetchImpl, 5000, endpoint.url);
		}
	} catch (error) {
		// Both servers error when the deck already exists — that is success here.
		if (!/already exists/i.test(error instanceof Error ? error.message : String(error))) throw error;
	}
}

export interface TsvCard {
	deck: string;
	front: string;
	back: string;
	tags: string[];
}

/** TSV cells cannot contain tabs or newlines; collapse them to spaces. */
function tsvCell(value: string): string {
	return value.replace(/[\t\r\n]+/g, " ").trim();
}

/** Stable TSV fallback (deck, front, back, tags), written atomically via rename. */
export async function exportCardsTsv(cards: TsvCard[], filepath: string): Promise<void> {
	const lines = cards.map((card) =>
		[tsvCell(card.deck), tsvCell(card.front), tsvCell(card.back), card.tags.map(tsvCell).join(" ")].join("\t"),
	);
	const content = ["deck\tfront\tback\ttags", ...lines].join("\n") + "\n";
	await fs.mkdir(path.dirname(filepath), { recursive: true });
	const temp = `${filepath}.tmp-${process.pid}`;
	await fs.writeFile(temp, content, "utf8");
	await fs.rename(temp, filepath);
}

function localDateString(now: Date): string {
	const year = now.getFullYear();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function cardTags(subject: string, card: CardSpec): string[] {
	const extra = (card.tags ?? []).map((tag) => tag.trim()).filter(Boolean);
	const quizRef = card.quizBlockId?.trim() ? [`quiz:${card.quizBlockId.trim()}`] : [];
	return [...new Set([subject, ...extra, ...quizRef])];
}

/**
 * High-level entry point: resolve the Anki endpoint; if Anki is reachable,
 * create the subject deck under the parent deck (default "Cours::<Subject>")
 * and add each valid card to it; otherwise write the TSV fallback to
 * S7/<Subject>/approfondissement/anki-export-<YYYY-MM-DD>.tsv under vaultRoot.
 * Invalid cards (empty front/back) are skipped and reported in errors[].
 */
export async function createCards(
	input: CreateCardsInput,
	options: CreateCardsOptions = {},
): Promise<CreateCardsResult> {
	const subject = normalizeSubject(input.subject);
	const fetchImpl = options.fetchImpl ?? fetch;
	const now = options.now ?? new Date();
	const errors: string[] = [];
	const valid: CardSpec[] = [];
	input.cards.forEach((card, index) => {
		if (!card || typeof card.front !== "string" || !card.front.trim()) {
			errors.push(`cards[${index}]: front must be a non-empty string.`);
			return;
		}
		if (typeof card.back !== "string" || !card.back.trim()) {
			errors.push(`cards[${index}]: back must be a non-empty string.`);
			return;
		}
		valid.push({ front: card.front.trim(), back: card.back.trim(), tags: card.tags, quizBlockId: card.quizBlockId });
	});

	const deck = deckForSubject(subject);
	const endpoint = options.endpoint ?? (await resolveAnkiEndpoint(fetchImpl));

	if (endpoint) {
		await ensureDeck(deck, fetchImpl, endpoint);
		const model = await resolveBasicModel(endpoint, fetchImpl);
		let created = 0;
		for (const [index, card] of valid.entries()) {
			try {
				await addCard({ deck, front: card.front, back: card.back, tags: cardTags(subject, card) }, fetchImpl, endpoint, model);
				created++;
			} catch (error) {
				errors.push(`cards[${index}]: ${error instanceof Error ? error.message : String(error)}`);
			}
		}
		return { mode: "anki", transport: endpoint.transport, deck, created, errors };
	}

	const vaultRoot = options.vaultRoot ?? process.cwd();
	const file = path.join(vaultRoot, "S7", subject, "approfondissement", `anki-export-${localDateString(now)}.tsv`);
	const tsvCards: TsvCard[] = valid.map((card) => ({
		deck,
		front: card.front,
		back: card.back,
		tags: cardTags(subject, card),
	}));
	await exportCardsTsv(tsvCards, file);
	return { mode: "tsv", deck, file, created: valid.length, errors };
}
