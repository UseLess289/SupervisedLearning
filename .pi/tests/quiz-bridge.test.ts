import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import Module from "node:module";
import * as os from "node:os";
import * as path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import {
	bridgeDirectory,
	publishObsidianAnswer,
	publishObsidianFeedback,
	waitForObsidianAck,
	waitForObsidianAnswer,
	type BridgeFeedback,
	type BridgeQuestion,
} from "../lib/quiz-bridge.ts";
import { gradeQuizSelection } from "../lib/quiz-grading.ts";

const require = createRequire(import.meta.url);

class FakeElement {
	children: FakeElement[] = [];
	listeners = new Map<string, (...args: any[]) => any>();
	textContent = "";
	className = "";
	checked = false;
	disabled = false;
	value = "";
	style: Record<string, string> = {};
	tagName: string;
	parent?: FakeElement;

	constructor(tagName = "div", options: any = {}) {
		this.tagName = tagName;
		this.textContent = options.text ?? "";
		this.className = options.cls ?? "";
		this.value = options.value ?? options.attr?.value ?? "";
	}

	empty() { this.children = []; }
	addClass(name: string) { this.className += ` ${name}`; }
	createEl(tag: string, options: any = {}) {
		const child = new FakeElement(tag, options);
		child.parent = this;
		this.children.push(child);
		return child;
	}
	createDiv(options: any = {}) { return this.createEl("div", options); }
	createSpan(options: any = {}) { return this.createEl("span", options); }
	addEventListener(type: string, listener: (...args: any[]) => any) { this.listeners.set(type, listener); }
	click() { return this.listeners.get("click")?.(); }
	focus() {}
	remove() { if (this.parent) this.parent.children = this.parent.children.filter((child) => child !== this); }
}

class FakeComponent {
	load() {}
	unload() {}
}

class FakeItemView {
	contentEl = new FakeElement();
	constructor(_leaf: unknown) {}
}

async function fixture(args: { multiSelect?: boolean; timeoutMs?: number; options?: Array<{ label: string; value: string }> } = {}) {
	const cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pi-quiz-bridge-"));
	const controller = new AbortController();
	const pending = waitForObsidianAnswer({
		cwd,
		sessionId: "session-active",
		callId: "call-active",
		question: "Which answer is correct?",
		options: args.options ?? [{ label: "Alpha", value: "a" }, { label: "Beta", value: "b" }],
		multiSelect: args.multiSelect ?? false,
		signal: controller.signal,
		timeoutMs: args.timeoutMs ?? 1000,
	});
	const requestDirectory = path.join(bridgeDirectory(cwd), "requests");
	for (let i = 0; i < 50; i++) {
		const files = await fs.readdir(requestDirectory).catch(() => []);
		const requestFile = files.find((file) => file.endsWith(".json"));
		if (requestFile) {
			const question = JSON.parse(await fs.readFile(path.join(requestDirectory, requestFile), "utf8")) as BridgeQuestion;
			return { cwd, controller, pending, question };
		}
		await new Promise((resolve) => setTimeout(resolve, 10));
	}
	throw new Error("Pi did not publish the quiz request");
}

function loadPlugin() {
	const originalLoad = (Module as any)._load;
	const pluginPath = fileURLToPath(new URL("../../.obsidian/plugins/pi-quiz-bridge/main.js", import.meta.url));
	delete require.cache[pluginPath];
	try {
		(Module as any)._load = function (request: string, parent: unknown, isMain: boolean) {
			if (request === "obsidian") {
				return {
					Component: FakeComponent,
					ItemView: FakeItemView,
					MarkdownRenderer: { render: async (_app: unknown, text: string, target: FakeElement) => { target.createEl("p", { text }); } },
					Plugin: class {},
				};
			}
			return originalLoad.call(this, request, parent, isMain);
		};
		return { Plugin: require(pluginPath), pluginPath };
	} finally {
		(Module as any)._load = originalLoad;
	}
}

function flatten(node: FakeElement): FakeElement[] {
	return [node, ...node.children.flatMap(flatten)];
}

function fakeAdapter(cwd: string) {
	return {
		read: (filepath: string) => fs.readFile(path.join(cwd, filepath), "utf8"),
		write: async (filepath: string, contents: string) => {
			const destination = path.join(cwd, filepath);
			await fs.mkdir(path.dirname(destination), { recursive: true });
			await fs.writeFile(destination, contents, "utf8");
		},
		exists: async (filepath: string) => fs.access(path.join(cwd, filepath)).then(() => true, () => false),
		mkdir: async (filepath: string) => fs.mkdir(path.join(cwd, filepath), { recursive: true }),
		list: async (filepath: string) => ({ files: (await fs.readdir(path.join(cwd, filepath))).map((file) => `${filepath}/${file}`), folders: [] }),
		remove: async (filepath: string) => fs.rm(path.join(cwd, filepath), { force: true }),
	};
}

test("accepts only the current session/call and returns note and confidence with its identity", async () => {
	const { cwd, pending, question } = await fixture();
	try {
		await publishObsidianAnswer(cwd, {
			protocol: 1,
			requestId: question.requestId,
			sessionId: "old-session",
			callId: question.callId,
			status: "answered",
			values: ["b"],
			createdAt: Date.now(),
		});
		await new Promise((resolve) => setTimeout(resolve, 180));
		await publishObsidianAnswer(cwd, {
			protocol: 1,
			requestId: question.requestId,
			sessionId: question.sessionId,
			callId: question.callId,
			status: "answered",
			values: ["a"],
			note: "raisonnement bref",
			confidence: "hésitant",
			createdAt: Date.now(),
		});
		const outcome = await pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status !== "answered") return;
		assert.deepEqual(outcome.values, ["a"]);
		assert.equal(outcome.note, "raisonnement bref");
		assert.equal(outcome.confidence, "hésitant");
		assert.equal(outcome.requestId, question.requestId);
		assert.equal(outcome.sessionId, question.sessionId);
		assert.equal(outcome.callId, question.callId);
	} finally {
		await fs.rm(cwd, { recursive: true, force: true });
	}
});

test("grades single and multi selections by exact set; don't-know is not a wrong grade", () => {
	assert.equal(gradeQuizSelection([2], [2]), true);
	assert.equal(gradeQuizSelection([1], [2]), false);
	assert.equal(gradeQuizSelection([1, 2], [2, 1]), true);
	assert.equal(gradeQuizSelection([1], [1, 2]), false);
	assert.equal(gradeQuizSelection([], [1], true), undefined);
});

test("rejects invalid values and single-select cardinality instead of grading them", async () => {
	for (const values of [["not-an-option"], ["a", "b"]]) {
		const { cwd, pending, question } = await fixture();
		try {
			await publishObsidianAnswer(cwd, {
				protocol: 1, requestId: question.requestId, sessionId: question.sessionId,
				callId: question.callId, status: "answered", values, createdAt: Date.now(),
			});
			assert.equal((await pending).status, "unavailable");
		} finally { await fs.rm(cwd, { recursive: true, force: true }); }
	}
});

test("preserves multi-select submissions and treats I don't know as an ungraded state", async () => {
	const multi = await fixture({ multiSelect: true, options: [
		{ label: "Alpha", value: "a" }, { label: "Beta", value: "b" }, { label: "Gamma", value: "c" },
	] });
	try {
		await publishObsidianAnswer(multi.cwd, {
			protocol: 1, requestId: multi.question.requestId, sessionId: multi.question.sessionId,
			callId: multi.question.callId, status: "answered", values: ["c", "a"], createdAt: Date.now(),
		});
		const outcome = await multi.pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") assert.deepEqual(outcome.values, ["c", "a"]);
	} finally { await fs.rm(multi.cwd, { recursive: true, force: true }); }

	const dontKnow = await fixture();
	try {
		await publishObsidianAnswer(dontKnow.cwd, {
			protocol: 1, requestId: dontKnow.question.requestId, sessionId: dontKnow.question.sessionId,
			callId: dontKnow.question.callId, status: "answered", dontKnow: true, note: "pas sûr", confidence: "deviné", createdAt: Date.now(),
		});
		const outcome = await dontKnow.pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") {
			assert.equal(outcome.dontKnow, true);
			assert.deepEqual(outcome.values, []);
			assert.equal(outcome.confidence, "deviné");
		}
	} finally { await fs.rm(dontKnow.cwd, { recursive: true, force: true }); }
});

test("the same Obsidian card updates with Pi feedback and acknowledges the correlated correction", async () => {
	const cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pi-quiz-bridge-ui-"));
	const { Plugin: PluginClass } = loadPlugin();
	const plugin = new PluginClass();
	plugin.responded = new Set();
	plugin.submitting = new Set();
	plugin.acknowledged = new Set();
	plugin.app = { vault: { adapter: fakeAdapter(cwd) }, workspace: { getActiveFile: () => undefined } };
	const controller = new AbortController();
	const pending = waitForObsidianAnswer({
		cwd, sessionId: "live-session", callId: "live-call", question: "Select **the answer**",
		context: "A context with $x^2$", options: [{ label: "First", value: "first" }, { label: "Second", value: "second" }],
		multiSelect: false, signal: controller.signal, timeoutMs: 1500,
	});
	try {
		const requestsPath = path.join(bridgeDirectory(cwd), "requests");
		let request: BridgeQuestion | undefined;
		for (let i = 0; i < 60 && !request; i++) {
			const files = await fs.readdir(requestsPath).catch(() => []);
			const filepath = files.find((file) => file.endsWith(".json"));
			if (filepath) request = JSON.parse(await fs.readFile(path.join(requestsPath, filepath), "utf8"));
			else await new Promise((resolve) => setTimeout(resolve, 10));
		}
		assert.ok(request);
		const view = new PluginClass.PiQuizView({}, plugin);
		view.app = plugin.app;
		plugin.activeRequests = [{ request }];
		await view.onOpen();
		const originalCard = view.cards.get(request.requestId).el;
		const nodes = flatten(originalCard);
		assert.ok(nodes.some((node) => node.textContent.includes("$x^2$")));
		const radioInputs = nodes.filter((node) => node.tagName === "input");
		assert.deepEqual(radioInputs.map((node) => node.value), ["first", "second"]);
		radioInputs[1].checked = true;
		const note = nodes.find((node) => node.tagName === "textarea")!;
		note.value = "J’ai fait le lien";
		const confidence = nodes.find((node) => node.tagName === "select")!;
		const submit = nodes.find((node) => node.tagName === "button" && node.textContent === "Valider la réponse")!;
		submit.click();
		await new Promise((resolve) => setTimeout(resolve, 20));
		assert.equal(await plugin.app.vault.adapter.exists(`.obsidian/plugins/pi-quiz-bridge/bridge/responses/${request.requestId}.json`), false,
			"the graded selection must include a confidence rating");
		confidence.value = "sûr";
		submit.click();
		assert.equal(await plugin.submitAnswer(request, ["first"], "answered", false), false, "a second click cannot replace the in-flight answer");
		const answer = await pending;
		assert.equal(answer.status, "answered");
		if (answer.status !== "answered") return;
		assert.deepEqual(answer.values, ["second"]);
		assert.equal(answer.note, "J’ai fait le lien");
		assert.equal(answer.confidence, "sûr");

		const feedback: BridgeFeedback = {
			protocol: 1, requestId: request.requestId, sessionId: request.sessionId, callId: request.callId,
			status: "graded", selectedValues: ["second"], correctValues: ["first"], correct: false,
			confidence: answer.confidence, note: answer.note, explanation: "Explication avec [source](https://example.test).", createdAt: Date.now(),
		};
		await publishObsidianFeedback(cwd, feedback);
		await view.setRequests([{ request, answer: { values: answer.values, note: answer.note, confidence: answer.confidence }, feedback }]);
		assert.equal(view.cards.get(request.requestId).el, originalCard, "the original card element must be updated in place");
		assert.ok(flatten(originalCard).some((node) => node.textContent.includes("incorrect ✗")));
		assert.ok(flatten(originalCard).some((node) => node.textContent.includes("Explication avec [source]")));
		const ackPath = path.join(bridgeDirectory(cwd), "acks", `${request.requestId}.json`);
		const ack = JSON.parse(await fs.readFile(ackPath, "utf8"));
		assert.equal(ack.sessionId, request.sessionId);
		assert.equal(ack.callId, request.callId);
		assert.equal(await waitForObsidianAck({ cwd, identity: request, timeoutMs: 100 }), true);
		await view.setRequests([]);
		assert.equal(view.cards.get(request.requestId).el, originalCard, "the acknowledged correction remains visible after Pi resumes");
		assert.ok(flatten(originalCard).some((node) => node.textContent.includes("incorrect ✗")));
	} finally {
		await fs.rm(cwd, { recursive: true, force: true });
	}
});

test("I don't know requires and transmits confidence", async () => {
	const cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pi-quiz-bridge-dont-know-ui-"));
	const { Plugin: PluginClass } = loadPlugin();
	const plugin = new PluginClass();
	plugin.responded = new Set();
	plugin.submitting = new Set();
	plugin.acknowledged = new Set();
	plugin.app = { vault: { adapter: fakeAdapter(cwd) }, workspace: { getActiveFile: () => undefined } };
	const pending = waitForObsidianAnswer({
		cwd, sessionId: "dont-know-session", callId: "dont-know-call", question: "Question?",
		options: [{ label: "A", value: "a" }, { label: "B", value: "b" }],
		multiSelect: false, timeoutMs: 1000,
	});
	try {
		const requestDirectory = path.join(bridgeDirectory(cwd), "requests");
		let request: BridgeQuestion | undefined;
		for (let i = 0; i < 50 && !request; i++) {
			const files = await fs.readdir(requestDirectory).catch(() => []);
			const filename = files.find((file) => file.endsWith(".json"));
			if (filename) request = JSON.parse(await fs.readFile(path.join(requestDirectory, filename), "utf8"));
			else await new Promise((resolve) => setTimeout(resolve, 10));
		}
		assert.ok(request);
		const view = new PluginClass.PiQuizView({}, plugin);
		view.app = plugin.app;
		plugin.activeRequests = [{ request }];
		await view.onOpen();
		const nodes = flatten(view.cards.get(request.requestId).el);
		const confidence = nodes.find((node) => node.tagName === "select")!;
		const dontKnow = nodes.find((node) => node.tagName === "button" && node.textContent === "Je ne sais pas")!;
		dontKnow.click();
		await new Promise((resolve) => setTimeout(resolve, 20));
		const responsePath = `.obsidian/plugins/pi-quiz-bridge/bridge/responses/${request.requestId}.json`;
		assert.equal(await plugin.app.vault.adapter.exists(responsePath), false, "I don't know must also require confidence");
		confidence.value = "deviné";
		dontKnow.click();
		const outcome = await pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") {
			assert.equal(outcome.dontKnow, true);
			assert.deepEqual(outcome.values, []);
			assert.equal(outcome.confidence, "deviné");
		}
	} finally {
		await fs.rm(cwd, { recursive: true, force: true });
	}
});

test("keeps cancellation, expiration, abort, and disconnection distinct from a wrong answer", async () => {
	const cancelled = await fixture();
	try {
		await publishObsidianAnswer(cancelled.cwd, {
			protocol: 1, requestId: cancelled.question.requestId, sessionId: cancelled.question.sessionId,
			callId: cancelled.question.callId, status: "cancelled", note: "pause", confidence: "hésitant", createdAt: Date.now(),
		});
		const outcome = await cancelled.pending;
		assert.equal(outcome.status, "cancelled");
		if (outcome.status === "cancelled") {
			assert.equal(outcome.callId, cancelled.question.callId);
			assert.equal(outcome.note, "pause");
			assert.equal(outcome.confidence, "hésitant");
		}
	} finally { await fs.rm(cancelled.cwd, { recursive: true, force: true }); }

	const expired = await fixture({ timeoutMs: 50 });
	try {
		const outcome = await expired.pending;
		assert.equal(outcome.status, "expired");
	} finally { await fs.rm(expired.cwd, { recursive: true, force: true }); }

	const aborted = await fixture();
	try {
		aborted.controller.abort();
		assert.equal((await aborted.pending).status, "cancelled");
	} finally { await fs.rm(aborted.cwd, { recursive: true, force: true }); }
});

async function typedFixture(args: {
	type: string;
	options?: Array<{ label: string; value: string }>;
	matchLeft?: Array<{ label: string; value: string }>;
	matchRight?: Array<{ label: string; value: string }>;
	clozeText?: string;
	blanks?: Array<{ id: string; options: Array<{ label: string; value: string }> }>;
	numeric?: { tolerance?: number; tolerancePercent?: number };
	image?: { format?: string; url?: string; content?: string };
	timeoutMs?: number;
}) {
	const cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pi-quiz-bridge-typed-"));
	const pending = waitForObsidianAnswer({
		cwd,
		sessionId: "typed-session",
		callId: "typed-call",
		question: "Typed question?",
		type: args.type as any,
		options: args.options ?? [{ label: "A", value: "a" }, { label: "B", value: "b" }, { label: "C", value: "c" }],
		multiSelect: false,
		matchLeft: args.matchLeft,
		matchRight: args.matchRight,
		clozeText: args.clozeText,
		blanks: args.blanks,
		numeric: args.numeric,
		image: args.image,
		timeoutMs: args.timeoutMs ?? 1000,
	});
	const requestDirectory = path.join(bridgeDirectory(cwd), "requests");
	for (let i = 0; i < 50; i++) {
		const files = await fs.readdir(requestDirectory).catch(() => []);
		const requestFile = files.find((file) => file.endsWith(".json"));
		if (requestFile) {
			const question = JSON.parse(await fs.readFile(path.join(requestDirectory, requestFile), "utf8")) as BridgeQuestion;
			return { cwd, pending, question };
		}
		await new Promise((resolve) => setTimeout(resolve, 10));
	}
	throw new Error("Pi did not publish the quiz request");
}

test("order: the request carries type and an ordered permutation is accepted, a non-permutation is rejected", async () => {
	const good = await typedFixture({ type: "order" });
	try {
		assert.equal(good.question.type, "order");
		await publishObsidianAnswer(good.cwd, {
			protocol: 1, requestId: good.question.requestId, sessionId: good.question.sessionId,
			callId: good.question.callId, status: "answered", values: ["c", "a", "b"], createdAt: Date.now(),
		});
		const outcome = await good.pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") assert.deepEqual(outcome.values, ["c", "a", "b"]);
	} finally { await fs.rm(good.cwd, { recursive: true, force: true }); }

	const bad = await typedFixture({ type: "order" });
	try {
		await publishObsidianAnswer(bad.cwd, {
			protocol: 1, requestId: bad.question.requestId, sessionId: bad.question.sessionId,
			callId: bad.question.callId, status: "answered", values: ["a", "b"], createdAt: Date.now(),
		});
		assert.equal((await bad.pending).status, "unavailable");
	} finally { await fs.rm(bad.cwd, { recursive: true, force: true }); }
});

test("match: the request carries both sides and a valid mapping is parsed back, an invalid one is rejected", async () => {
	const { cwd, pending, question } = await typedFixture({
		type: "match",
		options: [],
		matchLeft: [{ label: "Term A", value: "ta" }, { label: "Term B", value: "tb" }],
		matchRight: [{ label: "Def 1", value: "d1" }, { label: "Def 2", value: "d2" }],
	});
	try {
		assert.equal(question.type, "match");
		assert.deepEqual(question.matchLeft?.map((m) => m.value), ["ta", "tb"]);
		await publishObsidianAnswer(cwd, {
			protocol: 1, requestId: question.requestId, sessionId: question.sessionId,
			callId: question.callId, status: "answered", mapping: { ta: "d2", tb: "d1" }, createdAt: Date.now(),
		});
		const outcome = await pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") assert.deepEqual(outcome.mapping, { ta: "d2", tb: "d1" });
	} finally { await fs.rm(cwd, { recursive: true, force: true }); }

	const bad = await typedFixture({
		type: "match",
		options: [],
		matchLeft: [{ label: "Term A", value: "ta" }],
		matchRight: [{ label: "Def 1", value: "d1" }, { label: "Def 2", value: "d2" }],
	});
	try {
		await publishObsidianAnswer(bad.cwd, {
			protocol: 1, requestId: bad.question.requestId, sessionId: bad.question.sessionId,
			callId: bad.question.callId, status: "answered", mapping: { ta: "nope" }, createdAt: Date.now(),
		});
		assert.equal((await bad.pending).status, "unavailable");
	} finally { await fs.rm(bad.cwd, { recursive: true, force: true }); }
});

test("cloze: per-blank answers are parsed back and blanks never carry the correct value in the request", async () => {
	const { cwd, pending, question } = await typedFixture({
		type: "cloze",
		options: [],
		clozeText: "The capital of {{1}} is {{2}}.",
		blanks: [
			{ id: "1", options: [{ label: "France", value: "fr" }, { label: "Spain", value: "es" }] },
			{ id: "2", options: [{ label: "Paris", value: "paris" }, { label: "Madrid", value: "madrid" }] },
		],
	});
	try {
		assert.equal(question.type, "cloze");
		assert.equal(question.clozeText, "The capital of {{1}} is {{2}}.");
		for (const blank of question.blanks ?? []) {
			assert.ok(!("correctValue" in blank), "the request must not leak per-blank answers");
		}
		await publishObsidianAnswer(cwd, {
			protocol: 1, requestId: question.requestId, sessionId: question.sessionId,
			callId: question.callId, status: "answered", clozeAnswers: { "1": "fr", "2": "madrid" }, createdAt: Date.now(),
		});
		const outcome = await pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") assert.deepEqual(outcome.clozeAnswers, { "1": "fr", "2": "madrid" });
	} finally { await fs.rm(cwd, { recursive: true, force: true }); }

	const bad = await typedFixture({
		type: "cloze",
		options: [],
		clozeText: "{{1}}",
		blanks: [{ id: "1", options: [{ label: "A", value: "a" }, { label: "B", value: "b" }] }],
	});
	try {
		await publishObsidianAnswer(bad.cwd, {
			protocol: 1, requestId: bad.question.requestId, sessionId: bad.question.sessionId,
			callId: bad.question.callId, status: "answered", clozeAnswers: { "1": "zzz" }, createdAt: Date.now(),
		});
		assert.equal((await bad.pending).status, "unavailable");
	} finally { await fs.rm(bad.cwd, { recursive: true, force: true }); }
});

test("numeric and diagram: numeric answers and image payloads round-trip through the request", async () => {
	const numeric = await typedFixture({ type: "numeric", options: [], numeric: { tolerance: 0.5, tolerancePercent: 2 } });
	try {
		assert.equal(numeric.question.type, "numeric");
		assert.deepEqual(numeric.question.numeric, { tolerance: 0.5, tolerancePercent: 2 });
		await publishObsidianAnswer(numeric.cwd, {
			protocol: 1, requestId: numeric.question.requestId, sessionId: numeric.question.sessionId,
			callId: numeric.question.callId, status: "answered", number: 41.9, createdAt: Date.now(),
		});
		const outcome = await numeric.pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") assert.equal(outcome.number, 41.9);
	} finally { await fs.rm(numeric.cwd, { recursive: true, force: true }); }

	const badNumeric = await typedFixture({ type: "numeric", options: [] });
	try {
		await publishObsidianAnswer(badNumeric.cwd, {
			protocol: 1, requestId: badNumeric.question.requestId, sessionId: badNumeric.question.sessionId,
			callId: badNumeric.question.callId, status: "answered", values: ["a"], createdAt: Date.now(),
		});
		assert.equal((await badNumeric.pending).status, "unavailable");
	} finally { await fs.rm(badNumeric.cwd, { recursive: true, force: true }); }

	const diagram = await typedFixture({
		type: "diagram",
		image: { format: "svg", content: "<svg xmlns=\"http://www.w3.org/2000/svg\"></svg>" },
	});
	try {
		assert.equal(diagram.question.type, "diagram");
		assert.equal(diagram.question.image?.format, "svg");
		await publishObsidianAnswer(diagram.cwd, {
			protocol: 1, requestId: diagram.question.requestId, sessionId: diagram.question.sessionId,
			callId: diagram.question.callId, status: "answered", values: ["a"], createdAt: Date.now(),
		});
		const outcome = await diagram.pending;
		assert.equal(outcome.status, "answered");
		if (outcome.status === "answered") assert.deepEqual(outcome.values, ["a"]);
	} finally { await fs.rm(diagram.cwd, { recursive: true, force: true }); }
});

test("an acknowledgement must match request, session, and call identity", async () => {
	const cwd = await fs.mkdtemp(path.join(os.tmpdir(), "pi-quiz-bridge-ack-"));
	try {
		const identity = { protocol: 1 as const, requestId: "00000000-0000-4000-8000-000000000001", sessionId: "s1", callId: "c1" };
		const ackDirectory = path.join(bridgeDirectory(cwd), "acks");
		await fs.mkdir(ackDirectory, { recursive: true });
		const ackPath = path.join(ackDirectory, `${identity.requestId}.json`);
		await fs.writeFile(ackPath, JSON.stringify({ ...identity, sessionId: "other", status: "displayed" }));
		const pending = waitForObsidianAck({ cwd, identity, timeoutMs: 400 });
		setTimeout(() => void fs.writeFile(ackPath, JSON.stringify({ ...identity, status: "displayed", createdAt: Date.now() })), 100);
		assert.equal(await pending, true);
	} finally { await fs.rm(cwd, { recursive: true, force: true }); }
});
