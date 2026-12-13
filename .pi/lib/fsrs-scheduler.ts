/**
 * fsrs-scheduler — pure, testable wrapper around ts-fsrs (v6).
 *
 * One FSRS state per stable learning card ID. All functions take `now`
 * explicitly so tests are deterministic. Rating derivation from a quiz
 * result: correct -> Good (Easy when confidence is "sûr"), wrong -> Again
 * (Hard when confidence is "sûr" — a confidently wrong answer signals a
 * misconception), dontKnow -> Again. Confidence modulates the rating but is
 * never the sole evidence.
 */

import { FSRS, Rating, createEmptyCard, type Card } from "ts-fsrs";

export type Confidence = "sûr" | "hésitant" | "deviné";

export interface QuizResultLike {
	correct?: boolean;
	dontKnow?: boolean;
	confidence?: Confidence;
}

/** Minimal persisted card state (subset of the ts-fsrs Card we keep). */
export interface FsrsCardState {
	stability: number;
	difficulty: number;
	reps: number;
	lapses: number;
	state: number;
	last_rating: Rating;
	next_review: string; // ISO date
	last_review: string | null; // ISO date
}

const fsrs = new FSRS({});

/** Map a quiz outcome to an FSRS rating. Confidence modulates, never decides alone. */
export function ratingFromQuizResult(result: QuizResultLike): Rating {
	if (result.dontKnow) return Rating.Again;
	if (result.correct) return result.confidence === "sûr" ? Rating.Easy : Rating.Good;
	// Confidently wrong signals a misconception -> Hard; otherwise a plain lapse.
	return result.confidence === "sûr" ? Rating.Hard : Rating.Again;
}

/** Rebuild a ts-fsrs Card from a persisted state (or start from an empty card). */
function cardFromState(state: Partial<FsrsCardState> | undefined, now: Date): Card {
	if (!state || typeof state.stability !== "number" || typeof state.difficulty !== "number") {
		return createEmptyCard(now);
	}
	return {
		due: state.next_review ? new Date(state.next_review) : now,
		stability: state.stability,
		difficulty: state.difficulty,
		scheduled_days: 0,
		learning_steps: 0,
		reps: typeof state.reps === "number" ? state.reps : 0,
		lapses: typeof state.lapses === "number" ? state.lapses : 0,
		state: typeof state.state === "number" ? (state.state as Card["state"]) : 0,
		last_review: state.last_review ? new Date(state.last_review) : undefined,
	};
}

/**
 * Apply a review to a card state (or an empty card for a first review) and
 * return the new persisted state with ISO dates.
 */
export function applyReview(
	state: Partial<FsrsCardState> | undefined,
	rating: Rating,
	now: Date,
): FsrsCardState {
	const card = cardFromState(state, now);
	const { card: next } = fsrs.next(card, now, rating);
	return {
		stability: next.stability,
		difficulty: next.difficulty,
		reps: next.reps,
		lapses: next.lapses,
		state: next.state as number,
		last_rating: rating,
		next_review: next.due.toISOString(),
		last_review: next.last_review ? next.last_review.toISOString() : now.toISOString(),
	};
}

/** A card is due when its scheduled timestamp has arrived. */
export function isDue(entry: { next_review: string }, now: Date): boolean {
	const due = new Date(entry.next_review);
	if (Number.isNaN(due.getTime())) return false;
	return due.getTime() <= now.getTime();
}
