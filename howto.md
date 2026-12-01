# How to learn

run pi with 
tmux new -A -s pi 'pi'
tmux new-session -s pi-quiz-test 'env PI_OBSIDIAN_QUIZ=1 pi'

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
