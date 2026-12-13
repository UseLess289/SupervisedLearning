/**
 * md-log — mirror the session to a markdown file for comfortable reading.
 *
 * Designed for long teaching/learning sessions where the terminal is hard on
 * the eyes and markdown/math/code don't render. The linked .md file is meant
 * to be viewed rendered (e.g. in Obsidian), so assistant text with $...$ math,
 * code blocks, and markdown all render natively — no rendering work here.
 *
 * Captures only reading-relevant content:
 *   - user prompts
 *   - assistant text (lesson prose)
 *   - quiz / ask_user_question Q&A blocks
 * Other tools (bash, read, write, edit, ...) are omitted.
 *
 * Ask-user questions are written before the user answers. A quiz is written
 * once, after its result, as a complete block so the session log never
 * duplicates the prompt and correction.
 *
 * Commands:
 *   /md-log <filepath>              — Link a markdown file and backfill the session.
 *   /md-log-concepts <JSON array>   — Set concepts on a new md-log note.
 *   /md-unlog                      — Stop logging.
 *
 * Append-only. No send-back-to-agent functionality (that lived in the old
 * .md-link extension this was modeled on).
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import * as fs from "node:fs";
import * as path from "node:path";
import { formatQuizCallout } from "../lib/quiz-log.ts";
import { quizBlockId } from "../lib/quiz-identity.ts";
import { addQuizLink, addSessionConcept, readIndexedQuizzes } from "../lib/quiz-index.ts";

const QA_TOOLS = new Set(["quiz", "ask_user_question"]);
const REASONING_PROBE_TOOL = "reasoning_probe";
// Pi's TypeBox validator also accepts JSON Schema. Keep the TypeBox Kind
// markers while avoiding a runtime TypeBox import in this lightweight logger.
const TYPEBOX_KIND = Symbol.for("TypeBox.Kind");
const STATUS_TOOL_PARAMETERS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {},
	required: [],
};
const CONCEPTS_TOOL_PARAMETERS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {
		concepts: {
			[TYPEBOX_KIND]: "Array",
			type: "array",
			items: {
				[TYPEBOX_KIND]: "String",
				type: "string",
				description: "An exact concept name from the subject syllabus.",
			},
			description: "Syllabus concepts covered by the approved Plan.",
		},
	},
	required: ["concepts"],
};
const QUIZ_LINK_TOOL_PARAMETERS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {
		concept: { [TYPEBOX_KIND]: "String", type: "string", description: "Exact concept name from syllabus.md and the linked session frontmatter." },
		blockId: { [TYPEBOX_KIND]: "String", type: "string", description: "quizBlockId returned by the completed quiz tool call." },
	},
	required: ["concept", "blockId"],
};
const SESSION_CONCEPT_TOOL_PARAMETERS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {
		concept: { [TYPEBOX_KIND]: "String", type: "string", description: "Exact concept name from the current subject's syllabus.md." },
	},
	required: ["concept"],
};
const READ_QUIZZES_TOOL_PARAMETERS = {
	[TYPEBOX_KIND]: "Object",
	type: "object",
	properties: {
		subjectPath: { [TYPEBOX_KIND]: "String", type: "string", description: "Subject folder relative to the vault, e.g. S7/AlgorithmiqueParallele." },
		concept: { [TYPEBOX_KIND]: "String", type: "string", description: "Exact concept name from that subject's syllabus.md." },
	},
	required: ["subjectPath", "concept"],
};

export default function mdLog(pi: ExtensionAPI) {
	let logFile: string | null = null;
	let managedMetadata = false;

	// --- State restoration on session restart ---

	pi.on("session_start", async (_event, ctx) => {
		let lastLinkData: { file: string | null; managedMetadata?: boolean } | undefined;
		for (const entry of ctx.sessionManager.getEntries()) {
			if (entry.type === "custom" && entry.customType === "md-log") {
				lastLinkData = entry.data as { file: string | null } | undefined;
			}
		}
		if (lastLinkData?.file) {
			logFile = lastLinkData.file;
			managedMetadata = lastLinkData.managedMetadata === true;
			const theme = ctx.ui.theme;
			ctx.ui.setStatus(
				"md-log",
				theme.fg("accent", "🗒 ") + theme.fg("dim", path.basename(logFile)),
			);
		}
	});

	// --- Serialization: events can fire close together; keep appends ordered ---

	let writeLock: Promise<void> = Promise.resolve();
	const reasoningProbeArgs = new Map<string, any>();
	function withLock<T>(fn: () => T | Promise<T>): Promise<T> {
		const prev = writeLock;
		let release: () => void;
		writeLock = new Promise<void>((r) => {
			release = r;
		});
		return prev.then(fn).finally(() => release!());
	}

	function appendToFile(text: string): void {
		if (!logFile) return;
		try {
			if (!fs.existsSync(logFile)) return;
			const current = fs.readFileSync(logFile, "utf-8");
			const prefix = current.length === 0 ? "" : current.endsWith("\n\n") ? "" : current.endsWith("\n") ? "\n" : "\n\n";
			fs.appendFileSync(logFile, prefix + text + "\n", "utf-8");
		} catch {
			// File may have been deleted externally; ignore.
		}
	}

	function localDate(): string {
		const now = new Date();
		const year = now.getFullYear();
		const month = String(now.getMonth() + 1).padStart(2, "0");
		const day = String(now.getDate()).padStart(2, "0");
		return `${year}-${month}-${day}`;
	}

	function subjectFromPath(filepath: string): string {
		const parent = path.basename(path.dirname(filepath));
		return parent.toLowerCase() === "sessions"
			? path.basename(path.dirname(path.dirname(filepath)))
			: parent;
	}

	function initialFrontmatter(filepath: string): string {
		return [
			"---",
			`matiere: ${JSON.stringify(subjectFromPath(filepath))}`,
			`date: ${localDate()}`,
			"concepts: []",
			"---",
			"",
		].join("\n");
	}

	function updateManagedConcepts(filepath: string, concepts: string[]): boolean {
		try {
			const current = fs.readFileSync(filepath, "utf-8");
			const match = /^(---\r?\n)([\s\S]*?)(\r?\n---(?:\r?\n|$))/.exec(current);
			if (!match) return false;
			const lines = match[2].split(/\r?\n/);
			// Only replace the untouched placeholder from md-log's initializer;
			// if a person has already edited the property, leave it alone.
			const conceptLine = lines.findIndex((line) => /^concepts:\s*\[\]$/.test(line));
			if (conceptLine < 0) return false;
			lines[conceptLine] = `concepts: ${JSON.stringify(concepts)}`;
			const replacement = `${match[1]}${lines.join("\n")}${match[3]}`;
			fs.writeFileSync(filepath, current.replace(match[0], replacement), "utf-8");
			return true;
		} catch {
			return false;
		}
	}

	function setLinkedConcepts(input: unknown): { ok: boolean; message: string; concepts?: string[] } {
		if (!logFile) return { ok: false, message: "No session note is currently linked." };
		if (!managedMetadata) {
			return { ok: false, message: "Concept metadata can only be changed on a new note initialized by md-log." };
		}
		if (!Array.isArray(input) || !input.every((concept) => typeof concept === "string" && concept.trim().length > 0)) {
			return { ok: false, message: "Concepts must be an array of non-empty strings." };
		}
		const concepts = [...new Set((input as string[]).map((concept) => concept.trim()))];
		if (!updateManagedConcepts(logFile, concepts)) {
			return { ok: false, message: "Could not safely update concepts; the generated concepts placeholder may have been edited." };
		}
		pi.appendEntry("md-log", { file: logFile, managedMetadata: true });
		return { ok: true, message: `Updated concepts (${concepts.length}).`, concepts };
	}

	// --- Formatting ---

	function callout(type: string, title: string, bodyLines: string[]): string {
		const lines = [`> [!${type}] ${title}`];
		for (const line of bodyLines) {
			lines.push(line.length === 0 ? ">" : `> ${line}`);
		}
		return lines.join("\n");
	}

	function userBlock(text: string): string {
		return `> [!quote] YOU\n\n${text}`;
	}

	// Skill declarations (`<skill name="..." ...> ...whole SKILL.md... </skill>`)
	// are system-injected context, not user prose. Replace each with a compact
	// callout noting the skill was loaded, so the log keeps the signal without
	// the noise. Runs on already-trimmed text.
	function stripSkillBlocks(text: string): string {
		return text.replace(
			/<skill\b([^>]*)>[\s\S]*?<\/skill>/g,
			(_match, attrs: string) => {
				const name = /name="([^"]+)"/.exec(attrs)?.[1];
				return `> [!note] SKILL loaded: ${name ?? "(unknown)"}`;
			},
		);
	}

	function assistantBlock(text: string): string {
		return `> [!abstract] PI\n\n${text}`;
	}

	function optionsList(options: Array<{ label: string }>): string[] {
		return options.map((o, i) => `${i + 1}. ${o.label}`);
	}

	function questionCallout(label: string, question: string, context: string | undefined, options: Array<{ label: string }>): string {
		const body: string[] = [];
		for (const line of question.split("\n")) body.push(line);
		if (context) {
			body.push("");
			for (const line of context.split("\n")) body.push(line);
		}
		if (options.length > 0) {
			body.push("");
			body.push(...optionsList(options));
		}
		return callout("question", label, body);
	}

	function reasoningProbeCallout(details: any, args: any = {}): string {
		const status = details?.status;
		const answered = status === "answered";
		const cancelled = status === "cancelled";
		const type = answered ? "tip" : "warning";
		const title = answered
			? "Probe de raisonnement — réponse enregistrée"
			: cancelled
				? "Probe de raisonnement — annulé"
				: "Probe de raisonnement — indisponible";
		const question = typeof details?.question === "string" && details.question.trim()
			? details.question
			: typeof args?.question === "string" ? args.question : "";
		const context = typeof details?.context === "string" && details.context.trim()
			? details.context
			: typeof details?.details === "string" && details.details.trim()
				? details.details
				: typeof args?.details === "string" && args.details.trim() ? args.details : undefined;
		const concept = typeof details?.concept === "string" && details.concept.trim()
			? details.concept
			: typeof args?.concept === "string" ? args.concept : undefined;
		const body: string[] = ["Exercice :"];
		for (const line of question.split("\n")) body.push(line);
		if (concept?.trim()) body.push("", `Concept : ${concept.trim()}`);
		if (context) {
			body.push("", "Contexte :");
			for (const line of context.split("\n")) body.push(line);
		}
		body.push("");
		if (answered) {
			body.push(`Réponse : ${typeof details?.answer === "string" && details.answer.trim() ? details.answer : "(aucune réponse textuelle)"}`);
		} else if (details?.message) {
			body.push(`Détail : ${details.message}`);
		} else {
			body.push(cancelled ? "Aucune réponse enregistrée (exercice annulé)." : "Aucune réponse enregistrée (outil indisponible).");
		}
		return callout(type, title, body);
	}

	function answerCalloutAsk(details: any): string {
		const status = details?.status;
		if (status === "cancelled") {
			return callout("warning", "Question — cancelled", ["(user skipped)"]);
		}
		if (status === "unavailable") {
			return callout("warning", "Question — unavailable", [details?.message || ""]);
		}
		const answers: any[] = details?.answers || [];
		const body: string[] = answers.map((a) => {
			if (a.type === "other") return `Other: ${a.label}`;
			if (a.type === "text") return a.label;
			return `${a.index}. ${a.label}`;
		});
		if (body.length === 0) body.push("(no answer)");
		return callout("example", "Answer", body);
	}

	// --- Event handlers ---

	pi.on("message_end", async (event, _ctx) => {
		if (!logFile) return;
		const msg = event.message;
		if (!msg || !("role" in msg)) return;

		if (msg.role === "user") {
			const text = typeof msg.content === "string"
				? msg.content
				: Array.isArray(msg.content)
					? msg.content.filter((c: any) => c.type === "text").map((c: any) => c.text).join("\n")
					: "";
			const trimmed = stripSkillBlocks(text.trim());
			if (!trimmed) return;
			await withLock(() => appendToFile(userBlock(trimmed)));
			return;
		}

		if (msg.role === "assistant") {
			const textParts = (msg.content || [])
				.filter((c: any) => c.type === "text")
				.map((c: any) => (c.text as string).trim())
				.filter((t: string) => t.length > 0);
			if (textParts.length === 0) return;
			await withLock(() => appendToFile(assistantBlock(textParts.join("\n\n"))));
			return;
		}
		// toolResult messages are handled by the tool_result event (for QA tools).
	});

	// ask_user_question never shuffles its options, so the tool_call args are
	// already the true display order — safe to write the question live, before
	// the user answers.
	pi.on("tool_call", async (event, _ctx) => {
		if (!logFile) return;
		const toolName = (event as any).toolName;
		if (toolName === REASONING_PROBE_TOOL) {
			const toolCallId = (event as any).toolCallId;
			if (toolCallId) reasoningProbeArgs.set(toolCallId, (event as any).input || {});
			return;
		}
		if (toolName !== "ask_user_question") return;
		const input = (event as any).input || {};
		const question: string = input.question || "";
		const context: string | undefined = input.details?.trim() || undefined;
		const options: Array<{ label: string }> = Array.isArray(input.options) ? input.options : [];
		const block = questionCallout("Question", question, context, options);
		await withLock(() => appendToFile(block));
	});

	pi.on("tool_result", async (event, _ctx) => {
		if (!logFile) return;
		const toolName = (event as any).toolName;
		if (toolName !== REASONING_PROBE_TOOL && !QA_TOOLS.has(toolName)) return;
		const details = (event as any).details;
		const toolCallId = (event as any).toolCallId;
		const args = reasoningProbeArgs.get(toolCallId) || {};
		if (toolName === REASONING_PROBE_TOOL) reasoningProbeArgs.delete(toolCallId);
		const block = toolName === REASONING_PROBE_TOOL
			? reasoningProbeCallout(details, args)
			: toolName === "quiz"
			? formatQuizCallout({ ...details, quizBlockId: details?.quizBlockId || quizBlockId(toolCallId) })
			: answerCalloutAsk(details);
		await withLock(() => appendToFile(block));
	});

	// --- Commands ---

	pi.registerCommand("md-log", {
		description: "Mirror the session to a markdown file (backfills history)",
		handler: async (args, ctx: any) => {
			const filepath = args.trim();
			if (!filepath) {
				ctx.ui.notify("Usage: /md-log <filepath>", "warning");
				return;
			}
			if (typeof ctx.isIdle === "function" && !ctx.isIdle()) {
				ctx.ui.notify("Wait for the agent to finish before linking.", "warning");
				return;
			}

			const resolved = path.isAbsolute(filepath) ? filepath : path.resolve(ctx.cwd, filepath);

			// The file must already exist — /md-log links into an existing note,
			// it never creates one. This avoids silently scattering new files
			// (and parent directories) around the vault from a typo'd path.
			if (!fs.existsSync(resolved)) {
				ctx.ui.notify(`File does not exist: ${resolved}`, "error");
				return;
			}
			if (!fs.statSync(resolved).isFile()) {
				ctx.ui.notify(`Not a file: ${resolved}`, "error");
				return;
			}

			// Only initialize a truly empty note. Existing content and frontmatter
			// are never rewritten or augmented by linking.
			managedMetadata = fs.statSync(resolved).size === 0;
			if (managedMetadata) fs.writeFileSync(resolved, initialFrontmatter(resolved), "utf-8");

			logFile = resolved;
			pi.appendEntry("md-log", { file: resolved, managedMetadata });

			// Backfill the active branch.
			const written = backfill(ctx);

			const theme = ctx.ui.theme;
			ctx.ui.setStatus(
				"md-log",
				theme.fg("accent", "🗒 ") + theme.fg("dim", path.basename(resolved)),
			);
			ctx.ui.notify(`Linked: ${resolved} (${written} entries backfilled)`, "success");
		},
	});

	pi.registerCommand("md-log-concepts", {
		description: "Update concepts on a new note initialized by md-log (JSON array)",
		handler: async (args, ctx: any) => {
			let concepts: unknown;
			try {
				concepts = JSON.parse(args.trim());
			} catch {
				ctx.ui.notify('Usage: /md-log-concepts ["Concept A", "Concept B"]', "warning");
				return;
			}
			const result = setLinkedConcepts(concepts);
			ctx.ui.notify(result.message, result.ok ? "success" : "warning");
		},
	});

	pi.registerTool({
		name: "md_log_status",
		label: "Check session note logging",
		description:
			"Check whether this Pi process has an md-log note linked and whether its target file is available. Returns the linked path (relative to the vault when safely inside it), but never reads or returns note contents.",
		promptSnippet:
			"At the start of every course session, before the Probe, call md_log_status. If no note is linked or the logger is inactive, tell the learner no session text or answers will be logged, ask them to run /md-log <path> on an existing note they choose, then check the status again before continuing.",
		promptGuidelines: [
			"Call before starting the Probe in every course session.",
			"If linked is false or active is false, do not start the Probe; tell the learner logging is unavailable and ask them to link an existing note with /md-log <path>.",
			"After the learner links a note, call again and continue only when active is true.",
			"This tool reports status and path only; it never returns note contents.",
		],
		parameters: STATUS_TOOL_PARAMETERS as any,
		async execute(_toolCallId, _params, _signal, _onUpdate, ctx) {
			const linked = logFile !== null;
			let active = false;
			if (linked) {
				try {
					active = fs.statSync(logFile!).isFile();
				} catch {
					// A removed or inaccessible target cannot receive session writes.
				}
			}
			let linkedPath: string | null = null;
			if (linked) {
				const absolutePath = path.resolve(logFile!);
				const vaultRoot = path.resolve(ctx.cwd);
				try {
					const realPath = fs.realpathSync(absolutePath);
					const realVaultRoot = fs.realpathSync(vaultRoot);
					const relativePath = path.relative(realVaultRoot, realPath);
					const isInsideVault = relativePath !== ".."
						&& !relativePath.startsWith(`..${path.sep}`)
						&& !path.isAbsolute(relativePath);
					linkedPath = isInsideVault ? relativePath : absolutePath;
				} catch {
					linkedPath = absolutePath;
				}
			}
			const message = !linked
				? "No md-log note is linked in this Pi process; session text and answers are not being logged."
				: !active
					? `md-log note is linked at ${linkedPath}, but the logger is inactive because the file is unavailable.`
					: `md-log is active for ${linkedPath}.`;
			return {
				content: [{ type: "text", text: message }],
				details: { linked, path: linkedPath, active },
			};
		},
	});

	pi.registerTool({
		name: "md_log_set_concepts",
		label: "Set session concepts",
		description:
			"Set the concepts property in the frontmatter of the currently linked session note. Call this immediately after the learner approves the Plan and before starting # Enseignement, passing the exact syllabus concept names covered by the Plan. This only works for an empty note initialized by md-log; it refuses to alter existing notes or an edited concepts property.",
		promptSnippet:
			"After the learner approves the Plan, call md_log_set_concepts with the exact planned syllabus concepts before beginning # Enseignement.",
		promptGuidelines: [
			"Call once after Plan approval and before teaching; pass exact syllabus concept names in the concepts array, or an empty array if none apply.",
			"This tool changes only the generated concepts placeholder in the currently linked note; never try to update existing note frontmatter by another route.",
		],
		parameters: CONCEPTS_TOOL_PARAMETERS as any,
		async execute(_toolCallId, params) {
			const result = setLinkedConcepts(params.concepts);
			if (!result.ok) throw new Error(result.message);
			return {
				content: [{ type: "text", text: result.message }],
				details: { ok: true, concepts: result.concepts },
			};
		},
	});

	pi.registerTool({
		name: "md_log_add_session_concept",
		label: "Add session concept",
		description:
			"Append one exact syllabus concept to the linked session note's concepts frontmatter. Preserves existing concepts, metadata and note body; use before indexing a review that happens before the Plan.",
		promptSnippet:
			"Before a course quiz, ensure its exact syllabus concept is in the session frontmatter by calling md_log_add_session_concept. After a Plan is approved, append each planned concept before teaching.",
		promptGuidelines: [
			"Use the exact concept label from the current subject's syllabus; the helper validates it.",
			"Run before md_log_add_quiz_link for a course quiz, including FSRS reviews before the Plan.",
			"The tool is append-only and idempotent; it preserves all other frontmatter and the note body.",
		],
		parameters: SESSION_CONCEPT_TOOL_PARAMETERS as any,
		async execute(_toolCallId, params) {
			if (!logFile) throw new Error("No session note is currently linked; no concept was added.");
			const result = addSessionConcept({ sessionFile: logFile, concept: params.concept });
			const message = result.alreadyPresent
				? `Already listed in session concepts: ${params.concept}`
				: `Added to session concepts: ${params.concept}`;
			return {
				content: [{ type: "text", text: message }],
				details: { ok: true, ...result, concept: params.concept },
			};
		},
	});

	pi.registerTool({
		name: "md_log_add_quiz_link",
		label: "Index completed quiz",
		description:
			"After a submitted course quiz, add its returned quizBlockId to the matching concept row in etat.md. Validates the syllabus name, session frontmatter and answered callout; refuses interrupted, unavailable, unindexed or ambiguous quiz results. Repeated calls are idempotent.",
		promptSnippet: "After each answered course quiz, call md_log_add_quiz_link with its exact syllabus concept and returned quizBlockId.",
		promptGuidelines: [
			"Call only after an answered quiz, including an explicit ‘I don't know’; never register cancelled, expired, unavailable, or unsubmitted quizzes.",
			"Use the exact course concept and quizBlockId from the quiz result. The tool verifies both against the linked session note and syllabus.",
		],
		parameters: QUIZ_LINK_TOOL_PARAMETERS as any,
		async execute(_toolCallId, params) {
			if (!logFile) throw new Error("No session note is currently linked; no quiz link was added.");
			const result = await addQuizLink({ sessionFile: logFile, concept: params.concept, blockId: params.blockId });
			const message = result.alreadyPresent
				? `Already indexed: ${result.link}`
				: `Indexed ${params.concept}: ${result.link} (${result.retained} recent quiz links retained).`;
			return { content: [{ type: "text", text: message }], details: { ok: true, ...result, concept: params.concept } };
		},
	});

	pi.registerTool({
		name: "md_log_get_quizzes",
		label: "Read indexed quizzes",
		description:
			"Read only the quiz callouts explicitly linked in the selected concept row of that subject's etat.md. Does not read complete session notes; an absent index returns an empty list.",
		promptSnippet: "Before a course quiz, call md_log_get_quizzes for its exact concept to inspect the indexed prior questions only.",
		parameters: READ_QUIZZES_TOOL_PARAMETERS as any,
		async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
			if (!/^S\d+\/[^/]+$/.test(params.subjectPath)) throw new Error("subjectPath must be a subject folder such as S7/AlgorithmiqueParallele.");
			const subjectRoot = path.resolve(ctx.cwd, params.subjectPath);
			if (!subjectRoot.startsWith(`${path.resolve(ctx.cwd)}${path.sep}`)) throw new Error("subjectPath must stay inside the vault.");
			const entries = await readIndexedQuizzes(subjectRoot, params.concept);
			const text = entries.length
				? entries.map((entry) => `${entry.link}\n${entry.block}`).join("\n\n")
				: `No indexed quiz blocks for ${params.concept}.`;
			return { content: [{ type: "text", text }], details: { concept: params.concept, quizzes: entries } };
		},
	});

	pi.registerCommand("md-unlog", {
		description: "Stop mirroring the session to a markdown file",
		handler: async (_args, ctx) => {
			if (!logFile) {
				ctx.ui.notify("No file linked", "warning");
				return;
			}
			const name = path.basename(logFile);
			logFile = null;
			managedMetadata = false;
			pi.appendEntry("md-log", { file: null, managedMetadata: false });
			ctx.ui.setStatus("md-log", undefined);
			ctx.ui.notify(`Unlinked: ${name}`, "info");
		},
	});

	// --- Backfill ---

	function backfill(ctx: any): number {
		if (!logFile) return 0;
		const entries: any[] = ctx.sessionManager.getEntries();
		if (entries.length === 0) return 0;

		const byId = new Map<string, any>();
		for (const e of entries) if (e.id) byId.set(e.id, e);

		// Active leaf = last entry that has an id (skip the session header).
		let leaf: any = null;
		for (let i = entries.length - 1; i >= 0; i--) {
			if (entries[i].id) {
				leaf = entries[i];
				break;
			}
		}
		if (!leaf) return 0;

		// Walk parent chain to root.
		const chain: any[] = [];
		let cur: any = leaf;
		const seen = new Set<string>();
		while (cur && cur.id && !seen.has(cur.id)) {
			seen.add(cur.id);
			chain.push(cur);
			cur = cur.parentId ? byId.get(cur.parentId) : null;
		}
		chain.reverse();

		// Track tool-call args from assistant messages so we can pair with results.
		const toolCallArgs = new Map<string, { name: string; args: any }>();

		const blocks: string[] = [];
		let count = 0;
		for (const entry of chain) {
			if (entry.type !== "message") continue;
			const msg = entry.message;
			if (!msg || !("role" in msg)) continue;
			count++;

			if (msg.role === "user") {
				const text = typeof msg.content === "string"
					? msg.content
					: Array.isArray(msg.content)
						? msg.content.filter((c: any) => c.type === "text").map((c: any) => c.text).join("\n")
						: "";
				const trimmed = stripSkillBlocks(text.trim());
				if (trimmed) blocks.push(userBlock(trimmed));
				continue;
			}

			if (msg.role === "assistant") {
				// Index tool calls for later pairing.
				for (const c of msg.content || []) {
					if (c.type === "toolCall" && (QA_TOOLS.has(c.name) || c.name === REASONING_PROBE_TOOL)) {
						toolCallArgs.set(c.id, { name: c.name, args: c.arguments });
					}
				}
				const textParts = (msg.content || [])
					.filter((c: any) => c.type === "text")
					.map((c: any) => (c.text as string).trim())
					.filter((t: string) => t.length > 0);
				if (textParts.length > 0) blocks.push(assistantBlock(textParts.join("\n\n")));
				continue;
			}

			if (msg.role === "toolResult") {
				if (msg.toolName !== REASONING_PROBE_TOOL && !QA_TOOLS.has(msg.toolName)) continue;
				const tc = toolCallArgs.get(msg.toolCallId);
				if (msg.toolName === REASONING_PROBE_TOOL) {
					blocks.push(reasoningProbeCallout(msg.details, tc?.args || {}));
				} else if (msg.toolName === "quiz") {
					const args = tc?.args || {};
					blocks.push(formatQuizCallout({
						...msg.details,
						question: msg.details?.question || args.question || "",
						context: msg.details?.context || args.details?.trim() || undefined,
						concept: msg.details?.concept || args.concept?.trim() || undefined,
						quizBlockId: msg.details?.quizBlockId || quizBlockId(msg.toolCallId),
					}));
				} else {
					if (tc) {
						const a = tc.args || {};
						const options = Array.isArray(a.options) ? a.options : [];
						blocks.push(questionCallout("Question", a.question || "", a.details?.trim() || undefined, options));
					}
					blocks.push(answerCalloutAsk(msg.details));
				}
				continue;
			}
		}

		if (blocks.length > 0) {
			appendToFile(blocks.join("\n\n"));
		}
		return count;
	}
}
