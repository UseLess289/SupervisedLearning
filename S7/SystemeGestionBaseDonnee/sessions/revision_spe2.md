---
matiere: "SystemeGestionBaseDonnee"
date: 2026-11-13
concepts: []
---
   

> [!warning] Quiz — expiré
> Dans $R(A,B,C,D,E)$, on connaît les DF $A\to B$, $BC\to D$, $D\to E$ et $E\to C$. Parmi ces propositions, laquelle donne exactement toutes les clés candidates de $R$ ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> Sondage initial — calcule des fermetures, pas seulement la fermeture d'un seul attribut. Indique aussi ta confiance (sûr / hésitant / deviné) dans la note facultative. Base de cours : `cours_relations-26.pdf`, p. 27–30 (DF et transitivité) ; exercice de détermination d'une clé : `examen25-26-corr.md`, question 2.4.
>
> Choix affichés :
> 1. La seule clé candidate est $A$.
> 2. Les clés candidates sont $AB$, $AC$ et $AD$.
> 3. Les clés candidates sont $AC$, $AD$ et $AE$.
> 4. Les clés candidates sont $AC$ et $ADE$.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-b5cb5e0dd4b8efe45b0f1cb6520a585ad0f8f45f615efaae3e4b207916dedfa2

> [!success] Quiz — correct ✓
> Dans $R(A,B,C,D,E)$, soit $F=\{A\to B,\ BC\to D,\ D\to E,\ E\to C\}$. Quel est l'ensemble exact des clés candidates ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> Sondage initial — cette question vérifie la fermeture de plusieurs ensembles et la minimalité d'une clé. Ajoute ta confiance (sûr / hésitant / deviné) en note facultative. Références du cours : `cours_relations-26.pdf`, p. 27–30 ; exemple d'identification de clé dans `examen25-26-corr.md`, question 2.4.
>
> Choix affichés :
> 1. $AC$, $AD$ et $AE$
> 2. $AC$ et $ADE$
> 3. $AB$, $AC$ et $AD$
> 4. $A$ seul
>
> Réponse choisie : 1. $AC$, $AD$ et $AE$
> Résultat : correct ✓
> Bonne réponse : 1. $AC$, $AD$ et $AE$
> Confiance : hésitant
>
> Explication :
> $A^+=\{A,B\}$, donc $A$ seul ne suffit pas. $AC$ détermine $D$ puis $E$; $AD$ détermine $E$ puis $C$; $AE$ détermine $C$, puis $D$. Chacun est minimal, car sans $A$ on ne détermine pas $B$, et avec $A$ il faut fournir une des sources $C,D,E$. Appui : DF et transitivité, `cours_relations-26.pdf`, p. 27–30; exercice sur le calcul d'une clé, `examen25-26-corr.md`, question 2.4.
> ^quiz-84319b6231cc9ffe4ee22a7f9802624891481ac9975276c1068b24a8785bc997


> [!success] Quiz — correct ✓
> Les DF directes sont $IdCommande\to IdClient$, $IdCommande\to Date$, et $IdClient\to NomClient$. Dans le MCD issu du graphe minimal, où placer $NomClient$ et quels maxima déduire pour le lien Commande–Client ?
> Concept du syllabus : Méthodologie de conception et traduction d’un graphe de dépendances en modèle
>
> Contexte :
> Dernier essai de ce sondage après des quiz précédents annulés : réponds puis indique ta confiance en note (sûr / hésitant / deviné). Réf. cours : `cours_relations-26.pdf`, p. 33–47.
>
> Choix affichés :
> 1. NomClient dans Client; maximum 1 côté Client et $n$ côté Commande.
> 2. NomClient dans Client; maximum 1 côté Commande et $n$ côté Client.
> 3. NomClient dans Commande; maximum $n$ des deux côtés.
> 4. NomClient dans les deux entités; maximum 1 des deux côtés.
>
> Réponse choisie : 2. NomClient dans Client; maximum 1 côté Commande et $n$ côté Client.
> Résultat : correct ✓
> Bonne réponse : 2. NomClient dans Client; maximum 1 côté Commande et $n$ côté Client.
> Confiance : sûr
>
> Explication :
> $NomClient$ est déterminé directement par $IdClient$, donc devient un attribut de Client, tandis que Date appartient à Commande. La DF $IdCommande\to IdClient$ impose au plus un client par commande et autorise plusieurs commandes pour un client : maxima 1 au départ (Commande), $n$ à l'arrivée (Client). `cours_relations-26.pdf`, p. 33–47.
> ^quiz-6755e96457f7b5a11dded6451dcd2c209a586037d314ba82946b99312c660119

> [!success] Quiz — correct ✓
> Une association ternaire relie $Personne$, $Événement$ et $Rôle$. La règle est : pour un couple $(Personne,Événement)$ donné, il existe au plus un $Rôle$. Quelle traduction relationnelle respecte exactement cette CIF ?
> Concept du syllabus : CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation
>
> Contexte :
> Sondage cours — distinguer le déterminant composé de l'attribut déterminé et de la clé relationnelle. Ajoute ta confiance (sûr / hésitant / deviné). Source : `cours_relations-26.pdf`, p. 49–53.
>
> Choix affichés :
> 1. CIF $(IdPersonne,IdÉvénement)\to IdRôle$; la clé de l'association est $(IdPersonne,IdÉvénement)$.
> 2. Pas de CIF; la clé de l'association doit être $(IdPersonne,IdÉvénement,IdRôle)$.
> 3. CIF $IdRôle\to (IdPersonne,IdÉvénement)$; la clé de l'association est $IdRôle$.
> 4. CIF $IdPersonne\to (IdÉvénement,IdRôle)$; la clé est $IdPersonne$.
>
> Réponse choisie : 1. CIF $(IdPersonne,IdÉvénement)\to IdRôle$; la clé de l'association est $(IdPersonne,IdÉvénement)$.
> Résultat : correct ✓
> Bonne réponse : 1. CIF $(IdPersonne,IdÉvénement)\to IdRôle$; la clé de l'association est $(IdPersonne,IdÉvénement)$.
> Confiance : sûr
>
> Explication :
> La règle fixe la valeur de $Rôle$ à partir du couple $(Personne,Événement)$, soit $(IdPersonne,IdÉvénement)\to IdRôle$. Le cours indique que pour une association ternaire portant une CIF, la clé de la relation est constituée des identifiants des entités sources de la CIF, ici ces deux identifiants. Référence : `cours_relations-26.pdf`, p. 49–53.
> ^quiz-5f2019da73bdb511de24d9f3060984ef4aa6a3431882d498d8a5b71f55322268

> [!success] Quiz — correct ✓
> **Web probe.** Pour $R(A,B,C)$ avec $\Sigma=\{AB\to C,\ C\to B\}$, quelle classification est exacte selon les définitions formelles des formes normales ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> Cette question vérifie un cas plus fin que les diagnostics simples du cours : plusieurs clés candidates et une DF dont le déterminant n'est pas superclé. Ajoute ta confiance (sûr / hésitant / deviné). Les définitions de 3NF/BCNF sont vérifiées dans les notes de l'University of Edinburgh et de l'University of Texas at Arlington; le cours est `cours_relations-26.pdf`, p. 58–62.
>
> Choix affichés :
> 1. Clés candidates $AB$ et $AC$; 2NF, mais ni 3NF ni BCNF.
> 2. Clés candidates $AB$ et $AC$; la relation est en BCNF.
> 3. Clé candidate $AB$ seulement; la relation est en BCNF.
> 4. Clés candidates $AB$ et $AC$; 2NF et 3NF, mais pas BCNF.
>
> Réponse choisie : 4. Clés candidates $AB$ et $AC$; 2NF et 3NF, mais pas BCNF.
> Résultat : correct ✓
> Bonne réponse : 4. Clés candidates $AB$ et $AC$; 2NF et 3NF, mais pas BCNF.
> Confiance : sûr
>
> Note :
> B n'est pas superclé donc nos clés candidates ne vérifient pas BCNF.
>
> Explication :
> $A$ n'est déterminé par aucune DF, donc une clé doit le contenir; $AB$ détermine $C$, et $AC$ détermine $B$ par $C\to B$. Ce sont les deux clés candidates, et tous les attributs sont premiers : la relation est en 2NF. Pour la 3NF, une DF non triviale $X\to A$ est admissible si $X$ est superclé ou si $A$ est premier : $C\to B$ satisfait cette dernière condition. Mais $C^+=\{B,C\}$, donc $C$ n'est pas une superclé et la BCNF échoue. **Web probe** : University of Edinburgh, *Normal Forms*, sections « Third Normal Form » et « BCNF », https://opencourse.inf.ed.ac.uk/sites/default/files/https/opencourse.inf.ed.ac.uk/idb/2026/normal-forms.pdf ; University of Texas at Arlington, *Lecture Notes on Database Normalization*, §§1.1–2, https://ranger.uta.edu/~cli/lecnotes/notes-db-normalization.pdf. Le cours traite ces formes et les clés candidates dans `cours_relations-26.pdf`, p. 58–62; la formulation précise par attribut premier est complétée ici par les sources web.
> ^quiz-764473ee8204b3375d556d74d1bab568ef6a72595d2164860035525ad7268ee3

> [!failure] Quiz — incorrect ✗
> **Web probe.** Soit $U=\{A,B,C,D,E\}$ et $\Sigma=\{A\to BC,\ B\to C,\ AB\to D,\ A\to D,\ D\to E\}$. Quelle proposition donne correctement $ (AB)^+_\Sigma$ et une couverture minimale équivalente à $\Sigma$ ?
> Concept du syllabus : Dépendances fonctionnelles élémentaires et graphe de couverture minimale
>
> Contexte :
> Transfert exigeant : calcul de fermeture et repérage d'une DF redondante, au-delà des seuls exemples dessinés dans le cours. Indique ta confiance. **Web probe** : définition formelle des couvertures minimales consultée dans University of Edinburgh, *Normal Forms*, section sur minimal covers (PDF lié ci-dessous). Le cours introduit le graphe minimal dans `cours_relations-26.pdf`, p. 31–32.
>
> Choix affichés :
> 1. $(AB)^+=\{A,B,C,D,E\}$; couverture $\{A\to C,\ A\to D,\ D\to E\}$.
> 2. $(AB)^+=\{A,B,C,D\}$; couverture $\{A\to BC,\ AB\to D,\ D\to E\}$.
> 3. $(AB)^+=\{A,B,C,D,E\}$; couverture $\{A\to B,\ B\to C,\ A\to D,\ D\to E\}$.
> 4. $(AB)^+=\{A,B,C,D,E\}$; couverture $\{A\to B,\ B\to C,\ AB\to D,\ D\to E\}$.
>
> Réponse choisie : 1. $(AB)^+=\{A,B,C,D,E\}$; couverture $\{A\to C,\ A\to D,\ D\to E\}$.
> Résultat : incorrect ✗
> Bonne réponse : 3. $(AB)^+=\{A,B,C,D,E\}$; couverture $\{A\to B,\ B\to C,\ A\to D,\ D\to E\}$.
> Confiance : hésitant
>
> Note :
> B est un attribut premier
>
> Explication :
> À partir de $A\to BC$, on obtient $B,C$; avec $A\to D$ puis $D\to E$, la fermeture contient les cinq attributs. Une couverture minimale peut scinder les parties droites, enlever $A\to C$ puisqu'elle suit de $A\to B$ et $B\to C$, et éliminer $AB\to D$ puisque $A\to D$ suffit. **Web probe** : Edinburgh, *Normal Forms*, section « Minimal covers », https://opencourse.inf.ed.ac.uk/sites/default/files/https/opencourse.inf.ed.ac.uk/idb/2026/normal-forms.pdf. Le polycopié définit les DF élémentaires et le graphe de couverture minimale, mais ne déroule pas ici l'algorithme formel de couverture : `cours_relations-26.pdf`, p. 27–32.
> ^quiz-8f3584ef601aacd2f37904002b7ece0e56b3c348bca66354672281e55b5a6f14

> [!success] Quiz — correct ✓
> **Web probe de clarification.** On propose $G=\{A\to C,\ A\to D,\ D\to E\}$ comme remplacement de $\Sigma=\{A\to BC,\ B\to C,\ AB\to D,\ A\to D,\ D\to E\}$. Quel test décisif montre que $G$ n'est pas équivalente à $\Sigma$ ?
> Concept du syllabus : Dépendances fonctionnelles élémentaires et graphe de couverture minimale
>
> Contexte :
> Question ciblée après la réponse précédente : la fermeture d'attributs sert ici à tester si la couverture garde toutes les DF impliquées. La note « B est un attribut premier » ne suffit pas; on vérifie ce que l'ensemble proposé détermine. Confiance ? **Web probe** : critère d'équivalence et minimal covers, Edinburgh, *Normal Forms* (référence dans l'explication); le cours traite le graphe minimal p. 31–32.
>
> Choix affichés :
> 1. $G$ n'est pas équivalent seulement parce que $A\to D$ est réflexive.
> 2. Avec $G$, $A^+=\{A,C,D,E\}$; $B$ manque, alors que $A\to B$ est dans $\Sigma^+$.
> 3. Avec $G$, $A^+=\{A,B,C,D,E\}$, car $A\to C$ implique toujours $A\to B$.
> 4. Avec $G$, $B^+=\{B,C\}$; cela prouve à lui seul l'équivalence.
>
> Réponse choisie : 2. Avec $G$, $A^+=\{A,C,D,E\}$; $B$ manque, alors que $A\to B$ est dans $\Sigma^+$.
> Résultat : correct ✓
> Bonne réponse : 2. Avec $G$, $A^+=\{A,C,D,E\}$; $B$ manque, alors que $A\to B$ est dans $\Sigma^+$.
> Confiance : sûr
>
> Explication :
> Dans $G$, la fermeture de $A$ ajoute $C,D,E$, mais aucune DF de $G$ n'ajoute $B$. Ainsi $A\to B$ n'est pas impliquée par $G$, tandis qu'elle l'est par $Sigma$ via $A\to BC$. Les deux ensembles ne sont donc pas équivalents. Un attribut « premier » n'autorise pas à supprimer une DF sans préserver les DF impliquées. **Web probe** : University of Edinburgh, *Normal Forms*, section « Minimal covers », https://opencourse.inf.ed.ac.uk/sites/default/files/https/opencourse.inf.ed.ac.uk/idb/2026/normal-forms.pdf. Notion de graphe minimal dans `cours_relations-26.pdf`, p. 31–32.
> ^quiz-a7f59c220daf648e586c9a7ce0a5494dbd08f0e1b947f96208e584ec505a9dff

> [!success] Quiz — correct ✓
> **Web probe.** On prend $\Sigma=\{A\to B, B\to C\}$ et une relation $r(A,B,C)$. Quelle proposition associe correctement les trois usages de « fermeture » ?
> Concept du syllabus : Principe de l'algèbre relationnelle : opérateurs sur relations, résultat = relation (fermeture), type vs contenu d'une relation
>
> Contexte :
> Sondage transfert — repérer quelle sorte d'objet chaque fermeture produit, plutôt que retenir seulement son nom. Indique ta confiance. **Web probe** : distinction formelle de $X^+$ et $\Sigma^+$ vérifiée dans les notes de l'UTA; fermeture des opérateurs en `coursAlgebreRelationelle.pdf`, p. 4–5.
>
> Choix affichés :
> 1. $A^+_\Sigma=\{A,B,C\}$; $\Sigma^+$ contient $A\to C$; $\pi_A(r)$ reste une relation.
> 2. $A^+_\Sigma$ contient les DF; $\Sigma^+$ contient les attributs; $\pi_A(r)$ est une fermeture de clé.
> 3. $A^+_\Sigma=\{A,B,C\}$; $\Sigma^+=\{A,B,C\}$; $\pi_A(r)$ est un ensemble d'attributs.
> 4. $A^+_\Sigma=\{A,B\}$; $\Sigma^+$ contient seulement les DF écrites; $\pi_A(r)$ n'est pas une relation.
>
> Réponse choisie : 1. $A^+_\Sigma=\{A,B,C\}$; $\Sigma^+$ contient $A\to C$; $\pi_A(r)$ reste une relation.
> Résultat : correct ✓
> Bonne réponse : 1. $A^+_\Sigma=\{A,B,C\}$; $\Sigma^+$ contient $A\to C$; $\pi_A(r)$ reste une relation.
> Confiance : hésitant
>
> Note :
> j'hésite avec la réponse 3 mais la définition des opérateurs relationnels nous certifie que le résultat par la projection donne une relation
>
> Explication :
> $A^+_\Sigma$ est un ensemble d'attributs atteints par les DF; il contient ici $A,B,C$. $\Sigma^+$ est un ensemble de dépendances fonctionnelles impliquées, dont $A\to C$. La fermeture de l'algèbre relationnelle est d'une autre nature : un opérateur appliqué à des relations renvoie encore une relation, ici $\pi_A(r)$. **Web probe** pour la distinction formelle des deux fermetures de DF : University of Texas at Arlington, *Lecture Notes on Database Normalization*, §1.1, https://ranger.uta.edu/~cli/lecnotes/notes-db-normalization.pdf. Fermeture des opérateurs : `coursAlgebreRelationelle.pdf`, p. 4–5.
> ^quiz-e99f5e9e08c77af0ceabb190db27f9169999956ced57724bf563ca42bb42ff1f

> [!success] Quiz — correct ✓
> Les relations sont `Inscription(Id,Cours)`, `Obligatoire(Cours)` et `Etudiant(Id,Nom)`. `Inscription` contient $(u1,x),(u1,y),(u1,z),(u2,x),(u2,y),(u3,x),(u3,z)$; `Obligatoire$ contient $x,y$; `Etudiant` associe $u1$ à Ada, $u2$ à Bilal et $u3$ à Chloé. Quelle expression retourne exactement les noms des étudiants inscrits à tous les cours obligatoires ?
> Concept du syllabus : Division $\div$ : « tous les » — quasi-inverse du produit cartésien
>
> Contexte :
> Sondage avancé — la division seule ne suffit pas : il faut ensuite joindre et projeter, tout en acceptant qu'un étudiant ait aussi des cours non obligatoires. Indique ta confiance (sûr / hésitant / deviné). Source : `coursAlgebreRelationelle.pdf`, division p. 24–25 et composition p. 26–29.
>
> Choix affichés :
> 1. $\pi_{Nom}(Etudiant\bowtie(Obligatoire\div Inscription))$, résultat $\{Bilal\}$.
> 2. $\pi_{Nom}(Etudiant\bowtie Inscription)$, résultat $\{Ada,Bilal,Chloé\}$.
> 3. $\pi_{Nom}(Etudiant\bowtie(Inscription\div Obligatoire))$, résultat $\{Ada,Bilal\}$.
> 4. $\pi_{Nom}(Etudiant\bowtie(Inscription-Obligatoire))$, résultat $\{Ada\}$.
>
> Réponse choisie : 3. $\pi_{Nom}(Etudiant\bowtie(Inscription\div Obligatoire))$, résultat $\{Ada,Bilal\}$.
> Résultat : correct ✓
> Bonne réponse : 3. $\pi_{Nom}(Etudiant\bowtie(Inscription\div Obligatoire))$, résultat $\{Ada,Bilal\}$.
> Confiance : sûr
>
> Explication :
> $Inscription\div Obligatoire$ renvoie les identifiants associés à chacun des cours de $Obligatoire$, soit $u1$ et $u2$. Le quotient ignore l'inscription supplémentaire à $z$: il vérifie la condition « tous les cours de l'ensemble requis ». La jointure avec $Etudiant$, puis la projection de $Nom$, donne Ada et Bilal. Références : `coursAlgebreRelationelle.pdf`, p. 24–25 (division) et p. 26–29 (composition).
> ^quiz-936ed417fd913418c8883b4ee0ec5effdd2d9902ed94e4493a124eca1b33c669

> [!success] Quiz — correct ✓
> Considère $R(A,B,C,D)$ avec les seules DF non triviales $AB\to C$ et $C\to D$. Quelle conclusion est exacte ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Sondage avancé — cas construit pour séparer une dépendance partielle de la transitivité dans une relation à clé composée. Indique ta confiance (sûr / hésitant / deviné). Source : `cours_relations-26.pdf`, p. 58–62 (2NF, 3NF et décomposition d'un attribut déterminé par un autre).
>
> Choix affichés :
> 1. $AB$ est la clé; la relation est en 3NF parce que $AB$ détermine aussi $D$ par transitivité.
> 2. $AB$ est la clé; la relation n'est pas en 2NF, car $D$ est déterminé transitivement par $AB$.
> 3. $A$ est la clé; $C\to D$ est donc une dépendance de clé et la relation est en BCNF.
> 4. $AB$ est la clé; la relation est en 2NF mais pas en 3NF, à cause de $C\to D$.
>
> Réponse choisie : 4. $AB$ est la clé; la relation est en 2NF mais pas en 3NF, à cause de $C\to D$.
> Résultat : correct ✓
> Bonne réponse : 4. $AB$ est la clé; la relation est en 2NF mais pas en 3NF, à cause de $C\to D$.
> Confiance : sûr
>
> Explication :
> $AB$ détermine $C$ puis $D$, et ni $A$ seul ni $B$ seul ne détermine un attribut supplémentaire; $AB$ est donc la clé et il n'y a pas de dépendance partielle d'un attribut non premier : la 2NF tient. Mais $C\to D$ a pour déterminant un attribut qui n'est pas une superclé et pour cible un attribut non premier; cette dépendance non-clé vers non-clé viole la 3NF. La transitivité ne transforme pas $C$ en partie de la clé. Source : `cours_relations-26.pdf`, p. 58–62.
> ^quiz-abad483e20c8b94cfc95f579b1ac2362ca3d542e1eca448300289973fbe33843

> [!success] Quiz — correct ✓
> Une relation `Inscription(IdÉtudiant, CodeCours, Téléphones, Note)` a pour clé $(IdÉtudiant,CodeCours)$. Chaque cellule `Téléphones` contient une liste variable comme « 06…; 07… »; les autres attributs ont une valeur simple. Quel diagnostic est établi par ces seules informations ?
> Concept du syllabus : Première forme normale (1NF) : valeurs atomiques des attributs
>
> Contexte :
> Sondage cours — distinguer une violation liée à la structure d'une cellule d'une violation liée à la dépendance à une partie de la clé. Confiance ? Source : `cours_relations-26.pdf`, p. 55–56.
>
> Choix affichés :
> 1. La relation respecte la 1NF mais viole nécessairement la 2NF, car la clé est composée.
> 2. La relation viole la 1NF; la liste doit être représentée par des valeurs individuelles, éventuellement dans une entité liée.
> 3. La relation respecte la 1NF dès lors que la liste est stockée dans un seul champ texte.
> 4. La relation viole la 3NF, puisque Téléphones ne dépend pas de Note.
>
> Réponse choisie : 2. La relation viole la 1NF; la liste doit être représentée par des valeurs individuelles, éventuellement dans une entité liée.
> Résultat : correct ✓
> Bonne réponse : 2. La relation viole la 1NF; la liste doit être représentée par des valeurs individuelles, éventuellement dans une entité liée.
> Confiance : sûr
>
> Note :
> la relation ne respecte pas l'atomicité des attributs
>
> Explication :
> En 1NF, un attribut d'un individu prend une valeur et non un ensemble ou une liste. La liste de téléphones dans une cellule suffit donc à conclure que la relation ne respecte pas la 1NF; la clé composée, à elle seule, ne permet pas de conclure à une violation de 2NF. Le cours suggère de représenter les valeurs multiples dans une entité supplémentaire liée à la première. `cours_relations-26.pdf`, p. 55–56.
> ^quiz-ea5763dd5726299a8ad14b29e71a910fcde0f0ea6e063b575e080f57659a8be3

> [!quote] YOU

Le professeur autorise d'avoir des notes de cours et des corrections d'exercices pour l'évaluation. Ton objectif est de générer un fichier que je vais imprimer avec pleins de choses à savoir pour ne pas les oublier, et toutes les connaissances pouvant être évaluées sur la partie "question de cours". Ajoute toutes les règles de traduction etc... Il faut un mémo COMPLET ! le fichier doit faire 4 pages au maximum, tu peux écrire avec une petite police pour compresser au maximum. Poses moi des questions pour valider le contenu

> [!question] Question
> Quel périmètre doit couvrir le mémo de 4 pages au maximum ?
>
> Le syllabus SGBD couvre aussi SQL, transactions/concurrence et optimisation, tandis que nos révisions ciblaient surtout conception, DF/formes normales et algèbre relationnelle. Pour qu’un mémo « complet » reste utile et fiable, il faut fixer ce périmètre avant de rédiger.
>
> 1. Seulement le bloc révisé : conception/MCD, DF et couverture minimale, CIF, normalisation, algèbre relationnelle (Recommandé)
> 2. Toute la matière SGBD du syllabus
> 3. Autre périmètre

> [!example] Answer
> 2. Toute la matière SGBD du syllabus

> [!question] Question
> Pour concilier « toute la matière » et 4 pages, valides-tu un mémo de révision théorique dense couvrant chaque chapitre, avec les définitions, critères, règles de traduction, pièges et formules, mais sans longs exemples ni catalogue complet de syntaxes SQL/PLpgSQL ?
>
> L'examen fourni n’a qu’une question de cours explicite (en 2025–2026, sur verrous/récupérabilité), alors que le reste évalue la conception, l’algèbre relationnelle, les DF/formes normales et SQL. Pour un mémo complet et portable, je peux couvrir les notions transversales de tout le syllabus et accorder plus d'espace aux règles, plutôt que tenter de reproduire chaque exercice.
>
> 1. Oui, ce compromis (Recommandé)
> 2. Non, privilégier les thèmes de la question de cours et de l’examen
> 3. Inclure aussi des exemples et syntaxes SQL, quitte à sacrifier des chapitres

> [!example] Answer
> 1. Oui, ce compromis (Recommandé)

> [!question] Question
> Quel format final veux-tu imprimer ?
>
> Je peux produire un document compact en format A4, contrôlé pour rester à quatre pages maximum, et conserver aussi une source modifiable si souhaité.
>
> 1. PDF A4 prêt à imprimer + source Markdown modifiable (Recommandé)
> 2. PDF A4 seulement
> 3. Markdown seulement

> [!example] Answer
> 2. PDF A4 seulement

> [!question] Question
> L’annale 2025–2026 pose sa question de cours sur le moment de libération des verrous et les interruptions par l’ordonnanceur. Veux-tu que le mémo réserve une place visible à un encadré « réponse type à cette question » en plus du panorama du syllabus ?
>
> Cela aiderait à la préparation directe de l’épreuve sans exclure les autres chapitres; je garderai l’encadré compact pour respecter les quatre pages.
>
> 1. Oui, encadré réponse type + panorama (Recommandé)
> 2. Non, panorama seulement

> [!example] Answer
> Other: non, la question de cours sera très probablement différente. ton but est d'essayer d'annticiper quels sujets peuvent être la question de cours et donner des éléments de réponse

> [!question] Question
> Je comprends : plutôt qu’un corrigé de l’ancienne question, tu veux une section « questions de cours plausibles » qui classe plusieurs sujets candidats et donne pour chacun un squelette de réponse, sans prétendre prédire avec certitude. Est-ce bien cela ?
>
> Je fonderai cette sélection sur le syllabus, les cours et l’annale disponible; je distinguerai les faits du cours des hypothèses sur les sujets susceptibles de tomber.
>
> 1. Oui, 4–6 sujets candidats avec éléments de réponse (Recommandé)
> 2. Oui, mais donne davantage de sujets, quitte à être très télégraphique
> 3. Non, fais plutôt un condensé sans spéculation sur les sujets

> [!example] Answer
> 3. Non, fais plutôt un condensé sans spéculation sur les sujets

> [!question] Question
> Je vois une contradiction entre ta précision (« anticiper les sujets possibles ») et ton choix « sans spéculation sur les sujets ». Quelle version veux-tu finalement dans le PDF ?
>
> Je ne confondrai pas une hypothèse de probabilité avec une connaissance garantie; la section éventuelle serait clairement annoncée comme indicative.
>
> 1. Inclure une sélection indicative de questions plausibles avec réponses-guides
> 2. Aucune prédiction; uniquement les notions et règles du cours

> [!example] Answer
> Other: Inclure les connaissances des sources sans donner de "réponse type", juste des éléments de cours

> [!question] Question
> Pour la partie d’anticipation, quelle formulation correspond exactement à ce que tu veux ?
>
> Tu souhaites éviter une réponse rédigée à apprendre par cœur; je peux soit rester sur le contenu du cours, soit signaler des familles de notions susceptibles d’être interrogées, avec seulement les faits du cours utiles pour y répondre.
>
> 1. Pas de prédictions : fiches de notions et règles uniquement (Recommandé)
> 2. Indiquer quelques familles de questions possibles, mais donner seulement les notions du cours correspondantes

> [!example] Answer
> 1. Pas de prédictions : fiches de notions et règles uniquement (Recommandé)

> [!question] Question
> Valides-tu ce plan de contenu avant la génération du PDF ?
>
> Je vais créer un PDF A4 seul, 4 pages maximum, typographie compacte, sans prédictions ni réponses types. Contenu proposé, fondé sur le syllabus et les sources du vault :
>
> 1. SGBD : rôles, architecture et niveaux d’abstraction.
> 2. MCD : entités/associations, attributs/identifiants, cardinalités; associations plurielles, réflexives et ternaires; dates/historique, héritage, règles de qualité.
> 3. Modèle relationnel et traductions MCD→MLDR : clés, clés étrangères, nullabilité; règles 1:1, 1:n, n:m, associations n-aires et héritage.
> 4. DF et conception : fermeture $X^+$, clés/superclés, DF élémentaires, couverture minimale, graphe→MCD (attributs, associations, maxima/minima), transitivité et déterminant non-clé, CIF ternaire.
> 5. 1NF/2NF/3NF/BCNF : critères distincts, attributs premiers et clés candidates.
> 6. Algèbre relationnelle : fermeture des opérateurs (distincte de $X^+$ et $\Sigma^+$), opérateurs, jointures, division, composition.
> 7. SQL/PLpgSQL : schéma et contraintes, mises à jour, requêtes/jointures, agrégats, sous-requêtes, vues, fonctions/procédures, triggers.
> 8. Transactions/concurrence : ACID, ordonnancements et sérialisabilité, graphe de précédence, récupérabilité/cascades, verrous/S/X, 2PL, estampilles, commandes SQL.
> 9. Optimisation : modèle de coût en pages, index/B+, sélections, jointures, plans et EXPLAIN.
>
> Ce sera une fiche de règles et de distinctions, pas un recueil d’exercices ni une « réponse type ».
>
> 1. Oui, valide ce contenu
> 2. À modifier

> [!example] Answer
> 1. Oui, valide ce contenu

> [!quote] YOU

continue

> [!abstract] PI

Le mémo est prêt en **PDF A4 de 2 pages**, donc sous la limite de 4 pages : [ouvrir `memo_sgbd_complet.pdf`](S7/SystemeGestionBaseDonnee/approfondissement/memo_sgbd_complet.pdf). Il couvre le syllabus sans prédictions ni réponses types; les règles de traduction, CIF, fermetures, formes normales, algèbre, SQL, concurrence et optimisation y sont référencées par pages des sources.

> [!question] Question
> Après lecture du mémo, quels thèmes ou points te semblent encore opaques, incomplets ou ambigus, même partiellement ?
>
> Liste tout ce que tu veux faire corriger ou compléter; je garderai ces remarques distinctes du statut de maîtrise. Le PDF est ici : `S7/SystemeGestionBaseDonnee/approfondissement/memo_sgbd_complet.pdf`.

> [!example] Answer
> c'est vraiment bien, complète par mes notes de cours : # Notes

## SQL
- si on utilise deux tables a et c mais que l'on veut que les attributs de a, on peut écrire select a.* aulieu de citer tous les attributs de a
- pour enlever les doublons, on rajoute un group by ou distinct
- check non empty string : WHERE COLUMN <> ''
- questions type "au moins un", on utilise except :
-> donne tous les realisateur ayant réalisé au moins un film
SELECT nom_realisateur
FROM realisateur
EXCEPT
SELECT r.nom_realisateur
FROM realisateur r, film f
WHERE f.numero_realisateur = r.numero_realisateur;

- si l'on cherche à checker si des valeurs sont présentes dans deux tables différentes, on utilise intersect : select val from a intersect select val from b
- aucun agrégat dans un where -> dans le HAVING

## Modélisation
- Pour traduire un héritage dans un MCD, trois stratégies selon si la contrainte d'héritage est partielle, totale ou qu'il y a peu d'attributs spécifiques:
->Héritage partiel : une table par entité (les sous-entitéess référencent en clé primaire la leur et la clé primaire de la super entité)
->Peu d'attributs spécifiques : fusion de toutes les entitées en une table
->Totale et disjointe : les deux strat précédentes ou on fait que des tables pour les sous-entitées et on dupplique les attrivuts de la super. Si tu as des idées de conseils/aastuces en t'inspirant de ce que j'ai noté, ajoute les

> [!abstract] PI

# Probe

## Sondage initial
Tu as réussi les questions sur les clés candidates, la traduction simple d’un graphe en MCD et la CIF ternaire. Tu as aussi distingué correctement 2NF et 3NF dans un cas à clé composée, et identifié une violation de 1NF.

## Sondage avancé
Le cas de couverture minimale a révélé une confusion ponctuelle : une couverture proposée omettait une DF. Tu as ensuite correctement utilisé la fermeture pour montrer que l’attribut manquant n’était pas déterminé. Les distinctions entre fermeture d’attributs, fermeture de DF et fermeture de l’algèbre relationnelle ont été comprises, avec hésitation.

## Objectif de l’apprenant
Créer une fiche imprimable couvrant toute la matière SGBD, sans prédiction de sujet ni réponse type.

## Vérification du raisonnement
Pas de `reasoning_probe` libre : le diagnostic s’est fait par quiz. J’ai intégré tes notes et corrigé les points ambigus dans la fiche.

# Plan

## Approche
Le PDF rassemble les notions et règles du syllabus, avec les références aux fichiers et pages du cours. Les stratégies d’héritage supplémentaires sont signalées comme complément de tes notes, distinct de la règle principale présentée dans le cours.

## Carte de dépendances

```mermaid
graph TD
  A[Règles métier] --> B[MCD]
  B --> C[Modèle relationnel]
  D[DF et fermetures] --> E[Clés et normalisation]
  D --> B
  C --> F[Algèbre relationnelle et SQL]
  G[Transactions] --> H[Concurrence]
  C --> I[Optimisation]
  F --> J[Mémo SGBD]
  E --> J
  H --> J
  I --> J
```

# Enseignement

Le PDF a été complété avec tes raccourcis SQL et les stratégies de traduction de l’héritage. **Correction importante :** ta requête `Réalisteur EXCEPT réalisateurs ayant un film` retourne les réalisateurs **sans** film. Pour « au moins un », la fiche conseille `EXISTS` ou une jointure; `EXCEPT` sert ici à exprimer la différence, donc plutôt « aucun ».

[Mémo SGBD complet — PDF A4, 2 pages](S7/SystemeGestionBaseDonnee/approfondissement/memo_sgbd_complet.pdf)

**Acquis :** plusieurs diagnostics de base et cas de transfert réussis, notamment CIF, 1NF et distinction 2NF/3NF.  
**Fragile :** fermeture/couverture minimale, à consolider malgré la correction réussie; les statuts d’`etat.md` restent à confirmer dans une séance ultérieure.  
**Prochaine étape :** utiliser le PDF pendant les révisions, puis tester les cas moins directs en SQL et en traduction de l’héritage.
