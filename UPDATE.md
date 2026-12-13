# Learning system — improvement roadmap

> **Status: Phase 1 implemented; live-session verification pending.** Phases 2
> and 3 remain planned. This roadmap supersedes the earlier implementation plan.
> Existing capabilities (teaching, quizzes, FSRS, Anki, calendar reminders and
> session logging) are the baseline; the work below addresses gaps found while
> reviewing how those pieces interact.

## Guiding principles

- Fix learning-state correctness before adding more views or integrations.
- Keep the current `teach` workflow for learning course foundations. Add an
  explicit exercise-solving workflow rather than making every lesson an
  exercise session.
- Course sources remain authoritative. Prefer local TDs and annales; label
  verified web material and synthetic exercises clearly when used.
- Only submitted `quiz` results change mastery status or FSRS state. A free-text
  explanation or a learner saying “I understand” is not equivalent evidence.
- Treat graphs and charts as generated views, not additional sources of truth.

## Phase 1 — Make FSRS reviews reliable

**Goal:** A scheduled review updates the learning item that was due, is logged
against the right concept, and leads to a useful future reminder.

### Work

- **Separate card identity from quiz-attempt identity.** A Pi tool-call ID
  identifies one quiz attempt, not the learning item being reviewed. Give each
  FSRS learning target a stable ID and associate each attempt with that ID.
  Answering a due review must update the due card rather than create a new card
  and leave the old one due forever.
- **Keep an outcome history.** Store each attempt separately from the current
  FSRS scheduling state, including timestamp, stable card ID, concept, quiz
  type, correctness, “I don't know” and confidence. This preserves the evidence
  needed for future reporting without overloading the scheduling index.
- **Specify same-day due behaviour.** Decide whether a review is due at its
  exact timestamp or any time on its scheduled day, and whether short learning
  steps should be revisited later in the same session. Do not silently move all
  same-day FSRS dates to tomorrow; preserve the scheduler's intent.
- **Fix calendar source data.** At the end of a lesson, schedule from the
  earliest relevant future `next_review` across the subject's cards, not only
  from the queue of cards already due today. Keep reminders in the future,
  deduplicate or update them sensibly, and show the scheduled date in the
  session summary.
- **Allow pre-plan review concepts in session metadata.** Due reviews happen
  before the Plan populates the note's `concepts` frontmatter, while quiz-link
  indexing requires the reviewed concept to be present there. Add a validated,
  non-destructive way to include an exact syllabus concept before indexing a
  review. Never overwrite user-authored frontmatter.
- **Protect FSRS data.** Do not silently treat an unreadable or corrupt index
  as empty and then overwrite it. Report the problem and preserve a recoverable
  copy; add a schema version if migrations become necessary.

### Acceptance criteria

- Reviewing a due card updates that card's schedule; it does not leave the old
  card due or create an unrelated new card.
- A review made before the Plan can be linked to the exact syllabus concept in
  `etat.md`, without overwriting existing note metadata.
- A newly scheduled future review can produce a calendar reminder even when no
  cards are due at the end of the current session.
- Same-day reviews follow a documented and tested policy.
- Corrupt-index handling preserves the original data and surfaces a clear
  warning.
- Add integration tests for the full review → index → FSRS → calendar path.

## Phase 2 — Add an exercise-solving workflow

**Goal:** Support complex TD and exam problems that combine course concepts,
without weakening the existing foundations-first teaching workflow.

### Proposed workflow

1. Select an exercise from local TDs, annales or other subject sources first.
   If none is suitable, use verified web material or create a synthetic
   exercise; label which it is.
2. Ask the learner to make a meaningful attempt before showing a full solution.
3. Offer progressive hints, increasing in specificity, rather than jumping
   directly to the answer.
4. Explain the solution step by step, grounding course claims in the relevant
   source passage or page. Clearly distinguish any beyond-course material.
5. Debrief the reasoning: identify which concepts were combined and where an
   error occurred. Offer a targeted follow-up quiz or a changed-parameter
   variant when useful.

This may be a dedicated `solve-exercise` skill or an explicit mode of `teach`;
choose the smallest design that keeps the two workflows clear. Exercise
reasoning alone must not change mastery status: use submitted quizzes for that.

### Acceptance criteria

- The existing foundations-oriented `teach` flow remains available and
  unchanged by default.
- The exercise workflow prioritizes local TDs and annales when present.
- Hints can be requested progressively; a full solution is not revealed
  prematurely unless the learner asks for it.
- Every exercise is identified as course-sourced, web-sourced or synthetic,
  with appropriate grounding and citations.
- Follow-up checks use the existing quiz contract and mastery rules.

## Phase 3 — Improve usability and learning visibility

These features build on the reliable attempt history and stable card identity
from Phase 1. They should not delay Phase 1 or Phase 2.

### Small usability improvements

- Expand an acronym on its first appearance in a session, while retaining the
  course's technical term.
- Make Obsidian quiz cards more compact by reducing excess padding and vertical
  spacing without harming readability, feedback visibility or keyboard access.
- Continue preventing quiz answer clues through parallel option construction
  and balanced answer positions. Avoid a second model call solely to re-check
  options; consider only lightweight checks for obvious formatting asymmetry.

### Obsidian bridge for `ask_user_question`

- Add an Obsidian input path for open-text and preference questions, reusing
  the local bridge patterns where appropriate.
- Keep it separate from graded quizzes: no correct answer, score or quiz
  feedback. Preserve cancellation and multi-select behaviour.
- Test correlation, expiry, cancellation and reconnection independently of the
  quiz bridge.

### Progress report and knowledge graph

- Add a reporting command or view for correct-answer trends over time,
  confidence, review activity and attempt volume. Distinguish incorrect
  answers from “I don't know”; do not present raw accuracy as a complete
  measure of mastery or compare unlike question difficulty without caveats.
- Generate an Obsidian-style knowledge graph from explicit concept dependencies
  and existing `etat.md` / FSRS data. Highlight fragile, unseen and due
  concepts, and make the graph useful for deciding what to study next.
- Record prerequisite/dependency edges explicitly rather than inferring them
  anew each time. Keep the graph derived and read-only unless a separate,
  reviewed source of dependency data is introduced.

### Documentation

- Update the root `README.md` and `.pi/README.md` to describe the actual
  project, setup, current feature set and verification commands.
- Keep `howto.md` as the practical local runbook and document any new workflow
  or environment flags there.

### Acceptance criteria

- Reports are generated from recorded attempts and scheduling state, not
  reconstructed by reading complete session logs.
- Graph edges come from explicit, reviewable dependency data; graph status
  reflects the existing mastery and FSRS sources.
- The `ask_user_question` bridge never grades or changes mastery.
- Documentation matches the implemented tools and setup.

## Suggested order

1. **Phase 1:** implemented with automated regression and workflow tests. Verify
   one real Pi/Obsidian/Calendar session before considering it fully closed.
2. **Phase 2:** implement and validate the exercise-solving workflow.
3. **Phase 3:** ship the small usability changes, then the bridge and
   data-backed reporting/graph; refresh documentation alongside each release.

## Verification

```sh
node --experimental-strip-types --test .pi/tests/*.test.ts
node --check .obsidian/plugins/pi-quiz-bridge/main.js
```

In addition to unit tests, manually verify a complete session containing a due
review and new material: the due card is rescheduled, its concept is indexed,
the next future review date is reported and calendared, and existing session
metadata and FSRS history remain intact.
