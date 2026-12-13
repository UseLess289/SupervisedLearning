# Prototype Pi ↔ Obsidian pour les quiz actifs

Le plugin Obsidian `quizblock` et les plugins Pi pour Obsidian examinés ne renvoient pas une sélection à un appel `quiz` déjà suspendu dans la session Pi CLI active. Les plugins Pi connus démarrent leur propre processus/RPC ; leur envoyer un message ne reprend donc pas l'appel d'outil original.

## Protocole local

- Pi écrit une question JSON éphémère sous `.obsidian/plugins/pi-quiz-bridge/bridge/requests/<requestId>.json`.
- Le plugin lit ces demandes dans le coffre, ouvre son panneau de quiz et affiche les choix.
- Le choix, l'annulation, la note et la confiance facultative (`sûr`, `hésitant`, `deviné`) sont écrits dans `responses/<requestId>.json`.
- Pi seul note une réponse, puis écrit verdict, choix retenus, bonne réponse, note/confiance et explication dans `feedback/<requestId>.json`. Obsidian met à jour la carte déjà affichée, rend le Markdown/LaTeX via les APIs Obsidian, puis accuse réception dans `acks/<requestId>.json`.
- `requestId` (UUID aléatoire), `sessionId` (instance active de l'extension) et `callId` (ID fourni à l'appel d'outil Pi) doivent correspondre à la réponse, au feedback et à l'accusé.
- Le protocole ne démarre aucun listener réseau et ne communique que par le dossier local du coffre. Les fichiers sont supprimés après l'accusé ou l'expiration du délai d'accusé.
- La requête expire après quatre minutes par défaut (`PI_OBSIDIAN_QUIZ_TIMEOUT_MS` permet de régler la durée, plafonnée à quinze minutes). Annulation, « Je ne sais pas » et expiration sont des états distincts ; aucun n'est noté comme réponse fausse. Une déconnexion n'empêche pas Pi de terminer.

## Essai manuel

Le plugin est installé et déclaré activé dans la configuration du coffre ; Obsidian doit être rechargé pour le charger. Le routage de l'outil Pi reste volontairement opt-in afin de conserver l'interface TUI habituelle :

```sh
PI_OBSIDIAN_QUIZ=1 pi
```

Dans cette nouvelle instance Pi, demander un quiz. Obsidian ouvre alors le panneau « Pi quiz » ; choisir une option, ajouter éventuellement note et confiance, puis valider. Pi doit noter la réponse et le panneau doit montrer le verdict, la bonne réponse et l'explication dans la même carte. La carte reste dans Obsidian pendant que Pi attend la sélection ; le terminal ne devient pas le sélecteur de ce quiz. Laisser l'option désactivée conserve le parcours interactif TUI.

Le panneau accepte les choix uniques ou multiples, « Je ne sais pas », l'annulation, une note facultative et un signal de confiance.

## Tests

Depuis la racine du coffre :

```sh
node --experimental-strip-types --test .pi/tests/*.test.ts
node --check .obsidian/plugins/pi-quiz-bridge/main.js
```

Les tests couvrent la corrélation session/appel, une valeur invalide, annulation, expiration/déconnexion et interruption Pi. Le parcours manuel dans l'interface Obsidian reste le contrôle visuel final.
