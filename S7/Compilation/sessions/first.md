---
matiere: "Compilation"
date: 2026-12-13
concepts: ["Langages source et cible ; compilateur et interpréteur","Analyse lexicale : tokens et expressions régulières","Phases du compilateur, couches et passes","Arbre de syntaxe abstraite et analyses sémantiques"]
---

> [!quote] YOU

utilises le skill teach pour cette première révision de la matière compilation. Ne choisis pas la totalité du syllabus, juste une "Partie 1"

> [!abstract] PI

# Probe

## Sondage initial

On commence par une petite **Partie 1**, sans couvrir tout le syllabus : les bases du compilateur et ses premières étapes. D’abord, je vérifie le modèle de compilation.

## Sondage avancé

On verra si un sondage plus poussé est utile après tes réponses.

## Objectif de l’apprenant

Je te demanderai ensuite quelle compréhension tu veux surtout obtenir de cette première partie.

## Vérification du raisonnement

Je déciderai après le sondage si un contrôle de raisonnement libre apporterait quelque chose.

> [!quote] YOU

continue

> [!success] Quiz — correct ✓
> Un programme est traduit une fois vers un langage cible, puis lancé plusieurs fois. Quel modèle décrit cela ?
> Concept du syllabus : Langages source et cible ; compilateur et interpréteur
>
> Contexte :
> Question de sondage — indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Un interpréteur retraduit le programme à chaque exécution.
> 2. Un compilateur traduit le programme avant ses exécutions.
> 3. Un compilateur retraduit le programme à chaque exécution.
>
> Réponse choisie : 2. Un compilateur traduit le programme avant ses exécutions.
> Résultat : correct ✓
> Bonne réponse : 2. Un compilateur traduit le programme avant ses exécutions.
> Confiance : sûr
>
> Explication :
> Le cours distingue les deux modèles ainsi : le compilateur effectue une traduction puis permet plusieurs exécutions ; l’interpréteur traduit à la volée à chaque exécution. Source : `S7/Compilation/sources/COMPILATION.md`, p. 1, « Différences compilateur / interpréteur ».
> ^quiz-068c0f66d6e60b0b529a9825620fad66bff98c8b5784c520290183a54c202be2

> [!failure] Quiz — incorrect ✗
> La suite `p = p0 + v*t;` est transformée en `ID EQ ID PLUS ID MULT ID PV`. Quelle étape produit cette suite de catégories ?
> Concept du syllabus : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Question de sondage — indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. L’analyse syntaxique transforme les caractères en tokens.
> 2. L’analyse sémantique transforme les caractères en tokens.
> 3. L’analyse lexicale transforme les caractères en tokens.
>
> Réponse choisie : 2. L’analyse sémantique transforme les caractères en tokens.
> Résultat : incorrect ✗
> Bonne réponse : 3. L’analyse lexicale transforme les caractères en tokens.
> Confiance : sûr
>
> Explication :
> L’analyse lexicale convertit une suite de caractères en suite de mots ou unités lexicales appelés tokens ; l’analyse syntaxique utilise ensuite les tokens pour construire un arbre. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale » et « II / Analyse syntaxique ».
> ^quiz-968cdfb3697251a513ffd564d8bd5195c3b112486013c7c69bcaa8f12e6fe4b8

> [!success] Quiz — correct ✓
> Le texte `x = x x;` contient des tokens reconnaissables, mais la suite ne respecte pas la forme attendue d’une instruction. À quelle phase attribuer l’erreur ?
> Concept du syllabus : Phases du compilateur, couches et passes
>
> Contexte :
> Sondage ciblé pour distinguer l’erreur de structure d’une erreur de déclaration ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. À l’analyse syntaxique, qui vérifie leur organisation.
> 2. À l’analyse sémantique, qui vérifie les déclarations.
> 3. À l’analyse lexicale, qui classe les tokens reconnus.
>
> Réponse choisie : 1. À l’analyse syntaxique, qui vérifie leur organisation.
> Résultat : correct ✓
> Bonne réponse : 1. À l’analyse syntaxique, qui vérifie leur organisation.
> Confiance : sûr
>
> Explication :
> Les tokens individuellement reconnaissables ne forment pas ici une séquence syntaxiquement valide. Une variable non déclarée serait, elle, une erreur sémantique. Source : `S7/Compilation/sources/COMPILATION.md`, p. 4, exemples d’erreurs lexicales, syntaxiques (`x = x x;`) et sémantiques.
> ^quiz-195fb09d26c161ce924f0a9a89d526b35e370856c08657b5dd335cac38dbe6c2

> [!success] Quiz — correct ✓
> Dans le cours, que désigne une « passe » du compilateur ?
> Concept du syllabus : Phases du compilateur, couches et passes
>
> Contexte :
> Sondage avancé sur la distinction entre organisation en étapes et parcours du code ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Un parcours complet du code source par le compilateur.
> 2. Une traduction complète vers le langage cible.
> 3. Une étape spécialisée comme l’analyse lexicale.
>
> Réponse choisie : 1. Un parcours complet du code source par le compilateur.
> Résultat : correct ✓
> Bonne réponse : 1. Un parcours complet du code source par le compilateur.
> Confiance : sûr
>
> Explication :
> Le cours distingue la phase (ex. analyse lexicale) de la passe : une passe est une lecture complète du code source. Il indique qu’en pratique les trois analyses amont peuvent être pipelinées dans une passe unique. Source : `S7/Compilation/sources/COMPILATION.md`, p. 4, « Attention à ne pas confondre une phase de compilation et une passe ! ».
> ^quiz-ca8a021b891c97cf370982e39756eb7d4dfe4f66d3644b5bfeb78bbf7882efea

> [!success] Quiz — correct ✓
> Un analyseur lexical reconnaît à la fois `=` et `==`. Que fait-il lorsqu’il lit `==` ?
> Concept du syllabus : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Question de sondage sur la règle de découpage des tokens ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Il émet un token `=` puis traite le reste séparément.
> 2. Il émet deux tokens `=` successifs.
> 3. Il émet un seul token `==`.
>
> Réponse choisie : 3. Il émet un seul token `==`.
> Résultat : correct ✓
> Bonne réponse : 3. Il émet un seul token `==`.
> Confiance : sûr
>
> Explication :
> Le cours indique que l’analyseur lexical cherche toujours le plus long token possible : ici, il reconnaît donc `==` comme un seul token. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale », outils des expressions régulières.
> ^quiz-c285b373d8589bebf709ab007ea6efc76e9cd368be9721c4f814c8b984793fc4

> [!success] Quiz — correct ✓
> Dans la spécification d’un analyseur lexical, à quoi sert une expression régulière associée à un token comme `ID` ?
> Concept du syllabus : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Sondage avancé sur la spécification des catégories lexicales ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. À décrire quelles suites de tokens forment une instruction.
> 2. À décrire quelles suites de caractères appartiennent à cette catégorie.
> 3. À décrire quelles variables existent et quels types elles ont.
>
> Réponse choisie : 2. À décrire quelles suites de caractères appartiennent à cette catégorie.
> Résultat : correct ✓
> Bonne réponse : 2. À décrire quelles suites de caractères appartiennent à cette catégorie.
> Confiance : hésitant
>
> Explication :
> Le cours relie à chaque token un langage de suites de caractères, puis indique que les expressions régulières servent à spécifier les sous-langages. La grammaire intervient ensuite pour décrire l’organisation des tokens. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale ».
> ^quiz-e6a0974f2a4920f14dcd3417f89b9cbe0caa58d2aa0b3889378093f7a5a015c9

> [!question] Question
> À la fin de cette « Partie 1 », qu’aimerais-tu surtout savoir faire ou expliquer ?
>
> Par exemple : raconter le parcours d’un programme dans un compilateur, distinguer les phases à partir d’erreurs, comprendre la tokenisation, ou un mélange — tu peux formuler librement.

> [!example] Answer
> un mélange de tout cela. Personnellement, j'aimerais bien comprendre la compilation, mais j'ai aussi besoin de résoudre facilement les exercices de TD pour mes partiels

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Explique avec tes mots le chemin que tu avais en tête quand tu as attribué la transformation caractères → tokens à l’analyse sémantique. Que fais-tu correspondre à chacune des trois étapes : lexicale, syntaxique et sémantique ?
>
> Concept : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Je cherche à repérer si c’était une confusion de vocabulaire isolée ou un modèle différent du rôle de chaque étape. Tu peux illustrer avec `p = p0 + v*t;` ou avec l’exemple de variable non déclarée.
>
> Réponse : c'était une confusion de vocabulaire, mais j'identifie mal le rôle de l'analyse sémantique (et la différence avec l'analysee syntaxique). L'analyse lexical transforme des mots en tokens, l'analyse syntaxique décore l'arbre lexical avec les bonnes informations, puis l'analyse sémantique analyse la validité d'une ligne de code

> [!abstract] PI

## Vérification du raisonnement

Ta réponse révèle plus qu’une simple confusion de mot : tu associes bien l’analyse lexicale aux tokens, mais tu inverses surtout les rôles des deux étapes suivantes. L’analyse syntaxique construit l’arbre à partir des tokens ; c’est l’analyse sémantique qui ajoute des informations comme les types et les noms, puis vérifie des contraintes comme les déclarations. Et en amont, on part bien d’une suite de caractères, que l’analyse lexicale découpe en tokens.

Je vais vérifier cette distinction sur un exemple concret avant de fixer le périmètre de la Partie 1.

> [!success] Quiz — correct ✓
> Après la tokenisation de `p = p0 + v*t;`, quel enchaînement décrit correctement l’analyse syntaxique puis l’analyse sémantique ?
> Concept du syllabus : Arbre de syntaxe abstraite et analyses sémantiques
>
> Contexte :
> Vérification ciblée de la distinction que tu viens d’expliquer ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. La syntaxe construit l’arbre ; la sémantique l’annote avec les noms et les types.
> 2. La syntaxe annote l’arbre avec les noms et les types ; la sémantique vérifie l’ordre des tokens.
> 3. La syntaxe produit les tokens ; la sémantique construit l’arbre d’expression.
>
> Réponse choisie : 1. La syntaxe construit l’arbre ; la sémantique l’annote avec les noms et les types.
> Résultat : correct ✓
> Bonne réponse : 1. La syntaxe construit l’arbre ; la sémantique l’annote avec les noms et les types.
> Confiance : sûr
>
> Explication :
> L’analyse syntaxique construit l’arbre de syntaxe abstraite à partir des tokens. L’analyse sémantique décore ensuite cet arbre avec les informations nécessaires, notamment les types et les noms via la table des symboles. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « II / Analyse syntaxique », puis p. 3, section « III / Analyses Sémantiques ».
> ^quiz-3f3a8489863e46eda811381ad69eb9aaba8e37896bcc8990d709cb425cfc8221

> [!abstract] PI

Le sondage situe bien la frontière pour cette Partie 1 : tu distingues les phases et la règle du plus long token, mais les rôles **syntaxe / sémantique** et la transformation initiale en tokens sont à consolider. Ton objectif — comprendre le parcours complet et être à l’aise en TD — est clair.

Je fais vérifier les bases du sujet avant de te proposer un plan limité aux premières étapes du compilateur.

> [!success] Quiz — correct ✓
> Dans l’exemple du cours, un morceau de C est traduit en code 3 adresses. Quel est le couple source → cible ?
> Concept du syllabus : Langages source et cible ; compilateur et interpréteur
>
> Contexte :
> Sondage ciblé sur les rôles source/cible, au-delà de la distinction compilateur/interpréteur ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Le code 3 adresses est le langage source ; C est le langage cible.
> 2. C est le langage source ; l’arbre abstrait est le langage cible.
> 3. C est le langage source ; le code 3 adresses est le langage cible.
>
> Réponse choisie : 3. C est le langage source ; le code 3 adresses est le langage cible.
> Résultat : correct ✓
> Bonne réponse : 3. C est le langage source ; le code 3 adresses est le langage cible.
> Confiance : sûr
>
> Explication :
> Le cours nomme explicitement le morceau de C comme langage source et le code 3 adresses comme langage cible dans son exemple. Ici, source désigne l’entrée de la traduction et cible sa sortie. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, « Compilation par l’exemple ».
> ^quiz-29afc0f82990cedadcfc7cccd8b1dda66cd690a63d9e1819a206c55e5006c4f1

> [!abstract] PI

# Probe

## Sondage avancé

Pas de sondage web avancé nécessaire : la Partie 1 visera les notions d’introduction et le front-end présents dans les pages 1–4 du cours. Les questions du cours ont déjà vérifié les bases utiles et fait apparaître la frontière sur laquelle s’appuyer ; les détails avancés dépasseraient ce périmètre.

## Objectif de l’apprenant

Tu veux à la fois **comprendre le parcours de compilation** et **résoudre plus facilement les exercices de TD pour les partiels**.

## Vérification du raisonnement

Tu as d’abord inversé les rôles de l’analyse syntaxique et de l’analyse sémantique dans ton explication. La vérification ciblée a ensuite confirmé le bon enchaînement : la syntaxe construit l’arbre ; la sémantique l’annote avec des informations de noms et de types. On partira de cette distinction, sans supposer qu’elle est déjà solidement acquise.

# Plan

## Approche

Je propose une Partie 1 limitée aux **bases du compilateur et aux analyses amont**, jusqu’à l’arbre décoré — pas encore la production de code, les grammaires en détail ni les autres chapitres du syllabus.

On suivra un seul exemple du cours, `p = p0 + v*t;`, pour rendre chaque transformation visible : d’abord distinguer source, cible, compilateur et interpréteur ; ensuite comprendre pourquoi le travail est découpé en phases ; puis suivre les caractères vers les tokens, les tokens vers l’arbre, et enfin l’ajout des informations sémantiques. Cela devrait servir la compréhension tout en donnant une méthode pour les exercices : **repérer la représentation en entrée et en sortie de chaque phase, puis classer l’erreur au bon endroit**.

Les notions couvertes seront [[syllabus#Langages source et cible ; compilateur et interpréteur|langages source et cible ; compilateur et interpréteur]], [[syllabus#Phases du compilateur, couches et passes|phases, couches et passes]], [[syllabus#Analyse lexicale : tokens et expressions régulières|analyse lexicale]], et [[syllabus#Arbre de syntaxe abstraite et analyses sémantiques|AST et analyses sémantiques]]. Les repères principaux seront les pages 1–4 de [[sources/COMPILATION#Page 1 (numérotée 1)|`COMPILATION.md`]].

## Carte de dépendances

```mermaid
flowchart TD
    A["Source = entrée ; cible = sortie"] --> B["Le compilateur traduit entre ces langages"]
    B --> C["Le traitement est organisé en phases / couches"]
    D["Le programme source est une suite de caractères"] --> E["Analyse lexicale : caractères → tokens"]
    E --> F["Analyse syntaxique : tokens → AST"]
    F --> G["Analyse sémantique : noms et types ajoutés à l’AST"]
    C --> E
    C --> F
    C --> G
    G --> H["Suivre le pipeline et classer les erreurs en TD"]
```

Est-ce que ce plan te convient pour commencer la Partie 1 ?

> [!question] Question
> Est-ce que ce plan te convient pour commencer la Partie 1 ?
>
> Après ton accord, je commence l’enseignement dans cet ordre. Tu peux aussi demander un ajustement du périmètre.
>
> 1. Oui, on commence (Recommended)
> 2. Je veux ajuster le plan

> [!example] Answer
> 1. Oui, on commence (Recommended)

> [!abstract] PI

# Enseignement

## Nœud 1 — Langages source et cible ; compilateur et interpréteur

### Motivation

Avant de suivre les étapes internes, il faut savoir **ce qui entre** dans le processus et **ce qui en sort**. Sinon, les noms « source » et « cible » restent des étiquettes arbitraires.

### Établissement

Vérité de départ : **le langage source est celui du programme donné en entrée ; le langage cible est celui du programme produit en sortie**. Un compilateur traduit du source vers la cible. Dans le modèle présenté par le cours, cette traduction est faite avant les exécutions ; l’interpréteur, lui, traduit à la volée à chaque exécution.

La cible n’est pas nécessairement du code machine : dans l’exemple du cours, un morceau de C est traduit en **code 3 adresses**. Source : `S7/Compilation/sources/COMPILATION.md`, p. 1 (« Langage source », « Langage cible » et « Différences compilateur / interpréteur ») et p. 2 (« Compilation par l’exemple »).

### Lien

Maintenant qu’on sait qu’il y a une entrée et une sortie, la question suivante devient naturelle : **quelles transformations intermédiaires font passer du programme source à la cible ?** C’est le rôle des phases qu’on va suivre dans les prochains nœuds.

### Vérification

Associe chaque notion à sa description.

> [!success] Quiz — correct ✓
> Associe chaque notion à la description qui lui correspond dans le modèle du cours.
> Concept du syllabus : Langages source et cible ; compilateur et interpréteur
>
> Contexte :
> Vérification du nœud 1. Indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Le source est le langage d’entrée et la cible celui du programme produit. Le cours oppose ensuite le modèle du compilateur (« 1 traduction puis n exécutions ») à celui de l’interpréteur (« 1 traduction par exécution », à la volée). Source : `S7/Compilation/sources/COMPILATION.md`, p. 1, « Langage source », « Langage cible » et « Différences compilateur / interpréteur ».
> ^quiz-02dc935105c01c07d329589fdbfd78b1c86787721886d58fac5eb4ee5c9bc2e7

> [!abstract] PI

## Nœud 2 — Phases du compilateur, couches et passes

### Motivation

Une traduction complète est trop grande pour être une seule transformation opaque. Le cours la découpe donc en étapes : chacune reçoit une représentation, fait un travail précis et transmet un nouveau format à la suivante.

### Établissement

Pour la Partie 1, suivons les trois phases amont :

1. **Analyse lexicale** : repère les unités du texte.
2. **Analyse syntaxique** : organise ces unités selon la structure du langage.
3. **Analyse sémantique** : vérifie notamment les déclarations et les types.

Le cours appelle **phase** une étape de ce traitement. Une **passe**, dans sa convention, est une lecture complète du code source. On peut donc avoir trois phases amont **pipelined dans une seule passe** : *trois travaux logiques ne signifient pas trois lectures complètes*. Source : `S7/Compilation/sources/COMPILATION.md`, p. 3–4, phases amont/avales et distinction « phase / passe ».

On peut aussi distinguer les erreurs à partir du travail qui échoue : une chaîne jamais terminée est lexicale ; un mauvais parenthésage est syntaxique ; une variable non déclarée est sémantique. Ces exemples sont ceux de la p. 4 ; on ne généralise pas ici à tous les langages ni à tous leurs messages d’erreur.

### Lien

Ces phases deviennent concrètes lorsqu’on suit les changements de représentation : **texte → tokens → arbre → arbre enrichi**. C’est ce trajet que nous allons maintenant construire, au lieu de mémoriser une liste d’étapes.

### Vérification

Réactivation ciblée des confusions repérées au sondage : associe chaque erreur à la phase qui la détecte, cette fois sous forme d’appariement.

> [!success] Quiz — correct ✓
> Associe chaque erreur à la phase qui la détecte dans les exemples du cours.
> Concept du syllabus : Phases du compilateur, couches et passes
>
> Contexte :
> Réactivation ciblée des confusions repérées au sondage ; la forme d’appariement change la tâche. Indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Une chaîne non terminée est une erreur lexicale ; un mauvais parenthésage concerne la structure syntaxique ; une variable non déclarée relève de l’analyse sémantique. Source : `S7/Compilation/sources/COMPILATION.md`, p. 4, exemples d’erreurs lexicales, syntaxiques et sémantiques.
> ^quiz-2529d678d17915b3edcca71b3b1a634bac6e2d4e2fca496247e85c77999a8c21

> [!abstract] PI

## Nœud 3 — Analyse lexicale : tokens et expressions régulières

### Motivation

Avant de vérifier la structure d’une instruction, le compilateur doit pouvoir repérer ses unités. Le texte source est une suite de caractères ; espaces ou ponctuation ne suffisent pas toujours à dire quelles unités le langage reconnaît.

### Établissement

Prenons `p = p0 + v*t;`. L’analyse lexicale transforme la suite de caractères en catégories de tokens :

`ID EQ ID PLUS ID MULT ID PV`

Les valeurs (`p`, `p0`, `v`, `t`) sont les occurrences concrètes associées aux catégories comme `ID`. Le cours indique que les expressions régulières spécifient les suites de caractères qui appartiennent aux catégories ; il donne aussi la règle pratique de prendre **le plus long token possible**. Donc, si `=` et `==` sont tous deux reconnus et qu’on lit `==`, on prend le token `==`. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale ».

### Lien

Une fois les caractères découpés en tokens, le compilateur peut cesser de traiter `q`, `=`, `r`, `*`, `s` comme une simple chaîne : l’étape suivante va s’intéresser à **leur organisation**. C’est précisément la différence entre produire une suite de tokens et construire un arbre.

### Vérification

Mets dans l’ordre les tokens produits pour `q = r*s;`.

> [!success] Quiz — correct ✓
> Mets dans l’ordre les tokens produits par l’analyse lexicale pour `q = r*s;`.
> Concept du syllabus : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Vérification du nœud 3 : on vérifie le découpage en catégories, pas encore l’arbre syntaxique. Indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. ID correspondant à `r`
> 2. EQ
> 3. PV
> 4. MULT
> 5. ID correspondant à `q`
> 6. ID correspondant à `s`
>
> Réponse choisie : 1. ID correspondant à `q`, 2. EQ, 3. ID correspondant à `r`, 4. MULT, 5. ID correspondant à `s`, 6. PV
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Ordre correct : 1. ID correspondant à `q`, 2. EQ, 3. ID correspondant à `r`, 4. MULT, 5. ID correspondant à `s`, 6. PV. L’analyse lexicale convertit la suite de caractères en tokens ; l’ordre reste celui de l’expression source. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale » et l’exemple de tokenisation.
> ^quiz-0fa8561592a877dfac67168dc832556f739041030d554fca19bb59dfcb6e4424

> [!abstract] PI

Le quiz confirme le découpage en tokens. Pour le dernier nœud, un petit arbre rendra plus visible la différence entre la suite de tokens et la structure syntaxique ; je fais préparer et vérifier ce schéma avant de continuer.

> [!abstract] PI

Le diagramme est en cours de vérification. La distinction entre tokens et arbre syntaxique est prête ; je reprends avec l’analyse syntaxique et sémantique dès que le schéma est disponible.

> [!abstract] PI

## Nœud 4 — Arbre de syntaxe abstraite et analyses sémantiques

### Motivation

La suite de tokens conserve l’ordre du texte, mais elle ne montre pas visuellement quelle opération est imbriquée dans l’autre. Pour compiler correctement l’expression, il faut représenter sa structure — notamment le fait que `v*t` forme un groupe avant son addition à `p0`.

### Établissement

Avant de voir l’arbre de l’exemple du cours, prédis la relation entre `PLUS` et `MULT` dans l’expression `p0 + v*t`.

> [!success] Quiz — correct ✓
> Dans l’expression `p0 + v*t`, quelle relation entre `PLUS` et `MULT` prédit la structure de l’arbre du cours ?
> Concept du syllabus : Arbre de syntaxe abstraite et analyses sémantiques
>
> Contexte :
> Prédiction avant d’afficher l’arbre. Indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. `PLUS` est imbriqué sous `MULT` comme son opérande gauche.
> 2. `MULT` est imbriqué sous `PLUS` comme son opérande droit.
> 3. `PLUS` et `MULT` sont deux enfants séparés de `EQ`.
>
> Réponse choisie : 2. `MULT` est imbriqué sous `PLUS` comme son opérande droit.
> Résultat : correct ✓
> Bonne réponse : 2. `MULT` est imbriqué sous `PLUS` comme son opérande droit.
> Confiance : sûr
>
> Explication :
> Dans l’arbre du cours, `PLUS` relie `p0` à un sous-arbre `MULT(v,t)`. La multiplication est donc regroupée comme opérande droit de l’addition ; `EQ` reste la racine de l’affectation complète. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « II / Analyse syntaxique », arbre de `p = p0 + v*t;`.
> ^quiz-19cf00df701191cec20f79bd981ccd25e457a41cd6600e2e3620862b35b2a9bc

> [!abstract] PI

L’arbre du cours confirme ta prédiction :

![[viz-ast-affectation-expression-1797162663592.png|500]]

La racine `EQ` représente l’affectation ; son côté droit est un `PLUS`, dont le second opérande est le sous-arbre `MULT(v,t)`. La suite linéaire de tokens est ainsi devenue une structure qui rend les regroupements explicites. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « II / Analyse syntaxique ».

Cette structure ne dit pas encore tout. Dans l’expression, `t` apparaît comme un identificateur ; pour savoir qu’il est déclaré `int`, l’analyse des noms consulte la table des symboles, puis l’analyse de types annote l’arbre. Le cours souligne aussi les questions de portée et de visibilité. C’est cela, l’analyse sémantique ici — pas seulement vérifier vaguement si une ligne « semble valide ». Source : `S7/Compilation/sources/COMPILATION.md`, p. 3, section « III / Analyses Sémantiques ».

### Lien

On a maintenant la chaîne complète de cette Partie 1 : **caractères → tokens → AST → AST enrichi d’informations sémantiques**. Chaque résultat devient l’entrée de l’étape suivante ; les confusions relevées au sondage se résolvent en demandant à chaque fois : *quelle représentation entre, et quelle information ou représentation sort ?*

### Vérification

Pour `p = p0 + v*t;`, le cours indique aussi `int t;`. Quelle étape retrouve la déclaration de `t` pour que son type soit connu ?

> [!success] Quiz — correct ✓
> Pour `p = p0 + v*t;`, le cours indique aussi la déclaration `int t;`. Quelle étape retrouve cette déclaration afin que le type de `t` soit connu ?
> Concept du syllabus : Arbre de syntaxe abstraite et analyses sémantiques
>
> Contexte :
> Vérification du nœud 4 sur la table des symboles et l’analyse des noms ; indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. L’analyse des noms consulte la table des symboles ; l’analyse de types annote l’arbre.
> 2. L’analyse lexicale lit `t` comme un mot-clé de type ; elle annote l’arbre.
> 3. L’analyse syntaxique déduit le type de `t` à partir de l’opérateur `*`.
>
> Réponse choisie : 1. L’analyse des noms consulte la table des symboles ; l’analyse de types annote l’arbre.
> Résultat : correct ✓
> Bonne réponse : 1. L’analyse des noms consulte la table des symboles ; l’analyse de types annote l’arbre.
> Confiance : sûr
>
> Explication :
> Le cours précise que le type de `t` ne se trouve pas dans l’expression : il est récupéré à partir de sa déclaration `int t;` par l’analyse de noms via la table des symboles, puis utilisé dans l’analyse de types qui décore l’arbre. Source : `S7/Compilation/sources/COMPILATION.md`, p. 3, section « III / Analyses Sémantiques », passage sur `int t;` et la table des symboles.
> ^quiz-9e43d550a69e882518a8946f41b7ee089b3144123bd5be726b93c5d9898a3291

> [!question] Question
> Après cette Partie 1, quels thèmes ou concepts te semblent encore opaques — même seulement en partie ?
>
> Nomme librement tout ce qui te reste flou, par exemple un passage du pipeline, la différence syntaxe/sémantique ou un point utile pour les exercices de TD. Cela servira à préparer la suite, sans changer les statuts de maîtrise.

> [!example] Answer
> j'ai bien compris ! dis ce que tu me conseille de voir dans la prochaine session

> [!success] Quiz — correct ✓
> Pour `total = a+b;`, quelle phase lit les caractères et produit les catégories `ID EQ ID PLUS ID PV` ?
> Concept du syllabus : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Révision FSRS ciblée de la confusion initiale ; nouvel exemple pour vérifier le transfert. Indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. L’analyse syntaxique produit la suite des tokens.
> 2. L’analyse lexicale produit la suite des tokens.
> 3. L’analyse sémantique produit la suite des tokens.
>
> Réponse choisie : 2. L’analyse lexicale produit la suite des tokens.
> Résultat : correct ✓
> Bonne réponse : 2. L’analyse lexicale produit la suite des tokens.
> Confiance : sûr
>
> Explication :
> C’est l’analyse lexicale qui convertit une suite de caractères en suite de tokens. L’analyse syntaxique utilise ensuite ces tokens pour construire un arbre. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale » et section « II / Analyse syntaxique ».
> ^quiz-ea558e8680eed74a5e851449778aeb8248ef8fcc79ef97b7648fa67b3e313521

> [!success] Quiz — correct ✓
> Une règle lexicale associe une expression régulière à la catégorie `ID`. Que décrit cette expression ?
> Concept du syllabus : Analyse lexicale : tokens et expressions régulières
>
> Contexte :
> Révision FSRS d’une réponse correcte mais hésitante ; nouvelle formulation pour consolider le rôle des expressions régulières. Indique aussi ton niveau de confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Les déclarations qui donnent un type à chaque identificateur.
> 2. Les enchaînements de tokens autorisés dans une instruction.
> 3. Les suites de caractères reconnues comme des identificateurs.
>
> Réponse choisie : 3. Les suites de caractères reconnues comme des identificateurs.
> Résultat : correct ✓
> Bonne réponse : 3. Les suites de caractères reconnues comme des identificateurs.
> Confiance : sûr
>
> Explication :
> Une expression régulière spécifie le sous-langage de suites de caractères reconnu pour une catégorie de token, ici `ID`. L’organisation des tokens relève ensuite de l’analyse syntaxique. Source : `S7/Compilation/sources/COMPILATION.md`, p. 2, section « I / Analyse lexicale ».
> ^quiz-2a2bffc240277ef75fde5989fe50ae41596dc9dcf336cf50778c6bb9c918f842

> [!abstract] PI

- **Acquis :** aucun concept ne passe encore au statut *acquis* — il faudra une réponse correcte lors d’une séance ultérieure. Tu dis avoir bien compris et n’as signalé aucun point opaque.
- **Fragile :** [[syllabus#Langages source et cible ; compilateur et interpréteur|source/cible et compilateur/interpréteur]], [[syllabus#Phases du compilateur, couches et passes|phases et passes]], [[syllabus#Analyse lexicale : tokens et expressions régulières|analyse lexicale]], [[syllabus#Arbre de syntaxe abstraite et analyses sémantiques|AST et analyse sémantique]].
- **Pour la prochaine session :** je recommande [[syllabus#Code 3 adresses|le code 3 adresses]] puis [[syllabus#Compilation des expressions arithmétiques en code 3 adresses|la compilation d’expressions arithmétiques]] pour passer directement aux exercices de TD ; la révision est planifiée le **15 décembre à 09:00**. 10 cartes Anki ont été créées dans `Cours::Compilation`.
