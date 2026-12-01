const { Component, ItemView, MarkdownRenderer, Plugin } = require("obsidian");

const VIEW_TYPE = "pi-quiz-bridge-view";
const BASE = ".obsidian/plugins/pi-quiz-bridge/bridge";
const REQUESTS = `${BASE}/requests`;
const RESPONSES = `${BASE}/responses`;
const FEEDBACK = `${BASE}/feedback`;
const ACKS = `${BASE}/acks`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CONFIDENCE = ["sûr", "hésitant", "deviné"];

function isQuestion(value, filename) {
	return value?.protocol === 1
		&& value.requestId === filename
		&& UUID.test(value.requestId)
		&& typeof value.sessionId === "string"
		&& typeof value.callId === "string"
		&& typeof value.question === "string"
		&& Array.isArray(value.options)
		&& value.options.length >= 2
		&& typeof value.multiSelect === "boolean"
		&& Number.isFinite(value.createdAt)
		&& Number.isFinite(value.expiresAt)
		&& value.options.every((option) => typeof option?.label === "string" && typeof option?.value === "string");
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
			note: state.answer.note,
			confidence: state.answer.confidence,
		},
		feedback: state.feedback,
		expired: state.expired,
	});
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
			await this.renderFeedback(card.el, request, feedback, card.component);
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
			const selectedLabels = request.options.filter((option) => (answer.values || []).includes(option.value)).map((option) => option.label);
			card.el.createEl("p", { text: answer.dontKnow ? "Réponse : Je ne sais pas" : `Réponse : ${selectedLabels.join(", ")}` });
			card.el.createEl("p", { text: "Pi corrige la réponse…", cls: "pi-quiz-bridge-pending" });
			return;
		}

		const inputs = [];
		for (const [index, option] of request.options.entries()) {
			const row = card.el.createDiv({ cls: "pi-quiz-bridge-option" });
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
			await this.renderMarkdown(label, `${index + 1}. ${option.label}`, card.component);
			if (option.description) {
				const description = content.createDiv({ cls: "pi-quiz-bridge-option-description markdown-rendered" });
				await this.renderMarkdown(description, option.description, card.component);
			}
		}

		const notes = card.el.createDiv({ cls: "pi-quiz-bridge-notes" });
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

		const submit = card.el.createEl("button", { text: request.multiSelect ? "Valider la sélection" : "Valider la réponse", cls: "mod-cta" });
		submit.addEventListener("click", () => {
			const values = inputs.filter(({ input }) => input.checked).map(({ value }) => value);
			if (values.length === 0) return;
			if (!requireConfidence()) return;
			void this.plugin.submitAnswer(request, values, "answered", false, note.value, confidence.value);
		});
		const controls = card.el.createDiv({ cls: "pi-quiz-bridge-controls" });
		const dontKnow = controls.createEl("button", { text: "Je ne sais pas" });
		dontKnow.addEventListener("click", () => {
			if (!requireConfidence()) return;
			void this.plugin.submitAnswer(request, [], "answered", true, note.value, confidence.value);
		});
		const cancel = controls.createEl("button", { text: "Annuler" });
		cancel.addEventListener("click", () => void this.plugin.submitAnswer(request, [], "cancelled", false, note.value, confidence.value));
	}

	async renderFeedback(card, request, feedback, component) {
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

		const selected = new Set(feedback.selectedValues || []);
		const correct = new Set(feedback.correctValues || []);
		for (const [index, option] of request.options.entries()) {
			const row = card.createDiv({ cls: "pi-quiz-bridge-feedback-option" });
			const marker = feedback.status === "dont-know"
				? (correct.has(option.value) ? "✓ " : "  ")
				: selected.has(option.value) && !correct.has(option.value) ? "✗ " : correct.has(option.value) ? "✓ " : "  ";
			row.createSpan({ text: marker, cls: marker.includes("✗") ? "pi-quiz-bridge-wrong" : "pi-quiz-bridge-right" });
			const label = row.createDiv({ cls: "markdown-rendered" });
			await this.renderMarkdown(label, `${index + 1}. ${option.label}`, component);
		}

		if (feedback.status === "dont-know") {
			card.createEl("p", { text: "Votre réponse : Je ne sais pas", cls: "pi-quiz-bridge-dont-know" });
		} else {
			card.createEl("p", {
				text: feedback.correct ? "Résultat : correct ✓" : "Résultat : incorrect ✗",
				cls: feedback.correct ? "pi-quiz-bridge-correct" : "pi-quiz-bridge-incorrect",
			});
			const selectedLabels = request.options.filter((option) => selected.has(option.value)).map((option) => option.label);
			card.createEl("p", { text: `Votre réponse : ${selectedLabels.join(", ") || "(aucune)"}` });
		}
		const correctLabels = request.options.filter((option) => correct.has(option.value)).map((option) => option.label);
		card.createEl("p", { text: `Bonne réponse : ${correctLabels.join(", ")}` });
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
			if (!state.answer && !state.feedback) void this.submitAnswer(state.request, [], "cancelled");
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

	async submitAnswer(request, values, status = "answered", dontKnow = false, note = "", confidence = "") {
		if (this.responded.has(request.requestId) || this.submitting.has(request.requestId) || Date.now() >= request.expiresAt) return false;
		this.submitting.add(request.requestId);
		const requestPath = `${REQUESTS}/${request.requestId}.json`;
		try {
			const current = await this.readJson(requestPath);
			if (!isQuestion(current, request.requestId)
				|| current.sessionId !== request.sessionId
				|| current.callId !== request.callId
				|| current.expiresAt !== request.expiresAt) return false;
			if (await this.app.vault.adapter.exists(`${RESPONSES}/${request.requestId}.json`)) return false;
			if (status === "answered" && !dontKnow) {
				const allowed = new Set(current.options.map((option) => option.value));
				if (!Array.isArray(values) || values.length === 0
					|| (!current.multiSelect && values.length !== 1)
					|| new Set(values).size !== values.length
					|| values.some((value) => !allowed.has(value))) return false;
			}
			const response = {
				protocol: 1,
				requestId: request.requestId,
				sessionId: request.sessionId,
				callId: request.callId,
				status,
				values: status === "answered" && !dontKnow ? values : undefined,
				dontKnow: status === "answered" && dontKnow,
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
