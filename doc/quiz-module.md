# Module de quiz Pi ↔ Obsidian

Cette documentation décrit les outils de sondage de Pi présents dans ce coffre : l’outil `quiz` et son pont local facultatif vers le plugin Obsidian `pi-quiz-bridge`, ainsi que l’outil distinct `reasoning_probe` de réponse libre en terminal. Elle couvre aussi leur journalisation facultative par `md-log` et l’index des quiz antérieurs.

## Vue d’ensemble

Un quiz est une question à choix avec une réponse connue de Pi. L’outil accepte un choix unique ou plusieurs choix, ajoute lui-même l’option « Je ne sais pas », note la sélection et retourne une correction. Avec `PI_OBSIDIAN_QUIZ=1`, l’utilisateur répond dans une carte Obsidian plutôt que dans l’interface interactive du terminal Pi.

`reasoning_probe` est un outil séparé du quiz : après les quiz, il recueille en terminal une réponse libre pour un sondage plus approfondi, avant le Plan. Il ne note pas la réponse; l’agent l’analyse. La collecte finale des thèmes que l’utilisateur trouve opaques se fait ensuite en terminal avec `ask_user_question`. Le sondage `reasoning_probe` n’est ni un mode du quiz ni une fonctionnalité Obsidian.

### Flux d’usage

1. L’agent propose les quiz et Pi les exécute avec le contrat de notation décrit ci-dessous; ils peuvent utiliser le pont Obsidian s’il est activé.
2. Après les quiz, l’agent peut utiliser `reasoning_probe` pour recueillir en terminal une réponse libre de sondage avancé. L’outil Pi recueille seulement cette réponse : il n’en calcule pas de note ni de verdict. L’agent analyse ensuite le raisonnement.
3. En fin de séance, `ask_user_question` recueille en terminal les thèmes que l’utilisateur trouve encore opaques.
4. Ces éléments précèdent le Plan d’apprentissage; `reasoning_probe` n’est pas un mode de réponse supplémentaire du quiz.

```mermaid
sequenceDiagram
    participant P as Pi — outil quiz
    participant B as Bridge local — fichiers du coffre
    participant O as Plugin Obsidian — panneau Pi quiz
    participant M as md-log — note liée (facultative)

    P->>B: publie requests/<id>.json
    B-->>O: le plugin détecte la demande
    O->>O: affiche question et choix dans une carte
    O->>B: écrit responses/<id>.json
    B-->>P: Pi reçoit la sélection
    P->>P: valide les valeurs et note la réponse
    P->>B: publie feedback/<id>.json
    B-->>O: le plugin met à jour la même carte
    O->>B: écrit acks/<id>.json
    B-->>P: accusé de réception ou expiration de son délai
    P->>M: tool_result complet, si une note md-log est liée
```

Les fichiers temporaires du pont sont sous `.obsidian/plugins/pi-quiz-bridge/bridge/`. La réponse est corrélée à une demande par `requestId`, `sessionId` et `callId`; une réponse d’une autre demande ou session n’est pas notée comme celle qui attend.

## Fichiers importants

| Fichier | Responsabilité |
| --- | --- |
| `.pi/extensions/quiz.ts` | Déclare l’outil Pi `quiz`, valide les options et la réponse attendue, choisit le mode Obsidian ou TUI, mélange les options, note les réponses, construit le résultat et affiche la correction dans Pi. |
| `.pi/extensions/reasoning-probe.ts` | Déclare l’outil Pi distinct `reasoning_probe` pour recueillir une réponse libre en terminal; l’analyse de cette réponse relève de l’agent, pas d’une notation de l’outil. |
| `.pi/lib/quiz-bridge.ts` | Protocole de fichiers JSON, validation des réponses, attente de réponse et d’accusé, publication de la correction et nettoyage des fichiers du pont. |
| `.pi/lib/quiz-grading.ts` | Note les sélections en comparaison d’ensembles exacts; « Je ne sais pas » donne un état non noté. |
| `.pi/lib/quiz-position.ts` | Mélange les choix et équilibre en mémoire les positions correctes des quiz à choix unique au cours d’une session. |
| `.pi/lib/quiz-identity.ts` | Dérive un ID de bloc Obsidian par tentative et résout séparément l’ID FSRS stable d’une carte. |
| `.pi/lib/quiz-log.ts` | Sérialise le résultat complet du quiz sous la forme d’un callout Markdown unique. |
| `.pi/lib/quiz-index.ts` | Ajoute de façon non destructive les concepts validés au frontmatter et valide/relit les liens de quiz indexés dans `etat.md`. |
| `.pi/extensions/md-log.ts` | Commandes `/md-log`, `/md-unlog`, gestion du statut, backfill et écriture des échanges quiz et `reasoning_probe`; expose les outils d’index et d’ajout de concept de séance. |
| `.obsidian/plugins/pi-quiz-bridge/main.js` | Plugin Obsidian : surveille les requêtes, ouvre la vue, collecte la réponse, affiche le feedback dans la carte initiale et écrit l’accusé. |
| `.obsidian/plugins/pi-quiz-bridge/manifest.json` | Identité, version, description et prérequis de plateforme du plugin local (`isDesktopOnly: true`). |
| `.obsidian/plugins/pi-quiz-bridge/styles.css` | Styles de la vue et des cartes. |
| `.obsidian/community-plugins.json` | Liste des plugins communautaires déclarés activés dans ce coffre; le fichier actuel contient `pi-quiz-bridge`. |
| `howto.md` | Commandes tmux et exemple de liaison d’une note de séance. |
| `.pi/tests/quiz-bridge.test.ts` | Tests du protocole, des identités, des états, de la carte et de la réception du feedback. |
| `.pi/tests/reasoning-probe.test.ts` | Tests de l’outil de sondage libre `reasoning_probe`. |
| `.pi/tests/quiz-position.test.ts` | Tests du mélange, de l’équilibrage, de `shuffle:false` et de la notation après permutation. |
| `.pi/tests/md-log.test.ts` | Tests du callout, du backfill, des métadonnées, des outils d’index et de leurs règles. |

## Prérequis et activation

1. Ouvrir dans Obsidian le coffre dont la racine est le répertoire de travail (`cwd`) de Pi. Le plugin consulte les fichiers du coffre relativement à cette racine.
2. Vérifier que `.obsidian/plugins/pi-quiz-bridge/` contient `main.js`, `manifest.json` et `styles.css`.
3. Dans Obsidian, activer les plugins communautaires si nécessaire, puis activer **Pi Quiz Bridge (prototype)** dans **Réglages → Plugins communautaires**. Le plugin est déclaré dans `.obsidian/community-plugins.json` dans l’état actuel du coffre.
4. Recharger Obsidian si le plugin vient d’être installé ou activé. Le manifeste indique un plugin réservé à Obsidian Desktop.
5. Lancer Pi dans une nouvelle instance avec `PI_OBSIDIAN_QUIZ=1` (voir la section suivante). Lorsqu’une demande arrive, le plugin ouvre le panneau **Pi quiz**. La commande Obsidian **Open active Pi quiz** permet aussi d’ouvrir cette vue.

Le panneau Obsidian et le terminal Pi sont deux interfaces différentes. En mode pont, la carte Obsidian est le sélecteur : le terminal Pi attend la réponse, puis affiche également le résultat de l’appel `quiz`. Sans `PI_OBSIDIAN_QUIZ=1`, Pi utilise son interface TUI habituelle; le panneau n’est alors pas le chemin de réponse de cet appel. Une demande active peut apparaître dans Obsidian même si aucune note `/md-log` n’est liée.

## Démarrer Pi sous tmux

Lancer les commandes depuis la racine du coffre. `howto.md` fournit le démarrage habituel et le démarrage opt-in pour les quiz Obsidian :

```sh
# Instance Pi habituelle
tmux new -A -s pi 'pi'

# Instance dédiée aux quiz Obsidian
tmux new-session -s pi-quiz-test 'env PI_OBSIDIAN_QUIZ=1 pi'
```

Le sélecteur Obsidian n’est utilisé que si la valeur de `PI_OBSIDIAN_QUIZ` est exactement `1`. Cette variable est l’environnement du processus Pi : pour la prendre en compte, il faut lancer une **nouvelle instance Pi** après l’avoir définie. Modifier l’environnement du shell ou d’une autre session tmux ne change pas une instance Pi déjà en cours.

Pour journaliser la séance, créer au préalable une note Markdown dans le coffre, puis, dans cette instance Pi, la lier avant d’envoyer le prompt d’apprentissage :

```text
/md-log S7/SystemeGestionBaseDonnee/sessions/test.md
```

Ce chemin d’exemple est celui de `howto.md`; la note cible doit déjà exister. Le prompt d’apprentissage peut être envoyé après la confirmation `Linked: ...`.

## Répondre à un quiz

### Dans le panneau Obsidian

La carte affiche la question, le contexte éventuel et les options dans l’ordre présenté par Pi.

- **Choix unique** : sélectionner un bouton radio, puis **Valider la réponse**.
- **Choix multiple** : cocher les cases voulues, puis **Valider la sélection**. La sélection doit contenir au moins une option.
- **Confiance** : choisir obligatoirement **sûr**, **hésitant** ou **deviné** avant une validation ou avant **Je ne sais pas**. Si le champ est vide, la validation est refusée et le contrôle de confiance est mis en évidence.
- **Note** : le champ de texte est facultatif; il peut contenir un raisonnement, une précision ou une hésitation.
- **Je ne sais pas** : soumet un état distinct sans sélection. Ce n’est ni une réponse fausse ni une tentative. Le niveau de confiance reste requis dans le panneau.
- **Annuler** : transmet l’annulation à Pi; aucune réponse n’est notée. La confiance n’est pas requise pour annuler.
- **Validation** : après soumission, la carte indique que Pi corrige, puis elle est mise à jour sur place avec le résultat, la sélection, la bonne réponse, la confiance, la note et l’explication disponibles. La carte de résultat reste visible.

Pour le multi-select, toutes les bonnes options et seulement celles-ci doivent être sélectionnées pour obtenir un résultat correct. Une sélection partielle ou contenant un distracteur est incorrecte.

### Dans l’interface TUI du terminal Pi

Lorsque le pont Obsidian n’est pas activé, le quiz se répond au clavier dans Pi : `↑`/`↓` puis `Entrée` pour choisir une option en choix unique; pour le choix multiple, `Espace` ou `Entrée` bascule l’option, puis naviguer jusqu’à `Submit` et appuyer sur `Entrée`. Il faut sélectionner au moins une option. `Esc` annule avant la réponse. Le choix `I don't know` est fourni automatiquement et est exclusif des choix normaux.

Dans les deux modes, `Tab` donne accès au champ **Note (optional)**. Dans le terminal, `Entrée` ou `Esc` depuis ce champ revient aux choix sans effacer la note; `Ctrl+J` ajoute une nouvelle ligne. En choix unique, le feedback apparaît après la sélection; en choix multiple, le bouton `Submit` termine la sélection. `Entrée` ou `Esc` ferme ensuite le feedback et rend la main à Pi.

La confiance est un contrôle distinct et requis par le panneau Obsidian pour valider ou répondre « Je ne sais pas ». Le TUI n’a pas de contrôle de confiance séparé : il offre seulement la note facultative. La confiance n’altère pas le résultat de notation.

## Contrat de l’outil `quiz`

L’appel demande une question unique, au moins deux options, une `correctAnswer` et une `explanation`. Chaque option comporte un `label`, éventuellement un `value` (par défaut, le label) et une `description` facultative. Les valeurs d’options doivent être distinctes; `correctAnswer` référence les valeurs, jamais les positions. Une valeur de bonne réponse inconnue rend le quiz indisponible plutôt que de noter silencieusement une mauvaise position.

`multiSelect: true` indique plusieurs bonnes réponses. La notation compare alors la sélection à l’ensemble exact des bonnes valeurs. `concept` est facultatif dans le schéma, mais pour un quiz de cours l’extension demande le nom exact du concept de `syllabus.md`. Une réponse libre de sondage avancé après les quiz relève désormais de l’outil distinct `reasoning_probe`, pas de `quiz`; les thèmes qui restent opaques sont recueillis à la fin avec `ask_user_question` en terminal.

Pi calcule la correction; le plugin affiche le feedback transmis par Pi et ne décide pas si la réponse est correcte. « Je ne sais pas », annulation, expiration et indisponibilité restent des états distincts d’une réponse fausse. Pour une révision FSRS, transmettre au quiz le `fsrsCardId` stable retourné par `fsrs_due_queue`; le nouveau quiz conserve son propre `quizBlockId` pour journaliser la tentative. Sans `fsrsCardId`, une nouvelle carte FSRS est créée à partir de l’ID de tentative.

`reasoning_probe` ne modifie pas ce contrat de quiz : il recueille une réponse libre en terminal sans notation automatique, puis l’agent l’analyse. Ce sondage ne passe pas par le pont ni l’interface Obsidian. Avant d’indexer un quiz de cours, `md_log_add_session_concept` ajoute sans suppression son concept exact au frontmatter `concepts` de la note liée; cela permet aussi d’indexer les révisions effectuées avant le Plan.

## Mélange et équilibre des choix

- Par défaut, les options sont mélangées (`shuffle` absent équivaut à `true`). `shuffle: false` conserve l’ordre fourni, utile si l’ordre a un sens (valeurs ordonnées, par exemple) ou si une option « Toutes/Aucune » doit rester en dernière position.
- Pour un choix unique mélangé, Pi place la bonne option dans l’une des positions les moins utilisées jusque-là pour une question ayant le même nombre d’options; les égalités sont départagées aléatoirement. Les distracteurs sont mélangés indépendamment.
- Les compteurs sont en mémoire, indépendants selon le nombre d’options et réinitialisés au démarrage/changement de session Pi. Il s’agit d’un équilibrage sur une série, pas d’une garantie de position pour une question isolée.
- Pour le multi-select, Pi applique un mélange Fisher–Yates indépendant; il n’y a pas de position unique à équilibrer.
- La bonne réponse est résolue après réordonnancement, et le résultat ainsi que le journal conservent les positions et libellés effectivement affichés.

## Délais, expiration et déconnexion

### Délai de sélection

`PI_OBSIDIAN_QUIZ_TIMEOUT_MS` configure le délai pendant lequel Pi attend une réponse Obsidian :

- valeur par défaut : `240000` ms (4 minutes);
- plafond : `900000` ms (15 minutes);
- seules les valeurs numériques finies et strictement positives sont retenues; une valeur absente, invalide ou non positive revient au défaut.

Exemple :

```sh
PI_OBSIDIAN_QUIZ=1 PI_OBSIDIAN_QUIZ_TIMEOUT_MS=300000 pi
```

L’expiration de sélection donne un résultat `expired` : aucune réponse n’est notée. Obsidian affiche **Quiz expiré — aucune réponse n’a été notée** si la demande est encore visible. Une indisponibilité du pont ou une réponse invalide donne un état `unavailable`, pas un résultat faux. Si Pi reçoit une annulation ou si son appel est interrompu, le résultat est `cancelled`. Une fermeture/déconnexion d’Obsidian qui empêche la réponse laisse normalement le quiz expirer; l’appel Pi ne reste pas en attente indéfiniment.

### Accusé de réception du feedback

Le délai d’accusé du feedback est distinct du délai de sélection et n’est pas contrôlé par `PI_OBSIDIAN_QUIZ_TIMEOUT_MS`. Après la réponse, Pi attend par défaut jusqu’à **5 secondes** que le plugin confirme l’affichage du feedback. Pour un quiz déjà expiré, cette attente est réduite à **1 seconde**. Si l’accusé n’arrive pas (Obsidian fermé, plugin déconnecté ou fichier inaccessible), Pi conserve et retourne tout de même son résultat de notation; il poursuit après l’attente bornée et nettoie les fichiers temporaires. Le plugin actualise la carte avant d’écrire cet accusé.

## Journal Markdown avec `md-log`

### Liaison et état

La commande est :

```text
/md-log <path>
```

Le chemin relatif est résolu depuis le `cwd` de Pi; un chemin absolu est également accepté. Le fichier Markdown doit exister : la commande ne crée ni la note ni ses répertoires. Une note vide est initialisée avec le frontmatter `matiere`, `date` et `concepts: []`. Pour une note déjà remplie, sa métadonnée et son contenu préexistants ne sont pas réécrits lors de la liaison; le backfill peut ensuite ajouter à la fin les éléments de la branche active. `md-log` écrit le texte utilisateur, le texte de l’assistant et les résultats d’outils Q/R pris en charge; les outils généraux comme `read`, `bash` ou `edit` ne sont pas recopiés.

Le lien et l’état du logger appartiennent au processus/extension Pi. Une entrée de session permet à l’extension de restaurer la liaison dans le contexte de session Pi restauré, mais une nouvelle instance ou session doit être reliée explicitement : refaire `/md-log <path>` avant le prompt d’apprentissage. `md_log_status` indique si une note est liée et active et retourne le chemin, sans en retourner le contenu. `/md-unlog` arrête la journalisation.

Si aucune note n’est liée, le quiz Obsidian peut toujours fonctionner : la réponse et la correction vont à Pi, mais le texte de séance et les résultats de quiz ne sont pas écrits dans une note. Le pont n’active pas automatiquement `md-log` et `md-log` n’active pas le pont.

### Écriture d’un quiz et backfill

Contrairement à `ask_user_question`, qui peut enregistrer sa question avant la réponse, `md-log` écrit un quiz **une seule fois après le résultat**. L’énoncé, le contexte, les choix dans leur ordre d’affichage, la réponse, le verdict, la bonne réponse, la confiance, la note et l’explication sont regroupés dans un callout Markdown unique, puis suivis de son block ID Obsidian. `reasoning_probe` est lui aussi consigné après sa réponse dans un callout distinct contenant l’exercice, le concept éventuel, le contexte et le texte libre. L’agent analyse cette réponse sans notation automatique.

Lorsqu’on lie une note après le début de la séance, `/md-log` effectue le backfill de la branche active de la session Pi : il apparie les appels et résultats d’outils et ajoute les quiz et exercices `reasoning_probe` au journal. Pour les quiz, il n’utilise pas l’ordre initial proposé par le modèle si Pi a réordonné les options. Une note liée séparément est nécessaire pour écrire le journal; l’absence de lien n’empêche ni le quiz ni l’exercice de raisonnement.

Les états sans réponse notée produisent un callout d’avertissement (annulé, expiré ou indisponible) sans ligne de bonne réponse ni explication, afin de ne pas révéler la correction d’une question non répondue. « Je ne sais pas » est une soumission explicite : le callout enregistre cette réponse sans la noter comme incorrecte, mais comprend la bonne réponse et l’explication.

Pour une note vide créée par `md-log`, l’outil `md_log_set_concepts` peut remplir le frontmatter `concepts` après approbation du plan. La commande `/md-log-concepts ["Concept"]` est également déclarée pour la mise à jour manuelle. Ces mécanismes ne réécrivent pas les métadonnées d’une note existante ou déjà éditée.

## Index anti-répétition des quiz

Pour les quiz de cours, passer `concept` avec le nom exact du concept dans le `syllabus.md` de la matière. L’extension produit un `quizBlockId` déterministe : `quiz-` suivi du SHA-256 de l’identifiant de l’appel Pi. Il identifie le callout précis dans la note, en direct comme lors du backfill.

Deux outils Pi fournis par `.pi/extensions/md-log.ts` gèrent l’index :

- `md_log_get_quizzes({ subjectPath, concept })` lit dans `etat.md` la ligne du concept exact, suit seulement les liens de la colonne `Quiz antérieurs` et retourne les callouts liés correspondants. Il ne lit pas les journaux de séance complets. `subjectPath` a la forme `S7/AlgorithmiqueParallele`.
- `md_log_add_quiz_link({ concept, blockId })` ajoute le lien du quiz terminé à la cellule `Quiz antérieurs` de la ligne correspondante d’`etat.md`. Si la colonne manque dans une ancienne table, elle est ajoutée. Un appel répété pour le même bloc est idempotent.

L’ajout vérifie que la note liée se trouve dans un dossier `sessions/`, que la matière contient `syllabus.md` et `etat.md`, que le concept est exactement présent dans le syllabus et dans le frontmatter `concepts` de la séance, que la ligne correspondante existe et que le block ID pointe vers un callout de ce concept avec un résultat soumis. La règle opérationnelle est d’appeler `md_log_get_quizzes` avant un quiz de cours et `md_log_add_quiz_link` après chaque quiz soumis.

Au plus **cinq liens les plus récents** sont conservés pour chaque concept dans `etat.md`; les ajouts gardent les cinq derniers liens de la cellule. L’index sert à éviter les répétitions récentes, pas à constituer l’historique exhaustif (les callouts, eux, restent dans les journaux).

Peuvent être indexés : une réponse notée correcte ou incorrecte, et une réponse soumise « Je ne sais pas ». Ne sont pas indexés : annulation, expiration, indisponibilité, quiz interrompu ou résultat sans soumission. En cas de concept/frontmatter/syllabus/ligne manquant, d’ID invalide, de callout absent ou de résultat ambigu/non soumis, l’outil refuse l’ajout au lieu d’inventer ou de modifier une entrée.

## Vérification et dépannage

Depuis la racine du coffre, les vérifications disponibles sont :

```sh
node --experimental-strip-types --test .pi/tests/*.test.ts
node --check .obsidian/plugins/pi-quiz-bridge/main.js
```

Les tests couvrent notamment la corrélation de réponse avec la session et l’appel actifs, les valeurs invalides, le choix multiple et sa notation exacte, « Je ne sais pas », annulation/expiration/interruption, la mise à jour de la même carte Obsidian, l’accusé du feedback, l’ordre effectivement affiché, la collecte et le backfill des réponses `reasoning_probe`, les block IDs et les règles de l’index.

| Symptôme | Vérifications |
| --- | --- |
| Le quiz n’apparaît pas dans Obsidian | Confirmer que le plugin `pi-quiz-bridge` est activé et chargé dans le même coffre, que ce coffre est ouvert, que Pi a été lancé depuis sa racine et que son environnement contient `PI_OBSIDIAN_QUIZ=1`. Relancer une nouvelle instance Pi après toute modification de l’environnement. |
| Le panneau indique qu’aucun quiz n’est actif | Cela est normal hors d’un appel `quiz` en cours : le panneau affiche les quiz actifs, pas une bibliothèque à rejouer. Utiliser **Open active Pi quiz** pour ouvrir la vue. |
| Le quiz est apparu dans le panneau mais expire | Vérifier qu’Obsidian reste ouvert, que le plugin est chargé et qu’une réponse est validée avant `expiresAt`; vérifier également le délai `PI_OBSIDIAN_QUIZ_TIMEOUT_MS` et son plafond de 15 minutes. |
| La validation Obsidian ne part pas | Pour une réponse normale, sélectionner au moins un choix; fournir aussi le niveau de confiance. Pour « Je ne sais pas », la confiance reste obligatoire. L’annulation n’a pas cette exigence. |
| Pi corrige mais la carte ne se met pas à jour | Vérifier le plugin et le coffre : l’attente d’accusé est distincte et bornée; Pi conserve son résultat même si Obsidian ne confirme pas l’affichage. |
| Le quiz fonctionne, mais rien n’est journalisé | Dans la même instance Pi, lier d’abord une note Markdown existante avec `/md-log <path>`. Vérifier ensuite `md_log_status`; le pont Obsidian ne lie pas de note automatiquement. |
| `md_log_add_quiz_link` refuse le quiz | Vérifier le nom exact du concept dans le syllabus, le frontmatter `concepts`, le dossier `sessions/`, l’existence de la ligne dans `etat.md`, et utiliser le `quizBlockId` du résultat soumis. Un résultat annulé, expiré ou indisponible ne peut pas être indexé. |

## Hypothèses et décisions de conception

Cette section distingue les propriétés que les sources vérifient des conditions d’usage supposées. Une hypothèse de configuration n’est pas automatiquement vérifiée au lancement du quiz.

| Sujet | Vérifié dans le code | Hypothèse ou condition d’usage |
| --- | --- | --- |
| Racine du coffre et `cwd` | Pi écrit le pont sous `ctx.cwd/.obsidian/plugins/pi-quiz-bridge/bridge`; les chemins relatifs `/md-log` et `subjectPath` sont résolus depuis `ctx.cwd`. Obsidian lit ces chemins depuis la racine de son coffre. | **La racine du vault doit être le `cwd` de Pi.** Si Pi est lancé ailleurs, le chemin attendu par Pi et celui lu par Obsidian ne coïncident pas. |
| Plugin et coffre | Le plugin est local au coffre, déclaré dans `.obsidian/community-plugins.json`, et le manifeste le marque Desktop uniquement. | **Le plugin doit être activé/chargé dans le même coffre que celui utilisé par Pi.** L’utilisateur doit garder Obsidian disponible pour saisir la réponse et voir le feedback. |
| Transport | Le code d’intégration échange les demandes, réponses, feedbacks et accusés par des fichiers JSON dans `.obsidian/plugins/pi-quiz-bridge/bridge/`; il ne crée pas de listener réseau ni d’appel réseau pour transporter ces données. Les écritures Pi sont atomiques. | **Le pont est supposé rester local au système de fichiers du coffre.** Cela ne garantit pas la confidentialité globale du processus Pi ou du fournisseur de modèle : le transport local ne prouve pas à lui seul comment Pi ou un modèle configuré traite le reste de la session. |
| Durée de vie | Les demandes ont une échéance, par défaut quatre minutes et au plus quinze minutes; les réponses sont validées contre l’identité et la période de validité. La vérification du pont Pi interroge les fichiers par intervalles de 150 ms; le plugin Obsidian les scrute toutes les 400 ms. | **L’interaction est limitée à un appel `quiz` actif.** La vue n’est pas un catalogue de quiz persistants à rejouer; une demande inactive ou expirée ne permet pas de répondre à un nouvel appel. |
| Liaison md-log | L’état `logFile` est conservé par l’extension et inscrit dans l’historique de session Pi; `/md-log` exige une note existante. Quiz et journalisation sont des mécanismes séparés. | **Il faut relier la note de séance séparément dans chaque nouvelle instance/session Pi utilisée pour apprendre.** Ne pas présumer que l’existence d’un pont actif implique qu’une note est liée. |
| Feedback et déconnexion | Pi attend l’accusé d’affichage au plus cinq secondes (une seconde après expiration), ignore un échec d’accusé pour conserver son résultat et nettoie les fichiers temporaires. | **L’affichage dans Obsidian dépend du plugin connecté pendant ce délai.** Si le plugin est fermé, Pi peut continuer sans que la carte de correction ait été rendue. |
| Équilibrage des réponses | Le compteur de positions est en mémoire, réinitialisé aux événements de nouvelle session, et séparé par cardinalité des options; les distracteurs restent mélangés. | **L’équilibre vaut pour la série observée par cette instance Pi**, pas entre plusieurs processus, sessions redémarrées ou quiz `shuffle:false`. |
| Index anti-répétition | Le lecteur suit uniquement les liens déclarés dans `etat.md`; l’ajout valide le concept, le bloc et la soumission. Cinq liens sont conservés par concept. | **L’index est volontairement incomplet et dépend de son entretien après les réponses.** Un quiz non ajouté ou un lien évincé des cinq récents n’est pas fourni automatiquement à `md_log_get_quizzes`. |
| Confidentialité des journaux | `md_log_status` retourne le statut et le chemin, jamais le contenu de la note. Le backfill et `md_log_get_quizzes` sont des voies différentes; le second ne retourne que les callouts explicitement liés. | **Les notes Markdown et fichiers locaux sont supposés être accessibles et protégés selon les règles locales du coffre.** Le plugin rend en Markdown via l’API Obsidian; le pont local n’est pas une frontière de sécurité contre des contenus hostiles déjà présents dans le coffre. |

## Sources consultées

Documentation rédigée après lecture des implémentations et références actuelles suivantes : `howto.md`, `.pi/extensions/quiz.ts`, `.pi/extensions/reasoning-probe.ts`, `.pi/lib/quiz-bridge.ts`, `.pi/lib/quiz-grading.ts`, `.pi/lib/quiz-position.ts`, `.pi/lib/quiz-identity.ts`, `.pi/lib/quiz-log.ts`, `.pi/lib/quiz-index.ts`, `.pi/extensions/md-log.ts`, `.pi/extensions/QUIZ-OBSIDIAN-BRIDGE.md`, `.obsidian/plugins/pi-quiz-bridge/main.js`, `.obsidian/plugins/pi-quiz-bridge/manifest.json`, `.obsidian/plugins/pi-quiz-bridge/styles.css`, `.obsidian/community-plugins.json`, `.pi/skills/teach/SKILL.md`, `S7/AGENTS.md`, `.pi/tests/quiz-bridge.test.ts`, `.pi/tests/reasoning-probe.test.ts`, `.pi/tests/quiz-position.test.ts` et `.pi/tests/md-log.test.ts`.
