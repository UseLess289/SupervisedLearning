const { Component, ItemView, MarkdownRenderer, Plugin } = require("obsidian");

const VIEW_TYPE = "pi-quiz-bridge-view";
const BASE = ".obsidian/plugins/pi-quiz-bridge/bridge";
const REQUESTS = `${BASE}/requests`;
const RESPONSES = `${BASE}/responses`;
const FEEDBACK = `${BASE}/feedback`;
const ACKS = `${BASE}/acks`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CONFIDENCE = ["sûr", "hésitant", "deviné"];
const QUESTION_TYPES = ["choice", "order", "match", "cloze", "numeric", "diagram"];

function questionType(request) {
	return request?.type ?? "choice";
}

function isOption(value) {
	return typeof value?.label === "string" && typeof value?.value === "string";
}

function isOptionList(value) {
	return Array.isArray(value) && value.every(isOption);
}

function isLabeledList(value) {
	return Array.isArray(value) && value.length > 0 && value.every(isOption);
}

function isNumericSpec(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	const { tolerance, tolerancePercent } = value;
	if (tolerance !== undefined && !(typeof tolerance === "number" && Number.isFinite(tolerance) && tolerance >= 0)) return false;
	if (tolerancePercent !== undefined && !(typeof tolerancePercent === "number" && Number.isFinite(tolerancePercent) && tolerancePercent >= 0)) return false;
	return true;
}

function isImage(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	if (value.format === "svg") return typeof value.content === "string" && value.content.trim().length > 0;
	return typeof value.url === "string" && /^https?:\/\//i.test(value.url);
}

function clozePlaceholders(text) {
	const ids = [];
	const pattern = /\{\{\s*([^{}]+?)\s*\}\}/g;
	let match;
	while ((match = pattern.exec(text)) !== null) ids.push(match[1]);
	return ids;
}

function isQuestion(value, filename) {
	if (!(value?.protocol === 1
		&& value.requestId === filename
		&& UUID.test(value.requestId)
		&& typeof value.sessionId === "string"
		&& typeof value.callId === "string"
		&& typeof value.question === "string"
		&& typeof value.multiSelect === "boolean"
		&& Number.isFinite(value.createdAt)
		&& Number.isFinite(value.expiresAt))) return false;
	const type = questionType(value);
	if (!QUESTION_TYPES.includes(type)) return false;
	if (value.options !== undefined && !isOptionList(value.options)) return false;
	switch (type) {
	case "choice":
	case "order":
		return Array.isArray(value.options) && value.options.length >= 2;
	case "diagram":
		return Array.isArray(value.options)
			&& value.options.length >= 2
			&& (value.image === undefined || isImage(value.image));
	case "match":
		return isLabeledList(value.matchLeft) && isLabeledList(value.matchRight);
	case "cloze":
		return typeof value.clozeText === "string"
			&& clozePlaceholders(value.clozeText).length > 0
			&& Array.isArray(value.blanks)
			&& value.blanks.length > 0
			&& value.blanks.every((blank) => typeof blank?.id === "string"
				&& isOptionList(blank.options)
				&& blank.options.length >= 2)
			&& clozePlaceholders(value.clozeText).every((id) => value.blanks.some((blank) => blank.id === id));
	case "numeric":
		return value.numeric === undefined || isNumericSpec(value.numeric);
	default:
		return false;
	}
}

function hasIdentity(value, request) {
	return value?.protocol === request.protocol
		&& value.requestId === request.requestId
		&& value.sessionId === request.sessionId
		&& value.callId === request.callId;
}

function feedbackSignature(state) {
	return JSON.stringify({
		answer: state.answer && {
			status: state.answer.status,
			values: state.answer.values,
			dontKnow: state.answer.dontKnow,
			mapping: state.answer.mapping,
			clozeAnswers: state.answer.clozeAnswers,
			number: state.answer.number,
			note: state.answer.note,
			confidence: state.answer.confidence,
		},
		feedback: state.feedback,
		expired: state.expired,
	});
}

// Strips scripts, inline event handlers and javascript: URLs from an SVG
// string before it is injected into the card.
function sanitizeSvg(content) {
	return content
		.replace(/<script[\s\S]*?<\/script\s*>/gi, "")
		.replace(/<script[^>]*\/?\s*>/gi, "")
		.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
		.replace(/((?:xlink:)?href\s*=\s*["'])\s*javascript:[^"']*(")/gi, "$1#$2");
}

function labelOf(list, value) {
	return list?.find((item) => item.value === value)?.label ?? value;
}

class PiQuizView extends ItemView {
	constructor(leaf, plugin) {
		super(leaf);
		this.plugin = plugin;
		this.cards = new Map();
		this.cardStates = new Map();
		this.component = undefined;
	}

	getViewType() { return VIEW_TYPE; }
	getDisplayText() { return "Pi quiz"; }
	getIcon() { return "circle-help"; }

	async onOpen() {
		this.container = this.contentEl;
		this.container.addClass("pi-quiz-bridge-view");
		this.heading = this.container.createEl("h3", { text: "Quiz Pi en attente" });
		this.cardHost = this.container.createDiv({ cls: "pi-quiz-bridge-cards" });
		this.emptyMessage = this.container.createEl("p", {
			text: "Aucun quiz actif. Les quiz sont uniquement affichés pendant un appel Pi en cours.",
		});
		await this.setRequests(this.plugin.activeRequests);
	}

	async onClose() {
		for (const card of this.cards.values()) card.component?.unload();
		this.cards.clear();
		this.cardStates.clear();
		this.container?.empty();
	}

	async renderMarkdown(target, text, component) {
		if (!text) return;
		// MarkdownRenderer applies Obsidian's markdown sanitization and renders
		// links/math without assigning untrusted content to innerHTML.
		await MarkdownRenderer.render(this.app, text, target, this.app.workspace.getActiveFile()?.path ?? "", component);
	}

	async setRequests(states) {
		if (!this.cardHost) return;
		const active = new Set(states.map((state) => state.request.requestId));
		for (const [requestId, card] of this.cards) {
			if (active.has(requestId) || card.completed) continue;
			card.component?.unload();
			card.el.remove();
			this.cards.delete(requestId);
			this.cardStates.delete(requestId);
		}
		this.emptyMessage.style.display = states.length === 0 && this.cards.size === 0 ? "" : "none";

		for (const state of states) {
			const requestId = state.request.requestId;
			const signature = feedbackSignature(state);
			if (this.cardStates.get(requestId) === signature) continue;
			this.cardStates.set(requestId, signature);
			let card = this.cards.get(requestId);
			if (!card) {
				card = { el: this.cardHost.createDiv({ cls: "pi-quiz-bridge-card" }), component: undefined };
				this.cards.set(requestId, card);
			}
			await this.renderCard(card, state);
			if (state.feedback || state.expired) card.completed = true;
			if (state.feedback) await this.plugin.acknowledgeFeedback(state.request, state.feedback);
		}
	}

	async renderCard(card, state) {
		card.component?.unload();
		card.component = new Component();
		card.component.load();
		card.el.empty();
		const { request, answer, feedback, expired } = state;

		const question = card.el.createDiv({ cls: "pi-quiz-bridge-question markdown-rendered" });
		await this.renderMarkdown(question, request.question, card.component);
		if (request.context) {
			const context = card.el.createDiv({ cls: "pi-quiz-bridge-context markdown-rendered" });
			await this.renderMarkdown(context, request.context, card.component);
		}

		if (feedback) {
			await this.renderFeedback(card.el, request, feedback, card.component, answer);
			return;
		}
		if (expired) {
			card.el.createEl("p", { text: "Quiz expiré — aucune réponse n’a été notée.", cls: "pi-quiz-bridge-expired" });
			return;
		}
		if (answer?.status === "cancelled") {
			card.el.createEl("p", { text: "Annulation transmise à Pi…", cls: "pi-quiz-bridge-pending" });
			return;
		}
		if (answer) {
			card.el.createEl("p", { text: `Réponse : ${this.answerSummary(request, answer)}` });
			card.el.createEl("p", { text: "Pi corrige la réponse…", cls: "pi-quiz-bridge-pending" });
			return;
		}

		const type = questionType(request);
		if (type === "diagram" && request.image) this.renderDiagramImage(card.el, request.image);

		let collect;
		if (type === "order") collect = this.renderOrderInputs(card.el, request, card.component);
		else if (type === "match") collect = this.renderMatchInputs(card.el, request, card.component);
		else if (type === "cloze") collect = this.renderClozeInputs(card.el, request, card.component);
		else if (type === "numeric") collect = this.renderNumericInput(card.el, request);
		else collect = await this.renderChoiceInputs(card.el, request, card.component);

		this.renderAnswerControls(card.el, request, collect);
	}

	// The correct answer, always revealed after answering, rendered per type the
	// same way the default choice type does ("Bonne réponse : …").
	correctAnswerSummary(request, feedback) {
		const type = questionType(request);
		const correct = new Set(feedback.correctValues || []);
		if (type === "order") {
			return (feedback.correctValues || [])
				.map((value, index) => `${index + 1}. ${labelOf(request.options, value) ?? value}`)
				.join(", ");
		}
		if (type === "match") {
			return Object.entries(feedback.correctMapping ?? {})
				.map(([left, right]) => `${labelOf(request.matchLeft, left) ?? left} → ${labelOf(request.matchRight, right) ?? right}`)
				.join(", ");
		}
		if (type === "cloze") {
			return Object.entries(feedback.clozeCorrect ?? {})
				.map(([id, value]) => {
					const blank = (request.blanks ?? []).find((item) => item.id === id);
					return `{{${id}}} : ${labelOf(blank?.options, value) ?? value}`;
				})
				.join(", ");
		}
		if (type === "numeric") {
			const tolerance = feedback.numericTolerance;
			const base = feedback.numericAnswer !== undefined ? String(feedback.numericAnswer) : "";
			return tolerance !== undefined ? `${base} (± ${tolerance})` : base;
		}
		if (request.options && request.options.length > 0) {
			return request.options.filter((option) => correct.has(option.value)).map((option) => option.label).join(", ");
		}
		return (feedback.correctValues || []).join(", ");
	}

	answerSummary(request, answer) {
		if (answer?.dontKnow) return "Je ne sais pas";
		const type = questionType(request);
		if (type === "order" && Array.isArray(answer?.values)) {
			return answer.values
				.map((value, index) => `${index + 1}. ${labelOf(request.options, value) ?? value}`)
				.join(", ");
		}
		if (type === "match" && answer?.mapping && typeof answer.mapping === "object") {
			return Object.entries(answer.mapping)
				.map(([left, right]) => `${labelOf(request.matchLeft, left)} → ${labelOf(request.matchRight, right)}`)
				.join(", ");
		}
		if (type === "cloze" && answer?.clozeAnswers && typeof answer.clozeAnswers === "object") {
			return Object.entries(answer.clozeAnswers)
				.map(([id, value]) => {
					const blank = (request.blanks ?? []).find((item) => item.id === id);
					return `{{${id}}} : ${labelOf(blank?.options, value)}`;
				})
				.join(", ");
		}
		if (type === "numeric" && typeof answer?.number === "number") return String(answer.number);
		return (request.options ?? [])
			.filter((option) => (answer?.values || []).includes(option.value))
			.map((option) => option.label)
			.join(", ");
	}

	renderDiagramImage(host, image) {
		const holder = host.createDiv({ cls: "pi-quiz-bridge-diagram" });
		if (image.format === "svg") {
			const svg = sanitizeSvg(image.content);
			const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
			if (parsed.querySelector("parsererror")) {
				holder.createEl("p", { text: "Le diagramme SVG n’a pas pu être affiché.", cls: "pi-quiz-bridge-pending" });
			} else {
				holder.innerHTML = svg;
			}
		} else {
			holder.createEl("img", { attr: { src: image.url, alt: "Diagramme du quiz" } });
		}
	}

	async renderChoiceInputs(host, request, component) {
		const inputs = [];
		for (const [index, option] of request.options.entries()) {
			const row = host.createDiv({ cls: "pi-quiz-bridge-option" });
			const input = row.createEl("input", {
				attr: {
					type: request.multiSelect ? "checkbox" : "radio",
					name: `pi-quiz-${request.requestId}`,
					value: option.value,
				},
			});
			inputs.push({ input, value: option.value });
			const content = row.createDiv({ cls: "pi-quiz-bridge-option-content" });
			const label = content.createDiv({ cls: "pi-quiz-bridge-option-label markdown-rendered" });
			await this.renderMarkdown(label, `${index + 1}. ${option.label}`, component);
			if (option.description) {
				const description = content.createDiv({ cls: "pi-quiz-bridge-option-description markdown-rendered" });
				await this.renderMarkdown(description, option.description, component);
			}
		}
		return () => {
			const values = inputs.filter(({ input }) => input.checked).map(({ value }) => value);
			return values.length === 0 ? null : { values };
		};
	}

	renderOrderInputs(host, request, component) {
		const order = request.options.map((option) => option.value);
		const list = host.createDiv({ cls: "pi-quiz-bridge-order" });
		const hint = host.createEl("p", {
			text: "Remettez les éléments dans le bon ordre avec les flèches.",
			cls: "pi-quiz-bridge-hint",
		});
		const rows = new Map();
		const refresh = () => {
			for (const value of order) list.appendChild(rows.get(value));
			order.forEach((value, index) => {
				const row = rows.get(value);
				row.querySelector("[data-move='up']").disabled = index === 0;
				row.querySelector("[data-move='down']").disabled = index === order.length - 1;
			});
		};
		for (const option of request.options) {
			const row = list.createDiv({ cls: "pi-quiz-bridge-order-item" });
			const label = row.createDiv({ cls: "pi-quiz-bridge-order-label markdown-rendered" });
			void this.renderMarkdown(label, option.label, component);
			const buttons = row.createDiv({ cls: "pi-quiz-bridge-order-buttons" });
			const up = buttons.createEl("button", { text: "↑", attr: { "data-move": "up", title: "Monter" } });
			const down = buttons.createEl("button", { text: "↓", attr: { "data-move": "down", title: "Descendre" } });
			up.addEventListener("click", () => {
				const index = order.indexOf(option.value);
				if (index > 0) {
					[order[index - 1], order[index]] = [order[index], order[index - 1]];
					refresh();
				}
			});
			down.addEventListener("click", () => {
				const index = order.indexOf(option.value);
				if (index >= 0 && index < order.length - 1) {
					[order[index + 1], order[index]] = [order[index], order[index + 1]];
					refresh();
				}
			});
			rows.set(option.value, row);
		}
		refresh();
		return () => ({ values: [...order] });
	}

	renderMatchInputs(host, request) {
		const selects = new Map();
		const list = host.createDiv({ cls: "pi-quiz-bridge-match" });
		for (const left of request.matchLeft) {
			const row = list.createDiv({ cls: "pi-quiz-bridge-match-row" });
			const label = row.createDiv({ cls: "pi-quiz-bridge-match-label" });
			label.setText(left.label);
			const select = row.createEl("select", { cls: "pi-quiz-bridge-match-select" });
			select.createEl("option", { text: "Choisir…", attr: { value: "" } });
			for (const right of request.matchRight) {
				select.createEl("option", { text: right.label, attr: { value: right.value } });
			}
			selects.set(left.value, select);
		}
		return () => {
			const mapping = {};
			for (const [leftValue, select] of selects) {
				if (!select.value) return null;
				mapping[leftValue] = select.value;
			}
			return { mapping };
		};
	}

	renderClozeInputs(host, request) {
		const selects = new Map();
		const holder = host.createDiv({ cls: "pi-quiz-bridge-cloze" });
		const pattern = /\{\{\s*([^{}]+?)\s*\}\}/g;
		let lastIndex = 0;
		let match;
		while ((match = pattern.exec(request.clozeText)) !== null) {
			if (match.index > lastIndex) holder.appendText(request.clozeText.slice(lastIndex, match.index));
			const blank = request.blanks.find((item) => item.id === match[1]);
			if (blank) {
				holder.createEl("span", { text: `{{${blank.id}}} `, cls: "pi-quiz-bridge-cloze-num" });
				const select = holder.createEl("select", { cls: "pi-quiz-bridge-cloze-blank" });
				select.createEl("option", { text: "…", attr: { value: "" } });
				for (const option of blank.options) {
					select.createEl("option", { text: option.label, attr: { value: option.value } });
				}
				selects.set(blank.id, select);
			} else {
				holder.appendText(match[0]);
			}
			lastIndex = match.index + match[0].length;
		}
		if (lastIndex < request.clozeText.length) holder.appendText(request.clozeText.slice(lastIndex));
		return () => {
			const clozeAnswers = {};
			for (const [id, select] of selects) {
				if (!select.value) return null;
				clozeAnswers[id] = select.value;
			}
			return { clozeAnswers };
		};
	}

	renderNumericInput(host, request) {
		const holder = host.createDiv({ cls: "pi-quiz-bridge-numeric" });
		const input = holder.createEl("input", {
			attr: { type: "number", step: "any", placeholder: "Votre réponse numérique…" },
		});
		if (request.numeric?.tolerance !== undefined) input.setAttribute("data-tolerance", String(request.numeric.tolerance));
		return () => {
			const number = Number(input.value);
			return input.value.trim() === "" || !Number.isFinite(number) ? null : { number };
		};
	}

	renderAnswerControls(host, request, collect) {
		const notes = host.createDiv({ cls: "pi-quiz-bridge-notes" });
		notes.createEl("label", { text: "Note (facultative)" });
		const note = notes.createEl("textarea", { attr: { rows: "2", placeholder: "Votre raisonnement ou une hésitation…" } });
		notes.createEl("label", { text: "Confiance (requise pour toute soumission)" });
		const confidence = notes.createEl("select");
		confidence.createEl("option", { text: "Choisir…", attr: { value: "" } });
		for (const value of CONFIDENCE) confidence.createEl("option", { text: value, attr: { value } });
		const confidenceHint = notes.createEl("small", {
			text: "Choisissez sûr, hésitant ou deviné avant de valider.",
			cls: "pi-quiz-bridge-confidence-hint",
		});
		confidenceHint.style.display = "none";
		confidence.addEventListener("change", () => { confidenceHint.style.display = "none"; });
		const requireConfidence = () => {
			if (CONFIDENCE.includes(confidence.value)) return true;
			confidenceHint.style.display = "";
			confidence.focus();
			return false;
		};

		const submit = host.createEl("button", {
			text: request.multiSelect && questionType(request) === "choice" ? "Valider la sélection" : "Valider la réponse",
			cls: "mod-cta",
		});
		submit.addEventListener("click", () => {
			const payload = collect();
			if (!payload) return;
			if (!requireConfidence()) return;
			void this.plugin.submitAnswer(request, { status: "answered", ...payload }, note.value, confidence.value);
		});
		const controls = host.createDiv({ cls: "pi-quiz-bridge-controls" });
		const dontKnow = controls.createEl("button", { text: "Je ne sais pas" });
		dontKnow.addEventListener("click", () => {
			if (!requireConfidence()) return;
			void this.plugin.submitAnswer(request, { status: "answered", dontKnow: true }, note.value, confidence.value);
		});
		const cancel = controls.createEl("button", { text: "Annuler" });
		cancel.addEventListener("click", () => void this.plugin.submitAnswer(request, { status: "cancelled" }, note.value, confidence.value));
	}

	async renderFeedback(card, request, feedback, component, answer) {
		if (feedback.status === "cancelled") {
			card.createEl("p", { text: "Quiz annulé — aucune réponse notée.", cls: "pi-quiz-bridge-cancelled" });
			if (feedback.confidence) card.createEl("p", { text: `Confiance : ${feedback.confidence}` });
			if (feedback.note) {
				const note = card.createDiv({ cls: "pi-quiz-bridge-note markdown-rendered" });
				await this.renderMarkdown(note, `Note : ${feedback.note}`, component);
			}
			return;
		}
		if (feedback.status === "expired") {
			card.createEl("p", { text: "Quiz expiré — aucune réponse n’a été notée.", cls: "pi-quiz-bridge-expired" });
			return;
		}

		const type = questionType(request);
		const selected = new Set(feedback.selectedValues || []);
		const correct = new Set(feedback.correctValues || []);

		if (type === "choice" || type === "diagram") {
			for (const [index, option] of request.options.entries()) {
				const row = card.createDiv({ cls: "pi-quiz-bridge-feedback-option" });
				const marker = feedback.status === "dont-know"
					? (correct.has(option.value) ? "✓ " : "  ")
					: selected.has(option.value) && !correct.has(option.value) ? "✗ " : correct.has(option.value) ? "✓ " : "  ";
				row.createSpan({ text: marker, cls: marker.includes("✗") ? "pi-quiz-bridge-wrong" : "pi-quiz-bridge-right" });
				const label = row.createDiv({ cls: "markdown-rendered" });
				await this.renderMarkdown(label, `${index + 1}. ${option.label}`, component);
			}
		} else if (type === "order") {
			const userOrder = (feedback.selectedValues?.length ? feedback.selectedValues : answer?.values) || [];
			const correctOrder = feedback.correctValues || [];
			for (const [index, correctValue] of correctOrder.entries()) {
				const userValue = userOrder[index];
				const ok = userValue === correctValue;
				const row = card.createDiv({ cls: "pi-quiz-bridge-feedback-option" });
				row.createSpan({
					text: ok ? "✓ " : "✗ ",
					cls: ok ? "pi-quiz-bridge-right" : "pi-quiz-bridge-wrong",
				});
				row.createSpan({
					text: `${index + 1}. ${labelOf(request.options, userValue) ?? "(vide)"} — attendu : ${labelOf(request.options, correctValue)}`,
				});
			}
		} else if (type === "match") {
			const correctMapping = feedback.correctMapping ?? {};
			const userMapping = answer?.mapping ?? {};
			for (const left of request.matchLeft ?? []) {
				const correctValue = correctMapping[left.value];
				const userValue = userMapping[left.value];
				const ok = correctValue !== undefined && userValue === correctValue;
				const row = card.createDiv({ cls: "pi-quiz-bridge-feedback-option" });
				row.createSpan({
					text: ok ? "✓ " : "✗ ",
					cls: ok ? "pi-quiz-bridge-right" : "pi-quiz-bridge-wrong",
				});
				row.createSpan({
					text: `${left.label} → ${userValue !== undefined ? labelOf(request.matchRight, userValue) : "(aucun choix)"} — attendu : ${correctValue !== undefined ? labelOf(request.matchRight, correctValue) : "?"}`,
				});
			}
		} else if (type === "cloze") {
			const perBlank = feedback.perBlank ?? {};
			const userAnswers = answer?.clozeAnswers ?? {};
			const correctAnswers = feedback.clozeCorrect ?? {};
			for (const blank of request.blanks ?? []) {
				const entry = perBlank[blank.id] ?? {};
				const userValue = entry.selected ?? userAnswers[blank.id];
				const correctValue = correctAnswers[blank.id] ?? entry.correctValue;
				const ok = entry.correct ?? (correctValue !== undefined ? userValue === correctValue : undefined);
				const row = card.createDiv({ cls: "pi-quiz-bridge-feedback-option" });
				row.createSpan({
					text: ok === true ? "✓ " : ok === false ? "✗ " : "  ",
					cls: ok === false ? "pi-quiz-bridge-wrong" : "pi-quiz-bridge-right",
				});
				row.createSpan({
					text: `{{${blank.id}}} : ${userValue !== undefined ? labelOf(blank.options, userValue) : "(aucun choix)"} — attendu : ${correctValue !== undefined ? labelOf(blank.options, correctValue) : "?"}`,
				});
			}
		} else if (type === "numeric") {
			const row = card.createDiv({ cls: "pi-quiz-bridge-feedback-option" });
			const ok = feedback.correct === true;
			row.createSpan({ text: ok ? "✓ " : "✗ ", cls: ok ? "pi-quiz-bridge-right" : "pi-quiz-bridge-wrong" });
			row.createSpan({ text: `Réponse numérique : ${feedback.selectedValues?.[0] ?? answer?.number ?? "(aucune)"}` });
		}

		if (feedback.status === "dont-know") {
			card.createEl("p", { text: "Votre réponse : Je ne sais pas", cls: "pi-quiz-bridge-dont-know" });
		} else {
			card.createEl("p", {
				text: feedback.correct ? "Résultat : correct ✓" : "Résultat : incorrect ✗",
				cls: feedback.correct ? "pi-quiz-bridge-correct" : "pi-quiz-bridge-incorrect",
			});
			const yourAnswer = answer ? this.answerSummary(request, answer) : null;
			card.createEl("p", { text: `Votre réponse : ${yourAnswer ?? (selected.size ? request.options.filter((option) => selected.has(option.value)).map((option) => option.label).join(", ") : "(aucune)")}` });
		}
		const correctLabels = this.correctAnswerSummary(request, feedback);
		if (correctLabels) card.createEl("p", { text: `Bonne réponse : ${correctLabels}`, cls: "pi-quiz-bridge-correct-answer" });
		if (feedback.confidence) card.createEl("p", { text: `Confiance : ${feedback.confidence}` });
		if (feedback.note) {
			const note = card.createDiv({ cls: "pi-quiz-bridge-note markdown-rendered" });
			await this.renderMarkdown(note, `Note : ${feedback.note}`, component);
		}
		if (feedback.explanation) {
			const explanation = card.createDiv({ cls: "pi-quiz-bridge-explanation markdown-rendered" });
			await this.renderMarkdown(explanation, feedback.explanation, component);
		}
	}
}

const PiQuizBridgePlugin = class PiQuizBridgePlugin extends Plugin {
	async onload() {
		this.activeRequests = [];
		this.responded = new Set();
		this.submitting = new Set();
		this.acknowledged = new Set();
		this.expiredAt = new Map();
		this.polling = false;
		this.openingView = undefined;
		this.registerView(VIEW_TYPE, (leaf) => new PiQuizView(leaf, this));
		this.addCommand({
			id: "open-pi-quiz",
			name: "Open active Pi quiz",
			callback: () => this.openView(),
		});
		await this.ensureDirectories();
		this.registerInterval(window.setInterval(() => void this.poll(), 400));
		await this.poll();
	}

	async onunload() {
		for (const state of this.activeRequests) {
			if (!state.answer && !state.feedback) void this.submitAnswer(state.request, { status: "cancelled" });
		}
	}

	async ensureDirectories() {
		for (const directory of [BASE, REQUESTS, RESPONSES, FEEDBACK, ACKS]) {
			try { await this.app.vault.adapter.mkdir(directory); }
			catch { /* already exists */ }
		}
	}

	async readJson(filepath) {
		try { return JSON.parse(await this.app.vault.adapter.read(filepath)); }
		catch { return undefined; }
	}

	async poll() {
		if (this.polling) return;
		this.polling = true;
		try {
			const { files } = await this.app.vault.adapter.list(REQUESTS);
			const requests = [];
			for (const filepath of files) {
				if (!filepath.endsWith(".json")) continue;
				const requestId = filepath.slice(filepath.lastIndexOf("/") + 1, -5);
				if (!UUID.test(requestId)) continue;
				const request = await this.readJson(filepath);
				if (!isQuestion(request, requestId)) continue;
				const answer = await this.readJson(`${RESPONSES}/${requestId}.json`);
				const validAnswer = answer && hasIdentity(answer, request) ? answer : undefined;
				const rawFeedback = await this.readJson(`${FEEDBACK}/${requestId}.json`);
				const feedback = rawFeedback && hasIdentity(rawFeedback, request) ? rawFeedback : undefined;
				const expired = Date.now() >= request.expiresAt && !validAnswer && !feedback;
				if (expired) {
					const seenAt = this.expiredAt.get(requestId) ?? Date.now();
					this.expiredAt.set(requestId, seenAt);
					if (Date.now() - seenAt > 30 * 60 * 1000) continue;
				}
				requests.push({ request, answer: validAnswer, feedback, expired });
			}
			this.activeRequests = requests;
			const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
			if (requests.length > 0 && !leaf) await this.openView();
			else if (leaf) await leaf.view.setRequests(requests);
		} catch {
			// Pi or the vault may have closed; its pending request expires safely.
		} finally {
			this.polling = false;
		}
	}

	async openView() {
		if (this.openingView) return this.openingView;
		this.openingView = (async () => {
			const leaf = this.app.workspace.getRightLeaf(true);
			await leaf.setViewState({ type: VIEW_TYPE, active: true });
			this.app.workspace.revealLeaf(leaf);
			await leaf.view.setRequests(this.activeRequests);
		})();
		try { await this.openingView; }
		finally { this.openingView = undefined; }
	}

	// payload: { status, dontKnow?, values?, mapping?, clozeAnswers?, number? }
	validatePayload(request, payload) {
		if (payload.status === "cancelled") return true;
		if (payload.dontKnow) return true;
		const type = questionType(request);
		if (type === "choice" || type === "diagram") {
			const allowed = new Set((request.options ?? []).map((option) => option.value));
			return Array.isArray(payload.values)
				&& payload.values.length > 0
				&& (request.multiSelect || payload.values.length === 1)
				&& new Set(payload.values).size === payload.values.length
				&& payload.values.every((value) => allowed.has(value));
		}
		if (type === "order") {
			const allowed = (request.options ?? []).map((option) => option.value);
			return Array.isArray(payload.values)
				&& payload.values.length === allowed.length
				&& new Set(payload.values).size === allowed.length
				&& payload.values.every((value) => allowed.includes(value));
		}
		if (type === "match") {
			const left = new Set((request.matchLeft ?? []).map((item) => item.value));
			const right = new Set((request.matchRight ?? []).map((item) => item.value));
			const mapping = payload.mapping;
			return typeof mapping === "object" && mapping !== null && !Array.isArray(mapping)
				&& Object.keys(mapping).length === left.size
				&& Object.keys(mapping).every((key) => left.has(key) && right.has(mapping[key]));
		}
		if (type === "cloze") {
			const answers = payload.clozeAnswers;
			return typeof answers === "object" && answers !== null && !Array.isArray(answers)
				&& (request.blanks ?? []).every((blank) => typeof answers[blank.id] === "string"
					&& blank.options.some((option) => option.value === answers[blank.id]));
		}
		if (type === "numeric") {
			return typeof payload.number === "number" && Number.isFinite(payload.number);
		}
		return false;
	}

	async submitAnswer(request, payload, note = "", confidence = "") {
		if (this.responded.has(request.requestId) || this.submitting.has(request.requestId) || Date.now() >= request.expiresAt) return false;
		if (!this.validatePayload(request, payload)) return false;
		this.submitting.add(request.requestId);
		const requestPath = `${REQUESTS}/${request.requestId}.json`;
		try {
			const current = await this.readJson(requestPath);
			if (!isQuestion(current, request.requestId)
				|| current.sessionId !== request.sessionId
				|| current.callId !== request.callId
				|| current.expiresAt !== request.expiresAt) return false;
			if (await this.app.vault.adapter.exists(`${RESPONSES}/${request.requestId}.json`)) return false;
			const answered = payload.status === "answered";
			const response = {
				protocol: 1,
				requestId: request.requestId,
				sessionId: request.sessionId,
				callId: request.callId,
				status: payload.status,
				values: answered && !payload.dontKnow && Array.isArray(payload.values) ? payload.values : undefined,
				dontKnow: answered && payload.dontKnow === true ? true : undefined,
				mapping: answered && !payload.dontKnow && payload.mapping ? payload.mapping : undefined,
				clozeAnswers: answered && !payload.dontKnow && payload.clozeAnswers ? payload.clozeAnswers : undefined,
				number: answered && !payload.dontKnow && typeof payload.number === "number" ? payload.number : undefined,
				note: note.trim() || undefined,
				confidence: CONFIDENCE.includes(confidence) ? confidence : undefined,
				createdAt: Date.now(),
			};
			await this.app.vault.adapter.write(`${RESPONSES}/${request.requestId}.json`, JSON.stringify(response));
			this.responded.add(request.requestId);
			return true;
		} catch {
			return false;
		} finally {
			this.submitting.delete(request.requestId);
		}
	}

	async acknowledgeFeedback(request, feedback) {
		if (!hasIdentity(feedback, request) || this.acknowledged.has(request.requestId)) return;
		this.acknowledged.add(request.requestId);
		try {
			await this.app.vault.adapter.write(`${ACKS}/${request.requestId}.json`, JSON.stringify({
				protocol: 1,
				requestId: request.requestId,
				sessionId: request.sessionId,
				callId: request.callId,
				status: "displayed",
				createdAt: Date.now(),
			}));
		} catch {
			this.acknowledged.delete(request.requestId);
		}
	}
};

module.exports = PiQuizBridgePlugin;
module.exports.PiQuizView = PiQuizView;
