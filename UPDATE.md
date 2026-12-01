# Learning system — implementation plan (v2)

> **Status: implemented 2026-12-01.** All five sections below are done and the full
> test suite passes (`node --experimental-strip-types --test .pi/tests/*.test.ts`,
> 75/75). New files: `.pi/extensions/fsrs.ts`, `.pi/extensions/anki.ts`,
> `.pi/extensions/calendar.ts`, `.pi/lib/fsrs-scheduler.ts`, `.pi/lib/fsrs-index.ts`,
> `.pi/lib/anki-bridge.ts`, `.pi/lib/calendar-bridge.ts`, extended `quiz.ts` /
> `quiz-grading.ts` / `quiz-bridge.ts` (six quiz types) and the pi-quiz-bridge
> plugin renderers. FSRS state lives in `S7/<Subject>/.fsrs-index.json`.

Full rewrite of this file. This is the agreed plan for the next iteration of the
`pi` + Obsidian learning setup. Decisions below were locked with the owner on
2026-12-01. Style follows `tasks.md`: features, files, acceptance criteria.

## Manual prerequisites (completed 2026-12-01)

- Google Cloud: Calendar API enabled, desktop OAuth client created
  ("Use this client for an AI-powered agent" ticked), owner added as test user,
  scope `https://www.googleapis.com/auth/calendar.events`.
- Credentials at `~/.config/pi-mcp/client_secret_*.json` (outside the git repo;
  `learn/.gitignore` also ignores `.config` as a second layer).
- Calendar MCP: `@cocal/google-calendar-mcp` via `npx`, wired in
  `learn/.pi/settings.json` (`mcpServers.google-calendar`), tools restricted with
  `ENABLED_TOOLS=create-event,list-events,list-calendars,search-events`.
- OAuth consent done once in browser; token at
  `~/.config/google-calendar-mcp/tokens.json` (Testing mode => re-run
  `npx -y @cocal/google-calendar-mcp auth` roughly every 7 days).
- AnkiMCP addon installed in Anki (code `124672614`); Anki must be open for cards.
- `pi-quiz-bridge` Obsidian plugin enabled; reload Obsidian after plugin changes.
- Note: `learn/.pi` is a nested git repo (origin: amosblomqvist/learn) — commit
  local changes there; consider re-pointing origin to your own fork.

## Guiding principles

- The `quiz` tool result is the **only** evidence that changes mastery state in
  `etat.md`. `reasoning_probe` (LLM-judged) never changes a status by itself.
- Deterministic grading wherever possible; LLM judging stays in its own tier.
- Everything stays local/offline except Anki (AnkiMCP, Anki must be open) and
  Google Calendar reminders.
- One pi extension per feature, libs in `.pi/lib/`, tests in `.pi/tests/`.

## 1. FSRS spaced repetition (card-level)

- **Engine**: `ts-fsrs` embedded directly in a new pi extension
  `.pi/extensions/fsrs.ts` — no MCP server, no extra process.
- **Granularity**: one FSRS state **per quiz block** (`quizBlockId`), not per
  concept. `etat.md` remains the coarse concept rollup.
- **State storage**: JSON index per subject, e.g.
  `S7/<Subject>/.fsrs-index.json` mapping
  `quizBlockId -> { stability, difficulty, reps, last_rating, next_review }`.
- **Rating derivation**: from the `quiz` tool result —
  `correct` -> good/easy (easy when confidence = sûr), `wrong` -> again/hard,
  `dontKnow` -> again (genuine gap). Confidence modulates but is never the
  sole evidence.
- **Session start**: `fsrs.ts` reads the index for the current subject and
  surfaces the **due review queue** (next_review <= today) before the probe
  starts, so reviews happen before new material.

### Files

- `.pi/extensions/fsrs.ts` (new)
- `.pi/lib/fsrs-scheduler.ts` (ts-fsrs wrapper), `.pi/lib/fsrs-index.ts` (JSON read/write)
- `.pi/tests/fsrs-scheduler.test.ts`, `.pi/tests/fsrs-index.test.ts`
- `S7/AGENTS.md`: session-start rule (due queue first)

### Acceptance criteria

- Every answered quiz block gets an FSRS state written to the index.
- Wrong / dontKnow reschedule sooner than correct; next_review advances.
- Next session on the same subject lists due blocks before the probe.
- `node --experimental-strip-types --test .pi/tests/fsrs-*.test.ts` passes.

## 2. Automatic Anki cards via AnkiMCP

- **Transport**: AnkiMCP **addon** (Anki add-on code `124672614`) — the agent
  creates cards and can run `review_session` directly in Anki. Anki must be
  open. STDIO server (`ankimcp/anki-mcp-server`) only as fallback.
- **Trigger**: **automatic at the end of every `teach` session** — the skill's
  end step picks the session's key concepts/quiz blocks and creates cards in a
  per-subject deck named `<Subject>`.
- **Card content**: short active-recall cards (recall, reasoning, distinctions,
  common misconceptions from `Erreurs de compréhension`, transfer examples) —
  never "recite a whole chapter" cards. Tag with subject/concept/card-type;
  reference the source quiz block.
- **Fallback**: when Anki is not open, export a stable TSV to
  `S7/<Subject>/approfondissement/anki-export-<date>.tsv` for manual import.

### Files

- `.pi/extensions/anki.ts` (new) + `.pi/lib/anki-bridge.ts`
- `.pi/skills/teach/SKILL.md`: end-of-session pipeline step
- `.pi/tests/anki-bridge.test.ts`

### Acceptance criteria

- End of a teach session produces cards in deck `<Subject>` when Anki is open.
- TSV fallback file is produced when Anki is closed.
- Cards are atomic (one fact/one question each) and tagged.

## 3. Six quiz question types

Single `quiz` tool extended with a `type` discriminator (no TypeBox unions for
payloads — runtime validation in `execute()` returns a self-correcting
`unavailable` error on mismatch):

| Type | Use for | Grading |
|---|---|---|
| `choice` (existing) | diagnostics/probe, recognition, code-output | exact value match |
| `order` | sequences, protocols, pipeline steps | exact permutation |
| `match` | terminology, definitions, vocabulary | exact mapping |
| `cloze` | fill-in-the-blank with per-blank dropdowns | per-blank exact |
| `numeric` | computations, derivations | value within tolerance range |
| `diagram` | spatial/diagram understanding (embed SVG from `visual-tools`) + options | exact value match |

**Invariants across all types**: `correctAnswer` keyed by stable value/id
(never position); automatic "I don't know" (distinct, never graded wrong);
required `explanation` revealed only after answering; nothing leaks in
`renderCall`; `concept` + `quizBlockId` attached to the result; shuffle
except when order is the tested skill; cancelled/expired/unavailable remain
non-diagnostic.

**Routing**: the tool description + `promptGuidelines` carry the
learning-goal -> type table ("use the simplest type that can grade the skill;
default to `choice`"), and `teach/SKILL.md` gets the same table per phase
(probe = always `choice`).

### Files

- `.pi/extensions/quiz.ts` (extend), `.pi/lib/quiz-grading.ts` (per-type graders)
- `.obsidian/plugins/pi-quiz-bridge/`: one renderer per type; bridge JSON gains a `type` field (requestId correlation / ack handshake unchanged)
- `.pi/skills/teach/SKILL.md`: question-type selection section
- `.pi/tests/`: one test per new grader

### Acceptance criteria

- Each of the six types grades deterministically and preserves
  dontKnow/confidence/explanation/concept/blockId.
- Obsidian panel renders each type; TUI path still works.
- Invalid type/params return a precise `unavailable` error the agent can retry from.

## 4. Google Calendar review reminders

- **Target**: Google Calendar (Linux host; Apple Calendar not available).
  Via a Google Calendar MCP server.
- **What**: reminder events for quiz blocks whose `next_review` is due
  today or overdue, created at session start. Study-block events are out of
  scope for this iteration.
- **Control**: disabled with `PI_CALENDAR=0`.

### Files

- `.pi/extensions/calendar.ts` (new) + `.pi/lib/calendar-bridge.ts`
- MCP config for the Google Calendar server
- `.pi/tests/calendar-bridge.test.ts`

### Acceptance criteria

- Session start creates one reminder per due block (deduplicated — no
  duplicate events if the session restarts).
- `PI_CALENDAR=0` creates nothing.

## 5. Docs & rules updates

- `teach/SKILL.md`: question-type table + end-of-session pipeline
  (FSRS update -> Anki cards -> calendar reminders -> etat.md summary).
- `S7/AGENTS.md`: due-queue-first rule; reaffirm quiz-only status changes.
- `howto.md`: new env flags (`PI_OBSIDIAN_QUIZ=1`, `PI_CALENDAR=0`).

## Explicitly out of scope (this iteration)

- Obsidian MCP server (md-log already covers vault writes) — revisit later.
- srs-mcp / knowledge-graph-mcp as external servers — ts-fsrs embedded instead.
- LLM-graded free-text inside `quiz` — stays in `reasoning_probe`.
- Study-block calendar events.

## Verification

```sh
node --experimental-strip-types --test .pi/tests/*.test.ts
node --check .obsidian/plugins/pi-quiz-bridge/main.js
```

Manual check afterwards: one full teach session with `PI_OBSIDIAN_QUIZ=1`,
confirm FSRS index update, Anki cards (or TSV fallback), calendar reminders,
and the etat.md summary.
