---
tags:
  - cours/algorithmique-parallele
---

# PRAM — Parallel Random Access Machine

> [!abstract] Idée du modèle
> Des processeurs synchronisés lisent et écrivent dans une mémoire partagée. Le modèle abstrait les coûts de communication ; le résultat dépend donc explicitement des règles d'accès concurrent.

Pour les preuves et les variantes en plus grand détail, voir [[Chapitre 2 -- Compléments et preuves]]. Les notations de travail et d'énergie sont résumées dans [[Repères -- modèles et complexité parallèle]].

## 1 — Définitions et modèles

Un pas PRAM permet à chaque processeur actif d'effectuer un calcul local et un accès mémoire. Les conflits possibles sont une lecture simultanée ou une écriture simultanée à la même adresse.

| Modèle | Lectures concurrentes | Écritures concurrentes |
|---|---|---|
| EREW | interdites | interdites |
| CREW | permises | interdites |
| ERCW | interdites | permises selon la règle fixée |
| CRCW | permises | permises selon la règle fixée |

- **CREW** (*Concurrent Read, Exclusive Write*) : plusieurs processeurs peuvent lire la même case, mais un seul peut l'écrire à un pas donné.
- **CRCW** (*Concurrent Read, Concurrent Write*) : plusieurs processeurs peuvent lire et écrire une même case simultanément ; la sémantique du conflit d'écriture doit être précisée.
- Dans la variante **CRCW consistante**, toutes les écritures simultanées à une même adresse doivent écrire la même valeur.

> [!warning] Le modèle fait partie de l'algorithme
> Une borne de temps obtenue en CRCW ne s'applique pas automatiquement en CREW ou EREW. Toujours indiquer le modèle, les processeurs alloués et la métrique mesurée.

## 2 — Calcul du maximum

### A. Maximum en CREW : tournoi

Pour $N$ nombres, chaque ronde compare les candidats deux à deux et conserve les gagnants. L'illustration de l'arbre de tournoi est dans [[AlgoTournoi.canvas]].


$$
T(N)=\Theta(\log N),\qquad W(N)=\Theta(N).
$$

Le nombre total de comparaisons est $N-1$ ; le tournoi a $\lceil\log_2N\rceil$ niveaux. La preuve que le temps est optimal dans le modèle considéré et la distinction entre travail et énergie sont données dans [[Chapitre 2 -- Compléments et preuves]].

> [!note] Compter les ressources correctement
> Avec $P=N$ processeurs alloués pendant $T=\Theta(\log N)$ pas, l'approximation d'énergie $P T$ est $\Theta(N\log N)$. Ce n'est pas le travail : le tournoi n'effectue que $\Theta(N)$ comparaisons.

#### Réduire le coût en processeurs

Découper les valeurs en $\Theta(N/\log N)$ blocs d'environ $\log N$ éléments. Chaque processeur calcule le maximum local séquentiellement, puis les maxima locaux sont comparés en tournoi.

$$
P=\Theta\!\left(\frac{N}{\log N}\right),\qquad
T=\Theta(\log N),\qquad W=\Theta(N),\qquad P T=\Theta(N).
$$

C'est le schéma de **parallélisme de données** : une partie du travail est faite localement par blocs, puis on combine les résultats.

### B. Maximum en CRCW consistante

Initialiser un indicateur `gagnant[i]` à 1. Pour chaque paire $(i,j)$, un processeur compare $x_i$ et $x_j$ ; si $x_i<x_j$, il écrit 0 dans `gagnant[i]`. Plusieurs écritures à une même case valent toutes 0 et sont donc consistantes.

Avec $\Theta(N^2)$ processeurs, toutes les comparaisons ont lieu en parallèle : $T=O(1)$, $P=\Theta(N^2)$, donc $P T=\Theta(N^2)$. Pour des entrées distinctes, le gagnant est unique. Avec des ex æquo, tous les maxima restent gagnants.

#### Variante par groupes

Une construction CRCW réduit le nombre de candidats d'environ $N/r$ à $N/r^2$ par ronde, tout en utilisant $O(N)$ processeurs. Le facteur $r$ est donc mis au carré à chaque étape ; à partir de $r=2$, il faut $O(\log\log N)$ rondes pour qu'il atteigne $N$.

$$
P=O(N),\qquad T=O(\log\log N),\qquad P T=O(N\log\log N).
$$

La dérivation et ses hypothèses sont détaillées dans [[Chapitre 2 -- Compléments et preuves]]. Cette version est plus rapide que le tournoi en nombre de rondes, au prix d'un modèle d'accès concurrent plus puissant.

## 3 — Saut de pointeur

On considère une liste chaînée décrite par `Next[i]` et on veut agréger ses valeurs avec une opération associative $\otimes$ (par exemple la multiplication). Le pointeur saute de plus en plus loin tandis que les agrégats sont combinés :

$$
A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)],\qquad
Next^{k+1}(i)=Next^k(Next^k(i)).
$$

Les positions `nil` sont traitées comme des pointeurs terminaux. Par récurrence, après $k$ rondes, le pointeur saute jusqu'à $2^k$ maillons et $A^k[i]$ agrège le segment correspondant. Il faut donc $\Theta(\log N)$ rondes. Avec $N$ processeurs, le travail est $\Theta(N\log N)$.

> [!warning] Sens de l'agrégat
> Avec des liens vers le maillon suivant, le calcul donne naturellement l'agrégat du suffixe à partir de chaque position. Pour des préfixes, il faut inverser ou adapter l'orientation. Pour une opération associative non commutative, l'ordre des facteurs doit être préservé.

### Version à travail optimal par blocs

On forme des blocs de $\Theta(\log N)$ éléments : calcul local dans chaque bloc, scan des agrégats de blocs, puis propagation du résultat au sein des blocs. Cela donne

$$
P=\Theta\!\left(\frac{N}{\log N}\right),\qquad
T=\Theta(\log N),\qquad W=\Theta(N),\qquad P T=\Theta(N).
$$

Les détails du scan et les précautions sur préfixes/suffixes sont dans [[Chapitre 2 -- Compléments et preuves]].

## Bilan

| Problème / méthode | Modèle | Temps | Processeurs | Travail ou coût simplifié |
|---|---|---:|---:|---:|
| Maximum, tournoi | CREW | $\Theta(\log N)$ | $\Theta(N)$ alloués | $W=\Theta(N)$ ; $PT=\Theta(N\log N)$ |
| Maximum par blocs | CREW | $\Theta(\log N)$ | $\Theta(N/\log N)$ | $W=\Theta(N)$ ; $PT=\Theta(N)$ |
| Maximum, comparaisons toutes paires | CRCW consistante | $O(1)$ | $\Theta(N^2)$ | $PT=\Theta(N^2)$ |
| Maximum, réduction par groupes | CRCW consistante | $O(\log\log N)$ | $O(N)$ | $PT=O(N\log\log N)$ |
| Saut de pointeur naïf | CREW/CRCW selon implémentation | $\Theta(\log N)$ | $\Theta(N)$ | $W=\Theta(N\log N)$ |
| Scan par blocs | PRAM adapté | $\Theta(\log N)$ | $\Theta(N/\log N)$ | $W=\Theta(N)$ |
