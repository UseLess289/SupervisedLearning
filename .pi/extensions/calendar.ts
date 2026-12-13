/**
 * calendar — one Google Calendar review reminder per lesson.
 *
 * The agent calls `calendar_schedule_review` once at the END of a teach
 * session. The tool derives the current subject from the md-log custom
 * session entry (same pattern as md-log.ts), loads the FSRS index for that
 * subject via .pi/lib/fsrs-index.ts (read-only), and creates a SINGLE
 * deduplicated event ("Révision <Subject>") at the earliest next_review
 * date, 09:00 local (tomorrow 09:00 if that slot has passed — never a past
 * timestamp), via .pi/lib/calendar-bridge.ts (Google Calendar REST v3 using
 * the configured OAuth credentials outside the repo).
 *
 * Set PI_CALENDAR=0 to disable entirely. Calendar failures never break the
 * session — everything is wrapped in try/catch.
 *
 * Tool:
 *   calendar_schedule_review — schedule the end-of-lesson review reminder (no params).
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import * as path from "node:path";
import {
	earliestReviewBatch,
	loadCalendarAuth,
	scheduleReviewReminder,
	type CalendarAuth,
	type DueBlock,
	type FetchImpl,
} from "../lib/calendar-bridge.ts";

// Pi's TypeBox validator also accepts JSON Schema; no params for this tool.
const TYPEBOX_KIND = Symbol.for("TypeBox.Kind");
const NO_PARAMS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {},
	required: [],
};

/** Subject root from the linked md-log note: .../S7/<Subject>/sessions/<file>.md */
function subjectRootFromLogFile(logFile: string): string | null {
	const directory = path.dirname(logFile);
	if (path.basename(directory).toLowerCase() !== "sessions") return null;
	return path.dirname(directory);
}

function linkedLogFile(ctx: any): string | null {
	let logFile: string | null = null;
	for (const entry of ctx.sessionManager.getEntries()) {
		if (entry.type === "custom" && entry.customType === "md-log") {
			const file = (entry.data as { file?: string | null } | undefined)?.file;
			if (file) logFile = file;
		}
	}
	return logFile;
}

async function loadScheduledBlocks(subjectRoot: string): Promise<DueBlock[]> {
	// FSRS state is read-only here: include future cards as well as already-due
	// cards so an end-of-session reminder can be scheduled for the next review.
	const mod = await import("../lib/fsrs-index.ts");
	const scheduled = mod.scheduledBlocks(subjectRoot);
	const blocks = Array.isArray(scheduled) ? scheduled : [];
	return blocks
		.map((b: any) => ({
			quizBlockId: typeof b?.fsrsCardId === "string" ? b.fsrsCardId : typeof b?.quizBlockId === "string" ? b.quizBlockId : typeof b?.blockId === "string" ? b.blockId : undefined,
			concept: typeof b?.concept === "string" ? b.concept : undefined,
			next_review: typeof b?.next_review === "string" ? b.next_review : typeof b?.nextReview === "string" ? b.nextReview : undefined,
		}))
		.filter((b: any) => b.quizBlockId && b.next_review) as DueBlock[];
}

export async function runScheduleReview(
	ctx: any,
	dependencies: { now?: Date; auth?: CalendarAuth; fetchImpl?: FetchImpl } = {},
): Promise<string> {
	const logFile = linkedLogFile(ctx);
	if (!logFile) return "No md-log session note linked; no review reminder scheduled.";
	const subjectRoot = subjectRootFromLogFile(logFile);
	if (!subjectRoot) return "The linked note is not inside a sessions/ folder; no subject inferred.";
	const subject = path.basename(subjectRoot);
	const scheduledBlocks = await loadScheduledBlocks(subjectRoot);
	if (scheduledBlocks.length === 0) return `No scheduled FSRS cards for ${subject}; no review reminder scheduled.`;
	const now = dependencies.now ?? new Date();
	const batch = earliestReviewBatch(scheduledBlocks, now);
	if (!batch) return `No valid scheduled FSRS cards for ${subject}; no review reminder scheduled.`;
	const auth = dependencies.auth ?? loadCalendarAuth();
	const result = await scheduleReviewReminder(
		{ subject, nextReview: batch.nextReview, dueCount: batch.dueCount, concepts: batch.concepts },
		{ fetchImpl: dependencies.fetchImpl ?? fetch as any, auth, now },
	);
	if (result.updated) {
		return `Review reminder updated: "Révision ${subject}" moved to ${result.at} at 09:00 (event ${result.eventId}).`;
	}
	if (result.skipped) {
		return `Review reminder for ${subject} already exists for ${result.at} (event ${result.eventId}); nothing created.`;
	}
	return `Review reminder created: "Révision ${subject} — ${batch.dueCount} bloc(s) à réviser" on ${result.at} at 09:00 (event ${result.eventId}).`;
}

export default function calendar(pi: ExtensionAPI) {
	pi.registerTool({
		name: "calendar_schedule_review",
		label: "Schedule lesson review reminder",
		description:
			"Schedule ONE Google Calendar review reminder for the current subject at the END of a teach session: a single deduplicated event at the earliest FSRS next_review date, 09:00 local (tomorrow 09:00 if that slot has passed). Re-running on the same date never duplicates the event. Set PI_CALENDAR=0 to disable.",
		promptGuidelines: [
			"Call this exactly once at the end of every teach session, as part of the end-of-session pipeline — one reminder per lesson, not one per quiz block.",
			"PI_CALENDAR=0 disables calendar reminders entirely.",
		],
		parameters: NO_PARAMS as any,
		async execute(_toolCallId, _params, _signal, _onUpdate, ctx) {
			if (process.env.PI_CALENDAR === "0") {
				return {
					content: [{ type: "text", text: "Calendar reminders are disabled (PI_CALENDAR=0); nothing was scheduled." }],
					details: { disabled: true },
				};
			}
			try {
				const message = await runScheduleReview(ctx);
				return { content: [{ type: "text", text: message }], details: { ok: true } };
			} catch (err) {
				const message = `Calendar review reminder failed: ${err instanceof Error ? err.message : String(err)}`;
				return { content: [{ type: "text", text: message }], details: { ok: false, error: message } };
			}
		},
	});
}
