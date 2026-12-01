---
tags:
  - cours/algorithmique-parallele
---

# Ordonnancement parallèle

> [!abstract] Problème
> Étant donné des tâches, leurs durées et leurs dépendances, décider quand et sur quel processeur exécuter chaque tâche pour respecter les contraintes et minimiser la date de fin.

On représente le calcul par un DAG pondéré $G=(V,E,w)$ : chaque sommet $T_i\in V$ est une tâche de durée $w(T_i)$, et une arête $(T_i,T_j)\in E$ signifie que $T_j$ ne peut commencer avant la fin de $T_i$.

## I — Construire les dépendances : exemple de Cholesky par blocs

Pour une matrice symétrique définie positive, la factorisation de Cholesky calcule $A=LL^{\mathsf T}$, où $L$ est triangulaire inférieure. En version par blocs, chaque $A_{ij}$ est une sous-matrice ; les blocs permettent notamment de tirer parti du cache et des noyaux BLAS.

Une itération schématique sur le bloc diagonal $k$ est :

```text
POTRF(A[k,k])                         # factorise le bloc diagonal
pour i > k, en parallèle :
    TRSM(A[k,k], A[i,k])              # résout le bloc de la colonne k
pour i >= j > k, en parallèle :
    A[i,j] -= A[i,k] · A[j,k]^T       # SYRK si i=j, GEMM sinon
```

Les opérations `POTRF`, `TRSM`, `SYRK` et `GEMM` sont des noyaux de calcul sur blocs. Le pseudo-code est volontairement schématique : l'ordre des arguments des routines dépend de la convention BLAS, mais les dépendances ci-dessous restent les mêmes.

### Dépendances entre tâches

- Le `POTRF(A[k,k])` doit finir avant les `TRSM(A[i,k])` qui utilisent ce facteur.
- Chaque mise à jour `SYRK/GEMM` doit attendre les `TRSM` des blocs qu'elle lit.
- Les mises à jour de blocs distincts sont indépendantes si elles n'écrivent pas la même région mémoire.
- À l'itération suivante, le `POTRF` d'un bloc diagonal attend que toutes les mises à jour antérieures de ce bloc soient terminées.

```mermaid
flowchart LR
    P[POTRF Akk] --> T1[TRSM Aik]
    P --> T2[TRSM Ajk]
    T1 --> G[GEMM / SYRK mise à jour]
    T2 --> G
    G --> P2[POTRF bloc diagonal suivant]
```

Pour construire automatiquement le DAG à partir d'un code séquentiel, on analyse les lectures et écritures de chaque tâche. Deux tâches accédant à une même région mémoire doivent être ordonnées si au moins l'une écrit cette région :

- **RAW** (*read after write*) : une lecture doit attendre l'écriture qui produit sa valeur ;
- **WAR** (*write after read*) : une écriture doit attendre la lecture qui utilise l'ancienne valeur ;
- **WAW** (*write after write*) : deux écritures doivent être ordonnées.

Une paire de lectures (**RAR**) ne crée pas de dépendance. En pratique, les régions peuvent être des blocs de matrice plutôt que des scalaires ; leur granularité détermine le niveau de parallélisme détecté.

> [!warning] L'arête dépend du programme séquentiel de référence
> Quand deux tâches conflictuelles sont ordonnées dans le code séquentiel, le DAG préserve cet ordre. Les tâches sans dépendance peuvent être réordonnées. Il faut donc définir précisément les accès (lecture, écriture, alias et granularité) avant d'extraire le graphe.

## II — Ordonnancement avec un nombre infini de processeurs

Un ordonnancement associe à chaque tâche :

- $\operatorname{Alloc}(T_i)$ : le processeur qui l'exécute ;
- $\sigma(T_i)$ : son instant de début.

Les contraintes sont :

$$
\forall (T_i,T_j)\in E,\quad \sigma(T_j)\ge \sigma(T_i)+w(T_i),
$$

et deux tâches placées sur le même processeur ne doivent pas se chevaucher.

Avec une infinité de processeurs, les tâches prêtes peuvent toutes démarrer immédiatement. En notant

$$
\operatorname{Pred}(T_i)=\{T_j\mid (T_j,T_i)\in E\},
$$
leur date de début au plus tôt est

$$
\sigma(T_i)=\max_{T_j\in\operatorname{Pred}(T_i)}\bigl(\sigma(T_j)+w(T_j)\bigr),
$$
avec un maximum égal à 0 si $T_i$ n'a aucun prédécesseur. La durée totale est la longueur du plus long chemin pondéré du DAG, aussi appelée **span** ou **chemin critique** :

$$
T_{\infty}=S(G)=\max_{\text{chemins }\pi}\sum_{T_i\in\pi}w(T_i).
$$

Un algorithme événementiel équivalent consiste à démarrer toutes les tâches sans prédécesseur, avancer à la prochaine fin de tâche, puis rendre prêtes les tâches dont tous les prédécesseurs sont terminés. Il suffit de stocker les prédécesseurs **directs** ; calculer la fermeture transitive du DAG n'est pas nécessaire et peut ajouter beaucoup d'arêtes.

## III — Nombre fini de processeurs : bornes et difficulté

Avec $P$ processeurs identiques, deux bornes inférieures immédiates sont :

$$
C_{\max}\ge \frac{W}{P},\qquad C_{\max}\ge S,
$$
avec $W=\sum_{T_i\in V}w(T_i)$ le travail et $S$ le span. La première vient de la capacité totale $P C_{\max}$ ; la seconde du chemin de dépendances qui doit être exécuté dans l'ordre.

Même sans aucune dépendance, minimiser le makespan sur un nombre fini de processeurs est difficile. Pour deux processeurs, la version décisionnelle est NP-complète par réduction depuis `PARTITION`.

### Problème décisionnel d'ordonnancement sur deux processeurs

Entrées : des tâches indépendantes de durées entières positives $w_1,\ldots,w_N$ et une borne $K$.

Question : peut-on affecter chaque tâche à l'un des deux processeurs, sans préemption, de façon que

$$
C_{\max}=\max_{p\in\{1,2\}}\sum_{i\text{ affectée à }p}w_i\le K\ ?
$$

Une preuve complète de la réduction, ainsi que la distinction entre NP-difficile et NP-complet, se trouve dans [[Chapitre 4 -- Réduction PARTITION et ordonnancement]].

> [!important] Décision et optimisation
> Dire que le problème est **NP-complet** vise sa version décisionnelle (la réponse est oui/non). Le problème d'optimisation qui cherche le plus petit $C_{\max}$ est alors NP-difficile.

## À retenir

- Le DAG exprime les dépendances, pas une allocation de processeurs.
- Avec une infinité de processeurs, le chemin critique donne le temps optimal.
- Avec $P$ processeurs, le temps est au moins $\max(W/P,S)$.
- Même sans dépendances, l'ordonnancement optimal sur deux processeurs est NP-complet en version décisionnelle.
- Les liens entre tâches découlent des conflits mémoire RAW, WAR et WAW ; une lecture-lecture n'impose pas d'ordre.

Voir aussi [[Repères -- modèles et complexité parallèle]] pour les notions de travail et de span.
