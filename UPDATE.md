# Propositions validées pour faire évoluer le système d’apprentissage

## 1. Probe plus profond et mieux borné dans `teach`

Permettre au probe d’estimer jusqu’où vont les connaissances de l’apprenant, même lorsque les sources du cours ne contiennent pas de questions assez avancées. Les questions web peuvent dépasser le niveau des sources afin de mieux repérer les limites de connaissances.

### Borner le probe par rapport à l’objectif

- Cartographier les connaissances pertinentes pour l’objectif de la séance, sans sonder indéfiniment des sujets qui n’y contribuent pas.
- Si l’apprenant réussit toutes les questions du périmètre exploré, conclure que ses connaissances vont au-delà de ce périmètre. Ne pas prolonger le probe uniquement pour provoquer une erreur.
- Présenter clairement la limite observée : dernier niveau vérifié, éventuelles lacunes identifiées, ou fait que la limite n’a pas été atteinte dans le périmètre utile.

### Utiliser le web pour approfondir les questions du probe

- Commencer par construire les questions à partir des sources du cours.
- Si ces sources ne permettent pas de sonder plus loin, ou si l’apprenant réussit les questions qu’elles permettent de construire, demander au researcher de préparer plusieurs niveaux de questions plus poussées sur le sujet et ses prérequis pertinents (par exemple : application, combinaison de notions, cas limites et transfert).
- Utiliser ces questions web comme outil de diagnostic pour mieux situer la frontière des connaissances, y compris au-delà du niveau traité dans les sources.

### Faire vérifier les résultats web par le researcher

- Toute information ou question issue du web doit être recherchée et vérifiée par le sous-agent `researcher`, à l’aide de `web_search_exa` et, lorsque pertinent, `web_fetch_exa`. Le researcher fournit aussi les réponses attendues et les références qui permettent de les justifier.
- Demander au researcher des sources fiables, des références consultables et le signalement des incertitudes ou désaccords entre sources.
- Ne pas reprendre comme établis les résultats web qui n’ont pas été vérifiés par le researcher.

### Distinguer diagnostic web et contenu du cours

- Les questions web peuvent dépasser le contenu des sources pour évaluer le niveau de l’apprenant.
- Continuer à distinguer explicitement ce qui vient du cours de ce qui vient du web ; ne jamais présenter une information web comme si elle figurait dans les sources.
- Pour l’enseignement d’un sujet du cours, rester dans le périmètre du cours, sauf demande d’approfondissement de l’apprenant. Le web élargit le diagnostic du probe, pas automatiquement le contenu enseigné.

### Aligner les instructions du vault

Dans `S7/AGENTS.md`, préciser que le researcher peut aussi être utilisé pour produire et vérifier des questions de probe plus avancées lorsque les sources du cours ne suffisent pas à situer les connaissances de l’apprenant. Conserver les règles de grounding : le cours reste la référence pour le contenu du cours, les informations web sont identifiées comme telles et tout désaccord est signalé.

## 2. Ajouter un signal de confiance aux quiz

- Après chaque réponse de quiz, demander à l’apprenant d’indiquer son niveau de confiance (par exemple : sûr, hésitant, deviné), avant de révéler la correction.
- Utiliser ce signal pour interpréter le résultat : une bonne réponse incertaine peut rester fragile ; une réponse erronée donnée avec assurance peut révéler une conception erronée à examiner.
- Ne pas faire dépendre l’évaluation uniquement de la confiance déclarée : le résultat du quiz reste la preuve principale de maîtrise.

## 3. Ajouter des prédictions et du diagnostic d’erreurs à l’enseignement

- Lorsque le sujet s’y prête, demander une prédiction avant d’expliquer le phénomène ou le raisonnement. Révéler ensuite l’explication et relier explicitement le résultat à la prédiction.
- Faire pratiquer le diagnostic d’erreurs avec des solutions ou raisonnements volontairement erronés. Demander où se trouve l’erreur et pourquoi, puis utiliser la réponse pour identifier la conception sous-jacente.
- Ces activités complètent le cycle d’enseignement de `teach` et restent soumises à la vérification des réponses attendues.

## 4. Réutiliser les compétences de visualisation existantes

- Quand une notion est plus claire sous forme visuelle, proposer un schéma ou une petite visualisation en s’appuyant sur le skill `visualize` et les outils de visualisation déjà disponibles.
- Relier chaque élément du visuel aux concepts enseignés ; le visuel complète l’explication et ne remplace pas les sources ni les vérifications de compréhension.

## 5. Créer un skill `anki` pour générer des flashcards

- Ajouter un skill `.pi/skills/anki/SKILL.md` qui transforme les notions importantes d’une séance en un petit ensemble de cartes de révision prêtes à importer dans Anki.
- Privilégier des cartes courtes testant le rappel actif, le raisonnement, les distinctions entre notions proches, les erreurs de compréhension et le transfert à un nouvel exemple. Éviter les cartes trop larges qui demandent de réciter un chapitre entier.
- Produire un format d’import explicite et stable (par exemple TSV), avec au besoin des tags de matière, concept et type de carte ainsi qu’une référence à la source.
- Distinguer les cartes issues du cours de celles qui reposent sur un approfondissement web vérifié. Ne générer ou exporter les cartes que lorsque l’apprenant le demande.

## Fichiers concernés par une éventuelle mise en œuvre

- `.pi/skills/teach/SKILL.md` : probe avancé, vérification par le researcher, critère d’arrêt, provenance des questions, signal de confiance, prédiction et diagnostic d’erreurs, réutilisation de `visualize`.
- `S7/AGENTS.md` : autoriser explicitement le researcher à préparer et vérifier des questions de probe avancées ; maintenir la distinction entre cours et web.
- `.pi/skills/anki/SKILL.md` : nouveau skill de génération de flashcards importables.
- Éventuellement l’extension de quiz : ajouter la collecte du signal de confiance si le comportement ne peut pas être obtenu avec les outils actuels.
