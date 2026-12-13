function isPlainRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function gradeQuizSelection(
	selectedIndices: number[],
	correctIndices: number[],
	dontKnow = false,
): boolean | undefined {
	if (dontKnow) return undefined;
	if (selectedIndices.length !== correctIndices.length) return false;
	const selected = [...selectedIndices].sort((a, b) => a - b);
	const correct = [...correctIndices].sort((a, b) => a - b);
	return selected.every((value, index) => value === correct[index]);
}

/**
 * Order questions: the user submits a permutation of the item values. Graded by
 * exact positional match against the correct permutation. Keyed by value, never
 * by position in the original option list.
 */
export function gradeOrder(
	selectedValues: string[],
	correctValues: string[],
	dontKnow = false,
): boolean | undefined {
	if (dontKnow) return undefined;
	if (!Array.isArray(selectedValues) || !Array.isArray(correctValues)) return false;
	if (selectedValues.length !== correctValues.length) return false;
	return selectedValues.every((value, index) => value === correctValues[index]);
}

/**
 * Match questions: the user assigns each left value to a right value. Graded by
 * exact mapping — same keys, same assigned values.
 */
export function gradeMatch(
	mapping: Record<string, string>,
	correctMapping: Record<string, string>,
	dontKnow = false,
): boolean | undefined {
	if (dontKnow) return undefined;
	if (!isPlainRecord(mapping) || !isPlainRecord(correctMapping)) return false;
	const correctKeys = Object.keys(correctMapping);
	if (Object.keys(mapping).length !== correctKeys.length) return false;
	return correctKeys.every((key) => mapping[key] === correctMapping[key]);
}

export interface ClozeGrade {
	correct: boolean | undefined;
	perBlank: Record<string, boolean>;
}

/**
 * Cloze questions: one answer per blank id. Graded per blank (exact value
 * match); the overall verdict is correct only when every blank is correct.
 */
export function gradeCloze(
	answers: Record<string, string>,
	correct: Record<string, string>,
	dontKnow = false,
): ClozeGrade {
	if (dontKnow) return { correct: undefined, perBlank: {} };
	if (!isPlainRecord(answers) || !isPlainRecord(correct)) return { correct: false, perBlank: {} };
	const perBlank: Record<string, boolean> = {};
	let allCorrect = true;
	for (const id of Object.keys(correct)) {
		const ok = answers[id] === correct[id];
		perBlank[id] = ok;
		if (!ok) allCorrect = false;
	}
	// Answers for unknown blank ids count as wrong, never as an exception.
	for (const id of Object.keys(answers)) {
		if (!(id in correct)) {
			perBlank[id] = false;
			allCorrect = false;
		}
	}
	return { correct: allCorrect, perBlank };
}

/**
 * Numeric questions: graded correct when |answer - correct| is within the
 * tolerance. tolerance is absolute; tolerancePercent is relative to |correct|
 * (e.g. 5 means ±5%). When both are given, the more lenient bound wins.
 * A missing/non-finite answer is ungraded (undefined), never wrong.
 */
export function gradeNumeric(
	answer: number | undefined,
	correct: number,
	tolerance?: number,
	tolerancePercent?: number,
	dontKnow = false,
): boolean | undefined {
	if (dontKnow) return undefined;
	if (typeof answer !== "number" || !Number.isFinite(answer)) return undefined;
	if (typeof correct !== "number" || !Number.isFinite(correct)) return undefined;
	let allowed = typeof tolerance === "number" && Number.isFinite(tolerance) ? Math.abs(tolerance) : 0;
	if (typeof tolerancePercent === "number" && Number.isFinite(tolerancePercent)) {
		allowed = Math.max(allowed, (Math.abs(correct) * Math.abs(tolerancePercent)) / 100);
	}
	return Math.abs(answer - correct) <= allowed;
}
