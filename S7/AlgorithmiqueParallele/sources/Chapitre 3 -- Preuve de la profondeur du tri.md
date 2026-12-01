---
tags:
  - cours/algorithmique-parallele
  - fiche-technique
---

# Chapitre 3 — Preuve de la profondeur du tri randomisé

Cette fiche complète [[Chapitre 3 -- Tri randomisé]] : elle formalise la partition parallèle et l'analyse de profondeur par pivots équilibrés.

## 1. Une partition parallèle en $O(\log M)$ temps

Soit un sous-tableau de taille $M$ et un pivot $p$. Pour chaque élément $x_i$, calculer en parallèle les indicateurs

$$
a_i=\mathbf 1[x_i<p],\qquad b_i=\mathbf 1[x_i>p].
$$

Un scan parallèle par sommes préfixes donne les rangs des valeurs de chaque côté du pivot. Pour les éléments distincts, ces rangs permettent de les placer sans collision dans les deux sous-tableaux (et le pivot est placé à son rang définitif).

Avec $M$ processeurs, les comparaisons sont en $O(1)$ temps et le scan en $O(\log M)$ temps. Le travail de la partition est $O(M)$ : les comparaisons et le scan sont linéaires en nombre d'opérations. La gestion des valeurs égales exige une convention supplémentaire (par exemple des comparaisons lexicographiques avec l'indice d'origine, ou un segment séparé pour les égalités).

À une même profondeur de récursion, les sous-problèmes sont disjoints et leurs tailles ont une somme au plus $N$. Ils peuvent donc être partitionnés simultanément avec $O(N)$ processeurs au total. La durée de cette profondeur est au plus $O(\log N)$, déterminée par le plus grand sous-problème, et non par la somme des logarithmes des tailles.

## 2. Pivot équilibré

Pour une liste de taille $M$, appelons **bon** un pivot dont le rang est dans la moitié centrale, entre environ $M/4$ et $3M/4$. Alors le plus grand sous-problème a une taille au plus $3M/4$ (à l'arrondi près).

Si le pivot est choisi uniformément parmi les éléments, la probabilité d'un bon pivot est au moins une constante proche de $1/2$ ; pour les tailles suffisamment grandes on peut prendre $1/2$. Les petites tailles sont des cas de base et ne changent pas les ordres asymptotiques.

Après $k$ bons pivots rencontrés sur une branche, la taille restante est au plus

$$
N\left(\frac34\right)^k.
$$

Elle devient constante dès que

$$
k\ge \log_{4/3}N=\frac{\log_2N}{\log_2(4/3)}\approx 2{,}41\log_2N.
$$

Il suffit donc, avec une marge pour les arrondis, d'obtenir au moins $2{,}5\log_2N$ pivots bons le long de toute branche.

## 3. Concentration et union sur les éléments

Fixons un élément $x$. Tant que son sous-problème est actif, son chemin de récursion reçoit un pivot bon avec probabilité conditionnelle au moins $1/2$. On peut comparer le nombre de bons pivots à une binomiale de paramètres

$$
n=32\log_2N,\qquad p=\frac12,\qquad \mu=np=16\log_2N.
$$

La borne inférieure de Chernoff donne, pour $0<\delta<1$,

$$
\Pr[X<(1-\delta)\mu]\le \exp\!\left(-\frac{\delta^2\mu}{2}\right)
$$

(et la version plus faible avec un dénominateur 3 convient aussi). Pour le seuil $2{,}5\log_2N$, $\delta=1-2{,}5/16=27/32$. La probabilité que le chemin d'un élément n'ait pas assez de bons pivots est donc $N^{-c}$ pour une constante $c>1$ (avec ces constantes, $c>8$ pour la borne avec dénominateur 2).

Il y a $N$ éléments. Si une branche de l'arbre de récursion est trop longue, au moins un élément suit une branche trop longue. Une union bound sur ces $N$ éléments montre que la probabilité qu'il existe une branche de profondeur supérieure à $32\log_2N$ est au plus

$$
N\cdot N^{-c}=N^{1-c},
$$
soit une probabilité polynomiale décroissante (par exemple $O(N^{-4})$ avec des constantes légèrement relâchées). Ainsi, la profondeur est $O(\log N)$ avec haute probabilité.

> [!important] Pourquoi l'union porte sur les éléments
> Il n'est pas nécessaire de faire une union sur toutes les branches binaires possibles de l'arbre, ce qui donnerait un ensemble beaucoup trop grand. Chaque branche non vide contient un élément ; on borne le chemin de chacun des $N$ éléments, puis on fait l'union sur ces éléments.

## 4. Temps parallèle total et travail

Chaque niveau de récursion coûte au plus $O(\log N)$ temps parallèle : les partitions indépendantes ont lieu simultanément. La profondeur est $O(\log N)$ avec haute probabilité. Avec $O(N)$ processeurs, on obtient donc

$$
T(N)=O(\log^2N)\quad\text{avec haute probabilité}.
$$

À chaque niveau, les sous-problèmes sont disjoints, donc la somme de leurs tailles est au plus $N$ ; leur travail de partition est $O(N)$. Sur $O(\log N)$ niveaux :

$$
W(N)=O(N\log N)\quad\text{avec haute probabilité}.
$$

Le tri séquentiel usuel est en $\Theta(N\log N)$ : cette construction conserve donc un travail asymptotiquement optimal tout en donnant une profondeur polylogarithmique. Le modèle de travail exact dépend de l'implémentation du scan et du modèle PRAM retenu.

## Liens

- [[Chapitre 3 -- Tri randomisé]] — notes principales.
- [[Chapitre 2 -- Compléments et preuves]] — saut de pointeur et scan préfixe utilisés dans la partition.
- [[Repères -- modèles et complexité parallèle]] — différence entre temps, travail et processeurs.
