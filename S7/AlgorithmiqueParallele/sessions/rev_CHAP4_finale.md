---
matiere: "AlgorithmiqueParallele"
date: 2026-11-16
concepts: ["Ordonnancement et graphe de dépendances"]
---

> [!quote] YOU

Tu dois utiliser le skill teach pour m'aider à faire les révisions finales du Chapitre 4 d'algorithmique parallèle. L'objectif est de bien maitriser les définitions et preuves du chapitre en vue d'une évaluation. Pour cela, tu pourras préferer l'outil de probe de raisonnement pour me faire écrire des réponses (permet de valider mes connaissances de manière plus solide).

> [!abstract] PI

# Probe

## Sondage initial
La note de session est bien reliée. Je vais commencer par repérer le contenu exact du chapitre 4 et l’état actuel des notions, puis sonder les définitions et preuves qui seront centrales.

## Sondage avancé
Je déterminerai après ce premier repérage si un sondage à plusieurs niveaux est nécessaire.

## Objectif de l’apprenant
Tu veux maîtriser les définitions et les preuves du chapitre 4 pour une évaluation, avec des réponses rédigées pour vérifier la solidité de ton raisonnement.

## Vérification du raisonnement
Je choisirai un probe de raisonnement après le sondage initial si une preuve ou un lien entre notions doit être évalué autrement que par choix gradué.

> [!success] Quiz — correct ✓
> Dans une trace séquentielle, la tâche A lit la case x, puis B lit aussi x, puis C écrit x. Quelles dépendances doivent être conservées pour préserver les accès conflictuels de cette trace ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. A→C et B→C ; aucune entre A et B
> 2. Aucune ; seule une écriture qui précède une lecture crée une dépendance
> 3. A→B et B→C ; les accès successifs sont tous ordonnés
> 4. A→C seulement ; seule la première lecture compte avant l’écriture
>
> Réponse choisie : 1. A→C et B→C ; aucune entre A et B
> Résultat : correct ✓
> Bonne réponse : 1. A→C et B→C ; aucune entre A et B
> Confiance : sûr
>
> Explication :
> Une paire lecture-lecture (RAR) ne crée pas de dépendance, mais chaque lecture doit précéder l'écriture suivante : ce sont des dépendances WAR. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « I — Construire les dépendances », passage sur RAW/WAR/WAW et RAR.
> ^quiz-e9fd089dee5f6dbef5287f698d3f6d9b8eadc183653833069797e5569e1e3826

> [!success] Quiz — correct ✓
> Un DAG a les tâches suivantes (durées entre parenthèses) : A(3), B(2), C(4), D(1), E(2), avec les arêtes A→C, B→C, B→D, C→E et D→E. Avec une infinité de processeurs, quelle est la date de fin minimale ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. 8
> 2. 12
> 3. 10
> 4. 9
>
> Réponse choisie : 4. 9
> Résultat : correct ✓
> Bonne réponse : 4. 9
> Confiance : sûr
>
> Note :
> la date de fin minimale correspond au temps que prend le plus long chemin de dépendances
>
> Explication :
> Les deux chemins terminant par E ont les durées A→C→E : $3+4+2=9$, et B→C→E : $2+4+2=8$ ; B→D→E vaut $2+1+2=5$. Le chemin critique vaut donc 9, qui est le temps optimal avec une infinité de processeurs. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « II — Ordonnancement avec un nombre infini de processeurs », définition de la date au plus tôt et du span.
> ^quiz-999d1ed347f9cf7be612bc05eb4412d079163bc835f49facb5c84bd49e472ff2

> [!success] Quiz — correct ✓
> Un DAG contient deux chaînes indépendantes de durées respectives 7 et 5, et son travail total est 18. Sur 2 processeurs, quelle borne inférieure immédiate peut-on donner sur le makespan à partir de $W/P$ et du span $S$ ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Exactement 9
> 2. Au moins 11
> 3. Au moins 9
> 4. Au moins 7
>
> Réponse choisie : 3. Au moins 9
> Résultat : correct ✓
> Bonne réponse : 3. Au moins 9
> Confiance : sûr
>
> Note :
> Le makespan doit être supérieur ou égal au maximum entre le temps du plus long chemon de dépendances et le le travail total divisé par le nombre de processeurs
>
> Explication :
> On a $W/P=18/2=9$ et $S=7$, donc $C_{\max}\geq\max(W/P,S)=9$. C'est une borne inférieure, pas nécessairement le makespan optimal exact. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « III — Nombre fini de processeurs : bornes et difficulté », deux bornes immédiates.
> ^quiz-98402b43d142713f466b6882333cd9d22e19d2865c185db10873dc907e8a5350

> [!success] Quiz — correct ✓
> Pour réduire PARTITION à l’ordonnancement indépendant sur deux processeurs, on prend des durées $w_i=a_i$ et, lorsque $A=\sum_i a_i$ est pair, une borne $K=A/2$. Pourquoi une répartition de makespan au plus $K$ implique-t-elle une partition équilibrée ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Les tâches sont indépendantes, donc toute affectation donne des charges identiques
> 2. Les deux charges sont au plus $K$ et leur somme vaut $2K$, donc elles valent toutes deux $K$
> 3. La charge totale vaut $2K$, donc au moins une des charges est exactement $K$
> 4. Chaque processeur doit recevoir le même nombre de tâches, donc les charges coïncident
>
> Réponse choisie : 2. Les deux charges sont au plus $K$ et leur somme vaut $2K$, donc elles valent toutes deux $K$
> Résultat : correct ✓
> Bonne réponse : 2. Les deux charges sont au plus $K$ et leur somme vaut $2K$, donc elles valent toutes deux $K$
> Confiance : sûr
>
> Explication :
> Dans le sens difficile de l'équivalence, les charges $L_1,L_2$ vérifient $L_1,L_2\leq K$ et $L_1+L_2=A=2K$. Il ne reste possible que $L_1=L_2=K$, donnant un sous-ensemble de somme $A/2$. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 3. Équivalence des réponses », passage « Si l'ordonnancement répond oui ».
> ^quiz-0b604442ed1f91ea1057884e92495f3fd5b1c928a9208b14cf37257509967d5f

> [!failure] Quiz — incorrect ✗
> Pour conclure que la version décisionnelle de l’ordonnancement sur deux processeurs est NP-complète à partir de PARTITION, quelle combinaison suffit ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Elle est dans NP, et PARTITION se réduit polynomialement à elle
> 2. Elle est dans NP, et elle se réduit polynomialement à PARTITION
> 3. Elle est NP-difficile, et le problème d’optimisation est dans NP
> 4. PARTITION se réduit à elle, et elle ne peut être résolue en temps polynomial
>
> Réponse choisie : 3. Elle est NP-difficile, et le problème d’optimisation est dans NP
> Résultat : incorrect ✗
> Bonne réponse : 1. Elle est dans NP, et PARTITION se réduit polynomialement à elle
> Confiance : sûr
>
> Explication :
> La NP-complétude exige deux propriétés : appartenance à NP (certificat vérifiable en temps polynomial) et NP-difficulté. La réduction de PARTITION vers le problème établit cette dernière. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, sections « 2. Réduction polynomiale » et « 4. Conclusion de complexité ».
> ^quiz-326721f3f3eed48b990f10910c81a425ec277f88a821b87f5bcb2fee9f0cfbd1

> [!failure] Quiz — incorrect ✗
> La version d’optimisation demande le plus petit makespan ; la version décisionnelle demande si un ordonnancement de makespan au plus $K$ existe. Quelle classification suit de la preuve du chapitre ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Question de suivi ciblée sur la confusion possible entre les versions décisionnelle et optimisation. Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Décisionnelle NP-difficile ; optimisation NP-complète
> 2. Les deux NP-complètes, car elles ont les mêmes entrées
> 3. Décisionnelle dans NP seulement ; optimisation NP-difficile
> 4. Décisionnelle NP-complète ; optimisation NP-difficile
>
> Réponse choisie : 1. Décisionnelle NP-difficile ; optimisation NP-complète
> Résultat : incorrect ✗
> Bonne réponse : 4. Décisionnelle NP-complète ; optimisation NP-difficile
> Confiance : hésitant
>
> Explication :
> NP-complétude s'applique au problème de décision, dont la réponse est oui/non ; la version qui minimise le makespan est une optimisation et est NP-difficile. La version décisionnelle appartient aussi à NP parce qu'on vérifie rapidement un affectation proposée. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « III — Nombre fini de processeurs : bornes et difficulté », encadré « Décision et optimisation », et `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 4. Conclusion de complexité ».
> ^quiz-5d520be477a1f3f2c5c1ee2589201ba15e6ee085d96f4c0e4414abda97e403ae

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Rédige de mémoire la preuve que l’ordonnancement décisionnel de tâches indépendantes sur deux processeurs est NP-complet, à partir de PARTITION. Donne la transformation, justifie qu’elle est polynomiale, prouve les deux sens de l’équivalence, puis termine par l’appartenance à NP et la conclusion. Explique aussi pourquoi la conclusion ne s’applique pas sous la même forme à la version d’optimisation.
>
> Concept : Ordonnancement et graphe de dépendances
>
> Contexte :
> Écris comme dans une copie d’évaluation : définis les quantités et explicite les étapes logiques, sans regarder la fiche. La réponse sera analysée (pas notée automatiquement).
>
> Réponse : On peut réduire de façon polynomiale le problème ordo au problème 2P de la manière suivante : on associe toute tache w_i à une valeur a_i et on pose K comme valant la partie entière inférieur de A/2. Si A est impair, on ne peut pas résoudre. Sinon, on pose K = A/2. on a alors une fonction de l'ensemble des problemes de deux partition dans l ensemble des probleme d'ordonanecment tel que si i est une instance positive, alors f(i) l'est aussi. Maintenant, supposons disposer d'une instance i positive. Il existe alors un sous ensemble J \susbet I_2P tel que la somme des a_i sur J est égale a la somem des a_i n'appartenant pas à J égal à A/2. On peut alors répartir les taches sur les deux processeurs et chacuns ont une charge valant A/2 soit K. Réciprouement, on suppose disposer d'une  instance f(i) positive. On dispose alors de deux groupes de tâches L1 et L2 de charge inférieure ou égale à K. De plus, on a L1 + L2 = 2K = A. Ainsi, L1 = L2 = K. On dispose maintenant de deux sous ensembles de somme A/2.

> [!abstract] PI

Analyse de ta rédaction : tu as correctement retrouvé la construction des durées et de la borne, puis les deux implications : une partition équilibrée donne deux charges au plus $K$, et réciproquement les deux charges doivent atteindre $K$ puisqu’elles totalisent $2K$. C’est le cœur de la réduction.

Il reste à verrouiller trois détails d’une preuve d’examen : tu annonces d’abord la réduction dans le sens inverse, avant de décrire ensuite la bonne transformation PARTITION $\to$ ordonnancement ; tu ne justifies pas que la transformation est polynomiale ; et tu t’arrêtes avant le certificat vérifiable en temps polynomial, donc avant la conclusion NP-complète. Tes réponses au quiz suggèrent aussi une confusion entre la classe de la version décisionnelle et celle de l’optimisation. Je vérifie encore si le sens de réduction lui-même est bien compris.

> [!success] Quiz — correct ✓
> Quelle direction de réduction et quelle transformation établissent la NP-difficulté de l’ordonnancement décisionnel sur deux processeurs ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Suis le sens de ta réponse rédigée : il s’agit de bien identifier problème source et problème cible. Indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. PARTITION → ordonnancement, avec $w_i=2a_i$ et $K=A$
> 2. PARTITION → ordonnancement, avec $w_i=a_i$ et $K=\lfloor A/2\rfloor$
> 3. Ordonnancement → PARTITION, en supprimant la borne $K$ et les durées
> 4. Ordonnancement → PARTITION, avec $a_i=w_i$ et $K=\lfloor W/2\rfloor$
>
> Réponse choisie : 2. PARTITION → ordonnancement, avec $w_i=a_i$ et $K=\lfloor A/2\rfloor$
> Résultat : correct ✓
> Bonne réponse : 2. PARTITION → ordonnancement, avec $w_i=a_i$ et $K=\lfloor A/2\rfloor$
> Confiance : sûr
>
> Explication :
> Pour prouver la NP-difficulté de l'ordonnancement, on part d'une instance de PARTITION et on construit une instance d'ordonnancement : chaque nombre devient la durée de la tâche correspondante, et la borne est $\lfloor A/2\rfloor$. La réduction doit donc être dans ce sens. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 2. Réduction polynomiale ».
> ^quiz-8d462d3e287ab91264f10ec2654c2fcd32457487a4fa44d4845df0a296fda4c7

> [!abstract] PI

Le sondage couvre maintenant les dépendances mémoire, le span, les bornes avec $P$ processeurs, et les étapes principales de la réduction. Le point de fragilité ressort dans la terminaison de la preuve de NP-complétude, malgré une bonne compréhension des deux sens de l’équivalence. Le cours fournit déjà le périmètre pertinent pour l’évaluation ; je n’ajoute donc pas de sondage Web hors programme. Je vérifie le cadrage des notions avant de te proposer l’ordre de révision.

> [!abstract] PI

J’ai terminé le sondage initial. Tu as correctement répondu sur les dépendances lecture-écriture, le calcul du span et la borne $\max(W/P,S)$. Tu as aussi retrouvé les deux sens essentiels de l’équivalence dans la réduction de PARTITION.

Le point à renforcer est la fin de la preuve : le sens de la réduction, sa polynomialité, le certificat qui établit l’appartenance à NP et la différence entre NP-complétude décisionnelle et NP-difficulté de l’optimisation. Ta rédaction a bien développé l’équivalence, mais s’est interrompue avant ces dernières étapes.

Je vérifie le cadrage du chapitre, puis je te proposerai un plan centré sur ces points et les définitions à maîtriser.

> [!abstract] PI

# Plan

## Approche

On va reconstruire le chapitre dans l’ordre où ses conclusions deviennent nécessaires : d’abord comment les accès mémoire créent des dépendances et un DAG ; ensuite ce que ce DAG permet de conclure sur la durée avec un nombre infini puis fini de processeurs ; enfin la preuve de difficulté sur deux processeurs.  

Le sondage montre que les dépendances, le span et les bornes inférieures sont déjà bien reconnus. Je concentrerai les exercices rédigés sur la preuve de réduction — sens, polynomialité et deux implications — puis sur la conclusion de complexité, là où ta première rédaction s’est arrêtée. Je m’appuierai sur les deux sources du chapitre, sans étendre le périmètre.

## Carte de dépendances

```mermaid
flowchart TD
    A["Une arête impose un ordre entre tâches"]
    B["Conflits mémoire : RAW, WAR, WAW ; RAR seul n'impose rien"]
    C["DAG pondéré des dépendances"]
    D["Processeurs infinis : span = temps optimal"]
    E["P processeurs : Cmax ≥ max(W/P, S)"]
    F["Problème décisionnel à 2 processeurs"]
    G["Réduction PARTITION → ordonnancement<br/>équivalence dans les deux sens"]
    H["Réduction polynomiale + ordonnancement dans NP<br/>⇒ décision NP-complète"]
    I["Optimisation du makespan : NP-difficile"]

    A --> B --> C --> D --> E --> F --> G --> H --> I
```

L’ordre reprend les sections du cours : [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#I — Construire les dépendances : exemple de Cholesky par blocs|construction des dépendances]], [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#II — Ordonnancement avec un nombre infini de processeurs|span]], puis [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#III — Nombre fini de processeurs : bornes et difficulté|bornes avec $P$ processeurs]]. On terminera par les étapes de la [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md#2. Réduction polynomiale|réduction de PARTITION]] et sa [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md#4. Conclusion de complexité|conclusion de complexité]].

Est-ce que tu approuves ce plan, ou veux-tu modifier le périmètre ou l’ordre avant qu’on commence ?

> [!question] Question
> Est-ce que tu approuves ce plan, ou veux-tu modifier le périmètre ou l’ordre avant qu’on commence ?
>
> Je commencerai l’enseignement seulement après ton accord.
>
> 1. J’approuve le plan (Recommended)
> 2. Je veux le modifier

> [!example] Answer
> 1. J’approuve le plan (Recommended)

> [!abstract] PI

# Enseignement

## Nœud 1 — Des accès mémoire au DAG de dépendances

### Motivation

Pour ordonnancer les tâches, il faut d’abord savoir lesquelles peuvent réellement se chevaucher. Une trace séquentielle fournit un ordre de référence ; le DAG conserve seulement les contraintes qui empêcheraient de réordonner les tâches sans changer le comportement.

### Établissement

Une tâche est un sommet, son poids est sa durée, et une arête $T_i\to T_j$ signifie que $T_j$ ne peut commencer qu’après la fin de $T_i$. Pour construire les arêtes, on compare les accès à une même région mémoire : lecture-écriture (RAW), écriture-lecture (WAR) et écriture-écriture (WAW) imposent un ordre. Lecture-lecture (RAR) ne le fait pas à elle seule. Ce n’est donc pas « mêmes données ⇒ dépendance » : c’est le conflit impliquant une écriture qui compte.

### Lien

Les conflits mémoire déterminent les arêtes ; les arêtes déterminent les tâches qui doivent attendre. Le DAG ainsi obtenu exprime les dépendances du calcul, pas encore l’affectation aux processeurs. Voir [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#I — Construire les dépendances : exemple de Cholesky par blocs|Chapitre 4, section I]].

### Vérification

Quelles dépendances sont nécessaires dans cette trace : $A$ écrit $x$, puis $B$ lit $x$, puis $C$ écrit $x$ ? (La question porte sur les relations à conserver, pas sur un ordre total systématique.)

> [!success] Quiz — correct ✓
> Dans cette trace séquentielle : A écrit $x$, puis B lit $x$, puis C écrit $x$. Quelles relations doivent figurer parmi les dépendances nécessaires ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. A→B seulement
> 2. A→C seulement
> 3. A→B et B→C
> 4. B→C seulement
>
> Réponse choisie : 3. A→B et B→C
> Résultat : correct ✓
> Bonne réponse : 3. A→B et B→C
> Confiance : sûr
>
> Explication :
> A→B est RAW : B attend la valeur écrite par A. B→C est WAR : C ne doit pas écraser x avant que B l'ait lu. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « I — Construire les dépendances », passage sur les conflits RAW, WAR et WAW.
> ^quiz-b4579994d0df3f74199ee84141866a012beed4d9c3470cd145a65f862efcf101

> [!abstract] PI

## Nœud 2 — Span : temps optimal avec processeurs infinis

### Motivation

Une fois les dépendances fixées, on peut demander le temps incompressible du calcul : même avec beaucoup de processeurs, certaines tâches doivent attendre leurs prédécesseurs.

### Établissement

Avec une infinité de processeurs, il n’y a pas de conflit de ressource : chaque tâche démarre dès que tous ses prédécesseurs ont fini. Sa date au plus tôt est donc le maximum des dates de fin de ses prédécesseurs (ou $0$ si elle n’en a pas). En déroulant cette règle, on obtient la longueur du plus long chemin pondéré du DAG : le **span**, ou chemin critique.

### Lien

Le DAG fournit l’ordre ; les poids fournissent les durées ; leur combinaison détermine le span. C’est exactement le temps optimal avec une infinité de processeurs, pas encore le temps optimal pour un nombre fini. Voir [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#II — Ordonnancement avec un nombre infini de processeurs|Chapitre 4, section II]].

### Vérification

Fais le calcul sur un petit DAG pondéré pour vérifier que tu sais obtenir le chemin critique, pas simplement réciter la définition.

> [!success] Quiz — correct ✓
> Avec une infinité de processeurs, un DAG a les tâches A(2), B(5), C(3), avec A→C et B→C. Quel est son span ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. 10
> 2. 8
> 3. 7
> 4. 5
>
> Réponse choisie : 2. 8
> Résultat : correct ✓
> Bonne réponse : 2. 8
> Confiance : sûr
>
> Note :
> c'est le temps du plus long chemin de dépendances, ici B-> C
>
> Explication :
> A et B démarrent à $0$ ; C attend la fin des deux, donc commence à $\max(2,5)=5$ et finit à $8$. Le chemin critique est B→C, de durée $5+3=8$. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « II — Ordonnancement avec un nombre infini de processeurs », formules de la date au plus tôt et du span.
> ^quiz-6f009f92be6b2644debbc0e4dd21c2b31d3bc4615322eaa3c771f08640720aa9

> [!abstract] PI

## Nœud 3 — Avec $P$ processeurs : deux bornes, pas une formule exacte

### Motivation

Le span donne un obstacle dû aux dépendances, mais des processeurs en nombre fini ajoutent un autre obstacle : ils ne peuvent traiter qu’un nombre limité de tâches simultanément.

### Établissement

Si le travail total vaut $W$ et que $P$ processeurs travaillent pendant $C_{\max}$ unités de temps, leur capacité totale est $P C_{\max}$. Pour exécuter $W$ unités de travail, il faut donc $C_{\max}\geq W/P$. Indépendamment, le chemin critique exige au moins $S$ unités de temps, donc $C_{\max}\geq S$. Ensemble :
$$
C_{\max}\geq \max(W/P,S).
$$
Ces deux arguments prouvent des **bornes inférieures** ; ils ne disent pas, en général, que le makespan optimal est égal à ce maximum.

### Lien

À processeurs infinis, le span était le temps optimal. À $P$ processeurs, le span reste un obstacle, mais la capacité de calcul en ajoute un second : le travail divisé par $P$. Voir [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#III — Nombre fini de processeurs : bornes et difficulté|Chapitre 4, section III]].

### Vérification

Vérifie sur un cas numérique la différence entre une borne inférieure et une valeur exacte du makespan.

> [!success] Quiz — correct ✓
> Pour un graphe de travail total $W=32$, de span $S=6$, exécuté sur $P=4$ processeurs, que garantit la borne du cours ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. $C_{\max}\geq 8$, sans déterminer nécessairement l’optimum exact
> 2. $C_{\max}=8$ pour tout ordonnancement optimal
> 3. $C_{\max}\geq 32$, car le travail ne se divise pas
> 4. $C_{\max}\geq 6$, car seul le span est une borne
>
> Réponse choisie : 1. $C_{\max}\geq 8$, sans déterminer nécessairement l’optimum exact
> Résultat : correct ✓
> Bonne réponse : 1. $C_{\max}\geq 8$, sans déterminer nécessairement l’optimum exact
> Confiance : sûr
>
> Note :
> c'est le max entre 32/4 et 6 donc 8, et cela n'est qu'une borne inférieur
>
> Explication :
> On a $W/P=32/4=8$ et $S=6$, donc $C_{\max}\geq\max(8,6)=8$. C’est uniquement une borne inférieure immédiate : elle ne garantit pas que l’ordonnancement optimal atteigne 8. Source : `sources/Chapitre 4 -- Ordonnancement.md`, section « III — Nombre fini de processeurs : bornes et difficulté ».
> ^quiz-ac6e65fe8a71f2b7c2e3ba003a9fa836416a8a09c2daff3d95246f42b1458b5f

> [!abstract] PI

## Nœud 4 — Réduire PARTITION à l’ordonnancement

### Motivation

Pourquoi une tâche de décision d’ordonnancement indépendant à deux processeurs est-elle difficile ? Parce que répartir des durées entre deux processeurs, en visant un temps maximal donné, revient à partager une somme en deux charges équilibrées. C’est précisément la question de PARTITION.

### Établissement

Soit une instance de PARTITION avec des nombres positifs $a_1,\ldots,a_N$ et $A=\sum_i a_i$. On construit une instance d’ordonnancement avec une tâche indépendante par nombre, de durée $w_i=a_i$, et un seuil $K=\lfloor A/2\rfloor$. Si $A$ est impair, PARTITION est immédiatement négative ; on la transforme en une instance négative fixe de l’ordonnancement, par exemple une tâche de durée $2$ et $K=1$. Si $A$ est pair, alors $K=A/2$.

Cette transformation est polynomiale : recopier les durées et calculer leur somme demandent un temps polynomial en la taille de l’entrée.

Il faut prouver les deux sens :
- Si PARTITION répond oui, placer chaque partie sur un processeur donne deux charges $A/2=K$.
- Si l’ordonnancement répond oui, ses deux charges $L_1,L_2$ sont chacune au plus $K$, et leur somme vaut $A=2K$. Elles doivent donc être toutes deux exactement $K$ ; les tâches d’un processeur donnent une partition.

C’est l’équivalence des réponses qui rend la réduction probante. Voir [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md#2. Réduction polynomiale|section 2]] et [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md#3. Équivalence des réponses|section 3]].

### Lien

PARTITION fournit l’instance source, l’ordonnancement l’instance cible. La construction transporte les mêmes nombres comme durées ; le seuil $A/2$ convertit l’équilibre recherché en contrainte de makespan.

### Vérification

Vérifie que tu sais identifier le problème source et la construction exacte, y compris le cas impair.

> [!failure] Quiz — incorrect ✗
> On veut réduire PARTITION, avec somme totale $A$ impaire, à l’ordonnancement décisionnel. Quelle construction conserve une réponse négative ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Les tâches de durées $a_i$ et un seuil $K=\lfloor A/2\rfloor$
> 2. Les tâches de durées $a_i$ et un seuil $K=\lceil A/2\rceil$
> 3. Deux tâches de durée 1 et un seuil $K=1$
> 4. Une tâche de durée 2 et un seuil $K=1$
>
> Réponse choisie : 1. Les tâches de durées $a_i$ et un seuil $K=\lfloor A/2\rfloor$
> Résultat : incorrect ✗
> Bonne réponse : 4. Une tâche de durée 2 et un seuil $K=1$
> Confiance : sûr
>
> Explication :
> Quand $A$ est impair, PARTITION répond non immédiatement. La réduction doit alors produire une instance négative de l’ordonnancement ; une tâche de durée 2 avec seuil $K=1$ ne peut pas être exécutée sous ce seuil. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 2. Réduction polynomiale ».
> ^quiz-e78baac8a8524868ec512a9efbdae879f64bb9c94c3c79ecc9df7b6dfeef1415

> [!abstract] PI

Je corrige une erreur de ma part : le quiz était mal construit. J’ai présenté la construction « mêmes durées, seuil $\lfloor A/2\rfloor$ » comme fausse quand $A$ est impair, alors qu’elle donne elle aussi une instance négative : les deux processeurs ne peuvent recevoir ensemble plus que $2\lfloor A/2\rfloor=A-1$ unités, moins que le travail total $A$. Ton choix était donc mathématiquement valide et ne révèle pas une lacune. Le cours propose la tâche fixe de durée $2$ avec seuil $1$ comme raccourci, mais ce n’est pas la seule construction correcte. Je remplace ce contrôle par une question non ambiguë.

> [!failure] Quiz — incorrect ✗
> Avec un total $A=15$ et le seuil $K=\lfloor A/2\rfloor=7$, pourquoi l’instance « durées $a_i$, seuil $K$ » est-elle nécessairement négative ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Un total impair ne peut être réparti entre deux processeurs
> 2. Une charge doit être strictement supérieure à $7$ car $15$ est impair
> 3. Les deux charges totalisent au plus $14$, mais le travail total vaut $15$
> 4. Les processeurs devraient recevoir le même nombre de tâches
>
> Réponse choisie : 2. Une charge doit être strictement supérieure à $7$ car $15$ est impair
> Résultat : incorrect ✗
> Bonne réponse : 3. Les deux charges totalisent au plus $14$, mais le travail total vaut $15$
> Confiance : sûr
>
> Explication :
> Chaque charge étant au plus $7$, leur somme ne peut dépasser $14$, alors que toutes les tâches représentent un travail total de $15$. La version de réduction avec seuil plancher est donc elle aussi négative pour un total impair. Source du cas impair explicite : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 2. Réduction polynomiale » ; la capacité $2K$ suit de la définition de l'instance dans cette même section.
> ^quiz-81a22d48fe4698f274de6cf7847badc01d9c2990530aabad6233295995198976

> [!abstract] PI

Le second contrôle avait lui aussi deux bonnes réponses : ta réponse « une charge doit dépasser $7$ » est vraie et suffit à conclure à l’impossibilité. Le contrôle était donc invalide ; je ne prends pas ce résultat comme une erreur de compréhension. Pour éviter toute ambiguïté, je vérifie maintenant uniquement le calcul de capacité totale, sans lui opposer une conséquence équivalente.

> [!success] Quiz — correct ✓
> Deux processeurs ont chacun une charge au plus $8$. Quelle est la plus grande charge totale que les deux peuvent traiter ensemble ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. $17$
> 2. $4$
> 3. $8$
> 4. $16$
>
> Réponse choisie : 4. $16$
> Résultat : correct ✓
> Bonne réponse : 4. $16$
> Confiance : sûr
>
> Explication :
> Si chacune des deux charges est au plus $8$, la somme des charges ne dépasse pas $8+8=16$. C’est la capacité totale utilisée dans le raisonnement du cas impair. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 2. Réduction polynomiale » (seuil $K$ et instance négative).
> ^quiz-540ac42038045ea3e02601d8414231116a338b15cfe3d28a50eaf0f5e1d4988c

> [!failure] Quiz — incorrect ✗
> Pourquoi la construction de l’instance d’ordonnancement à partir d’une instance de PARTITION est-elle une réduction polynomiale ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Elle recopie $N$ durées, calcule leur somme et forme $K$ en temps polynomial
> 2. Elle trouve d’abord une partition, puis affecte les tâches selon cette solution
> 3. Elle développe chaque entier en un nombre équivalent de tâches unitaires
> 4. Elle teste les $2^N$ sous-ensembles avant de construire les tâches
>
> Réponse choisie : 2. Elle trouve d’abord une partition, puis affecte les tâches selon cette solution
> Résultat : incorrect ✗
> Bonne réponse : 1. Elle recopie $N$ durées, calcule leur somme et forme $K$ en temps polynomial
> Confiance : sûr
>
> Explication :
> La transformation reprend les $N$ nombres comme durées, calcule $A=\sum_i a_i$ et choisit $K=\lfloor A/2\rfloor$. Ces opérations et la taille binaire de la somme restent polynomiales dans la taille de l’entrée ; on ne résout pas PARTITION lors de la construction. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 2. Réduction polynomiale ».
> ^quiz-85c47d73603abf724ed4496589563df1972729b7c44cb6258c08d3e7ec46fdb0

> [!abstract] PI

Ici, l’erreur est informative : tu as traité « montrer que la réduction est polynomiale » comme s’il fallait résoudre PARTITION pour construire l’instance. Or une réduction doit seulement transformer l’entrée en temps polynomial ; si elle trouvait d’abord la partition, elle aurait déjà résolu le problème source. La construction recopie les nombres comme durées, calcule leur somme et choisit le seuil ; elle ne cherche pas une solution. Je vérifie cette distinction sur un cas contrasté avant de poursuivre.

> [!success] Quiz — correct ✓
> Quelle étape rendrait la construction impropre à une réduction polynomiale, si elle faisait partie de la transformation ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Question de suivi : distingue le calcul de l’instance cible de la résolution de l’instance source. Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Copier chaque nombre comme durée de la tâche correspondante
> 2. Calculer la somme des nombres pour obtenir le seuil
> 3. Énumérer les sous-ensembles pour trouver une partition équilibrée
> 4. Écrire les tâches indépendantes avec leur borne $K$
>
> Réponse choisie : 3. Énumérer les sous-ensembles pour trouver une partition équilibrée
> Résultat : correct ✓
> Bonne réponse : 3. Énumérer les sous-ensembles pour trouver une partition équilibrée
> Confiance : hésitant
>
> Explication :
> Une réduction polynomiale doit construire l’instance cible sans d’abord résoudre l’instance PARTITION. Chercher un sous-ensemble équilibré peut demander d’explorer un nombre exponentiel de sous-ensembles ; copier les durées et calculer le seuil suffisent pour la transformation du cours. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 2. Réduction polynomiale ».
> ^quiz-5954dab6714b6bfe55c3c7463869205c671b381bb5a8b68a4e1bd8834da80d07

> [!abstract] PI

## Nœud 5 — De la réduction à NP-complète

### Motivation

La réduction établit la difficulté du problème cible, mais ce n’est pas encore toute la preuve. Pour conclure « NP-complet », il faut aussi montrer qu’une solution proposée se vérifie efficacement.

### Établissement

La version décisionnelle pose une question oui/non : existe-t-il une affectation des tâches telle que chaque charge soit au plus $K$ ? Un certificat est la liste indiquant, pour chaque tâche, le processeur choisi. On additionne les durées de chaque côté et on compare à $K$ : cette vérification est polynomiale, donc le problème est dans NP.

La réduction depuis PARTITION établit la NP-difficulté. Les deux faits ensemble donnent la NP-complétude de la **version décisionnelle**. La version d’optimisation, qui demande le plus petit makespan, n’est pas cette question oui/non : le cours la qualifie de NP-difficile.

### Lien

La réduction prouve « au moins aussi difficile que PARTITION » ; le certificat prouve « les solutions se vérifient efficacement ». Il faut les deux pour NP-complétude. Voir [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md#4. Conclusion de complexité|section 4]] et l’encadré [[S7/AlgorithmiqueParallele/sources/Chapitre 4 -- Ordonnancement.md#III — Nombre fini de processeurs : bornes et difficulté|« Décision et optimisation »]].

### Vérification

Un contrôle ciblé pour distinguer la vérification d’un certificat, la réduction et la classification des deux versions.

> [!success] Quiz — correct ✓
> Quelle conclusion est justifiée pour l’ordonnancement indépendant sur deux processeurs et sa version d’optimisation ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Le diagnostic avait révélé une confusion possible entre les deux versions. Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. La décision est dans NP ; l’optimisation est NP-difficile
> 2. La décision est NP-complète ; l’optimisation du makespan est NP-difficile
> 3. La décision est NP-difficile ; l’optimisation est NP-complète
> 4. Les deux versions sont NP-complètes, car elles portent sur le même ordonnancement
>
> Réponse choisie : 2. La décision est NP-complète ; l’optimisation du makespan est NP-difficile
> Résultat : correct ✓
> Bonne réponse : 2. La décision est NP-complète ; l’optimisation du makespan est NP-difficile
> Confiance : hésitant
>
> Explication :
> La version décisionnelle est dans NP (une affectation se vérifie en temps polynomial) et NP-difficile grâce à la réduction depuis PARTITION, donc NP-complète. La version d’optimisation cherche une valeur minimale et est qualifiée de NP-difficile. Sources : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 4. Conclusion de complexité » ; `sources/Chapitre 4 -- Ordonnancement.md`, encadré « Décision et optimisation ».
> ^quiz-5611b16778f65c37bd6cd62f2b8547491580c71e79f8db740ddce2d28d7c7d35

> [!success] Quiz — correct ✓
> Quel certificat suffit à vérifier en temps polynomial une réponse « oui » à l’instance de décision avec tâches indépendantes sur deux processeurs ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Suivi ciblé : la classification vient d’être reconnue avec hésitation ; ici, vérifie séparément ce qui établit l’appartenance à NP. Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. L’ordre total des tâches sur les deux processeurs
> 2. Une partition équilibrée de l’instance source PARTITION
> 3. L’affectation de chaque tâche à l’un des deux processeurs
> 4. Une affectation réalisable qui atteint le makespan minimal
>
> Réponse choisie : 3. L’affectation de chaque tâche à l’un des deux processeurs
> Résultat : correct ✓
> Bonne réponse : 3. L’affectation de chaque tâche à l’un des deux processeurs
> Confiance : hésitant
>
> Explication :
> Un certificat peut être simplement l'affectation de chaque tâche à un des deux processeurs. On calcule les deux charges et on vérifie qu'elles sont au plus $K$, en temps polynomial. Le témoin de PARTITION sert au problème source, et la version décisionnelle n'exige pas de prouver l'optimalité. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, section « 4. Conclusion de complexité ».
> ^quiz-f5c25d8b0620af868ba62105c22c3a8fb9642b5cd7ae417850218233538e891c

> [!success] Quiz — correct ✓
> Un certificat affecte des tâches de durées $3$ et $4$ au processeur 1, et une tâche de durée $5$ au processeur 2, avec seuil $K=7$. Quelle vérification accepte ce certificat ?
> Concept du syllabus : Ordonnancement et graphe de dépendances
>
> Contexte :
> Réponds puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. La charge totale $12$ est au plus $7$
> 2. Les charges $7$ et $5$ sont toutes deux au plus $7$
> 3. Le nombre de tâches affectées à chaque processeur est identique
> 4. Les deux processeurs ont exactement la même charge
>
> Réponse choisie : 2. Les charges $7$ et $5$ sont toutes deux au plus $7$
> Résultat : correct ✓
> Bonne réponse : 2. Les charges $7$ et $5$ sont toutes deux au plus $7$
> Confiance : sûr
>
> Explication :
> Le certificat est l'affectation ; le vérificateur calcule séparément les charges par processeur, ici $3+4=7$ et $5$, puis accepte si chaque charge est au plus $K=7$. Le total de travail n'est pas comparé directement à $K$. Source : `sources/Chapitre 4 -- Réduction PARTITION et ordonnancement.md`, sections « 1. Les deux problèmes » et « 4. Conclusion de complexité ».
> ^quiz-2bb0e165b49f65eb0bc197f5a8b83876a31abbb7da0b9554e56f88fd6f8e6fac

> [!abstract] PI

On a corrigé l’essentiel de la preuve : la construction transforme l’instance sans la résoudre ; la réduction établit la NP-difficulté ; un certificat d’affectation se vérifie en calculant séparément les deux charges ; ensemble, ces faits concluent à la NP-complétude décisionnelle. La version d’optimisation reste distinguée comme NP-difficile. Dans le dernier contrôle, tu as correctement vérifié un certificat et exprimé cette fois une confiance sûre.

Y a-t-il des notions ou étapes du chapitre qui te paraissent encore opaques ou seulement partiellement claires ? Nomme-les librement.

> [!question] Question
> Y a-t-il des notions ou étapes du chapitre qui te paraissent encore opaques ou seulement partiellement claires ? Nomme-les librement.
>
> Tu peux mentionner un point même s’il est en partie compris, par exemple la construction du DAG, la preuve de réduction, la polynomialité ou la distinction décision/optimisation.

> [!warning] Question — cancelled
> (user skipped)
