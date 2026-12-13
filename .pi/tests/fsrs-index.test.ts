import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import { Rating } from "ts-fsrs";
import {
	FSRS_INDEX_FILENAME,
	FSRS_HISTORY_FILENAME,
	dueBlocks,
	loadFsrsIndex,
	recordQuizOutcome,
	saveFsrsIndex,
	scheduledBlocks,
	subjectRootFromSessionFile,
	type FsrsIndex,
} from "../lib/fsrs-index.ts";

const NOW = new Date("2026-12-01T10:00:00.000Z");

function tempSubject(): string {
	return fs.mkdtempSync(path.join(os.tmpdir(), "fsrs-index-"));
}

test("index round-trip: save then load preserves entries", () => {
	const root = tempSubject();
	try {
		const index: FsrsIndex = {
			"quiz-aaa": {
				stability: 2.5,
				difficulty: 3.1,
				reps: 1,
				lapses: 0,
				state: 2,
				last_rating: Rating.Good,
				next_review: "2026-12-03T10:00:00.000Z",
				last_review: "2026-12-01T10:00:00.000Z",
				concept: "Tri",
				question: "Complexité du tri fusion ?",
				updatedAt: "2026-12-01T10:00:00.000Z",
			},
		};
		saveFsrsIndex(root, index);
		const loaded = loadFsrsIndex(root);
		assert.deepEqual(loaded, index);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("saveFsrsIndex writes atomically with mode 0o600 and no leftover tmp files", () => {
	const root = tempSubject();
	try {
		saveFsrsIndex(root, {});
		const target = path.join(root, FSRS_INDEX_FILENAME);
		assert.ok(fs.existsSync(target));
		const stat = fs.statSync(target);
		assert.equal(stat.mode & 0o777, 0o600);
		const leftovers = fs.readdirSync(root).filter((name) => name.endsWith(".tmp"));
		assert.deepEqual(leftovers, []);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("saveFsrsIndex keeps the previous valid index as a recoverable backup", () => {
	const root = tempSubject();
	try {
		const previous: FsrsIndex = {
			"quiz-old": {
				stability: 2, difficulty: 4, reps: 1, lapses: 0, state: 2, last_rating: Rating.Good,
				next_review: "2026-12-03T10:00:00.000Z", last_review: "2026-12-01T10:00:00.000Z",
				updatedAt: "2026-12-01T10:00:00.000Z",
			},
		};
		saveFsrsIndex(root, previous);
		saveFsrsIndex(root, {});
		assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, `${FSRS_INDEX_FILENAME}.bak`), "utf8")), previous);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("missing index is empty, but a corrupt index is preserved and reported", () => {
	const root = tempSubject();
	try {
		assert.deepEqual(loadFsrsIndex(root), {});
		assert.deepEqual(loadFsrsIndex(path.join(root, "does-not-exist")), {});
		const corrupt = "{not json";
		const indexPath = path.join(root, FSRS_INDEX_FILENAME);
		fs.writeFileSync(indexPath, corrupt, "utf-8");
		assert.throws(() => loadFsrsIndex(root), /corrupt|invalid/i);
		assert.throws(() => recordQuizOutcome(root, "quiz-new", { correct: true }, {}, NOW), /corrupt|invalid/i);
		assert.equal(fs.readFileSync(indexPath, "utf-8"), corrupt, "a failed read must never overwrite the existing index");
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("recordQuizOutcome creates then updates a card, advancing next_review", () => {
	const root = tempSubject();
	try {
		const first = recordQuizOutcome(root, "quiz-1", { correct: true }, { concept: "Tri", question: "Q1?" }, NOW);
		assert.equal(first.reps, 1);
		assert.equal(first.concept, "Tri");
		assert.equal(first.question, "Q1?");
		assert.equal(first.updatedAt, NOW.toISOString());

		const second = recordQuizOutcome(root, "quiz-1", { correct: true, confidence: "sûr" }, {}, new Date(first.next_review));
		assert.equal(second.reps, 2);
		assert.equal(second.last_rating, Rating.Easy);
		assert.ok(new Date(second.next_review).getTime() > new Date(first.next_review).getTime());
		// Meta is retained when not passed again.
		assert.equal(second.concept, "Tri");

		const loaded = loadFsrsIndex(root);
		assert.deepEqual(loaded["quiz-1"], second);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("separate attempts for one stable FSRS card update one state and append distinct history", () => {
	const root = tempSubject();
	try {
		const cardId = "quiz-stable-card";
		const first = recordQuizOutcome(
			root,
			cardId,
			{ correct: false, confidence: "hésitant" },
			{ concept: "Tri", question: "Q1?", attemptId: "quiz-attempt-1", type: "choice" },
			NOW,
		);
		const secondAt = new Date(first.next_review);
		const second = recordQuizOutcome(
			root,
			cardId,
			{ correct: true, confidence: "sûr" },
			{ concept: "Tri", question: "Q2?", attemptId: "quiz-attempt-2", type: "numeric" },
			secondAt,
		);
		const duplicateDelivery = recordQuizOutcome(
			root,
			cardId,
			{ correct: true, confidence: "sûr" },
			{ concept: "Tri", question: "Q2?", attemptId: "quiz-attempt-2", type: "numeric" },
			secondAt,
		);

		assert.deepEqual(Object.keys(loadFsrsIndex(root)), [cardId]);
		assert.equal(second.reps, first.reps + 1);
		assert.deepEqual(duplicateDelivery, second, "duplicate tool-result delivery must not schedule the same attempt twice");
		const history = fs.readFileSync(path.join(root, FSRS_HISTORY_FILENAME), "utf-8")
			.trim().split("\n").map((line) => JSON.parse(line));
		assert.equal(history.length, 2);
		assert.deepEqual(history.map((entry) => entry.attemptId), ["quiz-attempt-1", "quiz-attempt-2"]);
		assert.deepEqual(history.map((entry) => entry.cardId), [cardId, cardId]);
		assert.deepEqual(history.map((entry) => entry.outcome), ["incorrect", "correct"]);
		assert.deepEqual(history.map((entry) => entry.type), ["choice", "numeric"]);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("recordQuizOutcome maps dontKnow to Again and reschedules sooner than correct", () => {
	const root = tempSubject();
	try {
		const wrong = recordQuizOutcome(root, "quiz-w", { correct: false }, {}, NOW);
		const dontKnow = recordQuizOutcome(root, "quiz-d", { dontKnow: true, confidence: "sûr" }, {}, NOW);
		const correct = recordQuizOutcome(root, "quiz-c", { correct: true }, {}, NOW);
		assert.equal(wrong.last_rating, Rating.Again);
		assert.equal(dontKnow.last_rating, Rating.Again);
		assert.ok(new Date(wrong.next_review).getTime() < new Date(correct.next_review).getTime());
		assert.ok(new Date(dontKnow.next_review).getTime() < new Date(correct.next_review).getTime());
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("recordQuizOutcome rejects an empty quizBlockId", () => {
	const root = tempSubject();
	try {
		assert.throws(() => recordQuizOutcome(root, "  ", { correct: true }, {}, NOW));
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("dueBlocks uses exact timestamps; scheduledBlocks includes future review dates", () => {
	const root = tempSubject();
	try {
		const index: FsrsIndex = {
			"quiz-later": {
				stability: 5, difficulty: 3, reps: 2, lapses: 0, state: 2, last_rating: Rating.Good,
				next_review: "2026-12-01T23:00:00.000Z", last_review: "2026-11-30T10:00:00.000Z", updatedAt: "2026-11-30T10:00:00.000Z",
			},
			"quiz-overdue": {
				stability: 1, difficulty: 7, reps: 3, lapses: 1, state: 3, last_rating: Rating.Again,
				next_review: "2026-11-28T08:00:00.000Z", last_review: "2026-11-27T10:00:00.000Z", updatedAt: "2026-11-27T10:00:00.000Z",
			},
			"quiz-future": {
				stability: 9, difficulty: 2, reps: 5, lapses: 0, state: 2, last_rating: Rating.Easy,
				next_review: "2026-12-10T08:00:00.000Z", last_review: "2026-12-01T09:00:00.000Z", updatedAt: "2026-12-01T09:00:00.000Z",
			},
		};
		saveFsrsIndex(root, index);
		const due = dueBlocks(root, NOW); // 2026-12-01T10:00Z
		assert.deepEqual(due.map((entry) => entry.quizBlockId), ["quiz-overdue"]);
		assert.equal(due[0].last_rating, Rating.Again);
		assert.deepEqual(scheduledBlocks(root).map((entry) => entry.quizBlockId), ["quiz-overdue", "quiz-later", "quiz-future"]);
		// Nothing due at the earlier timestamp.
		assert.deepEqual(dueBlocks(root, new Date("2026-11-01T00:00:00")), []);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});

test("subjectRootFromSessionFile maps a session note to its subject root", () => {
	const session = path.join("vault", "S7", "AlgorithmiqueParallele", "sessions", "2026-12-01.md");
	assert.equal(
		subjectRootFromSessionFile(session),
		path.join("vault", "S7", "AlgorithmiqueParallele"),
	);
	assert.throws(() => subjectRootFromSessionFile(path.join("vault", "S7", "Random", "note.md")));
});
