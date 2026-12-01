---
tags:
  - cours/algorithmique-parallele
  - fiche-technique
---

# Repères — modèles et complexité parallèle

Cette fiche fixe les notions utilisées dans [[Chapitre 1 -- Introduction]] et [[Chapitre 2 -- PRAM]]. Elle sert aussi à éviter de confondre le nombre de processeurs, le travail effectué et l'énergie.

## Trois quantités à distinguer

Pour une entrée de taille $N$ et $P$ processeurs :

- $T_P(N)$ : le **temps parallèle** (nombre de pas synchrones, dans le modèle considéré) ;
- $W(N)$ : le **travail**, c'est-à-dire le nombre total d'opérations élémentaires ;
- $S(N)$ : le **span** ou profondeur, longueur du plus long chemin de dépendances dans le DAG.

Dans le modèle à processeurs identiques, sans surcoût de communication, on a les bornes usuelles :

$$
T_P(N) \ge \max\left(\frac{W(N)}{P}, S(N)\right).
$$

La borne $W/P$ exprime la capacité de calcul totale disponible ; la borne $S$ exprime le parallélisme limité par les dépendances. Une borne de travail ne suffit donc pas à garantir un petit temps parallèle.

> [!important] Convention des notes
> On rencontre parfois $E=P\,T_P$ comme **coût énergétique simplifié** (puissance constante par processeur). Ce n'est pas une définition physique universelle de l'énergie. Si l'algorithme n'utilise pas tous les processeurs pendant tout le calcul, le travail $W$ et cette approximation $P T_P$ ne sont pas la même quantité.

## Accélération et efficacité

Si $T_1(N)$ désigne le temps séquentiel de référence :

$$
\operatorname{Speedup}_P(N)=\frac{T_1(N)}{T_P(N)},
\qquad
\operatorname{Efficiency}_P(N)=\frac{\operatorname{Speedup}_P(N)}{P}.
$$

L'accélération idéale est $P$, mais elle n'est atteignable que si les dépendances et les coûts de coordination le permettent. Un algorithme est **à travail optimal** si $W(N)=\Theta(T_1(N))$ ; ce critère est distinct de l'accélération.

## Loi d'Amdahl

Supposons qu'une fraction $f$ du temps séquentiel soit intrinsèquement séquentielle et que le reste soit parfaitement parallélisable. En normalisant $T_1=1$ :

$$
T_P \ge f+\frac{1-f}{P},
\qquad
\operatorname{Speedup}_P \le \frac{1}{f+(1-f)/P}.
$$

Quand $P\to\infty$, l'accélération est bornée par $1/f$. Ainsi, **10 % séquentiel donne une accélération maximale de 10**, et non 100. Pour $f=0{,}01$ (1 % séquentiel), la limite est 100.

> [!example] Avec 10 % séquentiel et 90 % parallèle
> Pour $P=9$, la borne donne $T_P\ge 0{,}1+0{,}9/9=0{,}2$, soit une accélération au plus égale à 5. Ajouter des processeurs rapproche la limite 10, sans jamais la dépasser.

## Scalabilité forte et faible

- **Scalabilité forte** : taille $N$ fixée, on étudie la diminution de $T_P(N)$ quand $P$ augmente.
- **Scalabilité faible** : on augmente simultanément $N$ et $P$, en général en gardant une quantité de travail par processeur constante ; on étudie alors si le temps reste borné.

La définition exacte de la taille $N_P$ dépend du problème. Écrire simplement « minimiser $\lim T(N_P,P)$ » sans préciser comment $N_P$ dépend de $P$ ne définit pas une expérience de scalabilité faible.

## À retenir

> [!summary] Une question, une mesure
> - « Combien de temps ? » → $T_P$.
> - « Combien d'opérations au total ? » → $W$.
> - « Quelle longueur de dépendances incompressible ? » → $S$.
> - « Quelle accélération par rapport au séquentiel ? » → $T_1/T_P$.
> - « Quelle consommation avec la convention du cours ? » → approximativement $P T_P$.

Voir aussi [[Chapitre 2 -- Compléments et preuves]] pour les applications PRAM de ces distinctions.
