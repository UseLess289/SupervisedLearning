---
matiere: "Compilation"
date: 2026-12-13
concepts: ["Compilation des expressions arithmétiques en code 3 adresses","Compilation des instructions de contrôle","Compilation paresseuse des booléens"]
---

> [!quote] YOU

Utilises le skill teach pour continuer les révisions de la matière compilation. Ici, il faudrait réviser un bloc homogène de thématiques pas encore abordées (cf etat.md).

> [!abstract] PI

Avant le nouveau bloc, je réactive la carte FSRS arrivée à échéance sur la compilation des expressions arithmétiques.

> [!success] Quiz — correct ✓
> Quelle traduction compile `z = a / (b - c)` en code 3 adresses, sans réutiliser de registre ?
> Concept du syllabus : Compilation des expressions arithmétiques en code 3 adresses
>
> Contexte :
> Réactivation FSRS avec une expression différente. Respecte l’arbre de l’expression, puis écris le résultat dans `z`. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ri1=a; ri2=b; ri3=c; ri4=ri2-ri3; ri5=ri4/ri1; z=ri5;`
> 2. `ri1=a; ri2=b; ri3=c; ri4=ri3-ri2; ri5=ri1/ri4; z=ri5;`
> 3. `ri1=a; ri2=b; ri3=c; ri4=ri1/ri2; ri5=ri4-ri3; z=ri5;`
> 4. `ri1=a; ri2=b; ri3=c; ri4=ri2-ri3; ri5=ri1/ri4; z=ri5;`
>
> Réponse choisie : 4. `ri1=a; ri2=b; ri3=c; ri4=ri2-ri3; ri5=ri1/ri4; z=ri5;`
> Résultat : correct ✓
> Bonne réponse : 4. `ri1=a; ri2=b; ri3=c; ri4=ri2-ri3; ri5=ri1/ri4; z=ri5;`
> Confiance : sûr
>
> Explication :
> Le sous-arbre droit `b - c` doit être calculé avant la division racine : ses feuilles sont chargées dans `ri2` et `ri3`, puis son résultat est placé dans `ri4`. La division doit conserver l’ordre des fils : `ri1 / ri4`, et non l’inverse. Enfin, le registre résultat de l’expression est copié dans `z`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §2, exercices 1–2 (compilation postfixe et registre résultat de chaque sous-arbre) et §1 (opérations binaires et écriture mémoire).
> ^quiz-956bf0a76c2b012636affadc124ef40727cd3bf3c8ebf7fe2d551e0060932590

> [!abstract] PI

Je retiens le bloc homogène **« flot de contrôle en code 3 adresses »**, avec deux concepts encore `non vu` : **compilation des instructions de contrôle** et **compilation paresseuse des booléens**. Ils s’éclairent mutuellement : les booléens paresseux se compilent naturellement en sauts, et ces sauts pilotent `if`, `while`, etc.

La réactivation précédente est réussie avec confiance « sûr » : le concept **Compilation des expressions arithmétiques en code 3 adresses** passe à `acquis`.

# Probe
## Sondage initial

Je commence par situer ce que tu sais déjà faire avec les branchements, avant d’aborder les schémas de traduction.

> [!warning] Quiz — indisponible
> Dans le code 3 adresses suivant, que se passe-t-il si `rb` vaut `false` ?
> ```c
> l1: if !rb goto l3;
> l2: goto l4;
> ```
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Question de niveau de base sur les primitives de saut. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Réponse : indisponible — quiz correctAnswer is required
> ^quiz-de1fa62ca9be7aa6166519fa798780f301c7c01412f7bee343a4d0e15e280f65

> [!success] Quiz — correct ✓
> Si `rb` vaut `false`, quelle ligne est exécutée juste après `l1: if !rb goto l3;` dans le fragment `l1: if !rb goto l3; l2: goto l4;` ?
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Question de niveau de base sur les primitives de saut. Ajoute dans la note ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. La ligne étiquetée `l3`.
> 2. Aucune autre ligne : le programme s’arrête.
> 3. La ligne étiquetée `l2`.
> 4. La ligne étiquetée `l4`.
>
> Réponse choisie : 1. La ligne étiquetée `l3`.
> Résultat : correct ✓
> Bonne réponse : 1. La ligne étiquetée `l3`.
> Confiance : sûr
>
> Explication :
> Avec `rb = false`, la condition `!rb` vaut `true`, donc le branchement conditionnel saute à `l3`. L’instruction étiquetée `l2` n’est exécutée que si la condition du premier branchement est fausse. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1, « Branchements conditionnels et goto ».
> ^quiz-be10e2f294be2f44326b8f20a04fe3a1bfe9246f7e06b9b37c2942586307d18b

> [!success] Quiz — correct ✓
> En supposant que `rb` contient déjà la valeur de `b`, quel schéma compile `if b then p1 else p2` ?
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Application directe : cherche comment sélectionner exactement une des deux branches. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `if !rb goto lelse; p1; lelse: p2; lend:`
> 2. `if !rb goto lelse; p1; goto lend; lelse: p2; lend:`
> 3. `if rb goto lelse; p1; goto lend; lelse: p2; lend:`
> 4. `lbegin: if !rb goto lend; p1; goto lbegin; lend: p2;`
>
> Réponse choisie : 2. `if !rb goto lelse; p1; goto lend; lelse: p2; lend:`
> Résultat : correct ✓
> Bonne réponse : 2. `if !rb goto lelse; p1; goto lend; lelse: p2; lend:`
> Confiance : sûr
>
> Explication :
> Si `b` est faux, le premier saut court-circuite `p1` et atteint `lelse`, donc `p2`. Si `b` est vrai, l’exécution continue dans `p1`, puis le `goto lend` évite d’exécuter aussi `p2`. Le second saut est donc indispensable au schéma du `if-then-else`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 (branchements conditionnels et `goto`) et §3, exercice 4 (schémas de traduction des instructions de contrôle).
> ^quiz-4069865a28d91131bec34fd1438f52b8d35b288e3f40510607d3011f2b3c5dc7

> [!success] Quiz — correct ✓
> Quel schéma compile `while b do p1`, en supposant que le code de test de `b` est placé juste après `ltest` ?
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Le fragment ci-dessous est abstrait : `test(b)` représente le code qui calcule `rb`. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ltest: test(b); if !rb goto lend; p1; lend:`
> 2. `ltest: p1; test(b); if rb goto ltest; lend:`
> 3. `ltest: test(b); if !rb goto lend; p1; goto ltest; lend:`
> 4. `ltest: test(b); if rb goto lend; p1; goto ltest; lend:`
>
> Réponse choisie : 3. `ltest: test(b); if !rb goto lend; p1; goto ltest; lend:`
> Résultat : correct ✓
> Bonne réponse : 3. `ltest: test(b); if !rb goto lend; p1; goto ltest; lend:`
> Confiance : sûr
>
> Explication :
> Dans un `while`, le test est effectué **avant chaque exécution du corps**, y compris la première. Si `b` est faux, on sort vers `lend` ; sinon, on exécute `p1`, puis `goto ltest` ramène au test pour décider de l’itération suivante. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §3, exercice 4 (`while (x < 100) do ...`) et §1 (branchements conditionnels et `goto`).
> ^quiz-1e9fdcb111b10a24b117318a5e2f6715c7862802b6733c6a80d24935ba1d0f5c

> [!success] Quiz — correct ✓
> Quel schéma compile `do p1 until b`, où le corps est exécuté jusqu’à ce que `b` devienne vrai ?
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Variante de boucle avec test terminal. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ltest: test(b); if !rb goto lend; p1; goto ltest; lend:`
> 2. `lbody: p1; test(b); if rb goto lbody;`
> 3. `ltest: test(b); if rb goto lend; p1; goto ltest; lend:`
> 4. `lbody: p1; test(b); if !rb goto lbody;`
>
> Réponse choisie : 4. `lbody: p1; test(b); if !rb goto lbody;`
> Résultat : correct ✓
> Bonne réponse : 4. `lbody: p1; test(b); if !rb goto lbody;`
> Confiance : sûr
>
> Explication :
> Dans `do p1 until b`, le corps `p1` est exécuté une première fois avant le test. Ensuite, si `b` est faux, il faut revenir à `lbody` pour répéter le corps ; si `b` est vrai, l’exécution continue après le test. La condition de retour est donc `!rb`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §3, exercice 4 (`do ... until ...`) et §1 (branchements conditionnels et `goto`).
> ^quiz-b2c5dbf2767eea44f86d8d55b6607ceedf6710cd185a6f1081afecc55a3c04ed

> [!abstract] PI

## Sondage avancé

Les schémas de contrôle de base sont déjà solides : `if-then-else`, `while` et `do-until` ont été reconnus sans hésitation. Je déplace maintenant le sondage vers le point de jonction du bloc : **comment compiler une condition composée sans évaluer inutilement son second opérande**.

> [!failure] Quiz — incorrect ✗
> Dans la sémantique paresseuse du cours, que vaut `false ∧ ⊥`, où `⊥` représente une évaluation indéfinie ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Question de base sur la sémantique, avant les schémas de code. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. La valeur dépend de `⊥`.
> 2. `false`
> 3. `⊥`
> 4. `true`
>
> Réponse choisie : 3. `⊥`
> Résultat : incorrect ✗
> Bonne réponse : 2. `false`
> Confiance : hésitant
>
> Explication :
> Dans une conjonction paresseuse, si le premier opérande est faux, le second n’est pas évalué. Le résultat est donc `false` sans jamais provoquer l’évaluation indéfinie représentée par `⊥`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principes 1–2 et exemple explicite `false ∧ ⊥ = false`.
> ^quiz-edb195e0d610ce075abd22aba34027d0ec121df001c580114bf3fecd743f28b7

> [!success] Quiz — correct ✓
> Toujours avec `⊥` pour une évaluation indéfinie, que vaut `true ∨ ⊥` dans cette même sémantique paresseuse ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Cette question vérifie si la règle de court-circuit dépend bien de l’opérateur et du premier opérande. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. La valeur dépend de `⊥`.
> 2. `false`
> 3. `true`
> 4. `⊥`
>
> Réponse choisie : 3. `true`
> Résultat : correct ✓
> Bonne réponse : 3. `true`
> Confiance : sûr
>
> Explication :
> Dans une disjonction paresseuse, un premier opérande vrai suffit à déterminer le résultat : le second n’est pas évalué. Ainsi `true ∨ ⊥` vaut `true`, de manière symétrique à `false ∧ ⊥ = false`. En revanche, `⊥` se propage si le premier opérande ne suffit pas à décider, comme dans `true ∧ ⊥` ou `false ∨ ⊥`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principes 1–2 et exercice 7 (tables de vérité paresseuses).
> ^quiz-8cd19800bdf41afc73ea601b930dfdf196ca295633558824440968e35542c986

> [!failure] Quiz — incorrect ✗
> Les registres `rb1` et `rb2` contiennent déjà les valeurs de `b1` et `b2`. Quel code compile `b1 && b2` en sautant vers `lt` si l’expression est vraie et vers `lf` sinon ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Le test de `rb2` représente ici l’évaluation du second opérande : il ne doit pas être atteint si `rb1` est faux. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `if !rb1 goto lf; if rb2 goto lt; goto lf;`
> 2. `if rb1 goto lt; if rb2 goto lt; goto lf;`
> 3. `if rb1 goto lf; if !rb2 goto lf; goto lt;`
> 4. `if !rb1 goto lf; if rb2 goto lf; goto lt;`
>
> Réponse choisie : 2. `if rb1 goto lt; if rb2 goto lt; goto lf;`
> Résultat : incorrect ✗
> Bonne réponse : 1. `if !rb1 goto lf; if rb2 goto lt; goto lf;`
> Confiance : sûr
>
> Explication :
> Pour une conjonction, `b1 = false` suffit à conclure : on saute directement vers `lf`, sans tester `b2`. Si `b1` est vrai, il faut évaluer `b2` : vrai envoie vers `lt`, faux vers `lf`. Ce code est une instance du triplet `(p, lt, lf)` présenté dans le cours. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, compilation par triplet `(p, lt, lf)` et exercice 9, question 3(b) (conjonction).
> ^quiz-32e7005ec0bd9d8d3d12c2dc89394dfddceebdd68935d61f86943ddc6c9bf887

> [!success] Quiz — correct ✓
> Si `b1` vaut `true`, que peut-on conclure sur `b1 && b2` sans connaître `b2` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Sondage ciblé pour distinguer une difficulté de table de vérité d’une difficulté de traduction en sauts. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Le résultat est nécessairement `⊥`.
> 2. Le résultat est nécessairement `false`.
> 3. Le résultat est nécessairement `true`.
> 4. Le résultat dépend de `b2`.
>
> Réponse choisie : 4. Le résultat dépend de `b2`.
> Résultat : correct ✓
> Bonne réponse : 4. Le résultat dépend de `b2`.
> Confiance : sûr
>
> Explication :
> Avec `b1 = true`, la conjonction se simplifie en `b2` : elle est vraie si `b2` est vrai et fausse sinon. Le premier opérande vrai ne permet donc pas de conclure ; il impose au contraire l’évaluation du second. C’est exactement pourquoi le schéma de sauts ne doit pas aller directement vers `lt` après `rb1 = true`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principe 1 et exercice 9, question 3(b).
> ^quiz-8ac5253ee9ac126c743b39467d548ef3fff2f8e588650e477c35abe516f32611

> [!success] Quiz — correct ✓
> Avec les mêmes conventions `lt` et `lf`, quel code compile cette fois `b1 || b2` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Question voisine de la précédente, pour vérifier si la difficulté porte sur tout le code à sauts ou spécifiquement sur `&&`. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `if rb1 goto lt; if rb2 goto lt; goto lf;`
> 2. `if !rb1 goto lt; if rb2 goto lt; goto lf;`
> 3. `if rb1 goto lf; if rb2 goto lt; goto lf;`
> 4. `if rb1 goto lt; if !rb2 goto lt; goto lf;`
>
> Réponse choisie : 1. `if rb1 goto lt; if rb2 goto lt; goto lf;`
> Résultat : correct ✓
> Bonne réponse : 1. `if rb1 goto lt; if rb2 goto lt; goto lf;`
> Confiance : sûr
>
> Explication :
> Pour une disjonction, `b1 = true` suffit à conclure : on saute directement vers `lt`, sans tester `b2`. Si `b1` est faux, le résultat dépend de `b2` : vrai envoie vers `lt`, faux vers `lf`. Le schéma diffère donc de celui de la conjonction par la valeur du premier opérande qui permet de conclure. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principe 2 et exercice 9, question 3(c) (disjonction).
> ^quiz-5a8b99f063e762736a52f13770d98a42dbfa39cde92d35a15b630222af508ec0

> [!success] Quiz — correct ✓
> Une expression `b` est compilée par le triplet `(p, lt, lf)` : le programme `p` saute vers `lt` si `b` est vrai et vers `lf` sinon. Quel triplet compile `!b` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Question sur la composition des triplets de compilation. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `(!p, lt, lf)`
> 2. `(p, lt, lt)`
> 3. `(p, lf, lt)`
> 4. `(p, lt, lf)`
>
> Réponse choisie : 3. `(p, lf, lt)`
> Résultat : correct ✓
> Bonne réponse : 3. `(p, lf, lt)`
> Confiance : sûr
>
> Explication :
> Le programme `p` distingue déjà les deux cas ; seule leur interprétation change pour la négation. Les anciennes sorties « vrai » et « faux » deviennent respectivement les sorties « faux » et « vrai » de `!b`. Il suffit donc d’échanger les labels, sans ajouter de code. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercice 9, question 3(a) (négation d’un triplet `(p, lt, lf)`).
> ^quiz-1baf88e14bad4839989de33f6c1de26f9294091a7f17e8c7f1e54f7dc405fb14

> [!abstract] PI

## Objectif de l’apprenant

Le diagnostic situe maintenant la frontière : les schémas de contrôle simples, la disjonction paresseuse et la négation par échange de labels sont reconnus. La difficulté ciblée est la **construction du code à sauts pour la conjonction** : le premier opérande vrai ne permet pas encore de conclure, donc il faut continuer vers le second plutôt que sauter vers `lt`.

> [!question] Question
> Pour ce bloc, quel objectif veux-tu privilégier ?
>
> 1. Savoir construire et justifier les schémas (Recommended)
> 2. Savoir exécuter les exercices du TD
> 3. Faire une révision rapide

> [!example] Answer
> 1. Savoir construire et justifier les schémas (Recommended)

> [!abstract] PI

## Vérification du raisonnement

Un contrôle libre supplémentaire n’est pas nécessaire ici : les réponses successives ont déjà distingué la cause de l’erreur. La table de vérité de la conjonction est comprise ; c’est sa **traduction en destinations de saut** qui doit être reconstruite. Je vais donc centrer le plan sur cette construction motivée, puis sur sa composition avec les contrôles.

> [!abstract] PI

Je vérifie maintenant la carte de dépendances et les questions de composition avancées avant de te proposer le plan.

> [!abstract] PI

Le premier agent de vérification a rencontré une erreur de modèle. Je l’ai relancé avec le modèle courant ; j’attends sa réponse avant de présenter le plan.

> [!abstract] PI

Le repérage est vérifié. Avant de figer le plan, je teste un dernier niveau : **composer une conjonction paresseuse avec une boucle**, plutôt que reconnaître chaque schéma isolément.

> [!success] Quiz — correct ✓
> On note `J(b,t,f)` un code qui saute vers `t` si `b` est vrai et vers `f` sinon. Quel schéma compose correctement la conjonction et la boucle dans `while (b1 && b2) do P` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Sondage web de composition, vérifié avec les notes Cornell ; il reste dans le périmètre du TD. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `ltest: J(b1,lbody,lend); lbody: J(b2,lbody,lend); P; goto ltest; lend:`
> 2. `ltest: J(b1,lsecond,lend); lsecond: J(b2,lbody,lend); lbody: P; goto ltest; lend:`
> 3. `ltest: J(b1,lsecond,lbody); lsecond: J(b2,lbody,lend); lbody: P; goto ltest; lend:`
> 4. `ltest: J(b1,lsecond,lend); lsecond: J(b2,lbody,lend); lbody: P; goto lsecond; lend:`
>
> Réponse choisie : 2. `ltest: J(b1,lsecond,lend); lsecond: J(b2,lbody,lend); lbody: P; goto ltest; lend:`
> Résultat : correct ✓
> Bonne réponse : 2. `ltest: J(b1,lsecond,lend); lsecond: J(b2,lbody,lend); lbody: P; goto ltest; lend:`
> Confiance : sûr
>
> Explication :
> À chaque itération, `b1` est testé en premier. Faux, il fait sortir vers `lend` sans évaluer `b2` ; vrai, il conduit à `lsecond`, car le résultat reste indéterminé. Le second test envoie vers `lbody` seulement si `b2` est vrai, sinon vers `lend`. Après `P`, il faut revenir à `ltest` pour réévaluer toute la condition. Source cours : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercices 8–9. Vérification externe du sondage : Cornell CS 4120, *Translation: Booleans and control flow*, règles `AND` et `while`, https://courses.cs.cornell.edu/courses/cs4120/2023sp/notes/translation/index.html.
> ^quiz-9ed1ae7cb379243c3d69621428dc61af643db8161bc9e9c3c2a74810ed5d2215

> [!abstract] PI

# Plan

## Approche

Ton objectif est de **construire et justifier** les schémas, non de les réciter. Le sondage montre que tu maîtrises déjà les contrôles simples et que tu sais reconnaître une composition correcte après correction. Le point à verrouiller est donc le raisonnement qui la produit :

> Après le premier opérande, le résultat est-il **déjà décidé** ou **encore indéterminé** ?

Nous partirons de cette question pour construire le code à sauts, au lieu de mémoriser séparément les règles de `!`, `&&` et `||`.

Quatre nœuds sont prévus :

1. **Une condition comme deux destinations** : définir $J(b,t,f)$ à partir des `goto` et labels du code 3 adresses.
2. **La paresse comme décision locale** : construire les schémas de conjonction, disjonction et négation ; traiter explicitement ton erreur sur $b_1=\mathrm{true}$ dans une conjonction.
3. **Les contrôles comme consommateurs de ces destinations** : retrouver `if`, `if-else`, `while`, `repeat-while` et `do-until`.
4. **Composition et justification par traces** : produire un schéma composé et vérifier quelles évaluations sont réellement effectuées ou élidées.

Cela couvre exactement [[syllabus#Compilation paresseuse des booléens|Compilation paresseuse des booléens]] et [[syllabus#Compilation des instructions de contrôle|Compilation des instructions de contrôle]], à partir du TD Feuille 1, §3 et §5. Les apports web servent uniquement à vérifier les sondages, pas à élargir le programme.

## Carte de dépendances

```mermaid
graph TD
    A["Tests, goto et labels<br/>en code 3 adresses"] --> B["J(b,t,f)<br/>deux destinations"]
    C["Paresse : évaluer à droite<br/>seulement si nécessaire"] --> D["Résultat décidé<br/>ou indéterminé ?"]
    B --> D
    D --> E["Construire !, ∧ et ∨"]
    B --> F["Construire if et les boucles"]
    E --> G["Composer booléens et contrôles"]
    F --> G
    G --> H["Justifier par des traces<br/>et les évaluations élidées"]
```

Chaque nœud comportera une courte motivation, une construction guidée, le lien avec les nœuds précédents et une vérification par quiz.

> [!question] Question
> Valides-tu ce plan pour commencer l’enseignement ?
>
> 1. Oui, commencer (Recommended)
> 2. Modifier le périmètre ou l’ordre

> [!example] Answer
> 1. Oui, commencer (Recommended)

> [!abstract] PI

# Enseignement

## Nœud 1 — Une condition comme deux destinations

### Motivation

Dans le langage source, `if`, `while` ou une expression booléenne composée décrivent un contrôle structuré. Mais le code 3 adresses du TD ne connaît que des **tests**, des **`goto`** et des **labels**.

Pour traduire une condition, il faut donc répondre à deux questions :

- où aller si elle est vraie ?
- où aller si elle est fausse ?

### Établissement

**Vérité fondamentale : toute condition compilée pour un contrôle a deux destinations possibles.**

On note $J(b,t,f)$ le programme qui :

1. évalue ce qui est nécessaire dans $b$ ;
2. saute vers le label $t$ si $b$ est vrai ;
3. saute vers le label $f$ si $b$ est faux.

Ce $J$ n’est pas une nouvelle instruction du langage cible : c’est une notation pour le programme $p$ du triplet $(p,t,f)$ utilisé dans le TD.

Pour les booléens de base :

```c
J(true, t, f)  ≡  goto t;
J(false, t, f) ≡  goto f;
```

Pour une variable booléenne `x` :

```c
J(x, t, f)  ≡  rb = x;
               if rb goto t;
               goto f;
```

Le dernier `goto f` est nécessaire : si le branchement conditionnel n’est pas pris, l’exécution doit tout de même atteindre la destination « faux ».

### Lien

Cette définition transforme le problème. Compiler une condition ne signifie plus nécessairement **fabriquer un registre contenant `true` ou `false`**, mais **relier ses deux issues aux bons labels**.

Les opérateurs booléens vont construire $J$ en choisissant ces labels ; les instructions `if` et les boucles vont ensuite fournir les destinations finales.

### Vérification

> [!success] Quiz — correct ✓
> Quel programme développe correctement `J(x, lt, lf)` pour une variable booléenne `x` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Vérification du nœud 1. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `rb=x; if rb goto lt; goto lt;`
> 2. `rb=x; if rb goto lt; goto lf;`
> 3. `rb=x; if !rb goto lt; goto lf;`
> 4. `rb=x; if rb goto lf; goto lf;`
>
> Réponse choisie : 2. `rb=x; if rb goto lt; goto lf;`
> Résultat : correct ✓
> Bonne réponse : 2. `rb=x; if rb goto lt; goto lf;`
> Confiance : sûr
>
> Explication :
> Il faut d’abord lire la variable dans un registre booléen. Si le registre est vrai, le branchement conditionnel atteint `lt` ; sinon, l’instruction suivante `goto lf` atteint la sortie fausse. Le second saut garantit donc que les deux issues sont bien reliées. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §1 (« Lecture et écriture mémoire », « Branchements conditionnels et goto ») et §5, exercice 9, question 2 (compilation d’une variable booléenne).
> ^quiz-c777403ad10351483e9cf78c52401ff6896aa79d7a86330f4635656eff2fad30

> [!abstract] PI

## Nœud 2 — La paresse comme décision locale

### Motivation

Une expression comme $b_1 \wedge b_2$ ne peut pas être compilée en évaluant systématiquement ses deux opérandes : $b_2$ peut provoquer une erreur ou ne pas terminer, ce que le cours représente par $\bot$.

Il faut donc construire le code dans l’ordre du programmeur :

> **On évalue d’abord la gauche. On n’évalue la droite que si la gauche n’a pas encore décidé du résultat.**

Cette règle doit suffire à retrouver les schémas, sans mémoriser trois recettes indépendantes.

### Établissement

Commençons par la conjonction, là où le sondage a révélé l’erreur. Supposons que :

- $t$ et $f$ sont les destinations finales de toute la conjonction ;
- `lsecond` est le label qui introduit le code de $b_2$.

La première question n’est donc pas « quel est tout le code ? », mais : **quelles destinations donner à $b_1$ ?**

> [!success] Quiz — correct ✓
> Pour construire `J(b1 && b2, t, f)`, quel appel faut-il émettre pour le premier opérande ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Construction guidée du nœud 2. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `J(b1, lsecond, f)`
> 2. `J(b1, t, f)`
> 3. `J(b1, f, lsecond)`
> 4. `J(b1, t, lsecond)`
>
> Réponse choisie : 1. `J(b1, lsecond, f)`
> Résultat : correct ✓
> Bonne réponse : 1. `J(b1, lsecond, f)`
> Confiance : sûr
>
> Explication :
> Si `b1` est faux, la conjonction est décidée : sa sortie est directement `f`, sans évaluer `b2`. Si `b1` est vrai, le résultat reste indéterminé : il faut continuer à `lsecond`, où commence l’évaluation de `b2`. Le bon appel est donc `J(b1,lsecond,f)`. Sauter vers `t` après `b1 = true` reviendrait à déclarer toute la conjonction vraie avant de connaître `b2`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principe 1 et exercice 9, question 3(b).
> ^quiz-696c70f4c989cb59634142723dff05bf53f3aa3224396657fa3515eea464e439

> [!abstract] PI

Exact. **$b_1=\mathrm{true}$ n’est pas une sortie de la conjonction : c’est une continuation vers $b_2$.**

Une fois arrivé à `lsecond`, toute la conjonction a la même valeur que $b_2$. On obtient donc :

```text
J(b1 ∧ b2,t,f)  ≡  J(b1,lsecond,f)
lsecond:           J(b2,t,f)
```

Le label frais `lsecond` signifie précisément : **« le résultat n’était pas encore décidé ; évaluer maintenant le second opérande »**.

La même question construit la disjonction :

- si $b_1$ est vrai, le résultat est décidé : aller à $t$ ;
- si $b_1$ est faux, le résultat dépend de $b_2$ : aller à `lsecond`.

```text
J(b1 ∨ b2,t,f)  ≡  J(b1,t,lsecond)
lsecond:           J(b2,t,f)
```

Enfin, la négation ne demande aucun nouveau calcul : elle échange simplement l’interprétation des deux sorties.

```text
J(!b,t,f)  ≡  J(b,f,t)
```

Chaque occurrence composée utilise ses propres labels frais. On ne réordonne pas $b_1$ et $b_2$ : le TD exige de conserver les accès aux variables du programme dans le même ordre.

### Lien

Les trois règles ne sont donc pas trois faits isolés. Elles viennent toutes du même branchement :

- **résultat décidé** → sortir directement vers le label du parent ;
- **résultat indéterminé** → continuer vers un label frais qui introduit la droite ;
- **négation** → échanger les interprétations « vrai » et « faux ».

### Vérification

> [!failure] Quiz — incorrect ✗
> Quel schéma compile `J((!b1) && b2, t, f)` en appliquant d’abord la négation, puis la conjonction ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Vérification du nœud 2 : composition de deux règles, sans registre booléen résultat. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `J(b1,f,lsecond); lsecond: J(b2,f,t)`
> 2. `J(b1,t,lsecond); lsecond: J(b2,t,f)`
> 3. `J(b1,lsecond,f); lsecond: J(b2,t,f)`
> 4. `J(b1,f,lsecond); lsecond: J(b2,t,f)`
>
> Réponse choisie : 2. `J(b1,t,lsecond); lsecond: J(b2,t,f)`
> Résultat : incorrect ✗
> Bonne réponse : 4. `J(b1,f,lsecond); lsecond: J(b2,t,f)`
> Confiance : sûr
>
> Explication :
> Pour `(!b1) && b2`, si `b1` est vrai, alors `!b1` est faux et toute la conjonction saute vers `f`. Si `b1` est faux, alors `!b1` est vrai : le résultat reste indéterminé et l’on continue à `lsecond` pour évaluer `b2`. Le premier appel est donc `J(b1,f,lsecond)`, obtenu en échangeant les sorties pour la négation puis en les reliant à la conjonction. Le second opérande n’est pas nié : il conserve `J(b2,t,f)`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercice 9, questions 3(a) et 3(b).
> ^quiz-c1679efd9228b2eccb55d4fe8736ddfee1253e4332d371f67199836ea4eb9375

> [!abstract] PI

Le schéma choisi, `J(b1,t,lsecond)`, est celui d’une **disjonction** : dès que $b_1$ est vrai, il envoie vers $t$. Or, dans $(!b_1)\wedge b_2$, ce cas donne $!b_1=\mathrm{false}$, donc toute l’expression doit aller vers $f$.

La composition devient plus sûre si on la fait **du dehors vers l’intérieur**, en deux étapes.

Posons d’abord $A=!b_1$. La règle extérieure est une conjonction :

```text
J(A && b2,t,f)  ≡  J(A,lsecond,f)
lsecond:           J(b2,t,f)
```

Ensuite seulement, on développe $A=!b_1$ en échangeant les deux destinations :

$$J(!b_1,u,v) \equiv J(b_1,v,u)$$

Avec $u=\text{lsecond}$ et $v=f$ :

```text
J(A,lsecond,f)  ≡  J(!b1,lsecond,f)
                ≡  J(b1,f,lsecond)
```

Le point important est donc : **la conjonction fixe d’abord les destinations de $A$ ; la négation les échange ensuite**. On ne choisit pas les labels en regardant seulement le $b_1$ intérieur.

Vérifions le cas qui distingue précisément ces schémas.

> [!success] Quiz — correct ✓
> Dans `J((!b1) && b2, t, f)`, quelle destination doit être atteinte directement lorsque `b1 = true`, sans évaluer `b2` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Correction ciblée du nœud 2 : raisonne d’abord sur la valeur de `!b1`, puis sur la conjonction. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Le label `lsecond`.
> 2. La destination `t`.
> 3. La destination `f`.
> 4. La destination dépend de `b2`.
>
> Réponse choisie : 3. La destination `f`.
> Résultat : correct ✓
> Bonne réponse : 3. La destination `f`.
> Confiance : sûr
>
> Explication :
> Si `b1 = true`, alors `!b1 = false`. Une conjonction dont le premier opérande est faux est entièrement décidée : elle est fausse et le second opérande n’est pas évalué. La destination directe est donc `f`. Cela impose au développement de `b1` d’avoir `f` comme destination « vrai », ce qui est bien le cas dans `J(b1,f,lsecond)`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principe 1 et exercice 9, questions 3(a)–(b).
> ^quiz-d1b9e865e8f25d66047a792e7660c6ef41bf4d1d0f49cc41d8522aeccc637c3c

> [!abstract] PI

Le cas décisif est maintenant correct : $b_1=\mathrm{true}$ rend $!b_1$ faux et impose la sortie $f$. Vérifions la construction complète sur une négation placée dans l’autre opérande, pour ne pas dépendre du seul exemple précédent.

> [!success] Quiz — correct ✓
> Quel schéma compile `J(b1 && (!b2), t, f)` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Seconde vérification du nœud 2, avec une structure différente. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `J(b1,t,lsecond); lsecond: J(b2,f,t)`
> 2. `J(b1,f,lsecond); lsecond: J(b2,f,t)`
> 3. `J(b1,lsecond,f); lsecond: J(b2,f,t)`
> 4. `J(b1,lsecond,f); lsecond: J(b2,t,f)`
>
> Réponse choisie : 3. `J(b1,lsecond,f); lsecond: J(b2,f,t)`
> Résultat : correct ✓
> Bonne réponse : 3. `J(b1,lsecond,f); lsecond: J(b2,f,t)`
> Confiance : sûr
>
> Explication :
> La conjonction extérieure impose d’abord `J(b1,lsecond,f)` : si `b1` est faux, on sort vers `f` ; sinon, on évalue le second opérande. À `lsecond`, l’expression restante est `!b2`. Elle doit aller vers `t` si elle est vraie, donc si `b2` est faux, et vers `f` si `b2` est vrai. On échange ainsi les destinations de `b2` : `J(b2,f,t)`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercice 9, questions 3(a)–(b).
> ^quiz-392acf5cba376aaa66ca823744b7bbc6fd5e95f68d8b3dd0f29b670e769dd79d

> [!abstract] PI

## Nœud 3 — Les contrôles comme consommateurs de destinations

### Motivation

Les règles précédentes produisent encore des appels abstraits $J(b,t,f)$. Pour obtenir un programme complet, il faut décider ce que représentent $t$ et $f$ dans chaque instruction de contrôle :

- le début d’une branche ;
- la sortie de l’instruction ;
- ou le retour au début d’un test.

### Établissement

Pour `if b then P`, une condition vraie conduit au corps et une condition fausse à la suite :

```text
J(b,lthen,lend)
lthen: P
lend:
```

Pour `if b then P else Q`, les deux sorties conduisent aux deux branches. Après $P$, il faut explicitement éviter $Q$ :

```text
J(b,lthen,lelse)
lthen: P
       goto lend
lelse: Q
lend:
```

Pour `while b do P`, le test précède le corps. La sortie vraie va au corps, la sortie fausse à la suite, et le corps ramène au test :

```text
ltest: J(b,lbody,lend)
lbody: P
       goto ltest
lend:
```

Les deux boucles à test terminal exécutent d’abord $P$. Elles ne diffèrent que par la valeur qui provoque le retour :

```text
repeat P while b          do P until b

lbody: P                  lbody: P
       J(b,lbody,lend)           J(b,lend,lbody)
lend:                     lend:
```

- `repeat-while` recommence si $b$ est **vrai** ;
- `do-until` recommence si $b$ est **faux**.

### Lien

Le contrôle ne change pas la compilation interne du booléen : il **fournit les destinations finales**. Par exemple, dans un `while`, remplacer `lbody` et `lend` dans $J(b,\text{lbody},\text{lend})$ suffit à brancher n’importe quelle expression $b$, même composée, sur la boucle.

### Vérification

> [!success] Quiz — correct ✓
> Quel schéma compile `repeat P while b` en utilisant la notation `J(b,t,f)` ?
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Vérification du nœud 3. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `lbody: P; J(b,lend,lbody); lend:`
> 2. `J(b,lbody,lend); lbody: P; goto lend; lend:`
> 3. `ltest: J(b,lbody,lend); lbody: P; goto ltest; lend:`
> 4. `lbody: P; J(b,lbody,lend); lend:`
>
> Réponse choisie : 4. `lbody: P; J(b,lbody,lend); lend:`
> Résultat : correct ✓
> Bonne réponse : 4. `lbody: P; J(b,lbody,lend); lend:`
> Confiance : sûr
>
> Explication :
> Le corps `P` est exécuté avant le premier test. Ensuite, `repeat-while` recommence lorsque `b` est vrai : la destination vraie de `J` doit donc être `lbody`. Si `b` est faux, la boucle se termine et la destination est `lend`. Le schéma de `do-until` échange précisément ces deux destinations. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §3, exercice 4 (`repeat ... while ...`) et §5, exercice 8 (connexion des booléens aux flots de contrôle).
> ^quiz-1d9b8ebc0751c9cfb9080d7568b73cd66d0a54c8059f6706e0eef7079cfa616d

> [!abstract] PI

## Nœud 4 — Composer, puis justifier par des traces

### Motivation

Un schéma composé peut sembler plausible tout en étant faux : c’est exactement ce qui s’est passé lorsque $b_1=\mathrm{true}$ a été relié prématurément à la sortie « vrai ».

La vérification ne doit donc pas consister à regarder si le code « ressemble » au bon schéma. Elle doit suivre les **cas décisifs** et vérifier :

1. la destination atteinte ;
2. les opérandes effectivement évalués ;
3. les opérandes explicitement élidés.

### Établissement

Prenons :

```text
if (b1 ∨ !b2) then P else Q
```

On construit **du dehors vers l’intérieur**.

**1. Le contrôle fournit les destinations.** Une condition vraie va à `lthen`, une condition fausse à `lelse` :

```text
J(b1 ∨ !b2,lthen,lelse)
```

**2. La disjonction introduit la continuation.** Si $b_1$ est vrai, on va directement à `lthen`. Sinon, il faut évaluer $!b_2$ à `lneg` :

```text
J(b1,lthen,lneg)
lneg: J(!b2,lthen,lelse)
```

**3. La négation échange les destinations du second booléen.**

```text
lneg: J(b2,lelse,lthen)
```

**4. On ajoute les branches du `if`.**

```text
       J(b1,lthen,lneg)
lneg:  J(b2,lelse,lthen)
lthen: P
       goto lend
lelse: Q
lend:
```

Les traces justifient le code :

| $b_1$ | $b_2$ | Trace | $b_2$ évalué ? |
|---|---|---|---|
| vrai | quelconque | directement `lthen`, puis $P$ | non |
| faux | vrai | `lneg`, puis `lelse`, puis $Q$ | oui |
| faux | faux | `lneg`, puis `lthen`, puis $P$ | oui |

Le premier cas vérifie la paresse ; les deux autres vérifient l’échange de labels dû à la négation.

### Lien

Il n’y a pas de « grande recette » pour chaque expression complète. Le code est obtenu par **substitution locale des destinations** :

- le contrôle fixe les destinations extérieures ;
- chaque opérateur booléen transmet ou échange ces destinations ;
- les labels frais relient les évaluations encore nécessaires ;
- les traces vérifient que ces connexions respectent la sémantique.

### Vérification

> [!success] Quiz — correct ✓
> Quel schéma compile `do P until (b1 && b2)` ?
> Concept du syllabus : Compilation des instructions de contrôle
>
> Contexte :
> Vérification finale du nœud 4. Pour chaque option, trace mentalement `b1=false`, puis `b1=true` avec `b2=false` ou `true`. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `lbody: P; J(b1,lsecond,lbody); lsecond: J(b2,lend,lbody); lend:`
> 2. `lbody: P; J(b1,lsecond,lend); lsecond: J(b2,lend,lbody); lend:`
> 3. `ltest: J(b1,lsecond,lend); lsecond: J(b2,lbody,lend); lbody: P; goto ltest; lend:`
> 4. `lbody: P; J(b1,lsecond,lbody); lsecond: J(b2,lbody,lend); lend:`
>
> Réponse choisie : 1. `lbody: P; J(b1,lsecond,lbody); lsecond: J(b2,lend,lbody); lend:`
> Résultat : correct ✓
> Bonne réponse : 1. `lbody: P; J(b1,lsecond,lbody); lsecond: J(b2,lend,lbody); lend:`
> Confiance : sûr
>
> Explication :
> Le corps `P` est exécuté avant le test. Si `b1` est faux, la conjonction est fausse : la condition d’arrêt n’est pas atteinte, donc on revient directement à `lbody` sans évaluer `b2`. Si `b1` est vrai, on continue à `lsecond`. Alors `b2 = true` rend la conjonction vraie et fait sortir vers `lend`, tandis que `b2 = false` fait recommencer à `lbody`. Les traces `(false,⊥)`, `(true,false)` et `(true,true)` distinguent ainsi les trois comportements. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercices 8–9 ; §3, exercice 4 pour `do ... until ...`.
> ^quiz-9ff8205cb501f80ed08a9d98908cbaf17ba90b33629ec7884f6eff1b34c8d58c

> [!abstract] PI

Les quatre nœuds sont terminés. La composition finale `do P until (b1 && b2)` est correcte, y compris les destinations de reprise et de sortie.

> [!question] Question
> Quels thèmes ou concepts restent encore opaques pour toi, même seulement partiellement ? Cite-les tous librement ; si aucun ne te semble opaque, dis-le simplement.

> [!example] Answer
> aucun, dis moi quels exo de td je devrais faire pour vérifier

> [!abstract] PI

Pour vérifier ce bloc dans le TD, fais dans cet ordre :

1. **Feuille 1, exercice 9** — le plus important pour toi : construis les booléens de base, puis $!b$, $b_1\wedge b_2$ et $b_1\vee b_2$ avec des triplets $(p,l_t,l_f)$. Ajoute les deux cas composés $(!b_1)\wedge b_2$ et $b_1\wedge(!b_2)$.
2. **Exercice 8** — branche ces booléens sur `if`, `if-else`, `while` et `do-until`, sans réécrire leur compilation interne.
3. **Exercice 4** — produis le code 3 adresses concret des cinq instructions. Vérifie surtout la différence entre `repeat-while` et `do-until`.
4. **Exercice 7** — refais les tables avec $\bot$, en comparant notamment $false\wedge\bot$ à $\bot\wedge false$ : la paresse est asymétrique.

Pour une vérification complète, termine avec `do P until (b1 && b2)` et `if (b1 || !b2) then P else Q`, puis trace les cas où le second opérande doit être élidé.

> [!abstract] PI

Trois cartes sur les erreurs corrigées pendant la séance sont devenues dues. Je les réactive rapidement avec des contextes différents avant de clôturer.

> [!success] Quiz — correct ✓
> Avec `x = 0`, que vaut l’expression paresseuse `false && (1/x > 0)` dans la sémantique du cours ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Réactivation FSRS de l’erreur sur la propagation de `⊥`, dans un contexte concret différent. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `⊥`, après division par zéro.
> 2. `false`, sans division par zéro.
> 3. La valeur dépend du matériel.
> 4. `true`, sans division par zéro.
>
> Réponse choisie : 2. `false`, sans division par zéro.
> Résultat : correct ✓
> Bonne réponse : 2. `false`, sans division par zéro.
> Confiance : sûr
>
> Explication :
> Le premier opérande `false` décide entièrement la conjonction. Le second opérande, dont l’évaluation provoquerait une division par zéro et serait donc représentée par `⊥`, n’est jamais évalué. Le résultat est donc `false`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, principe 1, exemple `false ∧ ⊥ = false` et note de bas de page sur `⊥`.
> ^quiz-359bbf6c54073ed648038bc7f4e7614f2df9453e0fdf517d4896330752f8539e

> [!success] Quiz — correct ✓
> Pour compiler `if (a && b) then P else Q`, quel appel faut-il donner au premier opérande `a`, sachant que `lsecond` introduit le test de `b` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Réactivation FSRS de l’erreur de saut prématuré dans une conjonction, avec un `if` comme nouveau contexte. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `J(a,lthen,lsecond)`
> 2. `J(a,lthen,lelse)`
> 3. `J(a,lsecond,lelse)`
> 4. `J(a,lelse,lsecond)`
>
> Réponse choisie : 3. `J(a,lsecond,lelse)`
> Résultat : correct ✓
> Bonne réponse : 3. `J(a,lsecond,lelse)`
> Confiance : sûr
>
> Explication :
> Si `a` est faux, la condition du `if` est nécessairement fausse : on atteint `lelse` sans évaluer `b`. Si `a` est vrai, la condition reste indéterminée et dépend de `b` : on continue donc à `lsecond`. Le premier appel est `J(a,lsecond,lelse)` ; ensuite, `lsecond: J(b,lthen,lelse)` termine la sélection de branche. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercices 8–9, composition du triplet de la conjonction avec `if-then-else`.
> ^quiz-4a4548e86ed527758c1ec32326553d968cc77fa88a23da568b70a59f2837f7f7

> [!success] Quiz — correct ✓
> Dans `if ((!a) && b) then P else Q`, quel code de condition conduit correctement à `lthen` ou `lelse`, avec `lsecond` pour introduire `b` ?
> Concept du syllabus : Compilation paresseuse des booléens
>
> Contexte :
> Réactivation FSRS de la composition négation-conjonction, dans un `if` et avec d’autres noms. Ajoute ta confiance : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. `J(a,lelse,lsecond); lsecond: J(b,lelse,lthen)`
> 2. `J(a,lelse,lsecond); lsecond: J(b,lthen,lelse)`
> 3. `J(a,lsecond,lelse); lsecond: J(b,lthen,lelse)`
> 4. `J(a,lthen,lsecond); lsecond: J(b,lthen,lelse)`
>
> Réponse choisie : 2. `J(a,lelse,lsecond); lsecond: J(b,lthen,lelse)`
> Résultat : correct ✓
> Bonne réponse : 2. `J(a,lelse,lsecond); lsecond: J(b,lthen,lelse)`
> Confiance : sûr
>
> Explication :
> La conjonction extérieure donne d’abord à `!a` les destinations `lsecond` si vrai et `lelse` si faux. En développant `!a`, on échange ces destinations pour `a` : `J(a,lelse,lsecond)`. Ainsi `a = true` rend `!a` faux et conduit à `lelse` sans évaluer `b` ; `a = false` conduit au second test. Celui-ci conserve `J(b,lthen,lelse)`. Source : `S7/Compilation/sources/Travaux Dirigés Compilation Feuille 3.md`, Feuille 1, §5, exercices 8–9, questions 3(a)–(b).
> ^quiz-e1e2a0b51e3bcd65b9650a4c7b354adbb5c1646b6556d654a22f6c49009afc36

> [!abstract] PI

Les trois réactivations sont réussies avec confiance « sûr ». Aucun thème ne t’a semblé opaque ; je termine par les cartes de rappel et la planification de révision.

> [!abstract] PI

- **Acquis :** Compilation des expressions arithmétiques en code 3 adresses, confirmée par la réactivation FSRS.
- **Fragile :** Compilation des instructions de contrôle et compilation paresseuse des booléens ; les constructions et réactivations finales sont réussies, à revalider dans une prochaine séance.
- **À faire :** TD Feuille 1, exercices **9 → 8 → 4**, puis **7** pour les tables avec $\bot$. **13 cartes Anki** ont été créées ; un rappel existe déjà pour le **14 décembre 2026 à 09:00**.
