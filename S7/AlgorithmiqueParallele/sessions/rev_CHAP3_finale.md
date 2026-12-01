---
matiere: "AlgorithmiqueParallele"
date: 2026-11-15
concepts: ["Tri randomisé et concentration de Chernoff"]
---

> [!quote] YOU

Tu dois utiliser le skill teach pour m'aider à faire les révisions finales du Chapitre 3 d'algorithmique parallèle. L'objectif est de bien maitriser les définitions et preuves du chapitre en vue d'une évaluation. Pour cela, tu pourras préferer l'outil de probe de raisonnement pour me faire écrire des réponses (permet de valider mes connaissances de manière plus solide).

> [!abstract] PI

# Probe
## Sondage initial

Je commence par vérifier les deux briques qui soutiennent toute la preuve : le coût d’une partition parallèle, puis ce que la concentration doit garantir sur une branche. Les questions seront adaptées à tes réponses.

## Sondage avancé

On le fera seulement si les questions du cours montrent que tu maîtrises déjà les niveaux de base.

## Objectif de l’apprenant

Ton objectif annoncé est clair : maîtriser les définitions et les preuves du chapitre pour l’évaluation. Je le préciserai après le diagnostic.

## Vérification du raisonnement

Je réserverai un raisonnement libre au moment où il sera utile d’évaluer une preuve entière ou un lien entre plusieurs étapes.

> [!success] Quiz — correct ✓
> Pour un sous-tableau de taille $M$, quelle analyse correspond à la partition parallèle décrite dans le cours ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Temps $O(\log M)$ et travail $O(M)$ ; au même niveau, les sous-tableaux sont traités simultanément.
> 2. Temps $O(\log M)$ et travail $O(M)$ ; au même niveau, les temps des sous-tableaux s’additionnent.
> 3. Temps $O(M)$ et travail $O(\log M)$ ; au même niveau, les sous-tableaux sont traités simultanément.
> 4. Temps $O(1)$ et travail $O(M)$ ; le scan préfixe ne contribue pas au temps.
>
> Réponse choisie : 1. Temps $O(\log M)$ et travail $O(M)$ ; au même niveau, les sous-tableaux sont traités simultanément.
> Résultat : correct ✓
> Bonne réponse : 1. Temps $O(\log M)$ et travail $O(M)$ ; au même niveau, les sous-tableaux sont traités simultanément.
> Confiance : sûr
>
> Explication :
> Les comparaisons sont parallèles, puis le scan préfixe coûte $O(\log M)$ temps et le travail total reste $O(M)$. À un niveau donné, les sous-tableaux disjoints sont partitionnés en parallèle : la durée est celle du plus grand, pas la somme des durées. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Tri randomisé.md`, section « II — Partition parallèle d'un sous-tableau » ; confirmation détaillée dans `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 1.
> ^quiz-cde4963a86b2dfea5d64146f14974611206dc1e85a9282dca384961d2ed7f62e

> [!success] Quiz — correct ✓
> Dans l’analyse du chapitre, que garantit la propriété d’un pivot « bon » ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Son rang est dans le premier quart, donc le côté gauche a une taille au plus environ $M/4$.
> 2. Il réduit chacun des deux côtés à une taille au plus environ $M/2$.
> 3. Son rang est dans la moitié centrale, donc le plus grand côté a une taille au plus environ $3M/4$.
> 4. Il est choisi uniformément, donc les deux côtés ont presque sûrement la même taille.
>
> Réponse choisie : 3. Son rang est dans la moitié centrale, donc le plus grand côté a une taille au plus environ $3M/4$.
> Résultat : correct ✓
> Bonne réponse : 3. Son rang est dans la moitié centrale, donc le plus grand côté a une taille au plus environ $3M/4$.
> Confiance : sûr
>
> Explication :
> Un pivot bon est défini par un rang dans la moitié centrale, approximativement entre $M/4$ et $3M/4$. Il garantit que le plus grand sous-problème représente au plus environ $3M/4$ de la taille courante, à l’arrondi près. Être choisi uniformément ne signifie pas que chaque pivot est équilibré ; la bonne propriété est la probabilité constante d’en obtenir un. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 2 « Pivot équilibré ».
> ^quiz-e68b118a676c8873ddf99f0be12ccfde8c1cabe55e202971006f5b127d4e7ee0

> [!success] Quiz — correct ✓
> Si un pivot est tiré uniformément dans un sous-tableau assez grand, quelle affirmation sur les pivots bons est justifiée par la fiche ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. La probabilité d’être bon décroît à $1/M$ lorsque le sous-tableau grandit.
> 2. Chaque tirage a une probabilité conditionnelle d’au moins $1/2$ d’être bon, tant que le sous-problème est actif.
> 3. Chaque tirage est bon avec probabilité $1$, puisque le pivot est tiré uniformément.
> 4. La probabilité d’être bon vaut $1/2$ seulement pour le premier pivot de toute la récursion.
>
> Réponse choisie : 2. Chaque tirage a une probabilité conditionnelle d’au moins $1/2$ d’être bon, tant que le sous-problème est actif.
> Résultat : correct ✓
> Bonne réponse : 2. Chaque tirage a une probabilité conditionnelle d’au moins $1/2$ d’être bon, tant que le sous-problème est actif.
> Confiance : sûr
>
> Explication :
> Pour les tailles suffisamment grandes, un pivot uniforme tombe dans la moitié centrale avec probabilité au moins $1/2$. Cette garantie est conditionnelle à l’historique de la branche et reste vraie tant que son sous-problème est actif. Les petites tailles sont traitées comme cas de base. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 2 « Pivot équilibré » et début de la section 3.
> ^quiz-d57343fe3dd7a16f7ee4d187a6471003cd26c6e44fe3b2879541c2f03a808214

> [!success] Quiz — correct ✓
> Pour une branche fixée, on considère $X$, le nombre de pivots bons parmi $32\log_2N$ étapes. Quelle affirmation exprime le rôle de la borne inférieure de Chernoff dans la preuve ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Elle garantit que $X$ est exactement égal à son espérance pour chaque branche.
> 2. Elle transforme directement le nombre de branches de l’arbre en une variable binomiale.
> 3. Elle borne la probabilité que $X$ dépasse son espérance, donc qu’il y ait trop de pivots bons.
> 4. Elle borne la probabilité que $X$ soit très inférieur à son espérance, donc qu’il manque des pivots bons.
>
> Réponse choisie : 4. Elle borne la probabilité que $X$ soit très inférieur à son espérance, donc qu’il manque des pivots bons.
> Résultat : correct ✓
> Bonne réponse : 4. Elle borne la probabilité que $X$ soit très inférieur à son espérance, donc qu’il manque des pivots bons.
> Confiance : sûr
>
> Explication :
> La preuve a besoin d’exclure l’événement défavorable « pas assez de pivots bons » le long d’une branche. La borne inférieure de Chernoff majore la probabilité que $X<(1-\delta)\mu$ ; elle ne rend pas le compte exactement égal à l’espérance. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3 « Concentration et union sur les éléments ».
> ^quiz-f3f9ffbc187ad504b30071095c635c8974c2a5a67545395a41a3fbcd7143b96a

> [!failure] Quiz — incorrect ✗
> Pourquoi la preuve applique-t-elle une union bound sur les $N$ éléments plutôt que sur toutes les branches binaires possibles de l’arbre ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Chaque branche non vide contient un élément, donc contrôler le chemin de chaque élément contrôle toutes les branches non vides.
> 2. Une union bound sur les branches est impossible dès que l’arbre est aléatoire.
> 3. La probabilité d’échec d’un élément est nulle, donc l’union sur les éléments est exacte.
> 4. Il existe exactement $N$ branches dans l’arbre de récursion, une par élément.
>
> Réponse choisie : 2. Une union bound sur les branches est impossible dès que l’arbre est aléatoire.
> Résultat : incorrect ✗
> Bonne réponse : 1. Chaque branche non vide contient un élément, donc contrôler le chemin de chaque élément contrôle toutes les branches non vides.
> Confiance : hésitant
>
> Explication :
> Si une branche non vide est trop longue, tout élément qui la suit possède un chemin trop long. Il suffit donc de borner l’échec pour chacun des $N$ éléments puis d’unir ces événements ; on évite une union sur un ensemble bien plus grand de branches binaires possibles. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3, encadré « Pourquoi l’union porte sur les éléments ».
> ^quiz-3b7b5984e36e14ecaf0233e76acf48f0c90080b8b58c5af2fa698ae3419a5000

> [!success] Quiz — correct ✓
> Dans le choix de constantes de la fiche, on a $n=32\log_2N$, $p=1/2$, donc $\mu=16\log_2N$. Pour garantir au moins $2{,}5\log_2N$ pivots bons, quelle valeur de $\delta$ utilise-t-on dans $\Pr[X<(1-\delta)\mu]$ ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $\delta=5/32$, car $16-2{,}5=13{,}5$.
> 2. $\delta=27/32$, car $(1-\delta)16=2{,}5$.
> 3. $\delta=1/2$, car la probabilité d’un pivot bon vaut au moins $1/2$.
> 4. $\delta=2{,}5/16$, car le seuil est cette fraction de l’espérance.
>
> Réponse choisie : 2. $\delta=27/32$, car $(1-\delta)16=2{,}5$.
> Résultat : correct ✓
> Bonne réponse : 2. $\delta=27/32$, car $(1-\delta)16=2{,}5$.
> Confiance : deviné
>
> Explication :
> On impose $(1-\delta)\mu=2{,}5\log_2N$ avec $\mu=16\log_2N$, donc $1-\delta=2{,}5/16=5/32$ et $\delta=27/32$. Attention à distinguer la fraction du seuil dans l’espérance ($5/32$) de la déviation relative ($27/32$). Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3.
> ^quiz-48416a830397c25bb767f5ad002882c1f76ced9d01c034978bc89a70f3b3841e

> [!success] Quiz — correct ✓
> Pour un élément fixé, supposons que la probabilité que son chemin soit trop long est au plus $N^{-c}$ avec $c>1$. Quelle borne obtient-on pour l’existence d’au moins un élément au mauvais chemin ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Au plus $N^c$, car les probabilités s’additionnent sans normalisation.
> 2. Exactement $1-(1-N^{-c})^N$, car les chemins des éléments sont indépendants.
> 3. Au plus $N^{1-c}$, en sommant les probabilités d’échec des $N$ éléments.
> 4. Au plus $N^{-c}$, car l’union ne change pas la probabilité d’un événement.
>
> Réponse choisie : 3. Au plus $N^{1-c}$, en sommant les probabilités d’échec des $N$ éléments.
> Résultat : correct ✓
> Bonne réponse : 3. Au plus $N^{1-c}$, en sommant les probabilités d’échec des $N$ éléments.
> Confiance : sûr
>
> Explication :
> L’inégalité de l’union donne $\Pr[\bigcup_{x}\text{échec}(x)]\leq\sum_x\Pr[\text{échec}(x)]\leq N\cdot N^{-c}=N^{1-c}$. Elle ne nécessite pas l’indépendance des événements. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3.
> ^quiz-834eec412dba8976a6cfa35c338d3662cd65486ca8ea43a27e6f42eada37a6ec

> [!failure] Quiz — incorrect ✗
> La preuve donne une profondeur $O(\log N)$ avec haute probabilité. Sachant qu’un niveau coûte $O(\log N)$ en temps et $O(N)$ en travail, quelles bornes totales en déduire ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Temps $O(N\log N)$ et travail $O(\log^2N)$, avec haute probabilité.
> 2. Temps $O(\log^2N)$ et travail $O(N)$, car le travail ne s’accumule pas entre niveaux.
> 3. Temps $O(\log N)$ et travail $O(N)$, car les niveaux s’exécutent tous ensemble.
> 4. Temps $O(\log^2N)$ et travail $O(N\log N)$, avec haute probabilité.
>
> Réponse choisie : 2. Temps $O(\log^2N)$ et travail $O(N)$, car le travail ne s’accumule pas entre niveaux.
> Résultat : incorrect ✗
> Bonne réponse : 4. Temps $O(\log^2N)$ et travail $O(N\log N)$, avec haute probabilité.
> Confiance : hésitant
>
> Explication :
> Les niveaux de récursion sont séquentisés par leurs dépendances : leurs temps s’additionnent, donnant $O(\log N)\cdot O(\log N)=O(\log^2N)$. Le travail par niveau est $O(N)$, qui s’accumule sur $O(\log N)$ niveaux en $O(N\log N)$. Les deux héritent de la garantie de profondeur avec haute probabilité. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 4 ; résumé également dans `Chapitre 3 -- Tri randomisé.md`, section IV.
> ^quiz-7ecb910a6c806edb8b8dd1cd1d2b19c4d420879a39148b56c14b86ac4eeed174

> [!warning] Quiz — annulé
> Supposons que chaque niveau de récursion ait un travail total $O(N)$, et que la récursion ait $L$ niveaux. Quelle conclusion suit pour le travail total ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $O(L)$, car un niveau coûte un travail constant après parallélisation.
> 2. $O(N)$, car la somme des tailles est au plus $N$ à tout moment.
> 3. $O(N\log L)$, car le travail décroît logarithmiquement à chaque niveau.
> 4. $O(NL)$, car les travaux de niveaux distincts s’ajoutent.
>
> Réponse : annulée (aucune réponse notée)
> ^quiz-f25ac488e8f6e482203905e9a9f983b1f068f38179f6a2544d24af54322543f1

> [!quote] YOU

continue

> [!success] Quiz — correct ✓
> Si une analyse borne le travail par $O(N)$ à chacun des $L$ niveaux successifs, quelle opération donne le travail total ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Réduire chaque niveau d’un facteur $L$, ce qui donne $O(N/L)$.
> 2. Additionner les coûts des niveaux, ce qui donne $O(NL)$.
> 3. Multiplier les coûts par le nombre de processeurs, ce qui donne $O(NL P)$.
> 4. Retenir seulement le plus grand niveau, ce qui donne $O(N)$.
>
> Réponse choisie : 2. Additionner les coûts des niveaux, ce qui donne $O(NL)$.
> Résultat : correct ✓
> Bonne réponse : 2. Additionner les coûts des niveaux, ce qui donne $O(NL)$.
> Confiance : hésitant
>
> Explication :
> Le travail compte les opérations effectuées, y compris à des niveaux différents et successifs. Une borne $O(N)$ par niveau s’additionne sur $L$ niveaux en $O(NL)$ ; avec $L=O(\log N)$, c’est $O(N\log N)$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 4.
> ^quiz-147fbe7187626d2dadd1cfc67d779024e9a33d89184173de054f6243ee2a251f

> [!question] Question
> Pour ces révisions finales du chapitre 3, quel résultat veux-tu prioriser en premier ?
>
> Tu as déjà indiqué viser la maîtrise des définitions et des preuves ; précise le point qui te ferait le plus gagner pour l’évaluation.
>
> 1. Pouvoir reconstruire toute la preuve de profondeur et de haute probabilité (Recommandé)
> 2. Être solide sur les complexités temps / travail et leur justification
> 3. Maîtriser les définitions de pivot bon, événement défavorable et haute probabilité
> 4. M’entraîner à rédiger une réponse complète de type examen

> [!example] Answer
> 1. Pouvoir reconstruire toute la preuve de profondeur et de haute probabilité (Recommandé)

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Reconstruis la preuve que la profondeur de récursion est $O(\log N)$ avec haute probabilité. Pars de la définition d’un pivot bon ; explique ensuite comment il réduit un sous-problème, pourquoi une branche accumule assez de pivots bons avec forte probabilité (tu peux détailler ou signaler les constantes de Chernoff), puis comment on passe d’une branche/élément fixé à toutes les branches. Termine en distinguant cette conclusion de la borne sur le temps parallèle total. Écris ton raisonnement comme tu le rédigerais ou l’expliquerais en examen, et marque les étapes dont tu n’es pas sûr.
>
> Concept : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Cette réponse libre sert à localiser précisément les maillons à renforcer ; elle n’est pas notée automatiquement.
>
> Réponse : Pour une liste de taille M, on définit un bon pivot commme appartenant à l'interval M/4, 3M/4. Ainsi, la probabilité d'avoir un bon pivot est de 1/2. On partitionne la liste en deux sous listes a_i = {x_i, x_i < p} et b_i = {x_i, x_i > p}. Ainsi, après k bon pivots la taille restante est au plus N(3/4)^k. En effet, un bon pivot laisse une sous liste tel que sa taille maximum est 3M/4. On peut modéliser le tirage des bons pivots par une loi binomiale de paramèrtes n = 32 log(N) (un peu de marge) et p =1/2 soit une esperence \mu = 16 log N. L'application de la loi de Chernoff nous donne une borne sur la probabilité que le chemin d'un élément n'ait pas assez de bons pivots : P(X < (1- \delta)\mu) \le exp(- \delta ^2 \mu /2) où \delta \in ]0,1[. Par union bound, on a que la probabilité de l'union des echecs est égale à la somme des probabilités des échecs donc la probabilité qu'il y ait un élément dont le chemin est supérieur à 32 log N est N^(1-c) où c est une constante positive. Ainsi, la probabilité de ne pas tirer assez de bons pivots est polynomialement décroissante. Ensuite, étant donné que chaque niveau de récursion coute au plus O(log N) étapes et qu'il y a O(log N) niveaux, on a T(N) = O(log^2 N) avec haute probabilité d'après le résultat précédent.

> [!abstract] PI

## Vérification du raisonnement

Tu as bien reconstruit l’ossature de la preuve : un pivot dans la moitié centrale laisse un sous-problème d’au plus environ $3M/4$ ; il faut donc un nombre logarithmique de pivots bons. Tu as aussi correctement rappelé le paramétrage $n=32\log_2N$, $p=1/2$, $\mu=16\log_2N$, la queue inférieure de Chernoff et le passage de la profondeur au temps total.

Quelques maillons sont à corriger pour une rédaction d’examen :

- Pour que la taille devienne constante, il faut au moins $\log_{4/3}N\approx2{,}41\log_2N$ pivots bons ; la preuve prend donc le seuil $2{,}5\log_2N$.
- L’union bound donne une **inégalité** : la probabilité de l’union est **au plus** la somme, sans supposer les échecs indépendants. Il faut aussi préciser que l’échec considéré est « un élément n’a pas assez de pivots bons dans les $32\log_2N$ premières étapes » ; si une branche trop longue existe, un élément la suit.
- Dire seulement que $c$ est positive ne suffit pas pour conclure que $N^{1-c}$ tend vers zéro : il faut $c>1$. Avec les constantes de la fiche, la borne donne même $c>8$.
- Un bon pivot a une probabilité **conditionnelle** au moins $1/2$ tant que le sous-problème de l’élément reste actif ; c’est ce qui justifie la comparaison avec la binomiale.
- Enfin, le temps par niveau est $O(\log N)$ — pas simplement « un nombre d’étapes » — et les $O(\log N)$ niveaux successifs s’additionnent.

La preuve est donc globalement en place, mais la précision du seuil, de la queue de probabilité et de l’inégalité d’union constitue la frontière à consolider. Je vérifie maintenant le squelette et les pièges de la preuve avant de te proposer l’ordre de révision.

> [!abstract] PI

J’ai repéré les étapes à consolider dans ton raisonnement, en particulier le seuil de pivots bons et le fait que l’union bound donne une inégalité, avec $c>1$ nécessaire pour obtenir une probabilité d’échec qui tend vers zéro.

Je vérifie le squelette de la preuve et ses détails avant de te proposer le plan de révision.

> [!abstract] PI

# Plan
## Approche

On va reconstruire la preuve dans l’ordre où chaque étape devient nécessaire, plutôt que mémoriser les constantes isolément. Le diagnostic montre que tu maîtrises sûrement la partition, la définition du pivot bon, sa probabilité conditionnelle et le rôle général de Chernoff. Les points à stabiliser sont la dérivation du seuil $2{,}5\log_2N$, la comparaison probabiliste, l’inégalité d’union avec $c>1$, puis l’accumulation correcte du travail. Cela vise directement ton objectif : pouvoir rédiger la preuve de profondeur haute probabilité à l’évaluation.

Nous suivrons cinq nœuds : (1) partition et coûts par niveau, (2) pivot bon et réduction géométrique, (3) Chernoff et choix des constantes, (4) union sur les éléments et profondeur haute probabilité, (5) temps et travail totaux. À chaque nœud, on établira le lien avec le précédent et on vérifiera la compréhension par une question ciblée.

## Carte de dépendances

```mermaid
graph TD
    A["Partition : temps O(log M), travail O(M)"]
    B["Pivot bon : plus grand côté ≤ 3M/4"]
    C["k pivots bons ⇒ taille ≤ N(3/4)^k"]
    D["Il faut ≈ 2,5 log₂ N pivots bons"]
    E["Chernoff : échec rare pour un élément fixé"]
    F["Union sur N éléments ⇒ profondeur O(log N) avec haute probabilité"]
    G["O(log N) temps par niveau et O(N) travail par niveau"]
    H["T(N)=O(log² N), W(N)=O(N log N)"]

    B --> C --> D
    E --> F
    D --> E
    A --> G
    F --> H
    G --> H
```

Le plan reste dans le périmètre de [[syllabus#Tri randomisé et concentration de Chernoff|Tri randomisé et concentration de Chernoff]], en s’appuyant sur les deux sources du chapitre 3. Souhaites-tu valider ce plan, ou veux-tu en modifier un élément ?

> [!question] Question
> Valides-tu ce plan de révision ?
>
> Après validation, je commence l’enseignement nœud par nœud, avec une vérification ciblée à chaque étape.
>
> 1. Oui, je valide ce plan (Recommandé)
> 2. Je souhaite modifier l’ordre ou le périmètre

> [!example] Answer
> 1. Oui, je valide ce plan (Recommandé)

> [!abstract] PI

# Enseignement
## Nœud 1 — Partition parallèle et agrégation par niveau

### Motivation

Avant d’analyser la récursion aléatoire, il faut savoir le prix d’un niveau. Sinon, même une profondeur logarithmique ne nous dira pas encore le temps ni le travail du tri.

### Établissement

Pour chaque élément, on calcule en parallèle s’il est inférieur ou supérieur au pivot :
$$
a_i=\mathbf{1}[x_i<p],\qquad b_i=\mathbf{1}[x_i>p].
$$
Les scans préfixes donnent à chaque élément son rang dans son groupe ; ce rang sert à le recopier à sa place sans collision (les clés sont supposées distinctes). Le scan prend $O(\log M)$ temps ; les opérations sur les $M$ éléments donnent $O(M)$ de travail.

Maintenant, à un même niveau de récursion, les sous-tableaux sont disjoints. Ils se traitent simultanément : le temps du niveau est le maximum des durées, donc au plus $O(\log N)$ ; leur travail, lui, s’additionne, et la somme des tailles ne dépasse pas $N$, donc il est $O(N)$.

### Lien

On a donc deux règles à ne pas confondre : **même niveau** → parallélisme, temps déterminé par le plus grand sous-problème et travail additionné ; **niveaux successifs** → leurs durées et leurs travaux s’ajouteront. Cette distinction servira au calcul final.

### Vérification

Je vérifie la distinction entre temps et travail à un même niveau, avant d’ajouter l’analyse des pivots.

> [!success] Quiz — correct ✓
> À un niveau donné, on partitionne simultanément des sous-tableaux disjoints de tailles qui totalisent au plus $N$. Quelle borne décrit correctement le coût de ce niveau ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Choisis la paire temps/travail. Indique aussi dans ta note si tu es sûr, hésitant ou si tu devines.
>
> Choix affichés :
> 1. Temps $O(\log N)$ ; travail $O(1)$.
> 2. Temps $O(N)$ ; travail $O(\log N)$.
> 3. Temps $O(\log N)$ ; travail $O(N)$.
> 4. Temps $O(\log^2 N)$ ; travail $O(N\log N)$.
>
> Réponse choisie : 3. Temps $O(\log N)$ ; travail $O(N)$.
> Résultat : correct ✓
> Bonne réponse : 3. Temps $O(\log N)$ ; travail $O(N)$.
> Confiance : sûr
>
> Explication :
> Les partitions du même niveau se déroulent simultanément, donc le temps est contrôlé par la plus grande d’entre elles et vaut au plus $O(\log N)$. Le travail s’additionne sur les sous-tableaux, dont la taille totale est au plus $N$, donnant $O(N)$. Les bornes $O(\log^2N)$ et $O(N\log N)$ concernent le tri complet, pas un niveau. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Tri randomisé.md`, section « II — Partition parallèle d'un sous-tableau » ; `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 1.
> ^quiz-fc24017ecb871a5a672e0948d8f83032d04d82a786207a18df635a31913311bc

> [!abstract] PI

## Nœud 2 — Pivot bon et réduction géométrique

### Motivation

Un pivot pris au hasard peut être très déséquilibré ; une bonne analyse ne peut donc pas supposer que chaque pivot coupe la liste en deux. On cherche plutôt un événement assez probable qui garantit une réduction mesurable.

### Établissement

On appelle **bon** un pivot dont le rang est dans la moitié centrale, environ entre $M/4$ et $3M/4$. Alors chacun des deux côtés a une taille au plus environ $3M/4$. Pour un pivot uniforme, la probabilité conditionnelle d’obtenir un pivot bon est au moins $1/2$, tant que le sous-problème considéré est encore actif.

Après $k$ pivots bons sur le chemin d’un élément, la taille de son sous-problème est donc au plus
$$
N\left(\frac34\right)^k.
$$
Pour que cette taille soit constante, on résout $N(3/4)^k\le 1$ : cela exige
$$
k\ge \log_{4/3}N
=\frac{\log_2N}{\log_2(4/3)}
\approx 2{,}41\log_2N.
$$
La fiche choisit le seuil un peu supérieur, $2{,}5\log_2N$, pour absorber les arrondis.

### Lien

Le pivot bon relie la définition (rang central) à une contraction géométrique. Cette dernière donne le **nombre minimal de succès** à obtenir sur une branche. Il reste à montrer que ce nombre de pivots bons est atteint avec forte probabilité : c’est le rôle de Chernoff au nœud suivant.

### Vérification

Je vérifie que la réduction par $3/4$ et le seuil logarithmique sont bien reliés par la résolution de l’inégalité.

> [!success] Quiz — correct ✓
> Après $k$ pivots bons, on a $M_k\leq N(3/4)^k$. Quel seuil de $k$ suffit à rendre $M_k$ constant ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $k\geq \log_{4/3}N\approx 2{,}41\log_2N$.
> 2. $k\geq \log_2N$.
> 3. $k\geq \log_{3/4}N$.
> 4. $k\geq \frac43\log_2N$.
>
> Réponse choisie : 1. $k\geq \log_{4/3}N\approx 2{,}41\log_2N$.
> Résultat : correct ✓
> Bonne réponse : 1. $k\geq \log_{4/3}N\approx 2{,}41\log_2N$.
> Confiance : sûr
>
> Explication :
> On veut $N(3/4)^k\leq 1$, ce qui équivaut à $(4/3)^k\geq N$, donc $k\geq\log_{4/3}N=\log_2N/\log_2(4/3)\approx2{,}41\log_2N$. Le cours retient ensuite $2{,}5\log_2N$ avec une marge pour les arrondis. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 2 « Pivot équilibré ».
> ^quiz-d09ca76c305ea7385de2941afcbd14a83f6644ddc27da1d79c4c6d77ec03d978

> [!abstract] PI

## Nœud 3 — Chernoff et choix des constantes

### Motivation

Le seuil du nœud précédent dit combien de pivots bons il nous faut, mais pas quelle est la probabilité de ne pas en obtenir assez. On va convertir la probabilité constante d’un succès en une borne sur cette queue défavorable.

### Établissement

Fixons un élément et regardons son chemin pendant $n=32\log_2N$ étapes. Tant que son sous-problème est actif, chaque pivot a une probabilité conditionnelle d’au moins $1/2$ d’être bon. La fiche compare le nombre de bons pivots à une binomiale de moyenne
$$
\mu=np=16\log_2N.
$$
Le seuil nécessaire est $2{,}5\log_2N$. Pour écrire ce seuil sous la forme $(1-\delta)\mu$, on calcule
$$
1-\delta=\frac{2{,}5}{16}=\frac5{32},
\qquad \delta=\frac{27}{32}.
$$
La borne inférieure de Chernoff donne alors
$$
\Pr[X<(1-\delta)\mu]
\leq \exp\!\left(-\frac{\delta^2\mu}{2}\right)
=N^{-c},
$$
avec $c>8$ pour ces constantes. L’important ici n’est pas de retenir un exposant précis par cœur : l’échec d’un élément fixé est polynomialement petit, avec un exposant strictement supérieur à $1$.

### Lien

La contraction fixe la cible ($2{,}5\log_2N$ succès) ; la concentration montre qu’un élément fixé manque cette cible avec probabilité au plus $N^{-c}$. Cette borne ne garantit pas encore que **tous** les éléments réussissent : on fera l’union des événements d’échec au nœud 4.

### Vérification

Je vérifie le passage du seuil à $\delta$ — c’est précisément une valeur que tu avais trouvée juste mais en devinant.

> [!success] Quiz — correct ✓
> Avec $\mu=16\log_2N$, quelle déviation relative $\delta$ correspond au seuil $X<2{,}5\log_2N$ dans la borne de Chernoff ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $\delta=27/32$.
> 2. $\delta=2{,}5/16$.
> 3. $\delta=1/2$.
> 4. $\delta=5/32$.
>
> Réponse choisie : 1. $\delta=27/32$.
> Résultat : correct ✓
> Bonne réponse : 1. $\delta=27/32$.
> Confiance : sûr
>
> Note :
> on veut 1 - \mu  = 2.5logN / 16logN = 5 / 32 soit \mu = 27/32
>
> Explication :
> Il faut résoudre $(1-\delta)\mu=2{,}5\log_2N$. Comme $\mu=16\log_2N$, on a $1-\delta=2{,}5/16=5/32$, donc $\delta=27/32$. Attention : $5/32$ est la fraction du seuil par rapport à l’espérance, et non la déviation relative. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3 « Concentration et union sur les éléments ».
> ^quiz-974982998267a96f5710a402bd818e90b88d989f8c7fec5062b65c1cf23da47c

> [!abstract] PI

Tu as choisi la bonne valeur, mais ta note semble échanger les rôles de $\mu$ et de $\delta$. On fixe $\mu=16\log_2N$ ; $\delta$ est la fraction de déviation à déterminer. Je vérifie cette relation avant de poursuivre.

> [!success] Quiz — correct ✓
> Quelle égalité relie correctement le seuil à la moyenne et à la déviation relative de Chernoff ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. $(1-\delta)\delta=2{,}5\log_2N$, avec $\mu=16\log_2N$.
> 2. $(1-\delta)\mu=2{,}5\log_2N$, avec $\mu=16\log_2N$.
> 3. $(1-\mu)\mu=2{,}5\log_2N$, avec $\delta=27/32$.
> 4. $(1-\mu)\delta=2{,}5\log_2N$, avec $\mu=16\log_2N$.
>
> Réponse choisie : 2. $(1-\delta)\mu=2{,}5\log_2N$, avec $\mu=16\log_2N$.
> Résultat : correct ✓
> Bonne réponse : 2. $(1-\delta)\mu=2{,}5\log_2N$, avec $\mu=16\log_2N$.
> Confiance : sûr
>
> Note :
> c'était jsute une erreur d'inattention
>
> Explication :
> La borne inférieure porte sur $X<(1-\delta)\mu$. Ici, la moyenne est fixée : $\mu=16\log_2N$ ; le seuil à placer est $2{,}5\log_2N$. On égalise donc $(1-\delta)\mu$ à ce seuil et on obtient $\delta=27/32$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3.
> ^quiz-1cc8da1634e231cba6e1f21b985362888e968752f8d7f3bc5737865fbd6845e6

> [!abstract] PI

## Nœud 4 — Union sur les éléments et profondeur haute probabilité

### Motivation

La queue de Chernoff ne porte que sur un élément fixé. Or une profondeur maximale concerne toute la récursion. Il faut transformer « un chemin donné est court avec forte probabilité » en « tous les chemins sont courts avec forte probabilité ».

### Établissement

Pour chaque élément $x$, définissons l’événement $E_x$ : « son chemin n’a pas accumulé assez de pivots bons dans les $32\log_2N$ étapes ». La borne précédente donne
$$
\Pr[E_x]\leq N^{-c}.
$$
Si une branche non vide dépasse cette profondeur, elle contient un élément ; cet élément a donc un chemin trop long, et l’événement $E_x$ se réalise pour lui. On peut ainsi majorer l’échec global par l’union des $N$ événements :
$$
\Pr\!\left[\bigcup_x E_x\right]
\leq \sum_x\Pr[E_x]
\leq N\cdot N^{-c}
=N^{1-c}.
$$
C’est une **inégalité**, pas une égalité ; elle ne demande pas l’indépendance des événements. Comme $c>1$ — ici $c>8$ avec les constantes choisies — la borne tend vers zéro polynomialement. La profondeur est donc $O(\log N)$ avec haute probabilité.

### Lien

Chernoff contrôle un élément ; l’union bound contrôle les $N$ éléments à la fois. Le lien décisif est que toute branche non vide contient un élément. C’est pourquoi on n’a pas besoin d’un union sur toutes les formes binaires possibles de l’arbre.

### Vérification

Je vérifie à la fois l’exposant après l’union et le fait que l’union bound n’exige pas l’indépendance.

> [!success] Quiz — correct ✓
> Si chaque élément a une probabilité d’échec au plus $N^{-c}$, avec $c>1$, quelle conclusion permet de borner l’échec d’au moins un élément ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Aucune union bound ne s’applique, car l’arbre de récursion est aléatoire.
> 2. La probabilité est égale à $N^{1-c}$, car les événements sont indépendants.
> 3. La probabilité est au plus $N^{1-c}$ par union bound, sans hypothèse d’indépendance.
> 4. La probabilité est au plus $N^{-c}$, car le pire cas d’un élément contrôle l’union.
>
> Réponse choisie : 3. La probabilité est au plus $N^{1-c}$ par union bound, sans hypothèse d’indépendance.
> Résultat : correct ✓
> Bonne réponse : 3. La probabilité est au plus $N^{1-c}$ par union bound, sans hypothèse d’indépendance.
> Confiance : sûr
>
> Explication :
> Pour les événements d’échec $E_x$ des $N$ éléments, l’inégalité de l’union donne $\Pr[\cup_xE_x]\leq\sum_x\Pr[E_x]\leq N^{1-c}$. Elle n’exige pas l’indépendance. Comme $c>1$, cette borne tend vers zéro ; un échec global correspond à une branche trop longue contenant un élément. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3, notamment l’encadré « Pourquoi l’union porte sur les éléments ».
> ^quiz-b4309d9da9f990264b94b8b5a62aa4d9760b950756840ff2d2f011d6796b644b

> [!abstract] PI

## Nœud 5 — Temps et travail du tri complet

### Motivation

Nous avons maintenant une profondeur logarithmique avec haute probabilité et le coût d’un niveau. Il reste à assembler ces deux résultats sans confondre le maximum parallèle et le total d’opérations.

### Établissement

Sur un niveau, les partitions se font en parallèle : temps $O(\log N)$, travail $O(N)$. Les niveaux de récursion, eux, sont successifs. Si la profondeur est $O(\log N)$, les coûts de chaque niveau s’additionnent :
$$
T(N)=O(\log N)\cdot O(\log N)=O(\log^2N),
$$
$$
W(N)=O(\log N)\cdot O(N)=O(N\log N).
$$
Ces deux bornes sont **avec haute probabilité**, car le nombre de niveaux est borné ainsi avec haute probabilité. On ne multiplie pas le travail par le nombre de processeurs : le travail compte les opérations, déjà agrégées sur chaque niveau.

### Lien

Toute la preuve se referme : Chernoff et l’union bound donnent $O(\log N)$ niveaux ; le scan coûte $O(\log N)$ temps et $O(N)$ travail par niveau ; l’addition sur les niveaux donne les bornes finales. Le travail $O(N\log N)$ retrouve l’ordre du tri séquentiel usuel, tandis que le temps parallèle est polylogarithmique.

### Vérification

Je vérifie maintenant que tu sais sommer les coûts sur les niveaux, notamment le travail que tu avais d’abord pensé non cumulatif.

> [!success] Quiz — correct ✓
> Avec une profondeur $O(\log N)$ avec haute probabilité, un coût par niveau de temps $O(\log N)$ et de travail $O(N)$, quelles sont les bornes du tri complet ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Réponds aussi dans la note avec ton degré de confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Temps $O(N\log N)$ et travail $O(\log^2N)$, car temps et travail s’échangent.
> 2. Temps $O(\log N)$ et travail $O(N)$, car les niveaux s’exécutent simultanément.
> 3. Temps $O(\log^2N)$ et travail $O(N)$, car seul le niveau le plus coûteux compte.
> 4. Temps $O(\log^2N)$ et travail $O(N\log N)$, avec haute probabilité.
>
> Réponse choisie : 4. Temps $O(\log^2N)$ et travail $O(N\log N)$, avec haute probabilité.
> Résultat : correct ✓
> Bonne réponse : 4. Temps $O(\log^2N)$ et travail $O(N\log N)$, avec haute probabilité.
> Confiance : hésitant
>
> Explication :
> Les niveaux de récursion sont successifs : leurs durées s’additionnent en $O(\log N)\cdot O(\log N)=O(\log^2N)$, et leurs travaux s’additionnent en $O(N)\cdot O(\log N)=O(N\log N)$. La profondeur est bornée avec haute probabilité par la preuve de Chernoff et de l’union bound. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 4 « Temps parallèle total et travail » ; résumé dans `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Tri randomisé.md`, section IV.
> ^quiz-5b095910782e3db6a7bb046cf6996b49cd5945aa73c9a710fe32aa646aa314ec

> [!abstract] PI

### Synthèse à pouvoir reconstruire en examen

Un pivot est **bon** si son rang appartient à la moitié centrale ; il laisse alors chaque côté de taille au plus environ $3M/4$, avec une probabilité conditionnelle d’au moins $1/2$. Après $k$ pivots bons, la taille est au plus $N(3/4)^k$ ; il faut donc $k\geq\log_{4/3}N\approx2{,}41\log_2N$, d’où le seuil choisi de $2{,}5\log_2N$.

Pour un élément fixé, sur $32\log_2N$ étapes, la moyenne est $\mu=16\log_2N$. Le seuil vérifie $(1-\delta)\mu=2{,}5\log_2N$, donc $\delta=27/32$. Chernoff donne une probabilité d’échec au plus $N^{-c}$, avec $c>8$. L’union bound sur les $N$ éléments donne **au plus** $N^{1-c}$, sans hypothèse d’indépendance ; comme toute branche non vide contient un élément, la profondeur est $O(\log N)$ avec haute probabilité.

Enfin, chaque niveau coûte $O(\log N)$ en temps et $O(N)$ en travail. Sur $O(\log N)$ niveaux successifs :
$$
T(N)=O(\log^2N),\qquad W(N)=O(N\log N)
$$
avec haute probabilité.

Sources : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, sections 2–4 ; `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Tri randomisé.md`, sections II–IV.

Quelles notions ou étapes te semblent encore opaques, même partiellement ? Nomme librement tout ce que tu voudrais retravailler.

> [!question] Question
> Quelles notions, définitions ou étapes de preuve te semblent encore opaques, même partiellement ? Nomme librement tout ce que tu voudrais retravailler.
>
> C’est une réflexion libre, pas une question notée. Tu peux aussi répondre qu’aucun point ne te semble opaque.

> [!example] Answer
> aucun, mais j'aimerais essayer de continuer a consolider mes connaissances via des questions de probe raisonnement un peu plus ouvertes et moins guidées.

> [!abstract] PI

Aucun point ne te semble opaque ; tu souhaites continuer avec des probes de raisonnement plus ouverts et moins guidés. Je le garde comme objectif pour la suite, sans en déduire un changement de maîtrise.

**Acquis :** aucun concept n’est encore marqué « acquis » ; il faudra le confirmer lors d’une séance ultérieure.  
**Fragile :** *Tri randomisé et concentration de Chernoff* — le raisonnement s’est consolidé, mais le travail total a encore été donné avec hésitation.  
**Suite :** refaire la preuve complète de mémoire, avec un probe de raisonnement moins guidé, puis clarifier les étapes qui bloquent.

> [!quote] YOU

on peut faire ça ?

> [!abstract] PI

Oui. On va faire un nouvel essai de consolidation : une vérification diagnostique rapide, puis un probe de raisonnement nettement moins guidé où tu reconstruiras la preuve sans liste d’étapes imposée. Je garderai les relances ciblées seulement pour les maillons qui en ont besoin.

> [!abstract] PI

# Probe
## Sondage initial

Premier diagnostic : la preuve utilise une garantie conditionnelle le long du chemin, pas simplement une probabilité marginale sur le premier pivot.

> [!failure] Quiz — incorrect ✗
> Quelle garantie sur les pivots successifs permet de comparer le nombre de pivots bons d’un élément à une binomiale de paramètre $p=1/2$ ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Indique aussi si ta réponse est sûre, hésitante ou devinée.
>
> Choix affichés :
> 1. Le premier pivot est bon avec probabilité au moins $1/2$.
> 2. À chaque étape active, la probabilité conditionnelle d’un pivot bon est au moins $1/2$.
> 3. Les pivots bons sont indépendants et ont chacun une probabilité exactement $1/2$.
> 4. La probabilité d’un pivot bon augmente avec la profondeur de récursion.
>
> Réponse choisie : 3. Les pivots bons sont indépendants et ont chacun une probabilité exactement $1/2$.
> Résultat : incorrect ✗
> Bonne réponse : 2. À chaque étape active, la probabilité conditionnelle d’un pivot bon est au moins $1/2$.
> Confiance : sûr
>
> Explication :
> La fiche utilise le fait que, tant que le sous-problème d’un élément est actif, chaque nouveau pivot a une probabilité conditionnelle d’être bon d’au moins $1/2$. Cela permet de comparer le nombre de succès à une binomiale de paramètres $n$ et $p=1/2$ ; il ne suffit pas de connaître le premier tirage. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, sections 2–3, « Pivot équilibré » et « Concentration et union sur les éléments ».
> ^quiz-275a37d56b213f852262d9388e80ad48989a6412b3d4aa3541e6898448c7dc4c

> [!success] Quiz — correct ✓
> Le long d’un chemin, l’historique peut influencer les tirages suivants, mais chaque pivot encore actif est bon avec probabilité conditionnelle au moins $1/2$. Qu’autorise cette garantie dans la preuve ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Ce quiz cible la différence entre une borne conditionnelle et une hypothèse d’indépendance exacte. Indique aussi si tu es sûr, hésitant ou si tu devines.
>
> Choix affichés :
> 1. Conclure que le nombre de pivots bons vaut exactement $n/2$.
> 2. Remplacer la garantie conditionnelle par une espérance totale au moins $n/2$.
> 3. Utiliser Chernoff seulement si tous les tirages sont indépendants et de probabilité exactement $1/2$.
> 4. Comparer le nombre de pivots bons à une binomiale de paramètre $1/2$ pour borner sa queue inférieure.
>
> Réponse choisie : 4. Comparer le nombre de pivots bons à une binomiale de paramètre $1/2$ pour borner sa queue inférieure.
> Résultat : correct ✓
> Bonne réponse : 4. Comparer le nombre de pivots bons à une binomiale de paramètre $1/2$ pour borner sa queue inférieure.
> Confiance : sûr
>
> Explication :
> La preuve compare le nombre de succès, dont la probabilité conditionnelle est au moins $1/2$ à chaque étape active, à une binomiale de paramètres $n$ et $p=1/2$ pour contrôler l’événement de trop peu de succès. Il ne faut pas remplacer cette hypothèse par une exigence plus forte de tirages indépendants et de probabilité exactement $1/2$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3 « Concentration et union sur les éléments ».
> ^quiz-2d17d4b65712e6c31342f3f7c4ba5a514b6e0c458cbfda35580bc9d9b4784f65

> [!question] Question
> Pour le probe ouvert qui suit, préfères-tu reconstruire toute la preuve ou te concentrer sur un passage précis ?
>
> Tu peux répondre librement, par exemple en indiquant la longueur souhaitée ou les étapes que tu veux inclure.
>
> 1. Toute la preuve, de la définition du pivot bon aux complexités finales (Recommandé)
> 2. Seulement Chernoff et la comparaison binomiale
> 3. Seulement l’union bound et la profondeur simultanée de toutes les branches
> 4. Seulement l’agrégation du temps et du travail

> [!example] Answer
> 1. Toute la preuve, de la définition du pivot bon aux complexités finales (Recommandé)

> [!abstract] PI

## Sondage avancé

La source du cours suffit pour situer ton niveau ; pas besoin d’aller chercher des questions hors programme.

## Objectif de l’apprenant

Tu veux reconstruire toute la preuve, de la définition du pivot bon jusqu’aux complexités finales, avec des relances peu guidées.

## Vérification du raisonnement

Explique la preuve complète librement, comme en examen. Je ne te donnerai pas de liste d’étapes à suivre ; après ta réponse, je repérerai ce qui tient, ce qui manque et le point précis à retravailler.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Explique de mémoire la preuve que le tri randomisé a une profondeur $O(\log N)$ avec haute probabilité, puis déduis ses complexités. Rédige comme dans une réponse d’examen, avec tes propres articulations, sans chercher à couvrir tous les détails si tu ne t’en souviens pas. Marque seulement les passages dont tu doutes.
>
> Concept : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Je n’ajoute pas de sous-questions ou d’indices pour l’instant ; je répondrai à partir de ton raisonnement.
>
> Réponse : je ne redéfinis pas un bon pivot, cela est acquis. Un bon pivot laisse la taille d'une sous liste être au maximum 3M/4 où M est la taille initiale. La probabilité de tirer un bon pivot est 1/2. Ainsi, après k bons pivots, la taille des sous problèmes sont bornées par N(3/4)^k. Pour que cette taille soit constante (i.e <= 1), on veut alors k>=env. 2.5log N. On peut ensuite modéliser le tirage d'un bon pivot par une loi binomiale de paramètre n = 32 log N et p = 1/2, sachant que \mu = np = 16 log N, la loi de Chernoff borne la probabilité pour une valeur de ne pas tirer assez de bons pivots après 32log N tirages : P(X <= (1-\delta)\mu) <= exp(- \delta^2 \mu /2) avec 0 < \delta < 1. L'union bound sur tous les éléments dont la bracge est non-vide après 32log N tirages donne que la probabilité de l'union des echecs vaut la somme des probabilités des écehcs soit d'après le résultat précédent, N * N^-c soit N^(1-c) où c>1. Cette probabilité est donc décroissante en N. Enfin, comme toute branche non vide contient au moins un élément, cela nous donne une profondeur O(log N) avec haute probabilité. Peux tu expliquer un peu plus en détail le passage de l'union bound à la profondeur du tri.

> [!abstract] PI

## Vérification du raisonnement

Tu as retrouvé le cœur de l’argument : la contraction $N(3/4)^k$, un seuil d’environ $2{,}5\log_2N$, la queue inférieure de Chernoff et un exposant $c>1$. Tu demandes précisément le passage de l’union bound à la profondeur ; voici le chaînon logique.

Posons $t=32\log_2N$. Pour chaque élément initial $x$, soit $E_x$ l’événement que son chemin n’a **pas** rencontré assez de pivots bons dans les $t$ premières étapes. Chernoff donne $\Pr[E_x]\leq N^{-c}$. Si l’arbre a une branche qui dépasse $t$, le sous-problème au bout de cette branche est encore non vide : il contient donc un élément $x$. Comme son chemin n’a pas été réduit à une taille constante par assez de pivots bons, $E_x$ s’est produit. Ainsi :
$$
\{\text{profondeur}>t\}\subseteq\bigcup_{x=1}^{N}E_x.
$$
L’inégalité de l’union donne alors
$$
\Pr[\text{profondeur}>t]
\leq \Pr\!\left[\bigcup_xE_x\right]
\leq \sum_x\Pr[E_x]
\leq N\cdot N^{-c}
=N^{1-c}.
$$
Donc $\Pr[\text{profondeur}\leq32\log_2N]\geq1-N^{1-c}$ ; puisque $c>1$, cette probabilité tend vers $1$. Voilà pourquoi la profondeur est $O(\log N)$ avec haute probabilité. On fait l’union sur les **$N$ éléments initiaux**, pas sur toutes les formes d’arbres possibles, et c’est une borne supérieure, pas une égalité.

Deux précisions à garder pour ta rédaction : la fiche donne une probabilité **conditionnelle d’au moins** $1/2$ à chaque étape active, pas nécessairement exactement $1/2$ ; et ta réponse n’a pas encore déduit les coûts temps/travail. Je vais vérifier le squelette du prochain exercice avant de te le proposer. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 3 -- Preuve de la profondeur du tri.md`, section 3, notamment « Pourquoi l’union porte sur les éléments ».

> [!abstract] PI

Le passage union bound → profondeur est donc établi : si une branche dépasse $t$, elle contient un élément dont l’événement d’échec s’est produit ; l’union bound borne alors la probabilité de profondeur excessive par $N^{1-c}$. Je prépare maintenant la suite avec un probe ouvert qui portera aussi sur les complexités finales.

> [!abstract] PI

La vérification des sources confirme ce diagnostic. Pour que le lien soit vraiment le tien, reformule maintenant — de mémoire et sans sous-questions — la fin de la preuve, à partir de la borne d’échec pour un élément, jusqu’aux complexités finales.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> À partir de la borne d’échec pour un élément fixé, reformule de mémoire la fin de la preuve jusqu’aux complexités finales, comme tu le ferais en examen.
>
> Concept : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Pas de liste d’étapes ni d’indices supplémentaires ; explique librement le raisonnement.
>
> Réponse : on a donc montré que P(il existe une branche de taille >= 32 log N) <=N^(1-c). Si une branche est de taille >= à  32 log N, alors elle contient un élément dont l'évènement d'echec s'est produit. Donc la profondeur de l'arbre est en O(log N). A chaque étapes, on effectue aussi les calculs en temps O(log N) par le saut de pointeur soit une complexité totale sur l'arbre O(log ^2 N).

> [!abstract] PI

## Vérification du raisonnement

Cette reformulation progresse : tu relies maintenant explicitement une branche trop longue à l’échec d’un élément. Pour que l’argument soit complet, précise encore que c’est une **inclusion d’événements**, puis applique l’inégalité :
$$
\{\text{profondeur}>t\}\subseteq\bigcup_x E_x
\quad\Longrightarrow\quad
\Pr[\text{profondeur}>t]\leq N^{1-c}.
$$
Il faut ajouter que $c>1$ rend cette probabilité décroissante, donc que la profondeur est au plus $32\log_2N$ avec probabilité au moins $1-N^{1-c}$.

Pour les coûts, tu as donné le temps final, mais pas le travail ; la référence du chapitre établit le coût d’un niveau par les **scans préfixes** : temps $O(\log N)$ et travail $O(N)$. Sur $O(\log N)$ niveaux, cela donne $T(N)=O(\log^2N)$ et $W(N)=O(N\log N)$, tous deux avec haute probabilité. La fiche du chapitre 3 parle de scans ; si tu relies leur implémentation au saut de pointeur vu au chapitre 2, distingue bien l’outil du coût à établir.

# Plan
## Approche

On va fermer uniquement les deux maillons encore incomplets dans ta réponse libre : (1) passer de l’événement d’échec d’un élément à une borne de haute probabilité sur la profondeur, en gardant le sens de l’inégalité et le rôle de $c>1$ ; (2) sommer correctement temps et travail, sans omettre le coût de partition par scans. Ces points correspondent directement aux lacunes observées dans tes formulations, sans reprendre toute la preuve.

## Carte de dépendances

```mermaid
graph TD
    A["Échec par élément : probabilité ≤ N⁻ᶜ"]
    B["Toute branche trop longue contient un élément en échec"]
    C["Union bound : profondeur O(log N) avec haute probabilité"]
    D["Par niveau : temps O(log N), travail O(N)"]
    E["Sur O(log N) niveaux : T=O(log²N), W=O(N log N)"]

    A --> C
    B --> C
    C --> E
    D --> E
```

Valides-tu ce plan ciblé ?

> [!question] Question
> Valides-tu ce plan ciblé ?
>
> Après validation, on consolide ces deux maillons sans refaire toute la preuve.
>
> 1. Oui, je valide (Recommandé)
> 2. Je préfère modifier le plan

> [!warning] Question — cancelled
> (user skipped)
