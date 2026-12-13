# COMPILATION — transcription des notes de cours manuscrites

> [!info] Transcription de `COMPILATION.pdf` (11 pages scannées, notes manuscrites).
> Première transcription **fidèle** : rien n'a été ajouté ni corrigé sur le fond. Les abréviations sont conservées (« ° » = « -tion », « ĉ » = « comme », « ds » = « dans », « mq » = « montrer que », « ∅ » = « pas », etc.).
> Conventions : `[?]` = lecture incertaine ; `[illisible]` = passage non déchiffré ; `[…]` entre crochets = description d'un élément (schéma, marge, surlignage), pas du texte du cours.
> Les notes sont sur deux colonnes : la colonne de droite (remarques en marge) est signalée par « [Colonne droite] ».
> La pagination « Page n » suit le PDF ; le numéro manuscrit en bas de page est indiqué entre parenthèses.

## Page 1 (numérotée 1)

# COMPILATION

[Gribouillis / dessin en haut à droite, sans contenu textuel]

* **Langage source :**
  - Haut niveau d'abstraction
  - Structuré
  - Analyse / vérification statique (élt de preuve de programme)
  - Aide au dévelopt. (msg d'erreur…)
  - Partageable.
* **Langage cible :**
  - Bas niveau.
  - éventuellement spécialisé
  - compact et rapide (difficilement + simple)

→ **compilateur** = traducteur source/cible.
  ↳ OU interpréteur

* **Différences compilateur / interpréteur :**
  - compilateur = 1 traduction puis n exécutions
  - interpréteur = 1 traduction / exécution
    ↳ à la volée.

  } avantage de la compilation : consommation d'énergie (20 fois + économe)

* Ds un compilateur, on distingue les **infos** :
  - **statiques** = ne requiert pas l'exécution du programme
    ↳ types, nbr [?], zone mémoire } aide à la prog.
  - **dynamiques** = le reste.
    ↳ « valeurs »

* ! Correction formelle, terminaison, et équivalence des programmes sont **indécidables**.

* Problématiques et bénéfices de l'étude de la compilation
  - i/ La traduction est-elle correcte ? (= m̂ comportement ?) → sémantique des programmes
  - ii/ bel expl d'architecture en couches.
  - iii/ compréhension de l'exécution d'un prgm, ce qu'il fait.
  - iv/ Mise en œuvre de techniques d'algo avancées sur les arbres…

---

## Page 2 (non numérotée)

@ : adresse

[Colonne droite, en haut :] ?) arbre de dérivation, grammaires, grammaires hors-contexte, compilateur qui compile des fonctions récursives.

[Colonne droite : quelques lignes effacées / transparence de la page suivante — illisibles]

* **Compilation par l'exemple**
  - Lang source : morceau de C
  - Lang cible : code 3@ (= morceau de C + petit).

Ex :

```c
// source :
int t;
float p0, p, v;
  ⋮
p = p0 + v*t;
```

Ici la DDI est : suite de car. ASCII
[flèche vers la colonne droite :]
* Ds une architecture, plsr couches communiquent
  ↳ quel est le format des données ? = **DDI** (detailed design interface)

### I / Analyse lexicale

**déf** : convertir une suite de cars en suite de mots, = unités lexicales, lexèmes, **tokens**.

ex : `p = p0 + v*t;` (a) → `p = p0 + v*t ;` (b)
découpé en : `ID EQ ID PLUS ID MULT ID PV`

[Colonne droite :]
* Cmt passer d'une suite de caractères à une suite de mots ?
  ↳ Analyse lexicale / syntaxique
* Idée : ∀ les tokens, on les associe à un langage.
* L'intérêt des regex est qu'on dispose d'algos produisant des automates finis minimaux.
* Le ; (PV) est un marqueur de fin d'instruction.
* dépendances fonctionnelles = ds quel ordre exécuter les calculs ?

[Annotation surlignée en jaune, en marge : « cmt procéder » (lecture incertaine)]

outils :
* **reg exp** pour spécifier les ss-langages.
  → on cherche tjrs le + long token possible.
* génération automatique d'un analyseur lexical (LEX ou FLEX).

### II / Analyse syntaxique

Produit un **arbre de syntaxe abstraite** (c) :

```
        EQ
       /   \
     ID     PLUS
     :     /    \
     p    ID     MULT
          :     /    \
          p0   ID     ID
               :      :
               v      t
```

Les feuilles pointillées (p, p0, v, t) : « valeur lexicale des tokens ».

outils :
* **grammaires (hors-contexte)** pour spécifier la syntaxe.
  ↳ en donnant des règles de grammaire de sorte qu'elle soit :
    - non-ambiguë.
    - spécifie les priorités.
* générateur automatique d'un analyseur syntaxique (YACC/BISON)

---

## Page 3 (numérotée 2)

### III / Analyses Sémantiques.

Idée : « décorer » l'arbre de syntaxe abstraite par les infos nécessaires.

```
        EQ
       /   \
    ID      PLUS
   float    float
           /    \
        ID       MULT
       float     float
                /    \
              ID      ID
             float    int  ← « int t; »
```

- Analyse de types } dépend de
- Analyse de noms
  ↳ table des symboles

→ [vers la colonne droite] « Cardigan et Pichiny » [? noms propres, lecture très incertaine] ⚠ aux pb de portée, visibilité des vars

**arbre abstrait décoré** (arbre ou dag : directed acyclic graph)

[Colonne droite, surligné jaune :] I, II, III } étapes amont [?] — cf p3

---

Viennent d'être décrites 3 phases / couches du compilateur
↳ BUT : expliciter les infos avant la suite
  = **phase amont**[s]

### IV - Production de code.

```
rf1 = v;            (registre flottant)   (lecture)
ri2 = t;            (— entier)            ( " )
rf3 = (float) ri2;  (conversion de t en float) (calcul)
rf4 = rf1 * rf3;                          (calcul)
rf5 = p0;                                 (lecture)
rf6 = rf5 + rf4;                          (calcul)
p = rf6;                                  (écriture)
```

[Encadré :] ! au respect du sens des opérations et var dans le programme source.

[Encadré, colonne droite :] code 3@ : chq instruction utilise au plus 3@.

4 opérations de l'ordi. de Von Neumann
* lecture
* écriture
* calcul
* boucles, sauts, fn…

```
Lang1   Lang2   Lang3
   \      |      /
   code intermédiaire
   /      |      \
Archi1  Archi2  Archi3
```

[Colonne droite :] gcc = GNU compiler collection. llvm (clang)

Possibles autres phases avales :
* optimisation
* spécialisation architecture.

---

## Page 4 (numérotée 3)

# COMPILATION

Pour un compilateur, on a définit des phases de traitement :
* analyse lexicale
* — syntaxique         } phases amont = erreurs possibles.
* — sémantique
* production de code intermédiaire
* optimisation          } phases avales
* production code cible

} ≠ couches, avec un format d'échange ≠ entre chq couches.

* erreurs lexicales
  expl. caractère spécial ASCII
  [ligne barrée, illisible]
  ex : `"toto;` et ## [?] mauvais parenthésage
* erreurs syntaxiques :
  ex : `x = x x;`
* — sémantique :
  ex : var pas déclarée.

⚠ à ne pas confondre une phase de compilation et une passe !
passe = lecture complète du code source.

* En pratique, nous ferons une unique passe où les 3 phases seront pipelinées et nous ferons de la production de code à la volée.

→ Q° : quelle peut ê la complexité, en pratique, d'un compilateur ?
en théorie, n², mais en pratique, on peut utiliser des **tables de hachage**.

#### OUTILS POUR L'ANALYSE LEXICALE

* reg exp
* th. Kleene
* déterminisation / minimisation
* LEX/FLEX (dernier TD et projet).

---

## Page 5 (numérotée 4)

# COMPILATION

#### OUTILS POUR L'ANALYSE SYNTAXIQUE.

[Colonne droite :] grammaires hors contexte = contexte libre ? → oui

On utilise les grammaires hors contexte.

Ex. fil rouge :
Alphabet d'entrée $T = \{(, ), +, *, id, cst\}$ — symboles terminaux (lexèmes).

→ on souhaite définir formellement les expressions arithmétiques (bien formées).

Soit $E \subseteq T^*$ le langage à définir, on a $id \subseteq E$, $cst \subseteq E$
et $E\text{'+'}E \subseteq E$, $E\text{'*'}E \subseteq E$, $(E) \subseteq E$

→ [encadré] définition formelle par un système d'inéquations ensemblistes des expressions arithmétiques

Appelons $F(E)$ l'union de ces parties ~~gauche~~ droites,
l'ensemble recherché est :

$$E = \bigcup_{n \in \mathbb{N}} F^n(\emptyset) \quad \text{et} \quad F : \mathcal{P}(T^*) \to \mathcal{P}(T^*),\ X \mapsto id \cup cst \cup X{+}X \cup X{*}X \cup (X)$$

↳ + petit point fixe.

[Colonne droite :] F est monotone croissante au sens de l'inclusion, admet donc un + petit point fixe
→ E est le + petit pt fixe de l'équation $X \subseteq F(X)$ [symbole d'inclusion tel qu'écrit ; sens incertain].

→ cmt spécifier la syntaxe (= structure) d'un langage ?

[Encadré jaune :] Apparaît ici ce que **Chomski** définit ĉ une grammaire hors contexte :

```
(1) E → id
(2) E → cst
(3) E → E+E
(4) E → E*E   = règle de production (ou de grammaire)
(5) E → (E)
```
- `E` (à gauche) : symbole non terminal.
- `)` : symbole terminal.

→ Cmt vérifier qu'un mot ex. `id+id*id` est bien déf par la grammaire.
  → Plus généralement, cmt définir ce langage pour n'importe ql phrase…

---

## Page 6 (numérotée 5)

Sur l'exemple : on construit une suite de dérivations :

$$\underline{E} \overset{(3)}{\Rightarrow} \underline{E}+E \overset{(1)}{\Rightarrow} id+\underline{E} \overset{(4)}{\Rightarrow} id+\underline{E}*E \overset{(1)}{\Rightarrow} id+id*\underline{E} \overset{(1)}{\Rightarrow} id+id*id$$

[Colonne droite :] cmt mq un mot ∉ au langage ?
→ (moi [?]) dans [un] boucle indéfiniment.

→ Pourquoi « hors contexte » ?
Dans les grammaires génératrices de Chomsky, on peut avoir des règles plus complexes, de la forme :

`a X b → c` — a, b : terminaux ; X : non-terminal
→ si X apparaît ds le **contexte** aXb, on le remplace par c.

[Colonne droite :] grammaire générative = contextuelle.

rem : les grammaires génératives ont la puissance d'expression des machines de Turing.
[Colonne droite :] Comt le démontrer ?

**Déf** : Une grammaire hors-contexte G est un quadruplet $G = \langle N, T, P, S \rangle$ où :
* N un ens fini de symboles non-terminaux.
* T — terminaux.
* $P \subseteq N \times (N+T)^*$ un ens fini de règles de production. On notera $X \to \alpha$ le fait que $(X, \alpha) \in P$.
* $S \in N$, le non terminal initial de départ (start-symbol).

Exemple : (← notation pr factoriser plusieurs règles)
$S \to aSb \mid \varepsilon$
ainsi, $N = \{S\}$, $T = \{a, b\}$, $P = \{(S, aSb), (S, \varepsilon)\}$.

**Déf** :
* Étant donné une grammaire G on appelle dérivation simple tte paire de la forme :
  $\alpha X \beta \Rightarrow \alpha \gamma \beta$ avec $\alpha, \beta, \gamma \in (N+T)^*$, $X \to \gamma \in P$.
* on note $\alpha \Rightarrow^* \beta$, $\alpha, \beta \in (N+T)^*$ le fait qu'il ∃ une suite de dérivations (ie α dérive en β)
* le langage défini ou engendré par G est :
  $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.

[Colonne droite :] Les grammaires hors-ctxt sont strictement + expressives.

Rem : les grammaires hc ont qd m̂ un pvr d'expression limité, càd moins expressives que les machines de Turing
ex : $L = \{uu \in T^* \mid u \in T^*\}$ est définissable par une machine de Turing (au du C) [?] mais pas par une gram. hc.

---

## Page 7 (numérotée 6)

rem : quel est le lang engendré par :
$S \to aSa \mid bSb \mid \varepsilon$ ? avec $T = \{a, b\}$.
→ les mots palindromes. il est « à la limite » de ce que reconnaissent les gram hc.

[Colonne droite : petit schéma « BRAIN » au-dessus d'une flèche A → B, et le mot « Litote ». Sens non explicité.]

Q° : où est la structure syntaxique induite par une grammaire ?

ex : $E \to id \mid cste \mid E+E \mid E*E \mid (E)$
La structure d'un mot est explicitée via les arbres de dérivation : pour `id+id*id`

```
        E
      / | \
     E  +  E
     |   / | \
    id  E  *  E
        |     |
       id    id
```
- nœuds étiquetés sur N+T
- branchements par P
- feuilles sur T
- racine par S.

[En vert, sur l'arbre : valeurs 1, 2, 3 sous les `id`, et un arbre « + (1, *(2, 3)) » superposé] → rem : structure syntaxique.

[Colonne droite, accolade sur les feuilles :] Partie d'analyse réalisée par l'analyseur lexical.
[Colonne droite, ligne barrée :] ~~s'il on vt s'appuyer sur l'arbre de de~~

Alternative :

```
            E
          / | \
         E  *  E
       / | \    |
      E  +  E  cst
      |     |
     cst   cst
```
[En vert : arbre « *( +(1, 2), 3) »]

[Encadré :] donc 1+2*3 = 7 ? = 9 ?

⇒ on dit q cette grammaire est ambiguë

[Colonne droite :] Les compilateurs et les interpréteurs sont dirigés par la syntaxe

**déf** : Une grammaire est ambiguë lorsque au moins une entrée admet au moins deux arbres de dérivation distincts.

[Colonne droite, encadré :] mq gram est ∅ [= non] ambiguë : donner un algo qui donne ∀ entrée, un unique arbre de dérivation.

Propriétés de l'ambiguïté des grammaires.
- i/ le problème de l'ambiguïté d'une gram. est indécidable → [colonne droite] quel impact en pratique ?
- ii/ Il existe des langages algébriques (définissables par une grammaire hors-ctxt) qui sont intrinsèquement ambigus

Rem : le langage des exp. arithmétiques n'est ∅ [= pas] intrinsèquement ambiguë
En effet, on pt le définir par la gram. n-ambiguë :

$$E \to E+T \mid T,\quad T \to T*F \mid F,\quad F \to id \mid cst \mid (E),\quad S = E.$$

(E : expression, T : termes, F : facteurs)

---

## Page 8 (numérotée 7)

### Propriétés des langages algébriques.

[Encadré jaune :] On se fixe un alphabet terminal T, un langage $L \subseteq T^*$ est algébrique s'il existe une gram (hors-ctxt) $G = \langle N, T, P, S \rangle$ tq
$$L = \{ w \in T^* \mid S \overset{*}{\underset{G}{\Rightarrow}} w \}.$$

Soit $G_1 = \langle N_1, T, P_1, S_1 \rangle$ et $G_2 = \langle N_2, T, P_2, S_2 \rangle$, 2 gram (hors-ctxt) ;
soit $L_1 = \mathcal{L}(G_1)$, $L_2 = \mathcal{L}(G_2)$ ;

Q° :
- i/ $L_1 \cup L_2$ algébrique ?
  → oui, prendre $S \to S_1 \mid S_2$ pour S un nv start symbol et s'assurer que $N_1$ et $N_2$ soient disjoints.
- ii/ $L_1 \cdot L_2$ ?
  oui : $S \to S_1 S_2$, S nv start-symbol.
- iii/ Si $L_1$ fini, algébrique ?
  oui, $S \to w_1 \mid w_2 \mid \dots \mid w_n$.
- iv/ $L_1^*$ algébrique ?
  oui, $S \to \varepsilon \mid S_1 S$

**Corollaire : tout langage régulier est algébrique.**

- v/ $L_1 \cap L_2$ ?
  **Non** : argument de preuve :
  $L_1 = \{a^m b^m c^n \in (a+b+c)^* \mid m, n \in \mathbb{N}\}$.
  $L_2 = \{a^m b^n c^n \in (a+b+c)^* \mid m, n \in \mathbb{N}\}$.
  alors $L_1 \cap L_2 = \{a^n b^n c^n \in (a+b+c)^* \mid n \in \mathbb{N}\}$ n'est pas algébrique.
- vi/ Si en plus $L_2$ est régulier, $L_1 \cap L_2$ est algébrique.

Soit $A = \langle Q, \delta, T, F, q_0 \rangle$ (T : l'alphabet) un automate fini reconnaissant $L_2$ [indice lu « L₂ » ou « L₃ », incertain],
Nouveaux non terminaux, triplet de $Q \times N \times Q$.
objectif : $(q_1, X, q_2)$ (non-terminal) va engendrer le lang des mots $w \in T^*$, tq
$$\text{(I)}\quad \begin{cases} 1)\ X \Rightarrow^* w \\ 2)\ \delta^*(q_1, w) = q_2 \end{cases}$$

Start symbol $S \to (q_0, S_1, q)\ \forall q \in F$.
Règle :
- $X \to aY$ : on construit $(q_1, X, q_2) \to a\,(q_1', Y, q_2)\ \forall q_1' \in \delta(q_1, a)$.
- $X \to YZ$ : on construit $(q_1, X, q_2) \to (q_1, Y, q)(q, Z, q_2)\ \forall q \in Q$.

[Colonne droite :]
- convertir un automate en reg ex ⇒ résolution de sys lin par pivot de Gauss
- Mq l'intersection de 2 lang rég l'est, on prend les deux automates, on se trv dans l'intersection lorsque les deux se trv ds un état final.

---

## Page 9 (numérotée 8)

ainsi, on aura $w \in L_1 \cap L_2$ ssi (Rappel de p.7)
$(q_0, S, q) \Rightarrow^* w$ avec $q \in F$.

construction :
- $(q, X, q') \to (q, Y, q'')(q'', Z, q')$ si $X \to YZ$
- $(q, X, q') \to a\,(q'', Y, q')$ si $X \to aY$ avec $q'' \in \delta(q, a)$.

↳ on supposera que tte les règles seront de cette forme, en rajoutant :
- $(q, X, q) \to \varepsilon$ si $X \to \varepsilon$.

On montre alors par induction sur la taille des arbres de dérivation que (I) est vérifiée (p7).

[Colonne droite :] Ici, c'est la preuve qui importe + q le résultat. → La comprendre. On fait tourner l'automate et sur lequel [?] te les dérivations de G.

---

Rem sur les indécidabilités :
Les problèmes suivant sont **indécidables** :
Entrées : $L_1$ (et $L_2$) algébrique(s) engendrent $G_1$ (et $G_2$)
1) $G_1$ est ambiguë ?
2) $L_1$ est ambigu ?
3) $L_1 \subseteq L_2$ ?
4) $L_1 = T^*$ ? (= Lang. de tous les mots)

Q° : Dispose-t-on d'un lemme d'itération pour les L algébriques ?
Lemme d'itération : analogue au lemme de pompage pour les L rég.

**Lemme d'[ancrage ? — mot illisible]** :
Soit L un langage algébrique ;
il existe $N \in \mathbb{N}$ (dépend de L) tq :
pour tout mot $w \in L$, $|w| > N$, alors w est de la forme :
$u_1 x v y u_2$ tq
- a) $|xvy| < N$
- b) $|x|, |y| > 0$ [tel qu'écrit]

et, $\forall k \in \mathbb{N},\ u_1 x^k v y^k u_2 \in L$.

---

## Page 10 (numérotée 9)

preuve :
Soit $w \in L$ ($L = \mathcal{L}(G)$, $G = \langle N, T, P, S \rangle$) ;
il existe un arbre de dérivation de S en w dont les feuilles forment w.

Si w est assez long, il existe au moins un chemin dans lequel un non-terminal X apparaît deux fois.
[Schéma : triangle de racine S, feuilles w ; un chemin contient deux fois X.]

on définit $u_1, x, v, y, u_2$ cm → [schéma : grand triangle S ; sous-triangle enraciné au premier X (« ctxt C », en vert) ; sous-triangle enraciné au second X ; feuilles découpées en $u_1$, x, v (= w sous le 2ᵉ X), y, $u_2$]

on voit qu'on pt itérer le ctxt C qui mq $u_1 x^k v y^k u_2 \in L$.

[Colonne droite :] → donc L algébrique. — on gros $|w| = O(2^{\#\text{mots}})$ [exposant lu « #mots » ou « #nt », incertain]

Application du lemme :
Q° : le Langage $L = \{uu \in T^*, u \in T^*\}$ est-il algébrique ?
→ **Non**

si L est algébrique, alors $L \cap (a^* b^* a^* b^*)$ l'est aussi.
on a $L_1 = \{a^n b^m a^n b^m \mid n, m \in \mathbb{N}\}$
Lemme d'[ancrage ?] nous donne $N \in \mathbb{N}$ et on prend
$w = a^N b^N a^N b^N \in L_1$.
$= u_1 x v y u_2$ avec $|xvy| < N$, donc xvy a 4 formes possibles :
- $a^*$
- $b^*$
- $a^* b^*$
- $b^* a^*$.

or en prenant en détail les cas, on mq $u_1 x^k v y^k u_2 \notin L_1$.

---

## Page 11 (numérotée 10)

# ANALYSE SYNTAXIQUE

En compilation, on va faire de la production de code dirigé par la syntaxe.

Q° : Étant donné une gram. G définissant la syntaxe de notre langage de prog, et un mot $w \in T^*$ un programme d'entrée, cmt construire un arbre de dérivation de S en w (ou un message d'erreur)

→ cette construction, c'est l'analyse syntaxique

rem : cet arbre est unique.
→ ce pb est décidable en $O(|w|^3)$

**Idée** : Lire l'entrée w en m̂ tps qu'on essaye de fabriquer un arbre de dérivation.

En particulier, on mesurera le degré d'avancement de la construction de cet arbre à l'aide d'**états d'avancement** ; aussi appelés **LR(0)-item**

Les LR(0)-items sont des triplets $(X, \alpha_1, \alpha_2) \in N \times ((N+T)^*)^2$ tq $X \to \alpha_1 \alpha_2$ est une règle.

Un tel item sera noté $X \to \alpha_1 \bullet \alpha_2$
- $\alpha_1$ : partie de l'entrée lue
- $\alpha_2$ : ce qu'on aimerait lire.

[Colonne droite, en vert :] rem : $X \to \varepsilon \bullet \varepsilon = X \to \bullet\varepsilon = X \to \varepsilon\bullet$

[Colonne droite :] machine de Turing = automate à ruban.

rem : on ajoute un marqueur de fin # aux terminaux et une règle $S' \to S\#$ pour S' un nouveau non-terminal.

Q° : Est-ce que $S'\# \Rightarrow^* w\#$ ? [tel qu'écrit ; un « # » semble barré après S']

On va concevoir un automate à pile avec, à chq instant,

| Pile → (ce qu'on a déjà lu = avant •) | Entrée (ce qu'il reste à lire) |
|---|---|
| Start : $S' \to \bullet S\#$ | $w\#$ |
| Accept (= Fin) : $S' \to S \bullet \#$ | $\#$ |
| Expansion (1ère transi°) $Y \to \gamma$ : $X \to \alpha_1 \bullet Y \alpha_2$ ⟶ $\ldots, X \to \alpha_1 \bullet Y\alpha_2,\ Y \to \bullet\gamma$ | $u\#$ → $u\#$ |
| Shift a ∈ T : $\ldots, X \to \alpha_1 \bullet a \alpha_2$ ⟶ $\ldots, X \to \alpha_1 a \bullet \alpha_2$ | $\bullet bu\# = \bullet au\#$ → $u\#$ ; b ≠ a → Err ; b = a → shift |

[Colonne droite, en haut, en vert :] **Réduction**
$\ldots, X \to \alpha_1 \bullet Y \alpha_2,\ Y \to \gamma\bullet$ | $u\#$
⟶ $\ldots, X \to \alpha_1 Y \bullet \alpha_2$ | $u\#$

[Colonne droite, en haut : petit motif type morpion griffonné ; au milieu de la colonne : grand dessin au crayon (grille / croix), sans contenu textuel identifiable]

[Colonne droite, en bas :] on fait : $\alpha_1 \bullet Y\ \alpha_2$ ↓ $\bullet\gamma$
- Expansion = descendre dans l'arbre.
- Shift = avancer l'entrée.
- Réduction = valider.

Expansion est la seule règle non-déterministe.
