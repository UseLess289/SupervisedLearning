---
matiere: "AlgorithmiqueParallele"
date: 2026-11-15
concepts: ["Travail, temps, span et loi d'Amdahl"]
---

> [!quote] YOU

Tu dois utiliser le skill teach pour m'aider à faire les révisions finales du Chapitre 1 d'algorithmique parallèle. L'objectif est de bien maitriser les définitions et preuves du chapitre en vue d'une évaluation. Pour cela, tu pourras préferer l'outil de probe de raisonnement pour me faire écrire des réponses (permet de valider mes connaissances de manière plus solide).

> [!abstract] PI

# Probe

## Sondage initial

Je cible le concept du syllabus [[S7/AlgorithmiqueParallele/syllabus#Travail, temps, span et loi d'Amdahl|Travail, temps, span et loi d'Amdahl]] : il est marqué **fragile**, avec une confusion initiale sur l’unité du plafond d’Amdahl à vérifier. Je relis les passages du cours et les questions déjà indexées avant le diagnostic.

> [!success] Quiz — correct ✓
> Pour un algorithme représenté par un DAG de dépendances, quel énoncé distingue correctement le travail $W$ du span $S$ ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Diagnostic fondé sur « Repères -- modèles et complexité parallèle », section « Trois quantités à distinguer ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $W$ mesure le plus long chemin, tandis que $S$ compte toutes les opérations.
> 2. $W$ compte les opérations exécutées simultanément, tandis que $S$ mesure le nombre de processeurs.
> 3. $W$ et $S$ mesurent tous deux le nombre total d'opérations, avec des unités différentes.
> 4. $W$ compte toutes les opérations, tandis que $S$ mesure le plus long chemin de dépendances.
>
> Réponse choisie : 4. $W$ compte toutes les opérations, tandis que $S$ mesure le plus long chemin de dépendances.
> Résultat : correct ✓
> Bonne réponse : 4. $W$ compte toutes les opérations, tandis que $S$ mesure le plus long chemin de dépendances.
> Confiance : sûr
>
> Explication :
> La bonne distinction est $W=$ nombre total d'opérations élémentaires et $S=$ longueur du plus long chemin de dépendances dans le DAG. Le temps parallèle vérifie notamment $T_P\ge\max(W/P,S)$ : la première borne vient de la capacité de calcul totale et la seconde des dépendances. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-a78e62e8db3938c6db3070fba5837b54bfd878f9e3b225d45084155010b50e4d

> [!success] Quiz — correct ✓
> Un calcul possède $W=120$ opérations et un span $S=18$. Avec $P=6$ processeurs identiques, quelle borne inférieure sur son temps parallèle découle des notes du cours ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Diagnostic d'application à deux bornes ; source : « Repères -- modèles et complexité parallèle », section « Trois quantités à distinguer ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $T_P\ge 6$
> 2. $T_P\ge 138$
> 3. $T_P\ge 20$
> 4. $T_P\ge 18$
>
> Réponse choisie : 3. $T_P\ge 20$
> Résultat : correct ✓
> Bonne réponse : 3. $T_P\ge 20$
> Confiance : hésitant
>
> Explication :
> On combine les deux bornes : $W/P=120/6=20$ et $S=18$, donc $T_P\ge\max(20,18)=20$. Le piège est de ne retenir que le span, ou d'additionner deux bornes inférieures qui doivent être comparées, non additionnées. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-700658f7c70c3818d2dcff93e3ee64a80d63c057e21097c96ba1f33cf8c28633

> [!failure] Quiz — incorrect ✗
> Dans le modèle idéal d'Amdahl, une fraction $f=0{,}08$ du temps séquentiel est incompressible. Quand $P$ tend vers l'infini, quelle est la limite supérieure de l'accélération $T_1/T_P$ ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Diagnostic ciblé sur la confusion antérieure entre la fraction séquentielle et son inverse. Source : « Chapitre 1 -- Introduction », section « Loi d'Amdahl ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Elle croît sans limite avec $P$.
> 2. $12{,}5$
> 3. $0{,}08$
> 4. $8$
>
> Réponse choisie : 3. $0{,}08$
> Résultat : incorrect ✗
> Bonne réponse : 2. $12{,}5$
> Confiance : sûr
>
> Explication :
> La loi donne $\operatorname{Speedup}_P\le 1/(f+(1-f)/P)$. À la limite $P\to\infty$, le terme parallèle tend vers zéro et il reste $1/f=1/0{,}08=12{,}5$. La fraction séquentielle est le plancher du temps normalisé, pas la borne de l'accélération. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « Loi d'Amdahl » (et confirmation dans `Repères -- modèles et complexité parallèle.md`, section « Loi d'Amdahl »).
> ^quiz-ac2403c4026400ae69ffe50b2fa443024e585517fd82143f4ca2434e5d6caa6e

> [!failure] Quiz — incorrect ✗
> Un programme a $20\%$ de travail séquentiel et utilise $P=4$ processeurs, sans surcoût. Selon la borne d'Amdahl, quelle affirmation est correcte pour le temps normalisé $T_P/T_1$ et le gain maximal ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Je vérifie si l'erreur précédente portait sur la limite seulement ou sur le sens des quantités de la loi. Source : « Chapitre 1 -- Introduction », section « Loi d'Amdahl ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $T_P/T_1\ge 0{,}4$ et le gain est au plus $2{,}5$.
> 2. $T_P/T_1\ge 0{,}25$ et le gain est au plus $4$.
> 3. $T_P/T_1\ge 0{,}2$ et le gain est au plus $5$.
> 4. $T_P/T_1\ge 2{,}5$ et le gain est au plus $0{,}4$.
>
> Réponse choisie : 3. $T_P/T_1\ge 0{,}2$ et le gain est au plus $5$.
> Résultat : incorrect ✗
> Bonne réponse : 1. $T_P/T_1\ge 0{,}4$ et le gain est au plus $2{,}5$.
> Confiance : sûr
>
> Note :
> le gain est alros au plus 1/f puisque la partie parallélisée tend vers 0
>
> Explication :
> La fraction séquentielle est $f=0{,}2$, donc $T_P/T_1\ge f+(1-f)/P=0{,}2+0{,}8/4=0{,}4$. L'accélération est l'inverse de ce rapport, au plus $1/0{,}4=2{,}5$. C'est la loi d'Amdahl du chapitre, section « Loi d'Amdahl »; elle montre que le temps restant n'est pas simplement $fT_1$ tant que $P$ est fini.
> ^quiz-ecff476d74711a92ba1b0ce102fed6779a217d5a17cd3ba5df2b4307433b235a

> [!success] Quiz — correct ✓
> On compare un algorithme en augmentant $P$. Dans l'expérience X, la taille d'entrée $N$ reste fixe. Dans Y, $N$ croît avec $P$ pour garder approximativement le travail par processeur constant. Quelle classification correspond au cours ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Dernier axe de révision du chapitre : définir l'expérience de scalabilité. Source : « Chapitre 1 -- Introduction », section « Scalabilité ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. X est une scalabilité forte ; Y est une scalabilité faible.
> 2. X et Y sont toutes deux des scalabilités fortes.
> 3. X est une scalabilité faible ; Y est une scalabilité forte.
> 4. X et Y sont toutes deux des scalabilités faibles.
>
> Réponse choisie : 1. X est une scalabilité forte ; Y est une scalabilité faible.
> Résultat : correct ✓
> Bonne réponse : 1. X est une scalabilité forte ; Y est une scalabilité faible.
> Confiance : sûr
>
> Note :
> c'est mots pourmots les définitions des deux scalabiltiées
>
> Explication :
> La scalabilité forte fixe $N$ et observe comment $T(N,P)$ varie avec $P$. La scalabilité faible augmente aussi la taille, souvent de façon à conserver un travail par processeur constant ; il faut préciser la relation $N=N(P)$ pour définir l'expérience. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « Scalabilité ».
> ^quiz-90f227a1cc811fc84b6ba3909c83d14ebbe535fc438dc970655282ae581c9346

> [!success] Quiz — correct ✓
> Un algorithme utilise $P=8$ processeurs pendant $T_P=5$ unités de temps, mais certains processeurs peuvent attendre. Dans la convention simplifiée du cours, quelle conclusion est justifiée ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Vérification des mesures : temps, travail et coût énergétique approché. Source : « Chapitre 1 -- Introduction », section « Énergie (modèle simplifié) », et « Repères -- modèles et complexité parallèle », section « Trois quantités à distinguer ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. L'énergie réelle vaut nécessairement $40$ unités, indépendamment de la machine.
> 2. Le travail vaut $40$ ; le coût énergétique est égal au travail par définition.
> 3. Le span vaut $5$ et le travail vaut $40$, quel que soit l'usage des processeurs.
> 4. Le coût simplifié vaut $40$ ; ce n'est ni une mesure du travail ni une loi physique générale.
>
> Réponse choisie : 4. Le coût simplifié vaut $40$ ; ce n'est ni une mesure du travail ni une loi physique générale.
> Résultat : correct ✓
> Bonne réponse : 4. Le coût simplifié vaut $40$ ; ce n'est ni une mesure du travail ni une loi physique générale.
> Confiance : sûr
>
> Explication :
> La convention annoncée est $E\approx P T_P$, donc ici $8\cdot5=40$. Elle donne un coût énergétique simplifié sous hypothèse de puissance constante par processeur. Elle ne définit pas le travail $W$ (nombre total d'opérations) et n'est pas une loi physique universelle. Sources : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « Énergie (modèle simplifié) » ; `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-d58c4890ba0ce11d4ae89a017e9b5661041792d0a90a3632b4101e63b82c63f5

> [!abstract] PI

## Sondage avancé

Pas de sondage web avancé : le chapitre et la fiche de repères suffisent pour localiser les points pertinents à cette révision.

## Objectif de l’apprenant

Ton objectif est bien la révision finale du chapitre 1, pour maîtriser les définitions **et savoir reconstruire les raisonnements/preuves**, plutôt que réciter les formules. Je vais donc sonder la reconstruction de deux bornes centrales avant de choisir l’ordre de reprise.

## Vérification du raisonnement

Premier repérage : les distinctions travail/span, scalabilité forte/faible et coût simplifié $PT_P$ sont correctes (la borne combinée $W/P$ et $S$ reste hésitante). En revanche, tu as appliqué $f$ comme temps plancher à un nombre fini de processeurs et confondu ce plancher avec le gain maximal, tout en connaissant l’inverse $1/f$ comme limite asymptotique. Explique maintenant les raisonnements qui produisent ces bornes, sans chercher à réciter le résultat.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Reconstitue les deux raisonnements ci-dessous comme si tu devais les démontrer à l’évaluation. Écris les étapes et justifie chaque passage ; si tu bloques, indique précisément où.
>
> 1. Pour un DAG de travail $W$, de span $S$ et exécuté sur $P$ processeurs, explique pourquoi le temps parallèle ne peut être inférieur ni à $W/P$, ni à $S$. Que peut-on alors conclure ?
> 2. Pour la loi d’Amdahl, pars d’un temps séquentiel $T_1$ composé d’une fraction $f$ séquentielle et d’une fraction $1-f$ parallélisable. Sous l’hypothèse idéale, reconstruis une borne sur $T_P$, puis sur l’accélération $T_1/T_P$. Distingue le cas de $P$ fini de la limite $P\to\infty$ et explique le sens de $f$ et de $1/f$.
>
> Concept : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Tu peux traiter les deux parties avec tes propres mots, notations ou petits exemples. L’intérêt est de voir si les formules se déduisent pour toi des contraintes de capacité et de dépendances, et non de vérifier une réponse apprise par cœur.
>
> Réponse : 1. En effet, le temps parallèle ne peut etre inférieur à w/p car w/p correspond au temps que vont prendre tous les processeurs à executer toutes les opérations en parallele. Il ne peut ni être inférieur au span S puisque le span décrit une chaine de dépendance : une opération ne peut être effectué que si les opérations dont elle dépend ont déjà été effectuée. On en conclue que Tp = max(W/P, S).

2. Dans cette situation, il faut séparer les deux calculs : d'abord, le calcul de la part séquentiel qui correspondà f T(N,1), puis le temps de la part parallélisable qui vaut le temps séquentiel divisé par le nombre de processeurs, multiplié par 1-f. On obtient donc T(N,P) >= fT(N,1) + (1-f)T(N,1)/P. De ce calcul découle directement par équivalence T(N,1)/T(N,P) <= 1/(f+(1-f)/P). Le sens de f étant déjà expliqué, si on prend P-> \infty, la derniere inégalité nous donne T(N,1)/T(N,P) <= 1/f : 1/f borne le gain de la parallélisation.

> [!abstract] PI

Analyse de ton raisonnement : la chaîne du **span** est bien comprise : les opérations dépendantes imposent une durée séquentielle. Pour $W/P$, l’intuition de capacité totale est bonne, mais $W/P$ n’est pas nécessairement « le temps que prennent effectivement les processeurs » : c’est une **borne inférieure**, car $P$ processeurs ne peuvent accomplir que $P$ opérations par pas. La conclusion correcte est $T_P\ge\max(W/P,S)$, pas une égalité garantie.

Ta dérivation d’Amdahl est solide : tu sépares les deux fractions, obtiens le temps plancher et inverses correctement la borne pour l’accélération. À temps fini, le terme $(1-f)/P$ reste présent ; dans la limite, seul le plancher $fT_1$ subsiste, d’où la limite de gain $1/f$. La distinction entre la limite et un $P$ fini est donc maintenant établie dans ton raisonnement.

Je vérifie le cadrage des définitions et preuves du chapitre avant de te proposer le parcours de révision.

> [!abstract] PI

J’ai terminé le diagnostic et analysé ton raisonnement. J’attends une dernière vérification du périmètre du chapitre avant de te présenter le plan ; je ne commence pas encore l’enseignement.

> [!abstract] PI

# Plan

## Approche

Je te propose une révision en partant des notions que tu as déjà bien identifiées, sans les réenseigner depuis zéro. On consolidera d’abord la formulation des bornes et leur justification — ton point de vigilance est de ne pas transformer une borne inférieure en égalité — puis on reconstruira la loi d’Amdahl à temps fini et à la limite. On terminera par les définitions de scalabilité et la convention énergétique, en insistant sur leurs hypothèses.

Le parcours reste dans le seul concept du syllabus [[S7/AlgorithmiqueParallele/syllabus#Travail, temps, span et loi d'Amdahl|Travail, temps, span et loi d'Amdahl]], à partir de [[S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle#Trois quantités à distinguer|Repères, « Trois quantités à distinguer »]] et du [[S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction#Loi d'Amdahl|Chapitre 1, « Loi d’Amdahl »]].

## Carte de dépendances

```mermaid
graph TD
    A["Opérations et dépendances du DAG"]
    B["Capacité de P processeurs"]
    C["Bornes W/P et S : T_P ≥ max(...)"]
    D["Accélération et efficacité"]
    E["Fraction séquentielle f + part parallélisable"]
    F["Amdahl à P fini, puis limite 1/f"]
    G["N fixe ou N(P) : scalabilité forte/faible"]
    H["Hypothèse de puissance constante : E ≈ P T_P"]

    A --> C
    B --> C
    C --> D
    E --> F
```

Les nœuds **D**, **G** et **H** sont des prolongements parallèles des définitions de base : on les reliera au même objectif d’analyser le temps et les ressources. Chaque nœud sera établi puis vérifié par une question de raisonnement ou un quiz, avec les preuves reconstruites pas à pas.

Valides-tu ce plan ?

> [!question] Question
> Valides-tu ce plan de révision ?
>
> Après ton accord, je fixerai le concept au journal de séance et commencerai l’enseignement, un nœud à la fois.
>
> 1. Oui, je valide
> 2. Non, je souhaite ajuster le périmètre ou l’ordre

> [!warning] Question — cancelled
> (user skipped)

> [!quote] YOU

A part la confusion sur l'égalité du temps parallele, considere tu que j'ai une bonne maitrise de ce chapitre ?

> [!abstract] PI

**Pas encore une maîtrise entièrement solide pour l’évaluation**, mais tu as une bonne base.

- Tu distingues correctement le travail et le span, et tu as reconnu les définitions de scalabilité et le coût énergétique simplifié.
- La confusion sur l’égalité est importante : les raisonnements imposent une **borne inférieure**, pas forcément le temps exact. Ta justification de $W/P$ est intuitive, mais elle reste à rendre plus précise.
- Pour Amdahl, tu as bien reconstruit la formule en raisonnant à voix haute. Mais tes réponses précédentes montrent que l’application à $P$ fini n’est pas encore stable : tu as confondu le plancher $f$ avec une borne sur le temps total. Savoir retrouver la formule une fois ne suffit pas encore à garantir que tu l’appliqueras sans hésitation.

Donc : **les notions sont en grande partie là, mais les preuves et les conditions d’application méritent encore une consolidation**. Le plan proposé cible justement ces points.

> [!quote] YOU

go ahead

> [!abstract] PI

# Enseignement

## Nœud 1 — Temps, travail, span et bornes inférieures

### Motivation

Pour juger si une exécution parallèle est rapide, il faut séparer deux obstacles : la quantité totale d’opérations à réaliser et les dépendances qui forcent certaines opérations à attendre. C’est précisément pourquoi le temps seul ne suffit pas à décrire un algorithme.

### Établissement

Les définitions sont :

- $T_P$ : le temps parallèle, en nombre de pas dans le modèle considéré ;
- $W$ : le travail, c’est-à-dire le nombre total d’opérations élémentaires ;
- $S$ : le span, longueur du plus long chemin de dépendances dans le DAG.

Deux arguments donnent des planchers distincts.

1. **Capacité totale.** En $t$ pas, $P$ processeurs peuvent réaliser au plus $Pt$ opérations. Pour en réaliser $W$, il faut donc $Pt\ge W$, soit $t\ge W/P$.
2. **Dépendances.** Les opérations d’un même chemin de dépendances doivent se dérouler dans l’ordre. Le plus long chemin contient $S$ opérations, donc il faut au moins $S$ pas.

Les deux contraintes s’appliquent simultanément :

$$
T_P\ge \max\left(\frac WP,S\right).
$$

Attention à la force de la conclusion : cette relation donne une **borne inférieure**, pas une formule exacte du temps. Les contraintes disent qu’on ne peut pas faire mieux que ce plancher ; elles ne garantissent pas que l’on puisse l’atteindre. C’est la correction essentielle de ton premier raisonnement.

### Lien

$W/P$ vient de la capacité de calcul totale ; $S$ vient de l’ordre imposé par les dépendances. Comme l’exécution doit respecter les deux, on retient la plus contraignante des deux bornes, donc leur maximum — jamais leur égalité avec le temps réel sans argument supplémentaire. Voir [[S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle#Trois quantités à distinguer|« Trois quantités à distinguer »]].

### Vérification

Réponds à ce cas de diagnostic : si l’analyse donne seulement $T_P\ge 12$, que permet-on d’affirmer sur le temps réellement obtenu ?

> [!success] Quiz — correct ✓
> Pour un algorithme donné, l’analyse établit $T_P\ge 12$. Quelle conclusion est justifiée sans autre information ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Vérification de la nuance borne/égalité, après avoir corrigé l’inférence $T_P=\max(W/P,S)$. Source : « Repères -- modèles et complexité parallèle », section « Trois quantités à distinguer ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Le temps réel vaut $12$ seulement si $P=1$.
> 2. Le temps réel est au plus $12$.
> 3. Le temps réel est au moins $12$ ; il peut être plus grand.
> 4. Le temps réel vaut exactement $12$.
>
> Réponse choisie : 3. Le temps réel est au moins $12$ ; il peut être plus grand.
> Résultat : correct ✓
> Bonne réponse : 3. Le temps réel est au moins $12$ ; il peut être plus grand.
> Confiance : sûr
>
> Explication :
> Le signe $\ge$ indique une borne inférieure : l’analyse garantit que l’exécution ne peut prendre moins de 12, mais ne dit pas qu’un ordonnancement réalisant exactement 12 existe. Pour le chapitre, on a $T_P\ge\max(W/P,S)$ ; les notes ne démontrent pas que cette borne est atteignable. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-0619a0ad5b43e41527878d736060d4a127e8b177b8e4a4ecda0d6f33f1824c94

> [!abstract] PI

## Nœud 2 — Accélération, efficacité et optimalité en travail

### Motivation

Une fois qu’on sait ce qui contraint le temps parallèle, il faut pouvoir comparer l’exécution à une référence séquentielle. Mais « accélérer » et « faire peu d’opérations » ne sont pas la même propriété.

### Établissement

Avec $T_1$ le temps séquentiel de référence et $T_P$ le temps parallèle :

$$
\operatorname{Speedup}_P=\frac{T_1}{T_P},
\qquad
\operatorname{Efficiency}_P=\frac{\operatorname{Speedup}_P}{P}.
$$

L’accélération compare les deux temps. L’efficacité rapporte ce gain au nombre de processeurs. Une efficacité idéale égale à 1 correspond à une accélération égale à $P$.

Le travail optimal est un autre critère : l’algorithme est à travail optimal lorsque

$$
W(N)=\Theta(T_1(N)).
$$

Il compare le nombre total d’opérations de l’algorithme parallèle au temps de la référence séquentielle. Il ne découle pas automatiquement d’une accélération élevée : l’un mesure un rapport de temps, l’autre le volume total de calcul. Source : [[S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle#Accélération et efficacité|« Accélération et efficacité »]].

### Lien

Les bornes sur $T_P$ du nœud précédent limitent donc l’accélération qu’on peut espérer. Elles ne suffisent pas à elles seules à dire si le travail total reste optimal : ce sont deux questions différentes.

### Vérification

Je vérifie que tu peux distinguer les trois définitions même lorsqu’elles sont présentées ensemble.

> [!success] Quiz — correct ✓
> Quelle association correspond aux définitions du cours ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Vérification des trois critères distincts, après le rappel sur accélération, efficacité et travail optimal. Source : « Repères -- modèles et complexité parallèle », section « Accélération et efficacité ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Speedup $=T_1/T_P$ ; efficacité $=P/\mathrm{Speedup}$ ; optimalité en travail : $W=\Theta(T_1)$.
> 2. Speedup $=T_1/T_P$ ; efficacité $=\mathrm{Speedup}/P$ ; optimalité en travail : $W=\Theta(T_1)$.
> 3. Speedup $=T_P/T_1$ ; efficacité $=\mathrm{Speedup}/P$ ; optimalité en travail : $W=\Theta(T_1)$.
> 4. Speedup $=T_1/T_P$ ; efficacité $=\mathrm{Speedup}/P$ ; optimalité en travail : $W=\Theta(T_P)$.
>
> Réponse choisie : 2. Speedup $=T_1/T_P$ ; efficacité $=\mathrm{Speedup}/P$ ; optimalité en travail : $W=\Theta(T_1)$.
> Résultat : correct ✓
> Bonne réponse : 2. Speedup $=T_1/T_P$ ; efficacité $=\mathrm{Speedup}/P$ ; optimalité en travail : $W=\Theta(T_1)$.
> Confiance : sûr
>
> Explication :
> L'accélération compare le temps séquentiel au temps parallèle, $T_1/T_P$. L'efficacité normalise cette accélération par le nombre de processeurs $P$. Le travail optimal compare le travail total $W$ à la référence séquentielle $T_1$, soit $W=\Theta(T_1)$. Les critères sont distincts. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Accélération et efficacité ».
> ^quiz-6b3730b772a90b4bf51fa18de4a663428a4f252403a96d5c9fc58a5196db7074

> [!abstract] PI

## Nœud 3 — Loi d’Amdahl : plancher du temps, plafond du gain

### Motivation

La borne de span explique qu’une chaîne de dépendances résiste à l’ajout de processeurs. Amdahl isole la même idée à l’échelle du temps séquentiel : même si on parallélise une grande partie du calcul, une fraction séquentielle subsiste.

### Établissement

Soit $f$ la fraction du temps séquentiel qui est intrinsèquement séquentielle ; la fraction $1-f$ est supposée parfaitement parallélisable. On normalise d’abord le temps séquentiel à $T_1$.

- La part séquentielle demande $fT_1$ : elle n’est pas réduite par $P$.
- La part parallèle demande idéalement au moins $(1-f)T_1/P$.

En additionnant ces phases, on obtient :

$$
T_P\ge fT_1+\frac{(1-f)T_1}{P},
\qquad
\frac{T_P}{T_1}\ge f+\frac{1-f}{P}.
$$

Comme les temps sont positifs, on peut inverser le rapport : plus le temps parallèle a un plancher élevé, plus l’accélération maximale est basse.

$$
\operatorname{Speedup}_P=\frac{T_1}{T_P}
\le \frac{1}{f+(1-f)/P}.
$$

Il faut distinguer les deux cas :

- **$P$ fini** : la part parallélisable contribue encore au temps ; le plancher n’est pas seulement $fT_1$.
- **$P\to\infty$** : cette contribution tend vers zéro ; le temps normalisé reste au moins $f$, donc l’accélération est plafonnée par $1/f$.

Par exemple, avec $f=0{,}2$ et $P=4$, le temps normalisé est au moins $0{,}4$ et le gain au plus $2{,}5$. Si $P$ tend vers l’infini, le plafond devient $1/0{,}2=5$. La réponse précédente $0{,}2$ correspondait seulement au plancher asymptotique du **temps normalisé**, et non au temps normalisé à $P$ fini ni au gain.

Ces conclusions dépendent des hypothèses idéales : fraction séquentielle incompressible, reste parfaitement parallélisable. Source : [[S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction#Loi d'Amdahl|« Loi d’Amdahl »]].

### Lien

Amdahl traduit une dépendance incompressible en limite de performance : $f$ est le plancher du temps normalisé à mesure que $P$ croît ; son inverse $1/f$ est le plafond de l’accélération. C’est la même distinction « contrainte sur le temps » puis « borne sur le gain » que nous avons utilisée dans les nœuds précédents.

### Vérification

Le quiz réactive ta confusion sur le cas fini, avec d’autres valeurs. Il faut distinguer le plancher du temps pour $P$ processeurs du plafond asymptotique du gain.

> [!success] Quiz — correct ✓
> Une fraction $f=\frac14$ du temps séquentiel est incompressible ; le reste est parfaitement parallélisable. Avec $P=3$, quelle paire de bornes découle d’Amdahl ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Réactivation ciblée de la confusion antérieure entre le temps normalisé à $P$ fini et la limite de gain. Cette fois, distingue le plancher du temps pour $P=3$ de la limite quand $P\to\infty$. Source : « Chapitre 1 -- Introduction », section « Loi d'Amdahl ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $T_P/T_1\ge 2$ ; le gain est au plus $\frac12$ pour $P=3$ et au plus $4$ à la limite.
> 2. $T_P/T_1\ge \frac14$ ; le gain est au plus $4$ pour $P=3$ et à la limite.
> 3. $T_P/T_1\ge \frac12$ ; le gain est au plus $2$ pour $P=3$ et au plus $4$ à la limite.
> 4. $T_P/T_1\ge \frac34$ ; le gain est au plus $\frac43$ pour $P=3$ et au plus $4$ à la limite.
>
> Réponse choisie : 3. $T_P/T_1\ge \frac12$ ; le gain est au plus $2$ pour $P=3$ et au plus $4$ à la limite.
> Résultat : correct ✓
> Bonne réponse : 3. $T_P/T_1\ge \frac12$ ; le gain est au plus $2$ pour $P=3$ et au plus $4$ à la limite.
> Confiance : sûr
>
> Explication :
> À $P=3$, le temps normalisé vérifie $T_P/T_1\ge f+(1-f)/P=1/4+(3/4)/3=1/2$, donc le gain est au plus $2$. À la limite $P\to\infty$, le temps normalisé reste au moins $1/4$ et le gain maximal est $1/f=4$. Ainsi, $f$ est un plancher de temps, tandis que $1/f$ est le plafond asymptotique du gain. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « Loi d'Amdahl ».
> ^quiz-6d293a3534f3170195d1f6fa35fb5fb07b7e07020ded222bf92c8e2643c2e81a

> [!abstract] PI

## Nœud 4 — Scalabilité : préciser ce qui varie

### Motivation

Dire qu’un algorithme « passe mieux à l’échelle » n’a de sens que si l’expérience est définie : augmente-t-on seulement le nombre de processeurs, ou aussi la taille du problème ?

### Établissement

- **Scalabilité forte** : on fixe $N$ et on étudie comment le temps $T(N,P)$ baisse lorsque $P$ augmente.
- **Scalabilité faible** : on augmente $N$ en même temps que $P$, selon une loi $N=N(P)$ — souvent pour garder un travail par processeur à peu près constant — et on étudie le temps obtenu.

La précision $N=N(P)$ est essentielle : sans elle, on ne sait pas quelle famille de problèmes est comparée quand $P$ grandit. Il n’existe pas une règle universelle imposant une croissance particulière de $N$ ; elle dépend du problème et de l’expérience choisie. Source : [[S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction#Scalabilité|« Scalabilité »]].

### Lien

Amdahl raisonne à taille et fractions données ; la scalabilité demande d’expliciter ce qui arrive à la taille d’entrée quand on ajoute des ressources. Une comparaison de performances n’est interprétable qu’une fois cette variation spécifiée.

### Vérification

Cette fois, je teste la condition qui rend une étude de scalabilité faible interprétable, plutôt que de te faire réciter les deux définitions.

> [!success] Quiz — correct ✓
> Un rapport affirme étudier la scalabilité faible et trace $T(N(P),P)$ quand $P$ augmente, mais ne donne jamais la relation entre $N$ et $P$. Que manque-t-il pour définir précisément l’expérience ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Vérification du point subtil : une scalabilité faible requiert une taille d’entrée déterminée en fonction de $P$. Question nouvelle par rapport au diagnostic de définition directe. Source : « Chapitre 1 -- Introduction », section « Scalabilité ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Le temps séquentiel $T_1$ qui ne dépend pas de la taille d'entrée.
> 2. La loi $N=N(P)$ qui indique comment la taille varie avec le nombre de processeurs.
> 3. Le nombre maximal de processeurs, au-delà duquel la scalabilité faible cesse.
> 4. La fraction séquentielle $f$ qui est identique pour toutes les tailles d'entrée.
>
> Réponse choisie : 2. La loi $N=N(P)$ qui indique comment la taille varie avec le nombre de processeurs.
> Résultat : correct ✓
> Bonne réponse : 2. La loi $N=N(P)$ qui indique comment la taille varie avec le nombre de processeurs.
> Confiance : sûr
>
> Note :
> définition de la scalabiltié faible : on fait varier P et N tel que N=N(P) pour garantir la répartition des taches sur tou sles processeurs
>
> Explication :
> Pour une scalabilité faible, la taille augmente avec le nombre de processeurs. Sans la relation $N=N(P)$, on ne sait pas quels problèmes sont comparés et la limite du temps n’est pas définie précisément. Le cours précise que la loi dépend du problème et doit être donnée. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « Scalabilité ».
> ^quiz-d5f97271fc6237c25cc9517fc71e84e90dca6d9da7c01fb143f3768c11217ceb

> [!abstract] PI

## Nœud 5 — Coût énergétique simplifié : ne pas le confondre avec le travail

### Motivation

Même avec une bonne mesure du temps, comparer deux exécutions demande parfois de compter les ressources mobilisées pendant ce temps. Le cours introduit alors une approximation énergétique, mais avertit qu’elle n’est ni une mesure universelle ni le travail de l’algorithme.

### Établissement

Sous l’hypothèse simplificatrice d’une puissance constante par processeur, les notes utilisent :

$$
E(N,P)\approx P\,T_P(N).
$$

Cette expression est un coût en « processeurs × temps ». Le travail $W$, lui, compte les opérations élémentaires effectuées. Si des processeurs attendent, le produit $PT_P$ les compte tout de même pendant la durée de l’exécution, alors que $W$ ne compte que les opérations. Ils ne sont donc pas interchangeables. Et la puissance réelle dépend de la machine et de l’exécution : le cours ne pose pas $PT_P$ comme loi physique générale. Sources : [[S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction#Énergie (modèle simplifié)|« Énergie (modèle simplifié) »]] et [[S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle#Trois quantités à distinguer|« Trois quantités à distinguer »]].

### Lien

On a maintenant quatre mesures qui répondent à des questions différentes : $T_P$ pour la durée, $W$ pour le nombre d’opérations, $S$ pour la profondeur des dépendances, et $PT_P$ pour le coût énergétique **approché** selon la convention du cours.

### Vérification

Le dernier contrôle vérifie surtout si tu gardes séparés le travail et le produit « nombre de processeurs × temps », y compris quand une ressource attend.

> [!success] Quiz — correct ✓
> Un algorithme utilise $P$ processeurs durant $T_P$ unités de temps ; certains processeurs restent parfois inactifs. Quelle interprétation distingue correctement le modèle énergétique simplifié du travail ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Vérification finale de la distinction entre travail et coût énergétique approximé, sans répéter le calcul numérique du diagnostic. Sources : « Chapitre 1 -- Introduction », section « Énergie (modèle simplifié) » ; « Repères -- modèles et complexité parallèle », section « Trois quantités à distinguer ». Ajoute dans la note ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $PT_P$ approxime le coût en processeurs-temps ; $W$ compte les opérations, donc ils peuvent différer.
> 2. $PT_P=W$ dès que le processeur le plus lent termine ; les attentes ne comptent pas.
> 3. $PT_P$ donne l'énergie physique exacte ; $W$ donne la consommation par processeur.
> 4. $PT_P$ compte les opérations utiles ; $W$ mesure la durée totale des processeurs.
>
> Réponse choisie : 1. $PT_P$ approxime le coût en processeurs-temps ; $W$ compte les opérations, donc ils peuvent différer.
> Résultat : correct ✓
> Bonne réponse : 1. $PT_P$ approxime le coût en processeurs-temps ; $W$ compte les opérations, donc ils peuvent différer.
> Confiance : sûr
>
> Explication :
> Dans la convention des notes, $E\approx PT_P$ est un coût énergétique simplifié sous hypothèse de puissance constante par processeur. $W$ est le nombre total d’opérations élémentaires. Les processeurs inactifs pendant une partie du temps contribuent au produit $PT_P$, tandis qu’ils n’ajoutent pas d’opérations à $W$. La convention n’est pas une loi physique générale. Sources : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « Énergie (modèle simplifié) » ; `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-404c3bccb77cb24b434afae39c765fb25eb5182bc3bfef8ff38b199bddb624ed

> [!question] Question
> À la fin de cette révision, quels thèmes ou concepts du chapitre 1 restent opaques, même seulement en partie ? Nomme librement tout ce qui te vient à l’esprit.
>
> Tu peux aussi répondre qu’aucun point ne te semble opaque pour le moment. Cette réflexion ne modifie pas le statut de maîtrise, qui est évalué séparément par les quiz.

> [!example] Answer
> aucun

> [!abstract] PI

Tu indiques qu’**aucun** thème ne reste opaque. Je garde ce ressenti séparé du statut de maîtrise : le concept reste **fragile** dans `etat.md`, car le statut « acquis » demande une vérification correcte lors d’une séance ultérieure.

**Acquis aujourd’hui :** tu as correctement vérifié la distinction entre borne et égalité, la loi d’Amdahl à $P$ fini et à la limite, les définitions de scalabilité, et la différence entre $W$ et le coût $PT_P$.

**Fragile :** reconstruire seul et rigoureusement les bornes $W/P$ et $S$, sans conclure que leur maximum est nécessairement le temps réel ; confirmer plus tard la stabilité d’Amdahl.

**Prochaine étape :** refaire ces deux démonstrations sans aide, puis résoudre un exemple inédit d’Amdahl avant de considérer le chapitre comme acquis.
