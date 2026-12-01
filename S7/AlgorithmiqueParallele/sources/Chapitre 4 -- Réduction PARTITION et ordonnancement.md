---
tags:
  - cours/algorithmique-parallele
  - fiche-technique
  - preuve
---

# Chapitre 4 — Réduction de PARTITION à l'ordonnancement

Cette fiche prouve la NP-complétude de l'ordonnancement décisionnel de tâches indépendantes sur deux processeurs, annoncée dans [[Chapitre 4 -- Ordonnancement]].

## 1. Les deux problèmes

### PARTITION

Entrée : des entiers positifs $a_1,\ldots,a_N$. Posons $A=\sum_{i=1}^N a_i$.

Question : existe-t-il un sous-ensemble $I\subseteq\{1,\ldots,N\}$ tel que

$$
\sum_{i\in I}a_i=\sum_{i\notin I}a_i=\frac A2\ ?
$$

Si $A$ est impair, la réponse est immédiatement non. Le problème `PARTITION` est NP-complet (plus précisément, faiblement NP-complet).

### Ordonnancement sur deux processeurs

Entrée : des tâches $T_1, ... T_n$ indépendantes de durées $w_1,\ldots,w_N$ et une borne $K$.

Question : peut-on répartir les tâches sur deux processeurs identiques de sorte que chaque charge soit au plus $K$ ? L'ordonnancement est non préemptif : une tâche commencée s'exécute sans interruption sur son processeur.

## 2. Réduction polynomiale

À une instance $(a_1,\ldots,a_N)$ de `PARTITION`, associer une instance d'ordonnancement où

$$
w_i=a_i,\qquad K=\left\lfloor\frac A2\right\rfloor.
$$

Si $A$ est impair, on peut directement retourner une instance fixe sans solution (par exemple une tâche de durée 2 et $K=1$). Supposons maintenant $A$ pair, donc $K=A/2$.

La transformation ne change pas les valeurs des entiers, et le calcul de $A$ se fait en temps polynomial en la taille de l'entrée : c'est bien une réduction polynomiale.

La transformation est une fonction $f$ de $I_{2P}$ dans $I_{Ordo}$ tel que si $i$ est une instance positive, alros $f(i)$ est aussi une instance positive.

## 3. Équivalence des réponses

### Si PARTITION répond oui

Il existe un sous-ensemble $J$ de somme $A/2$. Placer les tâches $i\in J$ sur le premier processeur et les autres sur le second. Chaque processeur reçoit une charge $A/2=K$, donc le makespan est au plus $K$.

### Si l'ordonnancement répond oui

Les tâches sont réparties en deux groupes de charges $L_1$ et $L_2$, chacune au plus $K=A/2$. Or leur somme vaut le travail total :

$$
L_1+L_2=A=2K.
$$

Deux nombres chacun inférieurs ou égaux à $K$ ne peuvent avoir pour somme $2K$ que s'ils valent tous deux $K$. L'ensemble des tâches du premier processeur fournit donc un sous-ensemble de somme $A/2$ : l'instance de `PARTITION` répond oui.

On a établi l'équivalence :

$$
(a_1,\ldots,a_N)\in\texttt{PARTITION}
\quad\Longleftrightarrow\quad
(w_1,\ldots,w_N,K)\in\texttt{ORDONNANCEMENT}_{2}.
$$

## 4. Conclusion de complexité

Le problème d'ordonnancement décisionnel est dans NP : un certificat est l'affectation de chaque tâche à l'un des deux processeurs ; on additionne les durées de chaque côté et on vérifie que les deux sommes sont au plus $K$, en temps polynomial.

Comme `PARTITION` se réduit polynomialement à ce problème, l'ordonnancement décisionnel est NP-difficile. Étant à la fois NP-difficile et dans NP, il est **NP-complet**.

> [!note] Version d'optimisation
> La version qui demande le makespan minimal n'est pas une question oui/non : on dit qu'elle est **NP-difficile**. Une instance de cette version peut être testée par des questions décisionnelles du type « existe-t-il un ordonnancement de makespan au plus $K$ ? ».

> [!warning] NP-complétude faible
> La réduction vient de `PARTITION`, qui est faiblement NP-complète. Il ne faut donc pas conclure à une NP-complétude forte. En particulier, le partitionnement sur deux processeurs admet des algorithmes pseudo-polynomiaux par programmation dynamique.

## Liens

- [[Chapitre 4 -- Ordonnancement]] — définitions, DAG et chemin critique.
- [[Repères -- modèles et complexité parallèle]] — travail et span.
- [[Algorithmique Parallele]] — index du cours.
