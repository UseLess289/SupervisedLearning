import { randomUUID } from "node:crypto";
import * as fs from "node:fs/promises";
import * as path from "node:path";

export interface BridgeOption {
	label: string;
	value: string;
	description?: string;
}

export type BridgeQuizType = "choice" | "order" | "match" | "cloze" | "numeric" | "diagram";

export interface BridgeMatchItem {
	label: string;
	value: string;
}

// A cloze blank as sent to Obsidian: the options to pick from, but NEVER the
// correctValue — the request must not leak the answer.
export interface BridgeClozeBlank {
	id: string;
	options: BridgeOption[];
}

export interface BridgeNumericSpec {
	tolerance?: number;
	tolerancePercent?: number;
}

export interface BridgeImage {
	format?: string; // "svg" for inline content
	url?: string;
	content?: string; // inline SVG when format === "svg"
}

export interface BridgeQuestion {
	protocol: 1;
	requestId: string;
	sessionId: string;
	callId: string;
	question: string;
	context?: string;
	type: BridgeQuizType;
	options: BridgeOption[];
	multiSelect: boolean;
	matchLeft?: BridgeMatchItem[];
	matchRight?: BridgeMatchItem[];
	clozeText?: string;
	blanks?: BridgeClozeBlank[];
	numeric?: BridgeNumericSpec;
	image?: BridgeImage;
	createdAt: number;
	expiresAt: number;
}

export interface BridgeAnswer {
	protocol: 1;
	requestId: string;
	sessionId: string;
	callId: string;
	status: "answered" | "cancelled";
	values?: string[]; // choice/diagram selections; order: the ordered permutation
	mapping?: Record<string, string>; // match: { leftValue: rightValue }
	clozeAnswers?: Record<string, string>; // cloze: { blankId: chosenValue }
	number?: number; // numeric: the numeric answer
	dontKnow?: boolean;
	note?: string;
	confidence?: "sûr" | "hésitant" | "deviné";
	createdAt: number;
}

export interface BridgeIdentity {
	protocol: 1;
	requestId: string;
	sessionId: string;
	callId: string;
}

export interface BridgeFeedback extends BridgeIdentity {
	status: "graded" | "dont-know" | "cancelled" | "expired";
	type?: BridgeQuizType;
	selectedValues: string[];
	correctValues: string[];
	correct: boolean | null;
	mapping?: Record<string, string>; // match: the user's mapping
	correctMapping?: Record<string, string>; // match: the correct mapping
	clozeAnswers?: Record<string, string>; // cloze: the user's per-blank answers
	perBlank?: Record<string, boolean>; // cloze: per-blank verdict
	clozeCorrect?: Record<string, string>; // cloze: the correct value per blank (revealed only in feedback)
	number?: number; // numeric: the user's answer
	numericAnswer?: number; // numeric: the correct value
	numericTolerance?: string; // numeric: human-readable tolerance shown with the correct answer
	note?: string;
	confidence?: "sûr" | "hésitant" | "deviné";
	explanation?: string;
	createdAt: number;
}

export interface BridgeAck extends BridgeIdentity {
	status: "displayed";
	createdAt: number;
}

export type BridgeOutcome =
	| ({ status: "answered"; values: string[]; dontKnow: boolean; note?: string; confidence?: BridgeAnswer["confidence"]; mapping?: Record<string, string>; clozeAnswers?: Record<string, string>; number?: number } & BridgeIdentity)
	| ({ status: "cancelled"; message: string; note?: string; confidence?: BridgeAnswer["confidence"] } & BridgeIdentity)
	| ({ status: "expired"; message: string } & BridgeIdentity)
	| { status: "unavailable"; message: string; identity?: BridgeIdentity };

const POLL_INTERVAL_MS = 150;
const DEFAULT_TIMEOUT_MS = 4 * 60 * 1000;
const ACK_TIMEOUT_MS = 5 * 1000;

export function bridgeDirectory(cwd: string): string {
	return path.join(cwd, ".obsidian", "plugins", "pi-quiz-bridge", "bridge");
}

async function writeJsonAtomically(filepath: string, value: unknown): Promise<void> {
	const temporary = `${filepath}.${randomUUID()}.tmp`;
	await fs.writeFile(temporary, JSON.stringify(value), { encoding: "utf8", mode: 0o600 });
	await fs.rename(temporary, filepath);
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function matchesAnswer(answer: unknown, question: BridgeQuestion): answer is BridgeAnswer {
	if (!isRecord(answer)) return false;
	return answer.protocol === 1
		&& answer.requestId === question.requestId
		&& answer.sessionId === question.sessionId
		&& answer.callId === question.callId;
}

function validateAnswer(answer: BridgeAnswer, question: BridgeQuestion): string | undefined {
	if (!matchesAnswer(answer, question)) return "Response identity does not match the pending quiz";
	if (!Number.isFinite(answer.createdAt) || answer.createdAt < question.createdAt || answer.createdAt > question.expiresAt) {
		return "The response was submitted outside the quiz lifetime";
	}
	if (answer.note !== undefined && typeof answer.note !== "string") return "The response note must be text";
	if (answer.confidence !== undefined && !["sûr", "hésitant", "deviné"].includes(answer.confidence)) {
		return "Unknown confidence value";
	}
	if (answer.status === "cancelled") return undefined;
	if (answer.status !== "answered") return "Unknown response status";
	if (answer.dontKnow === true) return undefined;
	const type = question.type ?? "choice";
	if (type === "order") return validateOrderAnswer(answer, question);
	if (type === "match") return validateMatchAnswer(answer, question);
	if (type === "cloze") return validateClozeAnswer(answer, question);
	if (type === "numeric") return validateNumericAnswer(answer);
	return validateChoiceAnswer(answer, question);
}

function validateChoiceAnswer(answer: BridgeAnswer, question: BridgeQuestion): string | undefined {
	if (!Array.isArray(answer.values) || answer.values.length === 0) return "An answer must select at least one option";
	if (!question.multiSelect && answer.values.length !== 1) return "A single-select quiz must have exactly one answer";
	if (new Set(answer.values).size !== answer.values.length) return "An answer cannot repeat an option";
	const allowed = new Set(question.options.map((option) => option.value));
	if (answer.values.some((value) => typeof value !== "string" || !allowed.has(value))) {
		return "The response contains an option not present in the quiz";
	}
	return undefined;
}

function validateOrderAnswer(answer: BridgeAnswer, question: BridgeQuestion): string | undefined {
	if (!Array.isArray(answer.values) || answer.values.length === 0) return "An order answer must list the items";
	const allowed = question.options.map((option) => option.value);
	if (answer.values.length !== allowed.length) return "An order answer must rank every item exactly once";
	if (new Set(answer.values).size !== answer.values.length) return "An order answer cannot repeat an item";
	if (answer.values.some((value) => typeof value !== "string" || !allowed.includes(value))) {
		return "The response contains an item not present in the quiz";
	}
	return undefined;
}

function validateMatchAnswer(answer: BridgeAnswer, question: BridgeQuestion): string | undefined {
	if (!isRecord(answer.mapping)) return "A match answer must carry a mapping of left values to right values";
	const leftValues = new Set((question.matchLeft ?? []).map((item) => item.value));
	const rightValues = new Set((question.matchRight ?? []).map((item) => item.value));
	if (leftValues.size === 0 || rightValues.size === 0) return "The quiz is missing its match sides";
	const usedRight = new Set<string>();
	for (const [left, right] of Object.entries(answer.mapping)) {
		if (!leftValues.has(left)) return "The mapping contains a left item not present in the quiz";
		if (typeof right !== "string" || !rightValues.has(right)) return "The mapping contains a right item not present in the quiz";
		if (usedRight.has(right)) return "Two left items cannot map to the same right item";
		usedRight.add(right);
	}
	return undefined;
}

function validateClozeAnswer(answer: BridgeAnswer, question: BridgeQuestion): string | undefined {
	if (!isRecord(answer.clozeAnswers)) return "A cloze answer must carry per-blank answers";
	const blanks = new Map((question.blanks ?? []).map((blank) => [blank.id, new Set(blank.options.map((option) => option.value))]));
	if (blanks.size === 0) return "The quiz is missing its blanks";
	for (const [id, value] of Object.entries(answer.clozeAnswers)) {
		const allowed = blanks.get(id);
		if (!allowed) return "The answer contains a blank not present in the quiz";
		if (typeof value !== "string" || !allowed.has(value)) return "A blank answer must be one of its options";
	}
	return undefined;
}

function validateNumericAnswer(answer: BridgeAnswer): string | undefined {
	if (typeof answer.number !== "number" || !Number.isFinite(answer.number)) return "A numeric answer must be a finite number";
	return undefined;
}

export async function waitForObsidianAnswer(args: {
	cwd: string;
	sessionId: string;
	callId: string;
	question: string;
	context?: string;
	type?: BridgeQuizType;
	options: BridgeOption[];
	multiSelect: boolean;
	matchLeft?: BridgeMatchItem[];
	matchRight?: BridgeMatchItem[];
	clozeText?: string;
	blanks?: BridgeClozeBlank[];
	numeric?: BridgeNumericSpec;
	image?: BridgeImage;
	signal?: AbortSignal;
	timeoutMs?: number;
}): Promise<BridgeOutcome> {
	const base = bridgeDirectory(args.cwd);
	const requests = path.join(base, "requests");
	const responses = path.join(base, "responses");
	const requestId = randomUUID();
	const requestPath = path.join(requests, `${requestId}.json`);
	const responsePath = path.join(responses, `${requestId}.json`);
	const now = Date.now();
	const configuredTimeout = args.timeoutMs ?? Number(process.env.PI_OBSIDIAN_QUIZ_TIMEOUT_MS);
	const timeoutMs = Number.isFinite(configuredTimeout) && configuredTimeout > 0
		? Math.min(configuredTimeout, 15 * 60 * 1000)
		: DEFAULT_TIMEOUT_MS;
	const question: BridgeQuestion = {
		protocol: 1,
		requestId,
		sessionId: args.sessionId,
		callId: args.callId,
		question: args.question,
		context: args.context,
		type: args.type ?? "choice",
		options: args.options,
		multiSelect: args.multiSelect,
		matchLeft: args.matchLeft,
		matchRight: args.matchRight,
		clozeText: args.clozeText,
		blanks: args.blanks,
		numeric: args.numeric,
		image: args.image,
		createdAt: now,
		expiresAt: now + timeoutMs,
	};
	const identity: BridgeIdentity = {
		protocol: question.protocol,
		requestId: question.requestId,
		sessionId: question.sessionId,
		callId: question.callId,
	};

	try {
		await fs.mkdir(requests, { recursive: true, mode: 0o700 });
		await fs.mkdir(responses, { recursive: true, mode: 0o700 });
		await writeJsonAtomically(requestPath, question);
	} catch (error) {
		return { status: "unavailable", message: `Could not publish the quiz to Obsidian: ${(error as Error).message}` };
	}

	return new Promise<BridgeOutcome>((resolve) => {
		let settled = false;
		let polling = false;
		let interval: ReturnType<typeof setInterval> | undefined;

		const finish = async (outcome: BridgeOutcome) => {
			if (settled) return;
			settled = true;
			if (interval) clearInterval(interval);
			args.signal?.removeEventListener("abort", onAbort);
			if (outcome.status === "unavailable") {
				await Promise.allSettled([
					fs.rm(requestPath, { force: true }),
					fs.rm(responsePath, { force: true }),
				]);
			}
			resolve(outcome);
		};

		const onAbort = () => {
			void finish({ ...identity, status: "cancelled", message: "Quiz cancelled by the active Pi session" });
		};

		const poll = async () => {
			if (settled || polling) return;
			polling = true;
			try {
				if (args.signal?.aborted) {
					await finish({ ...identity, status: "cancelled", message: "Quiz cancelled by the active Pi session" });
					return;
				}
				let raw: string;
				try {
					raw = await fs.readFile(responsePath, "utf8");
				} catch (error) {
					if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
						await finish({ status: "unavailable", message: `Could not read the Obsidian response: ${(error as Error).message}` });
					} else if (Date.now() >= question.expiresAt) {
						await finish({ ...identity, status: "expired", message: "Timed out waiting for an Obsidian response" });
					}
					return;
				}

				let value: unknown;
				try {
					value = JSON.parse(raw);
				} catch (error) {
					await finish({ status: "unavailable", message: `Obsidian response is not valid JSON: ${(error as Error).message}` });
					return;
				}
				if (!isRecord(value)) {
					await finish({ status: "unavailable", message: "Obsidian response must be a JSON object" });
					return;
				}

				const answer = value as unknown as BridgeAnswer;
				if (!matchesAnswer(answer, question)) {
					// A stale response at this request path cannot answer this call, but
					// it must not suppress the deadline while we wait for a valid one.
					if (Date.now() >= question.expiresAt) {
						await finish({ ...identity, status: "expired", message: "Timed out waiting for an Obsidian response" });
					}
					return;
				}

				const invalid = validateAnswer(answer, question);
				if (invalid) {
					// Ignore stale or forged responses. They must never become a graded answer.
					await finish({ status: "unavailable", message: `Invalid Obsidian response: ${invalid}` });
					return;
				}
				if (answer.status === "cancelled") {
					await finish({
						...identity,
						status: "cancelled",
						message: "Quiz cancelled in Obsidian",
						note: answer.note?.trim() || undefined,
						confidence: answer.confidence,
					});
					return;
				}
				await finish({
					...identity,
					status: "answered",
					values: answer.dontKnow ? [] : (answer.values ?? []),
					dontKnow: answer.dontKnow === true,
					note: answer.note?.trim() || undefined,
					confidence: answer.confidence,
					mapping: answer.mapping,
					clozeAnswers: answer.clozeAnswers,
					number: answer.number,
				});
			} finally {
				polling = false;
			}
		};
		const pollSafely = () => {
			void poll().catch((error) => {
				void finish({ status: "unavailable", message: `Quiz bridge polling failed: ${(error as Error).message}`, identity });
			});
		};

		args.signal?.addEventListener("abort", onAbort, { once: true });
		if (args.signal?.aborted) onAbort();
		else {
			interval = setInterval(pollSafely, POLL_INTERVAL_MS);
			pollSafely();
		}
	});
}

export async function publishObsidianAnswer(cwd: string, answer: BridgeAnswer): Promise<void> {
	const responses = path.join(bridgeDirectory(cwd), "responses");
	await fs.mkdir(responses, { recursive: true, mode: 0o700 });
	await writeJsonAtomically(path.join(responses, `${answer.requestId}.json`), answer);
}

export async function publishObsidianFeedback(cwd: string, feedback: BridgeFeedback): Promise<void> {
	const directory = path.join(bridgeDirectory(cwd), "feedback");
	await fs.mkdir(directory, { recursive: true, mode: 0o700 });
	await writeJsonAtomically(path.join(directory, `${feedback.requestId}.json`), feedback);
}

export async function waitForObsidianAck(args: {
	cwd: string;
	identity: BridgeIdentity;
	timeoutMs?: number;
}): Promise<boolean> {
	const directory = path.join(bridgeDirectory(args.cwd), "acks");
	const filepath = path.join(directory, `${args.identity.requestId}.json`);
	const deadline = Date.now() + Math.max(0, args.timeoutMs ?? ACK_TIMEOUT_MS);
	try {
		while (Date.now() <= deadline) {
			try {
				const value: unknown = JSON.parse(await fs.readFile(filepath, "utf8"));
				if (isRecord(value)
					&& value.protocol === args.identity.protocol
					&& value.requestId === args.identity.requestId
					&& value.sessionId === args.identity.sessionId
					&& value.callId === args.identity.callId
					&& value.status === "displayed") return true;
			} catch (error) {
				if ((error as NodeJS.ErrnoException).code !== "ENOENT") return false;
			}
			await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
		}
		return false;
	} finally {
		await cleanupFeedbackFiles(args.cwd, args.identity.requestId);
	}
}

async function cleanupFeedbackFiles(cwd: string, requestId: string): Promise<void> {
	const base = bridgeDirectory(cwd);
	await Promise.allSettled([
		fs.rm(path.join(base, "requests", `${requestId}.json`), { force: true }),
		fs.rm(path.join(base, "responses", `${requestId}.json`), { force: true }),
		fs.rm(path.join(base, "feedback", `${requestId}.json`), { force: true }),
		fs.rm(path.join(base, "acks", `${requestId}.json`), { force: true }),
	]);
}

export async function cleanupObsidianQuiz(cwd: string, requestId: string): Promise<void> {
	await cleanupFeedbackFiles(cwd, requestId);
}
