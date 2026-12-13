import assert from "node:assert/strict";
import { test } from "node:test";
import { Rating } from "ts-fsrs";
import {
	applyReview,
	isDue,
	ratingFromQuizResult,
} from "../lib/fsrs-scheduler.ts";

const NOW = new Date("2026-12-01T10:00:00.000Z");

test("rating mapping: correct -> Good, confident correct -> Easy", () => {
	assert.equal(ratingFromQuizResult({ correct: true }), Rating.Good);
	assert.equal(ratingFromQuizResult({ correct: true, confidence: "hésitant" }), Rating.Good);
	assert.equal(ratingFromQuizResult({ correct: true, confidence: "deviné" }), Rating.Good);
	assert.equal(ratingFromQuizResult({ correct: true, confidence: "sûr" }), Rating.Easy);
});

test("rating mapping: wrong -> Again, confidently wrong -> Hard (misconception), dontKnow -> Again", () => {
	assert.equal(ratingFromQuizResult({ correct: false }), Rating.Again);
	assert.equal(ratingFromQuizResult({ correct: false, confidence: "hésitant" }), Rating.Again);
	assert.equal(ratingFromQuizResult({ correct: false, confidence: "deviné" }), Rating.Again);
	assert.equal(ratingFromQuizResult({ correct: false, confidence: "sûr" }), Rating.Hard);
	assert.equal(ratingFromQuizResult({ dontKnow: true }), Rating.Again);
	assert.equal(ratingFromQuizResult({ dontKnow: true, confidence: "sûr" }), Rating.Again);
});

test("confidence modulates but never overrides the outcome evidence", () => {
	// A dontKnow stays Again even when confident; a correct answer never drops below Good.
	assert.equal(ratingFromQuizResult({ correct: false, dontKnow: true, confidence: "deviné" }), Rating.Again);
	assert.equal(ratingFromQuizResult({ correct: true, confidence: "deviné" }), Rating.Good);
});

test("applyReview on an empty card advances next_review and counts the rep", () => {
	const state = applyReview(undefined, Rating.Good, NOW);
	assert.ok(state.reps >= 1);
	assert.ok(state.stability > 0);
	assert.ok(new Date(state.next_review).getTime() > NOW.getTime());
	assert.equal(state.last_rating, Rating.Good);
	assert.equal(state.last_review, NOW.toISOString());
});

test("wrong and dontKnow reschedule sooner than correct", () => {
	const correct = applyReview(undefined, Rating.Good, NOW);
	const wrong = applyReview(undefined, Rating.Again, NOW);
	const dontKnow = applyReview(undefined, ratingFromQuizResult({ dontKnow: true }), NOW);
	const correctDue = new Date(correct.next_review).getTime();
	assert.ok(new Date(wrong.next_review).getTime() < correctDue, "wrong must be sooner than correct");
	assert.ok(new Date(dontKnow.next_review).getTime() < correctDue, "dontKnow must be sooner than correct");
});

test("repeated reviews advance next_review further into the future", () => {
	let state = applyReview(undefined, Rating.Good, NOW);
	const firstDue = new Date(state.next_review).getTime();
	state = applyReview(state, Rating.Good, new Date(firstDue));
	const secondDue = new Date(state.next_review).getTime();
	assert.ok(secondDue > firstDue, "next_review must advance after a successful review");
	assert.equal(state.reps, 2);
	assert.equal(state.last_rating, Rating.Good);
});

test("a confidently wrong answer (Hard) schedules sooner than a plain Good", () => {
	const good = applyReview(undefined, Rating.Good, NOW);
	const hard = applyReview(undefined, Rating.Hard, NOW);
	assert.ok(new Date(hard.next_review).getTime() < new Date(good.next_review).getTime());
});

test("isDue compares the scheduled timestamp, not just its calendar day", () => {
	const now = new Date("2026-12-01T08:00:00.000Z");
	assert.equal(isDue({ next_review: "2026-12-01T23:30:00.000Z" }, now), false);
	assert.equal(isDue({ next_review: "2026-12-01T08:00:00.000Z" }, now), true);
	assert.equal(isDue({ next_review: "2026-12-01T00:00:00.000Z" }, now), true);
	assert.equal(isDue({ next_review: "2026-12-02T00:00:00.000Z" }, now), false);
	assert.equal(isDue({ next_review: "not-a-date" }, now), false);
});
