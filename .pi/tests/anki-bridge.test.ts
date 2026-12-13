import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import {
	addCard,
	ankiCandidateUrls,
	ankiRpc,
	createCards,
	deckForSubject,
	ensureDeck,
	exportCardsTsv,
	isAnkiAvailable,
	mcpTool,
	normalizeSubject,
	parseSseData,
	probeAnkiEndpoint,
	resolveAnkiEndpoint,
	type AnkiEndpoint,
	type FetchImpl,
} from "../lib/anki-bridge.ts";

interface CapturedCall {
	url: string;
	body: any;
	headers: any;
}

function jsonResponse(payload: unknown, ok = true, status = 200) {
	const text = JSON.stringify(payload);
	return { ok, status, json: async () => payload, text: async () => text } as any;
}

/** Mock fetchImpl that answers like classic AnkiConnect with Anki open. */
function ankiOpenFetch(captured: CapturedCall[], noteIds: number[] = []): FetchImpl {
	let nextId = 0;
	return (async (url: any, init: any) => {
		const body = JSON.parse(String(init.body));
		captured.push({ url: String(url), body, headers: init?.headers });
		if (body.method === "initialize") return jsonResponse({ jsonrpc: "2.0", id: body.id, error: { code: -32600, message: "not an MCP endpoint" } });
		const { action } = body;
		if (action === "version") return jsonResponse({ result: 6, error: null });
		if (action === "modelNames") return jsonResponse({ result: ["Basique", "Basic-8f835"], error: null });
		if (action === "modelFieldNames") {
			const model = body.params?.modelName;
			const fields = model === "Basique" ? ["Recto", "Verso"] : ["Front", "Back"];
			return jsonResponse({ result: fields, error: null });
		}
		if (action === "createDeck") return jsonResponse({ result: null, error: null });
		if (action === "addNote") {
			const id = noteIds.length > 0 ? noteIds[nextId] : 1700000000000 + nextId;
			nextId++;
			return jsonResponse({ result: id, error: null });
		}
		return jsonResponse({ result: null, error: `unknown action ${action}` });
	}) as unknown as FetchImpl;
}

/** Mock fetchImpl that answers like the AnkiMCP addon's MCP HTTP server (SSE framed). */
function mcpAnkiFetch(captured: CapturedCall[], noteIds: number[] = []): FetchImpl {
	let nextId = 0;
	return (async (url: any, init: any) => {
		const body = JSON.parse(String(init.body));
		captured.push({ url: String(url), body, headers: init?.headers });
		const sse = (payload: unknown) => ({
			ok: true,
			status: 200,
			text: async () => `event: message\ndata: ${JSON.stringify(payload)}\n\n`,
			json: async () => payload,
		}) as any;
		if (body.method === "initialize") {
			return sse({ jsonrpc: "2.0", id: body.id, result: { protocolVersion: "2025-03-26", capabilities: {}, serverInfo: { name: "anki-mcp", version: "0.42.0" } } });
		}
		if (body.method === "tools/call") {
			const name = body.params?.name;
			if (name === "model_names") return sse({ jsonrpc: "2.0", id: body.id, result: { content: [{ type: "text", text: JSON.stringify({ modelNames: ["Basique", "Basic-8f835"] }) }] } });
			if (name === "model_field_names") {
				const model = body.params?.arguments?.model_name;
				const fields = model === "Basique" ? ["Recto", "Verso"] : ["Front", "Back"];
				return sse({ jsonrpc: "2.0", id: body.id, result: { content: [{ type: "text", text: JSON.stringify({ field_names: fields }) }] } });
			}
			if (name === "create_deck") return sse({ jsonrpc: "2.0", id: body.id, result: { content: [{ type: "text", text: "{}" }] } });
			if (name === "add_note") {
				const id = noteIds.length > 0 ? noteIds[nextId] : 1700000000000 + nextId;
				nextId++;
				return sse({ jsonrpc: "2.0", id: body.id, result: { content: [{ type: "text", text: JSON.stringify({ note_id: id }) }] } });
			}
			return sse({ jsonrpc: "2.0", id: body.id, result: { isError: true, content: [{ type: "text", text: `unknown tool ${name}` }] } });
		}
		return sse({ jsonrpc: "2.0", id: body.id, error: { code: -32601, message: "method not found" } });
	}) as unknown as FetchImpl;
}

/** Mock fetchImpl for Anki closed: connection refused. */
const ankiClosedFetch = (async () => {
	throw new Error("connect ECONNREFUSED");
}) as unknown as FetchImpl;

test("normalizeSubject accepts a bare name or an S7 path", () => {
	assert.equal(normalizeSubject("AlgorithmiqueParallele"), "AlgorithmiqueParallele");
	assert.equal(normalizeSubject("S7/AlgorithmiqueParallele"), "AlgorithmiqueParallele");
	assert.equal(normalizeSubject("S7/AlgorithmiqueParallele/"), "AlgorithmiqueParallele");
	assert.throws(() => normalizeSubject(""));
	assert.throws(() => normalizeSubject("   "));
});

test("ankiRpc posts JSON-RPC 2.0 style to the localhost endpoint and returns the result", async () => {
	const captured: CapturedCall[] = [];
	const result = await ankiRpc("version", {}, ankiOpenFetch(captured));
	assert.equal(result, 6);
	assert.equal(captured.length, 1);
	assert.equal(captured[0].url, "http://127.0.0.1:8765");
	assert.deepEqual(captured[0].body, { action: "version", version: 6, params: {} });
});

test("ankiRpc throws on AnkiConnect error payloads and on HTTP errors", async () => {
	const errorFetch = (async () => ({
		ok: true,
		status: 200,
		json: async () => ({ result: null, error: "model was not found: Basic" }),
	})) as unknown as FetchImpl;
	await assert.rejects(() => ankiRpc("addNote", {}, errorFetch), /model was not found/);

	const httpFetch = (async () => ({ ok: false, status: 500, json: async () => ({}) })) as unknown as FetchImpl;
	await assert.rejects(() => ankiRpc("version", {}, httpFetch), /HTTP 500/);
});

test("isAnkiAvailable is true on a version probe and false on any error", async () => {
	assert.equal(await isAnkiAvailable(ankiOpenFetch([])), true);
	assert.equal(await isAnkiAvailable(ankiClosedFetch), false);
});

test("addCard sends addNote with Basic model, Front/Back fields and tags, and requires a note id", async () => {
	const captured: CapturedCall[] = [];
	const noteId = await addCard(
		{ deck: "AlgorithmiqueParallele", front: "Q?", back: "A.", tags: ["AlgorithmiqueParallele", "recall"] },
		ankiOpenFetch(captured),
	);
	assert.equal(noteId, 1700000000000);
	const addNote = captured.find((call) => call.body.action === "addNote")!;
	assert.equal(addNote.body.version, 6);
	assert.deepEqual(addNote.body.params, {
		note: {
			deckName: "AlgorithmiqueParallele",
			modelName: "Basic",
			fields: { Front: "Q?", Back: "A." },
			tags: ["AlgorithmiqueParallele", "recall"],
		},
	});

	const badIdFetch = (async () => ({
		ok: true,
		status: 200,
		json: async () => ({ result: null, error: null }),
	})) as unknown as FetchImpl;
	await assert.rejects(
		() => addCard({ deck: "D", front: "Q", back: "A", tags: [] }, badIdFetch),
		/note id/,
	);

	await assert.rejects(() => addCard({ deck: "D", front: "  ", back: "A", tags: [] }, ankiOpenFetch([])), /front/);
	await assert.rejects(() => addCard({ deck: "D", front: "Q", back: "", tags: [] }, ankiOpenFetch([])), /back/);
});

test("createCards with Anki open adds one addNote per card to the subject deck with subject/card-type/quiz tags", async () => {
	const captured: CapturedCall[] = [];
	const result = await createCards(
		{
			subject: "S7/AlgorithmiqueParallele",
			cards: [
				{ front: "What does a barrier do?", back: "Synchronizes all threads.", tags: ["recall"], quizBlockId: "qb-1" },
				{ front: "Why is false sharing costly?", back: "Cache-line ping-pong.", tags: ["reasoning"] },
			],
		},
		{ fetchImpl: ankiOpenFetch(captured) },
	);
	assert.equal(result.mode, "anki");
	assert.equal(result.deck, "Cours::AlgorithmiqueParallele");
	assert.equal(result.created, 2);
	assert.deepEqual(result.errors, []);

	// The hierarchical deck is created before the first card is added.
	const createDecks = captured.filter((call) => call.body.action === "createDeck");
	assert.equal(createDecks.length, 1);
	assert.deepEqual(createDecks[0].body.params, { deck: "Cours::AlgorithmiqueParallele" });
	assert.ok(captured.findIndex((c) => c.body.action === "createDeck") < captured.findIndex((c) => c.body.action === "addNote"));

	const addNotes = captured.filter((call) => call.body.action === "addNote");
	assert.equal(addNotes.length, 2);
	assert.equal(addNotes[0].body.params.note.deckName, "Cours::AlgorithmiqueParallele");
	assert.equal(addNotes[0].body.params.note.modelName, "Basic-8f835");
	assert.deepEqual(addNotes[0].body.params.note.fields, {
		Front: "What does a barrier do?",
		Back: "Synchronizes all threads.",
	});
	assert.deepEqual(addNotes[0].body.params.note.tags, ["AlgorithmiqueParallele", "recall", "quiz:qb-1"]);
	assert.deepEqual(addNotes[1].body.params.note.tags, ["AlgorithmiqueParallele", "reasoning"]);
});

test("createCards with Anki closed writes the TSV fallback under S7/<Subject>/approfondissement/", async () => {
	const vaultRoot = await fs.mkdtemp(path.join(os.tmpdir(), "pi-anki-bridge-"));
	try {
		const result = await createCards(
			{
				subject: "AlgorithmiqueParallele",
				cards: [
					{ front: "Front one", back: "Back\twith tab", tags: ["recall"], quizBlockId: "qb-9" },
					{ front: "Front two", back: "Back two", tags: ["distinction"] },
				],
			},
			{ fetchImpl: ankiClosedFetch, vaultRoot, now: new Date(2026, 11, 1, 10, 0, 0) },
		);
		assert.equal(result.mode, "tsv");
		assert.equal(result.created, 2);
		assert.deepEqual(result.errors, []);
		assert.equal(
			result.file,
			path.join(vaultRoot, "S7", "AlgorithmiqueParallele", "approfondissement", "anki-export-2026-12-01.tsv"),
		);
		const content = await fs.readFile(result.file!, "utf8");
		assert.equal(
			content,
			[
				"deck\tfront\tback\ttags",
				"Cours::AlgorithmiqueParallele\tFront one\tBack with tab\tAlgorithmiqueParallele recall quiz:qb-9",
				"Cours::AlgorithmiqueParallele\tFront two\tBack two\tAlgorithmiqueParallele distinction",
				"",
			].join("\n"),
		);
	} finally {
		await fs.rm(vaultRoot, { recursive: true, force: true });
	}
});

test("createCards reports validation errors for empty front/back and skips those cards", async () => {
	const captured: CapturedCall[] = [];
	const result = await createCards(
		{
			subject: "Compilation",
			cards: [
				{ front: "", back: "Back", tags: ["recall"] },
				{ front: "Good front", back: "Good back" },
				{ front: "No back", back: "   " },
			],
		},
		{ fetchImpl: ankiOpenFetch(captured) },
	);
	assert.equal(result.mode, "anki");
	assert.equal(result.created, 1);
	assert.equal(result.errors.length, 2);
	assert.match(result.errors[0], /cards\[0\].*front/);
	assert.match(result.errors[1], /cards\[2\].*back/);
	const addNotes = captured.filter((call) => call.body.action === "addNote");
	assert.equal(addNotes.length, 1);
	assert.deepEqual(addNotes[0].body.params.note.fields, { Front: "Good front", Back: "Good back" });
});

test("deckForSubject nests the subject under the configurable parent deck", () => {
	delete process.env.PI_ANKI_DECK_ROOT;
	assert.equal(deckForSubject("S7/ArchitectureReseauxTCPIP"), "Cours::ArchitectureReseauxTCPIP");
	process.env.PI_ANKI_DECK_ROOT = "Enseirb";
	try {
		assert.equal(deckForSubject("Compilation"), "Enseirb::Compilation");
	} finally {
		delete process.env.PI_ANKI_DECK_ROOT;
	}
});

test("ankiCandidateUrls puts PI_ANKI_URL first, then 8765 and 3141, deduplicated", () => {
	delete process.env.PI_ANKI_URL;
	assert.deepEqual(ankiCandidateUrls(), ["http://127.0.0.1:8765", "http://127.0.0.1:3141"]);
	process.env.PI_ANKI_URL = "http://127.0.0.1:9999";
	try {
		assert.deepEqual(ankiCandidateUrls(), ["http://127.0.0.1:9999", "http://127.0.0.1:8765", "http://127.0.0.1:3141"]);
	} finally {
		delete process.env.PI_ANKI_URL;
	}
});

test("parseSseData extracts JSON payloads from SSE frames and ignores noise", () => {
	const body = 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"ok":true}}\n\n: keepalive\ndata: not-json\nevent: message\ndata: {"jsonrpc":"2.0","id":2,"result":2}\n\n';
	assert.deepEqual(parseSseData(body), [
		{ jsonrpc: "2.0", id: 1, result: { ok: true } },
		{ jsonrpc: "2.0", id: 2, result: 2 },
	]);
});

test("probeAnkiEndpoint detects the AnkiMCP MCP transport and the AnkiConnect transport", async () => {
	const mcp = await probeAnkiEndpoint("http://127.0.0.1:3141", mcpAnkiFetch([]));
	assert.deepEqual(mcp, { url: "http://127.0.0.1:3141", transport: "mcp" });
	const ac = await probeAnkiEndpoint("http://127.0.0.1:8765", ankiOpenFetch([]));
	assert.deepEqual(ac, { url: "http://127.0.0.1:8765", transport: "ankiconnect" });
	assert.equal(await probeAnkiEndpoint("http://127.0.0.1:1", ankiClosedFetch), null);
});

test("resolveAnkiEndpoint prefers PI_ANKI_URL and falls back to the default ports", async () => {
	delete process.env.PI_ANKI_URL;
	const endpoint = await resolveAnkiEndpoint(mcpAnkiFetch([]));
	// The mock answers MCP initialize on every URL, so the first candidate wins.
	assert.deepEqual(endpoint, { url: "http://127.0.0.1:8765", transport: "mcp" });
	assert.equal(await resolveAnkiEndpoint(ankiClosedFetch), null);
});

test("mcpTool unwraps SSE-framed tool results and surfaces isError", async () => {
	const captured: CapturedCall[] = [];
	const result = await mcpTool<any>("http://127.0.0.1:3141", "add_note", { deck_name: "D" }, mcpAnkiFetch(captured));
	assert.equal(result.note_id, 1700000000000);
	const call = captured.find((c) => c.body?.method === "tools/call")!;
	assert.equal(call.body.params.name, "add_note");
	assert.equal(call.headers.Accept, "application/json, text/event-stream");

	const errFetch = (async () => ({
		ok: true,
		status: 200,
		text: async () => 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"isError":true,"content":[{"type":"text","text":"boom"}]}}\n\n',
	})) as unknown as FetchImpl;
	await assert.rejects(() => mcpTool("http://127.0.0.1:3141", "x", {}, errFetch), /boom/);
});

test("addCard via the MCP transport calls add_note and requires a note id", async () => {
	const captured: CapturedCall[] = [];
	const endpoint: AnkiEndpoint = { url: "http://127.0.0.1:3141", transport: "mcp" };
	const id = await addCard({ deck: "Cours::X", front: "Q?", back: "A.", tags: ["t"] }, mcpAnkiFetch(captured), endpoint);
	assert.equal(id, 1700000000000);
	const call = captured.find((c) => c.body?.params?.name === "add_note")!;
	assert.deepEqual(call.body.params.arguments, {
		deck_name: "Cours::X",
		model_name: "Basic",
		fields: { Front: "Q?", Back: "A." },
		tags: ["t"],
		allow_duplicate: false,
	});

	const badFetch = (async () => ({
		ok: true,
		status: 200,
		text: async () => 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"content":[{"type":"text","text":"no id here"}]}}\n\n',
	})) as unknown as FetchImpl;
	await assert.rejects(
		() => addCard({ deck: "D", front: "Q", back: "A", tags: [] }, badFetch, endpoint),
		/note id/,
	);
});

test("ensureDeck via the MCP transport calls create_deck and tolerates already-exists", async () => {
	const captured: CapturedCall[] = [];
	const endpoint: AnkiEndpoint = { url: "http://127.0.0.1:3141", transport: "mcp" };
	await ensureDeck("Cours::X", mcpAnkiFetch(captured), endpoint);
	assert.equal(captured.filter((c) => c.body?.params?.name === "create_deck").length, 1);

	const existsFetch = (async () => ({
		ok: true,
		status: 200,
		text: async () => 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"isError":true,"content":[{"type":"text","text":"deck already exists"}]}}\n\n',
	})) as unknown as FetchImpl;
	await ensureDeck("Cours::X", existsFetch, endpoint); // must not throw
});

test("createCards via the AnkiMCP MCP transport creates the hierarchical deck and adds cards", async () => {
	const captured: CapturedCall[] = [];
	const endpoint: AnkiEndpoint = { url: "http://127.0.0.1:3141", transport: "mcp" };
	const result = await createCards(
		{
			subject: "S7/AlgorithmiqueParallele",
			cards: [{ front: "Barrier?", back: "Syncs threads.", tags: ["recall"], quizBlockId: "qb-1" }],
		},
		{ fetchImpl: mcpAnkiFetch(captured), endpoint },
	);
	assert.equal(result.mode, "anki");
	assert.equal(result.transport, "mcp");
	assert.equal(result.deck, "Cours::AlgorithmiqueParallele");
	assert.equal(result.created, 1);
	assert.deepEqual(result.errors, []);
	const calls = captured.filter((c) => c.body?.method === "tools/call").map((c) => c.body.params.name);
	assert.deepEqual(calls, ["create_deck", "model_names", "model_field_names", "add_note"]);
	const addNote = captured.find((c) => c.body?.params?.name === "add_note")!.body.params.arguments;
	assert.equal(addNote.deck_name, "Cours::AlgorithmiqueParallele");
	// "Basic-8f835" sorts before "Basique" in the Basic* preference and has Front/Back fields.
	assert.equal(addNote.model_name, "Basic-8f835");
	assert.deepEqual(addNote.fields, { Front: "Barrier?", Back: "Syncs threads." });
});

test("resolveBasicModel prefers a Basic* model with Front/Back over a localized one", async () => {
	const { resolveBasicModel } = await import("../lib/anki-bridge.ts");
	const endpoint: AnkiEndpoint = { url: "http://127.0.0.1:3141", transport: "mcp" };
	const model = await resolveBasicModel(endpoint, mcpAnkiFetch([]));
	assert.deepEqual(model, { modelName: "Basic-8f835", frontField: "Front", backField: "Back" });
});

test("ensureDeck tolerates an already-existing deck but rethrows real errors", async () => {
	const existsFetch = (async () => ({
		ok: true,
		status: 200,
		json: async () => ({ result: null, error: "deck already exists" }),
	})) as unknown as FetchImpl;
	await ensureDeck("Cours::X", existsFetch); // must not throw

	const failFetch = (async () => ({
		ok: true,
		status: 200,
		json: async () => ({ result: null, error: "permission denied" }),
	})) as unknown as FetchImpl;
	await assert.rejects(() => ensureDeck("Cours::X", failFetch), /permission denied/);
});

test("exportCardsTsv writes atomically with a header row and collapses tabs/newlines in cells", async () => {
	const dir = await fs.mkdtemp(path.join(os.tmpdir(), "pi-anki-tsv-"));
	try {
		const filepath = path.join(dir, "nested", "export.tsv");
		await exportCardsTsv(
			[{ deck: "D", front: "line1\nline2", back: "a\tb", tags: ["x", "y"] }],
			filepath,
		);
		const content = await fs.readFile(filepath, "utf8");
		assert.equal(content, "deck\tfront\tback\ttags\nD\tline1 line2\ta b\tx y\n");
		// No leftover temp file after the atomic rename.
		assert.deepEqual(await fs.readdir(path.dirname(filepath)), ["export.tsv"]);
	} finally {
		await fs.rm(dir, { recursive: true, force: true });
	}
});
