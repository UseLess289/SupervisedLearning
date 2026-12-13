/**
 * fsrs-index — JSON persistence of FSRS card state and append-only attempt
 * history per subject.
 *
 * State lives at `<subjectRoot>/.fsrs-index.json` (e.g.
 * `S7/<Subject>/.fsrs-index.json`) and maps stable fsrsCardId -> entry.
 * Attempts live in `.fsrs-history.jsonl`. Index writes are atomic (tmp file +
 * rename) with mode 0o600 and retain a `.bak` copy of the previous valid file.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import type { Rating } from "ts-fsrs";
import {
	applyReview,
	isDue,
	ratingFromQuizResult,
	type FsrsCardState,
	type QuizResultLike,
} from "./fsrs-scheduler.ts";

export const FSRS_INDEX_FILENAME = ".fsrs-index.json";
export const FSRS_HISTORY_FILENAME = ".fsrs-history.jsonl";

export interface FsrsIndexEntry extends FsrsCardState {
	concept?: string;
	question?: string;
	lastQuizBlockId?: string;
	updatedAt: string; // ISO date of the last recorded outcome
}

export type FsrsIndex = Record<string, FsrsIndexEntry>;

export interface QuizOutcomeMeta {
	concept?: string;
	question?: string;
	attemptId?: string;
	type?: string;
}

export interface QuizAttemptEvent {
	attemptId: string;
	cardId: string;
	reviewedAt: string;
	outcome: "correct" | "incorrect" | "dontKnow";
	confidence?: QuizResultLike["confidence"];
	concept?: string;
	question?: string;
	type?: string;
}

export class FsrsIndexCorruptError extends Error {
	constructor(message: string, options?: ErrorOptions) {
		super(message, options);
		this.name = "FsrsIndexCorruptError";
	}
}

function indexPath(subjectRoot: string): string {
	return path.join(subjectRoot, FSRS_INDEX_FILENAME);
}

/** Missing indexes are empty; corrupt or unreadable indexes are reported, never discarded. */
export function loadFsrsIndex(subjectRoot: string): FsrsIndex {
	let raw: string;
	try {
		raw = fs.readFileSync(indexPath(subjectRoot), "utf-8");
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
		throw new FsrsIndexCorruptError(`Unable to read FSRS index at ${indexPath(subjectRoot)}.`, { cause: error });
	}
	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch (error) {
		throw new FsrsIndexCorruptError(`FSRS index at ${indexPath(subjectRoot)} is corrupt; it was left untouched.`, { cause: error });
	}
	if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
		throw new FsrsIndexCorruptError(`FSRS index at ${indexPath(subjectRoot)} has an invalid top-level shape; it was left untouched.`);
	}
	const index: FsrsIndex = {};
	for (const [key, value] of Object.entries(parsed)) {
		if (!value || typeof value !== "object" || Array.isArray(value)) {
			throw new FsrsIndexCorruptError(`FSRS index entry "${key}" is invalid; the index was left untouched.`);
		}
		const entry = value as Record<string, unknown>;
		if (typeof entry.stability !== "number" || !Number.isFinite(entry.stability) || typeof entry.next_review !== "string" || Number.isNaN(Date.parse(entry.next_review))) {
			throw new FsrsIndexCorruptError(`FSRS index entry "${key}" is invalid; the index was left untouched.`);
		}
		index[key] = entry as unknown as FsrsIndexEntry;
	}
	return index;
}

/** Atomic write: write to a tmp file in the same directory, then rename, mode 0o600. */
export function saveFsrsIndex(subjectRoot: string, index: FsrsIndex): void {
	fs.mkdirSync(subjectRoot, { recursive: true });
	const target = indexPath(subjectRoot);
	const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
	fs.writeFileSync(tmp, JSON.stringify(index, null, 2) + "\n", { encoding: "utf-8", mode: 0o600 });
	try {
		fs.chmodSync(tmp, 0o600);
		if (fs.existsSync(target)) {
			const backup = `${target}.bak`;
			fs.copyFileSync(target, backup);
			fs.chmodSync(backup, 0o600);
		}
		fs.renameSync(tmp, target);
	} catch (error) {
		try {
			fs.unlinkSync(tmp);
		} catch {
			// best-effort cleanup
		}
		throw error;
	}
}

/**
 * Record one answered quiz outcome: derive the FSRS rating, apply the review
 * to the card's current state (or an empty card), and persist the index.
 */
export function recordQuizOutcome(
	subjectRoot: string,
	cardId: string,
	outcome: QuizResultLike,
	meta: QuizOutcomeMeta = {},
	now: Date = new Date(),
): FsrsIndexEntry {
	if (!cardId?.trim()) throw new Error("An FSRS card ID is required to record an outcome.");
	const index = loadFsrsIndex(subjectRoot);
	const attemptId = meta.attemptId || `${cardId}:${now.toISOString()}`;
	const historyPath = path.join(subjectRoot, FSRS_HISTORY_FILENAME);
	if (fs.existsSync(historyPath)) {
		const existing = fs.readFileSync(historyPath, "utf8");
		for (const line of existing.split(/\r?\n/)) {
			if (!line.trim()) continue;
			let previousEvent: unknown;
			try {
				previousEvent = JSON.parse(line);
			} catch (error) {
				throw new Error(`FSRS attempt history at ${historyPath} is corrupt; it was left untouched.`, { cause: error });
			}
			if ((previousEvent as { attemptId?: unknown })?.attemptId === attemptId) {
				const previous = index[cardId];
				if (!previous) throw new Error(`FSRS attempt ${attemptId} is logged but card ${cardId} is missing.`);
				return previous;
			}
		}
	}
	const rating: Rating = ratingFromQuizResult(outcome);
	const previous = index[cardId];
	const state = applyReview(previous, rating, now);
	const entry: FsrsIndexEntry = {
		...state,
		concept: meta.concept?.trim() || previous?.concept || undefined,
		question: meta.question?.trim() || previous?.question || undefined,
		lastQuizBlockId: meta.attemptId || previous?.lastQuizBlockId || cardId,
		updatedAt: now.toISOString(),
	};
	index[cardId] = entry;
	saveFsrsIndex(subjectRoot, index);
	const event: QuizAttemptEvent = {
		attemptId,
		cardId,
		reviewedAt: now.toISOString(),
		outcome: outcome.dontKnow ? "dontKnow" : outcome.correct ? "correct" : "incorrect",
		confidence: outcome.confidence,
		concept: meta.concept?.trim() || previous?.concept,
		question: meta.question?.trim() || previous?.question,
		type: meta.type,
	};
	fs.appendFileSync(historyPath, `${JSON.stringify(event)}\n`, { encoding: "utf8", mode: 0o600 });
	fs.chmodSync(historyPath, 0o600);
	return entry;
}

export interface FsrsQueueEntry extends FsrsIndexEntry {
	fsrsCardId: string;
	/** Most recent quiz attempt block; legacy entries use their original card ID. */
	quizBlockId: string;
}

/** Entries whose next_review timestamp has arrived, sorted oldest-first. */
export function dueBlocks(
	subjectRoot: string,
	now: Date = new Date(),
): FsrsQueueEntry[] {
	const index = loadFsrsIndex(subjectRoot);
	return Object.entries(index)
		.filter(([, entry]) => isDue(entry, now))
		.sort((a, b) => new Date(a[1].next_review).getTime() - new Date(b[1].next_review).getTime())
		.map(([fsrsCardId, entry]) => ({
			fsrsCardId,
			quizBlockId: entry.lastQuizBlockId || fsrsCardId,
			...entry,
		}));
}

/** All valid scheduled cards, for finding the next review date even before it is due. */
export function scheduledBlocks(subjectRoot: string): FsrsQueueEntry[] {
	const index = loadFsrsIndex(subjectRoot);
	return Object.entries(index)
		.filter(([, entry]) => !Number.isNaN(Date.parse(entry.next_review)))
		.sort((a, b) => Date.parse(a[1].next_review) - Date.parse(b[1].next_review))
		.map(([fsrsCardId, entry]) => ({
			fsrsCardId,
			quizBlockId: entry.lastQuizBlockId || fsrsCardId,
			...entry,
		}));
}

/**
 * Derive the subject root from a session note path:
 * `S<n>/<Subject>/sessions/<file>.md` -> `S<n>/<Subject>`.
 * Throws when the file is not inside a sessions/ folder.
 */
export function subjectRootFromSessionFile(sessionFile: string): string {
	const directory = path.dirname(sessionFile);
	if (path.basename(directory).toLowerCase() !== "sessions") {
		throw new Error("The linked note is not inside a sessions/ folder; no subject root can be inferred.");
	}
	return path.dirname(directory);
}
