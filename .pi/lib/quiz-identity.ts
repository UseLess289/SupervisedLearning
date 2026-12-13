import { createHash } from "node:crypto";

/** A reproducible Obsidian block ID for the same Pi tool call, live or backfilled. */
export function quizBlockId(toolCallId: string | undefined): string | undefined {
	if (!toolCallId?.trim()) return undefined;
	const digest = createHash("sha256").update(toolCallId).digest("hex");
	return `quiz-${digest}`;
}

/** Reuse the requested stable card ID for a review, or seed a new card from this attempt's block ID. */
export function resolveFsrsCardId(requestedCardId: string | undefined, attemptBlockId: string | undefined): string | undefined {
	return requestedCardId?.trim() || attemptBlockId;
}
