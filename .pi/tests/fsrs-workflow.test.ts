import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import fsrsExtension from "../extensions/fsrs.ts";
import mdLogExtension from "../extensions/md-log.ts";
import { runScheduleReview } from "../extensions/calendar.ts";
import { loadFsrsIndex, recordQuizOutcome } from "../lib/fsrs-index.ts";
import { nextReviewSlot } from "../lib/calendar-bridge.ts";
import { quizBlockId } from "../lib/quiz-identity.ts";

test("due review is indexed, reschedules the same FSRS card, and schedules its next calendar reminder", async () => {
	const vault = fs.mkdtempSync(path.join(os.tmpdir(), "fsrs-workflow-"));
	const subjectRoot = path.join(vault, "S7", "Networks");
	const sessions = path.join(subjectRoot, "sessions");
	fs.mkdirSync(sessions, { recursive: true });
	const sessionFile = path.join(sessions, "review.md");
	fs.writeFileSync(sessionFile, "", "utf8");
	const concept = "ARP";
	fs.writeFileSync(path.join(subjectRoot, "syllabus.md"), [
		"| Concept | Source |", "|---|---|", `| ${concept} | sources/course.md |`,
	].join("\n"), "utf8");
	fs.writeFileSync(path.join(subjectRoot, "etat.md"), [
		"| Concept | Statut | Dernière révision | Erreurs de compréhension |",
		"|---|---|---|---|", `| ${concept} | fragile | — | — |`,
	].join("\n"), "utf8");

	const cardId = quizBlockId("original-card")!;
	const oldReview = recordQuizOutcome(
		subjectRoot,
		cardId,
		{ correct: false },
		{ concept, question: "Old question", attemptId: quizBlockId("old-attempt")! },
		new Date("2025-01-01T10:00:00.000Z"),
	);
	const tools = new Map<string, any>();
	const commands = new Map<string, any>();
	const handlers = new Map<string, (...args: any[]) => any>();
	const pi = {
		registerTool: (tool: any) => tools.set(tool.name, tool),
		registerCommand: (name: string, command: any) => commands.set(name, command),
		on: (name: string, handler: (...args: any[]) => any) => handlers.set(name, handler),
		appendEntry: () => undefined,
	};
	mdLogExtension(pi as any);
	fsrsExtension(pi as any);

	const context = {
		cwd: vault,
		sessionManager: {
			getEntries: () => [{ type: "custom", customType: "md-log", data: { file: sessionFile } }],
		},
		ui: {
			notify: () => undefined,
			setStatus: () => undefined,
			theme: { fg: (_color: string, text: string) => text },
		},
	};
	const calendarPosts: any[] = [];
	const fetchImpl = async (_url: string, init?: { method?: string; body?: string }) => {
		if (init?.method === "POST") calendarPosts.push(JSON.parse(init.body ?? "{}"));
		return {
			ok: true,
			status: 200,
			json: async () => init?.method === "POST" ? { id: "review-event" } : { items: [] },
			text: async () => "",
		};
	};

	try {
		await commands.get("md-log").handler(sessionFile, context);
		const dueResult = await tools.get("fsrs_due_queue").execute("due-queue", {}, undefined, undefined, context);
		assert.equal(dueResult.details.due[0].fsrsCardId, cardId);
		assert.equal(dueResult.details.due[0].quizBlockId, quizBlockId("old-attempt"));

		await tools.get("md_log_add_session_concept").execute("add-concept", { concept });
		const attemptId = quizBlockId("review-attempt")!;
		fs.appendFileSync(sessionFile, [
			"",
			"> [!success] Quiz — correct",
			`> Concept du syllabus : ${concept}`,
			"> Réponse choisie : 1. ARP",
			`> ^${attemptId}`,
			"",
		].join("\n"), "utf8");
		await tools.get("md_log_add_quiz_link").execute("index-review", { concept, blockId: attemptId });

		await handlers.get("tool_result")!(
			{ toolName: "quiz", toolCallId: "pi-tool-call", details: {
				status: "answered",
				quizBlockId: attemptId,
				fsrsCardId: cardId,
				concept,
				question: "Fresh review question",
				type: "choice",
				correct: true,
				dontKnow: false,
				confidence: "sûr",
			} },
			context,
		);

		const index = loadFsrsIndex(subjectRoot);
		assert.equal(index[cardId].reps, oldReview.reps + 1);
		assert.equal(index[cardId].lastQuizBlockId, attemptId);
		assert.equal(Object.keys(index).length, 1, "review must not create another FSRS card");
		const state = fs.readFileSync(path.join(subjectRoot, "etat.md"), "utf8");
		assert.ok(state.includes(`[[sessions/review.md#^${attemptId}`));
		const session = fs.readFileSync(sessionFile, "utf8");
		assert.ok(session.includes(`concepts: ["${concept}"]`));

		const now = new Date();
		const nextReview = nextReviewSlot(index[cardId].next_review, now);
		const message = await runScheduleReview(context, {
			now,
			auth: { accessToken: "test-token", refreshIfNeeded: async () => "test-token" },
			fetchImpl: fetchImpl as any,
		});
		assert.ok(message.includes(nextReview), `expected reminder date ${nextReview}, got: ${message}`);
		assert.equal(calendarPosts.length, 1);
		assert.ok(calendarPosts[0].start.dateTime.startsWith(nextReview));
	} finally {
		fs.rmSync(vault, { recursive: true, force: true });
	}
});
