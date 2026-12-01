---
tags:
  - cours/algorithmique-parallele
  - fiche-technique
---

# Chapitre 2 — Compléments et preuves

Fiche d'appui à [[Chapitre 2 -- PRAM]]. Elle détaille les modèles d'accès, le maximum, les bornes inférieures et le saut de pointeur.

## 1. Modèles PRAM : fixer la règle de conflit

Une PRAM est un modèle à pas synchrones où les processeurs accèdent à une mémoire partagée. On distingue les conflits de lecture et d'écriture :

| Modèle | Lectures simultanées à la même adresse | Écritures simultanées à la même adresse |
|---|---|---|
| EREW | interdites | interdites |
| CREW | permises | interdites |
| ERCW | interdites | permises selon la règle du modèle |
| CRCW | permises | permises selon la règle du modèle |

Dans une **CRCW consistante**, les écritures concurrentes à une même adresse doivent écrire la même valeur. Chaque algorithme doit donc garantir cette cohérence ; ce n'est pas une propriété automatique du matériel.

> [!warning] Bien nommer le modèle
> Dire seulement « PRAM » ne suffit pas pour justifier un algorithme : préciser au minimum les conflits de lecture/écriture autorisés et la sémantique des écritures concurrentes.

## 2. Maximum en CREW : tournoi et borne inférieure

### Tournoi parallèle

On compare les éléments par paires, puis les gagnants par paires, jusqu'au gagnant final. Le nombre de niveaux est $\lceil\log_2 N\rceil$, donc

$$
T(N)=\Theta(\log N),\qquad W(N)=\Theta(N).
$$

Le tournoi réalise seulement $N-1$ comparaisons au total. Si l'on alloue $P=N$ processeurs pendant toute la durée, la convention d'énergie simplifiée donne $P T=\Theta(N\log N)$ ; le **travail** reste pourtant $\Theta(N)$. Il faut distinguer ces deux métriques (voir [[Repères -- modèles et complexité parallèle]]).

### Pourquoi $\Omega(\log N)$ est nécessaire

Dans le modèle de comparaison, après $t$ niveaux de comparaisons, une valeur calculée à partir d'un candidat ne peut dépendre que d'au plus $2^t$ valeurs d'entrée : chaque étape peut réunir au plus deux ensembles d'information. Pour qu'une case certifie que son candidat est le maximum, l'information pertinente doit pouvoir couvrir les $N$ entrées. Il faut donc

$$
2^t\ge N\quad\Longrightarrow\quad t\ge\lceil\log_2 N\rceil.
$$

Cette borne est liée au modèle et à la tâche : elle ne prétend pas qu'une seule case contient littéralement toutes les données brutes, mais qu'il faut assez de niveaux de comparaisons pour éliminer les $N-1$ autres candidats.

### Réduire le nombre de processeurs sans perdre l'ordre de temps

Découper les $N$ entrées en blocs d'environ $\log N$ éléments. Avec $P=\Theta(N/\log N)$ processeurs :

1. chaque processeur calcule séquentiellement le maximum de son bloc en $O(\log N)$ temps ;
2. les $\Theta(N/\log N)$ maxima locaux sont réduits par un tournoi en $O(\log(N/\log N))=O(\log N)$ temps.

Ainsi, $T=O(\log N)$ et le travail total demeure $W=\Theta(N)$. Sous la convention $E=P T$, on obtient $E=\Theta(N)$ : c'est une solution à travail et coût énergétique simplifié optimaux à facteur constant.

## 3. Maximum en CRCW consistante

Initialiser les indicateurs $gagnant[i]$ à 1. Pour chaque paire $(i,j)$, lancer en parallèle une comparaison ; si $x_i<x_j$, le processeur associé écrit 0 dans $gagnant[i]$. Les écritures multiples éventuelles à cette case valent toutes 0, donc elles sont consistantes.

Après une étape, seuls les maxima (ou les valeurs maximales ex æquo) ont leur indicateur à 1. La comparaison de toutes les paires utilise $\Theta(N^2)$ processeurs et donne une profondeur $O(1)$ dans ce modèle. Cette accélération a un coût en ressources quadratique. Si les valeurs sont distinctes, le gagnant est unique ; avec des ex æquo, on obtient plusieurs indicateurs gagnants et il faut préciser comment produire une sortie unique si le problème l'exige.

### Réduction par groupes : $O(\log\log N)$ étapes

On peut diminuer rapidement le nombre de candidats en réutilisant au plus $N/2$ processeurs. Supposons qu'il reste $m=N/r$ candidats. On les répartit en $k$ groupes de taille approximative $m/k$ ; une comparaison de toutes les paires à l'intérieur des groupes demande environ

$$
k\,\frac12\left(\frac{N}{rk}\right)^2=\frac{N^2}{2r^2k}
$$

processeurs. Prendre $k\simeq N/r^2$ maintient ce nombre à $O(N)$ et laisse $N/r^2$ gagnants au plus. Ainsi, le facteur $r$ est approximativement **mis au carré** à chaque étape. En partant de $r=2$, après $t$ étapes $r\simeq 2^{2^t}$ ; il faut $t=O(\log\log N)$ pour qu'il ne reste qu'un candidat.

Sous cette construction et les hypothèses du modèle CRCW, $P=O(N)$, $T=O(\log\log N)$ et le coût simplifié $P T=O(N\log\log N)$. Le compte dépend des arrondis et de la gestion des groupes incomplets, sans changer les ordres asymptotiques.

> [!warning] Correction importante
> Pour cette variante par groupes, la borne utile est $P=\Theta(N)$, pas $\Theta(N^2)$. Le coût $\Theta(N^2)$ appartient à la comparaison directe de toutes les paires.

## 4. Saut de pointeur et scan d'une liste

Soit une liste chaînée décrite par `Next[i]`, et une opération associative $\otimes$ (un **monoïde** si l'on souhaite gérer uniformément les éléments neutres et les segments vides). À chaque ronde, chaque processeur combine son segment courant avec celui du segment suivant, puis saute deux fois plus loin :

$$
A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)],\qquad
Next^{k+1}(i)=Next^k(Next^k(i)).
$$

Les cas `nil` conservent la valeur accumulée et restent `nil` pour le pointeur. Par récurrence sur $k$, `Next` saute jusqu'à $2^k$ maillons, et $A^k[i]$ combine les éléments de ce segment. Après $O(\log N)$ rondes, chaque processeur connaît le produit de son suffixe jusqu'à la fin de la liste. L'ordre des opérandes doit être conservé si $\otimes$ n'est pas commutative.

> [!note] Suffixe ou préfixe ?
> Un lien orienté vers le maillon suivant donne naturellement les agrégats suffixes. Pour obtenir les préfixes d'une liste orientée depuis sa tête, il faut organiser l'algorithme en conséquence (par exemple inverser les liens, ou utiliser un algorithme de scan adapté). Associativité ne signifie pas commutativité.

Avec $N$ processeurs, le saut de pointeur prend $O(\log N)$ temps et $O(N\log N)$ travail. Pour ramener le travail à $O(N)$ :

1. partager la liste en blocs de taille $b=\Theta(\log N)$ ;
2. calculer en séquentiel les agrégats et préfixes locaux de chaque bloc ;
3. faire un saut de pointeur / scan sur les $N/b$ agrégats de blocs ;
4. combiner l'agrégat précédant chaque bloc avec ses préfixes locaux.

On obtient $O(\log N)$ temps, $P=\Theta(N/\log N)$ processeurs et $W=\Theta(N)$ travail. C'est l'analogue « blocs + scan des agrégats + correction locale » du calcul du maximum.

## Liens de révision

- [[Chapitre 2 -- PRAM]] — notes de cours principales.
- [[Repères -- modèles et complexité parallèle]] — interprétation de $T$, $W$, $P T$ et du travail optimal.
