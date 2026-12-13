import assert from "node:assert/strict";
import { test } from "node:test";
import reasoningProbe from "../extensions/reasoning-probe.ts";

function makeTool() {
	const tools = new Map<string, any>();
	reasoningProbe({ registerTool: (tool: any) => tools.set(tool.name, tool) } as any);
	return tools.get("reasoning_probe");
}

const params = {
	question: "Expliquez votre raisonnement.",
	details: "Justifiez chaque étape.",
	concept: "Invariant de boucle",
};

test("collects and preserves a long multiline reasoning response", async () => {
	const answer = "Première étape : initialiser l'invariant.\n\nDeuxième étape : le préserver à chaque itération.\nConclusion.";
	let editorTitle = "";
	const tool = makeTool();

	const response = await tool.execute("call-1", params, undefined, undefined, {
		hasUI: true,
		ui: { editor: async (title: string) => {
			editorTitle = title;
			return answer;
		} },
	});

	assert.match(editorTitle, /Expliquez votre raisonnement\./);
	assert.match(editorTitle, /Concept: Invariant de boucle/);
	assert.match(editorTitle, /Justifiez chaque étape\./);
	assert.equal(response.details.status, "answered");
	assert.equal(response.details.answer, answer);
	assert.ok(response.content[0].text.endsWith(answer));
});

test("returns a structured cancellation when the user closes the editor", async () => {
	const tool = makeTool();
	const response = await tool.execute("call-2", params, undefined, undefined, {
		hasUI: true,
		ui: { editor: async () => undefined },
	});

	assert.deepEqual(response.details, {
		status: "cancelled",
		question: params.question,
		context: params.details,
		concept: params.concept,
	});
	assert.match(response.content[0].text, /cancelled/i);
});

test("transmits the response and prompt metadata in the structured result for the agent", async () => {
	const answer = "Je commence par supposer P.\nPuis j'en déduis Q.";
	const tool = makeTool();
	const response = await tool.execute("call-3", params, undefined, undefined, {
		hasUI: true,
		ui: { editor: async () => answer },
	});

	assert.deepEqual(response.details, {
		status: "answered",
		question: params.question,
		context: params.details,
		concept: params.concept,
		answer,
	});
	assert.match(response.content[0].text, /Je commence par supposer P\.\nPuis j'en déduis Q\./);
	assert.equal("correct" in response.details, false);
	assert.equal("score" in response.details, false);
});
