import assert from "node:assert/strict";
import { test } from "node:test";
import {
	gradeCloze,
	gradeMatch,
	gradeNumeric,
	gradeOrder,
	gradeQuizSelection,
} from "../lib/quiz-grading.ts";

test("gradeQuizSelection: exact set match, dontKnow is undefined", () => {
	assert.equal(gradeQuizSelection([2], [2]), true);
	assert.equal(gradeQuizSelection([1], [2]), false);
	assert.equal(gradeQuizSelection([1, 2], [2, 1]), true);
	assert.equal(gradeQuizSelection([1], [1, 2]), false);
	assert.equal(gradeQuizSelection([], [1], true), undefined);
});

test("gradeOrder: exact permutation, position matters", () => {
	assert.equal(gradeOrder(["a", "b", "c"], ["a", "b", "c"]), true);
	assert.equal(gradeOrder(["c", "b", "a"], ["a", "b", "c"]), false);
	assert.equal(gradeOrder(["a", "c", "b"], ["a", "b", "c"]), false);
	// length mismatch is never correct
	assert.equal(gradeOrder(["a", "b"], ["a", "b", "c"]), false);
	assert.equal(gradeOrder(["a", "b", "c", "d"], ["a", "b", "c"]), false);
	// dontKnow is a distinct ungraded signal
	assert.equal(gradeOrder(["a", "b", "c"], ["a", "b", "c"], true), undefined);
	assert.equal(gradeOrder([], [], true), undefined);
	// bad input never throws, never graded correct
	assert.equal(gradeOrder(undefined as any, ["a"]), false);
	assert.equal(gradeOrder(["a"], undefined as any), false);
});

test("gradeMatch: exact mapping by value", () => {
	const correct = { termA: "def1", termB: "def2" };
	assert.equal(gradeMatch({ termA: "def1", termB: "def2" }, correct), true);
	// key order in the object does not matter
	assert.equal(gradeMatch({ termB: "def2", termA: "def1" }, correct), true);
	// wrong assignment
	assert.equal(gradeMatch({ termA: "def2", termB: "def1" }, correct), false);
	// missing key
	assert.equal(gradeMatch({ termA: "def1" }, correct), false);
	// extra key
	assert.equal(gradeMatch({ termA: "def1", termB: "def2", termC: "def1" }, correct), false);
	// dontKnow
	assert.equal(gradeMatch({ termA: "def1", termB: "def2" }, correct, true), undefined);
	// bad input never throws
	assert.equal(gradeMatch(undefined as any, correct), false);
	assert.equal(gradeMatch({}, undefined as any), false);
});

test("gradeCloze: per-blank verdicts, overall only when all correct", () => {
	const correct = { "1": "paris", "2": "france" };
	assert.deepEqual(gradeCloze({ "1": "paris", "2": "france" }, correct), {
		correct: true,
		perBlank: { "1": true, "2": true },
	});
	assert.deepEqual(gradeCloze({ "1": "lyon", "2": "france" }, correct), {
		correct: false,
		perBlank: { "1": false, "2": true },
	});
	// missing blank counts as wrong
	assert.deepEqual(gradeCloze({ "1": "paris" }, correct), {
		correct: false,
		perBlank: { "1": true, "2": false },
	});
	// dontKnow: ungraded overall, no per-blank verdicts
	assert.deepEqual(gradeCloze({ "1": "paris", "2": "france" }, correct, true), {
		correct: undefined,
		perBlank: {},
	});
	// bad input never throws
	assert.deepEqual(gradeCloze(undefined as any, correct), { correct: false, perBlank: {} });
	assert.equal(gradeCloze({}, undefined as any).correct, false);
});

test("gradeNumeric: tolerance edges", () => {
	// exact
	assert.equal(gradeNumeric(42, 42), true);
	// absolute tolerance, edges inclusive
	assert.equal(gradeNumeric(42.5, 42, 0.5), true);
	assert.equal(gradeNumeric(41.5, 42, 0.5), true);
	assert.equal(gradeNumeric(42.51, 42, 0.5), false);
	// percent tolerance: 5% of 200 = 10
	assert.equal(gradeNumeric(210, 200, undefined, 5), true);
	assert.equal(gradeNumeric(190, 200, undefined, 5), true);
	assert.equal(gradeNumeric(210.01, 200, undefined, 5), false);
	// both given: the more lenient bound wins (tolerance 1 vs 5% of 200 = 10)
	assert.equal(gradeNumeric(209, 200, 1, 5), true);
	assert.equal(gradeNumeric(191, 200, 1, 5), true);
	// zero correct with percent tolerance still allows absolute tolerance
	assert.equal(gradeNumeric(0.4, 0, 0.5), true);
	assert.equal(gradeNumeric(0.6, 0, 0.5), false);
	// dontKnow / missing answer are ungraded, never wrong
	assert.equal(gradeNumeric(999, 42, 0, 0, true), undefined);
	assert.equal(gradeNumeric(undefined, 42), undefined);
	assert.equal(gradeNumeric(Number.NaN, 42), undefined);
	// bad correct value never throws
	assert.equal(gradeNumeric(1, Number.NaN), undefined);
});
