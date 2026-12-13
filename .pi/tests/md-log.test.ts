import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { test } from "node:test";
import mdLog from "../extensions/md-log.ts";
import { formatQuizCallout } from "../lib/quiz-log.ts";
import { quizBlockId } from "../lib/quiz-identity.ts";
import { addQuizLink, QUIZ_LINK_LIMIT } from "../lib/quiz-index.ts";

const resultDetails = {
	status: "answered",
	question: "Pourquoi la file conserve-t-elle l’ordre ?",
	concept: "Files d’attente",
	context: "Contexte : $x < y$ et un [cours](https://example.test).",
	mode: "multi-select",
	options: [
		{ index: 1, label: "Option affichée en premier" },
		{ index: 2, label: "Option affichée en second" },
		{ index: 3, label: "Option affichée en troisième" },
	],
	answers: [{ index: 3, label: "Option affichée en troisième", value: "c" }],
	correctIndices: [1, 3],
	correct: false,
	note: "J’ai hésité sur l’ordre.",
	confidence: "hésitant",
	explanation: "Voir [la source](https://example.test).\nLa relation est $a \\le b$.",
};

test("serializes question, display order, answer, confidence, correction and explanation in one callout", () => {
	const block = formatQuizCallout(resultDetails);
	assert.equal((block.match(/^> \[!/gm) ?? []).length, 1);
	assert.ok(block.includes("Pourquoi la file conserve-t-elle l’ordre ?"));
	assert.ok(block.indexOf("1. Option affichée en premier") < block.indexOf("2. Option affichée en second"));
	assert.ok(block.indexOf("2. Option affichée en second") < block.indexOf("3. Option affichée en troisième"));
	assert.ok(block.includes("Réponse choisie : 3. Option affichée en troisième"));
	assert.ok(block.includes("Résultat : incorrect ✗"));
	assert.ok(block.includes("Bonne réponse : 1. Option affichée en premier, 3. Option affichée en troisième"));
	assert.ok(block.includes("Confiance : hésitant"));
	assert.ok(block.includes("J’ai hésité sur l’ordre."));
	assert.ok(block.includes("Voir [la source](https://example.test)."));
	assert.ok(block.includes("$a \\le b$"));
	assert.ok(block.includes("Concept du syllabus : Files d’attente"));
});

test("quiz block IDs are stable, unique per tool call, and valid Obsidian block references", () => {
	const first = quizBlockId("call-quiz-123");
	assert.match(first!, /^quiz-[a-f0-9]{64}$/);
	assert.equal(quizBlockId("call-quiz-123"), first);
	assert.notEqual(quizBlockId("call-quiz-456"), first);
	assert.equal(quizBlockId(undefined), undefined);
});

function makePi(entries: any[] = []) {
	const handlers = new Map<string, (...args: any[]) => any>();
	const commands = new Map<string, any>();
	const tools = new Map<string, any>();
	const pi: any = {
		on: (name: string, handler: (...args: any[]) => any) => handlers.set(name, handler),
		registerCommand: (name: string, command: any) => commands.set(name, command),
		registerTool: (tool: any) => tools.set(tool.name, tool),
		appendEntry: () => {},
	};
	mdLog(pi);
	return { handlers, commands, tools };
}

function context(file: string, entries: any[]) {
	return {
		cwd: path.dirname(file),
		isIdle: () => true,
		sessionManager: { getEntries: () => entries },
		ui: { theme: { fg: (_color: string, text: string) => text }, setStatus: () => {}, notify: () => {} },
	};
}

test("md_log_status reports an unlinked logger without returning note content", async () => {
	const { tools } = makePi();
	const result = await tools.get("md_log_status").execute(
		"status-unlinked", {}, undefined, undefined, { cwd: os.tmpdir() },
	);
	assert.deepEqual(result.details, { linked: false, path: null, active: false });
	assert.match(result.content[0].text, /not being logged/);
	assert.ok(!result.content[0].text.includes("#"));
});

test("md_log_status reports an active linked path relative to the vault without reading the note", async () => {
	const vault = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-status-"));
	const sessions = path.join(vault, "S7", "Algorithmique", "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	const privateNoteContent = "NOTE-CONTENT-MUST-NOT-BE-RETURNED";
	await fs.writeFile(file, privateNoteContent, "utf8");
	const { commands, tools } = makePi();
	try {
		await commands.get("md-log").handler(file, context(file, []));
		const result = await tools.get("md_log_status").execute(
			"status-linked", {}, undefined, undefined, { cwd: vault },
		);
		assert.deepEqual(result.details, { linked: true, path: "S7/Algorithmique/sessions/session.md", active: true });
		assert.match(result.content[0].text, /md-log is active/);
		assert.ok(!JSON.stringify(result).includes(privateNoteContent));
		assert.equal(await fs.readFile(file, "utf8"), privateNoteContent, "status checks must not modify the note");
	} finally { await fs.rm(vault, { recursive: true, force: true }); }
});

test("md-log backfill writes one complete quiz block from the persisted result and actual display order", async () => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-backfill-"));
	const file = path.join(directory, "session.md");
	const existing = "---\ncustom: keep\nconcepts: [Existing]\n---\npreexisting content";
	await fs.writeFile(file, existing, "utf8");
	const entries = [
		{
			id: "assistant-1",
			type: "message",
			message: { role: "assistant", content: [{ type: "toolCall", id: "call-quiz", name: "quiz", arguments: {
				question: "Pourquoi la file conserve-t-elle l’ordre ?",
				details: "Contexte d'origine",
				options: [{ label: "Auteur A" }, { label: "Auteur B" }, { label: "Auteur C" }],
			} }] },
		},
		{
			id: "result-1",
			parentId: "assistant-1",
			type: "message",
			message: { role: "toolResult", toolName: "quiz", toolCallId: "call-quiz", details: resultDetails },
		},
	];
	const { commands, tools } = makePi(entries);
	try {
		await commands.get("md-log").handler(file, context(file, entries));
		const written = await fs.readFile(file, "utf8");
		assert.equal((written.match(/^> \[!/gm) ?? []).length, 1);
		assert.ok(written.startsWith(existing), "existing content and frontmatter must remain byte-for-byte intact");
		assert.ok(written.includes("1. Option affichée en premier"));
		assert.ok(!written.includes("Auteur A"), "backfill must not use the model's pre-shuffle option order");
		assert.ok(written.includes("Bonne réponse : 1. Option affichée en premier, 3. Option affichée en troisième"));
		assert.ok(written.includes(`> ^${quizBlockId("call-quiz")}`), "backfill derives the same stable block ID from the persisted tool call");
		assert.ok(written.includes("Concept du syllabus : Files d’attente"));
		await assert.rejects(
			tools.get("md_log_set_concepts").execute("call-concepts", { concepts: ["Changed"] }),
			/only be changed on a new note initialized by md-log/,
		);
		assert.ok((await fs.readFile(file, "utf8")).startsWith(existing), "concept updates must not touch preexisting frontmatter");
	} finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test("md-log initializes empty notes with valid properties and updates concepts after the Plan", async () => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-metadata-"));
	const sessions = path.join(directory, "Algorithmique", "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	await fs.writeFile(file, "", "utf8");
	const { commands, tools } = makePi();
	const ctx = context(file, []);
	try {
		await commands.get("md-log").handler(file, ctx);
		let written = await fs.readFile(file, "utf8");
		assert.match(written, /^---\nmatiere: "Algorithmique"\ndate: \d{4}-\d{2}-\d{2}\nconcepts: \[\]\n---\n$/);

		await fs.appendFile(file, "# Probe\n", "utf8");
		const result = await tools.get("md_log_set_concepts").execute(
			"call-concepts",
			{ concepts: ["Files d’attente", "Graphes"] },
			undefined,
			undefined,
			ctx,
		);
		assert.deepEqual(result.details, { ok: true, concepts: ["Files d’attente", "Graphes"] });
		written = await fs.readFile(file, "utf8");
		assert.match(written, /^---\nmatiere: "Algorithmique"\ndate: \d{4}-\d{2}-\d{2}\nconcepts: \["Files d’attente","Graphes"\]\n---\n# Probe\n$/);
	} finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test("live tool_result appends one complete quiz block without a question-only update", async () => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-live-"));
	const file = path.join(directory, "session.md");
	await fs.writeFile(file, "", "utf8");
	const { handlers, commands } = makePi();
	const ctx = context(file, []);
	try {
		await commands.get("md-log").handler(file, ctx);
		await handlers.get("tool_result")({ toolName: "quiz", toolCallId: "call-quiz", details: resultDetails }, ctx);
		const written = await fs.readFile(file, "utf8");
		assert.equal((written.match(/^> \[!/gm) ?? []).length, 1);
		assert.ok(written.includes("Question :" ) === false);
		assert.ok(written.includes("Confiance : hésitant"));
		assert.ok(written.includes("Explication :"));
		assert.ok(written.includes(`> ^${quizBlockId("call-quiz")}`), "live logging derives the same block ID as backfill");
	} finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test("live reasoning_probe pairs its exercise arguments with the text response in a distinct callout", async () => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-reasoning-live-"));
	const file = path.join(directory, "session.md");
	await fs.writeFile(file, "", "utf8");
	const { handlers, commands } = makePi();
	const ctx = context(file, []);
	try {
		await commands.get("md-log").handler(file, ctx);
		await handlers.get("tool_call")({
			toolName: "reasoning_probe",
			toolCallId: "probe-live",
			input: { question: "Comment justifier cette étape ?", details: "Contexte des arguments.", concept: "Récurrence" },
		}, ctx);
		await handlers.get("tool_result")({
			toolName: "reasoning_probe",
			toolCallId: "probe-live",
			details: { status: "answered", details: "À partir de $n = 2^k$.", answer: "Par récurrence sur k." },
		}, ctx);
		const written = await fs.readFile(file, "utf8");
		assert.equal((written.match(/^> \[!/gm) ?? []).length, 1);
		assert.ok(written.includes("> [!tip] Probe de raisonnement — réponse enregistrée"));
		assert.ok(written.includes("Exercice :") && written.includes("Comment justifier cette étape ?"));
		assert.ok(written.includes("Concept : Récurrence"));
		assert.ok(written.includes("À partir de $n = 2^k$."));
		assert.ok(written.includes("Réponse : Par récurrence sur k."));
		assert.ok(!written.includes("Quiz —"), "reasoning_probe must not use quiz callout formatting");
	} finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test("reasoning_probe backfill pairs each result with its own arguments and omits answers for cancelled or unavailable runs", async () => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-reasoning-backfill-"));
	const file = path.join(directory, "session.md");
	await fs.writeFile(file, "existing note", "utf8");
	const entries = [
		{
			id: "assistant-probes",
			type: "message",
			message: { role: "assistant", content: [
				{ type: "toolCall", id: "probe-one", name: "reasoning_probe", arguments: { question: "Exercice un ?", details: "Contexte un.", concept: "Concept un" } },
				{ type: "toolCall", id: "probe-two", name: "reasoning_probe", arguments: { question: "Exercice deux ?", details: "Contexte deux.", concept: "Concept deux" } },
				{ type: "toolCall", id: "probe-three", name: "reasoning_probe", arguments: { question: "Exercice trois ?", concept: "Concept trois" } },
			] },
		},
		{ id: "result-one", parentId: "assistant-probes", type: "message", message: { role: "toolResult", toolName: "reasoning_probe", toolCallId: "probe-one", details: { status: "answered", answer: "Réponse un." } } },
		{ id: "result-two", parentId: "result-one", type: "message", message: { role: "toolResult", toolName: "reasoning_probe", toolCallId: "probe-two", details: { status: "cancelled", answer: "NE-DOIT-PAS-APPARAITRE" } } },
		{ id: "result-three", parentId: "result-two", type: "message", message: { role: "toolResult", toolName: "reasoning_probe", toolCallId: "probe-three", details: { status: "unavailable", message: "Outil déconnecté", answer: "NE-DOIT-PAS-APPARAITRE-NON-PLUS" } } },
	];
	const { commands } = makePi(entries);
	try {
		await commands.get("md-log").handler(file, context(file, entries));
		const written = await fs.readFile(file, "utf8");
		assert.equal((written.match(/^> \[!/gm) ?? []).length, 3);
		assert.ok(written.includes("Exercice un ?") && written.includes("Concept : Concept un") && written.includes("Réponse : Réponse un."));
		assert.ok(written.includes("Exercice deux ?") && written.includes("Contexte deux.") && written.includes("Concept : Concept deux"));
		assert.ok(written.includes("Probe de raisonnement — annulé"));
		assert.ok(written.includes("Exercice trois ?") && written.includes("Concept : Concept trois"));
		assert.ok(written.includes("Probe de raisonnement — indisponible") && written.includes("Détail : Outil déconnecté"));
		assert.ok(!written.includes("NE-DOIT-PAS-APPARAITRE"), "non-answered probe results must never log an answer");
		assert.ok(written.indexOf("Exercice un ?") < written.indexOf("Exercice deux ?"));
		assert.ok(written.indexOf("Exercice deux ?") < written.indexOf("Exercice trois ?"));
	} finally { await fs.rm(directory, { recursive: true, force: true }); }
});

test("agent tool adds an idempotent concept link, migrates the table column, and reads only that indexed callout", async () => {
	const vault = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-quiz-index-"));
	const subject = path.join(vault, "S7", "Algorithmique");
	const sessions = path.join(subject, "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	const concept = "Files d’attente";
	const id = quizBlockId("indexed-call")!;
	await fs.writeFile(file, [
		"---", 'matiere: "Algorithmique"', 'date: "2026-10-12"', `concepts: ${JSON.stringify([concept])}`, "---", "",
		"UNINDEXED-SESSION-CONTEXT-MUST-NOT-BE-RETURNED", "",
		formatQuizCallout({ ...resultDetails, concept, quizBlockId: id }),
	].join("\n"), "utf8");
	await fs.writeFile(path.join(subject, "syllabus.md"), `| Concept | Source |\n|---|---|\n| ${concept} | [[sources/cours]] |\n`, "utf8");
	const originalState = `| Concept | Statut | Dernière révision | Erreurs de compréhension |\n|---|---|---|---|\n| ${concept} | fragile | 2026-10-12 | Erreur à conserver. |\n`;
	await fs.writeFile(path.join(subject, "etat.md"), originalState, "utf8");
	const { commands, tools } = makePi();
	const ctx = context(file, []);
	try {
		await commands.get("md-log").handler(file, ctx);
		const tool = tools.get("md_log_add_quiz_link");
		const first = await tool.execute("link-1", { concept, blockId: id });
		const second = await tool.execute("link-2", { concept, blockId: id });
		assert.equal(first.details.alreadyPresent, false);
		assert.equal(second.details.alreadyPresent, true);
		const state = await fs.readFile(path.join(subject, "etat.md"), "utf8");
		assert.equal((state.match(/\[\[sessions\/session\.md#\^quiz-/g) ?? []).length, 1);
		assert.ok(state.includes("fragile | 2026-10-12 | Erreur à conserver."));
		assert.ok(state.includes("| Quiz antérieurs |"));

		const read = await tools.get("md_log_get_quizzes").execute(
			"read-1", { subjectPath: "S7/Algorithmique", concept }, undefined, undefined, { cwd: vault },
		);
		assert.equal(read.details.quizzes.length, 1);
		assert.ok(read.content[0].text.includes("Pourquoi la file conserve-t-elle l’ordre ?"));
		assert.ok(!read.content[0].text.includes("UNINDEXED-SESSION-CONTEXT-MUST-NOT-BE-RETURNED"));
	} finally { await fs.rm(vault, { recursive: true, force: true }); }
});

test("pre-plan review can safely append an exact syllabus concept before indexing", async () => {
	const vault = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-pre-plan-concept-"));
	const subject = path.join(vault, "S7", "Algorithmique");
	const sessions = path.join(subject, "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	const concept = "Files d’attente";
	const otherConcept = "Graphes";
	const id = quizBlockId("pre-plan-review")!;
	await fs.writeFile(file, [
		"---", 'matiere: "Algorithmique"', 'date: "2026-10-12"', "concepts: []", "---", "",
		formatQuizCallout({ ...resultDetails, concept, quizBlockId: id }),
	].join("\n"), "utf8");
	await fs.writeFile(path.join(subject, "syllabus.md"), [
		"| Concept | Source |", "|---|---|", `| ${concept} | [[sources/cours]] |`, `| ${otherConcept} | [[sources/cours]] |`,
	].join("\n"), "utf8");
	await fs.writeFile(path.join(subject, "etat.md"), [
		"| Concept | Statut | Dernière révision | Erreurs de compréhension |",
		"|---|---|---|---|", `| ${concept} | fragile | — | — |`,
	].join("\n"), "utf8");
	const { commands, tools } = makePi();
	try {
		await commands.get("md-log").handler(file, context(file, []));
		const addConcept = tools.get("md_log_add_session_concept");
		await addConcept.execute("concept-1", { concept });
		await addConcept.execute("concept-2", { concept });
		await assert.rejects(addConcept.execute("concept-unknown", { concept: "Not in syllabus" }), /syllabus/i);

		const note = await fs.readFile(file, "utf8");
		assert.ok(note.includes(`concepts: ["${concept}"]`));
		assert.ok(note.includes(formatQuizCallout({ ...resultDetails, concept, quizBlockId: id })));
		const indexed = await tools.get("md_log_add_quiz_link").execute("link-pre-plan", { concept, blockId: id });
		assert.equal(indexed.details.ok, true);
		const state = await fs.readFile(path.join(subject, "etat.md"), "utf8");
		assert.ok(state.includes(`[[sessions/session.md#^${id}`));

		// The later approved plan appends its concept without dropping the review concept.
		await tools.get("md_log_add_session_concept").execute("concept-plan", { concept: otherConcept });
		const updated = await fs.readFile(file, "utf8");
		assert.ok(updated.includes(`concepts: ["${concept}","${otherConcept}"]`));

		const existingFile = path.join(sessions, "existing.md");
		const existingBody = "---\r\nmatiere: UserSubject\r\ncustom: keep-me\r\n---\r\nExisting session body.\r\n";
		await fs.writeFile(existingFile, existingBody, "utf8");
		await commands.get("md-log").handler(existingFile, context(existingFile, []));
		await tools.get("md_log_add_session_concept").execute("concept-existing", { concept });
		const existingUpdated = await fs.readFile(existingFile, "utf8");
		assert.ok(existingUpdated.startsWith('---\r\nmatiere: UserSubject\r\ncustom: keep-me\r\nconcepts: ["Files d’attente"]\r\n---\r\n'));
		assert.ok(existingUpdated.endsWith("Existing session body.\r\n"), "session body and line endings must remain intact");
	} finally { await fs.rm(vault, { recursive: true, force: true }); }
});

test("refuses concept mismatches and never indexes cancelled, expired, or unavailable quiz results", async () => {
	const vault = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-quiz-unanswered-"));
	const subject = path.join(vault, "S7", "Algorithmique");
	const sessions = path.join(subject, "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	const concept = "Files d’attente";
	const id = quizBlockId("cancelled-call")!;
	await fs.writeFile(file, [
		"---", `concepts: ${JSON.stringify([concept])}`, "---", "",
		formatQuizCallout({ ...resultDetails, concept, quizBlockId: id, status: "cancelled", answers: [] }),
	].join("\n"), "utf8");
	await fs.writeFile(path.join(subject, "syllabus.md"), `| Concept | Source |\n|---|---|\n| ${concept} | source |\n`, "utf8");
	const originalState = `| Concept | Statut | Dernière révision | Erreurs de compréhension |\n|---|---|---|---|\n| ${concept} | fragile | — | — |\n`;
	await fs.writeFile(path.join(subject, "etat.md"), originalState, "utf8");
	const { commands, tools } = makePi();
	try {
		await commands.get("md-log").handler(file, context(file, []));
		const tool = tools.get("md_log_add_quiz_link");
		await assert.rejects(tool.execute("link-cancelled", { concept, blockId: id }), /no submitted quiz result/);
		await assert.rejects(tool.execute("link-mismatch", { concept: "Another concept", blockId: id }), /concepts frontmatter/);
		assert.equal(await fs.readFile(path.join(subject, "etat.md"), "utf8"), originalState);
	} finally { await fs.rm(vault, { recursive: true, force: true }); }
});

test("keeps only the five most recent quiz links for a concept", async () => {
	const vault = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-quiz-retention-"));
	const subject = path.join(vault, "S7", "Algorithmique");
	const sessions = path.join(subject, "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	const concept = "Files d’attente";
	const ids = Array.from({ length: QUIZ_LINK_LIMIT + 1 }, (_, index) => quizBlockId(`retention-${index}`)!);
	const blocks = ids.map((quizBlockId, index) => formatQuizCallout({
		...resultDetails,
		concept,
		question: `Question ${index}`,
		quizBlockId,
	}));
	await fs.writeFile(file, `---\nconcepts: ${JSON.stringify([concept])}\n---\n\n${blocks.join("\n\n")}\n`, "utf8");
	await fs.writeFile(path.join(subject, "syllabus.md"), `| Concept | Source |\n|---|---|\n| ${concept} | source |\n`, "utf8");
	await fs.writeFile(path.join(subject, "etat.md"), `| Concept | Statut | Dernière révision | Erreurs de compréhension |\n|---|---|---|---|\n| ${concept} | fragile | — | — |\n`, "utf8");
	try {
		for (const blockId of ids) await addQuizLink({ sessionFile: file, blockId, concept });
		const state = await fs.readFile(path.join(subject, "etat.md"), "utf8");
		const links = [...state.matchAll(/\[\[sessions\/session\.md#\^(quiz-[a-f0-9]{64})\\\|Quiz\]\]/g)].map((match) => match[1]);
		assert.equal(links.length, QUIZ_LINK_LIMIT);
		assert.deepEqual(links, ids.slice(-QUIZ_LINK_LIMIT));
	} finally { await fs.rm(vault, { recursive: true, force: true }); }
});

test("updating the quiz cell preserves escaped pipes in neighboring cells and escaped wikilink aliases", async () => {
	const vault = await fs.mkdtemp(path.join(os.tmpdir(), "md-log-quiz-escaped-pipes-"));
	const subject = path.join(vault, "S7", "Algorithmique");
	const sessions = path.join(subject, "sessions");
	await fs.mkdir(sessions, { recursive: true });
	const file = path.join(sessions, "session.md");
	const concept = "Files d’attente";
	const id = quizBlockId("escaped-pipes-call")!;
	await fs.writeFile(file, [
		"---", `concepts: ${JSON.stringify([concept])}`, "---", "",
		formatQuizCallout({ ...resultDetails, concept, quizBlockId: id }),
	].join("\n"), "utf8");
	await fs.writeFile(path.join(subject, "syllabus.md"), `| Concept | Source |\n|---|---|\n| ${concept} | source |\n`, "utf8");
	const statePath = path.join(subject, "etat.md");
	const originalRow = `| ${concept} | fragile | 2026-10-12 | Erreur : FIFO \\| LIFO reste distinct. | [[sessions/ancienne.md#^quiz-old\\|Ancien \\| quiz]] |`;
	await fs.writeFile(statePath, [
		"| Concept | Statut | Dernière révision | Erreurs de compréhension | Quiz antérieurs |",
		"|---|---|---|---|---|",
		originalRow,
		"",
	].join("\n"), "utf8");
	try {
		await addQuizLink({ sessionFile: file, blockId: id, concept });
		const updated = await fs.readFile(statePath, "utf8");
		const expectedRow = `| ${concept} | fragile | 2026-10-12 | Erreur : FIFO \\| LIFO reste distinct. | [[sessions/ancienne.md#^quiz-old\\|Ancien \\| quiz]] [[sessions/session.md#^${id}\\|Quiz]] |`;
		assert.ok(updated.includes(expectedRow), `expected untouched neighboring cells and escaped aliases in:\n${updated}`);
		assert.ok(updated.includes("Erreur : FIFO \\| LIFO reste distinct."));
		assert.ok(updated.includes(`[[sessions/session.md#^${id}\\|Quiz]]`), "a wikilink alias separator in a table must be escaped");
	} finally { await fs.rm(vault, { recursive: true, force: true }); }
});

test("cancelled, expired and unavailable callouts never reveal the answer key or correction", () => {
	const correction = "EXPLANATION-THAT-MUST-NOT-LEAK";
	for (const [status, message, title] of [
		["cancelled", "User cancelled", "Quiz — annulé"],
		["expired", "Timed out", "Quiz — expiré"],
		["unavailable", "Obsidian disconnected", "Quiz — indisponible"],
	] as const) {
		const callout = formatQuizCallout({
			...resultDetails,
			status,
			message,
			explanation: correction,
			correct: undefined,
			answers: [],
		});
		assert.ok(callout.includes(title));
		assert.ok(callout.includes("Pourquoi la file conserve-t-elle l’ordre ?"));
		assert.ok(callout.includes("Choix affichés :"));
		assert.ok(!callout.includes("Bonne réponse :"), `${status} must not serialize a correct-answer line`);
		assert.ok(!callout.includes("Explication :"));
		assert.ok(!callout.includes(correction));
		if (status !== "unavailable") assert.ok(callout.includes("aucune réponse notée"));
	}
});

test("an answered I-don't-know response still records the correction without grading it as wrong", () => {
	const dontKnow = formatQuizCallout({
		...resultDetails,
		dontKnow: true,
		correct: undefined,
		answers: [],
	});
	assert.ok(dontKnow.includes("Quiz — Je ne sais pas"));
	assert.ok(dontKnow.includes("Réponse : Je ne sais pas (aucune tentative)"));
	assert.ok(dontKnow.includes("Bonne réponse : 1. Option affichée en premier, 3. Option affichée en troisième"));
	assert.ok(dontKnow.includes("Explication :"));
	assert.ok(!dontKnow.includes("Résultat : incorrect"));
});
