import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

type ReasoningProbeStatus = "answered" | "cancelled" | "unavailable";

interface ReasoningProbeParams {
	question: string;
	details?: string;
	concept?: string;
}

interface ReasoningProbeDetails {
	status: ReasoningProbeStatus;
	question: string;
	context?: string;
	concept?: string;
	answer?: string;
	message?: string;
}

// Pi accepts TypeBox's JSON-schema representation. Keeping the schema inline
// means this extension has no runtime dependency beyond Pi itself.
const TYPEBOX_KIND = Symbol.for("TypeBox.Kind");
const ReasoningProbeSchema = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {
		question: {
			[TYPEBOX_KIND]: "String",
			type: "string",
			description: "The open-ended question or instruction the user should reason through.",
		},
		details: {
			[TYPEBOX_KIND]: "String",
			type: "string",
			description: "Optional context or additional instructions shown with the prompt.",
		},
		concept: {
			[TYPEBOX_KIND]: "String",
			type: "string",
			description: "Optional concept name this reasoning response is about.",
		},
	},
	required: ["question"],
	additionalProperties: false,
};

// All popup-style Pi tools share this lock because ctx.ui.editor/custom can
// only own the terminal UI one at a time. Keep the key in sync with quiz and
// ask_user_question so the independently-loaded extensions serialize together.
const SHARED_UI_LOCK_KEY = "__piSharedUiLock";
function getSharedUiLock() {
	const g = globalThis as any;
	if (!g[SHARED_UI_LOCK_KEY]) {
		let chain: Promise<void> = Promise.resolve();
		g[SHARED_UI_LOCK_KEY] = {
			withLock<T>(fn: () => T | Promise<T>): Promise<T> {
				const prev = chain;
				let release: () => void;
				chain = new Promise<void>((resolve) => { release = resolve; });
				return prev.then(fn).finally(() => release!());
			},
		};
	}
	return g[SHARED_UI_LOCK_KEY] as { withLock<T>(fn: () => T | Promise<T>): Promise<T> };
}
const sharedUiLock = getSharedUiLock();

function result(
	status: ReasoningProbeStatus,
	params: ReasoningProbeParams,
	options: { answer?: string; message?: string } = {},
) {
	const details: ReasoningProbeDetails = {
		status,
		question: params.question,
		context: params.details?.trim() || undefined,
		concept: params.concept?.trim() || undefined,
		...options,
	};
	const text = status === "answered"
		? `User's reasoning response to: ${params.question}\n\n${options.answer ?? ""}`
		: options.message ?? (status === "cancelled" ? "User cancelled the reasoning probe" : "reasoning_probe requires interactive mode UI");
	return {
		content: [{ type: "text" as const, text }],
		details,
	};
}

export default function reasoningProbe(pi: ExtensionAPI) {
	pi.registerTool({
		name: "reasoning_probe",
		label: "reasoning_probe",
		description:
			"Ask the user to explain their reasoning in a free-form, potentially long, multiline response. The tool only collects and returns the response; it does not grade or evaluate it. Analyze the returned answer yourself in your next turn. Use this for open-ended reasoning, distinct from the automatically graded multiple-choice quiz.",
		promptSnippet:
			"Use reasoning_probe to collect a long free-form explanation. In your next turn, analyze the returned reasoning yourself; this tool never grades the answer.",
		promptGuidelines: [
			"Use reasoning_probe when you need the user's reasoning, explanation, derivation, or open-ended justification in their own words.",
			"Provide one clear question or instruction; put any supporting context in details and an optional course concept in concept.",
			"The user may submit a long multiline response. Preserve and analyze the full text returned in the next turn.",
			"Do not expect or imply automatic grading, correctness feedback, or scoring from this tool. You analyze the answer yourself after it returns.",
			"Use quiz for a graded multiple-choice question and ask_user_question for a preference, decision, or brief clarification.",
		],
		parameters: ReasoningProbeSchema as any,

		async execute(_toolCallId: string, params: ReasoningProbeParams, signal: AbortSignal | undefined, _onUpdate: any, ctx: any) {
			const normalized: ReasoningProbeParams = {
				question: params.question,
				details: params.details?.trim() || undefined,
				concept: params.concept?.trim() || undefined,
			};

			if (signal?.aborted) return result("cancelled", normalized);
			if (!ctx.hasUI) return result("unavailable", normalized);

			return sharedUiLock.withLock(async () => {
				if (signal?.aborted) return result("cancelled", normalized);

				const title = [
					normalized.question,
					normalized.concept ? `Concept: ${normalized.concept}` : undefined,
					normalized.details,
				].filter(Boolean).join("\n\n");
				const answer = await ctx.ui.editor(title);
				if (signal?.aborted || answer === undefined) return result("cancelled", normalized);

				// Preserve the editor's exact text, including whitespace and newlines;
				// the agent needs the original reasoning for its follow-up analysis.
				return result("answered", normalized, { answer });
			});
		},
	});
}
