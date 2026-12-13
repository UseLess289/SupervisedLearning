export interface QuizOptionWithValue {
	value: string;
}

interface ArrangeQuizOptions {
	multiSelect: boolean;
	shuffle: boolean;
	correctValue?: string;
}

/**
 * Assigns each correct-answer position as evenly as possible for each option
 * count. The state is intentionally in-memory and owned by one extension
 * instance, so calling reset starts a fresh Pi session's sequence.
 */
export function createCorrectPositionBalancer(random: () => number = Math.random) {
	const countsByOptionCount = new Map<number, number[]>();

	function shuffle<T>(items: T[]): T[] {
		const shuffled = [...items];
		for (let i = shuffled.length - 1; i > 0; i--) {
			const j = Math.floor(random() * (i + 1));
			[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
		}
		return shuffled;
	}

	return {
		arrange<T extends QuizOptionWithValue>(options: readonly T[], config: ArrangeQuizOptions): T[] {
			if (!config.shuffle) return [...options];
			if (config.multiSelect || !config.correctValue) return shuffle([...options]);

			const correctOption = options.find((option) => option.value === config.correctValue);
			if (!correctOption || options.length < 2) return shuffle([...options]);

			let counts = countsByOptionCount.get(options.length);
			if (!counts) {
				counts = Array(options.length).fill(0);
				countsByOptionCount.set(options.length, counts);
			}

			const fewest = Math.min(...counts);
			const tiedPositions = counts.flatMap((count, index) => count === fewest ? [index] : []);
			const correctPosition = tiedPositions[Math.floor(random() * tiedPositions.length)];
			counts[correctPosition]++;

			const distractors = shuffle(options.filter((option) => option.value !== config.correctValue));
			distractors.splice(correctPosition, 0, correctOption);
			return distractors;
		},

		reset(): void {
			countsByOptionCount.clear();
		},
	};
}
