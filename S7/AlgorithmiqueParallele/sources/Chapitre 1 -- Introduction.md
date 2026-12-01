---
tags:
  - cours/algorithmique-parallele
---

> [!abstract] Objectif
> Faire coopérer plusieurs ressources de calcul ($P$) pour résoudre plus rapidement un problème de taille $N$.

## 1 — Notations et limites

$T(N,P)$ désigne le temps de résolution d'un problème de taille $N$ sur $P$ ressources. À $N$ fixé, on cherche à minimiser $T(N,P)$.

L'idéal $T(N,P)=1$ n'est pas toujours atteignable : les dépendances entre opérations peuvent imposer une durée séquentielle incompressible. Dans le cas extrême d'un problème entièrement séquentiel, $T(N,P)=T(N,1)$ pour tout $P$.

> [!note] Vocabulaire et mesures
> Voir [[Repères -- modèles et complexité parallèle]] pour distinguer temps, travail, span, accélération, efficacité et coût énergétique.

### Loi d'Amdahl

Que se passe-t-il si 10 % du temps séquentiel est intrinsèquement séquentiel ? Si les 90 % restants sont parfaitement parallélisables :

$$
T(N,P) \ge 0{,}1\,T(N,1)+0{,}9\,\frac{T(N,1)}{P}
\quad\Longrightarrow\quad
\frac{T(N,1)}{T(N,P)}\le \frac{1}{0{,}1+0{,}9/P}.
$$

Quand $P\to\infty$, le gain est donc borné par 10. En général, une fraction séquentielle $f$ borne le gain à $1/f$. Attention : 10 % séquentiel correspond à $f=0{,}1$, pas à $0{,}01$.

### Scalabilité

- **Scalabilité forte :** $N$ fixé, on étudie la baisse de $T(N,P)$ quand on augmente $P$.
- **Scalabilité faible :** on augmente aussi la taille d'entrée, selon une loi précisée $N=N(P)$ (souvent pour conserver un travail par processeur constant), et on étudie le temps obtenu.

> [!warning] Bien définir l'expérience
> Une limite comme $\lim_{P\to\infty}T(N_P,P)$ n'a de sens que si la relation entre $N_P$ et $P$ est donnée.

Un exemple de motivation est un temps séquentiel de la forme $T(N,1)=\alpha N+\beta N^2$. Selon $N$ et les constantes, les termes linéaire et quadratique ne pèsent pas de la même façon ; l'analyse de scalabilité doit donc préciser si l'on garde $N$ fixe ou si on le fait croître.

### Énergie (modèle simplifié)

On approxime parfois l'énergie par $E(N,P)=P\,T(N,P)$, en supposant une puissance constante par processeur. Avec cette convention, l'efficacité énergétique vise un coût du même ordre que le travail séquentiel. Cette approximation n'est pas une loi physique générale : voir [[Repères -- modèles et complexité parallèle]].

## 2 — Contenu du cours

- **Algorithmes parallèles :** maximum, somme et tri de $N$ nombres.
- **Ordonnancement :** extraction automatique du parallélisme à partir des dépendances.
- **Cas d'étude :** apprentissage automatique.
