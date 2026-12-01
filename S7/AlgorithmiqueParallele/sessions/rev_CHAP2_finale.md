---
matiere: "AlgorithmiqueParallele"
date: 2026-11-15
concepts: ["Modèles PRAM (EREW, CREW, CRCW)","Maximum parallèle et bornes inférieures","Saut de pointeur et scan"]
---

> [!quote] YOU

Tu dois utiliser le skill teach pour m'aider à faire les révisions finales du Chapitre 2 d'algorithmique parallèle. L'objectif est de bien maitriser les définitions et preuves du chapitre en vue d'une évaluation. Pour cela, tu pourras préferer l'outil de probe de raisonnement pour me faire écrire des réponses (permet de valider mes connaissances de manière plus solide).

> [!abstract] PI

# Probe

## Sondage initial

Je pars des trois axes du chapitre 2 — règles PRAM, preuve du maximum et saut de pointeur/scan — en ciblant les définitions et la structure des preuves, pas seulement les résultats à réciter. Réponds aussi par un niveau de confiance (« sûr », « hésitant » ou « deviné ») dans la note facultative.

> [!success] Quiz — correct ✓
> Dans une PRAM CRCW consistante, quatre processeurs écrivent simultanément dans la même case. Quelle situation respecte la règle de cohérence ?
> Concept du syllabus : Modèles PRAM (EREW, CREW, CRCW)
>
> Contexte :
> Question diagnostique fondée sur « Chapitre 2 -- PRAM.md », section « 1 — Définitions et modèles » et « Chapitre 2 -- Compléments et preuves.md », section 1. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Les quatre écrivent la valeur 0.
> 2. Deux écrivent 0 et deux écrivent 1.
> 3. Chacun écrit une valeur différente.
>
> Réponse choisie : 1. Les quatre écrivent la valeur 0.
> Résultat : correct ✓
> Bonne réponse : 1. Les quatre écrivent la valeur 0.
> Confiance : sûr
>
> Explication :
> En CRCW consistante, toutes les écritures simultanées visant une même adresse doivent écrire la même valeur ; ici seule la première situation convient. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles » (et `Chapitre 2 -- Compléments et preuves.md`, §1).
> ^quiz-1e0805793d2c6d90576f1d2ccf40ab4730f319abcfb3b9af139ef3efec8723da

> [!success] Quiz — correct ✓
> Dans la preuve de la borne inférieure du tournoi par comparaisons, que permet de conclure le fait qu'après $t$ niveaux, l'information d'un candidat peut dépendre d'au plus $2^t$ entrées ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Question diagnostique basée sur `Chapitre 2 -- Compléments et preuves.md`, section « 2. Maximum en CREW : tournoi et borne inférieure ». Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Il faut $2^t\le N$ pour isoler le maximum.
> 2. Il faut $2^t\ge N$ pour certifier le maximum.
> 3. Il faut $t\ge N/2$ pour comparer toutes les valeurs.
>
> Réponse choisie : 2. Il faut $2^t\ge N$ pour certifier le maximum.
> Résultat : correct ✓
> Bonne réponse : 2. Il faut $2^t\ge N$ pour certifier le maximum.
> Confiance : sûr
>
> Explication :
> Chaque niveau peut au plus réunir deux ensembles d'information ; il faut donc au moins $t=\lceil\log_2N\rceil$ niveaux pour qu'un candidat puisse dépendre des $N$ entrées et être certifié maximum. Cette borne porte sur la profondeur en modèle de comparaison, pas sur le nombre total de comparaisons. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves.md`, §2 « Pourquoi $\Omega(\log N)$ est nécessaire ».
> ^quiz-474eb830f9eee3ede7fc5b170c04fcf94335caf7b5f08b08f9f58217264b3bc0

> [!success] Quiz — correct ✓
> Au début d'une ronde de saut de pointeur, un processeur a agrégé le segment courant jusqu'à son successeur immédiat. Quelle mise à jour permet d'étendre correctement l'agrégat au segment suivant, même si $\otimes$ n'est pas commutative ?
> Concept du syllabus : Saut de pointeur et scan
>
> Contexte :
> Question diagnostique fondée sur `Chapitre 2 -- PRAM.md`, section « 3 — Saut de pointeur », et `Chapitre 2 -- Compléments et preuves.md`, section 4. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Inverser l'ordre des deux agrégats à chaque ronde.
> 2. Combiner les deux agrégats dans un ordre arbitraire.
> 3. Combiner l'agrégat courant puis celui du segment suivant.
>
> Réponse choisie : 3. Combiner l'agrégat courant puis celui du segment suivant.
> Résultat : correct ✓
> Bonne réponse : 3. Combiner l'agrégat courant puis celui du segment suivant.
> Confiance : sûr
>
> Explication :
> La récursion combine le segment courant avec le segment immédiatement suivant dans l'ordre de la liste : $A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)]$. L'associativité autorise le regroupement, mais seule la commutativité autoriserait le réordonnancement. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, §3, et `Chapitre 2 -- Compléments et preuves.md`, §4.
> ^quiz-107cc622e7ca6958761bebf559f3fb7794c0bb635f2c205e318f0a1ae2a9f242

> [!success] Quiz — correct ✓
> On calcule le maximum de $N$ valeurs distinctes par tournoi CREW avec $N$ processeurs alloués pendant $\Theta(\log N)$ rondes. Quelle comparaison des métriques est correcte ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Question diagnostique appuyée sur `Chapitre 2 -- PRAM.md`, section « 2 — Calcul du maximum », et `Chapitre 2 -- Compléments et preuves.md`, §2. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Le travail et $PT$ valent tous deux $\Theta(N\log N)$.
> 2. Le travail est $\Theta(N\log N)$ et $PT=\Theta(N)$.
> 3. Le travail est $\Theta(N)$ et $PT=\Theta(N\log N)$.
>
> Réponse choisie : 3. Le travail est $\Theta(N)$ et $PT=\Theta(N\log N)$.
> Résultat : correct ✓
> Bonne réponse : 3. Le travail est $\Theta(N)$ et $PT=\Theta(N\log N)$.
> Confiance : sûr
>
> Note :
> on n'effectue que \Theta(N) comparaisons donc W = \Theta (N)
>
> Explication :
> Le tournoi effectue $N-1$ comparaisons, donc $W=\Theta(N)$ ; en revanche, si $P=N$ processeurs sont alloués pendant $T=\Theta(\log N)$ pas, le coût simplifié $PT$ vaut $\Theta(N\log N)$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, §2, et `Chapitre 2 -- Compléments et preuves.md`, §2 « Tournoi parallèle ».
> ^quiz-3f2cf76ebf416cfe236e2c514e0aac344bcbe21fc8af8ebee483524c42fc81a2

> [!success] Quiz — correct ✓
> Après $k$ rondes de saut de pointeur, quel invariant permet de justifier que le calcul termine en $O(\log N)$ rondes ?
> Concept du syllabus : Saut de pointeur et scan
>
> Contexte :
> Question diagnostique de preuve, fondée sur `Chapitre 2 -- PRAM.md`, §3, et `Chapitre 2 -- Compléments et preuves.md`, §4. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Le pointeur atteint jusqu'à $2^k$ maillons et l'agrégat couvre ce segment.
> 2. Le pointeur atteint jusqu'à $2k$ maillons et l'agrégat couvre ce segment.
> 3. Le pointeur atteint jusqu'à $k^2$ maillons et l'agrégat couvre ce segment.
>
> Réponse choisie : 1. Le pointeur atteint jusqu'à $2^k$ maillons et l'agrégat couvre ce segment.
> Résultat : correct ✓
> Bonne réponse : 1. Le pointeur atteint jusqu'à $2^k$ maillons et l'agrégat couvre ce segment.
> Confiance : sûr
>
> Explication :
> À chaque ronde, on saute le segment courant puis le segment de même longueur qui le suit : la longueur couverte double. Par récurrence, après $k$ rondes, la portée est jusqu'à $2^k$ maillons ; prendre $k=\lceil\log_2N\rceil$ suffit. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, §3, et `Chapitre 2 -- Compléments et preuves.md`, §4.
> ^quiz-eba5a04194dcd4ecf07a1c3a5de0af8c9647de864a5a1390fe61ffc8dd7b90bc

> [!success] Quiz — correct ✓
> Deux processeurs lisent simultanément la même case mémoire. Dans quel couple de modèles cet accès est autorisé ?
> Concept du syllabus : Modèles PRAM (EREW, CREW, CRCW)
>
> Contexte :
> Question diagnostique de définition, fondée sur `Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles ». Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Dans EREW et CRCW.
> 2. Dans CREW et CRCW.
> 3. Dans EREW et CREW.
>
> Réponse choisie : 2. Dans CREW et CRCW.
> Résultat : correct ✓
> Bonne réponse : 2. Dans CREW et CRCW.
> Confiance : sûr
>
> Explication :
> EREW interdit les lectures concurrentes, tandis que CREW et CRCW les autorisent ; les lettres indiquent les règles de lecture et d'écriture concurrentes. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles ».
> ^quiz-7b7d403e722ca195d6508252c4a5ece975678df1ad94db6f11aafdd052adfdf2

> [!question] Question
> Pour cette révision finale, quelles preuves du chapitre 2 veux-tu prioriser à l'écrit ?
>
> Tu peux nommer une ou plusieurs preuves (borne inférieure du maximum, coût du maximum CRCW par groupes, récurrence du saut de pointeur, scan par blocs), ou dire « toutes ».
>
> 1. Toutes les preuves du chapitre 2 (Recommended)
> 2. Maximum et borne inférieure
> 3. Saut de pointeur et scan
> 4. Définitions des modèles PRAM

> [!example] Answer
> 1. Toutes les preuves du chapitre 2 (Recommended)

> [!abstract] PI

## Sondage avancé

Tes réponses aux questions fermées sont toutes justes et sûres : les définitions testées, la borne informationnelle $2^t\ge N$, la distinction travail/coût $PT$ et l’invariant de doublement sont solides au niveau sondé. Je n’ai pas encore mesuré jusqu’où tu peux reconstruire les preuves sans options ; la limite supérieure de maîtrise reste donc inconnue.

## Objectif de l’apprenant

Tu demandes une révision finale de toutes les définitions et preuves du chapitre 2, en privilégiant la rédaction raisonnée pour préparer l’évaluation.

## Vérification du raisonnement

Je vérifie directement la reconstruction de deux preuves centrales : la borne inférieure du tournoi et l’invariant du saut de pointeur.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Sans consulter tes notes, reconstruis ces deux arguments comme tu les rédigerais à l’évaluation : (1) pourquoi le tournoi CREW pour le maximum prend $\Theta(\log N)$ temps et effectue $\Theta(N)$ comparaisons, puis pourquoi aucune méthode par comparaisons ne peut certifier le maximum en moins de $\Omega(\log N)$ niveaux ; (2) pour le saut de pointeur, énonce précisément l’invariant après $k$ rondes, explique comment la mise à jour le préserve, et en déduis le temps et le travail avec $N$ processeurs. Signale les hypothèses nécessaires et les éventuelles limites (par exemple ordre des opérandes).
>
> Concept : Maximum parallèle et bornes inférieures; Saut de pointeur et scan
>
> Contexte :
> Écris les étapes et les liens logiques, pas seulement les conclusions. Si tu bloques sur une partie, indique où et ce qui te manque. Cette réponse est un exercice de raisonnement, pas un quiz noté.
>
> Réponse : 1.On n'effectue en réalité que N-1 comparaisons puisque l'on comapre les valeurs deux a deux a chaque tours. L'algorithme du tournoi prend log N en temps car log N correspond a la profondeur de l'arbre du tournoi. On prend \Theta log N temps au minimum car à un instant donné dans le modèle CREW, après t étapes, une case mémoire ne contient de l'information que sur 2^t valeurs. Hors, pour certifier résoudre le problème du maximum, il faut avoir évalué toutes les N valeurs, on veut donc 2^t >= N soit t >= log N. 2. l'invariant est A^k+1 [i] = A^k [i] \op A^k[Next^k(i)] et Next^k+1(i) = Next^k(Next^k (i)). La mise a jour le préserve. Je ne sais pas répondre a la suite

> [!abstract] PI

### Analyse de ton raisonnement

**1. Maximum en CREW — presque juste, avec une nuance importante.**  
Tu relies correctement le temps du tournoi à la profondeur de son arbre, et tu comptes bien ses $N-1$ comparaisons. Pour la borne inférieure, l’étape $2^t\ge N$ est la bonne. Mais « il faut avoir évalué toutes les entrées » est un peu trop vague : l’argument porte sur l’information nécessaire pour **certifier** qu’un candidat est maximal. Après $t$ niveaux de comparaisons, cette information ne peut couvrir que $2^t$ entrées ; il faut donc $2^t\ge N$. La borne est une borne de profondeur dans le modèle de comparaison, pas une affirmation qu’une case doit contenir toutes les données brutes.

**2. Saut de pointeur — les équations sont retrouvées, mais l’invariant et sa preuve manquent encore.**  
Tu as écrit les mises à jour, mais ce ne sont pas à elles seules l’invariant : il faut dire ce que représentent `Nextᵏ[i]` et `Aᵏ[i]` après $k$ rondes. Tu bloques aussi sur la préservation de cet invariant et sur le coût. C’est le principal point à travailler : montrer que chaque ronde combine deux segments adjacents de même portée, donc double la distance couverte ; en déduire le nombre de rondes, puis le travail avec $N$ processeurs. Il faudra également formuler correctement la précaution sur l’ordre des opérandes.

Les questions diagnostiques fermées ont vérifié de bonnes bases, mais elles ne suffisent pas à établir que tu peux rédiger les preuves de façon autonome. Je prépare le plan en tenant compte de cette différence, après une vérification ciblée du contenu du chapitre.

> [!abstract] PI

# Plan

## Approche

Le sondage confirme que les définitions testées et les grandes conclusions asymptotiques sont solides. Le travail à faire est surtout de **reconstruire les preuves et leurs hypothèses** : ton explication de la borne inférieure était proche, mais le saut de pointeur reste à établir à partir d’un invariant précis.

On suivra donc les dépendances plutôt que l’ordre des pages :

1. fixer les règles du modèle et distinguer temps, travail et coût simplifié ;
2. refaire les preuves sur le maximum : tournoi, borne inférieure, puis compromis entre processeurs et temps ; comparer avec les méthodes CRCW ;
3. démontrer par récurrence l’invariant du saut de pointeur, puis relier le scan par blocs à la réduction du travail.

Les vérifications privilégieront des réponses rédigées et des justifications, conformément à ta préférence. Pour la réduction CRCW par groupes, nous expliciterons une hypothèse que la fiche ne formule pas clairement : en présence d’ex æquo, il faut départager les candidats par un ordre total, ou supposer les entrées distinctes, pour garantir la réduction du nombre de candidats.

## Carte de dépendances

```mermaid
graph TD
    A["Règles PRAM et métriques"] --> B["Tournoi et borne inférieure"]
    A --> C["Comparaison des méthodes CRCW"]
    A --> E["Coût du saut de pointeur"]
    D["Associativité et ordre des opérandes"] --> E
    E --> F["Scan par blocs et travail optimal"]
    B --> G["Maîtriser les preuves du maximum"]
    C --> G
    F --> H["Maîtriser les preuves du scan"]
```

Les nœuds couvriront [[syllabus#Modèles PRAM (EREW, CREW, CRCW)|les modèles PRAM]], [[syllabus#Maximum parallèle et bornes inférieures|le maximum et ses bornes inférieures]] et [[syllabus#Saut de pointeur et scan|le saut de pointeur et le scan]].

Dis-moi si tu approuves ce plan, ou si tu veux en modifier le périmètre ou l’ordre.

> [!quote] YOU

parfait

> [!abstract] PI

# Enseignement

## Nœud 1 — Modèles PRAM (EREW, CREW, CRCW)

### Motivation

Avant de discuter de rapidité, il faut fixer ce qu’un processeur a le droit de faire au même pas que les autres. Sinon, deux algorithmes qui semblent identiques peuvent en fait utiliser des capacités différentes.

### Établissement

Une PRAM est une machine à pas synchrones où des processeurs accèdent à une mémoire partagée. La distinction se fait sur deux questions : plusieurs processeurs peuvent-ils lire la même case, et plusieurs peuvent-ils y écrire au même pas ?

- **EREW** : ni lecture ni écriture concurrente.
- **CREW** : lecture concurrente permise, écriture concurrente interdite.
- **CRCW** : lectures et écritures concurrentes permises ; il faut préciser la règle qui résout un conflit d’écriture.
- En **CRCW consistante**, les écritures concurrentes vers une même case doivent toutes écrire la même valeur.

Piège plausible : déduire du mot « concurrent » que les écritures conflictuelles sont automatiquement définies. Ce n’est pas le cas : la variante CRCW et sa règle font partie des hypothèses.

### Lien

C’est le socle de toutes les preuves suivantes : avant d’annoncer une borne de temps, on doit préciser le modèle d’accès. Une accélération obtenue avec les écritures CRCW ne justifie pas automatiquement la même borne en CREW. Voir [[sources/Chapitre 2 -- PRAM#1 — Définitions et modèles|Chapitre 2 — PRAM, §1]].

### Vérification

> [!success] Quiz — correct ✓
> Deux processeurs lisent la même adresse au même pas et un troisième veut y écrire au même pas. Quelle règle décrit correctement une PRAM CREW ?
> Concept du syllabus : Modèles PRAM (EREW, CREW, CRCW)
>
> Contexte :
> Vérification du nœud sur les accès concurrents. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Les lectures et les écritures concurrentes sont permises.
> 2. Les lectures et les écritures concurrentes sont interdites.
> 3. Les lectures sont permises, mais l’écriture concurrente est interdite.
>
> Réponse choisie : 3. Les lectures sont permises, mais l’écriture concurrente est interdite.
> Résultat : correct ✓
> Bonne réponse : 3. Les lectures sont permises, mais l’écriture concurrente est interdite.
> Confiance : sûr
>
> Explication :
> CREW signifie Concurrent Read, Exclusive Write : plusieurs processeurs peuvent lire une même adresse, mais un seul peut l’écrire au même pas. Une borne doit donc indiquer le modèle utilisé et la règle d’écriture. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles ».
> ^quiz-90ff4561e480c55e617c7e9e0f593b09eb2ee158313e97a73a558b2a9da3370b

> [!abstract] PI

## Nœud 2 — Maximum en CREW : tournoi et borne inférieure

### Motivation

Le maximum doit éliminer tous les autres candidats. La question est double : comment le faire rapidement sans gaspiller les comparaisons, et pourquoi ne peut-on pas aller asymptotiquement plus vite en modèle de comparaison ?

### Établissement

Dans un tournoi équilibré, chaque comparaison élimine un candidat. Il y a $N-1$ candidats à éliminer, donc exactement $N-1$ comparaisons. Les gagnants avancent par rondes ; après $t$ rondes, une valeur candidate peut résumer l’information d’au plus $2^t$ entrées. Le tournoi a donc une profondeur $\lceil\log_2N\rceil$ : $T(N)=\Theta(\log N)$ et $W(N)=\Theta(N)$.

La même croissance de l’information donne la borne inférieure : après $t$ niveaux de comparaisons, pour certifier le maximum, l’information portée par son candidat doit pouvoir couvrir les $N$ entrées. Ainsi $2^t\ge N$, donc $t\ge\lceil\log_2N\rceil$. Cela établit une borne dans le modèle de comparaison considéré, pas dans tout modèle de calcul imaginable.

Une erreur plausible serait de conclure que le temps minimal doit être $\Theta(N)$ parce qu’il y a $N-1$ comparaisons. Le temps compte les rondes de comparaisons parallèles ; le travail compte le nombre total de comparaisons.

### Lien

La preuve de la borne inférieure et la construction du tournoi s’appuient sur la même idée : une ronde de comparaisons peut doubler la quantité d’information qu’un candidat résume. Voir [[sources/Chapitre 2 -- Compléments et preuves#2. Maximum en CREW : tournoi et borne inférieure|Compléments et preuves, §2]].

### Vérification

> [!success] Quiz — correct ✓
> Quelle affirmation assemble correctement le compte du tournoi et sa borne de profondeur en modèle de comparaison ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Vérification du nœud sur la preuve du maximum CREW. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. $N-1$ comparaisons donnent $W=\Theta(N)$, et $2^t\ge N$ impose $T=\Omega(\log N)$.
> 2. $N-1$ comparaisons imposent $T=\Theta(N)$, et $2^t\le N$ donne la borne inférieure.
> 3. $N-1$ comparaisons donnent $W=\Theta(N\log N)$, et $t\ge N$ est nécessaire.
>
> Réponse choisie : 1. $N-1$ comparaisons donnent $W=\Theta(N)$, et $2^t\ge N$ impose $T=\Omega(\log N)$.
> Résultat : correct ✓
> Bonne réponse : 1. $N-1$ comparaisons donnent $W=\Theta(N)$, et $2^t\ge N$ impose $T=\Omega(\log N)$.
> Confiance : sûr
>
> Explication :
> Le tournoi élimine un candidat par comparaison : $N-1$ comparaisons, donc $W=\Theta(N)$. En revanche, les comparaisons se font par rondes, et l’information ne peut couvrir que $2^t$ entrées après $t$ niveaux ; certifier le maximum exige $2^t\ge N$, donc une profondeur au moins logarithmique. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, §2, et `Chapitre 2 -- Compléments et preuves.md`, §2 « Pourquoi $\Omega(\log N)$ est nécessaire ».
> ^quiz-819caee8b0dc77818f6fc9278b86af6237d463c9bc55dd6ef8750679b3babea3

> [!abstract] PI

## Nœud 3 — Maximum CRCW : vitesse et coût

### Motivation

La borne CREW montre qu’il faut logarithmiquement plusieurs rondes de comparaisons dans ce modèle. Le CRCW autorise des écritures simultanées : on peut accélérer le calcul, mais il faut compter les processeurs et préciser exactement ce que font les écritures concurrentes.

### Établissement

**Toutes les paires.** Pour chaque paire $(i,j)$, si $x_i<x_j$, le processeur associé écrit $0$ dans `gagnant[i]`, initialisé à $1$. Un perdant reçoit au moins un zéro ; un maximum ne reçoit pas de zéro. Les écritures concurrentes dans une case sont toutes des zéros, donc elles sont cohérentes. Cela donne $O(1)$ temps avec $\Theta(N^2)$ processeurs : l’accélération coûte cher en ressources.

**Réduction par groupes.** S’il reste $m=N/r$ candidats, on les place dans $k\simeq N/r^2$ groupes d’environ $r$ candidats. Une comparaison de toutes les paires dans chaque groupe mobilise $O(N)$ processeurs au total ; il reste au plus un candidat par groupe, donc environ $N/r^2$ candidats. Le facteur $r$ est carré à chaque ronde. À partir de $r=2$, cela donne $O(\log\log N)$ rondes avec $O(N)$ processeurs.

Attention aux égalités : la réduction « un survivant par groupe » suppose un ordre total sans égalités, par exemple comparer les paires $(\text{valeur},\text{indice})$, ou que les entrées soient distinctes. Sans départage, plusieurs maxima égaux peuvent survivre dans un même groupe, et la réduction du nombre de candidats n’est pas garantie. Cette hypothèse est implicite dans la fiche de preuve, contrairement au cas toutes-paires où les ex æquo sont explicitement conservés.

### Lien

Les deux méthodes illustrent que le temps seul ne décrit pas le coût : toutes-paires donne $O(1)$ temps mais $\Theta(N^2)$ processeurs ; la réduction par groupes donne $O(\log\log N)$ temps et $O(N)$ processeurs. Voir [[sources/Chapitre 2 -- PRAM#2 — Calcul du maximum|Chapitre 2 — PRAM, §2]] et [[sources/Chapitre 2 -- Compléments et preuves#3. Maximum en CRCW consistante|Compléments et preuves, §3]].

### Vérification

> [!failure] Quiz — incorrect ✗
> La réduction CRCW par groupes prétend ne garder qu’un candidat par groupe. Les entrées peuvent être égales : quelle précaution rend cette réduction du nombre de candidats valide ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Vérification de l’hypothèse implicite dans la preuve par groupes : comparer les clés selon un ordre total, par exemple $(x_i,i)$, ou supposer les valeurs toutes distinctes. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Remplacer les comparaisons locales par des lectures concurrentes.
> 2. Départager les égalités par un ordre total sur valeur et indice.
> 3. Laisser tous les maxima locaux à égalité survivre dans chaque groupe.
>
> Réponse choisie : 3. Laisser tous les maxima locaux à égalité survivre dans chaque groupe.
> Résultat : incorrect ✗
> Bonne réponse : 2. Départager les égalités par un ordre total sur valeur et indice.
> Confiance : sûr
>
> Explication :
> La borne « au plus un survivant par groupe » suppose des gagnants locaux uniques. On peut garantir cela en départageant les égalités, par exemple en comparant $(x_i,i)$ lexicographiquement, ou en supposant les entrées distinctes. Sans départage, des maxima égaux peuvent tous survivre et la réduction de candidats n'est pas garantie. La fiche de cours décrit la réduction de $m=N/r$ à environ $N/r^2$ candidats dans `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves.md`, §3 ; cette condition sur les ex æquo est une précision nécessaire à sa preuve.
> ^quiz-5d18e3b2b0fb07be535f86548dd84b397a8bdd037facc02edd100c1e558c3559

> [!abstract] PI

Dans ta réponse, tu as choisi de conserver tous les maxima locaux égaux. C’est précisément ce qui peut empêcher le nombre de candidats de diminuer : si les comparaisons utilisent seulement la valeur et que deux valeurs sont égales, aucune n’est strictement inférieure à l’autre, donc plusieurs survivants peuvent rester dans le même groupe. Pour appliquer la preuve de réduction par groupes, il faut soit supposer les entrées distinctes, soit comparer des clés distinctes comme $(x_i,i)$, avec un départage lexicographique.

> [!success] Quiz — correct ✓
> Dans un groupe contenant les clés $(7,2)$ et $(7,5)$, avec comparaison lexicographique valeur puis indice, laquelle peut rester candidate après l’élimination des perdants ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Réactivation ciblée de l’erreur précédente : la réduction par groupes exige au plus un survivant même lorsque les valeurs sont égales. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Aucune clé, car les égalités rendent le départage impossible.
> 2. Seule la clé $(7,5)$, car elle est plus grande lexicographiquement.
> 3. Les deux clés, car leurs valeurs numériques sont égales.
>
> Réponse choisie : 2. Seule la clé $(7,5)$, car elle est plus grande lexicographiquement.
> Résultat : correct ✓
> Bonne réponse : 2. Seule la clé $(7,5)$, car elle est plus grande lexicographiquement.
> Confiance : sûr
>
> Explication :
> L'ordre lexicographique compare d'abord la valeur, puis l'indice : les valeurs sont égales, donc l'indice $5$ l'emporte sur $2$. Les clés deviennent distinctes, ce qui autorise à avoir un seul maximum par groupe. Source de l'algorithme par groupes : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves.md`, §3 ; le départage par indice est la précision ajoutée pour garantir l'hypothèse de survivant unique.
> ^quiz-c0413c690155a3750d65598c33f867bcb1ede605258c8afd0e2ace365ef66b86

> [!abstract] PI

## Nœud 4 — Maximum CREW par blocs

### Motivation

Le tournoi utilise $\Theta(N)$ processeurs et son coût simplifié $PT$ vaut $\Theta(N\log N)$. Peut-on garder un temps logarithmique avec moins de processeurs ? Oui, en faisant un peu de travail séquentiel à l’intérieur de blocs.

### Établissement

On partage les $N$ valeurs en blocs de taille $\Theta(\log N)$. Un processeur calcule séquentiellement le maximum de chaque bloc : cela prend $\Theta(\log N)$ temps. Il reste $\Theta(N/\log N)$ maxima locaux ; un tournoi sur eux prend $\Theta(\log(N/\log N))=\Theta(\log N)$ temps.

On utilise donc $P=\Theta(N/\log N)$ processeurs, $T=\Theta(\log N)$, tout en faisant au total $W=\Theta(N)$ comparaisons. Le coût simplifié devient $PT=\Theta(N)$. Le travail n’a pas diminué par rapport au tournoi ordinaire ; c’est le nombre de processeurs alloués à chaque pas qui a baissé.

### Lien

Le raisonnement combine une étape locale et une étape globale : le parallélisme entre blocs, puis la réduction des maxima locaux. Le choix d’une taille de bloc logarithmique équilibre le temps de calcul local avec le temps du tournoi global. Voir [[sources/Chapitre 2 -- Compléments et preuves#2. Maximum en CREW : tournoi et borne inférieure|Compléments et preuves, §2]].

### Vérification

> [!success] Quiz — correct ✓
> On divise $N$ valeurs en blocs de taille $\Theta(\log N)$, un processeur calcule chaque maximum local, puis on fait un tournoi des maxima locaux. Quels ordres de grandeur obtient-on ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Vérification du compromis par blocs pour le maximum CREW. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. $P=\Theta(N)$, $T=\Theta(\log N)$ et $W=\Theta(N\log N)$.
> 2. $P=\Theta(N/\log N)$, $T=\Theta(1)$ et $W=\Theta(N)$.
> 3. $P=\Theta(N/\log N)$, $T=\Theta(\log N)$ et $W=\Theta(N)$.
>
> Réponse choisie : 3. $P=\Theta(N/\log N)$, $T=\Theta(\log N)$ et $W=\Theta(N)$.
> Résultat : correct ✓
> Bonne réponse : 3. $P=\Theta(N/\log N)$, $T=\Theta(\log N)$ et $W=\Theta(N)$.
> Confiance : sûr
>
> Explication :
> Il y a $N/\Theta(\log N)$ blocs, donc un processeur par bloc donne $P=\Theta(N/\log N)$. Le calcul séquentiel local coûte $\Theta(\log N)$ temps et le tournoi des $N/\log N$ maxima aussi $\Theta(\log N)$ ; chaque entrée est comparée en travail total $\Theta(N)$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves.md`, §2 « Réduire le nombre de processeurs sans perdre l'ordre de temps ».
> ^quiz-8754e57774e73f8a04cc2b4a2737b9fff26e16d28a0454f496ad5051623f40dd

> [!abstract] PI

## Nœud 5 — Saut de pointeur : invariant et complexité

### Motivation

Les équations de mise à jour ne constituent pas encore une preuve. Pour montrer que l’algorithme atteint toute la liste, il faut préciser ce que représentent ses valeurs après chaque ronde, puis vérifier que ce sens se conserve.

### Établissement

**Invariant après $k$ rondes.** Pour chaque position $i$, $A^k[i]$ agrège les valeurs du segment consécutif commençant en $i$, sur une longueur pouvant atteindre $2^k$. Le pointeur $Next^k(i)$ désigne la position juste après ce segment, ou `nil` si on a atteint la fin.

- **Base, $k=0$ :** $A^0[i]$ ne couvre que la valeur en $i$ ; le pointeur initial désigne son successeur.
- **Hérédité :** $A^k[i]$ couvre le premier segment et $A^k[Next^k(i)]$ couvre le segment qui le suit. On combine ces deux agrégats dans l’ordre de la liste :
  $$
  A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)].
  $$
  Les segments couvrent ensemble jusqu’à $2^{k+1}$ éléments. En sautant ensuite depuis $Next^k(i)$ de la même portée, $Next^{k+1}(i)$ pointe après ce segment combiné. Aux extrémités, `nil` reste terminal et l’agrégat est conservé.

La portée double à chaque ronde, donc $O(\log N)$ rondes suffisent. Avec $N$ processeurs faisant chacun un travail constant par ronde, le travail total est $O(N\log N)$. Comme chaque lien va vers le suivant, les agrégats obtenus sont des **suffixes**. Si $\otimes$ est associative mais non commutative, on peut regrouper les opérations, mais pas permuter leurs opérandes.

Piège à éviter : écrire seulement les équations de mise à jour sans dire ce que signifient $A^k$ et $Next^k$ — cela ne permet pas, à soi seul, de conclure la preuve par récurrence.

### Lien

Le scan suit la même idée de doublement que la borne du maximum, mais ici le doublement porte sur la **longueur d’un segment de liste**, pas sur le nombre d’entrées réunies par des comparaisons. Voir [[sources/Chapitre 2 -- PRAM#3 — Saut de pointeur|Chapitre 2 — PRAM, §3]] et [[sources/Chapitre 2 -- Compléments et preuves#4. Saut de pointeur et scan d'une liste|Compléments et preuves, §4]].

### Vérification

> [!success] Quiz — correct ✓
> Après $k$ rondes, quelle interprétation simultanée de $A^k[i]$ et $Next^k(i)$ établit l’invariant du saut de pointeur ?
> Concept du syllabus : Saut de pointeur et scan
>
> Contexte :
> Vérification du sens de l’invariant de récurrence, et non seulement de l’équation de mise à jour. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. $A^k[i]$ agrège jusqu’à $2^k$ valeurs consécutives dès $i$, et $Next^k(i)$ pointe après ce segment.
> 2. $A^k[i]$ agrège jusqu’à $2^k$ valeurs avant $i$, et $Next^k(i)$ pointe au début.
> 3. $A^k[i]$ agrège $k^2$ valeurs consécutives dès $i$, et $Next^k(i)$ pointe au milieu.
>
> Réponse choisie : 1. $A^k[i]$ agrège jusqu’à $2^k$ valeurs consécutives dès $i$, et $Next^k(i)$ pointe après ce segment.
> Résultat : correct ✓
> Bonne réponse : 1. $A^k[i]$ agrège jusqu’à $2^k$ valeurs consécutives dès $i$, et $Next^k(i)$ pointe après ce segment.
> Confiance : sûr
>
> Explication :
> L'invariant décrit un segment consécutif partant de $i$ et son pointeur après le segment. Une ronde joint l'agrégat de ce segment à celui de son successeur immédiat, doublant la portée ; après $k$ rondes, elle atteint jusqu'à $2^k$ éléments. Le chaînage vers l'avant produit des suffixes, pas des préfixes. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, §3, et `Chapitre 2 -- Compléments et preuves.md`, §4.
> ^quiz-7cb0c3c19e2f633828f4e3044f5a41c782ebacaff582a3d085835461e988245e

> [!abstract] PI

## Nœud 6 — Scan par blocs : travail optimal

### Motivation

Le saut de pointeur naïf prend $O(\log N)$ rondes, mais les $N$ processeurs travaillent à chacune : le travail atteint $O(N\log N)$. On veut conserver le temps logarithmique tout en faisant un travail total linéaire.

### Établissement

On forme des blocs de taille $b=\Theta(\log N)$ :

1. calcul séquentiel des agrégats et scans locaux dans chaque bloc ;
2. scan des $N/b$ agrégats de blocs ;
3. propagation du résultat approprié à l’intérieur des blocs.

Le calcul local et la propagation prennent $O(b)=O(\log N)$ temps. Le scan des agrégats de blocs prend $O(\log(N/b))=O(\log N)$ temps. Ces étapes, en séquence, gardent donc un temps total $O(\log N)$.

Il y a $\Theta(N/\log N)$ blocs, et chaque bloc peut être traité par un processeur : $P=\Theta(N/\log N)$. Le travail local et la propagation totalisent $O(N)$ ; le scan des blocs coûte $O((N/\log N)\log N)=O(N)$. Ainsi $W=O(N)$.

Le choix $b=\Theta(\log N)$ est essentiel à ce compromis : des blocs trop petits laissent un coût de saut trop élevé ; des blocs trop grands rendent le traitement séquentiel local trop lent.

### Lien

C’est le même schéma que le maximum par blocs : calcul local, combinaison globale de résultats de blocs, puis correction locale. L’associativité permet de regrouper les opérations, tandis que l’ordre des opérandes doit rester celui de la liste. Voir [[sources/Chapitre 2 -- Compléments et preuves#4. Saut de pointeur et scan d'une liste|Compléments et preuves, §4]].

### Vérification

> [!success] Quiz — correct ✓
> Pourquoi choisir des blocs de $\Theta(\log N)$ éléments permet-il de ramener le travail du scan à $O(N)$ tout en gardant $O(\log N)$ temps ?
> Concept du syllabus : Saut de pointeur et scan
>
> Contexte :
> Vérification de la logique du compromis par blocs : coût local, coût du scan des blocs et nombre de processeurs. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative.
>
> Choix affichés :
> 1. Le scan des blocs est constant en temps et le calcul local demande $O(N)$ temps.
> 2. Le travail local est linéaire, et le scan des $N/\log N$ blocs coûte aussi $O(N)$ travail.
> 3. Le travail local est linéaire, mais le scan des blocs reste $O(N\log N)$ travail.
>
> Réponse choisie : 2. Le travail local est linéaire, et le scan des $N/\log N$ blocs coûte aussi $O(N)$ travail.
> Résultat : correct ✓
> Bonne réponse : 2. Le travail local est linéaire, et le scan des $N/\log N$ blocs coûte aussi $O(N)$ travail.
> Confiance : sûr
>
> Explication :
> Les blocs de longueur $\Theta(\log N)$ se traitent localement en $O(\log N)$ temps et $O(N)$ travail au total. Il reste $N/\Theta(\log N)$ agrégats de blocs ; un saut de pointeur sur ceux-ci prend $O(\log N)$ temps et $O((N/\log N)\log N)=O(N)$ travail. La propagation locale reste aussi $O(N)$ travail. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves.md`, §4.
> ^quiz-5fafcfcc4bbef5b4276699586b0301818d5bb77d2aa3efec98dbeb7138f4902c

> [!question] Question
> Quels thèmes ou concepts du chapitre 2 te semblent encore opaques, même seulement en partie, après cette révision ?
>
> Nomme librement tous les points qui te restent flous — définitions, hypothèses des preuves, complexités, égalités CRCW, invariant du saut de pointeur, ordre des opérandes, scan par blocs, ou autre. Ce retour sert à choisir la prochaine révision ; il ne modifie pas le statut de maîtrise.

> [!warning] Question — cancelled
> (user skipped)

> [!quote] YOU

/nex
