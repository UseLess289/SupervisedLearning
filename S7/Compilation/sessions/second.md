---
matiere: "Compilation"
date: 2026-12-13
concepts: ["Code 3 adresses","Compilation des expressions arithmétiques en code 3 adresses"]
---

> [!quote] YOU

utilise le skill teach pour me faire réviser ce chapitre de compilation. L'objectif est de revoir le code 3 addresses et la compilation d expressions arithmétiques pour commencer les exercices de TD

> [!success] Quiz — correct ✓
> Dans le cours, que signifie précisément le nom « code 3 adresses » ?
> Concept du syllabus : Code 3 adresses
>
> Contexte :
> Réponds au mieux et ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Chaque instruction manipule au plus trois variables source.
> 2. Chaque instruction fait au plus trois accès mémoire.
> 3. Le programme entier utilise au plus trois registres.
> 4. Chaque instruction contient exactement trois opérandes.
>
> Réponse choisie : 2. Chaque instruction fait au plus trois accès mémoire.
> Résultat : correct ✓
> Bonne réponse : 2. Chaque instruction fait au plus trois accès mémoire.
> Confiance : sûr
>
> Explication :
> Le nom désigne une limite de trois accès mémoire au plus par instruction — lecture ou écriture dans un registre ou en mémoire vive — et non exactement trois opérandes ni trois registres pour tout le programme. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 « Un premier langage cible — le code 3 adresses ».
> ^quiz-3ba3dc65c295f9ea31578b3011b9f450d4fce49a34f8729aac93ff6621a54250

> [!success] Quiz — correct ✓
> Quelle traduction respecte le code 3 adresses du TD pour l’affectation entière `x = a + b * c` ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Les variables source sont en mémoire et les calculs binaires se font entre registres. Choisis au mieux, puis indique dans la note si tu es sûr, hésitant ou si tu as deviné.
>
> Choix affichés :
> 1. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 * ri3; x = ri1 + ri4;`
> 2. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri1 + ri2; ri5 = ri4 * ri3; x = ri5;`
> 3. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 * ri3; ri5 = ri1 + ri4; x = ri5;`
> 4. `ri1 = a + b * c; x = ri1;`
>
> Réponse choisie : 3. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 * ri3; ri5 = ri1 + ri4; x = ri5;`
> Résultat : correct ✓
> Bonne réponse : 3. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 * ri3; ri5 = ri1 + ri4; x = ri5;`
> Confiance : sûr
>
> Explication :
> On lit d'abord les variables source dans des registres, on calcule le sous-arbre `b * c`, puis `a + (...)`, et on écrit le résultat dans `x`. L'option avec `ri1 + ri4` directement à droite d'une écriture mémoire contourne le registre résultat du calcul; les calculs doivent être des opérations entre registres. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2 « Compilation de calculs simples », exercice 1 et son indication manuscrite « Les opérations ne se font qu'avec les registres »; syntaxe cible définie au §1.
> ^quiz-7ea4e190bfd976c91c08d0dab93e6a10ddf79fcccd580815f17b695428d9e599

> [!success] Quiz — correct ✓
> Quelle suite compile correctement `x = a * (b + c)` sans réutiliser de registre ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Cette question vérifie si tu peux suivre l’arbre de l’expression, pas seulement appliquer la priorité usuelle. Les variables `a`, `b`, `c` sont en mémoire et les calculs binaires sont entre registres. Ajoute ta confiance (sûr / hésitant / deviné) dans la note.
>
> Choix affichés :
> 1. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 + ri3; ri5 = ri1 * ri4; x = ri5;`
> 2. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 + ri3; x = ri1 * ri4;`
> 3. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri1 * ri2; ri5 = ri4 + ri3; x = ri5;`
> 4. `ri1 = a; ri2 = b; ri3 = c; ri4 = b + c; ri5 = ri1 * ri4; x = ri5;`
>
> Réponse choisie : 1. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 + ri3; ri5 = ri1 * ri4; x = ri5;`
> Résultat : correct ✓
> Bonne réponse : 1. `ri1 = a; ri2 = b; ri3 = c; ri4 = ri2 + ri3; ri5 = ri1 * ri4; x = ri5;`
> Confiance : sûr
>
> Explication :
> Les parenthèses font de `b + c` le sous-arbre à compiler d'abord : on charge les trois variables, calcule `ri4 = ri2 + ri3`, puis `ri5 = ri1 * ri4`, et écrit enfin `ri5` dans `x`. La première séquence ignore les parenthèses; les deux dernières effectuent une opération avec une écriture mémoire ou directement avec des variables source. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercices 1–2 (compilation des expressions et parcours postfixe), et §1 pour les opérations autorisées.
> ^quiz-0573429cd9c02d5570ceb5a18eed27ba7e53eefac90189f20b6c4187772bb459

> [!success] Quiz — correct ✓
> Dans un compilateur récursif, quelle information la compilation de chaque sous-expression `e1` ou `e2` doit-elle rendre pour permettre au parent `e1 op e2` d’émettre son instruction ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Sondage avancé, toujours dans le périmètre du TD : le TD demande explicitement quelle information il faut après avoir produit les codes de `e1` et `e2`. Ajoute ta confiance (sûr / hésitant / deviné) dans la note.
>
> Choix affichés :
> 1. L’adresse mémoire de la sous-expression pour calculer en mémoire.
> 2. Le code produit et le nom de la variable source à relire.
> 3. Le nom de la variable finale où l’affectation sera écrite.
> 4. Le code produit et le registre qui contient la valeur de la sous-expression.
>
> Réponse choisie : 4. Le code produit et le registre qui contient la valeur de la sous-expression.
> Résultat : correct ✓
> Bonne réponse : 4. Le code produit et le registre qui contient la valeur de la sous-expression.
> Confiance : hésitant
>
> Explication :
> Le parent a besoin du code des deux sous-arbres et, pour chacun, du registre où leur valeur est disponible. Il peut alors émettre une instruction comme `r3 = r1 op r2` et transmettre `r3` comme résultat de sa propre sous-expression. C’est le principe récursif visé par la question de l’exercice 1 : après les codes de `e1` et `e2`, il faut connaître les résultats disponibles pour combiner les opérandes. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2 « Compilation de calculs simples », exercice 1; règles d’opérations entre registres au §1.
> ^quiz-2925134c948aec180c22e4567f3752a4865d8b615a7c3f880b69610ef0e97c3e

> [!question] Question
> Pour préparer les exercices, quel résultat veux-tu surtout obtenir à la fin de la révision ?
>
> Tu as déjà cadré le sujet sur le code 3 adresses et les expressions arithmétiques. Choisis l’aboutissement le plus utile pour toi.
>
> 1. Savoir compiler à la main des expressions en code 3 adresses (Recommended)
> 2. Comprendre l’algorithme récursif de compilation
> 3. Comprendre les actions sémantiques de la grammaire ETF

> [!example] Answer
> 1. Savoir compiler à la main des expressions en code 3 adresses (Recommended)

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Imagine que la compilation récursive de `a + b` retourne à son appelant un fragment de code et le registre contenant la valeur calculée. Explique avec tes mots pourquoi l’appelant a besoin du nom de ce registre, et comment il s’en servirait pour compiler ensuite une expression plus grande comme `(a + b) * c`.
>
> Concept : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Tu peux répondre librement, même si tu n’es pas sûr. L’idée est de vérifier le lien entre le résultat d’un sous-arbre et l’instruction de son parent, pas de réciter une définition.
>
> Réponse : l'appelant a besoin du nom du registre contenant le résultat pour faire calculer le resultat. Par exemple a+b est mémorisé dans ri1, et c dans ri2, on peut alors faire ri3 = ri2 + ri1

> [!abstract] PI

# Probe

## Sondage initial
- **Code 3 adresses** : tu reconnais correctement que chaque instruction fait *au plus trois accès mémoire* (réponse sûre).
- **Expressions arithmétiques** : tu as correctement suivi priorité et parenthèses sur deux traductions simples, avec confiance sûre.
- Sur la récursion, tu as identifié que le parent a besoin du registre résultat, mais ta confiance était hésitante.

## Sondage avancé
Les sources du TD permettent de tester directement la compilation récursive et les arbres d’expressions ; pas besoin d’étendre le sondage au-delà du cours. Je vérifie encore un point : le nœud parent doit conserver exactement son opérateur.

## Objectif de l’apprenant
Tu veux surtout savoir compiler **à la main** des expressions en code 3 adresses : construire l’arbre, suivre les sous-expressions et produire les instructions, pour commencer les exercices de TD.

## Vérification du raisonnement
Tu as bien compris qu’un registre transporte le résultat de `$a+b$` vers l’appelant. En revanche, pour compiler `(a+b)*c`, tu as proposé une addition finale : l’opérateur du nœud parent doit rester la multiplication. Le code devrait combiner les registres des deux sous-expressions avec `*`, par exemple `ri3 = ri1 * ri2;`. Je vérifie ce point avec une autre expression avant le plan. Source de référence : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercices 1–2.

> [!success] Quiz — correct ✓
> Quelle suite respecte l’arbre de `x = (p - q) * r` et les règles du code 3 adresses ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Réactivation ciblée après ta réponse hésitante : vérifie que chaque instruction correspond à l’opérateur du nœud concerné. Variables en mémoire, calculs entre registres, sans réutilisation de registre. Ajoute ta confiance dans la note.
>
> Choix affichés :
> 1. `ri1 = p; ri2 = q; ri3 = ri1 - ri2; ri4 = r; ri5 = ri3 * ri4; x = ri5;`
> 2. `ri1 = p; ri2 = q; ri3 = ri1 - ri2; ri4 = r; ri5 = ri3 + ri4; x = ri5;`
> 3. `ri1 = p; ri2 = q; ri3 = ri1 - ri2; ri4 = r; ri5 = ri3 + r; x = ri5;`
> 4. `ri1 = p; ri2 = q; ri3 = ri1 + ri2; ri4 = r; ri5 = ri3 * ri4; x = ri5;`
>
> Réponse choisie : 1. `ri1 = p; ri2 = q; ri3 = ri1 - ri2; ri4 = r; ri5 = ri3 * ri4; x = ri5;`
> Résultat : correct ✓
> Bonne réponse : 1. `ri1 = p; ri2 = q; ri3 = ri1 - ri2; ri4 = r; ri5 = ri3 * ri4; x = ri5;`
> Confiance : sûr
>
> Note :
> c'était jsute un erreur d'inattention
>
> Explication :
> Le sous-arbre parenthésé produit `ri3 = ri1 - ri2`; ensuite le nœud racine est une multiplication, donc il faut `ri5 = ri3 * ri4`. La suite avec une addition finale change le sens du programme; celle avec `r` à la place du registre ne respecte pas la règle de calcul entre registres. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 (opérations binaires homogènes) et §2, exercices 1–2 (respect de la structure de l’expression).
> ^quiz-30d2c54f93ca7c8f424876d472a22651e9b82531b976c8430fa44a73655c6b3f

> [!abstract] PI

Je vérifie le chemin pédagogique et les points délicats des sources du cours, puis je te proposerai un plan à valider avant de commencer l’enseignement.

> [!abstract] PI

Le sous-agent a échoué à cause d’un modèle indisponible. Je relance la vérification avec un modèle pris en charge avant de te proposer le plan.

> [!abstract] PI

# Plan

## Approche
Tu as déjà reconnu la limite des accès mémoire et traduit correctement des expressions avec priorité et parenthèses. Le sondage sur la récursion a révélé un doute sur le rôle du registre résultat, mais le contrôle suivant a confirmé que tu sais conserver l’opérateur de l’arbre. Le niveau démontré va donc jusqu’à des traductions simples et imbriquées ; la limite au-delà reste à tester.

On partira de ce que chaque instruction cible peut faire, puis on suivra le chemin qui mène d’une expression à ses instructions : construire son arbre, le parcourir en postfixe et transmettre au parent le registre qui contient le résultat de chaque sous-arbre. On terminera par une compilation complète inspirée des exercices 1–2 de la feuille de TD. Les actions sémantiques et les pointeurs restent hors périmètre pour cette révision. Références : [[syllabus#Code 3 adresses|Code 3 adresses]] et [[syllabus#Compilation des expressions arithmétiques en code 3 adresses|Compilation des expressions arithmétiques]].

## Carte de dépendances

```mermaid
graph TD
    A["Code cible : accès mémoire, lectures, calculs, écritures"]
    B["Arbre : opérateurs et sous-expressions"]
    C["Postfixe : gauche, droite, racine"]
    D["Chaque sous-arbre fournit un registre résultat"]
    E["Compiler une expression, puis affecter son résultat"]

    A --> D
    B --> C
    C --> D
    D --> E
```

Le plan te convient-il ?

> [!quote] YOU

oui

> [!abstract] PI

# Enseignement

## Nœud 1 — Une instruction cible fait au plus trois accès mémoire

### Motivation
Une expression source peut contenir plusieurs opérations imbriquées. Pour la traduire, on la décompose en petites instructions dont on peut vérifier précisément les lectures, calculs et écritures.

### Établissement
La définition du TD est littérale : **chaque instruction de code 3 adresses effectue au plus trois accès mémoire**, en comptant les accès aux registres comme ceux à la mémoire vive. Ce n’est donc pas une limite au nombre de registres du programme.

On peut construire une addition en trois étapes :

```c
ri1 = a;           // lire a, écrire ri1
ri2 = b;           // lire b, écrire ri2
ri3 = ri1 + ri2;   // lire ri1 et ri2, écrire ri3
x = ri3;           // lire ri3, écrire x
```

Chaque calcul utilise les **registres** où se trouvent déjà les valeurs. Ainsi, l’instruction de calcul lit deux registres et en écrit un : trois accès. La variable `x` est écrite séparément.

### Lien
Ces petites opérations sont nos briques. On pourra compiler une expression plus longue en chargeant ses valeurs, en calculant avec des registres, puis en écrivant le résultat.

Référence : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 « Un premier langage cible — le code 3 adresses ».

### Vérification

> [!success] Quiz — correct ✓
> Quelle suite calcule `x = a + b` avec les instructions autorisées du TD ?
> Concept du syllabus : Code 3 adresses
>
> Contexte :
> Compte les lectures/écritures et vérifie où se fait l’opération. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ri1 = a; ri2 = b; ri3 = ri1 + b; x = ri3;`
> 2. `ri1 = a; ri2 = b; x = ri1 + ri2; ri3 = x;`
> 3. `ri1 = a; ri2 = b; ri3 = a + b; x = ri3;`
> 4. `ri1 = a; ri2 = b; ri3 = ri1 + ri2; x = ri3;`
>
> Réponse choisie : 4. `ri1 = a; ri2 = b; ri3 = ri1 + ri2; x = ri3;`
> Résultat : correct ✓
> Bonne réponse : 4. `ri1 = a; ri2 = b; ri3 = ri1 + ri2; x = ri3;`
> Confiance : sûr
>
> Explication :
> La traduction correcte charge `a` et `b` dans des registres, calcule leur somme dans un troisième registre, puis écrit ce résultat dans `x`. Les calculs binaires sont entre registres; on ne fait pas directement l’opération en écrivant dans `x` ni avec des variables source dans l’expression de droite. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 (instructions de lecture/écriture et calcul binaire homogène) et §2, exercice 1 (opérations entre registres).
> ^quiz-a6f75c42fc74f7e801a3eeb4af4e09d6d9c3535ca0c5ee46881cb7afe37e8d6e

> [!abstract] PI

L’arbre d’une expression rendra plus visible le lien entre parenthèses, opérateurs et ordre postfixe. Je prépare un petit schéma vérifié, puis je poursuis.

> [!abstract] PI

## Nœud 2 — L’arbre fixe la structure de l’expression

### Motivation
Avant de produire du code, il faut savoir quelles opérations sont les sous-expressions des autres. Une liste de symboles seule ne rend pas cette relation aussi visible qu’un arbre.

### Établissement
Dans l’arbre de syntaxe abstraite, les **opérateurs sont les nœuds** et leurs **branches portent leurs arguments**. Pour `a * (b + c)`, la multiplication est la racine : son fils gauche est `a`, et son fils droit est l’addition `b + c`.

![[viz-ast-postfix-a-times-b-plus-c-1797170596675.png|500]]

Le parcours postfixe visite d’abord les sous-arbres, de gauche à droite, puis leur opérateur : ici `a, b, c, +, *`. Le symbole `+` apparaît avant `*` parce que l’addition est une sous-expression de la multiplication.

### Lien
L’arbre dit **quoi** combiner. Le parcours postfixe nous donnera **quand** produire chaque instruction, une fois que les valeurs de ses sous-expressions sont disponibles.

Référence : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, préambule aux exercices de compilation à la main et §2, exercice 2 (arbre et parcours postfixe).

### Vérification

> [!failure] Quiz — incorrect ✗
> Pour l’expression `(u + v) * (w - z)`, classe les nœuds dans l’ordre du parcours postfixe gauche → droite → racine.
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Pense à l’ordre de visite des deux sous-arbres avant leur opérateur parent. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. v
> 2. u
> 3. w
> 4. z
> 5. −
> 6. +
> 7. *
>
> Réponse choisie : 1. u, 2. v, 3. w, 4. z, 5. +, 6. −, 7. *
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> probleme d'affichage du + et *
>
> Explication :
> Ordre correct : 1. `u`, 2. `v`, 3. `+`, 4. `w`, 5. `z`, 6. `-`, 7. `*`. Le parcours termine d’abord le sous-arbre gauche `(u+v)`, puis le sous-arbre droit `(w-z)`, et enfin la multiplication racine. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercice 2 (numérotation postfixe : sous-arbre gauche → sous-arbre droit → racine).
> ^quiz-56c379183dc6729ab12fd07bb648eada60b0a35e260aa19100ff34b91abdce72

> [!abstract] PI

Le classement soumis plaçait les deux sous-arbres feuilles avant l’opérateur `+`. Le parcours postfixe termine pourtant chaque sous-arbre avant de passer au suivant : d’abord `u, v, +`, puis `w, z, -`, enfin `*`. Tu signales un problème d’affichage des symboles ; je vérifie le même principe avec les noms des nœuds opérateurs, sans symboles.

> [!success] Quiz — correct ✓
> Pour l’arbre de `(m + n) * r`, quelle séquence correspond au parcours postfixe gauche → droite → racine ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Réactivation du parcours postfixe après la réponse précédente. Cette fois les nœuds opérateurs sont nommés (« addition », « multiplication ») pour éviter toute ambiguïté d’affichage. Ajoute ta confiance dans la note.
>
> Choix affichés :
> 1. r, m, n, addition, multiplication
> 2. m, n, r, addition, multiplication
> 3. m, n, addition, r, multiplication
> 4. m, addition, n, r, multiplication
>
> Réponse choisie : 3. m, n, addition, r, multiplication
> Résultat : correct ✓
> Bonne réponse : 3. m, n, addition, r, multiplication
> Confiance : sûr
>
> Explication :
> Le parcours postfixe termine le sous-arbre gauche avant de passer au fils droit : `m`, `n`, puis le nœud `addition`; il visite ensuite `r`, puis le nœud racine `multiplication`. Ordre complet : `m, n, addition, r, multiplication`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercice 2 (parcours en profondeur postfixe, gauche d’abord).
> ^quiz-b6bd4ac2e6c25e19166ac1814f4944ffc794b469e13888c9acd8400dc08d4e47

> [!abstract] PI

## Nœud 3 — Compiler récursivement et transmettre le registre résultat

### Motivation
L’arbre et le postfixe donnent maintenant l’ordre des opérations. Il reste à relier cet ordre au code cible : quand le nœud racine arrive, il faut savoir où ses deux enfants ont laissé leurs résultats.

### Établissement
Prédiction : supposons que le fils gauche a produit sa valeur dans `ri3`, que le fils droit l’a produite dans `ri6`, et que leur parent est une multiplication. Quelle instruction ce nœud parent doit-il produire, sans réutiliser de registre ?

> [!success] Quiz — correct ✓
> Si les deux fils ont produit leurs valeurs dans `ri3` et `ri6`, quelle instruction émet le parent multiplication, sans réutiliser de registre ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Prédiction sur l’instruction de la racine : les deux registres sont déjà les résultats des sous-expressions. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ri7 = ri3 * ri1;`
> 2. `ri7 = ri3 * ri6;`
> 3. `ri7 = ri3 + ri6;`
> 4. `x = ri3 * ri6;`
>
> Réponse choisie : 2. `ri7 = ri3 * ri6;`
> Résultat : correct ✓
> Bonne réponse : 2. `ri7 = ri3 * ri6;`
> Confiance : sûr
>
> Explication :
> Le parent reprend l’opérateur de son nœud (ici `*`), lit les registres résultats de ses deux fils (`ri3`, `ri6`) et écrit la valeur dans un nouveau registre (`ri7`). L’affectation à la variable source se fait séparément après la compilation de toute l’expression. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 (calculs binaires entre registres, écritures mémoire) et §2, exercices 1–2.
> ^quiz-18f6fe62fb83ef80cfa3fc219d6d9f42b0204bee090b94eb25fb810262044ea9

> [!abstract] PI

Le parent fait donc trois choses : il récupère les deux registres rendus par ses enfants, applique **son** opérateur, puis rend un nouveau registre à son propre parent. Pour une feuille-variable, on charge la variable dans un registre. Pour l’affectation, on écrit le registre final dans la variable cible.

La recette récursive se résume à :

```text
compiler une variable v :
    choisir un registre frais r
    émettre « r = v »
    rendre r

compiler e1 op e2 :
    rG = compiler e1
    rD = compiler e2
    choisir un registre frais r
    émettre « r = rG op rD »
    rendre r

compiler x = e :
    r = compiler e
    émettre « x = r »
```

Exemple complet, sans réutiliser de registre :

```c
x = (a + b) * (c - d);

ri1 = a;
ri2 = b;
ri3 = ri1 + ri2;
ri4 = c;
ri5 = d;
ri6 = ri4 - ri5;
ri7 = ri3 * ri6;
x = ri7;
```

L’ordre des instructions suit le postfixe `a, b, +, c, d, -, *`. Chaque opération lit les registres de ses deux sous-arbres et rend un registre résultat. L’affectation à `x` vient après le calcul de l’expression entière.

### Lien
La règle relie les trois idées précédentes : les nœuds opérateurs définissent les calculs, le postfixe fixe leur ordre, et chaque résultat est transmis au parent dans un registre. C’est le schéma de compilation manuelle visé par les exercices 1–2.

Référence : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercices 1–2. Les exemples du cours utilisent aussi lectures, calculs et écriture dans `S7/Compilation/sources/COMPILATION.md`, p. 3, §IV « Production de code ».

### Vérification

> [!success] Quiz — correct ✓
> Quelle traduction compile `y = (m + n) - (p * q)` sans réutiliser de registre ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Suis l’arbre : calcule chaque sous-expression dans son registre résultat, puis applique l’opérateur racine et écris dans `y`. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ri1=m; ri2=n; ri3=ri1+ri2; ri4=p; ri5=q; ri6=ri4*ri5; ri7=ri3+ri6; y=ri7;`
> 2. `ri1=m; ri2=n; ri3=ri1*n; ri4=p; ri5=q; ri6=ri4*ri5; ri7=ri3-ri6; y=ri7;`
> 3. `ri1=m; ri2=n; ri3=ri1+ri2; ri4=p; ri5=q; ri6=ri4*ri5; ri7=ri6-ri3; y=ri7;`
> 4. `ri1=m; ri2=n; ri3=ri1+ri2; ri4=p; ri5=q; ri6=ri4*ri5; ri7=ri3-ri6; y=ri7;`
>
> Réponse choisie : 4. `ri1=m; ri2=n; ri3=ri1+ri2; ri4=p; ri5=q; ri6=ri4*ri5; ri7=ri3-ri6; y=ri7;`
> Résultat : correct ✓
> Bonne réponse : 4. `ri1=m; ri2=n; ri3=ri1+ri2; ri4=p; ri5=q; ri6=ri4*ri5; ri7=ri3-ri6; y=ri7;`
> Confiance : sûr
>
> Explication :
> On charge d’abord les variables, puis on calcule les deux sous-arbres : `ri3 = ri1 + ri2` et `ri6 = ri4 * ri5`. La racine est une soustraction, donc elle combine ces résultats dans le même ordre : `ri7 = ri3 - ri6`. Enfin, `y = ri7`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercices 1–2 (respect de la structure de l’expression, production postfixe) et §1 (opérations entre registres).
> ^quiz-ac93fa859d5931fc7be85a255cc59c7b4497d8b0a68d5d9d2ff6176b658e2c38

> [!question] Question
> Quels thèmes ou concepts te semblent encore opaques, même seulement en partie ?
>
> Nomme librement tout ce qui reste flou dans cette révision : accès mémoire, arbre, parcours postfixe, registres résultats, génération du code ou autre chose.

> [!example] Answer
> aucun, je vais passer aux td

> [!success] Quiz — correct ✓
> En compilant récursivement `t * (u - v)`, l’appel qui compile `(u - v)` renvoie le registre `ri8`. De quoi le nœud multiplication a-t-il besoin pour produire son résultat ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Réactivation FSRS du point « registre résultat d’un sous-arbre », avec une expression différente. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Du seul code généré, car le résultat ne reste pas dans un registre.
> 2. Du registre du résultat gauche et de `ri8`, pour calculer dans un nouveau registre.
> 3. Du nom de la variable finale, pour écrire avant l’opération.
> 4. Du nom de `v`, pour relire l’expression source au niveau parent.
>
> Réponse choisie : 2. Du registre du résultat gauche et de `ri8`, pour calculer dans un nouveau registre.
> Résultat : correct ✓
> Bonne réponse : 2. Du registre du résultat gauche et de `ri8`, pour calculer dans un nouveau registre.
> Confiance : sûr
>
> Explication :
> Chaque appel récursif fournit le code de sa sous-expression et le registre où son résultat est disponible. La multiplication combine donc le registre du résultat gauche avec `ri8` dans un nouveau registre; l’affectation finale est écrite après l’expression. Le TD demande explicitement quelle information conserver une fois les codes des deux sous-expressions produits. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercice 1; opérations entre registres au §1.
> ^quiz-fab111083a1f03d286ec9d272e5653d80b17be60e1aa1a23136fb9ee55de6aee

> [!abstract] PI

- **Acquis :** aucun concept pour l’instant ; les deux restent *fragiles* jusqu’à une réussite lors d’une séance ultérieure.
- **Fragile :** le code 3 adresses et la compilation arithmétique sont compris sur les exercices travaillés ; le parcours postfixe mérite encore de la pratique.
- **Suite :** passe aux exercices 1–2 de la feuille de TD. Tu as indiqué n’avoir aucun point opaque. 5 cartes Anki créées ; révision prévue le **14 décembre à 09:00**.
