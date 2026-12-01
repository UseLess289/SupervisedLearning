---
matiere: "AlgorithmiqueParallele"
date: 2026-10-13
concepts: []
---

> [!quote] YOU

Salut, utilise le skill teach pour me faire apprendre les chapitres 3 4 du cours d'algo parallele. Je pense avoir déjà une petite connaissance de ces chapitres, mais il y a du travail a faire.

> [!quote] YOU

Salut, utilise le skill teach pour me faire apprendre les chapitres 3 4 du cours d'algo parallele. Je pense avoir déjà une petite connaissance de ces chapitres, mais il y a du travail a faire.

> [!abstract] PI

# Probe
## Sondage initial

Je vais d’abord localiser ce qui est déjà solide et ce qui reste à travailler dans les deux fils des chapitres 3–4 : l’analyse du tri randomisé, puis les dépendances et l’ordonnancement. Le journal de séance est bien lié à `S7/AlgorithmiqueParallele/sessions/révision_CHAP_3_4.md`.

Premier repère, sur la partition parallèle du tri : réponds, puis indique ta confiance (sûr / hésitant / deviné) dans la note facultative.

> [!failure] Quiz — incorrect ✗
> Dans la partition d’un sous-tableau de taille $M$ autour d’un pivot, quelle paire de coûts décrit correctement une partition avec $M$ processeurs ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Choisis la paire (temps parallèle, travail). Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative. Source du cours : « Chapitre 3 -- Preuve de la profondeur du tri », §1, et « Chapitre 3 -- Tri randomisé », §II.
>
> Choix affichés :
> 1. $O(M)$ temps et $O(\log M)$ travail
> 2. $O(\log M)$ temps et $O(M)$ travail
> 3. $O(1)$ temps et $O(M\log M)$ travail
>
> Réponse choisie : 1. $O(M)$ temps et $O(\log M)$ travail
> Résultat : incorrect ✗
> Bonne réponse : 2. $O(\log M)$ temps et $O(M)$ travail
> Confiance : hésitant
>
> Explication :
> Les comparaisons se font en parallèle, puis un scan préfixe coûte $O(\log M)$ temps; le nombre total d'opérations reste linéaire en $M$, donc le travail est $O(M)$. Source : « Chapitre 3 -- Preuve de la profondeur du tri », §1, « Une partition parallèle en $O(\log M)$ temps »; voir aussi « Chapitre 3 -- Tri randomisé », §II.
> ^quiz-3716e2a927530a054cafac760ff239a294cf190be3488637b44d9470244a771a

> [!success] Quiz — correct ✓
> À un même niveau de récursion du tri, les sous-tableaux sont disjoints et leur taille totale est au plus $N$. Quel coût cumulé cela donne-t-il pour les partitions de ce niveau ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Ceci vérifie si la confusion précédente concernait seulement les étiquettes « temps » et « travail » ou aussi leur agrégation par niveau. Ajoute ta confiance (sûr / hésitant / deviné) dans la note facultative. Source : « Chapitre 3 -- Preuve de la profondeur du tri », §1 et §4.
>
> Choix affichés :
> 1. $O(\log N)$ temps et $O(N)$ travail
> 2. $O(\log N)$ temps et $O(N\log N)$ travail
> 3. $O(N)$ temps et $O(\log N)$ travail
>
> Réponse choisie : 1. $O(\log N)$ temps et $O(N)$ travail
> Résultat : correct ✓
> Bonne réponse : 1. $O(\log N)$ temps et $O(N)$ travail
> Confiance : sûr
>
> Explication :
> Les partitions ont lieu simultanément sur des sous-tableaux disjoints : le temps de ce niveau est celui du plus grand, donc $O(\log N)$, et les tailles/sommes de travail s'additionnent à $O(N)$. Source : « Chapitre 3 -- Preuve de la profondeur du tri », §1 (« À une même profondeur… ») et §4 (« À chaque niveau… »).
> ^quiz-1c89f408668d5c7f08b71d2b37b49ff49f2d61a2ac97ebcc0a2cda7a59c98cd8

> [!success] Quiz — correct ✓
> Dans la preuve de la profondeur du tri, pourquoi appliquer une union bound aux $N$ éléments plutôt qu’à toutes les branches binaires possibles de l’arbre ?
> Concept du syllabus : Tri randomisé et concentration de Chernoff
>
> Contexte :
> Choisis le raisonnement utilisé dans la preuve du cours. Indique ta confiance (sûr / hésitant / deviné) dans la note facultative. Source : « Chapitre 3 -- Preuve de la profondeur du tri », §3, « Pourquoi l’union porte sur les éléments ».
>
> Choix affichés :
> 1. Il n’existe jamais plus de $N$ branches binaires dans l’arbre
> 2. Les chemins de tous les éléments sont des événements indépendants
> 3. Toute branche non vide contient un élément dont on borne le chemin
>
> Réponse choisie : 3. Toute branche non vide contient un élément dont on borne le chemin
> Résultat : correct ✓
> Bonne réponse : 3. Toute branche non vide contient un élément dont on borne le chemin
> Confiance : deviné
>
> Explication :
> Si une branche non vide est trop longue, elle contient au moins un élément qui suit un chemin trop long. On borne donc le chemin de chacun des $N$ éléments, puis on fait l’union sur eux; on n’a pas besoin d’un ensemble exponentiel de branches, ni d’une hypothèse d’indépendance entre chemins. Source : « Chapitre 3 -- Preuve de la profondeur du tri », §3, encadré « Pourquoi l’union porte sur les éléments ».
> ^quiz-ae6553659f3678aec664f466cd6092b2df0341ca7a66ce0e8e4b3668f5fd1b24
