# COMPILATION — transcription des notes de cours manuscrites

> [!info] Transcription de `COMPILATION.pdf` (11 pages scannées, notes manuscrites), relue contre le PDF le 2026-12-13.
> Les abréviations de prise de notes ont été remplacées par les mots complets ; le contenu n'est pas modifié sur le fond. Les gribouillis et fragments raturés sans contenu ont été retirés.
> Conventions : `[…]` entre crochets = description d'un élément (schéma, marge, surlignage) ou précision de transcription, pas du texte du cours. Un encadré `[!warning] Cohérence` signale un passage faux ou imprécis **dans les notes elles-mêmes** : le texte des notes est laissé au-dessus, l'encadré dit ce qu'il faut retenir.
> Les notes sont sur deux colonnes : la colonne de droite (remarques en marge) est signalée par « [Colonne droite] ».
> La pagination « Page n » suit le PDF ; le numéro manuscrit en bas de page est indiqué entre parenthèses.
>
> **Ajouts hors cours** : les encadrés `[!tip] Hors cours` ne viennent **pas** du cours ni des TD (connaissances générales et sources externes, citées). Ils servent à comprendre ou à situer le cours ; ils ne font pas partie de ce qui est évalué. Ceux qui donnent une piste de solution d'un exercice de TD sont repliés (cliquer pour ouvrir).

## Page 1 (numérotée 1)

# COMPILATION

* **Langage source :**
  - Haut niveau d'abstraction
  - Structuré
  - Analyse / vérification statique (élément de preuve de programme)
  - Aide au développement (messages d'erreur…)
  - Partageable.
* **Langage cible :**
  - Bas niveau.
  - Éventuellement spécialisé
  - Compact et rapide (difficilement plus simple)

→ **compilateur** = traducteur source/cible.
  ↳ OU interpréteur

* **Différences compilateur / interpréteur :**
  - compilateur = 1 traduction puis n exécutions
  - interpréteur = 1 traduction par exécution
    ↳ à la volée.

  } avantage de la compilation : consommation d'énergie (20 fois plus économe)

> [!tip] Hors cours — d'où vient le « 20 fois »
> Ce chiffre correspond à l'étude de Pereira et al., *Energy Efficiency across Programming Languages* (SLE 2017 ; repris dans *Science of Computer Programming*, 2021). Sur leurs benchmarks, l'énergie moyenne est de 120 J pour les langages compilés, 576 J pour les langages sur machine virtuelle (Java, C#…) et 2365 J pour les langages interprétés, soit environ **×20** entre interprété et compilé. C'est une **moyenne** : par rapport à C (= 1), Python vaut ≈ 76 et Perl ≈ 80, mais JavaScript seulement ≈ 4,5.
> Nuance : une étude de 2024 (van Kempen et al., arXiv 2410.05460) montre que l'écart dépend surtout de l'**implémentation** et du temps d'exécution, plus que du langage lui-même. Beaucoup de langages « interprétés » sont d'ailleurs compilés vers un bytecode, voire compilés à la volée (JIT : JVM, moteurs JavaScript), à mi-chemin entre les deux modèles.
> Source : https://greenlab.di.uminho.pt/wp-content/uploads/2017/10/sleFinal.pdf (tableau 4)

* Dans un compilateur, on distingue les **informations** :
  - **statiques** = ne requièrent pas l'exécution du programme
    ↳ types, nombres (constantes), zones mémoire } aide à la programmation.
  - **dynamiques** = le reste.
    ↳ « valeurs »

* Attention : la correction formelle, la terminaison et l'équivalence des programmes sont **indécidables**.

> [!tip] Hors cours — théorème de Rice
> Ces trois résultats sont des cas particuliers du **théorème de Rice** (1953) : toute propriété **non triviale** du *comportement* d'un programme (de la fonction qu'il calcule) est indécidable. Un compilateur ne peut donc vérifier statiquement que des approximations (types, déclarations…), d'où le partage informations statiques / dynamiques ci-dessus.

* Problématiques et bénéfices de l'étude de la compilation
  - i/ La traduction est-elle correcte ? (= même comportement ?) → sémantique des programmes
  - ii/ Bel exemple d'architecture en couches.
  - iii/ Compréhension de l'exécution d'un programme, de ce qu'il fait.
  - iv/ Mise en œuvre de techniques d'algorithmique avancées sur les arbres…

---

## Page 2 (non numérotée)

* **Compilation par l'exemple**
  - Langage source : morceau de C
  - Langage cible : code 3 adresses (= morceau de C plus petit).

Exemple :

```c
// source :
int t;
float p0, p, v;
  ⋮
p = p0 + v*t;
```

Ici la DDI est : suite de caractères ASCII
[flèche vers la colonne droite :]
* Dans une architecture, plusieurs couches communiquent
  ↳ quel est le format des données ? = **DDI** (detailed design interface)

> [!warning] Cohérence
> « DDI (detailed design interface) » n'est pas un terme usuel en compilation. L'idée à retenir : **chaque couche reçoit et produit des données dans un format convenu** (interface). Ici, entre le fichier source et l'analyseur lexical, ce format est une suite de caractères ASCII ; entre l'analyseur lexical et l'analyseur syntaxique, une suite de tokens ; ensuite, un arbre (cf. p. 4 : « format d'échange différent entre chaque couche »).

### I / Analyse lexicale

**Définition** : convertir une suite de caractères en suite de mots, = unités lexicales, lexèmes, **tokens**.

Exemple : `p = p0 + v*t;` (a) → `p = p0 + v*t ;` (b)
découpé en : `ID EQ ID PLUS ID MULT ID PV`

[Colonne droite :]
* Comment passer d'une suite de caractères à une suite de mots ?
  ↳ Analyse lexicale / syntaxique
* Idée : à chaque token, on associe un langage.
* L'intérêt des expressions régulières est qu'on dispose d'algorithmes produisant des automates finis minimaux.
* Le ; (PV, point-virgule) est un marqueur de fin d'instruction.
* Dépendances fonctionnelles = dans quel ordre exécuter les calculs ?

[Annotation surlignée en jaune, entre les deux colonnes : « comment procéder ? », avec une flèche qui relie « Idée : à chaque token, on associe un langage » à la ligne « expressions régulières pour spécifier les sous-langages » ci-dessous : la réponse = les expressions régulières.]

Outils :
* **expressions régulières** (reg exp) pour spécifier les sous-langages.
  → on cherche toujours le plus long token possible.
* génération automatique d'un analyseur lexical (LEX ou FLEX).

> [!tip] Hors cours — règles de LEX/FLEX
> La règle « plus long token possible » s'appelle **maximal munch** (plus long préfixe). LEX/FLEX la complète par une seconde règle : si plusieurs expressions régulières reconnaissent un préfixe **de même longueur**, c'est la règle **écrite en premier** dans le fichier qui l'emporte. C'est pourquoi on place les mots-clés (`if`, `while`…) avant la règle générale des identificateurs. Utile pour le projet.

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

Outils :
* **grammaires (hors-contexte)** pour spécifier la syntaxe.
  ↳ en donnant des règles de grammaire de sorte qu'elle soit :
    - non ambiguë ;
    - qu'elle spécifie les priorités.
* générateur automatique d'un analyseur syntaxique (YACC/BISON)

---

## Page 3 (numérotée 2)

### III / Analyses Sémantiques.

Idée : « décorer » l'arbre de syntaxe abstraite par les informations nécessaires.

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

[Une flèche part de « int t; » (sous la feuille `ID int`) vers « Analyse de noms / table des symboles » : le type `int` de `t` n'est pas dans l'expression, il est retrouvé grâce à la déclaration `int t;`, via la table des symboles. D'où « l'analyse de types dépend de l'analyse de noms ».]

→ [flèche de « Analyse de noms » vers la colonne droite] ⚠ Attention aux problèmes de portée et de visibilité des variables.
[Colonne droite, au-dessus : « Kernighan et Ritchie » (écrit phonétiquement « Cardigan et Richie »), auteurs du livre de référence sur le langage C, *The C Programming Language*.]

**arbre abstrait décoré** (arbre ou DAG : directed acyclic graph, graphe orienté acyclique)

[Colonne droite, surligné jaune :] I, II, III } étapes amont — cf. p. 3 [p. 3 manuscrite = Page 4 ci-dessous]

---

Viennent d'être décrites 3 phases / couches du compilateur
↳ BUT : expliciter les informations avant la suite
  = **phases d'amont**

### IV - Production de code.

```
rf1 = v;            (registre flottant)        (lecture)
ri2 = t;            (registre entier)          (lecture)
rf3 = (float) ri2;  (conversion de t en float) (calcul)
rf4 = rf1 * rf3;                               (calcul)
rf5 = p0;                                      (lecture)
rf6 = rf5 + rf4;                               (calcul)
p = rf6;                                       (écriture)
```

[Encadré :] Attention au respect du sens des opérations et des variables du programme source.

[Encadré, colonne droite :] Code 3 adresses : chaque instruction utilise au plus 3 adresses.

4 opérations de l'ordinateur de Von Neumann
* lecture
* écriture
* calcul
* boucles, sauts, fonctions…

```
Langage 1       Langage 2       Langage 3
        \           |           /
             code intermédiaire
        /           |           \
Architecture 1  Architecture 2  Architecture 3
```

[Colonne droite :] gcc = GNU Compiler Collection. LLVM (clang)

> [!tip] Hors cours — pourquoi un code intermédiaire
> Sans code intermédiaire, il faudrait écrire un compilateur par couple (langage, architecture), soit $m \times n$ compilateurs pour m langages et n architectures. Avec un code intermédiaire commun, il suffit de m parties avant (langage → code intermédiaire) et n parties arrière (code intermédiaire → architecture), soit $m + n$. C'est l'organisation de GCC (représentations GIMPLE/RTL) et de LLVM (LLVM IR ; clang est la partie avant pour C/C++).

Autres phases avales possibles :
* optimisation
* spécialisation à l'architecture.

---

## Page 4 (numérotée 3)

# COMPILATION

Pour un compilateur, on a défini des phases de traitement :
* analyse lexicale
* analyse syntaxique         } phases amont = erreurs possibles.
* analyse sémantique
* production de code intermédiaire
* optimisation               } phases avales
* production de code cible

} différentes couches, avec un format d'échange différent entre chaque couche.

* Erreurs lexicales
  exemple : caractère spécial ASCII
  exemple : `"toto;` ; et ≠ de tout mauvais parenthésage
  [c.-à-d. : une erreur lexicale (ici une chaîne jamais fermée) est différente d'un mauvais parenthésage, qui est une erreur syntaxique.]
* Erreurs syntaxiques :
  exemple : `x = x x;`
* Erreurs sémantiques :
  exemple : variable non déclarée.

⚠ Attention à ne pas confondre une phase de compilation et une passe !
Passe = lecture complète du code source.

* En pratique, nous ferons une unique passe où les 3 phases seront pipelinées et nous ferons de la production de code à la volée.

→ Question : quelle peut être la complexité, en pratique, d'un compilateur ?
En théorie, n², mais en pratique, on peut utiliser des **tables de hachage**.

> [!warning] Cohérence
> L'origine du n² n'est pas précisée en cours. Explication cohérente avec « tables de hachage » : chaque occurrence d'un identificateur doit être cherchée dans la table des symboles. Avec une simple liste, chaque recherche coûte O(n), donc O(n²) au total. Avec une table de hachage, une recherche coûte O(1) en moyenne, donc le compilateur est quasi linéaire.
> Ce chiffre ne contredit pas le O(|w|³) de la p. 11. Celui-là concerne l'analyse syntaxique d'une grammaire hors-contexte **quelconque**. Les grammaires des langages de programmation sont choisies pour être analysables en temps linéaire.

#### OUTILS POUR L'ANALYSE LEXICALE

* expressions régulières
* théorème de Kleene
* déterminisation / minimisation
* LEX/FLEX (dernier TD et projet).

> [!tip] Hors cours — la chaîne expressions régulières → automate
> **Théorème de Kleene** : un langage est reconnu par un automate fini **si et seulement si** il est dénoté par une expression régulière.
> C'est la chaîne qu'exécute LEX/FLEX : expression régulière → automate non déterministe avec ε-transitions (construction de Thompson) → automate déterministe (construction des sous-ensembles, qui peut être exponentielle en nombre d'états) → automate minimal (algorithme de Moore ou de Hopcroft). Le sens inverse (automate → expression régulière) se fait en résolvant un système d'équations sur les langages avec le **lemme d'Arden** : si $\varepsilon \notin A$, l'unique solution de $X = AX + B$ est $X = A^*B$. C'est le « pivot de Gauss » noté en marge p. 8.

---

## Page 5 (numérotée 4)

# COMPILATION

#### OUTILS POUR L'ANALYSE SYNTAXIQUE.

[Colonne droite :] grammaires hors contexte = contexte libre ? → oui

On utilise les grammaires hors contexte.

Exemple fil rouge :
Alphabet d'entrée $T = \{(, ), +, *, id, cst\}$ — symboles terminaux (lexèmes).

→ on souhaite définir formellement les expressions arithmétiques (bien formées).

Soit $E \subseteq T^*$ le langage à définir, on a $id \subseteq E$, $cst \subseteq E$
et $E\text{'+'}E \subseteq E$, $E\text{'*'}E \subseteq E$, $(E) \subseteq E$

→ [encadré] définition formelle des expressions arithmétiques par un système d'inéquations ensemblistes

> [!warning] Cohérence (notation)
> `id` et `cst` sont des **mots** (de longueur 1), pas des ensembles : « $id \subseteq E$ » se lit $\{id\} \subseteq E$, c.-à-d. $id \in E$. De même, $E\text{'+'}E$ désigne l'ensemble $\{u{+}v \mid u, v \in E\}$.

Appelons $F(E)$ l'union de ces parties ~~gauches~~ droites ;
l'ensemble recherché est :

$$E = \bigcup_{n \in \mathbb{N}} F^n(\emptyset) \quad \text{et} \quad F : \mathcal{P}(T^*) \to \mathcal{P}(T^*),\ X \mapsto id \cup cst \cup X{+}X \cup X{*}X \cup (X)$$

↳ plus petit point fixe.

[Colonne droite :] F est monotone croissante au sens de l'inclusion, elle admet donc un plus petit point fixe
→ E est le plus petit point fixe de l'équation $X \subseteq F(X)$.

> [!warning] Cohérence
> Le sens de l'inclusion est inversé. Les inéquations écrites plus haut ($id \in E$, $E{+}E \subseteq E$, …) disent exactement $F(E) \subseteq E$ (« E est **stable** par F »). Ce qu'il faut retenir :
> **E est le plus petit ensemble X tel que $F(X) \subseteq X$, et c'est aussi le plus petit point fixe $X = F(X)$.**
> Avec $X \subseteq F(X)$, le plus petit ensemble solution serait $\emptyset$, ce qui n'a pas de sens ici.

> [!tip] Hors cours — les deux théorèmes de point fixe derrière cette page
> - **Knaster–Tarski** : sur $\mathcal{P}(T^*)$ ordonné par $\subseteq$, toute fonction **monotone** F a un plus petit point fixe, égal à $\bigcap \{X \mid F(X) \subseteq X\}$. C'est ce que justifie la marge (« F est monotone… donc admet un plus petit point fixe »).
> - **Kleene** : si F est de plus **continue** (elle commute avec les unions de suites croissantes), ce plus petit point fixe se calcule par itération : $\bigcup_{n} F^n(\emptyset)$. C'est la formule $E = \bigcup_{n} F^n(\emptyset)$. Ici, F est continue car elle n'est faite que d'unions et de concaténations.
> Lecture intuitive : $F^n(\emptyset)$ = expressions qu'on peut construire en au plus n étapes (arbres de dérivation de hauteur ≤ n).

→ Comment spécifier la syntaxe (= structure) d'un langage ?

[Encadré jaune :] Apparaît ici ce que **Chomsky** définit comme une grammaire hors contexte :

```
(1) E → id
(2) E → cst
(3) E → E+E
(4) E → E*E   = règle de production (ou de grammaire)
(5) E → (E)
```
- `E` (à gauche) : symbole non terminal.
- `)` : symbole terminal.

→ Comment vérifier qu'un mot, par exemple `id+id*id`, est bien défini par la grammaire ?
  → Plus généralement, comment définir ce langage pour n'importe quelle phrase…

---

## Page 6 (numérotée 5)

Sur l'exemple : on construit une suite de dérivations :

$$\underline{E} \overset{(3)}{\Rightarrow} \underline{E}+E \overset{(1)}{\Rightarrow} id+\underline{E} \overset{(4)}{\Rightarrow} id+\underline{E}*E \overset{(1)}{\Rightarrow} id+id*\underline{E} \overset{(1)}{\Rightarrow} id+id*id$$

[Colonne droite :] Comment montrer qu'un mot n'appartient pas au langage ?
→ [ma réponse pendant le cours :] alors on boucle indéfiniment.

> [!warning] Cohérence
> On ne boucle que si l'on essaie **naïvement** toutes les suites de dérivations possibles, car elles sont en nombre infini. Le problème « $w \in L(G)$ ? » est en fait **décidable** pour une grammaire hors-contexte, en $O(|w|^3)$, comme le dit la p. 11 (« Analyse syntaxique »). On peut donc toujours répondre « non » en temps fini.

→ Pourquoi « hors contexte » ?
Dans les grammaires génératrices de Chomsky, on peut avoir des règles plus complexes, de la forme :

`a X b → c` — a, b : terminaux ; X : non-terminal
→ si X apparaît dans le **contexte** aXb, on le remplace par c.

[Colonne droite :] grammaire générative = contextuelle.

Remarque : les grammaires génératives ont la puissance d'expression des machines de Turing.
[Colonne droite :] Comment le démontrer ?

> [!warning] Cohérence
> Deux imprécisions dans ce passage :
> 1. Dans une grammaire **contextuelle**, le contexte est **conservé** : la règle a la forme $\alpha X \beta \to \alpha \gamma \beta$ (X est remplacé par γ seulement s'il est entouré de α et β). Le contexte α, β peut contenir des terminaux **et** des non-terminaux. La forme « $aXb \to c$ », qui efface le contexte, relève des grammaires **générales** (sans restriction).
> 2. Les grammaires qui ont la puissance des machines de Turing sont les grammaires **générales** (type 0 de Chomsky), pas les grammaires contextuelles (type 1), qui sont strictement moins puissantes. La note de marge « grammaire générative = contextuelle » mélange donc les deux.

> [!tip] Hors cours — hiérarchie de Chomsky
> | Type | Grammaires | Forme des règles | Machines équivalentes | Exemple de langage |
> |---|---|---|---|---|
> | 0 | générales | $\alpha \to \beta$ quelconques | machines de Turing | tout langage récursivement énumérable |
> | 1 | contextuelles | $\alpha X \beta \to \alpha \gamma \beta$, $\gamma \neq \varepsilon$ | automates linéairement bornés | $\{a^n b^n c^n\}$ |
> | 2 | hors-contexte (algébriques) | $X \to \gamma$ | automates **à pile** (non déterministes) | $\{a^n b^n\}$, mots de Dyck |
> | 3 | régulières | $X \to aY$ ou $X \to a$ ou $X \to \varepsilon$ | automates finis | $a^*b^*$ |
>
> Chaque classe est strictement incluse dans la précédente. L'automate à pile de la p. 11 est la machine du type 2.

**Définition** : Une grammaire hors-contexte G est un quadruplet $G = \langle N, T, P, S \rangle$ où :
* N est un ensemble fini de symboles non-terminaux ;
* T est un ensemble fini de symboles terminaux ;
* $P \subseteq N \times (N+T)^*$ est un ensemble fini de règles de production. On notera $X \to \alpha$ le fait que $(X, \alpha) \in P$ ;
* $S \in N$ est le non-terminal initial, de départ (start-symbol).

Exemple : (← notation pour factoriser plusieurs règles)
$S \to aSb \mid \varepsilon$
ainsi, $N = \{S\}$, $T = \{a, b\}$, $P = \{(S, aSb), (S, \varepsilon)\}$.

**Définition** :
* Étant donné une grammaire G, on appelle dérivation simple toute paire de la forme :
  $\alpha X \beta \Rightarrow \alpha \gamma \beta$ avec $\alpha, \beta, \gamma \in (N+T)^*$, $X \to \gamma \in P$.
* On note $\alpha \Rightarrow^* \beta$, $\alpha, \beta \in (N+T)^*$, le fait qu'il existe une suite de dérivations (c'est-à-dire que α dérive en β).
* Le langage défini ou engendré par G est :
  $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.

> [!tip] Hors cours — dérivation gauche
> La dérivation de `id+id*id` en haut de page récrit toujours le non-terminal **le plus à gauche** (souligné) : c'est une **dérivation gauche**. Les arbres de dérivation sont en bijection avec les dérivations gauches. On peut donc aussi définir l'ambiguïté (p. 7) par : un mot admet deux dérivations gauches distinctes. C'est pratique quand on ne veut pas dessiner d'arbres.

[Colonne droite :] Les grammaires contextuelles sont strictement plus expressives que les grammaires hors-contexte. [écrit en abrégé : « Les grammaires hors-ctxt sont strictement + expressives »]

Remarque : les grammaires hors-contexte ont quand même un pouvoir d'expression limité, c'est-à-dire qu'elles sont moins expressives que les machines de Turing.
Exemple : $L = \{uu \in T^* \mid u \in T^*\}$ est définissable par une machine de Turing (ou par un programme C) mais pas par une grammaire hors-contexte. [Preuve : p. 10.]

---

## Page 7 (numérotée 6)

Remarque : quel est le langage engendré par
$S \to aSa \mid bSb \mid \varepsilon$, avec $T = \{a, b\}$ ?
→ les mots palindromes. Il est « à la limite » de ce que reconnaissent les grammaires hors-contexte.

> [!warning] Cohérence
> Cette grammaire n'engendre que les palindromes de **longueur paire** ($\varepsilon$, aa, abba, …). Pour avoir tous les palindromes, il faut ajouter les règles $S \to a \mid b$ (qui fournissent la lettre du milieu).

Question : où est la structure syntaxique induite par une grammaire ?

Exemple : $E \to id \mid cst \mid E+E \mid E*E \mid (E)$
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

[En vert, sur l'arbre : valeurs 1, 2, 3 sous les `id`, et un arbre « + (1, *(2, 3)) » superposé] → remarque : structure syntaxique.

[Colonne droite, accolade sur les feuilles :] Partie de l'analyse réalisée par l'analyseur lexical.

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

⇒ on dit que cette grammaire est ambiguë

[Colonne droite :] Les compilateurs et les interpréteurs sont dirigés par la syntaxe.

**Définition** : Une grammaire est ambiguë lorsqu'au moins une entrée admet au moins deux arbres de dérivation distincts.

[Colonne droite, encadré :] Montrer qu'une grammaire est non ambiguë : donner un algorithme qui donne, pour toute entrée, un unique arbre de dérivation.
[C'est la méthode appliquée au TD Feuille 2, ex. 3 (mots de Dyck), où il est noté à la main : « L'algorithme b) est déterministe ». L'algorithme doit être **déterministe**, et il faut montrer que **tout** arbre de dérivation de l'entrée est celui qu'il construit.]

Propriétés de l'ambiguïté des grammaires.
- i/ le problème de l'ambiguïté d'une grammaire est indécidable → [colonne droite] quel impact en pratique ?
- ii/ Il existe des langages algébriques (définissables par une grammaire hors-contexte) qui sont intrinsèquement ambigus.

Remarque : le langage des expressions arithmétiques n'est pas intrinsèquement ambigu.
En effet, on peut le définir par la grammaire non ambiguë :

$$E \to E+T \mid T,\quad T \to T*F \mid F,\quad F \to id \mid cst \mid (E),\quad S = E.$$

(E : expression, T : termes, F : facteurs)

> [!tip]- Hors cours — comment une grammaire code priorité et associativité (piste pour TD Feuille 3, ex. 1–2)
> - **Priorité** : un niveau de non-terminal par niveau de priorité. `*` est engendré « plus bas » (par T) que `+` (par E), donc un `*` se retrouve toujours plus profond dans l'arbre et est calculé avant.
> - **Associativité** : une règle **récursive à gauche** ($E \to E + T$) donne des arbres qui penchent à gauche, donc `a+b+c` = `(a+b)+c`. Une règle récursive à droite ($E \to T + E$) donnerait l'associativité à droite.
> - La grammaire E'TE' du TD est obtenue par **élimination de la récursivité gauche**. C'est la forme exigée par l'analyse descendante (descente récursive, LL(1)), qui bouclerait sur $E \to E + T$.
>
> Exemple classique de langage **intrinsèquement ambigu** (p. 7, ii/) : $\{a^i b^j c^k \mid i = j \text{ ou } j = k\}$. Pour toute grammaire qui l'engendre, certains mots $a^n b^n c^n$ ont deux arbres (preuve difficile, attribuée à Maurer, 1969).

---

## Page 8 (numérotée 7)

### Propriétés des langages algébriques.

[Encadré jaune :] On se fixe un alphabet terminal T ; un langage $L \subseteq T^*$ est algébrique s'il existe une grammaire (hors-contexte) $G = \langle N, T, P, S \rangle$ telle que
$$L = \{ w \in T^* \mid S \overset{*}{\underset{G}{\Rightarrow}} w \}.$$

Soit $G_1 = \langle N_1, T, P_1, S_1 \rangle$ et $G_2 = \langle N_2, T, P_2, S_2 \rangle$ deux grammaires (hors-contexte) ;
soit $L_1 = \mathcal{L}(G_1)$, $L_2 = \mathcal{L}(G_2)$ ;

Questions :
- i/ $L_1 \cup L_2$ est-il algébrique ?
  → oui : prendre $S \to S_1 \mid S_2$ pour S un nouveau start-symbol, et s'assurer que $N_1$ et $N_2$ sont disjoints.
- ii/ $L_1 \cdot L_2$ ?
  oui : $S \to S_1 S_2$, S nouveau start-symbol.
- iii/ Si $L_1$ est fini, est-il algébrique ?
  oui : $S \to w_1 \mid w_2 \mid \dots \mid w_n$.
- iv/ $L_1^*$ est-il algébrique ?
  oui : $S \to \varepsilon \mid S_1 S$

> [!warning] Cohérence
> L'hypothèse « $N_1$ et $N_2$ disjoints », écrite seulement pour i/, est aussi nécessaire pour ii/. Sinon, des règles de $G_1$ et de $G_2$ portant sur un même non-terminal se mélangeraient. Il faut renommer les non-terminaux de l'une des deux grammaires, et S doit toujours être un **nouveau** non-terminal (i/, ii/, iii/, iv/).

**Corollaire : tout langage régulier est algébrique.**

- v/ $L_1 \cap L_2$ ?
  **Non** : argument de preuve :
  $L_1 = \{a^m b^m c^n \in (a+b+c)^* \mid m, n \in \mathbb{N}\}$.
  $L_2 = \{a^m b^n c^n \in (a+b+c)^* \mid m, n \in \mathbb{N}\}$.
  Alors $L_1 \cap L_2 = \{a^n b^n c^n \in (a+b+c)^* \mid n \in \mathbb{N}\}$ n'est pas algébrique.
- vi/ Si en plus $L_2$ est régulier, $L_1 \cap L_2$ est algébrique.

> [!tip] Hors cours — complémentaire
> Les langages algébriques ne sont **pas clos par complémentaire** non plus. Sinon, ils le seraient par intersection, puisque $L_1 \cap L_2 = \overline{\overline{L_1} \cup \overline{L_2}}$ et qu'ils sont clos par union (i/). Cela contredirait v/.

Soit $A = \langle Q, \delta, T, F, q_0 \rangle$ (T : l'alphabet) un automate fini reconnaissant $L_2$.
Nouveaux non-terminaux : les triplets de $Q \times N \times Q$.
Objectif : $(q_1, X, q_2)$ (non-terminal) va engendrer le langage des mots $w \in T^*$ tels que
$$\text{(I)}\quad \begin{cases} 1)\ X \Rightarrow^* w \\ 2)\ \delta^*(q_1, w) = q_2 \end{cases}$$

> [!warning] Cohérence
> Les règles ci-dessous écrivent « $\forall q_1' \in \delta(q_1, a)$ » : δ renvoie donc un **ensemble** d'états (automate non déterministe). La condition 2) doit alors se lire $q_2 \in \delta^*(q_1, w)$ : on peut aller de $q_1$ à $q_2$ en lisant w. L'égalité ne vaut que pour un automate déterministe.

Start-symbol : $S \to (q_0, S_1, q)\ \forall q \in F$.
Règles :
- $X \to aY$ : on construit $(q_1, X, q_2) \to a\,(q_1', Y, q_2)\ \forall q_1' \in \delta(q_1, a)$.
- $X \to YZ$ : on construit $(q_1, X, q_2) \to (q_1, Y, q)(q, Z, q_2)\ \forall q \in Q$.

[Colonne droite :]
- Convertir un automate en expression régulière ⇒ résolution d'un système linéaire par pivot de Gauss.
- Montrer que l'intersection de 2 langages réguliers est régulière : on prend les deux automates ; on se trouve dans l'intersection lorsque les deux se trouvent dans un état final.

---

## Page 9 (numérotée 8)

Ainsi, on aura $w \in L_1 \cap L_2$ si et seulement si (rappel de p. 7) [p. 7 manuscrite = Page 8 ci-dessus]
$(q_0, S, q) \Rightarrow^* w$ avec $q \in F$.
[Ici S désigne $S_1$, le start-symbol de $G_1$, comme dans « $S \to (q_0, S_1, q)$ » p. 8.]

Construction :
- $(q, X, q') \to (q, Y, q'')(q'', Z, q')$ si $X \to YZ$
- $(q, X, q') \to a\,(q'', Y, q')$ si $X \to aY$ avec $q'' \in \delta(q, a)$.

↳ on supposera que toutes les règles sont de cette forme, en rajoutant :
- $(q, X, q) \to \varepsilon$ si $X \to \varepsilon$.

On montre alors par induction sur la taille des arbres de dérivation que (I) est vérifiée (p. 7).

[Colonne droite :] Ici, c'est la preuve qui importe plus que le résultat. → La comprendre. On fait tourner l'automate sur toutes les dérivations de G.
[Sens : on simule l'automate le long de chaque dérivation de G. Le triplet $(q, X, q')$ « devine » l'état $q$ de l'automate avant le mot engendré par X et l'état $q'$ après.]

> [!warning] Cohérence
> La construction ne traite que les règles de la forme $X \to YZ$, $X \to aY$ et $X \to \varepsilon$. D'où l'hypothèse « on supposera que toutes les règles sont de cette forme », que les notes ne justifient pas. Elle est légitime : toute grammaire hors-contexte peut être transformée en une grammaire équivalente dont les règles ont ces formes. Une règle $X \to a$ s'obtient par exemple avec $X \to aY$ et $Y \to \varepsilon$.

---

Remarque sur les indécidabilités :
Les problèmes suivants sont **indécidables** :
Entrées : $L_1$ (et $L_2$) algébrique(s), engendré(s) par $G_1$ (et $G_2$) [l'entrée du problème est la grammaire]
1) $G_1$ est-elle ambiguë ?
2) $L_1$ est-il ambigu ? [= **intrinsèquement** ambigu : toute grammaire qui engendre $L_1$ est ambiguë (cf. p. 7, ii/)]
3) $L_1 \subseteq L_2$ ?
4) $L_1 = T^*$ ? (= langage de tous les mots)

> [!tip] Hors cours — ce qui reste décidable
> Pour comparaison, sont **décidables** pour une grammaire hors-contexte G : l'appartenance $w \in L(G)$ (p. 11, en $O(|w|^3)$), le vide $L(G) = \emptyset$ (repérer les non-terminaux qui dérivent un mot de terminaux) et la finitude de $L(G)$. Sont aussi indécidables : $L_1 = L_2$ et $L_1 \cap L_2 = \emptyset$. Retenir que tout ce qui compare **deux** langages algébriques, ou un langage à $T^*$, est indécidable.

Question : dispose-t-on d'un lemme d'itération pour les langages algébriques ?
Lemme d'itération : analogue au lemme de pompage pour les langages réguliers.

**Lemme d'arrosage** :
[Il s'agit du lemme d'itération annoncé juste au-dessus ; nom usuel : « lemme d'itération pour les langages algébriques » (en anglais *pumping lemma for context-free languages*). Ne pas le confondre avec le « lemme de l'étoile », qui est la version pour les langages **réguliers**.]
Soit L un langage algébrique ;
il existe $N \in \mathbb{N}$ (qui dépend de L) tel que :
pour tout mot $w \in L$ avec $|w| > N$, w est de la forme
$u_1 x v y u_2$ telle que
- a) $|xvy| < N$
- b) $|x|, |y| > 0$

et, $\forall k \in \mathbb{N},\ u_1 x^k v y^k u_2 \in L$.

> [!warning] Cohérence
> La condition b) de l'énoncé standard est $|xy| > 0$ : x et y ne sont **pas tous les deux vides**. L'un des deux peut être vide. La preuve p. 10 ne donne que cela : le sous-arbre du premier X engendre $x\,v\,y$ avec $xvy \neq v$, sans garantie que x et y soient chacun non vides. Dans l'application p. 10, il faut donc aussi traiter les cas où x ou y est vide.

---

## Page 10 (numérotée 9)

Preuve :
Soit $w \in L$ ($L = \mathcal{L}(G)$, $G = \langle N, T, P, S \rangle$) ;
il existe un arbre de dérivation de S en w dont les feuilles forment w.

Si w est assez long, il existe au moins un chemin dans lequel un non-terminal X apparaît deux fois.
[Schéma : triangle de racine S, feuilles w ; un chemin contient deux fois X.]

On définit $u_1, x, v, y, u_2$ comme → [schéma : grand triangle S ; sous-triangle enraciné au premier X (« contexte C », en vert) ; sous-triangle enraciné au second X ; feuilles découpées en $u_1$, x, v (= mot sous le 2ᵉ X), y, $u_2$]

On voit qu'on peut itérer le contexte C, ce qui montre que $u_1 x^k v y^k u_2 \in L$.

[Colonne droite :] → (car) L algébrique [rappel de l'hypothèse de départ de la preuve]. — En gros, $|w| = O(2^{\#\text{mots}})$.

> [!warning] Cohérence
> L'exposant ne peut pas être un nombre de « mots » : la borne N dépend de la **grammaire**. Un non-terminal se répète sur un chemin dès que ce chemin est plus long que le nombre de non-terminaux ; avec des règles d'au plus 2 symboles à droite, c'est le cas dès que |w| dépasse environ $2^{\text{nombre de non-terminaux}}$. À retenir : $N = O(2^{\#\text{non-terminaux}})$.

Application du lemme :
Question : le langage $L = \{uu \in T^*, u \in T^*\}$ est-il algébrique ?
→ **Non**

Si L est algébrique, alors $L \cap (a^* b^* a^* b^*)$ l'est aussi.
On a $L_1 = \{a^n b^m a^n b^m \mid n, m \in \mathbb{N}\}$.
Le lemme d'arrosage nous donne $N \in \mathbb{N}$ et on prend
$w = a^N b^N a^N b^N \in L_1$
$= u_1 x v y u_2$ avec $|xvy| < N$, donc xvy a 4 formes possibles :
- $a^*$
- $b^*$
- $a^* b^*$
- $b^* a^*$.

Or, en prenant en détail les cas, on montre que $u_1 x^k v y^k u_2 \notin L_1$.

> [!tip] Hors cours — même méthode pour $\{a^n b^n c^n\}$ (affirmé sans preuve p. 8, v/)
> Supposons $L = \{a^n b^n c^n\}$ algébrique ; le lemme donne N. On prend $w = a^N b^N c^N$. Comme $|xvy| < N$, le facteur xvy ne peut pas contenir à la fois des a et des c : il touche au plus deux des trois blocs. En itérant avec k = 2, on augmente le nombre d'au plus deux des trois lettres (x et y ne sont pas tous les deux vides), donc les trois compteurs ne sont plus égaux, ou bien l'ordre a…b…c est cassé si x ou y chevauche deux blocs. Donc $u_1 x^2 v y^2 u_2 \notin L$ : contradiction.
>
> Le lemme est dû à **Bar-Hillel, Perles et Shamir (1961)**. Une version plus forte, le **lemme d'Ogden**, permet de « marquer » les positions à itérer. Rappel : le lemme ne sert qu'à prouver qu'un langage **n'est pas** algébrique.

---

## Page 11 (numérotée 10)

# ANALYSE SYNTAXIQUE

En compilation, on va faire de la production de code dirigée par la syntaxe.

Question : étant donné une grammaire G définissant la syntaxe de notre langage de programmation, et un mot $w \in T^*$ (un programme d'entrée), comment construire un arbre de dérivation de S en w (ou un message d'erreur) ?

→ cette construction, c'est l'analyse syntaxique.

Remarque : cet arbre est unique.
→ ce problème est décidable en $O(|w|^3)$

> [!warning] Cohérence
> L'arbre n'est unique **que si la grammaire G est non ambiguë** (définition p. 7). C'est pourquoi on choisit des grammaires non ambiguës pour décrire la syntaxe des langages de programmation (cf. grammaire E/T/F p. 7, TD Feuille 3).

**Idée** : lire l'entrée w en même temps qu'on essaye de fabriquer un arbre de dérivation.

En particulier, on mesurera le degré d'avancement de la construction de cet arbre à l'aide d'**états d'avancement**, aussi appelés **LR(0)-items**.

Les LR(0)-items sont des triplets $(X, \alpha_1, \alpha_2) \in N \times ((N+T)^*)^2$ tels que $X \to \alpha_1 \alpha_2$ est une règle.

Un tel item sera noté $X \to \alpha_1 \bullet \alpha_2$
- $\alpha_1$ : partie de l'entrée lue
- $\alpha_2$ : ce qu'on aimerait lire.

[Précision : $\alpha_1$ est une suite de symboles de $N+T$, pas l'entrée elle-même. La partie de l'entrée déjà lue est un mot **dérivé** de $\alpha_1$ ($\alpha_1 \Rightarrow^* $ partie lue). De même, il reste à lire un mot qui dérive de $\alpha_2$.]

[Colonne droite, en vert :] Remarque : $X \to \varepsilon \bullet \varepsilon = X \to \bullet\varepsilon = X \to \varepsilon\bullet$

[Colonne droite :] machine de Turing = automate à ruban.

Remarque : on ajoute un marqueur de fin # aux terminaux et une règle $S' \to S\#$, pour S' un nouveau non-terminal.

Question : est-ce que $S' \Rightarrow^* w\#$ ?

On va concevoir un automate à pile avec, à chaque instant :

| Pile → (ce qu'on a déjà lu = avant •) | Entrée (ce qu'il reste à lire) |
|---|---|
| Start : $S' \to \bullet S\#$ | $w\#$ |
| Accept (= fin) : $S' \to S \bullet \#$ | $\#$ |
| Expansion (1ère transition) $Y \to \gamma$ : $X \to \alpha_1 \bullet Y \alpha_2$ ⟶ $\ldots, X \to \alpha_1 \bullet Y\alpha_2,\ Y \to \bullet\gamma$ | $u\#$ → $u\#$ |
| Shift a ∈ T : $\ldots, X \to \alpha_1 \bullet a \alpha_2$ ⟶ $\ldots, X \to \alpha_1 a \bullet \alpha_2$ | $\bullet bu\# = \bullet au\#$ → $u\#$ ; b ≠ a → erreur ; b = a → shift |

[Colonne droite, en haut, en vert :] **Réduction**
$\ldots, X \to \alpha_1 \bullet Y \alpha_2,\ Y \to \gamma\bullet$ | $u\#$
⟶ $\ldots, X \to \alpha_1 Y \bullet \alpha_2$ | $u\#$

[Colonne droite, en bas :] On fait : $\alpha_1 \bullet Y\ \alpha_2$ ↓ $\bullet\gamma$
- Expansion = descendre dans l'arbre.
- Shift = avancer dans l'entrée.
- Réduction = valider.

L'expansion est la seule règle non déterministe.

> [!tip] Hors cours — situer cet automate
> - Le $O(|w|^3)$ de début de page correspond aux algorithmes généraux **CYK** (Cocke–Younger–Kasami, sur une grammaire en forme normale de Chomsky) et **Earley**, qui marchent pour toute grammaire hors-contexte.
> - L'automate ci-dessus est **non déterministe** (choix de la règle à l'expansion). Les analyseurs utilisés en pratique le rendent déterministe :
>   - **descendants (LL)** : on choisit la règle d'expansion en regardant le prochain token. Cela exige une grammaire sans récursivité gauche, comme E'TE' (TD Feuille 3).
>   - **ascendants (LR)** : on regroupe les LR(0)-items en états d'un automate déterministe (construction des sous-ensembles sur les items), puis on décide à chaque pas entre **shift** et **reduce**. Un **conflit shift/reduce** apparaît quand les deux sont possibles ; c'est le cas du « dangling else » (TD Feuille 2, §3). YACC/BISON produisent des analyseurs LALR(1), une variante de LR.
> - Les deux sont linéaires en $|w|$ : c'est pour cela que les grammaires de langages de programmation sont choisies dans ces classes.
