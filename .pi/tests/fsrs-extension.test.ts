import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import fsrsExtension from "../extensions/fsrs.ts";
import { FSRS_INDEX_FILENAME, loadFsrsIndex, recordQuizOutcome } from "../lib/fsrs-index.ts";

test("due queue exposes a stable FSRS card ID and reviews update that card, not the new quiz attempt ID", async () => {
	const vault = fs.mkdtempSync(path.join(os.tmpdir(), "fsrs-extension-"));
	const subjectRoot = path.join(vault, "S7", "Networks");
	const sessions = path.join(subjectRoot, "sessions");
	fs.mkdirSync(sessions, { recursive: true });
	const sessionFile = path.join(sessions, "review.md");
	fs.writeFileSync(sessionFile, "---\nconcepts: []\n---\n", "utf8");
	const cardId = "quiz-original-card";
	const first = recordQuizOutcome(
		subjectRoot,
		cardId,
		{ correct: false },
		{ concept: "IPv4", question: "Original question" },
		new Date("2025-01-01T10:00:00.000Z"),
	);

	const handlers = new Map<string, (...args: any[]) => any>();
	const tools = new Map<string, any>();
	fsrsExtension({
		on: (name: string, handler: (...args: any[]) => any) => handlers.set(name, handler),
		registerTool: (tool: any) => tools.set(tool.name, tool),
	} as any);
	const ctx = {
		sessionManager: {
			getEntries: () => [{ type: "custom", customType: "md-log", data: { file: sessionFile } }],
		},
	};

	try {
		const due = await tools.get("fsrs_due_queue").execute("due-1", {}, undefined, undefined, ctx);
		assert.equal(due.details.due[0].fsrsCardId, cardId);
		assert.equal(due.details.due[0].quizBlockId, cardId, "legacy entries remain reviewable");

		await handlers.get("tool_result")!(
			{ toolName: "quiz", toolCallId: "new-pi-attempt", details: {
				status: "answered",
				quizBlockId: "quiz-new-attempt",
				fsrsCardId: cardId,
				concept: "IPv4",
				question: "Freshly phrased question",
				type: "choice",
				correct: true,
				dontKnow: false,
				confidence: "sûr",
			} },
			ctx,
		);

		const index = loadFsrsIndex(subjectRoot);
		assert.equal(index[cardId].reps, first.reps + 1);
		assert.equal(index[cardId].question, "Freshly phrased question");
		assert.equal(index["quiz-new-attempt"], undefined);
		const events = fs.readFileSync(path.join(subjectRoot, ".fsrs-history.jsonl"), "utf8")
			.trim().split("\n").map((line) => JSON.parse(line));
		assert.equal(events.at(-1).cardId, cardId);
		assert.equal(events.at(-1).attemptId, "quiz-new-attempt");
	} finally {
		fs.rmSync(vault, { recursive: true, force: true });
	}
});

test("corrupt FSRS state is reported by the queue and never overwritten by a quiz result", async () => {
	const vault = fs.mkdtempSync(path.join(os.tmpdir(), "fsrs-corrupt-"));
	const subjectRoot = path.join(vault, "S7", "Networks");
	const sessions = path.join(subjectRoot, "sessions");
	fs.mkdirSync(sessions, { recursive: true });
	const sessionFile = path.join(sessions, "review.md");
	fs.writeFileSync(sessionFile, "---\nconcepts: []\n---\n", "utf8");
	const indexPath = path.join(subjectRoot, FSRS_INDEX_FILENAME);
	const original = "{broken";
	fs.writeFileSync(indexPath, original, "utf8");

	const handlers = new Map<string, (...args: any[]) => any>();
	const tools = new Map<string, any>();
	fsrsExtension({
		on: (name: string, handler: (...args: any[]) => any) => handlers.set(name, handler),
		registerTool: (tool: any) => tools.set(tool.name, tool),
	} as any);
	const notices: string[] = [];
	const ctx = {
		sessionManager: {
			getEntries: () => [{ type: "custom", customType: "md-log", data: { file: sessionFile } }],
		},
		ui: { notify: (message: string) => notices.push(message) },
	};

	try {
		const due = await tools.get("fsrs_due_queue").execute("due-bad", {}, undefined, undefined, ctx);
		assert.match(due.content[0].text, /corrupt/i);
		await handlers.get("tool_result")!(
			{ toolName: "quiz", toolCallId: "attempt-on-corrupt-index", details: {
				status: "answered", quizBlockId: "quiz-attempt", fsrsCardId: "quiz-card",
				correct: true, dontKnow: false,
			} },
			ctx,
		);
		assert.equal(fs.readFileSync(indexPath, "utf8"), original);
		assert.ok(notices.some((message) => /left untouched/i.test(message)));
	} finally {
		fs.rmSync(vault, { recursive: true, force: true });
	}
});
