import * as fs from "node:fs";
import * as path from "node:path";
import { createInterface } from "node:readline";

export const QUIZ_LINK_LIMIT = 5;
const QUIZ_ID_PATTERN = /^quiz-[a-f0-9]{64}$/;

export interface QuizIndexEntry {
	link: string;
	block: string;
}

interface CellRange {
	start: number;
	end: number;
}

function cellRanges(line: string): CellRange[] {
	const start = line.search(/\S|$/);
	const end = line.trimEnd().length;
	const separators: number[] = [];
	for (let i = start; i < end; i++) {
		if (line[i] !== "|") continue;
		let backslashes = 0;
		for (let j = i - 1; j >= start && line[j] === "\\"; j--) backslashes++;
		if (backslashes % 2 === 0) separators.push(i);
	}
	const hasOuterStart = separators[0] === start;
	const hasOuterEnd = separators.at(-1) === end - 1;
	const innerSeparators = separators.slice(hasOuterStart ? 1 : 0, hasOuterEnd ? -1 : undefined);
	const ranges: CellRange[] = [];
	let cellStart = hasOuterStart ? start + 1 : start;
	for (const separator of innerSeparators) {
		ranges.push({ start: cellStart, end: separator });
		cellStart = separator + 1;
	}
	const cellEnd = hasOuterEnd ? end - 1 : end;
	if (cellStart <= cellEnd) ranges.push({ start: cellStart, end: cellEnd });
	return ranges;
}

function cells(line: string): string[] {
	return cellRanges(line).map(({ start, end }) => line.slice(start, end).trim().replace(/\\\|/g, "|"));
}

function escapeTableWikilinkPipes(value: string): string {
	return value.replace(/\[\[([^\]]+)\]\]/g, (_whole, body: string) => {
		let escaped = "";
		for (const char of body) {
			if (char === "|") {
				let backslashes = 0;
				for (let i = escaped.length - 1; i >= 0 && escaped[i] === "\\"; i--) backslashes++;
				if (backslashes % 2 === 0) escaped += "\\";
			}
			escaped += char;
		}
		return `[[${escaped}]]`;
	});
}

function wikiLinks(cell: string): Array<{ link: string; target: string }> {
	return [...cell.matchAll(/\[\[([^\]]+)\]\]/g)].map((match) => {
		const body = match[1];
		const aliasSeparator = body.indexOf("|");
		const target = (aliasSeparator < 0 ? body : body.slice(0, aliasSeparator)).trim().replace(/\\\|/g, "|");
		return { link: match[0], target };
	});
}

function appendCell(line: string, value: string): string {
	const trimmed = line.trimEnd();
	const cellValue = escapeTableWikilinkPipes(value);
	return trimmed.endsWith("|")
		? `${trimmed.slice(0, -1).trimEnd()} | ${cellValue} |`
		: `${trimmed} | ${cellValue}`;
}

function replaceCell(line: string, index: number, value: string): string {
	const range = cellRanges(line)[index];
	if (!range) return appendCell(line, value);
	const original = line.slice(range.start, range.end);
	const leading = /^\s*/.exec(original)?.[0] ?? "";
	const trailing = /\s*$/.exec(original)?.[0] ?? "";
	const replacement = `${leading}${escapeTableWikilinkPipes(value)}${trailing}`;
	return `${line.slice(0, range.start)}${replacement}${line.slice(range.end)}`;
}

function syllabusConcepts(syllabus: string): Set<string> {
	const concepts = new Set<string>();
	for (const line of syllabus.split(/\r?\n/)) {
		if (!line.trimStart().startsWith("|")) continue;
		const name = cells(line)[0];
		if (name && name !== "Concept" && !/^[-:]+$/.test(name)) concepts.add(name);
	}
	return concepts;
}

function parseFrontmatterConcepts(lines: string[]): string[] | undefined {
	const index = lines.findIndex((line) => /^concepts\s*:/.test(line));
	if (index < 0) return undefined;
	const value = lines[index].slice(lines[index].indexOf(":") + 1).trim();
	if (value.startsWith("[")) {
		try {
			const parsed = JSON.parse(value);
			return Array.isArray(parsed) && parsed.every((item) => typeof item === "string") ? parsed : undefined;
		} catch {
			return undefined;
		}
	}
	if (value) return undefined;
	const concepts: string[] = [];
	for (const line of lines.slice(index + 1)) {
		const item = /^\s+-\s+(?:"([^"]+)"|'([^']+)'|(.+?))\s*$/.exec(line);
		if (!item) break;
		concepts.push(item[1] ?? item[2] ?? item[3]);
	}
	return concepts;
}

function addConceptToFrontmatter(markdown: string, concept: string): { markdown: string; concepts: string[]; alreadyPresent: boolean } {
	const match = /^(---\r?\n)([\s\S]*?)(\r?\n---(?:\r?\n|$))/.exec(markdown);
	if (!match) {
		const frontmatter = `---\nconcepts: ${JSON.stringify([concept])}\n---\n\n`;
		return { markdown: `${frontmatter}${markdown}`, concepts: [concept], alreadyPresent: false };
	}
	const newline = match[1].includes("\r\n") ? "\r\n" : "\n";
	const lines = match[2].split(/\r?\n/);
	const conceptLine = lines.findIndex((line) => /^concepts\s*:/.test(line));
	const concepts = conceptLine < 0 ? [] : parseFrontmatterConcepts(lines);
	if (!concepts) throw new Error("The concepts frontmatter must be a valid YAML list or JSON string array; no concept was added.");
	if (concepts.includes(concept)) return { markdown, concepts, alreadyPresent: true };

	const updatedConcepts = [...concepts, concept];
	if (conceptLine < 0) {
		lines.push(`concepts: ${JSON.stringify(updatedConcepts)}`);
	} else {
		const property = lines[conceptLine];
		const valueStart = property.indexOf(":") + 1;
		const rawValue = property.slice(valueStart).trim();
		if (rawValue.startsWith("[")) {
			const indent = /^\s*/.exec(property)?.[0] ?? "";
			lines[conceptLine] = `${indent}concepts: ${JSON.stringify(updatedConcepts)}`;
		} else {
			let insertAt = conceptLine + 1;
			while (insertAt < lines.length && /^\s+-\s+/.test(lines[insertAt])) insertAt++;
			lines.splice(insertAt, 0, `  - ${JSON.stringify(concept)}`);
		}
	}
	const replacement = `${match[1]}${lines.join(newline)}${match[3]}`;
	return {
		markdown: markdown.replace(match[0], replacement),
		concepts: updatedConcepts,
		alreadyPresent: false,
	};
}

async function frontmatterConceptsFile(filepath: string): Promise<string[] | undefined> {
	const input = fs.createReadStream(filepath);
	const reader = createInterface({ input, crlfDelay: Infinity });
	let inFrontmatter = false;
	const lines: string[] = [];
	for await (const line of reader) {
		if (!inFrontmatter) {
			if (line !== "---") {
				reader.close();
				input.destroy();
				return undefined;
			}
			inFrontmatter = true;
			continue;
		}
		if (line === "---") {
			reader.close();
			input.destroy();
			return parseFrontmatterConcepts(lines);
		}
		lines.push(line);
	}
	return undefined;
}

/** Add one exact syllabus concept without removing existing frontmatter values or editing the session body. */
export function addSessionConcept(args: {
	sessionFile: string;
	concept: string;
}): { concepts: string[]; alreadyPresent: boolean } {
	const { sessionFile, concept } = args;
	if (!concept.trim()) throw new Error("A syllabus concept name is required.");
	const subjectRoot = subjectRootFromSession(sessionFile);
	const syllabusPath = path.join(subjectRoot, "syllabus.md");
	if (!fs.existsSync(syllabusPath)) throw new Error("This subject has no syllabus.md; no session concept was added.");
	if (!syllabusConcepts(fs.readFileSync(syllabusPath, "utf8")).has(concept)) {
		throw new Error(`“${concept}” is not an exact concept name in syllabus.md; no session concept was added.`);
	}
	const original = fs.readFileSync(sessionFile, "utf8");
	const updated = addConceptToFrontmatter(original, concept);
	if (!updated.alreadyPresent) {
		const tempPath = `${sessionFile}.${process.pid}.${Date.now()}.tmp`;
		const mode = fs.statSync(sessionFile).mode & 0o777;
		try {
			fs.writeFileSync(tempPath, updated.markdown, { encoding: "utf8", mode });
			fs.chmodSync(tempPath, mode);
			fs.renameSync(tempPath, sessionFile);
		} catch (error) {
			try { fs.unlinkSync(tempPath); } catch { /* best-effort cleanup */ }
			throw error;
		}
	}
	return { concepts: updated.concepts, alreadyPresent: updated.alreadyPresent };
}

function stateTable(markdown: string): { lines: string[]; start: number; end: number; header: string[]; headerIndex: number; separatorIndex: number } {
	const lines = markdown.split(/\r?\n/);
	for (let i = 0; i < lines.length - 1; i++) {
		if (!lines[i].trimStart().startsWith("|")) continue;
		const header = cells(lines[i]);
		if (header[0] !== "Concept" || !lines[i + 1].trimStart().startsWith("|")) continue;
		const separator = cells(lines[i + 1]);
		if (!separator.every((cell) => /^:?-+:?$/.test(cell))) continue;
		let end = i + 2;
		while (end < lines.length && lines[end].trimStart().startsWith("|")) end++;
		return { lines, start: i, end, header, headerIndex: i, separatorIndex: i + 1 };
	}
	throw new Error("No learning-state table with a Concept column exists in etat.md.");
}

function findConceptRow(table: ReturnType<typeof stateTable>, concept: string): number {
	for (let i = table.start + 2; i < table.end; i++) {
		if (cells(table.lines[i])[0] === concept) return i;
	}
	throw new Error(`Concept “${concept}” has no exact row in etat.md; no row was created.`);
}

export function extractQuizCallout(markdown: string, blockId: string): string | undefined {
	if (!QUIZ_ID_PATTERN.test(blockId)) return undefined;
	const consume = quizCalloutScanner(blockId);
	for (const line of markdown.split(/\r?\n/)) {
		const block = consume(line);
		if (block) return block;
	}
	return undefined;
}

function quizCalloutScanner(blockId: string): (line: string) => string | undefined {
	let candidate: string[] | undefined;
	return (line) => {
		if (/^> \[!\w+\] /.test(line)) {
			candidate = /^> \[!\w+\] Quiz —/.test(line) ? [line] : undefined;
			return undefined;
		}
		if (line.trim() === `> ^${blockId}`) {
			const block = candidate ? [...candidate, line].join("\n") : undefined;
			candidate = undefined;
			return block;
		}
		if (candidate && line.startsWith(">")) {
			candidate.push(line);
			return undefined;
		}
		candidate = undefined;
		return undefined;
	};
}

async function extractQuizCalloutFromFile(filepath: string, blockId: string): Promise<string | undefined> {
	if (!QUIZ_ID_PATTERN.test(blockId)) return undefined;
	const input = fs.createReadStream(filepath);
	const reader = createInterface({ input, crlfDelay: Infinity });
	const consume = quizCalloutScanner(blockId);
	for await (const line of reader) {
		const block = consume(line);
		if (block) {
			reader.close();
			input.destroy();
			return block;
		}
	}
	return undefined;
}

function isLinkableQuiz(block: string, concept: string): boolean {
	const title = /^> \[!\w+\] (.+)$/m.exec(block)?.[1] ?? "";
	if (!title.startsWith("Quiz —") || /annulé|expiré|indisponible/i.test(title)) return false;
	if (!block.includes(`> Concept du syllabus : ${concept}`)) return false;
	return block.includes("> Réponse choisie :") || block.includes("> Réponse : Je ne sais pas");
}

function subjectRootFromSession(sessionFile: string): string {
	const directory = path.dirname(sessionFile);
	if (path.basename(directory).toLowerCase() !== "sessions") {
		throw new Error("The linked note is not inside a sessions/ folder; no course index can be inferred.");
	}
	return path.dirname(directory);
}

/** Validate a session quiz and idempotently add its link to the matching etat.md row. */
export async function addQuizLink(args: {
	sessionFile: string;
	blockId: string;
	concept: string;
}): Promise<{ link: string; alreadyPresent: boolean; retained: number }> {
	const { sessionFile, blockId, concept } = args;
	if (!QUIZ_ID_PATTERN.test(blockId)) throw new Error("Invalid quiz block ID.");
	if (!concept.trim()) throw new Error("A syllabus concept name is required.");
	const subjectRoot = subjectRootFromSession(sessionFile);
	const syllabusPath = path.join(subjectRoot, "syllabus.md");
	const statePath = path.join(subjectRoot, "etat.md");
	if (!fs.existsSync(syllabusPath) || !fs.existsSync(statePath)) {
		throw new Error("This subject has no syllabus.md or etat.md; no quiz link was added.");
	}
	const sessionConcepts = await frontmatterConceptsFile(sessionFile);
	if (!sessionConcepts?.includes(concept)) {
		throw new Error(`“${concept}” is not listed in this session note’s concepts frontmatter; no link was added.`);
	}
	if (!syllabusConcepts(fs.readFileSync(syllabusPath, "utf8")).has(concept)) {
		throw new Error(`“${concept}” is not an exact concept name in syllabus.md; no link was added.`);
	}
	const block = await extractQuizCalloutFromFile(sessionFile, blockId);
	if (!block || !isLinkableQuiz(block, concept)) {
		throw new Error("The referenced block is missing, belongs to another concept, or has no submitted quiz result; no link was added.");
	}

	const table = stateTable(fs.readFileSync(statePath, "utf8"));
	const targetRow = findConceptRow(table, concept);
	const quizColumn = table.header.indexOf("Quiz antérieurs");
	const relativeSession = path.relative(subjectRoot, sessionFile).split(path.sep).join("/");
	const link = `[[${relativeSession}#^${blockId}|Quiz]]`;
	const updated = [...table.lines];
	let column = quizColumn;
	if (column < 0) {
		column = table.header.length;
		updated[table.headerIndex] = appendCell(updated[table.headerIndex], "Quiz antérieurs");
		updated[table.separatorIndex] = appendCell(updated[table.separatorIndex], "---");
		for (let i = table.start + 2; i < table.end; i++) updated[i] = appendCell(updated[i], i === targetRow ? link : "");
		fs.writeFileSync(statePath, updated.join("\n"), "utf8");
		return { link, alreadyPresent: false, retained: 1 };
	}

	const currentCell = cells(updated[targetRow])[column] ?? "";
	const existingLinks = wikiLinks(currentCell);
	if (currentCell.replace(/\[\[[^\]]+\]\]/g, "").trim()) {
		throw new Error("Quiz antérieurs contains non-link text; refusing to overwrite it.");
	}
	const linkTarget = wikiLinks(link)[0].target;
	if (existingLinks.some((existing) => existing.target === linkTarget)) {
		return { link: existingLinks.find((existing) => existing.target === linkTarget)!.link, alreadyPresent: true, retained: existingLinks.length };
	}
	const retainedLinks = [...existingLinks.map((existing) => existing.link), link].slice(-QUIZ_LINK_LIMIT);
	updated[targetRow] = replaceCell(updated[targetRow], column, retainedLinks.join(" "));
	fs.writeFileSync(statePath, updated.join("\n"), "utf8");
	return { link, alreadyPresent: false, retained: retainedLinks.length };
}

/** Read only callouts named in a concept's etat.md quiz index. */
export async function readIndexedQuizzes(subjectRoot: string, concept: string): Promise<QuizIndexEntry[]> {
	const statePath = path.join(subjectRoot, "etat.md");
	if (!fs.existsSync(statePath)) throw new Error("etat.md does not exist for this subject.");
	const table = stateTable(fs.readFileSync(statePath, "utf8"));
	const rowIndex = findConceptRow(table, concept);
	const column = table.header.indexOf("Quiz antérieurs");
	if (column < 0) return [];
	const links = wikiLinks(cells(table.lines[rowIndex])[column] ?? "");
	const entries: QuizIndexEntry[] = [];
	for (const { link, target } of links) {
		const match = /^(.+?)#\^(quiz-[a-f0-9]{64})$/.exec(target);
		if (!match) continue;
		const file = path.resolve(subjectRoot, match[1]);
		if (!file.startsWith(`${path.resolve(subjectRoot)}${path.sep}`) || !fs.existsSync(file)) continue;
		const block = await extractQuizCalloutFromFile(file, match[2]);
		if (block && isLinkableQuiz(block, concept)) entries.push({ link, block });
	}
	return entries;
}
