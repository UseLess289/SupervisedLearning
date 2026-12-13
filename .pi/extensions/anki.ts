/**
 * anki — automatic Anki cards via the AnkiMCP addon. The endpoint is
 * auto-detected (AnkiMCP MCP HTTP server on http://127.0.0.1:3141, classic
 * AnkiConnect on http://127.0.0.1:8765; PI_ANKI_URL forces a specific one).
 * Localhost-only. The basic note model is auto-detected (locale-independent).
 * When Anki is open, cards land in the hierarchical per-subject deck
 * `Cours::<Subject>` (parent deck overridable with PI_ANKI_DECK_ROOT), created
 * on demand; when Anki is closed, a stable TSV fallback is written to
 * S7/<Subject>/approfondissement/anki-export-<date>.tsv.
 *
 * Tool:
 *   anki_create_cards { subject, cards: [{front, back, tags?, quizBlockId?}] }
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "@sinclair/typebox";
import { createCards } from "../lib/anki-bridge.ts";

const CardSchema = Type.Object({
	front: Type.String({
		description: "Card front: one atomic question or prompt (one fact / one question per card).",
	}),
	back: Type.String({
		description: "Card back: the concise answer.",
	}),
	tags: Type.Optional(
		Type.Array(Type.String(), {
			description: 'Card-type tags, e.g. ["recall"], ["reasoning"], ["distinction"], ["misconception"], ["transfer"]. The subject name is always added automatically.',
		}),
	),
	quizBlockId: Type.Optional(
		Type.String({
			description: "Optional source quizBlockId; added as a `quiz:<id>` tag referencing the originating quiz block.",
		}),
	),
});

const AnkiCreateCardsParams = Type.Object({
	subject: Type.String({
		description: 'Subject name, e.g. "AlgorithmiqueParallele" or "S7/AlgorithmiqueParallele". Cards go to the Anki deck "Cours::<Subject>" (parent deck "Cours" overridable via PI_ANKI_DECK_ROOT).',
	}),
	cards: Type.Array(CardSchema, {
		description: "Atomic active-recall cards built from the session's key concepts/quiz blocks. Never whole-chapter recitation cards.",
	}),
});

export default function anki(pi: ExtensionAPI) {
	pi.registerTool({
		name: "anki_create_cards",
		label: "Create Anki cards",
		description:
			"Create atomic active-recall cards in Anki (deck = \"Cours::<Subject>\", created on demand) via the local AnkiMCP addon endpoint, auto-detected (MCP server on :3141 or AnkiConnect on :8765; PI_ANKI_URL forces one). The note model is auto-detected. When Anki is not open, writes a TSV fallback to S7/<Subject>/approfondissement/anki-export-<date>.tsv for manual import instead. Each card must be one fact or one question — never a whole chapter. Returns the mode used, the deck/file, how many cards were created, and any per-card errors.",
		promptGuidelines: [
			"At the end of every teach session, build atomic active-recall cards from the session's key concepts and quiz blocks, then call anki_create_cards with subject = the current subject; cards land in the deck \"Cours::<Subject>\".",
			"Every card must be atomic: one fact, one question, one distinction, or one common misconception per card. Never create 'recite a whole chapter' cards.",
			"Tag cards with their card type (recall, reasoning, distinction, misconception, transfer) and pass quizBlockId when the card comes from a quiz block.",
			"If the result mode is \"tsv\", tell the learner Anki was closed and where the TSV fallback was written.",
		],
		parameters: AnkiCreateCardsParams,
		async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
			const result = await createCards(
				{ subject: params.subject, cards: params.cards },
				{ vaultRoot: ctx.cwd },
			);
			const lines = [
				result.mode === "anki"
					? `Created ${result.created} Anki card(s) in deck "${result.deck}".`
					: `Anki is not open: wrote ${result.created} card(s) to TSV fallback ${result.file} (deck "${result.deck}"). Import it manually into Anki.`,
			];
			for (const error of result.errors) lines.push(`Error: ${error}`);
			return {
				content: [{ type: "text" as const, text: lines.join("\n") }],
				details: result,
			};
		},
	});
}
