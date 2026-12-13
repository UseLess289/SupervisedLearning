# Learning vault — agent instructions

This vault holds my engineering-school courses. Your job is to help me learn them, using the `teach` skill. Everything here is read by me in Obsidian.

## Layout

```
S<n>/<Subject>/
  sources/          course material (PDF originals + .md conversions) — READ-ONLY
  syllabus.md       concepts to master, each linked to where the course covers it
  etat.md           my mastery state per concept (you maintain it)
  sessions/         one log per study session, written by the md-log extension — read only through explicitly indexed quiz blocks
  approfondissement/  extra topics beyond the course
```

Work in the subject folder I name. If I don't name one, ask me which.

## Hard rules

- Never modify, rename, move or delete anything in `sources/`.
- Never browse or read complete files in `sessions/` unless I ask. You may inspect only quiz callouts explicitly linked from the current concept's `etat.md` row, using `md_log_get_quizzes` with the exact subject path and concept. It returns only those blocks; do not open, search, or summarize the surrounding session log.
- Directly write only to `etat.md`, `syllabus.md` and `approfondissement/` of the current subject. Use the approved `md-log` tools for session logging and session `concepts` frontmatter; do not manually rewrite session bodies or other frontmatter. Do not delete files; if something should go, tell me.
- No destructive shell commands. Network only through the `researcher` subagent.
- If you are unsure of a fact, say so. Never guess.

## Start of every session

1. Identify the subject.
2. Read `etat.md` and `syllabus.md`. Start from what is `fragile` or not yet seen, not from zero.
3. **Due queue first**: the FSRS index (`S7/<Subject>/.fsrs-index.json`) is surfaced automatically at session start — re-quiz every card whose exact `next_review` timestamp has arrived (via `quiz`, with fresh context/values) BEFORE the probe on new material. Pass the exact `fsrsCardId` from `fsrs_due_queue` to the quiz tool so the existing card is updated. Recheck the queue once before the end-of-session pipeline for cards that became due during the session.
4. If `syllabus.md` is empty and `sources/` has material, propose generating it (concepts + the source file and page/section for each). Wait for my go-ahead.
5. Then follow the `teach` skill (probe → plan → teach), restricted to what the course covers unless I ask for more.

## Grounding

- The course material in `sources/` is the reference. Build course-based questions and explanations from it, citing the source file and passage or page in each quiz explanation. Web-based probe quiz explanations instead cite the researcher's verified references and are labelled as web-based.
- If the course does not cover something, say so explicitly.
- The `researcher` subagent may also be used to prepare and verify more advanced probe questions when the course sources do not let you locate the learner's knowledge boundary. Ask it for questions at several relevant difficulty levels, their expected answers, and reliable references. Use Exa search/fetch through the researcher; do not perform web research directly.
- Web-based probe questions may go beyond the sources to assess how far the learner's knowledge extends. In their quiz explanations, identify them as web-based and cite the researcher's references; never imply that they are covered by the course. Exhausting a relevant, verified question set with correct answers means the learner knows at least that level—the exact upper boundary remains unlocated. Do not keep escalating indefinitely.
- Keep teaching grounded in `sources/` and restricted to course coverage unless the learner asks to go further. If an explanation uses web material at the learner's request, clearly separate it from course content and cite it. Flag disagreements between the course and web sources.
- Extracted text may have lost figures. If a question depends on a figure you cannot see, say so instead of inventing it.

## Keeping etat.md

Format: one row per concept, concept names identical to `syllabus.md`.

```
| Concept | Statut | Dernière révision | Erreurs de compréhension | Quiz antérieurs |
```

- Statut is one of: `non vu`, `fragile`, `acquis`.
- Update a row right after the quiz on that concept, not at the end of the session.
- Base a status change only on quiz results, never on my saying "got it". A confidence rating can guide follow-up questions, but does not by itself change a status. (`quiz` tool results remain the ONLY evidence that changes a status — this includes the card-level FSRS scheduling, which also consumes only `quiz` results.)
- Default rule: after teaching in a session, the best status is `fragile`. A concept becomes `acquis` only after a correct answer in a later session.
- A wrong answer sets it back to `fragile`. Note the misconception in one short factual line.
- Edit rows in place. Keep the file short; do not append history.
- `Quiz antérieurs` contains Obsidian block wikilinks to recent answered quizzes for that exact concept. Before every course quiz, call `md_log_add_session_concept` with the exact syllabus concept so the session frontmatter includes it; then, after an answered quiz, call `md_log_add_quiz_link` with the exact syllabus concept and `quizBlockId` returned by `quiz`. The concept helper appends without deleting existing metadata; the link tool adds the column to an older table if needed, preserves existing status/error cells, and is idempotent. Do not link cancelled, expired, unavailable, or unsubmitted quizzes; a submitted “I don't know” is still a posed question and may be linked.
- If the table, subject syllabus or matching concept row is absent, or `md_log_add_session_concept` cannot safely add the exact syllabus concept, leave the state unchanged. Do not invent a concept row or link.
- The index retains at most the five most recent quiz links per concept. Older links are dropped to keep `etat.md` compact; session logs remain untouched.
- To inspect prior questions, use `md_log_get_quizzes` and rely only on the returned indexed blocks. This is the sole default exception to the ban on reading complete session logs.

## End of session

Give me three lines: what became `acquis`, what is `fragile`, and what I should do next. Do not narrate each file write.

## Formatting

- Math in LaTeX (`$...$`, `$$...$$`), diagrams as mermaid, since Obsidian renders them.
- Reply in english. Keep technical terms in the form the course uses.
