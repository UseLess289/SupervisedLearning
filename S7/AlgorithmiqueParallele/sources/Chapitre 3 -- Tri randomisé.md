---
tags:
  - cours/algorithmique-parallele
---

# Tri randomisé parallèle

## I — Idée générale

On trie un tableau $x[1],\ldots,x[N]$ d'éléments distincts. Un pivot $p$ sépare les éléments plus petits des éléments plus grands ; le pivot est alors à sa position définitive, et les deux sous-problèmes sont triés récursivement.

Le tri séquentiel par pivots aléatoires a un temps attendu $\Theta(N\log N)$. En parallèle, on cherche une profondeur polylogarithmique tout en gardant un travail raisonnable.

> [!note] Lien avec le maximum
> Tout algorithme de tri permet de trouver le maximum, ce qui donne une borne inférieure de $\Omega(\log N)$ dans le modèle parallèle vu au cours. La borne est seulement un plancher : elle ne prouve pas que ce tri atteint $O(\log N)$.

## II — Partition parallèle d'un sous-tableau

Pour un sous-tableau de taille $M$, on compare en parallèle chaque $x_i$ au pivot $p$ et on construit

$$
a[i]=\mathbf 1[x_i<p],\qquad b[i]=\mathbf 1[x_i>p].
$$

Des scans préfixes par somme calculent les rangs relatifs des éléments inférieurs et supérieurs à $p$. Chaque élément peut alors être copié à sa position dans le tableau partitionné. Le pivot est placé entre les deux groupes.

Avec $M$ processeurs, une partition coûte $O(\log M)$ temps parallèle et $O(M)$ travail. En une profondeur de récursion, les sous-tableaux sont disjoints ; le coût temps est celui du plus grand sous-tableau, donc au plus $O(\log N)$, tandis que le travail total de cette profondeur est $O(N)$.

> [!warning] Hypothèse de distinctivité
> Les notes supposent $i\ne j\Rightarrow x[i]\ne x[j]$. Si des valeurs peuvent être égales au pivot, il faut définir où placer les égalités (ou raffiner l'ordre par l'indice d'origine) pour éviter les collisions et garantir la terminaison.

La mise en œuvre du scan et ses coûts sont détaillés dans [[Chapitre 3 -- Preuve de la profondeur du tri]].

## III — Profondeur de récursion avec pivots aléatoires

Un pivot est dit **bon** si son rang est dans la moitié centrale de la liste. Alors les deux côtés ont chacun une taille au plus environ $3M/4$. Pour une branche contenant un élément donné, chaque pivot a une probabilité constante (au moins $1/2$ pour les tailles suffisamment grandes) d'être bon.

Il faut $O(\log N)$ pivots bons pour réduire une branche à une taille constante. La concentration de Chernoff permet de montrer qu'une branche donnée en obtient suffisamment au bout de $O(\log N)$ étapes, avec une très forte probabilité. Une union bound sur les $N$ éléments donne cette garantie simultanément pour toutes les branches.

La preuve détaillée, avec les constantes et l'événement probabilisé, est dans [[Chapitre 3 -- Preuve de la profondeur du tri]].

## IV — Complexités

Avec $O(N)$ processeurs et une partition parallèle en $O(\log M)$ temps :

- profondeur de récursion : $O(\log N)$ avec haute probabilité ;
- temps total : $O(\log^2N)$ avec haute probabilité ;
- travail total : $O(N\log N)$ avec haute probabilité.

Le travail est asymptotiquement du même ordre que le tri séquentiel usuel, alors que le temps parallèle est polylogarithmique. Le coût en énergie dépend de la convention retenue pour les processeurs actifs ; voir [[Repères -- modèles et complexité parallèle]].
