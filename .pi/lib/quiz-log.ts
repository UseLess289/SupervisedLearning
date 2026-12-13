export interface QuizLogOption {
	index?: number;
	label: string;
	description?: string;
}

function callout(type: string, title: string, body: string[]): string {
	const lines = body.flatMap((line) => line.split(/\r?\n/));
	return [`> [!${type}] ${title}`, ...lines.map((line) => line.length === 0 ? ">" : `> ${line}`)].join("\n");
}

function appendBlock(body: string[], value: unknown): void {
	if (typeof value !== "string" || !value.trim()) return;
	for (const line of value.trim().split("\n")) body.push(line);
}

export function formatQuizCallout(details: any): string {
	const status = details?.status ?? "unavailable";
	const dontKnow = details?.dontKnow === true;
	const correct = details?.correct === true;
	const expired = status === "expired" || /timed out|expired/i.test(details?.message ?? "");
	const type = status === "cancelled" ? "warning"
		: expired || status === "unavailable" ? "warning"
			: dontKnow ? "question"
				: correct ? "success" : "failure";
	const title = status === "cancelled" ? "Quiz — annulé"
		: expired ? "Quiz — expiré"
			: status === "unavailable" ? "Quiz — indisponible"
				: dontKnow ? "Quiz — Je ne sais pas"
					: correct ? "Quiz — correct ✓" : "Quiz — incorrect ✗";
	const body: string[] = [];
	appendBlock(body, details?.question);
	if (details?.concept) body.push(`Concept du syllabus : ${details.concept}`);
	if (details?.context) {
		body.push("");
		body.push("Contexte :");
		appendBlock(body, details.context);
	}

	const options: QuizLogOption[] = Array.isArray(details?.options) ? details.options : [];
	if (options.length) {
		body.push("");
		body.push("Choix affichés :");
		for (const [position, option] of options.entries()) {
			const index = Number.isFinite(option.index) ? option.index : position + 1;
			body.push(`${index}. ${option.label}`);
			if (option.description) appendBlock(body, option.description);
		}
	}

	body.push("");
	if (status === "cancelled") body.push("Réponse : annulée (aucune réponse notée)");
	else if (expired) body.push("Réponse : expirée (aucune réponse notée)");
	else if (status === "unavailable") body.push(`Réponse : indisponible${details?.message ? ` — ${details.message}` : ""}`);
	else if (dontKnow) body.push("Réponse : Je ne sais pas (aucune tentative)");
	else {
		const answers: any[] = Array.isArray(details?.answers) ? details.answers : [];
		const selected = answers.map((answer) => `${answer.index}. ${answer.label}`).join(", ") || "(aucune)";
		body.push(`Réponse choisie : ${selected}`);
		body.push(`Résultat : ${correct ? "correct ✓" : "incorrect ✗"}`);
	}

	if (status === "answered") {
		const correctIndices: number[] = Array.isArray(details?.correctIndices) ? details.correctIndices : [];
		const indexedOptions = new Map(options.map((option, position) => [
			Number.isFinite(option.index) ? option.index : position + 1,
			option.label,
		]));
		const correctAnswer = correctIndices.map((index) => `${index}. ${indexedOptions.get(index) ?? "(inconnue)"}`).join(", ") || "(non définie)";
		body.push(`Bonne réponse : ${correctAnswer}`);
	}
	if (details?.confidence) body.push(`Confiance : ${details.confidence}`);
	if (details?.note) {
		body.push("");
		body.push("Note :");
		appendBlock(body, details.note);
	}
	if (status === "answered" && details?.explanation) {
		body.push("");
		body.push("Explication :");
		appendBlock(body, details.explanation);
	}
	const block = callout(type, title, body);
	const blockId = typeof details?.quizBlockId === "string" ? details.quizBlockId : undefined;
	return blockId ? `${block}\n> ^${blockId}` : block;
}
