import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import {
	Editor,
	type EditorTheme,
	Key,
	Text,
	matchesKey,
	truncateToWidth,
	wrapTextWithAnsi,
} from "@mariozechner/pi-tui";
import { Type } from "@sinclair/typebox";
import { randomUUID } from "node:crypto";
import {
	gradeCloze,
	gradeMatch,
	gradeNumeric,
	gradeOrder,
	gradeQuizSelection,
} from "../lib/quiz-grading.ts";
import { quizBlockId, resolveFsrsCardId } from "../lib/quiz-identity.ts";
import { createCorrectPositionBalancer } from "../lib/quiz-position.ts";
import {
	cleanupObsidianQuiz,
	publishObsidianFeedback,
	waitForObsidianAck,
	waitForObsidianAnswer,
	type BridgeFeedback,
	type BridgeOutcome,
} from "../lib/quiz-bridge.ts";

// ────────────────────────────────────────────────────────────────────────────
// quiz — a GRADED sibling of ask_user_question.
//
// Where ask_user_question collects a preference/decision with no notion of
// right or wrong, `quiz` poses a question that HAS a correct answer, grades the
// user's selection instantly, and shows tight feedback (✓/✗ + the correct
// answer + an optional explanation) to both the user and the agent.
//
// It is intentionally options-only: single-select or multi-select. There is no
// free-text mode and no "Other" option, because a free-text answer can't be
// graded against a correct index.
// ────────────────────────────────────────────────────────────────────────────

interface QuizOption {
	label: string;
	value: string;
	description?: string;
}

interface DisplayOption extends QuizOption {
	id: string;
	index: number;
	isSubmit?: boolean;
}

interface OptionAnswer {
	label: string;
	value: string;
	index: number; // 1-based, matches the number shown to the user
}

// ────────────────────────────────────────────────────────────────────────────
// Six question types. `type` discriminates them; each type has its own payload
// params, validated at runtime in execute() (no TypeBox unions for payloads).
// ────────────────────────────────────────────────────────────────────────────
type QuizType = "choice" | "order" | "match" | "cloze" | "numeric" | "diagram";

const QUIZ_TYPES: QuizType[] = ["choice", "order", "match", "cloze", "numeric", "diagram"];

interface MatchItem {
	label: string;
	value: string;
}

interface ClozeBlank {
	id: string;
	options: QuizOption[]; // display-shuffled
	correctValue: string;
}

interface ImageSpec {
	format?: string;
	url?: string;
	content?: string;
}

// Normalized, display-ready quiz of any type. correctAnswer is always keyed by
// stable value/id, never by position.
interface QuizSpec {
	type: QuizType;
	question: string;
	context?: string;
	explanation: string;
	// choice / diagram / order
	options?: QuizOption[]; // display order (shuffled unless order is the tested skill)
	mode: QuizMode;
	correctIndices: number[]; // choice/diagram: 1-based display indices
	// order
	correctValues?: string[]; // correct permutation, by value
	// match
	matchLeft?: MatchItem[];
	matchRight?: MatchItem[]; // display-shuffled
	correctMapping?: Record<string, string>;
	// cloze
	clozeText?: string;
	blanks?: ClozeBlank[];
	// numeric
	numericAnswer?: number;
	tolerance?: number;
	tolerancePercent?: number;
	// diagram
	image?: ImageSpec;
}

// What the user actually submitted, in per-type shape.
interface TypedResponse {
	dontKnow: boolean;
	note?: string;
	confidence?: "sûr" | "hésitant" | "deviné";
	answers?: OptionAnswer[]; // choice/diagram
	orderedValues?: string[]; // order: values in the user's submitted order
	mapping?: Record<string, string>; // match
	clozeAnswers?: Record<string, string>; // cloze
	number?: number; // numeric
}

// The always-present "I don't know" choice. It is NOT a real option: it never
// participates in shuffling, has no correct-answer value, and produces a
// distinct signal (dontKnow) rather than a right/wrong grade — so an honest
// "I don't know" is never confused with a lucky or unlucky guess.
const DONT_KNOW_VALUE = "__dont_know__";
const DONT_KNOW_LABEL = "I don't know";
const DONT_KNOW_INDEX = 0; // real options are 1-based; submit uses -1

// Unified response from either ask* component. answers holds the real
// selections (empty when dontKnow); note is the optional free-text the user
// typed in the always-present note field (kept only when non-empty).
interface QuizResponse {
	dontKnow: boolean;
	note?: string;
	confidence?: "sûr" | "hésitant" | "deviné";
	answers: OptionAnswer[];
}

type QuizStatus = "answered" | "cancelled" | "expired" | "unavailable";
type QuizMode = "single-select" | "multi-select";

interface DisplayedOption {
	index: number; // 1-based, in the final (possibly shuffled) display order
	label: string;
	description?: string;
}

interface QuizResultDetails {
	status: QuizStatus;
	type: QuizType;
	fsrsCardId?: string;
	question: string;
	context?: string;
	mode: QuizMode;
	answers: OptionAnswer[];
	correctIndices: number[];
	options?: DisplayedOption[]; // full option list in display order, for the transcript
	correct?: boolean;
	dontKnow?: boolean; // user selected "I don't know" instead of guessing
	note?: string; // optional free-text from the always-present note field (any answer)
	confidence?: "sûr" | "hésitant" | "deviné";
	explanation?: string;
	message?: string;
	// per-type grading details
	order?: { selectedValues: string[]; correctValues: string[] };
	match?: { mapping: Record<string, string>; correctMapping: Record<string, string> };
	cloze?: { answers: Record<string, string>; correct: Record<string, string>; perBlank: Record<string, boolean> };
	numeric?: { answer?: number; correct: number; tolerance?: number; tolerancePercent?: number };
	image?: ImageSpec;
}

const OptionSchema = Type.Object({
	label: Type.String({ description: "Display label for the answer option." }),
	value: Type.Optional(
		Type.String({ description: "Optional machine-readable value returned for the option. Defaults to the label." }),
	),
	description: Type.Optional(Type.String({ description: "Optional extra detail shown below the option." })),
});

const QuizParams = Type.Object({
	concept: Type.Optional(Type.String({
		description: "For a course quiz, the exact concept name as written in syllabus.md. Omit only for quizzes outside a course syllabus.",
	})),
	fsrsCardId: Type.Optional(Type.String({
		description: "When re-testing an existing FSRS card, pass its exact fsrsCardId from fsrs_due_queue. Omit for a new learning target.",
	})),
	question: Type.String({
		description: "The single quiz question to ask. Ask exactly one question per tool call.",
	}),
	details: Type.Optional(
		Type.String({ description: "Optional extra context or instructions shown under the question." }),
	),
	type: Type.Optional(
		Type.String({
			description:
				'Question type: "choice" (default) | "order" | "match" | "cloze" | "numeric" | "diagram". Use the simplest type that can grade the skill: choice for diagnostics/recognition, order for sequences/protocols/pipelines, match for terminology/definitions, cloze for fill-in-the-blank, numeric for computations, diagram for spatial understanding with an SVG. Probe questions are always choice.',
		}),
	),
	options: Type.Optional(
		Type.Array(OptionSchema, {
			description:
				"The answer options (2 or more) for type choice/diagram, or the items to rank for type order. Give each option a stable `value`; you reference the correct one by that value in correctAnswer. Not used by match/cloze/numeric.",
		}),
	),
	multiSelect: Type.Optional(
		Type.Boolean({ description: "choice/diagram only. Set to true when more than one option is correct and the user must select all of them." }),
	),
	correctAnswer: Type.Optional(
		Type.Union([Type.String(), Type.Array(Type.String()), Type.Record(Type.String(), Type.String())], {
			description:
				'REQUIRED for choice/diagram/order/match. The correct answer keyed by stable value, never by position. choice single-select: a single option value string (e.g. "mercury"). choice multi-select: an array of value strings (e.g. ["belize", "niue"]) — exact-set match. order: an array of ALL option values in the correct order (a full permutation). match: an object mapping each matchLeft value to its correct matchRight value, e.g. {"term-a": "def-1"}. Not used by cloze (blanks carry correctValue) or numeric (use numericAnswer).',
		}),
	),
	matchLeft: Type.Optional(
		Type.Array(OptionSchema, {
			description: 'match only: the left-side items (2 or more), e.g. terms. Each needs a stable `value`; correctAnswer maps these values to matchRight values.',
		}),
	),
	matchRight: Type.Optional(
		Type.Array(OptionSchema, {
			description: "match only: the right-side items (2 or more), e.g. definitions. Shuffled for display automatically.",
		}),
	),
	clozeText: Type.Optional(
		Type.String({
			description: 'cloze only: the text with {{1}}, {{2}}, ... placeholders where the blanks go, e.g. "The capital of {{1}} is {{2}}."',
		}),
	),
	blanks: Type.Optional(
		Type.Array(
			Type.Object({
				id: Type.String({ description: 'Blank id matching the placeholder, without braces, e.g. "1" for {{1}}.' }),
				options: Type.Array(OptionSchema, { description: "The 2+ options for this blank.", minItems: 2 }),
				correctValue: Type.String({ description: "The correct option `value` for this blank." }),
			}),
			{ description: "cloze only: one entry per {{id}} placeholder in clozeText." },
		),
	),
	numericAnswer: Type.Optional(
		Type.Number({ description: "numeric only, REQUIRED: the correct numeric answer." }),
	),
	tolerance: Type.Optional(
		Type.Number({ description: "numeric only: absolute tolerance, e.g. 0.5 accepts correct ± 0.5." }),
	),
	tolerancePercent: Type.Optional(
		Type.Number({ description: "numeric only: relative tolerance in percent of the correct value, e.g. 5 accepts ±5%." }),
	),
	image: Type.Optional(
		Type.Object({
			format: Type.Optional(Type.String({ description: 'diagram only: "svg" when content holds inline SVG.' })),
			url: Type.Optional(Type.String({ description: "diagram only: image URL to display." })),
			content: Type.Optional(Type.String({ description: 'diagram only: inline SVG content when format is "svg".' })),
		}, { description: "diagram only: the image shown with the question (inline SVG via {format: \"svg\", content} or an {url})." }),
	),
	explanation: Type.String({
		description:
			"REQUIRED. Explanation revealed AFTER the user answers (shown whether they got it right or wrong). Use it to reinforce why the correct answer is correct.",
	}),
	shuffle: Type.Optional(
		Type.Boolean({
			description:
				"Defaults to true: options are randomly reordered before display so the correct answer isn't always in the same position. Set to false only when option order is meaningful (e.g. ordered numeric values, or an 'All/None of the above' option that must stay last). Ignored for order (items are always shuffled) and match (the right side is always shuffled).",
		}),
	),
});

function normalizeOptions(
	options: Array<{ label: string; value?: string; description?: string }> | undefined,
): QuizOption[] {
	const seen = new Set<string>();
	return (options || [])
		.map((option) => ({
			label: option.label.trim(),
			value: option.value?.trim() || option.label.trim(),
			description: option.description?.trim() || undefined,
		}))
		.filter((option) => {
			if (option.label.length === 0) return false;
			if (seen.has(option.value)) throw new Error(`duplicate option value "${option.value}"`);
			seen.add(option.value);
			return true;
		});
}

// Resolve author-supplied option value(s) to 1-based indices. Keying by value
// (not position) makes the correct answer self-documenting: the author writes
// `correctAnswer: "mercury"` and a typo becomes a hard error instead of a
// silent wrong grade.
// The harness sometimes delivers a multi-select `correctAnswer` array as a
// JSON-stringified string (e.g. '["a", "b"]') instead of a real array, because
// the schema union lists String first. Detect that case and parse it back into
// an array so grading resolves against real option values. A plain single value
// is wrapped as-is.
function coerceCorrectAnswer(correctAnswer: unknown): string[] {
	if (Array.isArray(correctAnswer)) return correctAnswer.map((v) => String(v));
	if (typeof correctAnswer !== "string") return [String(correctAnswer)];
	const trimmed = correctAnswer.trim();
	if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
		try {
			const parsed = JSON.parse(trimmed);
			if (Array.isArray(parsed)) return parsed.map((v) => String(v));
		} catch {
			// Not valid JSON — fall through and treat as a single literal value.
		}
	}
	return [correctAnswer];
}

function resolveCorrect(
	correctAnswer: unknown,
	options: QuizOption[],
): { indices: number[]; error?: string } {
	if (correctAnswer === undefined) return { indices: [], error: "correctAnswer is required" };
	const arr = coerceCorrectAnswer(correctAnswer);
	if (arr.length === 0) return { indices: [], error: "correctAnswer is required" };
	const byValue = new Map(options.map((o, i) => [o.value, i + 1]));
	const indices: number[] = [];
	for (const raw of arr) {
		const v = typeof raw === "string" ? raw.trim() : raw;
		const idx = byValue.get(v);
		if (idx === undefined) {
			const known = options.map((o) => `"${o.value}"`).join(", ");
			return { indices: [], error: `correctAnswer "${v}" does not match any option value (${known})` };
		}
		indices.push(idx);
	}
	return { indices: Array.from(new Set(indices)).sort((a, b) => a - b) };
}

// ────────────────────────────────────────────────────────────────────────────
// Runtime validation + normalization of the per-type payloads. execute() calls
// this and turns any error into a self-correcting `unavailable` result.
// ────────────────────────────────────────────────────────────────────────────
function isPlainRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function shuffleArray<T>(items: readonly T[]): T[] {
	const shuffled = [...items];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}

function parseQuizType(raw: unknown): QuizType | undefined {
	const value = typeof raw === "string" ? raw.trim() : "";
	return QUIZ_TYPES.includes(value as QuizType) ? (value as QuizType) : undefined;
}

function normalizeMatchItems(items: unknown, side: "matchLeft" | "matchRight"): { items?: MatchItem[]; error?: string } {
	if (!Array.isArray(items) || items.length < 2) {
		return { error: `type "match" requires ${side} with at least two items` };
	}
	try {
		const normalized = normalizeOptions(items as Array<{ label: string; value?: string }>);
		if (normalized.length < 2) return { error: `type "match" requires ${side} with at least two items` };
		return { items: normalized.map((o) => ({ label: o.label, value: o.value })) };
	} catch (e) {
		return { error: (e as Error).message };
	}
}

function parseImage(raw: unknown): { image?: ImageSpec; error?: string } {
	if (!isPlainRecord(raw)) {
		return { error: 'type "diagram" requires an image param: { format: "svg", content: "<svg…>" } or { url: "…" }' };
	}
	const format = typeof raw.format === "string" ? raw.format.trim() : undefined;
	const url = typeof raw.url === "string" ? raw.url.trim() : undefined;
	const content = typeof raw.content === "string" ? raw.content.trim() : undefined;
	if (format === "svg" && content) return { image: { format, content: raw.content as string } };
	if (url) return { image: { format, url } };
	return { error: 'type "diagram" image must be { format: "svg", content: "<svg…>" } or { url: "https://…" }' };
}

function buildQuizSpec(
	params: any,
	balancer: ReturnType<typeof createCorrectPositionBalancer>,
): { spec?: QuizSpec; error?: string; type: QuizType } {
	const typeRaw = typeof params.type === "string" ? params.type.trim() : "";
	if (typeRaw && !QUIZ_TYPES.includes(typeRaw as QuizType)) {
		return { error: `type "${typeRaw}" is not supported — use one of: ${QUIZ_TYPES.join(", ")}`, type: "choice" };
	}
	const type = (typeRaw || "choice") as QuizType;
	const question: string = params.question;
	const context = typeof params.details === "string" && params.details.trim() ? params.details.trim() : undefined;
	const explanation: string = typeof params.explanation === "string" ? params.explanation.trim() : "";
	const mode: QuizMode = params.multiSelect ? "multi-select" : "single-select";
	const base = { type, question, context, explanation, mode, correctIndices: [] as number[] };

	if (type === "choice" || type === "diagram") {
		let options: QuizOption[];
		try {
			options = normalizeOptions(params.options);
		} catch (e) {
			return { error: (e as Error).message, type };
		}
		if (options.length < 2) return { error: "requires at least two options", type };
		if (params.correctAnswer === undefined) return { error: "correctAnswer is required", type };
		const supplied = coerceCorrectAnswer(params.correctAnswer);
		const correctValue = mode === "single-select" && supplied.length === 1 ? supplied[0].trim() : undefined;
		options = balancer.arrange(options, {
			multiSelect: mode === "multi-select",
			shuffle: params.shuffle !== false,
			correctValue,
		});
		const { indices, error } = resolveCorrect(params.correctAnswer, options);
		if (error) return { error, type };
		let image: ImageSpec | undefined;
		if (type === "diagram") {
			if (params.image === undefined) return { error: 'type "diagram" requires an image param', type };
			const parsed = parseImage(params.image);
			if (parsed.error) return { error: parsed.error, type };
			image = parsed.image;
		}
		return { spec: { ...base, options, correctIndices: indices, image }, type };
	}

	if (type === "order") {
		if (params.multiSelect) return { error: 'type "order" does not use multiSelect — the user ranks ALL items', type };
		let items: QuizOption[];
		try {
			items = normalizeOptions(params.options);
		} catch (e) {
			return { error: (e as Error).message, type };
		}
		if (items.length < 2) return { error: 'type "order" requires at least two items in options', type };
		if (params.correctAnswer === undefined || !Array.isArray(params.correctAnswer)) {
			return { error: 'type "order" requires correctAnswer as an array of ALL option values in the correct order', type };
		}
		const correctValues = coerceCorrectAnswer(params.correctAnswer);
		const itemValues = items.map((o) => o.value);
		if (
			correctValues.length !== itemValues.length
			|| new Set(correctValues).size !== correctValues.length
			|| !correctValues.every((v) => itemValues.includes(v))
		) {
			return {
				error: `type "order" correctAnswer must be a permutation of all option values (${itemValues.map((v) => `"${v}"`).join(", ")})`,
				type,
			};
		}
		// The tested skill IS the ordering, so the items are always shuffled for display.
		return { spec: { ...base, options: shuffleArray(items), correctValues }, type };
	}

	if (type === "match") {
		if (params.multiSelect) return { error: 'type "match" does not use multiSelect', type };
		const left = normalizeMatchItems(params.matchLeft, "matchLeft");
		if (left.error) return { error: left.error, type };
		const right = normalizeMatchItems(params.matchRight, "matchRight");
		if (right.error) return { error: right.error, type };
		if (!isPlainRecord(params.correctAnswer)) {
			return { error: 'type "match" requires correctAnswer as an object mapping each matchLeft value to its matchRight value, e.g. { "term-a": "def-1" }', type };
		}
		const leftItems = left.items!;
		const rightItems = right.items!;
		const leftValues = leftItems.map((i) => i.value);
		const rightValues = new Set(rightItems.map((i) => i.value));
		const mapping = params.correctAnswer as Record<string, unknown>;
		const keys = Object.keys(mapping);
		if (keys.length !== leftValues.length || !leftValues.every((v) => v in mapping)) {
			return { error: `type "match" correctAnswer must map every matchLeft value exactly once (${leftValues.map((v) => `"${v}"`).join(", ")})`, type };
		}
		const correctMapping: Record<string, string> = {};
		for (const [k, v] of Object.entries(mapping)) {
			if (typeof v !== "string" || !rightValues.has(v)) {
				return { error: `correctAnswer maps "${k}" to "${String(v)}", which is not a matchRight value (${rightItems.map((i) => `"${i.value}"`).join(", ")})`, type };
			}
			correctMapping[k] = v;
		}
		// The right side is always shuffled for display; the left keeps the author's order.
		return { spec: { ...base, matchLeft: leftItems, matchRight: shuffleArray(rightItems), correctMapping }, type };
	}

	if (type === "cloze") {
		if (params.multiSelect) return { error: 'type "cloze" does not use multiSelect', type };
		if (params.correctAnswer !== undefined) {
			return { error: 'type "cloze" takes the correct answer per blank (blanks[].correctValue), not correctAnswer', type };
		}
		const clozeText = typeof params.clozeText === "string" ? params.clozeText.trim() : "";
		if (!clozeText) return { error: 'type "cloze" requires clozeText with {{1}}, {{2}}, ... placeholders', type };
		if (!Array.isArray(params.blanks) || params.blanks.length === 0) {
			return { error: 'type "cloze" requires a blanks array with one entry per placeholder', type };
		}
		const blanks: ClozeBlank[] = [];
		const seen = new Set<string>();
		for (const raw of params.blanks) {
			if (!isPlainRecord(raw)) return { error: "each blank must be { id, options, correctValue }", type };
			const id = typeof raw.id === "string" ? raw.id.trim() : "";
			if (!id) return { error: "each blank needs a non-empty id matching its {{id}} placeholder", type };
			if (seen.has(id)) return { error: `duplicate blank id "${id}"`, type };
			seen.add(id);
			if (!clozeText.includes(`{{${id}}}`)) return { error: `blank "${id}" has no {{${id}}} placeholder in clozeText`, type };
			let options: QuizOption[];
			try {
				options = normalizeOptions(raw.options);
			} catch (e) {
				return { error: `blank "${id}": ${(e as Error).message}`, type };
			}
			if (options.length < 2) return { error: `blank "${id}" requires at least two options`, type };
			const correctValue = typeof raw.correctValue === "string" ? raw.correctValue.trim() : "";
			if (!options.some((o) => o.value === correctValue)) {
				return { error: `blank "${id}" correctValue "${correctValue}" does not match any of its option values (${options.map((o) => `"${o.value}"`).join(", ")})`, type };
			}
			blanks.push({ id, options: shuffleArray(options), correctValue });
		}
		for (const match of clozeText.matchAll(/\{\{([^}]+)\}\}/g)) {
			const id = match[1].trim();
			if (!seen.has(id)) return { error: `clozeText has a {{${id}}} placeholder with no matching blank`, type };
		}
		return { spec: { ...base, clozeText, blanks }, type };
	}

	// numeric
	if (params.correctAnswer !== undefined) {
		return { error: 'type "numeric" takes the correct value in numericAnswer, not correctAnswer', type };
	}
	const numericAnswer = params.numericAnswer;
	if (typeof numericAnswer !== "number" || !Number.isFinite(numericAnswer)) {
		return { error: 'type "numeric" requires numericAnswer (a finite number)', type };
	}
	for (const [name, value] of [["tolerance", params.tolerance], ["tolerancePercent", params.tolerancePercent]] as const) {
		if (value !== undefined && (typeof value !== "number" || !Number.isFinite(value) || value < 0)) {
			return { error: `${name} must be a finite number >= 0`, type };
		}
	}
	return { spec: { ...base, numericAnswer, tolerance: params.tolerance, tolerancePercent: params.tolerancePercent }, type };
}

function createEditorTheme(theme: any): EditorTheme {
	return {
		borderColor: (s) => theme.fg("accent", s),
		selectList: {
			selectedPrefix: (t) => theme.fg("accent", t),
			selectedText: (t) => theme.fg("accent", t),
			description: (t) => theme.fg("muted", t),
			scrollInfo: (t) => theme.fg("dim", t),
			noMatch: (t) => theme.fg("warning", t),
		},
	};
}

function addWrapped(lines: string[], text: string, width: number, indent = ""): void {
	const contentWidth = Math.max(1, width - indent.length);
	for (const line of wrapTextWithAnsi(text, contentWidth)) {
		lines.push(truncateToWidth(`${indent}${line}`, width));
	}
}

function blankCorrectRecord(spec: QuizSpec): Record<string, string> {
	const record: Record<string, string> = {};
	for (const blank of spec.blanks ?? []) record[blank.id] = blank.correctValue;
	return record;
}

// Base details for non-answered statuses (cancelled/expired/unavailable). The
// per-type correct payloads ride along like correctIndices always did, but
// renderResult only shows the message for these statuses — nothing leaks early.
function baseDetails(spec: QuizSpec, status: QuizStatus, message?: string): QuizResultDetails {
	return {
		status,
		type: spec.type,
		question: spec.question,
		context: spec.context,
		mode: spec.mode,
		answers: [],
		correctIndices: spec.correctIndices,
		options: spec.options?.map((option, i) => ({ index: i + 1, label: option.label, description: option.description })),
		correct: undefined,
		explanation: undefined,
		message,
		order: spec.correctValues ? { selectedValues: [], correctValues: spec.correctValues } : undefined,
		match: spec.correctMapping ? { mapping: {}, correctMapping: spec.correctMapping } : undefined,
		cloze: spec.blanks ? { answers: {}, correct: blankCorrectRecord(spec), perBlank: {} } : undefined,
		numeric: spec.numericAnswer !== undefined
			? { answer: undefined, correct: spec.numericAnswer, tolerance: spec.tolerance, tolerancePercent: spec.tolerancePercent }
			: undefined,
		image: spec.image,
	};
}

function cancelledResult(spec: QuizSpec, note?: string, confidence?: QuizResponse["confidence"]) {
	const message = "User cancelled the quiz";
	return {
		content: [{ type: "text" as const, text: message }],
		details: { ...baseDetails(spec, "cancelled", message), note, confidence },
	};
}

function unavailableResult(spec: QuizSpec, message: string) {
	return {
		content: [{ type: "text" as const, text: message }],
		details: baseDetails(spec, "unavailable", message),
	};
}

function expiredResult(spec: QuizSpec, message: string) {
	return {
		content: [{ type: "text" as const, text: message }],
		details: baseDetails(spec, "expired", message),
	};
}

function formatOptionRef(options: QuizOption[], index: number): string {
	const opt = options.find((o, i) => i + 1 === index);
	return `${index}. ${opt ? opt.label : "(unknown)"}`;
}

// Grade a TypedResponse against the spec and build the answered tool result.
// "I don't know" is never counted as correct — it stays a distinct dontKnow
// signal (correct === undefined) on every type.
function buildTypedResult(spec: QuizSpec, response: TypedResponse) {
	const { dontKnow, note } = response;
	const details: QuizResultDetails = {
		status: "answered",
		type: spec.type,
		question: spec.question,
		context: spec.context,
		mode: spec.mode,
		answers: response.answers ?? [],
		correctIndices: spec.correctIndices,
		options: spec.options?.map((o, i) => ({ index: i + 1, label: o.label, description: o.description })),
		correct: undefined,
		dontKnow,
		note,
		confidence: response.confidence,
		explanation: spec.explanation,
		image: spec.image,
	};

	const dontKnowText = `User selected "I don't know" — they did not attempt an answer (a genuine knowledge gap, not a wrong guess).`;
	const tail = (correctReveal: string) => {
		let text = dontKnow ? dontKnowText : "";
		if (dontKnow) text += `\nCorrect: ${correctReveal}`;
		if (note) text += `\nUser's note: ${note}`;
		if (response.confidence) text += `\nConfidence: ${response.confidence}`;
		if (spec.explanation) text += `\nExplanation: ${spec.explanation}`;
		return text;
	};

	let correct: boolean | undefined;
	let text: string;

	if (spec.type === "order") {
		const selectedValues = response.orderedValues ?? [];
		const correctValues = spec.correctValues ?? [];
		correct = gradeOrder(selectedValues, correctValues, dontKnow);
		details.order = { selectedValues, correctValues };
		// Result answers carry the values in the USER's submitted order.
		details.answers = selectedValues.map((value, i) => {
			const opt = spec.options?.find((o) => o.value === value);
			return { label: opt?.label ?? value, value, index: i + 1 };
		});
		const correctReveal = correctValues.map((v, i) => `${i + 1}. ${spec.options?.find((o) => o.value === v)?.label ?? v}`).join(", ");
		if (dontKnow) {
			text = tail(correctReveal);
		} else {
			const selectedStr = selectedValues.map((v, i) => `${i + 1}. ${spec.options?.find((o) => o.value === v)?.label ?? v}`).join(", ");
			text = `User answered ${correct ? "correctly" : "incorrectly"}.\nYour order: ${selectedStr}\nCorrect order: ${correctReveal}`;
			if (note) text += `\nUser's note: ${note}`;
			if (response.confidence) text += `\nConfidence: ${response.confidence}`;
			if (spec.explanation) text += `\nExplanation: ${spec.explanation}`;
		}
	} else if (spec.type === "match") {
		const mapping = response.mapping ?? {};
		const correctMapping = spec.correctMapping ?? {};
		correct = gradeMatch(mapping, correctMapping, dontKnow);
		details.match = { mapping, correctMapping };
		const leftLabel = (v: string) => spec.matchLeft?.find((i) => i.value === v)?.label ?? v;
		const rightLabel = (v: string) => spec.matchRight?.find((i) => i.value === v)?.label ?? v;
		const correctReveal = Object.entries(correctMapping).map(([l, r]) => `${leftLabel(l)} → ${rightLabel(r)}`).join(", ");
		if (dontKnow) {
			text = tail(correctReveal);
		} else {
			const selectedStr = Object.entries(mapping).map(([l, r]) => `${leftLabel(l)} → ${rightLabel(r)}`).join(", ");
			text = `User answered ${correct ? "correctly" : "incorrectly"}.\nYour mapping: ${selectedStr || "(none)"}\nCorrect mapping: ${correctReveal}`;
			if (note) text += `\nUser's note: ${note}`;
			if (response.confidence) text += `\nConfidence: ${response.confidence}`;
			if (spec.explanation) text += `\nExplanation: ${spec.explanation}`;
		}
	} else if (spec.type === "cloze") {
		const answers = response.clozeAnswers ?? {};
		const correctRecord = blankCorrectRecord(spec);
		const grade = gradeCloze(answers, correctRecord, dontKnow);
		correct = grade.correct;
		details.cloze = { answers, correct: correctRecord, perBlank: grade.perBlank };
		const blankLabel = (id: string, v: string) => spec.blanks?.find((b) => b.id === id)?.options.find((o) => o.value === v)?.label ?? v;
		const correctReveal = Object.entries(correctRecord).map(([id, v]) => `{{${id}}}: ${blankLabel(id, v)}`).join(", ");
		if (dontKnow) {
			text = tail(correctReveal);
		} else {
			const selectedStr = Object.entries(answers).map(([id, v]) => `{{${id}}}: ${blankLabel(id, v)}`).join(", ");
			text = `User answered ${correct ? "correctly" : "incorrectly"}.\nYour blanks: ${selectedStr || "(none)"}\nCorrect blanks: ${correctReveal}`;
			if (note) text += `\nUser's note: ${note}`;
			if (response.confidence) text += `\nConfidence: ${response.confidence}`;
			if (spec.explanation) text += `\nExplanation: ${spec.explanation}`;
		}
	} else if (spec.type === "numeric") {
		const answer = response.number;
		correct = gradeNumeric(answer, spec.numericAnswer ?? 0, spec.tolerance, spec.tolerancePercent, dontKnow);
		details.numeric = { answer, correct: spec.numericAnswer ?? 0, tolerance: spec.tolerance, tolerancePercent: spec.tolerancePercent };
		const tol = spec.tolerance !== undefined || spec.tolerancePercent !== undefined
			? ` (tolerance: ${spec.tolerance !== undefined ? `±${spec.tolerance}` : ""}${spec.tolerance !== undefined && spec.tolerancePercent !== undefined ? ", " : ""}${spec.tolerancePercent !== undefined ? `±${spec.tolerancePercent}%` : ""})`
			: "";
		const correctReveal = `${spec.numericAnswer}${tol}`;
		if (dontKnow) {
			text = tail(correctReveal);
		} else {
			text = `User answered ${correct ? "correctly" : "incorrectly"}.\nAnswer: ${answer === undefined ? "(none)" : answer}\nCorrect: ${correctReveal}`;
			if (note) text += `\nUser's note: ${note}`;
			if (response.confidence) text += `\nConfidence: ${response.confidence}`;
			if (spec.explanation) text += `\nExplanation: ${spec.explanation}`;
		}
	} else {
		// choice / diagram
		const answers = response.answers ?? [];
		const selectedIndices = answers.map((a) => a.index);
		correct = gradeQuizSelection(selectedIndices, spec.correctIndices, dontKnow);
		const options = spec.options ?? [];
		const correctStr = spec.correctIndices.map((i) => formatOptionRef(options, i)).join(", ");
		if (dontKnow) {
			text = tail(correctStr);
		} else {
			const selectedStr = answers.map((a) => `${a.index}. ${a.label}`).join(", ");
			text = `User answered ${correct ? "correctly" : "incorrectly"}.\nSelected: ${selectedStr}\nCorrect: ${correctStr}`;
			if (note) text += `\nUser's note: ${note}`;
			if (response.confidence) text += `\nConfidence: ${response.confidence}`;
			if (spec.explanation) text += `\nExplanation: ${spec.explanation}`;
		}
	}

	details.correct = correct;
	return {
		content: [{ type: "text" as const, text }],
		details,
	};
}

// Map a bridge outcome back into the per-type TypedResponse shape.
function responseFromOutcome(spec: QuizSpec, outcome: Extract<BridgeOutcome, { status: "answered" }>): TypedResponse {
	const base = { dontKnow: outcome.dontKnow, note: outcome.note, confidence: outcome.confidence };
	if (spec.type === "order") return { ...base, orderedValues: outcome.values };
	if (spec.type === "match") return { ...base, mapping: outcome.mapping ?? {} };
	if (spec.type === "cloze") return { ...base, clozeAnswers: outcome.clozeAnswers ?? {} };
	if (spec.type === "numeric") return { ...base, number: outcome.number };
	const options = spec.options ?? [];
	return {
		...base,
		answers: outcome.values.map((value) => {
			const index = options.findIndex((option) => option.value === value);
			return { value, label: options[index]?.label ?? value, index: index + 1 };
		}),
	};
}

function buildBridgeFeedback(spec: QuizSpec, outcome: Extract<BridgeOutcome, { status: "answered" }>, response: TypedResponse, details: QuizResultDetails): BridgeFeedback {
	return {
		...outcome,
		status: outcome.dontKnow ? "dont-know" : "graded",
		type: spec.type,
		selectedValues: spec.type === "order"
			? (response.orderedValues ?? [])
			: spec.type === "numeric" && typeof response.number === "number"
				? [String(response.number)]
				: outcome.values,
		correctValues: spec.type === "order"
			? (spec.correctValues ?? [])
			: spec.correctIndices.map((index) => spec.options?.[index - 1]?.value ?? ""),
		correct: details.correct ?? null,
		mapping: details.match?.mapping,
		correctMapping: details.match?.correctMapping,
		clozeAnswers: details.cloze?.answers,
		perBlank: details.cloze?.perBlank,
		clozeCorrect: details.cloze?.correct,
		number: details.numeric?.answer,
		numericAnswer: details.numeric?.correct,
		numericTolerance: details.numeric
			? [details.numeric.tolerance !== undefined ? `±${details.numeric.tolerance}` : "",
				details.numeric.tolerancePercent !== undefined ? `±${details.numeric.tolerancePercent}%` : ""]
				.filter(Boolean).join(", ") || undefined
			: undefined,
		note: outcome.note,
		confidence: outcome.confidence,
		explanation: spec.explanation,
		createdAt: Date.now(),
	};
}

// Shared feedback block, rendered after the user submits.
function renderFeedback(
	lines: string[],
	theme: any,
	width: number,
	options: QuizOption[],
	selectedIndices: number[],
	correctIndices: number[],
	explanation: string | undefined,
	dontKnow = false,
	note?: string,
): void {
	const add = (text: string) => lines.push(truncateToWidth(text, width));
	const correct = gradeQuizSelection(selectedIndices, correctIndices, dontKnow) === true;
	const selectedSet = new Set(selectedIndices);
	const correctSet = new Set(correctIndices);

	lines.push("");
	for (let i = 0; i < options.length; i++) {
		const index = i + 1;
		const opt = options[i];
		const isSelected = selectedSet.has(index);
		const isKey = correctSet.has(index);
		let marker: string;
		let color: string;
		if (dontKnow) {
			// No guess was made — only reveal the correct answer(s); never show ✗.
			marker = isKey ? "✓" : " ";
			color = isKey ? "success" : "dim";
		} else if (isSelected && isKey) {
			marker = "✓";
			color = "success";
		} else if (isSelected && !isKey) {
			marker = "✗";
			color = "error";
		} else if (!isSelected && isKey) {
			// correct answer the user missed
			marker = "✓";
			color = "success";
		} else {
			marker = " ";
			color = "dim";
		}
		add(theme.fg(color, ` ${marker} ${index}. ${opt.label}`));
	}

	lines.push("");
	if (dontKnow) {
		add(theme.fg("warning", " · You said: I don't know"));
		const correctStr = correctIndices.map((i) => formatOptionRef(options, i)).join(", ");
		addWrapped(lines, theme.fg("muted", `Correct answer: ${correctStr}`), width, " ");
	} else if (correct) {
		add(theme.fg("success", " ✓ Correct!"));
	} else {
		add(theme.fg("error", " ✗ Incorrect."));
		const correctStr = correctIndices.map((i) => formatOptionRef(options, i)).join(", ");
		addWrapped(lines, theme.fg("muted", `Correct answer: ${correctStr}`), width, " ");
	}
	if (note) {
		addWrapped(lines, theme.fg("muted", `Your note: ${note}`), width, " ");
	}
	if (explanation) {
		lines.push("");
		addWrapped(lines, theme.fg("text", explanation), width, " ");
	}
	lines.push("");
	add(theme.fg("dim", " Enter/Esc to continue"));
}

// Top border + question + optional context. Shared by both components.
function pushHeader(lines: string[], theme: any, width: number, question: string, context: string | undefined): void {
	lines.push(truncateToWidth(theme.fg("accent", "─".repeat(width)), width));
	addWrapped(lines, theme.fg("text", question), width, " ");
	if (context) {
		lines.push("");
		addWrapped(lines, theme.fg("muted", context), width, " ");
	}
}

// The "I don't know" row in the selection list — visually separated and dimmed
// so it reads as distinct from the real, gradable options.
function pushDontKnowRow(lines: string[], theme: any, width: number, focused: boolean): void {
	lines.push("");
	const prefix = focused ? theme.fg("accent", "> ") : "  ";
	const styled = focused ? theme.fg("accent", DONT_KNOW_LABEL) : theme.fg("dim", DONT_KNOW_LABEL);
	lines.push(truncateToWidth(`${prefix}${styled}`, width));
}

// Persistent, always-present note field rendered under the options during the
// select phase. Applies to ANY answer (including "I don't know") and is only
// surfaced to the agent when non-empty.
function pushNoteField(lines: string[], theme: any, width: number, editor: Editor, focused: boolean): void {
	lines.push("");
	const label = focused ? theme.fg("accent", "Note (optional):") : theme.fg("muted", "Note (optional):");
	addWrapped(lines, label, width, " ");
	for (const line of editor.render(width)) lines.push(line);
}

// Build the note Editor. `disableSubmit` is set because Enter must NOT submit
// here: the editor's submit path clears the buffer, which would wipe the note.
// Instead the host intercepts Enter to return focus to the options while
// keeping the text. Ctrl+J still inserts a newline (pi convention), so
// multi-line notes work.
function makeNoteEditor(tui: any, theme: any): Editor {
	const editor = new Editor(tui, createEditorTheme(theme));
	editor.focused = false;
	editor.disableSubmit = true;
	return editor;
}

async function askSingleChoice(
	ctx: any,
	question: string,
	context: string | undefined,
	options: QuizOption[],
	correctIndices: number[],
	explanation: string | undefined,
): Promise<QuizResponse | null> {
	const allOptions: DisplayOption[] = options.map((option, index) => ({
		...option,
		id: `option:${index}`,
		index: index + 1,
	}));
	const dontKnowNav = allOptions.length; // nav index of the "I don't know" row

	return ctx.ui.custom<QuizResponse | null>(
		(tui: any, theme: any, _kb: any, done: (result: QuizResponse | null) => void) => {
			let optionIndex = 0;
			let phase: "select" | "feedback" = "select";
			let focus: "options" | "note" = "options";
			let chosen: OptionAnswer | null = null;
			let dontKnow = false;
			const editor = makeNoteEditor(tui, theme);
			let cachedLines: string[] | undefined;
			let cachedWidth = -1;

			function refresh() {
				cachedLines = undefined;
				tui.requestRender();
			}

			function noteText(): string | undefined {
				const t = editor.getText().trim();
				return t.length ? t : undefined;
			}

			function toOptions() {
				focus = "options";
				editor.focused = false;
				refresh();
			}

			function response(): QuizResponse {
				const note = noteText();
				return dontKnow
					? { dontKnow: true, note, answers: [] }
					: { dontKnow: false, note, answers: chosen ? [chosen] : [] };
			}

			function handleInput(data: string) {
				if (phase === "feedback") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						done(response());
					}
					return;
				}

				// Tab toggles focus between the options list and the note field.
				if (matchesKey(data, Key.tab)) {
					focus = focus === "options" ? "note" : "options";
					editor.focused = focus === "note";
					refresh();
					return;
				}

				if (focus === "note") {
					// Enter and Esc both return to the options and keep the note text.
					// (Enter must be intercepted here: the editor's own submit clears
					// the buffer. Ctrl+J still reaches the editor as a newline.)
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						toOptions();
						return;
					}
					editor.handleInput(data);
					tui.requestRender();
					return;
				}

				// focus === "options"
				if (matchesKey(data, Key.up)) {
					optionIndex = Math.max(0, optionIndex - 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.down)) {
					optionIndex = Math.min(dontKnowNav, optionIndex + 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.enter)) {
					if (optionIndex === dontKnowNav) {
						dontKnow = true;
						chosen = null;
					} else {
						const selected = allOptions[optionIndex];
						chosen = { label: selected.label, value: selected.value, index: selected.index };
						dontKnow = false;
					}
					phase = "feedback";
					refresh();
					return;
				}
				if (matchesKey(data, Key.escape)) {
					done(null);
				}
			}

			function render(width: number): string[] {
				// The cache MUST be keyed on width: pi-tui calls requestRender() but NOT
				// invalidate() on terminal resize, so render() can be re-entered with a
				// new width. Returning stale wider lines trips the TUI width guard and
				// crashes the process.
				if (cachedLines && cachedWidth === width) return cachedLines;

				const lines: string[] = [];
				const add = (text: string) => lines.push(truncateToWidth(text, width));
				pushHeader(lines, theme, width, question, context);

				if (phase === "feedback") {
					renderFeedback(
						lines,
						theme,
						width,
						options,
						chosen ? [chosen.index] : [],
						correctIndices,
						explanation,
						dontKnow,
						noteText(),
					);
					add(theme.fg("accent", "─".repeat(width)));
					cachedLines = lines;
					cachedWidth = width;
					return lines;
				}

				lines.push("");
				for (let i = 0; i < allOptions.length; i++) {
					const option = allOptions[i];
					const selected = focus === "options" && i === optionIndex;
					const prefix = selected ? theme.fg("accent", "> ") : "  ";
					const label = `${option.index}. ${option.label}`;
					const styled = selected ? theme.fg("accent", label) : theme.fg("text", label);
					add(`${prefix}${styled}`);
					if (option.description) {
						addWrapped(lines, theme.fg("muted", option.description), width, "     ");
					}
				}

				pushDontKnowRow(lines, theme, width, focus === "options" && optionIndex === dontKnowNav);

				pushNoteField(lines, theme, width, editor, focus === "note");

				lines.push("");
				if (focus === "note") {
					add(theme.fg("dim", " Type note • Ctrl+J newline • Enter back to options • Tab options • Esc back"));
				} else {
					add(theme.fg("dim", " ↑↓ navigate • Enter answer • Tab note • Esc cancel"));
				}
				add(theme.fg("accent", "─".repeat(width)));
				// Not cached when the note is focused: the editor renders a live cursor.
				if (focus !== "note") {
					cachedLines = lines;
					cachedWidth = width;
				}
				return lines;
			}

			return {
				render,
				invalidate: () => {
					cachedLines = undefined;
					editor.invalidate();
				},
				handleInput,
			};
		},
	);
}

async function askMultiChoice(
	ctx: any,
	question: string,
	context: string | undefined,
	options: QuizOption[],
	correctIndices: number[],
	explanation: string | undefined,
): Promise<QuizResponse | null> {
	const DONT_KNOW_ID = "dont-know";
	const choiceItems: DisplayOption[] = options.map((option, index) => ({
		...option,
		id: `option:${index}`,
		index: index + 1,
	}));
	const dontKnowItem: DisplayOption = {
		id: DONT_KNOW_ID,
		label: DONT_KNOW_LABEL,
		value: DONT_KNOW_VALUE,
		index: DONT_KNOW_INDEX,
	};
	const submitItem: DisplayOption = { id: "submit", label: "Submit", value: "__submit__", index: -1, isSubmit: true };
	const allItems: DisplayOption[] = [...choiceItems, dontKnowItem, submitItem];

	return ctx.ui.custom<QuizResponse | null>(
		(tui: any, theme: any, _kb: any, done: (result: QuizResponse | null) => void) => {
			let optionIndex = 0;
			let phase: "select" | "feedback" = "select";
			let focus: "options" | "note" = "options";
			const editor = makeNoteEditor(tui, theme);
			let cachedLines: string[] | undefined;
			let cachedWidth = -1;
			const selected = new Map<string, OptionAnswer>();

			function refresh() {
				cachedLines = undefined;
				tui.requestRender();
			}

			function noteText(): string | undefined {
				const t = editor.getText().trim();
				return t.length ? t : undefined;
			}

			function toOptions() {
				focus = "options";
				editor.focused = false;
				refresh();
			}

			const choseDontKnow = () => selected.has(DONT_KNOW_ID);
			const realAnswers = () =>
				sortAnswers(Array.from(selected.values()).filter((a) => a.index !== DONT_KNOW_INDEX));

			function response(): QuizResponse {
				const note = noteText();
				return choseDontKnow()
					? { dontKnow: true, note, answers: [] }
					: { dontKnow: false, note, answers: realAnswers() };
			}

			// "I don't know" is exclusive: choosing it clears real selections, and
			// choosing any real option clears "I don't know".
			function toggleOption(item: DisplayOption) {
				if (item.id === DONT_KNOW_ID) {
					if (selected.has(DONT_KNOW_ID)) {
						selected.delete(DONT_KNOW_ID);
					} else {
						selected.clear();
						selected.set(DONT_KNOW_ID, { label: item.label, value: item.value, index: item.index });
					}
				} else {
					selected.delete(DONT_KNOW_ID);
					if (selected.has(item.id)) {
						selected.delete(item.id);
					} else {
						selected.set(item.id, { label: item.label, value: item.value, index: item.index });
					}
				}
				refresh();
			}

			function submit() {
				if (selected.size === 0) return;
				phase = "feedback";
				refresh();
			}

			function handleInput(data: string) {
				if (phase === "feedback") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						done(response());
					}
					return;
				}

				// Tab toggles focus between the options list and the note field.
				if (matchesKey(data, Key.tab)) {
					focus = focus === "options" ? "note" : "options";
					editor.focused = focus === "note";
					refresh();
					return;
				}

				if (focus === "note") {
					// Enter and Esc both return to the options and keep the note text.
					// (Enter must be intercepted here: the editor's own submit clears
					// the buffer. Ctrl+J still reaches the editor as a newline.)
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						toOptions();
						return;
					}
					editor.handleInput(data);
					tui.requestRender();
					return;
				}

				// focus === "options"
				if (matchesKey(data, Key.up)) {
					optionIndex = Math.max(0, optionIndex - 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.down)) {
					optionIndex = Math.min(allItems.length - 1, optionIndex + 1);
					refresh();
					return;
				}

				const current = allItems[optionIndex];
				if (matchesKey(data, Key.space)) {
					if (current.isSubmit) return;
					toggleOption(current);
					return;
				}

				if (matchesKey(data, Key.enter)) {
					if (current.isSubmit) {
						submit();
						return;
					}
					toggleOption(current);
					return;
				}

				if (matchesKey(data, Key.escape)) {
					done(null);
				}
			}

			function render(width: number): string[] {
				// The cache MUST be keyed on width: pi-tui calls requestRender() but NOT
				// invalidate() on terminal resize, so render() can be re-entered with a
				// new width. Returning stale wider lines trips the TUI width guard and
				// crashes the process.
				if (cachedLines && cachedWidth === width) return cachedLines;

				const lines: string[] = [];
				const add = (text: string) => lines.push(truncateToWidth(text, width));
				pushHeader(lines, theme, width, question, context);

				if (phase === "feedback") {
					renderFeedback(
						lines,
						theme,
						width,
						options,
						realAnswers().map((a) => a.index),
						correctIndices,
						explanation,
						choseDontKnow(),
						noteText(),
					);
					add(theme.fg("accent", "─".repeat(width)));
					cachedLines = lines;
					cachedWidth = width;
					return lines;
				}

				lines.push("");
				for (let i = 0; i < allItems.length; i++) {
					const item = allItems[i];
					const isFocused = focus === "options" && i === optionIndex;
					const prefix = isFocused ? theme.fg("accent", "> ") : "  ";

					if (item.isSubmit) {
						const label = selected.size > 0 ? `✓ ${item.label} (${selected.size} selected)` : `○ ${item.label}`;
						const styled = isFocused
							? theme.fg("accent", label)
							: theme.fg(selected.size > 0 ? "success" : "dim", label);
						add(`${prefix}${styled}`);
						continue;
					}

					if (item.id === DONT_KNOW_ID) {
						lines.push(""); // visual separation from the real options
						const checked = selected.has(item.id);
						const label = `${checked ? "[x]" : "[ ]"} ${item.label}`;
						const styled = isFocused ? theme.fg("accent", label) : theme.fg(checked ? "warning" : "dim", label);
						add(`${prefix}${styled}`);
						continue;
					}

					const checked = selected.has(item.id);
					const marker = checked ? "[x]" : "[ ]";
					const label = `${marker} ${item.index}. ${item.label}`;
					const styled = isFocused ? theme.fg("accent", label) : theme.fg(checked ? "success" : "text", label);
					add(`${prefix}${styled}`);
					if (item.description) {
						addWrapped(lines, theme.fg("muted", item.description), width, "     ");
					}
				}

				pushNoteField(lines, theme, width, editor, focus === "note");

				lines.push("");
				if (selected.size === 0) {
					add(theme.fg("warning", " Select at least one answer before submitting."));
				}
				if (focus === "note") {
					add(theme.fg("dim", " Type note • Ctrl+J newline • Enter back to options • Tab options • Esc back"));
				} else {
					add(theme.fg("dim", " ↑↓ navigate • Space toggle • Enter submit • Tab note • Esc cancel"));
				}
				add(theme.fg("accent", "─".repeat(width)));
				// Not cached when the note is focused: the editor renders a live cursor.
				if (focus !== "note") {
					cachedLines = lines;
					cachedWidth = width;
				}
				return lines;
			}

			return {
				render,
				invalidate: () => {
					cachedLines = undefined;
					editor.invalidate();
				},
				handleInput,
			};
		},
	);
}

function sortAnswers(answers: OptionAnswer[]): OptionAnswer[] {
	return [...answers].sort((a, b) => a.index - b.index);
}

// Ctrl+Up / Ctrl+Down as raw terminal sequences (CSI 1;5 A/B), plus the
// pi-tui key name when the parser recognizes it. Used to reorder items.
function isMoveItemUp(data: string): boolean {
	return data === "\x1b[1;5A" || data === "\x1b[1;3A" || matchesKey(data, "ctrl+up" as Key);
}
function isMoveItemDown(data: string): boolean {
	return data === "\x1b[1;5B" || data === "\x1b[1;3B" || matchesKey(data, "ctrl+down" as Key);
}

function renderOrderFeedback(
	lines: string[],
	theme: any,
	width: number,
	order: QuizOption[],
	correctValues: string[],
	dontKnow: boolean,
	note: string | undefined,
	explanation: string,
): void {
	const add = (text: string) => lines.push(truncateToWidth(text, width));
	const correct = !dontKnow && gradeOrder(order.map((o) => o.value), correctValues, dontKnow) === true;
	lines.push("");
	add(theme.fg("muted", " Your order:"));
	for (let i = 0; i < order.length; i++) {
		const isRight = !dontKnow && order[i].value === correctValues[i];
		const marker = dontKnow ? " " : isRight ? "✓" : "✗";
		const color = dontKnow ? "dim" : isRight ? "success" : "error";
		add(theme.fg(color, ` ${marker} ${i + 1}. ${order[i].label}`));
	}
	lines.push("");
	if (dontKnow) {
		add(theme.fg("warning", " · You said: I don't know"));
	} else if (correct) {
		add(theme.fg("success", " ✓ Correct order!"));
	} else {
		add(theme.fg("error", " ✗ Incorrect order."));
	}
	addWrapped(lines, theme.fg("muted", `Correct order: ${correctValues.map((v, i) => `${i + 1}. ${order.find((o) => o.value === v)?.label ?? v}`).join(", ")}`), width, " ");
	if (note) addWrapped(lines, theme.fg("muted", `Your note: ${note}`), width, " ");
	if (explanation) {
		lines.push("");
		addWrapped(lines, theme.fg("text", explanation), width, " ");
	}
	lines.push("");
	add(theme.fg("dim", " Enter/Esc to continue"));
}

// order: the user reorders the shuffled items with Ctrl+↑/Ctrl+↓ and submits the
// permutation. Selection-based only — there is no "type the order" free text.
async function askOrder(ctx: any, spec: QuizSpec): Promise<TypedResponse | null> {
	const correctValues = spec.correctValues ?? [];
	const explanation = spec.explanation;
	const context = spec.context;
	const question = spec.question;

	return ctx.ui.custom<TypedResponse | null>(
		(tui: any, theme: any, _kb: any, done: (result: TypedResponse | null) => void) => {
			let order = [...(spec.options ?? [])];
			let cursor = 0;
			let phase: "select" | "feedback" = "select";
			let focus: "options" | "note" = "options";
			let dontKnow = false;
			const editor = makeNoteEditor(tui, theme);
			let cachedLines: string[] | undefined;
			let cachedWidth = -1;
			const dontKnowNav = order.length;

			function refresh() {
				cachedLines = undefined;
				tui.requestRender();
			}
			function noteText(): string | undefined {
				const t = editor.getText().trim();
				return t.length ? t : undefined;
			}
			function toOptions() {
				focus = "options";
				editor.focused = false;
				refresh();
			}
			function response(): TypedResponse {
				const note = noteText();
				return dontKnow
					? { dontKnow: true, note }
					: {
							dontKnow: false,
							note,
							orderedValues: order.map((o) => o.value),
							answers: order.map((o, i) => ({ label: o.label, value: o.value, index: i + 1 })),
						};
			}
			function moveItem(delta: -1 | 1) {
				const target = cursor + delta;
				if (target < 0 || target >= order.length) return;
				[order[cursor], order[target]] = [order[target], order[cursor]];
				cursor = target;
				refresh();
			}

			function handleInput(data: string) {
				if (phase === "feedback") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) done(response());
					return;
				}
				if (matchesKey(data, Key.tab)) {
					focus = focus === "options" ? "note" : "options";
					editor.focused = focus === "note";
					refresh();
					return;
				}
				if (focus === "note") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						toOptions();
						return;
					}
					editor.handleInput(data);
					tui.requestRender();
					return;
				}
				if (matchesKey(data, Key.up)) {
					cursor = Math.max(0, cursor - 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.down)) {
					cursor = Math.min(dontKnowNav, cursor + 1);
					refresh();
					return;
				}
				if (isMoveItemUp(data) && cursor < dontKnowNav) {
					moveItem(-1);
					return;
				}
				if (isMoveItemDown(data) && cursor < dontKnowNav) {
					moveItem(1);
					return;
				}
				if (matchesKey(data, Key.enter)) {
					dontKnow = cursor === dontKnowNav;
					phase = "feedback";
					refresh();
					return;
				}
				if (matchesKey(data, Key.escape)) done(null);
			}

			function render(width: number): string[] {
				if (cachedLines && cachedWidth === width) return cachedLines;
				const lines: string[] = [];
				const add = (text: string) => lines.push(truncateToWidth(text, width));
				pushHeader(lines, theme, width, question, context);

				if (phase === "feedback") {
					renderOrderFeedback(lines, theme, width, order, correctValues, dontKnow, noteText(), explanation);
					add(theme.fg("accent", "─".repeat(width)));
					cachedLines = lines;
					cachedWidth = width;
					return lines;
				}

				lines.push("");
				add(theme.fg("muted", " Rank the items (1 = first):"));
				for (let i = 0; i < order.length; i++) {
					const selected = focus === "options" && i === cursor;
					const prefix = selected ? theme.fg("accent", "> ") : "  ";
					const label = `${i + 1}. ${order[i].label}`;
					const styled = selected ? theme.fg("accent", label) : theme.fg("text", label);
					add(`${prefix}${styled}`);
				}
				pushDontKnowRow(lines, theme, width, focus === "options" && cursor === dontKnowNav);
				pushNoteField(lines, theme, width, editor, focus === "note");
				lines.push("");
				if (focus === "note") {
					add(theme.fg("dim", " Type note • Ctrl+J newline • Enter back to options • Tab options • Esc back"));
				} else {
					add(theme.fg("dim", " ↑↓ navigate • Ctrl+↑/Ctrl+↓ move item • Enter submit • Tab note • Esc cancel"));
				}
				add(theme.fg("accent", "─".repeat(width)));
				if (focus !== "note") {
					cachedLines = lines;
					cachedWidth = width;
				}
				return lines;
			}

			return {
				render,
				invalidate: () => {
					cachedLines = undefined;
					editor.invalidate();
				},
				handleInput,
			};
		},
	);
}

// match: each left item is assigned one right item. The right side arrives
// already shuffled. Browse left rows, Enter opens the right picker for that row.
async function askMatch(ctx: any, spec: QuizSpec): Promise<TypedResponse | null> {
	const left = spec.matchLeft ?? [];
	const right = spec.matchRight ?? [];
	const correctMapping = spec.correctMapping ?? {};
	const question = spec.question;
	const context = spec.context;
	const explanation = spec.explanation;

	return ctx.ui.custom<TypedResponse | null>(
		(tui: any, theme: any, _kb: any, done: (result: TypedResponse | null) => void) => {
			const assignment = new Map<string, string>(); // leftValue -> rightValue
			const DONT_KNOW_ID = "dont-know";
			const SUBMIT_ID = "submit";
			// nav rows: left items, dont-know, submit
			const rowCount = left.length + 2;
			let cursor = 0;
			let phase: "browse" | "assign" | "feedback" = "browse";
			let assignLeft: string | undefined;
			let assignIndex = 0;
			let focus: "options" | "note" = "options";
			let dontKnow = false;
			const editor = makeNoteEditor(tui, theme);
			let cachedLines: string[] | undefined;
			let cachedWidth = -1;
			const dontKnowRow = left.length;
			const submitRow = left.length + 1;

			function refresh() {
				cachedLines = undefined;
				tui.requestRender();
			}
			function noteText(): string | undefined {
				const t = editor.getText().trim();
				return t.length ? t : undefined;
			}
			function toOptions() {
				focus = "options";
				editor.focused = false;
				refresh();
			}
			const rightLabel = (v: string) => right.find((i) => i.value === v)?.label ?? v;
			function response(): TypedResponse {
				const note = noteText();
				return dontKnow
					? { dontKnow: true, note }
					: { dontKnow: false, note, mapping: Object.fromEntries(assignment) };
			}
			const allAssigned = () => left.every((l) => assignment.has(l.value));

			function handleInput(data: string) {
				if (phase === "feedback") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) done(response());
					return;
				}
				if (matchesKey(data, Key.tab)) {
					if (phase === "assign") return;
					focus = focus === "options" ? "note" : "options";
					editor.focused = focus === "note";
					refresh();
					return;
				}
				if (focus === "note") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						toOptions();
						return;
					}
					editor.handleInput(data);
					tui.requestRender();
					return;
				}

				if (phase === "assign") {
					if (matchesKey(data, Key.up)) {
						assignIndex = Math.max(0, assignIndex - 1);
						refresh();
						return;
					}
					if (matchesKey(data, Key.down)) {
						assignIndex = Math.min(right.length - 1, assignIndex + 1);
						refresh();
						return;
					}
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.space)) {
						if (assignLeft !== undefined) assignment.set(assignLeft, right[assignIndex].value);
						phase = "browse";
						refresh();
						return;
					}
					if (matchesKey(data, Key.escape)) {
						phase = "browse";
						refresh();
					}
					return;
				}

				// browse
				if (matchesKey(data, Key.up)) {
					cursor = Math.max(0, cursor - 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.down)) {
					cursor = Math.min(rowCount - 1, cursor + 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.enter) || matchesKey(data, Key.space)) {
					if (cursor === dontKnowRow) {
						dontKnow = !dontKnow;
						if (dontKnow) assignment.clear();
					} else if (cursor === submitRow) {
						if (dontKnow || allAssigned()) phase = "feedback";
					} else {
						dontKnow = false;
						assignLeft = left[cursor].value;
						const current = assignment.get(assignLeft);
						assignIndex = Math.max(0, right.findIndex((r) => r.value === current));
						phase = "assign";
					}
					refresh();
					return;
				}
				if (matchesKey(data, Key.escape)) done(null);
			}

			function render(width: number): string[] {
				if (cachedLines && cachedWidth === width) return cachedLines;
				const lines: string[] = [];
				const add = (text: string) => lines.push(truncateToWidth(text, width));
				pushHeader(lines, theme, width, question, context);

				if (phase === "feedback") {
					const mapping = Object.fromEntries(assignment);
					const correct = !dontKnow && gradeMatch(mapping, correctMapping, dontKnow) === true;
					lines.push("");
					for (const l of left) {
						const assigned = mapping[l.value];
						const ok = !dontKnow && assigned === correctMapping[l.value];
						const marker = dontKnow ? " " : ok ? "✓" : "✗";
						const color = dontKnow ? "dim" : ok ? "success" : "error";
						const assignedStr = assigned ? rightLabel(assigned) : "—";
						const correctStr = rightLabel(correctMapping[l.value]);
						add(theme.fg(color, ` ${marker} ${l.label} → ${assignedStr}${dontKnow || ok ? "" : ` (correct: ${correctStr})`}`));
					}
					lines.push("");
					if (dontKnow) add(theme.fg("warning", " · You said: I don't know"));
					else if (correct) add(theme.fg("success", " ✓ Correct mapping!"));
					else add(theme.fg("error", " ✗ Incorrect mapping."));
					if (noteText()) addWrapped(lines, theme.fg("muted", `Your note: ${noteText()}`), width, " ");
					if (explanation) {
						lines.push("");
						addWrapped(lines, theme.fg("text", explanation), width, " ");
					}
					lines.push("");
					add(theme.fg("dim", " Enter/Esc to continue"));
					add(theme.fg("accent", "─".repeat(width)));
					cachedLines = lines;
					cachedWidth = width;
					return lines;
				}

				lines.push("");
				if (phase === "assign" && assignLeft !== undefined) {
					add(theme.fg("muted", ` Assign a match for: ${left.find((l) => l.value === assignLeft)?.label ?? assignLeft}`));
					for (let i = 0; i < right.length; i++) {
						const selected = i === assignIndex;
						const prefix = selected ? theme.fg("accent", "> ") : "  ";
						const label = `${i + 1}. ${right[i].label}`;
						add(`${prefix}${selected ? theme.fg("accent", label) : theme.fg("text", label)}`);
					}
					lines.push("");
					add(theme.fg("dim", " ↑↓ choose • Enter assign • Esc back"));
				} else {
					for (let i = 0; i < left.length; i++) {
						const l = left[i];
						const selected = focus === "options" && i === cursor;
						const prefix = selected ? theme.fg("accent", "> ") : "  ";
						const assigned = assignment.get(l.value);
						const label = `${l.label} → ${assigned ? rightLabel(assigned) : "—"}`;
						add(`${prefix}${selected ? theme.fg("accent", label) : theme.fg("text", label)}`);
					}
					lines.push("");
					const dkFocused = focus === "options" && cursor === dontKnowRow;
					const dkPrefix = dkFocused ? theme.fg("accent", "> ") : "  ";
					add(`${dkPrefix}${dkFocused ? theme.fg("accent", DONT_KNOW_LABEL) : theme.fg(dontKnow ? "warning" : "dim", DONT_KNOW_LABEL)}`);
					const subFocused = focus === "options" && cursor === submitRow;
					const subPrefix = subFocused ? theme.fg("accent", "> ") : "  ";
					const ready = dontKnow || allAssigned();
					const subLabel = `Submit${ready ? "" : ` (assign all ${left.length} items first)`}`;
					add(`${subPrefix}${subFocused ? theme.fg("accent", subLabel) : theme.fg(ready ? "success" : "dim", subLabel)}`);
					pushNoteField(lines, theme, width, editor, focus === "note");
					lines.push("");
					if (focus === "note") {
						add(theme.fg("dim", " Type note • Ctrl+J newline • Enter back to options • Tab options • Esc back"));
					} else {
						add(theme.fg("dim", " ↑↓ navigate • Enter assign • Tab note • Esc cancel"));
					}
				}
				add(theme.fg("accent", "─".repeat(width)));
				if (focus !== "note") {
					cachedLines = lines;
					cachedWidth = width;
				}
				return lines;
			}

			return {
				render,
				invalidate: () => {
					cachedLines = undefined;
					editor.invalidate();
				},
				handleInput,
			};
		},
	);
}

// cloze: one dropdown-style selector per {{id}} blank. Browse blanks, Enter
// opens that blank's option picker.
async function askCloze(ctx: any, spec: QuizSpec): Promise<TypedResponse | null> {
	const blanks = spec.blanks ?? [];
	const clozeText = spec.clozeText ?? "";
	const question = spec.question;
	const context = spec.context;
	const explanation = spec.explanation;

	return ctx.ui.custom<TypedResponse | null>(
		(tui: any, theme: any, _kb: any, done: (result: TypedResponse | null) => void) => {
			const answers = new Map<string, string>(); // blankId -> option value
			const rowCount = blanks.length + 2;
			let cursor = 0;
			let phase: "browse" | "pick" | "feedback" = "browse";
			let pickBlank: string | undefined;
			let pickIndex = 0;
			let focus: "options" | "note" = "options";
			let dontKnow = false;
			const editor = makeNoteEditor(tui, theme);
			let cachedLines: string[] | undefined;
			let cachedWidth = -1;
			const dontKnowRow = blanks.length;
			const submitRow = blanks.length + 1;

			function refresh() {
				cachedLines = undefined;
				tui.requestRender();
			}
			function noteText(): string | undefined {
				const t = editor.getText().trim();
				return t.length ? t : undefined;
			}
			function toOptions() {
				focus = "options";
				editor.focused = false;
				refresh();
			}
			const blankOptions = (id: string) => blanks.find((b) => b.id === id)?.options ?? [];
			const optionLabel = (id: string, v: string) => blankOptions(id).find((o) => o.value === v)?.label ?? v;
			function response(): TypedResponse {
				const note = noteText();
				return dontKnow
					? { dontKnow: true, note }
					: { dontKnow: false, note, clozeAnswers: Object.fromEntries(answers) };
			}
			const allAnswered = () => blanks.every((b) => answers.has(b.id));
			function renderTextWithBlanks(): string {
				return clozeText.replace(/\{\{([^}]+)\}\}/g, (_m, id: string) => {
					const v = answers.get(id.trim());
					return v ? `【${optionLabel(id.trim(), v)}】` : `{{${id}}}`;
				});
			}

			function handleInput(data: string) {
				if (phase === "feedback") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) done(response());
					return;
				}
				if (matchesKey(data, Key.tab)) {
					if (phase === "pick") return;
					focus = focus === "options" ? "note" : "options";
					editor.focused = focus === "note";
					refresh();
					return;
				}
				if (focus === "note") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						toOptions();
						return;
					}
					editor.handleInput(data);
					tui.requestRender();
					return;
				}

				if (phase === "pick") {
					const options = pickBlank !== undefined ? blankOptions(pickBlank) : [];
					if (matchesKey(data, Key.up)) {
						pickIndex = Math.max(0, pickIndex - 1);
						refresh();
						return;
					}
					if (matchesKey(data, Key.down)) {
						pickIndex = Math.min(options.length - 1, pickIndex + 1);
						refresh();
						return;
					}
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.space)) {
						if (pickBlank !== undefined && options[pickIndex]) answers.set(pickBlank, options[pickIndex].value);
						phase = "browse";
						refresh();
						return;
					}
					if (matchesKey(data, Key.escape)) {
						phase = "browse";
						refresh();
					}
					return;
				}

				if (matchesKey(data, Key.up)) {
					cursor = Math.max(0, cursor - 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.down)) {
					cursor = Math.min(rowCount - 1, cursor + 1);
					refresh();
					return;
				}
				if (matchesKey(data, Key.enter) || matchesKey(data, Key.space)) {
					if (cursor === dontKnowRow) {
						dontKnow = !dontKnow;
						if (dontKnow) answers.clear();
					} else if (cursor === submitRow) {
						if (dontKnow || allAnswered()) phase = "feedback";
					} else {
						dontKnow = false;
						pickBlank = blanks[cursor].id;
						const options = blankOptions(pickBlank);
						const current = answers.get(pickBlank);
						pickIndex = Math.max(0, options.findIndex((o) => o.value === current));
						phase = "pick";
					}
					refresh();
					return;
				}
				if (matchesKey(data, Key.escape)) done(null);
			}

			function render(width: number): string[] {
				if (cachedLines && cachedWidth === width) return cachedLines;
				const lines: string[] = [];
				const add = (text: string) => lines.push(truncateToWidth(text, width));
				pushHeader(lines, theme, width, question, context);
				lines.push("");
				addWrapped(lines, theme.fg("text", renderTextWithBlanks()), width, " ");

				if (phase === "feedback") {
					const clozeAnswers = Object.fromEntries(answers);
					const correctRecord = blankCorrectRecord(spec);
					const grade = gradeCloze(clozeAnswers, correctRecord, dontKnow);
					lines.push("");
					for (const b of blanks) {
						const chosen = clozeAnswers[b.id];
						const ok = !dontKnow && chosen === b.correctValue;
						const marker = dontKnow ? " " : ok ? "✓" : "✗";
						const color = dontKnow ? "dim" : ok ? "success" : "error";
						add(theme.fg(color, ` ${marker} {{${b.id}}} ${chosen ? optionLabel(b.id, chosen) : "—"}${dontKnow || ok ? "" : ` (correct: ${optionLabel(b.id, b.correctValue)})`}`));
					}
					lines.push("");
					if (dontKnow) add(theme.fg("warning", " · You said: I don't know"));
					else if (grade.correct) add(theme.fg("success", " ✓ All blanks correct!"));
					else add(theme.fg("error", " ✗ Some blanks are incorrect."));
					if (noteText()) addWrapped(lines, theme.fg("muted", `Your note: ${noteText()}`), width, " ");
					if (explanation) {
						lines.push("");
						addWrapped(lines, theme.fg("text", explanation), width, " ");
					}
					lines.push("");
					add(theme.fg("dim", " Enter/Esc to continue"));
					add(theme.fg("accent", "─".repeat(width)));
					cachedLines = lines;
					cachedWidth = width;
					return lines;
				}

				lines.push("");
				if (phase === "pick" && pickBlank !== undefined) {
					const options = blankOptions(pickBlank);
					add(theme.fg("muted", ` Choose for {{${pickBlank}}}:`));
					for (let i = 0; i < options.length; i++) {
						const selected = i === pickIndex;
						const prefix = selected ? theme.fg("accent", "> ") : "  ";
						const label = `${i + 1}. ${options[i].label}`;
						add(`${prefix}${selected ? theme.fg("accent", label) : theme.fg("text", label)}`);
					}
					lines.push("");
					add(theme.fg("dim", " ↑↓ choose • Enter select • Esc back"));
				} else {
					for (let i = 0; i < blanks.length; i++) {
						const b = blanks[i];
						const selected = focus === "options" && i === cursor;
						const prefix = selected ? theme.fg("accent", "> ") : "  ";
						const chosen = answers.get(b.id);
						const label = `{{${b.id}}} → ${chosen ? optionLabel(b.id, chosen) : "—"}`;
						add(`${prefix}${selected ? theme.fg("accent", label) : theme.fg("text", label)}`);
					}
					lines.push("");
					const dkFocused = focus === "options" && cursor === dontKnowRow;
					const dkPrefix = dkFocused ? theme.fg("accent", "> ") : "  ";
					add(`${dkPrefix}${dkFocused ? theme.fg("accent", DONT_KNOW_LABEL) : theme.fg(dontKnow ? "warning" : "dim", DONT_KNOW_LABEL)}`);
					const subFocused = focus === "options" && cursor === submitRow;
					const subPrefix = subFocused ? theme.fg("accent", "> ") : "  ";
					const ready = dontKnow || allAnswered();
					const subLabel = `Submit${ready ? "" : ` (fill all ${blanks.length} blanks first)`}`;
					add(`${subPrefix}${subFocused ? theme.fg("accent", subLabel) : theme.fg(ready ? "success" : "dim", subLabel)}`);
					pushNoteField(lines, theme, width, editor, focus === "note");
					lines.push("");
					if (focus === "note") {
						add(theme.fg("dim", " Type note • Ctrl+J newline • Enter back to options • Tab options • Esc back"));
					} else {
						add(theme.fg("dim", " ↑↓ navigate • Enter pick option • Tab note • Esc cancel"));
					}
				}
				add(theme.fg("accent", "─".repeat(width)));
				if (focus !== "note") {
					cachedLines = lines;
					cachedWidth = width;
				}
				return lines;
			}

			return {
				render,
				invalidate: () => {
					cachedLines = undefined;
					editor.invalidate();
				},
				handleInput,
			};
		},
	);
}

// numeric: a numeric input editor plus the automatic "I don't know" row and the
// always-present note field. Grading happens against numericAnswer ± tolerance.
async function askNumeric(ctx: any, spec: QuizSpec): Promise<TypedResponse | null> {
	const question = spec.question;
	const context = spec.context;
	const explanation = spec.explanation;

	return ctx.ui.custom<TypedResponse | null>(
		(tui: any, theme: any, _kb: any, done: (result: TypedResponse | null) => void) => {
			let phase: "select" | "feedback" = "select";
			let focus: "options" | "input" | "note" = "input";
			let cursor = 0; // 0 = dont-know row, 1 = submit row
			let dontKnow = false;
			let warning: string | undefined;
			const editor = makeNoteEditor(tui, theme);
			const numberEditor = makeNoteEditor(tui, theme);
			numberEditor.focused = true; // focus starts on the numeric input
			let cachedLines: string[] | undefined;
			let cachedWidth = -1;

			function refresh() {
				cachedLines = undefined;
				tui.requestRender();
			}
			function noteText(): string | undefined {
				const t = editor.getText().trim();
				return t.length ? t : undefined;
			}
			function numberText(): number | undefined {
				const t = numberEditor.getText().trim();
				if (!t) return undefined;
				const n = Number(t.replace(",", "."));
				return Number.isFinite(n) ? n : undefined;
			}
			function response(): TypedResponse {
				const note = noteText();
				return dontKnow
					? { dontKnow: true, note }
					: { dontKnow: false, note, number: numberText() };
			}
			function submitFromInput() {
				const n = numberText();
				if (n === undefined) {
					warning = "Enter a number (or pick \"I don't know\") before submitting.";
					refresh();
					return;
				}
				dontKnow = false;
				phase = "feedback";
				refresh();
			}

			function handleInput(data: string) {
				if (phase === "feedback") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) done(response());
					return;
				}
				if (matchesKey(data, Key.tab)) {
					focus = focus === "options" ? "input" : focus === "input" ? "note" : "options";
					editor.focused = focus === "note";
					numberEditor.focused = focus === "input";
					refresh();
					return;
				}
				if (focus === "note") {
					if (matchesKey(data, Key.enter) || matchesKey(data, Key.escape)) {
						focus = "input";
						editor.focused = false;
						numberEditor.focused = true;
						refresh();
						return;
					}
					editor.handleInput(data);
					tui.requestRender();
					return;
				}
				if (focus === "input") {
					if (matchesKey(data, Key.enter)) {
						submitFromInput();
						return;
					}
					if (matchesKey(data, Key.escape)) {
						focus = "options";
						numberEditor.focused = false;
						refresh();
						return;
					}
					numberEditor.handleInput(data);
					tui.requestRender();
					return;
				}
				// focus === "options"
				if (matchesKey(data, Key.up) || matchesKey(data, Key.down)) {
					cursor = cursor === 0 ? 1 : 0;
					refresh();
					return;
				}
				if (matchesKey(data, Key.enter)) {
					if (cursor === 0) {
						dontKnow = true;
						phase = "feedback";
					} else {
						submitFromInput();
					}
					refresh();
					return;
				}
				if (matchesKey(data, Key.escape)) done(null);
			}

			function render(width: number): string[] {
				if (cachedLines && cachedWidth === width) return cachedLines;
				const lines: string[] = [];
				const add = (text: string) => lines.push(truncateToWidth(text, width));
				pushHeader(lines, theme, width, question, context);

				if (phase === "feedback") {
					const answer = numberText();
					const correct = gradeNumeric(answer, spec.numericAnswer ?? 0, spec.tolerance, spec.tolerancePercent, dontKnow);
					lines.push("");
					if (dontKnow) {
						add(theme.fg("warning", " · You said: I don't know"));
					} else if (correct) {
						add(theme.fg("success", ` ✓ Correct! (${answer})`));
					} else {
						add(theme.fg("error", ` ✗ Incorrect. Your answer: ${answer ?? "(none)"}`));
					}
					addWrapped(lines, theme.fg("muted", `Correct answer: ${spec.numericAnswer}${spec.tolerance !== undefined ? ` ± ${spec.tolerance}` : ""}${spec.tolerancePercent !== undefined ? ` (±${spec.tolerancePercent}%)` : ""}`), width, " ");
					if (noteText()) addWrapped(lines, theme.fg("muted", `Your note: ${noteText()}`), width, " ");
					if (explanation) {
						lines.push("");
						addWrapped(lines, theme.fg("text", explanation), width, " ");
					}
					lines.push("");
					add(theme.fg("dim", " Enter/Esc to continue"));
					add(theme.fg("accent", "─".repeat(width)));
					cachedLines = lines;
					cachedWidth = width;
					return lines;
				}

				lines.push("");
				const inputLabel = focus === "input" ? theme.fg("accent", "Your answer (number):") : theme.fg("muted", "Your answer (number):");
				addWrapped(lines, inputLabel, width, " ");
				for (const line of numberEditor.render(width)) lines.push(line);
				lines.push("");
				const dkFocused = focus === "options" && cursor === 0;
				add(`${dkFocused ? theme.fg("accent", "> ") : "  "}${dkFocused ? theme.fg("accent", DONT_KNOW_LABEL) : theme.fg("dim", DONT_KNOW_LABEL)}`);
				const subFocused = focus === "options" && cursor === 1;
				add(`${subFocused ? theme.fg("accent", "> ") : "  "}${subFocused ? theme.fg("accent", "Submit") : theme.fg("text", "Submit")}`);
				pushNoteField(lines, theme, width, editor, focus === "note");
				lines.push("");
				if (warning) add(theme.fg("warning", ` ${warning}`));
				if (focus === "note") {
					add(theme.fg("dim", " Type note • Ctrl+J newline • Enter back • Tab cycle • Esc back"));
				} else if (focus === "input") {
					add(theme.fg("dim", " Type the number • Enter submit • Tab note • Esc back"));
				} else {
					add(theme.fg("dim", " ↑↓ choose • Enter submit • Tab answer • Esc cancel"));
				}
				add(theme.fg("accent", "─".repeat(width)));
				if (focus === "options") {
					cachedLines = lines;
					cachedWidth = width;
				}
				return lines;
			}

			return {
				render,
				invalidate: () => {
					cachedLines = undefined;
					editor.invalidate();
					numberEditor.invalidate();
				},
				handleInput,
			};
		},
	);
}

// Shared UI mutex. ctx.ui.custom()/editor can only handle one active call at
// a time, so ALL pop-up-style tools (quiz, ask_user_question, ...) must
// serialize against each other, not just against themselves. We stash one
// mutex on globalThis so separate extension files can share it without
// importing each other.
const SHARED_UI_LOCK_KEY = "__piSharedUiLock";
function getSharedUiLock() {
	const g = globalThis as any;
	if (!g[SHARED_UI_LOCK_KEY]) {
		let chain: Promise<void> = Promise.resolve();
		g[SHARED_UI_LOCK_KEY] = {
			withLock<T>(fn: () => T | Promise<T>): Promise<T> {
				const prev = chain;
				let release: () => void;
				chain = new Promise<void>((r) => { release = r; });
				return prev.then(fn).finally(() => release!());
			},
		};
	}
	return g[SHARED_UI_LOCK_KEY] as { withLock<T>(fn: () => T | Promise<T>): Promise<T> };
}
const sharedUiLock = getSharedUiLock();

function withUILock<T>(fn: () => Promise<T>): Promise<T> {
	return sharedUiLock.withLock(fn);
}

// For diagram questions the TUI cannot rasterize the SVG, so it renders a note
// that the image is shown (with its URL when there is one).
function tuiContext(spec: QuizSpec): string | undefined {
	const parts: string[] = [];
	if (spec.context) parts.push(spec.context);
	if (spec.type === "diagram" && spec.image) {
		parts.push(
			spec.image.format === "svg"
				? "📷 A diagram (inline SVG) accompanies this question — shown in the Obsidian panel."
				: `📷 A diagram is shown with this question: ${spec.image.url ?? "(image)"}`,
		);
	}
	return parts.length ? parts.join("\n\n") : undefined;
}

async function dispatchAsk(ctx: any, spec: QuizSpec): Promise<TypedResponse | null> {
	switch (spec.type) {
		case "order":
			return askOrder(ctx, spec);
		case "match":
			return askMatch(ctx, spec);
		case "cloze":
			return askCloze(ctx, spec);
		case "numeric":
			return askNumeric(ctx, spec);
		default: {
			// choice / diagram
			const context = tuiContext(spec);
			const options = spec.options ?? [];
			const response =
				spec.mode === "single-select"
					? await askSingleChoice(ctx, spec.question, context, options, spec.correctIndices, spec.explanation)
					: await askMultiChoice(ctx, spec.question, context, options, spec.correctIndices, spec.explanation);
				if (!response) return null;
				return { dontKnow: response.dontKnow, note: response.note, confidence: response.confidence, answers: response.answers };
		}
	}
}

export default function quiz(pi: ExtensionAPI) {
	const correctPositionBalancer = createCorrectPositionBalancer();
	// Position counts are session-local and never persisted. Pi emits this event
	// when a session is started or switched, so a fresh session gets fresh counts.
	pi.on("session_start", () => correctPositionBalancer.reset());

	// This ID scopes bridge replies to this live extension/session instance. The
	// Pi toolCallId further scopes each reply to the exact waiting quiz call.
	const bridgeSessionId = randomUUID();

	pi.registerTool({
		name: "quiz",
		label: "quiz",
		description:
			"Ask the user a GRADED question with a known correct answer, then instantly grade and give feedback. Unlike ask_user_question (which collects preferences/decisions with no right answer), quiz always has a correct answer supplied by you, marks the user's answer right/wrong (✓/✗), reveals the correct answer, and can show an explanation. Use it to (1) assess what the learner already understands before teaching, and (2) run tight practice/retrieval loops after explaining, or probe understanding whenever you're unsure they've got it. Pick `type` with the simplest type that can grade the skill (default `choice`; probes are always `choice`): choice = diagnostics/recognition/code-output (options + correctAnswer value); order = sequences/protocols/pipelines (options = items to rank, correctAnswer = array of ALL item values in the correct order, user reorders with Ctrl+↑/Ctrl+↓); match = terminology/definitions (matchLeft + matchRight items, correctAnswer = {leftValue: rightValue} mapping); cloze = fill-in-the-blank (clozeText with {{1}},{{2}}… + blanks[{id, options, correctValue}], one dropdown per blank); numeric = computations (numericAnswer + optional tolerance / tolerancePercent, user types a number); diagram = spatial/diagram understanding (like choice plus image: {format:\"svg\", content} or {url}). Every type has an automatic 'I don't know' choice (never graded wrong), an optional note, and a confidence signal (sûr/hésitant/deviné) on any answer; confidence guides follow-up but is not evidence of mastery. explanation is REQUIRED for every type and revealed only after answering. No free-text answers — for non-graded questions use ask_user_question instead.",
		promptSnippet:
			"For every question with a known correct answer, call the quiz tool directly in the same turn with the complete question, options, correctAnswer, and explanation; do not ask it in ordinary chat or announce that a quiz will follow. Wait for its result before continuing. Use ask_user_question for non-graded questions.",
		promptGuidelines: [
			"When you intend to ask a question with a known correct answer, invoke the actual quiz tool in that same assistant turn; the tool call itself must present the question. A question written in chat or an announcement that you will launch a quiz does not count as asking it.",
			"Wait for the quiz tool result before interpreting the answer, asking the next diagnostic question, or moving on from a teaching node. A cancelled, expired, or unavailable result is not diagnostic evidence.",
			"For every course-based quiz, pass concept with the exact concept name from the subject's syllabus.md (including a web-based diagnostic about a syllabus concept). Omit concept only for a quiz outside a course syllabus.",
			"quiz is GRADED; ask_user_question is not. If the question has a correct answer, use quiz. If you just need a preference, decision, or open-ended input, use ask_user_question.",
			'correctAnswer is REQUIRED and is the option value, not a position number. Single-select: one string (e.g. "mercury"). Multi-select: an array of strings (e.g. ["belize", "niue"]).',
			"Always pass the option's `value` string as correctAnswer — it is self-checking and prevents miscounting positions. A value that matches no option is a hard error.",
			"explanation is REQUIRED — always say why the correct answer is correct.",
			"Multi-select is graded as an exact-set match: the user is correct only if they select every correct option and no incorrect ones.",
			"There is no free-text mode. An 'I don't know' choice is ALWAYS added automatically — provide ONLY the real, gradable options (at least two). Never add your own uncertainty/opt-out option like 'I don't know', 'I'm not sure', or 'Not sure'; that is handled for you and a manual one would be redundant or gradable-as-wrong.",
			"If a result comes back as dontKnow, the user honestly did not know and did NOT guess — treat it as a genuine knowledge gap to teach into, not as a wrong answer.",
			"Any answer (right, wrong, or 'I don't know') may carry an optional free-text `note` and a confidence signal (sûr/hésitant/deviné). Obsidian presents confidence as a separate control; in the terminal, include it briefly in the optional note. Confidence guides follow-up and interpretation but never replaces the graded result as evidence of mastery or independently changes mastery state.",
			"Treat each wrong answer (distractor) as a diagnostic probe, not just filler: make it a specific, believable mistake the user might actually hold — a common misconception, or an adjacent/easily-confused concept — so that WHICH wrong answer they pick reveals WHICH nuance of their understanding is off. You learn far more from a targeted wrong choice than from a binary right/wrong, and the choice tells you exactly which gap to teach into next (and what the explanation should address).",
			"Guardrail: every distractor must be unambiguously wrong on the intended reading — tempting, but a real error, not a defensible alternative. Don't drift into trick questions.",
			"Anti-guessing hygiene: don't let the correct answer stand out by form (longest, most precise, most hedged, or the only one in the right format). Keep options similar in length, specificity, and phrasing so it can't be picked from shape alone.",
			"Set multiSelect: true only when more than one option is correct.",
			"Options are shuffled before display by default, so don't worry about which position you list the correct answer in. Set shuffle: false only when option order is meaningful (ordered values, or an 'All/None of the above' option that must stay last).",
			"To probe nuance, ask several quick quiz questions and adapt each one based on the previous answers, rather than writing one giant question.",
			"Don't leak the answer through formatting: keep option phrasing/length even and don't hint which is correct.",
			'Type selection — use the SIMPLEST type that can grade the skill: "choice" (default) for diagnostics/probes, recognition, code-output; "order" for sequences, protocols, pipeline steps (correctAnswer = full permutation of option values); "match" for terminology/definitions (correctAnswer = {leftValue: rightValue}); "cloze" for fill-in-the-blank (clozeText with {{id}} placeholders + blanks with per-blank correctValue); "numeric" for computations (numericAnswer, optional tolerance/tolerancePercent); "diagram" for spatial understanding with an SVG image (image param + options like choice). Probes are ALWAYS "choice".',
			'For type "order", ALWAYS restate the complete correct sequence in the explanation (e.g. "Ordre correct : 1. …, 2. …, 3. …") — the learner re-reads the order after answering, right or wrong, so the explanation must carry the full sequence explicitly.',
			'Per-type required params: order needs options + correctAnswer as an array of all option values in correct order; match needs matchLeft, matchRight and correctAnswer as a mapping object; cloze needs clozeText and blanks (NOT correctAnswer); numeric needs numericAnswer (NOT correctAnswer); diagram needs options, correctAnswer and image ({format:"svg",content} or {url}). Invalid type/params come back as an "unavailable" result with a precise message — fix the params and call again.',
			"Shuffling: options are shuffled by default; order always shuffles the items to rank; match always shuffles the right side; cloze shuffles each blank's options. correctAnswer is always keyed by stable value/id, never by position.",
		],
		parameters: QuizParams,

		async execute(_toolCallId, params, signal, onUpdate, ctx) {
			const concept = params.concept?.trim() || undefined;
			const blockId = quizBlockId(_toolCallId);
			const fsrsCardId = resolveFsrsCardId(params.fsrsCardId, blockId);
			const finish = (result: any) => {
				if (!result || typeof result !== "object") return result;
				if (result.details) result.details = { ...result.details, concept, quizBlockId: blockId, fsrsCardId };
				if (blockId && Array.isArray(result.content)) {
					result.content = [...result.content, { type: "text", text: `Quiz block reference: ^${blockId}${concept ? ` (concept: ${concept})` : ""}.` }];
				}
				return result;
			};

			// Runtime validation of the type + per-type payload (no TypeBox unions
			// for payloads). Any mismatch becomes a self-correcting `unavailable`
			// result the agent can retry from.
			const parsed = buildQuizSpec(params, correctPositionBalancer);
			if (parsed.error) {
				const spec: QuizSpec = {
					type: parsed.type,
					question: params.question,
					context: params.details?.trim() || undefined,
					explanation: params.explanation?.trim() ?? "",
					mode: params.multiSelect ? "multi-select" : "single-select",
					correctIndices: [],
				};
				return finish(unavailableResult(spec, `quiz ${parsed.error}`));
			}
			const spec = parsed.spec!;

			// Emit the true (post-shuffle) display payload immediately, before the UI
			// blocks on the user's answer. Listeners such as md-log rely on this to
			// show the question in the SAME order the user actually sees it.
			// Deliberately omits correctIndices/correctAnswer/explanation/per-blank
			// answers — this fires before the user has answered and must not leak.
			onUpdate?.({
				content: [{ type: "text", text: "Awaiting user response..." }],
				details: {
					type: spec.type,
					options: spec.options?.map((o, i) => ({ index: i + 1, label: o.label, description: o.description })),
					matchLeft: spec.matchLeft?.map((m, i) => ({ index: i + 1, label: m.label })),
					matchRight: spec.matchRight?.map((m, i) => ({ index: i + 1, label: m.label })),
					clozeText: spec.clozeText,
					blanks: spec.blanks?.map((b) => ({
						id: b.id,
						options: b.options.map((o, i) => ({ index: i + 1, label: o.label, description: o.description })),
					})),
					numeric: spec.numericAnswer !== undefined
						? { tolerance: spec.tolerance, tolerancePercent: spec.tolerancePercent }
						: undefined,
					image: spec.image ? { format: spec.image.format, url: spec.image.url } : undefined,
				},
			});

			if (signal?.aborted) {
				return finish(cancelledResult(spec));
			}

			if (process.env.PI_OBSIDIAN_QUIZ === "1") {
				const outcome = await waitForObsidianAnswer({
					cwd: ctx.cwd,
					sessionId: bridgeSessionId,
					callId: _toolCallId,
					question: spec.question,
					context: spec.context,
					type: spec.type,
					options: (spec.options ?? []).map(({ label, value, description }) => ({ label, value, description })),
					multiSelect: spec.mode === "multi-select",
					matchLeft: spec.matchLeft,
					matchRight: spec.matchRight,
					clozeText: spec.clozeText,
					blanks: spec.blanks?.map((b) => ({
						id: b.id,
						options: b.options.map(({ label, value, description }) => ({ label, value, description })),
					})),
					numeric: spec.numericAnswer !== undefined
						? { tolerance: spec.tolerance, tolerancePercent: spec.tolerancePercent }
						: undefined,
					image: spec.image,
					signal,
				});
				if (outcome.status === "unavailable") {
					return finish(unavailableResult(spec, outcome.message));
				}
				if (outcome.status !== "answered") {
					const feedback: BridgeFeedback = {
						...outcome,
						status: outcome.status,
						type: spec.type,
						selectedValues: [],
						correctValues: [],
						correct: null,
						...(outcome.status === "cancelled"
							? { note: outcome.note, confidence: outcome.confidence }
							: {}),
						createdAt: Date.now(),
					};
					try {
						await publishObsidianFeedback(ctx.cwd, feedback);
						await waitForObsidianAck({
							cwd: ctx.cwd,
							identity: outcome,
							timeoutMs: outcome.status === "expired" ? 1_000 : undefined,
						});
					} catch { /* preserve the distinct cancellation/expiry result */ }
					finally { await cleanupObsidianQuiz(ctx.cwd, outcome.requestId); }
					return finish(outcome.status === "cancelled"
						? cancelledResult(spec, outcome.note, outcome.confidence)
						: expiredResult(spec, outcome.message));
				}

				const response = responseFromOutcome(spec, outcome);
				const result = buildTypedResult(spec, response);
				const feedback = buildBridgeFeedback(spec, outcome, response, result.details as QuizResultDetails);
				try {
					await publishObsidianFeedback(ctx.cwd, feedback);
					await waitForObsidianAck({ cwd: ctx.cwd, identity: outcome });
				} catch { /* Pi still returns its correction if Obsidian disconnects */ }
				finally { await cleanupObsidianQuiz(ctx.cwd, outcome.requestId); }
				return finish(result);
			}

			if (!ctx.hasUI) {
				return finish(unavailableResult(spec, "quiz requires interactive mode UI"));
			}

			return withUILock(async () => {
				const response = await dispatchAsk(ctx, spec);
				if (!response) {
					return finish(cancelledResult(spec));
				}
				return finish(buildTypedResult(spec, response));
			});
		},

		renderCall(args, theme) {
			// NOTE: never render correctAnswer or explanation here — it would leak
			// the answer into the transcript before the user responds. We also do NOT
			// enumerate the options here: they are shuffled at execute time, so any
			// order shown during streaming would be stale/misleading. The full option
			// list is rendered — in its true display order — by renderResult after the
			// user answers.
			const type = parseQuizType(args.type) ?? "choice";
			const options = normalizeOptions(
				args.options as Array<{ label: string; value?: string; description?: string }> | undefined,
			);
			let text = theme.fg("toolTitle", theme.bold("quiz ")) + theme.fg("muted", args.question);
			if (type !== "choice") {
				text += theme.fg("dim", ` [${type}]`);
			}
			if (args.multiSelect) {
				text += theme.fg("dim", " [multi-select]");
			}
			if (options.length > 0) {
				const noun = options.length === 1 ? "option" : "options";
				text += theme.fg("dim", ` (${options.length} ${noun})`);
			}
			if (type === "match" && Array.isArray(args.matchLeft)) {
				text += theme.fg("dim", ` (${args.matchLeft.length} pairs)`);
			}
			if (type === "cloze" && Array.isArray(args.blanks)) {
				text += theme.fg("dim", ` (${args.blanks.length} blanks)`);
			}
			if (type === "diagram" && args.image) {
				text += theme.fg("dim", " [image]");
			}
			return new Text(text, 0, 0);
		},

		renderResult(result, _options, theme) {
			const details = result.details as QuizResultDetails | undefined;
			if (!details) {
				const first = result.content[0];
				return new Text(first?.type === "text" ? first.text : "", 0, 0);
			}

			if (details.status === "cancelled") {
				return new Text(theme.fg("warning", details.message || "Cancelled"), 0, 0);
			}
			if (details.status === "expired") {
				return new Text(theme.fg("warning", details.message || "Quiz expired"), 0, 0);
			}
			if (details.status === "unavailable") {
				return new Text(theme.fg("warning", details.message || "quiz unavailable"), 0, 0);
			}

			const correctSet = new Set(details.correctIndices);
			const selectedSet = new Set(details.answers.map((a) => a.index));
			const lines: string[] = [];

			if (details.type === "order" && details.order) {
				const { selectedValues, correctValues } = details.order;
				const labelOf = (v: string) => details.answers.find((a) => a.value === v)?.label ?? v;
				for (let i = 0; i < selectedValues.length; i++) {
					const ok = !details.dontKnow && selectedValues[i] === correctValues[i];
					const mark = details.dontKnow ? "  " : ok ? theme.fg("success", "✓ ") : theme.fg("error", "✗ ");
					const body = theme.fg(details.dontKnow ? "dim" : ok ? "accent" : "error", `${i + 1}. ${labelOf(selectedValues[i])}`);
					lines.push(`${mark}${body}`);
				}
				lines.push("");
				lines.push(theme.fg("muted", `Correct order: ${correctValues.map((v, i) => `${i + 1}. ${labelOf(v)}`).join(", ")}`));
			} else if (details.type === "match" && details.match) {
				const { mapping, correctMapping } = details.match;
				for (const [leftValue, rightValue] of Object.entries(correctMapping)) {
					const ok = !details.dontKnow && mapping[leftValue] === rightValue;
					const mark = details.dontKnow ? "  " : ok ? theme.fg("success", "✓ ") : theme.fg("error", "✗ ");
					const assigned = mapping[leftValue];
					lines.push(`${mark}${theme.fg(details.dontKnow ? "dim" : ok ? "accent" : "error", `${leftValue} → ${assigned ?? "—"}`)}${!details.dontKnow && !ok ? theme.fg("muted", ` (correct: ${rightValue})`) : ""}`);
				}
				lines.push("");
			} else if (details.type === "cloze" && details.cloze) {
				const { answers, correct, perBlank } = details.cloze;
				for (const [id, correctValue] of Object.entries(correct)) {
					const chosen = answers[id];
					const ok = perBlank[id] === true;
					const mark = details.dontKnow ? "  " : ok ? theme.fg("success", "✓ ") : theme.fg("error", "✗ ");
					lines.push(`${mark}${theme.fg(details.dontKnow ? "dim" : ok ? "accent" : "error", `{{${id}}}: ${chosen ?? "—"}`)}${!details.dontKnow && !ok ? theme.fg("muted", ` (correct: ${correctValue})`) : ""}`);
				}
				lines.push("");
			} else if (details.type === "numeric" && details.numeric) {
				const { answer, correct, tolerance, tolerancePercent } = details.numeric;
				const tol = `${tolerance !== undefined ? ` ±${tolerance}` : ""}${tolerancePercent !== undefined ? ` (±${tolerancePercent}%)` : ""}`;
				lines.push(theme.fg("muted", `Answer: ${answer === undefined ? "—" : answer} — correct: ${correct}${tol}`));
				lines.push("");
			} else {
			// Full option list in the true (shuffled) display order, with ✓/✗ marks.
			// Falls back to just the selected answers for older results that predate
			// details.options.
			const displayed =
				details.options && details.options.length > 0
					? details.options
					: details.answers.map((a) => ({ index: a.index, label: a.label }));

			for (const opt of displayed) {
				const isSelected = selectedSet.has(opt.index);
				const isKey = correctSet.has(opt.index);
				let mark: string;
				let body: string;
				if (details.dontKnow) {
					// No guess — only reveal the correct answer(s); never show ✗.
					mark = isKey ? theme.fg("success", "✓ ") : "  ";
					body = isKey ? theme.fg("success", `${opt.index}. ${opt.label}`) : theme.fg("dim", `${opt.index}. ${opt.label}`);
				} else if (isSelected && isKey) {
					mark = theme.fg("success", "✓ ");
					body = theme.fg("accent", `${opt.index}. ${opt.label}`);
				} else if (isSelected && !isKey) {
					mark = theme.fg("error", "✗ ");
					body = theme.fg("error", `${opt.index}. ${opt.label}`);
				} else if (!isSelected && isKey) {
					mark = theme.fg("success", "✓ ");
					body = theme.fg("success", `${opt.index}. ${opt.label}`);
				} else {
					mark = "  ";
					body = theme.fg("dim", `${opt.index}. ${opt.label}`);
				}
				lines.push(`${mark}${body}`);
			}
			lines.push("");
			}

			if (details.type === "diagram" && details.image) {
				lines.push(theme.fg("dim", details.image.url ? `📷 ${details.image.url}` : "📷 inline SVG diagram"));
				lines.push("");
			}

			const verdict = details.dontKnow
				? theme.fg("warning", "I don't know")
				: details.correct
					? theme.fg("success", "Correct!")
					: theme.fg("error", "Incorrect");
			lines.push(verdict);

			if (details.note) {
				lines.push(theme.fg("muted", `Note: ${details.note}`));
			}
			if (details.confidence) {
				lines.push(theme.fg("muted", `Confidence: ${details.confidence}`));
			}

			if (details.explanation) {
				lines.push(theme.fg("muted", details.explanation));
			}

			return new Text(lines.join("\n"), 0, 0);
		},
	});
}
