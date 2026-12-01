# Tâches — fiabiliser le workflow `teach`

## Contexte

Dans `S7/AlgorithmiqueParallele/sessions/revision_CHAP_1_2_END.md`, l’agent a plusieurs fois annoncé une question de vérification en texte, puis attendu que l’apprenant lui rappelle d’appeler `quiz`. Le premier quiz du Probe a montré que la règle explicite de fin de nœud ne couvrait pas assez clairement le sondage initial. Le journal montre aussi un `reasoning_probe` déclenché après l’approbation du Plan, alors que le skill le place avant celui-ci.

## Tâches

- [x] **Rendre l’appel du quiz de diagnostic et de fin de nœud explicite et obligatoire** dans `.pi/skills/teach/SKILL.md` et `.pi/extensions/quiz.ts`.
  - En Phase 1a, appeler le tool `quiz` directement dans le même tour où chaque question diagnostique est posée; le tool lui-même présente la question. Ne pas la poser d’abord en texte libre ni annoncer un quiz futur.
  - À l’étape `### Vérification`, appeler le tool `quiz` directement dans le même tour où cette vérification est demandée; ne pas se contenter d’annoncer « je lance le quiz » ou de poser la question en texte libre.
  - Ne pas interpréter une question comme posée ni poursuivre le sondage ou le nœud avant réception du résultat. Un quiz annulé, expiré ou indisponible ne fournit aucune preuve diagnostique.
  - Conserver la règle selon laquelle toute question à réponse déterminée pendant l’enseignement, y compris une question socratique, relève de `quiz`.

- [x] **Replacer et clarifier le déclenchement de `reasoning_probe`** dans `.pi/skills/teach/SKILL.md`.
  - L’utiliser de façon sélective pendant le Probe, après le sondage diagnostique par quiz et avant la construction du Plan, lorsque certains raisonnements nécessitent une réponse développée.
  - Ne pas attendre l’approbation du Plan pour lancer cette vérification et ne pas l’utiliser comme quiz de fin de nœud pendant l’enseignement.
  - Après la réponse, analyser explicitement le raisonnement avant de construire et présenter le Plan.

- [x] **Préserver les usages distincts de `ask_user_question`** dans les consignes du workflow.
  - Pendant le Probe, recueillir l’objectif d’apprentissage de l’apprenant.
  - À la fin de la séance, recueillir en texte libre tous les thèmes qui lui paraissent opaques.
  - Ne pas confondre ces questions ouvertes sans réponse correcte avec `reasoning_probe` ou les quiz notés.

## Critères d’acceptation

- Chaque question diagnostique à réponse connue et chaque vérification de fin de nœud passent par un véritable appel `quiz`; l’agent attend son résultat avant d’interpréter ou de poursuivre.
- Le `reasoning_probe` est facultatif et ciblé, mais son emplacement est sans ambiguïté : après les quiz diagnostiques et avant le Plan.
- Les questions sur l’objectif et sur les thèmes opaques restent affectées respectivement au début du Probe et à la fin de la séance.
- Les consignes ne suggèrent plus qu’une annonce textuelle (« je lance le quiz ») équivaut à l’exécution de l’outil.
