import assert from "node:assert/strict";
import { test } from "node:test";
import { formatQuizCallout } from "../lib/quiz-log.ts";
import { createCorrectPositionBalancer, type QuizOptionWithValue } from "../lib/quiz-position.ts";
import { gradeQuizSelection } from "../lib/quiz-grading.ts";

interface Option extends QuizOptionWithValue {
	label: string;
}

function cyclingRandom(values: number[]) {
	let index = 0;
	return () => values[index++ % values.length];
}

function optionsWithCorrectAt(count: number, sourceIndex: number): Option[] {
	const options = Array.from({ length: count }, (_, index) => ({
		value: `answer-${index}`,
		label: `Answer ${index}`,
	}));
	const [correct] = options.splice(sourceIndex, 1);
	return [...options.slice(0, sourceIndex), { ...correct, value: "correct", label: "Correct answer" }, ...options.slice(sourceIndex)];
}

test("single-select correct positions stay balanced for a series regardless of model order", () => {
	const arranger = createCorrectPositionBalancer(cyclingRandom([0.91, 0.17, 0.63, 0.38]));
	const positions: number[] = [];
	const distractorOrders = new Set<string>();

	for (let question = 0; question < 16; question++) {
		const sourceIndex = (question * 3) % 4;
		const arranged = arranger.arrange(optionsWithCorrectAt(4, sourceIndex), {
			multiSelect: false,
			shuffle: true,
			correctValue: "correct",
		});
		positions.push(arranged.findIndex((option) => option.value === "correct") + 1);
		distractorOrders.add(arranged.filter((option) => option.value !== "correct").map((option) => option.value).join(","));
	}

	const counts = Array(4).fill(0);
	for (const position of positions) counts[position - 1]++;
	assert.deepEqual(counts, [4, 4, 4, 4]);
	assert.ok(distractorOrders.size > 1, "distractors should be independently shuffled");
});

test("option cardinalities have independent balanced position counts", () => {
	const arranger = createCorrectPositionBalancer(cyclingRandom([0.72, 0.13, 0.49, 0.88, 0.31]));
	const positions = new Map<number, number[]>();

	for (let question = 0; question < 25; question++) {
		const count = question % 2 === 0 ? 3 : 5;
		const arranged = arranger.arrange(optionsWithCorrectAt(count, question % count), {
			multiSelect: false,
			shuffle: true,
			correctValue: "correct",
		});
		const sequence = positions.get(count) ?? [];
		sequence.push(arranged.findIndex((option) => option.value === "correct") + 1);
		positions.set(count, sequence);
	}

	for (const [cardinality, sequence] of positions) {
		const counts = Array(cardinality).fill(0);
		for (const position of sequence) counts[position - 1]++;
		assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, `${cardinality} options: ${counts}`);
	}
});

test("starting a new session resets the in-memory position sequence", () => {
	const arranger = createCorrectPositionBalancer(() => 0);
	const options = optionsWithCorrectAt(4, 0);
	const config = { multiSelect: false, shuffle: true, correctValue: "correct" };
	const firstPosition = arranger.arrange(options, config).findIndex((option) => option.value === "correct") + 1;
	const nextPosition = arranger.arrange(options, config).findIndex((option) => option.value === "correct") + 1;
	assert.equal(firstPosition, 1);
	assert.equal(nextPosition, 2);

	arranger.reset();
	const firstPositionOfNewSession = arranger.arrange(options, config).findIndex((option) => option.value === "correct") + 1;
	assert.equal(firstPositionOfNewSession, firstPosition);
});

test("permuted values keep grading and the logged correction tied to displayed labels", () => {
	const arranger = createCorrectPositionBalancer(cyclingRandom([0.58, 0.24, 0.81]));
	const arranged = arranger.arrange(optionsWithCorrectAt(4, 3), {
		multiSelect: false,
		shuffle: true,
		correctValue: "correct",
	});
	const correctIndex = arranged.findIndex((option) => option.value === "correct") + 1;
	const selected = arranged[correctIndex - 1];
	assert.equal(gradeQuizSelection([correctIndex], [correctIndex]), true);
	assert.equal(gradeQuizSelection([correctIndex === 1 ? 2 : 1], [correctIndex]), false);
	assert.equal(selected.label, "Correct answer");

	const callout = formatQuizCallout({
		status: "answered",
		question: "Which value is correct?",
		mode: "single-select",
		options: arranged.map((option, index) => ({ index: index + 1, label: option.label })),
		answers: [{ index: correctIndex, label: selected.label, value: selected.value }],
		correctIndices: [correctIndex],
		correct: true,
		explanation: "The value is correct.",
	});
	const loggedOptions = [...callout.matchAll(/^> (\d+)\. (.+)$/gm)].map((match) => `${match[1]}. ${match[2]}`);
	assert.deepEqual(loggedOptions, arranged.map((option, index) => `${index + 1}. ${option.label}`));
	assert.ok(callout.includes(`Réponse choisie : ${correctIndex}. Correct answer`));
	assert.ok(callout.includes(`Bonne réponse : ${correctIndex}. Correct answer`));
});

test("shuffle false preserves semantic order and multi-select remains independently shuffled", () => {
	const arranger = createCorrectPositionBalancer(() => 0);
	const options = optionsWithCorrectAt(4, 2);
	assert.deepEqual(arranger.arrange(options, { multiSelect: false, shuffle: false, correctValue: "correct" }), options);

	const shuffledMulti = arranger.arrange(options, { multiSelect: true, shuffle: true, correctValue: "correct" });
	assert.notDeepEqual(shuffledMulti.map((option) => option.value), options.map((option) => option.value));
	assert.deepEqual(new Set(shuffledMulti.map((option) => option.value)), new Set(options.map((option) => option.value)));
});

test("ties for the next balanced position are randomized", () => {
	const pickFirstTie = createCorrectPositionBalancer(() => 0);
	const pickLastTie = createCorrectPositionBalancer(() => 0.99);
	const options = optionsWithCorrectAt(4, 0);
	const config = { multiSelect: false, shuffle: true, correctValue: "correct" };
	const firstPosition = pickFirstTie.arrange(options, config).findIndex((option) => option.value === "correct");
	const lastPosition = pickLastTie.arrange(options, config).findIndex((option) => option.value === "correct");
	assert.notEqual(firstPosition, lastPosition);
});
