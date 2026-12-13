/**
 * fsrs — card-level spaced repetition for course quizzes.
 *
 * Keeps one FSRS state per stable card ID in `<subjectRoot>/.fsrs-index.json`
 * (subject root derived from the md-log linked session note). Quiz tool
 * results feed the scheduler: correct -> Good/Easy, wrong -> Again/Hard,
 * dontKnow -> Again (confidence modulates, never sole evidence). At session
 * start the due review queue is surfaced BEFORE the probe, so reviews happen
 * before new material. FSRS never breaks the quiz flow: every handler is
 * wrapped in try/catch.
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { quizBlockId } from "../lib/quiz-identity.ts";
import { dueBlocks, recordQuizOutcome, subjectRootFromSessionFile } from "../lib/fsrs-index.ts";

// Pi's TypeBox validator also accepts JSON Schema. Keep the TypeBox Kind
// markers while avoiding a runtime TypeBox import (same pattern as md-log.ts).
const TYPEBOX_KIND = Symbol.for("TypeBox.Kind");
const EMPTY_TOOL_PARAMETERS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {},
	required: [],
};

export default function fsrs(pi: ExtensionAPI) {
	let subjectRoot: string | null = null;
	const errorText = (error: unknown) => error instanceof Error ? error.message : String(error);

	function linkedSessionFile(ctx: any): string | null {
		let file: string | null = null;
		for (const entry of ctx.sessionManager.getEntries()) {
			if (entry.type === "custom" && entry.customType === "md-log") {
				const data = entry.data as { file?: string | null } | undefined;
				if (data?.file) file = data.file;
			}
		}
		return file;
	}

	/** Derive the subject root from the linked session note; null when not inferable. */
	function resolveSubjectRoot(ctx: any): string | null {
		if (subjectRoot) return subjectRoot;
		const file = linkedSessionFile(ctx);
		if (!file) return null;
		try {
			subjectRoot = subjectRootFromSessionFile(file);
		} catch {
			// Note not inside S<n>/<Subject>/sessions/ — no FSRS subject; stay silent.
			return null;
		}
		return subjectRoot;
	}

	function surfaceDueQueue(ctx: any): void {
		const root = resolveSubjectRoot(ctx);
		if (!root) return;
		const due = dueBlocks(root, new Date());
		const theme = ctx.ui.theme;
		if (due.length === 0) {
			ctx.ui.setStatus("fsrs", theme.fg("dim", "FSRS: aucune révision due"));
			return;
		}
		const lines = due.map(
			(entry) =>
				`- ${entry.quizBlockId}${entry.concept ? ` (${entry.concept})` : ""}${entry.question ? ` — ${entry.question}` : ""} — due depuis ${entry.next_review.slice(0, 10)}`,
		);
		ctx.ui.notify(`FSRS — ${due.length} révision(s) due avant la sonde :\n${lines.join("\n")}`, "info");
		ctx.ui.setStatus("fsrs", theme.fg("accent", `FSRS: ${due.length} due`));
	}

	pi.on("session_start", async (_event, ctx) => {
		try {
			surfaceDueQueue(ctx);
		} catch (error) {
			ctx.ui?.notify?.(`FSRS review queue unavailable: ${errorText(error)}. The index was left untouched.`, "warning");
		}
	});

	pi.on("tool_result", async (event, ctx) => {
		try {
			const toolName = (event as any).toolName;
			if (toolName !== "quiz") return;
			const details = (event as any).details;
			// Only an answered quiz is evidence; cancelled/expired/unavailable never are.
			if (details?.status !== "answered") return;
			const root = resolveSubjectRoot(ctx);
			if (!root) return;
			const blockId = details.quizBlockId || quizBlockId((event as any).toolCallId);
			const cardId = details.fsrsCardId || blockId;
			if (!blockId || !cardId) return;
			recordQuizOutcome(
				root,
				cardId,
				{
					correct: details.correct,
					dontKnow: details.dontKnow,
					confidence: details.confidence,
				},
				{
					concept: details.concept,
					question: details.question,
					attemptId: blockId,
					type: details.type,
				},
				new Date(),
			);
		} catch (error) {
			ctx.ui?.notify?.(`FSRS state could not be updated: ${errorText(error)}. The quiz result remains recorded.`, "warning");
		}
	});

	pi.registerTool({
		name: "fsrs_due_queue",
		label: "FSRS due review queue",
		description:
			"List FSRS cards whose exact next_review timestamp has arrived for the current subject, sorted oldest-first. Pass each returned fsrsCardId to the quiz tool when reviewing that card. Call at session start and once more before the end-of-session pipeline.",
		promptSnippet:
			"Call fsrs_due_queue before the Probe, and pass each due entry's fsrsCardId to its quiz call. Recheck once before the end-of-session pipeline for cards that became due during the session.",
		promptGuidelines: [
			"Review every FSRS card returned by fsrs_due_queue before the Probe. Pass the exact fsrsCardId from that entry to the quiz tool so the existing card is rescheduled instead of creating a new one.",
			"Call fsrs_due_queue once more before the end-of-session pipeline; review any cards that became due during the session, then do not recheck again in that session.",
			"Only answered quiz results change FSRS state; cancelled, expired or unavailable quizzes never do.",
		],
		parameters: EMPTY_TOOL_PARAMETERS as any,
		async execute(_toolCallId, _params, _signal, _onUpdate, ctx) {
			try {
				const root = resolveSubjectRoot(ctx);
				if (!root) {
					return {
						content: [{ type: "text", text: "No course subject could be derived from the linked session note; the FSRS due queue is unavailable." }],
						details: { subjectRoot: null, due: [] },
					};
				}
				const due = dueBlocks(root, new Date());
				const text = due.length
					? due.map((entry) => `fsrsCardId=${entry.fsrsCardId} (last quiz ${entry.quizBlockId})${entry.concept ? ` (${entry.concept})` : ""} — next_review ${entry.next_review}`).join("\n")
					: "No quiz cards are due at this time.";
				return {
					content: [{ type: "text", text }],
					details: { subjectRoot: root, due },
				};
			} catch (error) {
				const message = `FSRS due queue unavailable: ${errorText(error)}. The index was left untouched.`;
				return {
					content: [{ type: "text", text: message }],
					details: { subjectRoot: subjectRoot ?? null, due: [], error: message },
				};
			}
		},
	});
}
