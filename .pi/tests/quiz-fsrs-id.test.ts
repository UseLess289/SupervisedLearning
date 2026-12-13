import assert from "node:assert/strict";
import { test } from "node:test";
import { quizBlockId, resolveFsrsCardId } from "../lib/quiz-identity.ts";

test("FSRS review IDs remain stable while attempt block IDs remain unique", () => {
	const reviewAttempt = quizBlockId("new-review-attempt");
	const initialAttempt = quizBlockId("first-attempt");
	assert.notEqual(reviewAttempt, initialAttempt);
	assert.equal(resolveFsrsCardId("quiz-original-card", reviewAttempt), "quiz-original-card");
	assert.equal(resolveFsrsCardId(undefined, initialAttempt), initialAttempt);
	assert.equal(resolveFsrsCardId("  ", initialAttempt), initialAttempt);
});
