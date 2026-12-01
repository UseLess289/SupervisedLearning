# How to learn

run pi with
tmux new-session -s pi-quiz-test 'env PI_OBSIDIAN_QUIZ=1 pi'

## Env flags

- `PI_OBSIDIAN_QUIZ=1` — route quiz questions through the Obsidian pi-quiz-bridge panel (TUI stays the default without it). `PI_OBSIDIAN_QUIZ_TIMEOUT_MS` sets the answer timeout (default 4 min, max 15 min).
- `PI_CALENDAR=0` — disable the automatic Google Calendar reminders for FSRS-due quiz blocks (enabled by default at session start).
- `GOOGLE_OAUTH_CREDENTIALS` — path to the Google OAuth client secret; exported in `~/.zshrc`, used by the calendar MCP server and its `auth` command (`npx -y @cocal/google-calendar-mcp auth` writes `~/.config/google-calendar-mcp/tokens.json`).
- `PI_ANKI_URL` — optional override for the Anki endpoint. By default the bridge auto-detects the AnkiMCP addon's MCP server (`http://127.0.0.1:3141`) and classic AnkiConnect (`http://127.0.0.1:8765`).
- `PI_ANKI_DECK_ROOT` — parent deck for all subject decks (default `Cours`, so cards go to `Cours::<Subject>`).

A new Pi process/session under tmux has its own md-log state. After every new Pi session, link an existing note again with `/md-log <path>` **before** sending the learning prompt; do not assume the previous process's link carries over. Obsidian quizzes can still appear and work even when md-log is not linked, but the session text and answers will not be written to the note.

create a new file in the obsidian vault

run :
/md-log S7/SystemeGestionBaseDonnee/sessions/test.md
this should return something like "Linked :..."

then put your prompt in pi
exemple :
Use the teach skill so I can get a solid introduction to the ARP protocol. The main goal is to be able to understand the content of the Ethernet packets sent.

To turn a pdf into text (dosnt process the images) :
for f in *.pdf; do pdftotext -layout "$f" "${f%.pdf}.md"; done
