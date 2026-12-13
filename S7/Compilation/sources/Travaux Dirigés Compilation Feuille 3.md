# Travaux Dirigés Compilation — transcription

> [!info] Transcription de `Travaux Dirigés Compilation Feuille 3.pdf` (9 pages scannées).
> Malgré son nom, le PDF contient **trois feuilles imprimées**, dans cet ordre : Feuille 3 (p. 1–2 du PDF), Feuille 2 (p. 3–4), Feuille 1 (p. 5–9). Les feuilles 1 et 2 portent l'en-tête « ENSEIRB 2025/2026 », la feuille 3 « 2026/2027 ».
> Le texte imprimé est retranscrit tel quel (coquilles comprises). Les rares annotations manuscrites sont signalées par **[Manuscrit : …]**. `[coupé]` = bord de page rogné au scan.
> Aucune correction d'exercice ne figure dans le PDF.
>
> **Ajouts hors cours** : les encadrés `[!tip] Hors cours` ne viennent **pas** des feuilles de TD ni du cours (connaissances générales, sources citées). Ils donnent du vocabulaire ou du contexte. Ceux qui contiennent une piste de solution sont **repliés** (cliquer pour ouvrir) : à ouvrir après avoir cherché l'exercice.

---

# Feuille 3 — Traduction dirigée par la syntaxe

*Travaux Dirigés Compilation: Feuille 3 — Informatique 2ème année. ENSEIRB 2026/2027 — David Janin*

## 1 Syntaxe des expressions arithmétiques

On s'interesse ici à la description syntaxique des expressions arithmétiques.

**▸ Exercice 1.** *On considère la grammaire* `ETF` *définie par :*

```
E -> T | E + T
T -> F | T * F
F -> id | cst | (E)
```

*avec les non-terminaux* `E`, `T` *et* `F` *et les terminaux* `id`, `cst`, `+`, `*`, `(` *et* `)`. *Dessiner les arbres de dérivations de* $id + id * id$, *de* $id + (id * id)$ *et de* $(id + id) * id$ *à partir de E. Qu'en conclure ?*

**▸ Exercice 2.** *On considère maintenant la grammaire* $E'TE'$ *définie par :*

```
E  -> TE'
E' -> vide | +TE'
T  -> FT'
T' -> vide | *FT'
F  -> id | cst | (E)
```

*avec les non-terminaux* `E`, `E'`, `T`, `T'` *et* `F` *et les terminaux* `id`, `cst`, `+`, `*`, `(` *et* `)` *et* `vide` *désignant ici le mot vide. Dessiner les arbres de dérivation de* $id + id * id$, *de* $id + (id * id)$ *et de* $(id + id) * id$. *Quel est le langage définit par cette grammaire ? Est-elle ambigüe ?*

## 2 Production de code pour expressions arithmétiques

On s'intéresse ici à la production de code pour les expressions arithmétiques par une traduction dirigée par la syntaxe en utilisant les actions sémantiques.

Il s'agit donc d'associer à chaque règle de production de la grammaire des attributs sémantiques (variables locales à chaque règle de production) et des actions sémantiques (des instructions écrites dans un langage proche du langage C) effectuant des calculs sur les attributs, ou si nécessaire sur des variables globales.

Les attributs sont notés comme en YACC, c'est à dire `$$` (pour le membre gauche de la règle), puis `$1`, `$2` etc. pour les symboles du membres droits numérotés de gauche à droite. L'enchaînement des actions est soumis à l'ordre induit par le parcours postfixe de l'arbre de dérivation pour chaque mot analysé.

A chaque instant, un buffer `char * yytext` contient la valeur lexicale, c'est à dire la chaine d'entrée, associé au dernier lexème/token lue par l'analyseur lexicale. Par exemple, la lecture de 42 par l'analyseur lexical produit le lexème `cst` en mettant la chaine `"42''` dans le buffer `yytext`.

**▸ Exercice 3.** *On considère la grammaire* `ETF` *et les actions sémantiques suivantes :*

```
A -> id = E
E -> T          {$$ = $1;}
   | E + T      {$$ = newreg(); printf("r%i = r%i + r%i;\n",$$,$1,$3);}
T -> F          {$$ = $1;}
   | T * F      {$$ = newreg(); printf("r%i = r%i * r%i;\n",$$,$1,$3);}
F -> id         {$$ = newreg(); printf("r%i = %s;\n",$$,$1,yytext);}
   | cst        {$$ = newreg(); printf("r%i = %s;\n",$$,$1,yytext);}
   | (E)        {$$=$2;}
```

> [!warning] Cohérence (coquille de l'énoncé imprimé, vérifiée sur le PDF)
> Pour `F -> id` et `F -> cst`, le format `"r%i = %s;\n"` attend **2** arguments (un entier, une chaîne), mais l'énoncé en passe 3 : `$$, $1, yytext`. Avec ces arguments, `%s` recevrait `$1` au lieu du texte du token. L'intention est clairement `printf("r%i = %s;\n", $$, yytext);` : on met dans le nouveau registre la valeur lexicale du token (nom de variable ou constante), lue dans `yytext`.

étendue par la règle d'affectation `A -> id = E`, le non terminal `A` étant le nouveau start-symbol, avec

```c
int   newreg() {
  static int regnum = 0;
  return regnum++;
}
```

1. *Redessiner l'arbre de dérivation de* $x + 3 * y$ *(à partir du non terminal E) et faire tourner, à la main, les actions sémantiques pour voir quel code elles produisent.*
2. *Proposer une action sémantique pour la règle* `A -> id = E` *afin d'étendre la génération de code aux affectations. Tester votre proposition sur* $x = x + 3$.
3. *Comment modifier ces actions sémantiques pour produire un code qui "réutilise" systématiquement le registre gauche d'une opération binaire et "libère" le registre droit. Tester la correction de votre proposition sur l'entrée* $x + 3 * y$.
4. *(numérotée « (3) » dans l'énoncé)* *Proposer un jeu d'action sémantique permettent de générer du P-code plutôt que du code trois adresses. Tester la correction de votre proposition sur l'entrée* $z = x + 3 * y + z$.

**▸ Exercice 4.** *En reprenant la grammaire* $E'TE'$ *vu ci-dessus, étendue elle aussi par la règle* `A -> id = E` :
1. *proposer un jeu d'action sémantique permettant de générer du code 3 adresses.*
2. *proposer un jeu d'action sémantique permettant de générer du P-code.*

*Dans tous les cas, on pourra tester la correction des solutions proposées sur des exemples bien choisis.*

> [!tip]- Hors cours — attributs synthétisés et hérités (piste pour l'ex. 4)
> Les attributs `$$` calculés à partir de `$1`, `$2`… (les fils) sont dits **synthétisés** : l'information remonte dans l'arbre, ce qui correspond à l'ordre postfixe décrit ci-dessus. Une grammaire dont tous les attributs sont synthétisés est dite **S-attribuée** ; c'est le cas naturel de YACC.
> Avec E'TE', l'opérande gauche d'un `+` est calculé **avant** d'entrer dans `E'` (règle `E -> TE'`). Il faut donc transmettre une information du père ou du frère gauche vers `E'` : un attribut **hérité**. En YACC, on contourne cela avec des variables globales ou une pile explicite, ou avec la notation `$0` (valeur du symbole situé juste avant dans la pile), qui est une particularité de YACC/BISON.

---

# Feuille 2 — Grammaires

*Travaux Dirigés Compilation: Feuille 2 — Informatique 2ème année. ENSEIRB 2025/2026 — David Janin*

Etant donné une grammaire $G$ de non terminal initial $S$ (start symbol) et d'alphabet terminal $T$, on appelle langage défini par $S$ le langage

$$L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$$

c'est à dire l'ensemble des mots de terminaux qui dérivent du non terminal initial.

## 1 Les mots de Dyck – mots de parenthèses

**▸ Exercice 1.** *Proposer une grammaire qui permet, sur l'alphabet de terminaux* $\{a, b\}$ *de définir le langage des mots de la forme* $a^n b^n$ *avec* $n \in \mathbb{N}$. *Votre grammaire est-elle ambigüe ?*

**▸ Exercice 2.** *Dans tout cet exerice, sur l'alphabet de terminaux* $T = \{a, b\}$ *on considère la grammaire*

```
S -> a S b S | e
```

*avec un seul non terminal (initial)* `S` *et le mot vide* `e`.
1. *Dessiner un arbre de dérivations pour* $aabaab$.
2. *Quel est le langage engendré par cette grammaire ?*

*NB : on ne cherchera pas à prouver cette affirmation, juste à obtenir un consensus raisonnable*⁽¹⁾ *Les mots ainsi définis sont appelés mots de Dick – ou mots bien parenthésés, a jouant le rôle d'une parenthèse ouvrante et b celui d'un parenthèse fermante.*

**▸ Exercice 3.** *Soit la fonction de* $f : (a + b)^* \to \mathbb{Z}$ *définit par* $f(w) = |w|_a - |w|_b$.
- (a) *Vérifier que pour mot de Dick* $w \in (a + b)^*$ *on a :* **[Manuscrit : « w = vu »]**
  1. $f(w) = 0$
  2. $f(v) \geq 0$ *pour tout préfixe* $v$ *de* $w$.

  *Indication : on pourra faire une récurrence sur la taille des mots de Dyck, ces derniers étant définis comme dérivant de S par la grammaire ci-dessus.*
- (b) *En déduire une fonction récursive qui associe à chaque entrée* $w \in (a + b)^*$ *un arbre de dérivation de S en w s'il en existe, et qui retourne une erreur sinon.*
- (c) *Trouver un argument permettant d'affirmer que cet arbre de dérivation est le seul possible. En déduire que la grammaire est non ambigüe.* **[Manuscrit : « L'algorithme b) est déterministe. »]**

*Indications pour le (b) : on lira le mot d'entrée de gauche à droite, les appels récursifs variants selon que le mot w d'entrée est de la forme e, aw' ou bw'. On vérifiera aussi que pour tout mot de Dick de la forme aw' il existe une unique décomposition de* $w' = w_1 b w_2$ *avec* $w_1$ *et* $w_2$ *deux mots de Dick.*

## 2 Un peu plus sur les grammaires

**▸ Exercice 4.** *Soit la grammaire :*

```
(0) S -> e //mot vide
(1) S -> aB          (2) S -> bA
(3) A -> aS          (4) A -> bAA
(5) B -> bS          (6) B -> aBB
```

*définie avec les terminaux* $\{a, b\}$, *les non-terminaux* $\{S, A, B\}$ *et le start symbol S.*
- (a) *Construire les arbres de dérivation de* $abba$ *et* $aabb$.
- (b) *Cette grammaire est-elle ambigüe ?*
- (c) *Quel langage définit-elle ?*

*Indication : on pourra tâcher de comprendre quels sont les langages définis, respectivement, à partir des non terminaux S, A et B.*

> (1). Un "consensus raisonnable" est une notion ne vaut rien d'un point de vue scientifique, mais les exercices suivant nous permettrons d'obtenir des arguments plus précis.

## 3 Syntaxe des conditionnelles

On considère la grammaire `COND` définie par :

```
I -> nop | C
C -> if B then I | if B then I else I
B -> id | true | false
```

avec les non-terminaux `I` (instructions), `C` (instructions conditionelles), `B` (booléens) et les terminaux `id`, `true`, `false`, `nop`, `if`, `then` et `else`.

**▸ Exercice 5.** *Quel est le langage défini par cette grammaire ? Construire un arbre de dérivation pour*

```
if id then if id then nop else nop
```

*En existe-t-il un autre ? Qu'en déduire ?*

**▸ Exercice 6.** *Proposer une grammaire non ambigüe permettant de définir le même langage. Votre grammaire devra, comme dans le langage C, "forcer" l'association du "else" avec le "if-then" qui précède le plus proche qui n'est pas déjà "fermé" par un "else".*

*Indication : on pourra distinguer les instructions complètes, de type "if-then-else" des instructions conditionelles incomplètes, de type "if-then". Dans quelles sous-instructions du "if-then" ou du "if-then-else" on ne souhaite pas voir de "if-then" ouvert ? Ou mettre le "nop" (et les autres instructions) ? On pourra utiliser pour cela plus de non-terminaux.*

> [!tip]- Hors cours — « dangling else » (piste pour l'ex. 6)
> Ce problème classique s'appelle le **dangling else** (« else pendant »). La solution grammaticale usuelle distingue les instructions **appariées** (*matched* : tout `if` y a son `else`) et **non appariées** (*unmatched*). Entre `then` et `else`, on n'autorise qu'une instruction appariée.
> En pratique, YACC/BISON ne demandent pas de récrire la grammaire : l'ambiguïté se manifeste comme un **conflit shift/reduce**, que BISON résout par défaut en faveur du *shift*, ce qui attache le `else` au `if` le plus proche (comportement de C). Voir le manuel de Bison, section *Shift/Reduce Conflicts* : https://www.gnu.org/software/bison/manual/html_node/Shift_002fReduce.html

**[Manuscrit, bas de page, notes éparses :]**
- « if true then nop »
- « if B then nop »
- ~~« if else if nop »~~ (barré ; « V then » ajouté au-dessus)
- ~~« if B then I else if B then nop »~~ (barré ; « nop » écrit sous « I »)
- « if B then nop else if B then nop »

---

# Feuille 1 — Compilation par l'exemple

*Travaux Dirigés Compilation : Feuille 1 — ENSEIRB 2025/2026 — Informatique 2ème année - S7*

## 1 Un premier langage cible — le code 3 adresses

Le langage cible utilisé ici est du *code 3 adresses* c'est à dire un sous-ensemble d'instructions C qui ne manipulent que trois adresses au plus. Bien que le nom du langage soit *code 3 adresses*, on veut en fait dire par là que chaque instruction fait au plus 3 *accès mémoire*. Ici, on entend par accès mémoire une lecture ou une écriture dans un registre ou dans la mémoire vive.

Dans ce code, on manipule des variables de types simples (`float`, `int`, `bool`, etc…) qu'on peut voir comme des *registres typés* sans limitations sur le nombre de registres utilisables. En plus de ces types simples, on construit de manière inductive à partir d'un *t* le type des pointeurs *t\**, par exemple (`float*`, `int**`, `bool****`, etc…)

Par convention, on nommera les registres de types `float` (resp. `int`, `bool` ) par `rf1, rf2, rf3, …`(resp. `ri, rb, …`). Pour les pointeurs, on utilisera `rpi, rppi, rpppi` pour les registres de type `int*`, `int**`, `int***`, et ainsi de suite.

Voici une liste de toutes les instructions autorisées en code 3 adresses, à commencer par la plus simple :

**Instruction vide** Une instruction qui ne fait rien.
```
nop;
```

**Conversion de type** La conversion *explicite* d'un type vers un autre, ici type `float` vers le type `int`.
```
ri1 = (int) rf1;
```
La conversion *implicite* n'est pas autorisée en code 3 adresses.

**Calcul binaire homogène** On peut utiliser n'importe quel opérateur binaire à condition qu'il soit homogène, c'est-à-dire que les types de ses deux opérandes sont égaux au type du résultat. De plus, on s'autorise à remplacer les registres par des constantes, mais seulement lorsqu'ils sont à droite de l'instruction.
```
ri1 = ri2 + ri3;
ri1 = 2 * 4;
rf1 = rf2 / 3.5;
rb1 = true && rb3;
rb1 = rb2 || rb3;
```

**Calcul unaire homogène** En plus des opérateurs binaires, on s'autorise aussi les opérateurs unaires homogènes.
```
rf1 = -rf2
rb1 = !rb2
```

**Lecture et écriture mémoire**
```
ri = x;       -- lecture mémoire
x = ri;       -- écriture mémoire
```
où `x` est une variable du programme à compiler qui pourra être renommée si besoin (pour gérer le masquage). La lecture et l'écriture mémoire peuvent aussi être faites à partir de pointeurs avec des instructions de la forme :
```
ri = (int) * rpi;      -- lecture mémoire
* rpi = (int) ri;      -- écriture mémoire
```
avec `ri` un registre d'entier et `rpi` un registre de pointeur sur un entier (ou adresse mémoire). Le type d'un tel accès mémoire doit toujours être explicite.

**Déplacement mémoire** On peut déplacer un pointeur à gauche où à droite.
```
rpi = rpi + 4;     -- déplacement de 4 cases mémoires vers la droite
rpi = rpi - 4;     -- déplacement de 4 cases mémoires vers la gauche
```
Plus généralement, on s'autorise toute l'arithmétique des pointeurs telle que, par exemple :
```
rpi = rpi + ri;    -- déplacement de ri cases mémoires vers la droite
```

**Branchements conditionnels et goto** Afin de coder les contrôles, on autorise aussi les instructions de branchemen[t] conditionnels ou pas, associés à des labels tels que, par exemple :
```
l2: goto l1;
l3: if rb goto l2;
l1: if !rb goto l3;
```
Attention : les labels de branchements l1, l2 ou l3 ne sont que des étiquettes que l'on retrouve autant de fois qu'on ve[ut] à la suite des branchements (goto) mais une et une seule fois à gauche d'une instruction. Un label de branchement identifi[e] une et une seul ligne de code.

Pour la lisibilité du code 3 adresses, on veillera à aligner les instructions sur une seule colonne, les labels de branchement[s] identifiant une ligne se situant en retrait à gauche de cette colonne.

## Préambule aux exercices de "compilation à la main"

Dans tous les exercices ci-dessous, l'objectif n'est pas simplement de traduire / compiler les exemples source en code cible, mais de comprendre, petit à petit, comment automatiser ces traductions. Faisant cela, on voit apparaitre la notion de traduction dirigée par la syntaxe, c'est à dire des schémas de traduction qui s'appuie sur la « structure syntaxique » des instructions à compiler.

On pourra donc représenter les instructions à compiler sous la forme d'*arbres de syntaxe abstraite*⁽¹⁾, dont les noeuds sont des opérateurs (opérations binaire, affectation, conversions, etc...) et dont les branches explicitent les arguments de ces opérateurs.

On cherchera en particulier à faire apparaitre des "schémas" de compilation, c'est-à-dire des techniques *localement* applicables, sans *analyse « complexe »* du code à compiler, en *respectant à la lettre*⁽²⁾ avec le code source, aussi absurde qu'il puisse paraître. Un compilateur est au service du programmeur.

## 2 Compilation de calculs simples

**▸ Exercice 1.** *(Compilation adhoc) Compiler de têtes les instructions en code 3 adresses :*
```
(a) x = y1 + ((y2 * (y3 + y4)) * y5);
(b) x = (y1 + y2) * y3 + (y4 * y5);
```
**[Manuscrit : « Les opérations ne se font qu'avec les registres. »]**

*Indication : on pourra réutiliser verbatim les noms de variables (typées entiers) apparaissant dans ces expressions, dites variables utilisateurs, en ajoutant autant de registres compilateurs ou variables internes que necessaire. Remarque, on ne cherchera pas à réutiliser des registres.*

*Avez-vous appliqué un algorithme de production de code ? Lequel ?*

*Remarque : Pour compiler un code source de la forme* `e1 op e2` *avec deux expressions arithmétique* `e1` *et* `e2`, *dans quels ordres peut t'on produire le code cible ? De quel information avons nous besoin une fois produit les codes de* `e1` *et* `e2` *?* **[Manuscrit : petites marques sous « e1 op e2 » ; « une fois » corrigé à la main]**

**▸ Exercice 2.** *(Compilation dirigée par la syntaxe) Proposer une compilation en code 3 adresses du code source :*
```
(c) x = (y1 + (y2*(y3+y4))*((y5*y6)+(y7*((y8*y9)+y10)));
```
**[Manuscrit : « POSTFIXE = sous-arbre gauche → sous-arbre droit → racine. »]**

*en appliquant la méthode suivante :*
1. *Dessiner l'arbre syntaxique de cette instruction,*
2. *Numéroter les noeuds de cet arbre par un parcours en profondeur, à gauche d'abord, postfixe.*
3. *Traduire en code 3 adresses en suivant cette numérotation.*

*Quels noeuds engendre de la production de code ? Combien d'instruction à chaque fois ? Dans chaque noeuds, de quelle information a t'on besoin ?*

**▸ Exercice 3.** *(Gestion des adresses) Donner une compilation en code 3 adresses des instructions C suivantes :* **[Manuscrit : « des » barré dans le titre]**
```
(d) y = *(px++);
(e) x = x++ - x--;
(f) *(px+3) = *(px + y) + z;
```
*Combien d'adresses (registres et variables) sont utilisées – on ne cherchera pas a réutiliser des registres. Attention, en C l'ordre d'évaluation des arguments d'un opérateur binaire n'est pas spécifié par la norme.*

> (1). Nous verrons plus tard dans le cours comment représenter à l'aide de grammaire et d'arbre de dérivation la syntaxe concrète des programmes manipulés.
> (2). Sur les variables du code source, le code compilé doit réaliser les mêmes accès mémoires, dans le même ordre.

## 3 Compilation des instructions de contrôle

[Numéro de section rogné au scan ; « 3 » déduit de l’ordre des sections.]

**▸ [Ex]ercice 4.** *Compiler en code 3 adresses les instructions de contrôles suivantes :* (étiquettes des items coupées au scan)
```
if x then y = 0;
if b then x = 1 else x = 2;
while (x < 100) do x = x + 1;
repeat x = x + 1 while x < 100;
do x = x + 2 until x == 100;
```
[O]n utilisera bien entendu des branchements conditionels.
Quels schémas de traduction dirigée par la syntaxe peut-on mettre en oeuvre.

## 4 Optimisation du nombre de registres

[Numéro de section rogné au scan ; « 4 » déduit de l’ordre des sections.]

**▸ Exercice 5.** *Proposer une compilation en code trois adresses des exemples (a), (b) et (c) ci-dessus en utilisant le moins [d]e registres possibles.*

*Que dire du nombre de registres necessaires pour compiler :*
```
(h) x = y1 + (y2 * (y3 + (y4 * y5)));
(i) x = (((y1 + y2) * y3) + y4) * y5;
(j) x = ((y1+y2) * (y3 + y4))+((y5+y6)*(y7+y8));
```

**▸ Exercice 6.** *Proposer un algorithme de calcul du nombre minimum de registres nécessaires à l'évaluation d'une expression arithmétique. Comment alors produire ce code optimisé ?*

*Indication : analyser la liberté dont on dispose pour générer le code 3 adresses (sans supposer que les opérateurs binaires sont associatifs) et l'exploiter au maximum.*

*On observera que la production de code optimal nécessite deux passes, c'est à dire deux lectures (d'une représentation) du code source.*

> [!tip]- Hors cours — algorithme de Sethi–Ullman (contient la solution de l'ex. 6)
> Le résultat attendu est connu sous le nom d'**algorithme de Sethi–Ullman** (R. Sethi, J. D. Ullman, *The Generation of Optimal Code for Arithmetic Expressions*, JACM 17(4), 1970). Les étiquettes calculées s'appellent aussi **nombres d'Ershov**.
> - **1ʳᵉ passe** (postfixe) : on étiquette chaque nœud par le nombre de registres nécessaires.
>   - Feuille : 1. Certaines présentations mettent 0 pour une feuille droite, quand elle peut être un opérande mémoire ou constant ; vérifier la convention du cours.
>   - Nœud binaire de fils étiquetés $l_1, l_2$ : $\max(l_1, l_2)$ si $l_1 \neq l_2$, et $l_1 + 1$ si $l_1 = l_2$.
> - **2ᵉ passe** : on produit le code en évaluant **d'abord le sous-arbre de plus grande étiquette**, puis l'autre, avec un registre de moins disponible. Cela exploite la liberté d'ordre d'évaluation des opérandes (ex. 1, remarque).
> Référence accessible : https://en.wikipedia.org/wiki/Sethi%E2%80%93Ullman_algorithm

## 5 Compilation "paresseuse" des booléens

La compilation « paresseuse » des booléens met en oeuvre les principes suivants :
1. dans une conjonction $e1 \wedge e2$ il n'est pas necessaire d'évaluer $e2$ lorsque $e1$ est faux,
2. dans une disjonction $e1 \vee e2$ il n'est pas necessaire d'évaluer $e2$ lorsque $e1$ est vrai.

Cette "optimisation" est en fait une sémantique a part entière, asymétrique, des opérateurs booléens. Elle est obtenue en ajoutant une valeur non définie⁽³⁾ $\bot$ (appelée « bottom ») aux valeurs booléennes standard *true* et *false*. Avec cette sémantique, l'expression booléenne $false \wedge \bot$ est évaluée à *false*. C'est la sémantique des opérateurs booléens dans de nombreux langages de programmation dont le langage C.

**▸ Exercice 7.** *Ecrire les tables de vérités des opérateurs* $\wedge$ *(et),* $\vee$ *(ou) et* $\to$ *(implique) dans cette sémantique paresseuse à trois valeurs. Idem pour la négation.*

On souhaite maintenant compiler en code trois adresses, avec une sémantique paresseuse, les expression booléennes. On peut le faire en mimant les tables de vérité ci-dessus, mais, par définition, la valeur $\bot$ peut décrire une programme qui ne termine pas ou une division par zéro, etc…. Bref, il faut procéder autrement.

Une façon de compiler une expression booléen est de produire *programme p* qui, lors de son execution, branche (c'est à dire fait un goto) sur un certain label *lt* si elle est vraie ou branche sur un label *lf* si elle est fausse. Autrement dit, la compilation d'une expression booléenne paresseuse apparait comme un triplet :

$$(p, lt, lf)$$

qui nous permet de préciser sur quelles labels le code 3 adresses p branche selon que l'expression est évalué à vraie ou faux.

Toute la question est alors de comprendre comment coder ainsi les booléen de base : vrai, faux, variable, et comment combiner ces codages pour compiler des conjonctions, disjonctions ou négations de ces booléens.

Dans tous les cas, une telle compilation n'évaluera *jamais* le booléen indéfini ($\bot$).

> (3). Cette valeur non définie permet de donner une sémantique explicite à toute expression qui termine avec une erreur, telle qu'une division par zéro, ou bien toute expression qui ne termine pas, telle que l'appel à une fonction qui boucle.

**▸ Exercice 8.** *En supposant une expression booléenne* `b` *compilée en un triplet* `(p, lt, lf)` *comme ci-dessus, propose[r un] schéma de traduction des flots de contrôles :*
```
if b then p1;            [Manuscrit : coché]
if b then p1 else p2;    [Manuscrit : coché]
while b do p1;           [Manuscrit : coché]
do p1 until b;
```

**▸ Exercice 9.**
1. *Donner une compilation "paresseuse" des booléens constants true et false.*
2. *Donner une compilation "paresseuse" d'une variable de type booléen.*
3. *Comment combiner les compilation paresseuses* `(p1, lt1, lf1)` *et* `(p2, lt2, lf2)` *de deux expressions booléennes pou[r] obtenir une compilation paresseuse de :*
   - (a) *la négation de la première,*
   - (b) *leur conjonction,*
   - (c) *leur disjonction.*
4. *En déduire un schéma récursif de traduction des expressions booléennes en représentation paresseuse qui s'appuie sur leur arbre de syntaxe abstraite.* **[Manuscrit, en marge : « ??? »]**

*Note historique : cette propriété des booléens est utilisée par Alonzo Church dans son codage des booléens (et des conditionelles) en λ-calcul en posant* $true = \lambda x \lambda y.x$ *et* $false = \lambda x \lambda y.y$. *On construit alors facilement le code de la fonction* $ifte$ *(if-then-else) qui, appliquée à trois arguments* $b$, $x$ *et* $y$ *vaut* $x$ *si* $b$ *est vrai et qui vaut* $y$ *si* $b$ *est faux. Il suffit de poser* $ifte = \lambda b \lambda x \lambda y.(b\ x\ y)$.

> [!tip]- Hors cours — vocabulaire et technique (piste pour les ex. 8–9)
> Cette sémantique s'appelle **évaluation en court-circuit** (*short-circuit evaluation*) ; ce sont les opérateurs `&&` et `||` de C, par opposition à `&` et `|` qui évaluent toujours les deux opérandes. Le code produit, qui ne calcule jamais de valeur booléenne mais branche directement vers `lt` ou `lf`, est appelé **code à sauts** (*jumping code*).
> Idée clé pour la conjonction $e_1 \wedge e_2$ : si $e_1$ est vrai, on continue avec $e_2$ ; si $e_1$ est faux, on va directement au label « faux » de toute l'expression. La négation ne produit aucun code : elle **échange** `lt` et `lf`.
> Quand on produit le code en une seule passe, on ne connaît pas encore l'adresse des labels cibles. La technique classique pour cela est le **backpatching** : on émet des `goto` incomplets, qu'on complète plus tard (Aho, Lam, Sethi, Ullman, *Compilers: Principles, Techniques, and Tools*, 2ᵉ éd., chapitre 6, « dragon book »).

## 6 Autre langage cible — P-code

Une extension / alternative au code 3 adresses est le P-code, initialement développé avec le langage Pascal. L'idée principale du P-code est de supprimer les registres en utilisant une pile contenant des mots mémoire de taille fixe (par exemple 64 bits).

On donne ci-dessous quelques exemples typiques d'instructions de p-code :

- Lecture / écriture mémoire
```
loadi i   -- chargement d'une constante entière i en sommet de pile
loadf f   -- idem flottant
loada @x  -- chargement de l'adresse (valeur gauche) d'une variable
          -- cette instruction sera détaillée en projet de compilation

load      -- remplacement de l'adresse qui se trouve en sommet se pile
          -- par la valeur stockée à cette adresse
store     -- écriture de la valeur stockée sous le sommet de pile
          -- à l'adresse stockée sur le sommet de pile
          -- puis dépilement de ces deux éléments.
```
**[Manuscrit, en marge à droite de `store` : « droite » / « gauche »]**

- Opérations arithmétiques
```
addi      -- addition (entière) des deux éléments de sommets de pile
          -- et remplacement par le résultat de l'addition
addf      -- idem flottant
multi     -- idem pour la multiplication entière
multf     -- idem flottant
```
l'opérande gauche (resp. droite) d'une opération binaire étant le premier (resp. le dernier) chargé sur la pile.

- Conversion
```
i2f2      -- conversion du sommet de pile d'entier à flottant
i2f1      -- conversion du sous-sommet de pile d'entier à flottant
```

- Branchement et test
```
IFTB L  -- Test le sommet le pile à vrai et branche au label L
        -- si c'est le cas. Branche sur ligne suivante sinon.
        -- Dépile le sommet de pile dans tous les cas
IFFB L  -- Idem en testant à faux.
GOTO L  -- Branche au label L dans tous les cas
```

Un exemple de compilation en P-code : l'instruction `x = y + z` sur des entiers peut être traduite par :
```
loada @y
load
loada @z
load
addi
loada @x
store
```
(début des lignes rogné au scan : « [l]oada », « [l]oad », « [a]ddi », « [s]tore »)

[o]ù `@x`, `@y` et `@z` désignent les valeurs gauches (adresses) des variables x, y et z que le compilateur aura eu le soin de [d]éterminer⁽⁴⁾.

**▸ Exercice 10.** *Même question que précédemment pour les code (a), (b) et (c) en générant du P-code.*

> [!tip] Hors cours — origine et descendance du P-code
> Le P-code vient du compilateur **Pascal-P**, développé dans l'équipe de Niklaus Wirth à l'ETH Zürich (Pascal-P1 en 1973, P4 vers 1976). Ce compilateur produisait du code pour une **machine à pile hypothétique**, qu'un petit interpréteur exécutait. Il suffisait donc de réécrire cet interpréteur pour porter Pascal sur une nouvelle machine. UCSD Pascal (p-System, vers 1977) en est dérivé.
> Le même principe de machine à pile se retrouve dans le bytecode de la JVM (Java), celui de CPython et WebAssembly.
> Une conséquence pour l'ex. 10 : comme il n'y a pas de registres, la question du nombre de registres (§4) devient celle de la **hauteur maximale de pile**.
> Source : https://en.wikipedia.org/wiki/P-code_machine

> (4). Les adresses des variables peuvent être, par exemple, des adresses sur la pile pour des variables locales, dans le segment de données pour des variables globales, dans le tas pour des variables dynamiques…
