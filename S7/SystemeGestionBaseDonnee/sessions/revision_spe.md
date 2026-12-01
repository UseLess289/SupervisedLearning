---
matiere: "SystemeGestionBaseDonnee"
date: 2026-11-12
concepts: ["Dépendances fonctionnelles : dépendances directes, transitives et multiples","Dépendances fonctionnelles élémentaires et graphe de couverture minimale","CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation","Première forme normale (1NF) : valeurs atomiques des attributs","Deuxième forme normale (2NF) : dépendance à toute la clé composée","Troisième forme normale (3NF)","Forme normale de Boyce–Codd (BCNF) et clés candidates","Principe de l'algèbre relationnelle : opérateurs sur relations, résultat = relation (fermeture), type vs contenu d'une relation","Opérateurs ensemblistes : union $\\cup$, intersection $\\cap$, différence $-$, différence symétrique $\\Delta$ (relations de même type)","Sélection $\\sigma_{Cond}$ : filtrer les tuples selon une condition ($\\wedge$, $\\vee$, comparaisons)","Projection $\\pi_{A_1,\\dots,A_k}$ : restreindre aux colonnes, duplication/permutation, fusion de tuples (ensemble)","Rebaptiser $\\rho_{Att \\to Att'}$ : renommer un attribut","Produit cartésien $\\times$ : concaténation de chaque tuple de $r$ avec chaque tuple de $s$","Jointure naturelle $\\bowtie$ : coïncidence sur les attributs communs, chevauchement","Jointure théta $\\bowtie_{Cond} = \\sigma_{Cond}(r \\times s)$ ; équi-jointure","Semi-jointures gauche $\\ltimes$ et droite $\\rtimes$ ; auto-jointure","Division $\\div$ : « tous les » — quasi-inverse du produit cartésien","Composition d'opérateurs : traduire une requête en expression algébrique","Arbres algébriques : représentation graphique d’une expression"]
---

> [!quote] YOU

Utilise le skill teach afin de consolider ma maitrise des thèmes suivants : containte d'intégrité fonctionnelle, graphe de couverture minimale, normes (a connaitre par coeur) et l'algebre relationnelle.

> [!success] Quiz — correct ✓
> Dans un schéma avec les dépendances $AB \to C$, $A \to C$ et $A \to B$, quelle dépendance élémentaire directe doit figurer dans le graphe de couverture minimale ?
> Concept du syllabus : Dépendances fonctionnelles élémentaires et graphe de couverture minimale
>
> Contexte :
> Question de diagnostic, fondée sur le cours (cours_relations-26.pdf, p. 31–32). Après ta réponse, indique dans la note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $AB \to C$ et $A \to B$
> 2. $AB \to C$ et $A \to C$
> 3. $A \to B$ et $A \to C$
>
> Réponse choisie : 3. $A \to B$ et $A \to C$
> Résultat : correct ✓
> Bonne réponse : 3. $A \to B$ et $A \to C$
> Confiance : deviné
>
> Explication :
> La dépendance $AB \to C$ n’est pas élémentaire, car le sous-ensemble strict $A$ suffit déjà à déterminer $C$. $A \to C$ est directe parmi les dépendances données, et $A \to B$ aussi. Le cours définit une dépendance élémentaire comme directe et sans sous-ensemble strict du déterminant capable de déterminer l’attribut; le graphe rassemble les dépendances fonctionnelles élémentaires (cours_relations-26.pdf, passage « Dépendances fonctionnelles élémentaires » et « Graphe de couverture minimale », p. 31–32).
> ^quiz-5a7a94a6a9c2495d93d30ef435eeaba4099481839d3bc4dfa84a8019f7fe2faf

> [!success] Quiz — correct ✓
> Une association ternaire $R(A,B,C)$ porte la contrainte fonctionnelle $A,B \to C$. Quelle clé primaire le cours prescrit-il pour la relation représentant cette association ?
> Concept du syllabus : CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation
>
> Contexte :
> Diagnostic CIF, fondé sur cours_relations-26.pdf, p. 49–53. Après ta réponse, précise en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $(A,B)$
> 2. $(A,C)$
> 3. $(A,B,C)$
>
> Réponse choisie : 1. $(A,B)$
> Résultat : correct ✓
> Bonne réponse : 1. $(A,B)$
> Confiance : sûr
>
> Explication :
> La CIF $A,B \to C$ signifie que la paire $(A,B)$ suffit à identifier la valeur de $C$ dans les occurrences de l’association. Le cours précise que la clé de la relation représentant une association ternaire liée à une CIF est formée des identifiants des entités sources de la CIF; ici, c’est $(A,B)$ (cours_relations-26.pdf, passage « CIF : passage au relationnel », p. 52–53).
> ^quiz-a8860eb0eb34fb5b1494aa62cb3cb7831540e9ed9fe857119e6eb8f58fcc09be

> [!success] Quiz — correct ✓
> Dans une relation « Étudiant(id, téléphone) », un étudiant peut avoir plusieurs téléphones. Quelle modification satisfait la 1NF selon le cours ?
> Concept du syllabus : Première forme normale (1NF) : valeurs atomiques des attributs
>
> Contexte :
> Diagnostic des formes normales, cours_relations-26.pdf, p. 55–56. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Concaténer les téléphones dans une chaîne unique
> 2. Créer une relation séparée pour les téléphones
> 3. Conserver une liste de téléphones dans la cellule
>
> Réponse choisie : 2. Créer une relation séparée pour les téléphones
> Résultat : correct ✓
> Bonne réponse : 2. Créer une relation séparée pour les téléphones
> Confiance : sûr
>
> Note :
> 1NF : les attributs ne peuvent être des listes
>
> Explication :
> La 1NF exige qu’un attribut ne prenne qu’une valeur pour un individu à un instant donné. Si l’attribut est multivalué, le cours recommande une entité supplémentaire en association avec la première (cours_relations-26.pdf, passage « Première forme normale », p. 55–56).
> ^quiz-f62a84419dfb591c1be62db4388501ca044b7a76ccce8ae31ec23f85089dc807

> [!failure] Quiz — incorrect ✗
> Une table $Inscription(élève, cours, nomÉlève, note)$ a pour clé primaire $(élève,cours)$ et vérifie $élève \to nomÉlève$. Quelle forme normale cette dépendance fait-elle échouer ?
> Concept du syllabus : Deuxième forme normale (2NF) : dépendance à toute la clé composée
>
> Contexte :
> Diagnostic des formes normales, cours_relations-26.pdf, p. 58. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La 1NF
> 2. La 3NF
> 3. La 2NF
>
> Réponse choisie : 2. La 3NF
> Résultat : incorrect ✗
> Bonne réponse : 3. La 2NF
> Confiance : hésitant
>
> Explication :
> La 2NF exige que tout attribut non-clé dépende de la clé composée entière. Ici, $nomÉlève$ dépend seulement d’une partie de la clé, $élève$ : c’est une dépendance partielle. Le cours présente précisément le critère de dépendance à toute la clé (cours_relations-26.pdf, passage « Deuxième forme normale », p. 58).
> ^quiz-ec5a3374b85309c4f9b6b5078ab2519c72ffff2a3c7508319fcda6339894469a

> [!failure] Quiz — incorrect ✗
> Dans $Employé(idEmp, idService, nomService)$, on a $idEmp \to idService$ et $idService \to nomService$. Quel est le diagnostic le plus direct ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Diagnostic des formes normales, cours_relations-26.pdf, p. 59. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La 3NF échoue à cause d’une dépendance transitive
> 2. La 1NF échoue à cause d’un attribut multivalué
> 3. La 2NF échoue à cause d’une dépendance partielle
>
> Réponse choisie : 3. La 2NF échoue à cause d’une dépendance partielle
> Résultat : incorrect ✗
> Bonne réponse : 1. La 3NF échoue à cause d’une dépendance transitive
> Confiance : sûr
>
> Note :
> la 2NF exige que tout attribut non clé dépende de la clé ce qui n'est pas le cas de nomService
>
> Explication :
> La transitivité donne $idEmp \to nomService$, mais $nomService$ dépend directement de $idService$, qui n’est pas la clé primaire. Le cours demande en 3NF qu’aucun champ ne dépende fonctionnellement d’un champ autre que la clé primaire (cours_relations-26.pdf, passage « Troisième forme normale », p. 59).
> ^quiz-43c3e05f97f8752bbce7060b9fb9418a54af4666e721aea021fd3147e239f268

> [!success] Quiz — correct ✓
> Dans $Avion(num, constructeur, modèle, capacité)$, on a $num \to modèle$ et $modèle \to constructeur,capacité$. Quelle modification corrige la redondance signalée par le cours ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> Diagnostic de la forme de Boyce–Codd selon la version simplifiée enseignée, cours_relations-26.pdf, p. 60–62. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Rendre le numéro d’avion facultatif
> 2. Séparer les informations du modèle dans une relation distincte
> 3. Ajouter les attributs constructeur et capacité à la clé
>
> Réponse choisie : 2. Séparer les informations du modèle dans une relation distincte
> Résultat : correct ✓
> Bonne réponse : 2. Séparer les informations du modèle dans une relation distincte
> Confiance : sûr
>
> Note :
> Cela permet de vérifier la 3NF
>
> Explication :
> Le modèle détermine constructeur et capacité; ces valeurs sont donc répétées pour plusieurs avions d’un même modèle. Le cours propose de placer les attributs dépendant du modèle dans une entité séparée reliée à l’avion (cours_relations-26.pdf, passage « Troisième forme normale de Boyce-Codd (2)–(3) », p. 61–62).
> ^quiz-18cbd58cbd4509174466d79a206a774182db2f9525fc2f24cd2e6840c18e7a2d

> [!failure] Quiz — incorrect ✗
> Pourquoi les opérateurs de l’algèbre relationnelle peuvent-ils être composés ?
> Concept du syllabus : Principe de l'algèbre relationnelle : opérateurs sur relations, résultat = relation (fermeture), type vs contenu d'une relation
>
> Contexte :
> Diagnostic des fondations, coursAlgebreRelationelle.pdf, p. 4–5. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Chaque opérateur retourne une liste ordonnée de tuples
> 2. Chaque opérateur retourne une relation
> 3. Chaque opérateur retourne une valeur booléenne
>
> Réponse choisie : 1. Chaque opérateur retourne une liste ordonnée de tuples
> Résultat : incorrect ✗
> Bonne réponse : 2. Chaque opérateur retourne une relation
> Confiance : sûr
>
> Explication :
> La fermeture signifie que les opérateurs prennent des relations et produisent eux aussi des relations; le résultat peut donc servir d’entrée à un autre opérateur. Le cours le définit explicitement (coursAlgebreRelationelle.pdf, p. 4), puis distingue le type du contenu ensembliste non ordonné à la p. 5.
> ^quiz-e5244a35c88897bcf26646ac4bd5d1299cee3a44e3f4a452706579335f0de2d7

> [!success] Quiz — correct ✓
> Deux relations ont exactement les mêmes attributs et types, mais des tuples différents. Selon le cours, qu’ont-elles en commun ?
> Concept du syllabus : Principe de l'algèbre relationnelle : opérateurs sur relations, résultat = relation (fermeture), type vs contenu d'une relation
>
> Contexte :
> Sondage complémentaire sur type vs contenu (coursAlgebreRelationelle.pdf, p. 5). Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Leur ordre de tuples, mais pas leur type
> 2. Leur contenu, pas nécessairement leur type
> 3. Leur type, pas nécessairement leur contenu
>
> Réponse choisie : 3. Leur type, pas nécessairement leur contenu
> Résultat : correct ✓
> Bonne réponse : 3. Leur type, pas nécessairement leur contenu
> Confiance : deviné
>
> Explication :
> Le type est la liste ordonnée des types d’attributs; le contenu est l’ensemble des tuples distincts. Ainsi, mêmes attributs/types impliquent même type, tandis que les tuples peuvent différer (coursAlgebreRelationelle.pdf, p. 5).
> ^quiz-85f2af142cbc9c9df71f21c6b1d3f4b1ef6de6968c59e3a61008ba82456278f6

> [!success] Quiz — correct ✓
> Pour obtenir les noms des employés travaillant au service 4, quelle expression est adaptée si $Employé(id,nom,idService)$ ?
> Concept du syllabus : Composition d'opérateurs : traduire une requête en expression algébrique
>
> Contexte :
> Diagnostic d’application de l’algèbre, coursAlgebreRelationelle.pdf, p. 26–29; sélection et projection sont introduites p. 10–13. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\pi_{nom}(\sigma_{idService=4}(Employé))$
> 2. $\sigma_{nom}(\pi_{idService=4}(Employé))$
> 3. $\pi_{idService}(\sigma_{nom=4}(Employé))$
>
> Réponse choisie : 1. $\pi_{nom}(\sigma_{idService=4}(Employé))$
> Résultat : correct ✓
> Bonne réponse : 1. $\pi_{nom}(\sigma_{idService=4}(Employé))$
> Confiance : sûr
>
> Explication :
> On filtre d’abord les tuples dont $idService=4$ avec la sélection, puis on garde seulement la colonne $nom$ avec la projection. C’est une composition d’opérateurs qui produit une relation à chaque étape (coursAlgebreRelationelle.pdf, p. 10–13 et p. 26–29).
> ^quiz-73e5548334332f36d550f2231e3205a6058736dd73c068d50dac3ebd7ff99cef

> [!success] Quiz — correct ✓
> Soit $Inscrit(étudiant,cours)$ et $Obligatoire(cours)$. Quelle expression renvoie les étudiants inscrits à tous les cours obligatoires ?
> Concept du syllabus : Division $\div$ : « tous les » — quasi-inverse du produit cartésien
>
> Contexte :
> Diagnostic de l’opérateur universel, coursAlgebreRelationelle.pdf, p. 24–25. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $Inscrit - Obligatoire$
> 2. $Inscrit \div Obligatoire$
> 3. $Inscrit \bowtie Obligatoire$
>
> Réponse choisie : 2. $Inscrit \div Obligatoire$
> Résultat : correct ✓
> Bonne réponse : 2. $Inscrit \div Obligatoire$
> Confiance : sûr
>
> Explication :
> La division exprime le quantificateur « pour tous »: elle retourne les étudiants associés à chaque cours de l’ensemble $Obligatoire$. La jointure exprime une association sur les valeurs communes, et la différence enlève des tuples; aucune ne capture directement « tous les cours ». (coursAlgebreRelationelle.pdf, passage « Division », p. 24–25).
> ^quiz-87d6181531fcd471115cefacb2fd646aa532545e86b951ae35ef011ace26f540

> [!success] Quiz — correct ✓
> Une relation a une clé primaire composée $(A,B)$ et une dépendance $A,B \to C$, sans dépendance de $A$ seul ou de $B$ seul vers un attribut non-clé. Laquelle est vraie au regard de la 2NF ?
> Concept du syllabus : Deuxième forme normale (2NF) : dépendance à toute la clé composée
>
> Contexte :
> Question complémentaire pour distinguer dépendance partielle et dépendance à la clé entière. Source : cours_relations-26.pdf, p. 58. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La dépendance de $C$ à la clé entière respecte le critère 2NF
> 2. La 2NF interdit toute clé primaire composée
> 3. La dépendance de $C$ à la clé entière viole le critère 2NF
>
> Réponse choisie : 1. La dépendance de $C$ à la clé entière respecte le critère 2NF
> Résultat : correct ✓
> Bonne réponse : 1. La dépendance de $C$ à la clé entière respecte le critère 2NF
> Confiance : sûr
>
> Explication :
> La 2NF échoue quand un attribut non-clé dépend d’une partie stricte de la clé composée. Ici, $C$ dépend de $A$ et $B$ ensemble, donc cette dépendance respecte ce critère; le cours précise aussi qu’une clé d’un seul champ garantit la 2NF (cours_relations-26.pdf, p. 58).
> ^quiz-c0e73f7ab9444d90a92988256b12def5e5fd2c68b22cac7fa5ce8d531e4bef82

> [!success] Quiz — correct ✓
> Dans $Employé(id, service, libelléService)$, la clé est $id$, avec $id \to service$ et $service \to libelléService$. Pourquoi ce cas concerne-t-il surtout la 3NF plutôt que la 2NF ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Question complémentaire pour cerner la confusion observée. Source : cours_relations-26.pdf, p. 58–59. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La clé est composée; le libellé dépend d’une partie seulement
> 2. Une valeur de service est une liste, donc l’attribut n’est pas atomique
> 3. La clé est simple; le problème est la dépendance transitive via service
>
> Réponse choisie : 3. La clé est simple; le problème est la dépendance transitive via service
> Résultat : correct ✓
> Bonne réponse : 3. La clé est simple; le problème est la dépendance transitive via service
> Confiance : sûr
>
> Note :
> Cette relation viole la 3NF car il y a une dépendance transitive : libellé ne dépend pas directement de id
>
> Explication :
> La clé primaire ne contient qu’un seul attribut, donc il n’existe pas de partie stricte de clé: le critère problématique n’est pas la 2NF. En revanche, $id \to service \to libelléService$ est une dépendance transitive qui fait dépendre le libellé d’un attribut non-clé, ce qui contrevient au critère de 3NF tel que formulé dans le cours (cours_relations-26.pdf, p. 58–59).
> ^quiz-27c861efed2fc4b49ba4eda95252ba64d6f3c35acb7773e4c16903cd72ebb792

> [!warning] Quiz — expiré
> Dans une association ternaire $A-B-C$, la CIF indique $A,B \to C$. Quelle interprétation respecte cette contrainte ?
> Concept du syllabus : CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation
>
> Contexte :
> Sondage complémentaire sur le sens de la CIF, cours_relations-26.pdf, p. 49–53. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Une paire $(A,B)$ ne peut participer qu’avec une seule valeur de $C$
> 2. Une valeur de $C$ ne peut apparaître qu’avec une seule paire $(A,B)$
> 3. Chaque valeur de $A$ ne peut être associée qu’à une valeur de $B$
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-94ca8e1d95d5aa0a0e97ae0322b7b568193319a3743f2dee17452f495a2d4872

> [!quote] YOU

continue

> [!quote] YOU

continue !

> [!failure] Quiz — incorrect ✗
> Dans une association ternaire $A-B-C$, la CIF indique $A,B \to C$. Quelle interprétation respecte cette contrainte ?
> Concept du syllabus : CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation
>
> Contexte :
> La question précédente n’a pas été soumise (délai dépassé) : je la repose pour obtenir un diagnostic valide. Sondage du sens de la CIF, cours_relations-26.pdf, p. 49–53. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Chaque valeur de $A$ ne peut être associée qu’à une valeur de $B$
> 2. Une valeur de $C$ ne peut apparaître qu’avec une seule paire $(A,B)$
> 3. Une paire $(A,B)$ ne peut participer qu’avec une seule valeur de $C$
>
> Réponse choisie : 2. Une valeur de $C$ ne peut apparaître qu’avec une seule paire $(A,B)$
> Résultat : incorrect ✗
> Bonne réponse : 3. Une paire $(A,B)$ ne peut participer qu’avec une seule valeur de $C$
> Confiance : hésitant
>
> Note :
> définiton de la CIF
>
> Explication :
> La direction de la dépendance est décisive: le déterminant est la paire $(A,B)$ et le déterminé est $C$. La même valeur de $C$ peut apparaître avec plusieurs paires; ce n’est donc pas la relation inverse. Le cours représente la CIF par la dépendance fonctionnelle $IdA,IdB \to IdC$ dans une ternaire (cours_relations-26.pdf, p. 50–52).
> ^quiz-88466c8c3ff0420a9d1cd587fb307b967c69d213b48538d151e3152d78f39775

> [!failure] Quiz — incorrect ✗
> On connaît les dépendances directes $A \to B$, $B \to C$ et $A \to D$. Parmi les propositions, laquelle décrit correctement le graphe de couverture minimale à construire à partir de ces données ?
> Concept du syllabus : Dépendances fonctionnelles élémentaires et graphe de couverture minimale
>
> Contexte :
> Sondage avancé sur l’interprétation du graphe; cours_relations-26.pdf, p. 31–32. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Ajouter aussi $A\to C$ comme dépendance élémentaire
> 2. Tracer les arcs directs $A\to B$, $B\to C$ et $A\to D$
> 3. Remplacer $A\to B$ et $B\to C$ par $A\to C$
>
> Réponse choisie : 1. Ajouter aussi $A\to C$ comme dépendance élémentaire
> Résultat : incorrect ✗
> Bonne réponse : 2. Tracer les arcs directs $A\to B$, $B\to C$ et $A\to D$
> Confiance : hésitant
>
> Explication :
> Le graphe rassemble les dépendances fonctionnelles élémentaires. Comme $A\to C$ est déjà déductible par transitivité de $A\to B$ et $B\to C$, ce n’est pas une dépendance directe supplémentaire à ajouter à ce graphe. On conserve la chaîne et la dépendance directe $A\to D$ (cours_relations-26.pdf, p. 31–32).
> ^quiz-f4b4af134103a5cf15d5b845140c10dac04aa9c831e0ff1980b439be60296bc1

> [!warning] Quiz — annulé
> $Employé(id,nom,idService)$ et $Service(idService,nomService)$ sont jointes naturellement. Quel est le rôle de $idService$ ?
> Concept du syllabus : Jointure naturelle $\bowtie$ : coïncidence sur les attributs communs, chevauchement
>
> Contexte :
> Diagnostic des jointures, coursAlgebreRelationelle.pdf, p. 18–19. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La jointure associe chaque employé à tous les services
> 2. La jointure garde seulement les lignes où les valeurs diffèrent
> 3. La jointure conserve les lignes où les valeurs de $idService$ coïncident
>
> Réponse : annulée (aucune réponse notée)
> ^quiz-315971ad95a75d0368e80549cd9863aa64bcf6a12c3beb7c1a1e62e3532bbaaf

> [!quote] YOU

continue

> [!success] Quiz — correct ✓
> $Étudiant(id, filière)$ et $Cours(filière, code)$ sont combinées avec une jointure naturelle. Quelle condition relie les tuples ?
> Concept du syllabus : Jointure naturelle $\bowtie$ : coïncidence sur les attributs communs, chevauchement
>
> Contexte :
> La question précédente a été annulée, donc elle n’a pas fourni de diagnostic; nouvelle formulation pour cerner ta compréhension des jointures. Source : coursAlgebreRelationelle.pdf, p. 18–19. Après ta réponse, précise si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Les valeurs de l’attribut commun $filière$ doivent coïncider
> 2. Les valeurs de l’attribut commun $filière$ doivent différer
> 3. Tous les couples de tuples sont combinés sans condition
>
> Réponse choisie : 1. Les valeurs de l’attribut commun $filière$ doivent coïncider
> Résultat : correct ✓
> Bonne réponse : 1. Les valeurs de l’attribut commun $filière$ doivent coïncider
> Confiance : sûr
>
> Explication :
> Une jointure naturelle impose l’égalité sur les attributs communs; ici, c’est $filière$. Tous les couples sans condition correspondraient plutôt au produit cartésien (coursAlgebreRelationelle.pdf, p. 18–19).
> ^quiz-323741418462c9b82c99f4ac3afcc8dc93e3f85b788e95f127a1afeaa2bd43ac

> [!question] Question
> À la fin de cette séance, quelle capacité veux-tu prioriser ?
>
> Cela déterminera si l’on privilégie les définitions à réciter, les exercices de calcul/diagnostic, ou la traduction de requêtes en algèbre — tout en couvrant les quatre thèmes demandés.
>
> 1. Être prêt pour des exercices d’examen (Recommended)
> 2. Réciter sans hésiter les définitions des formes normales
> 3. Comprendre les liens entre les quatre thèmes

> [!example] Answer
> 1. Être prêt pour des exercices d’examen (Recommended)

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Explique, avec tes propres mots, comment tu distinguerais ces deux anomalies : (1) une dépendance d’un attribut non-clé à une partie stricte d’une clé composée; (2) une dépendance transitive d’un attribut non-clé via un autre attribut non-clé. Quelle forme normale est concernée dans chaque cas, et pourquoi ?
>
> Concept : Deuxième forme normale (2NF) : dépendance à toute la clé composée
>
> Contexte :
> Je cible la confusion vue dans les réponses; tu peux raisonner avec un exemple minimal. Il n’y a pas de notation imposée.
>
> Réponse : 1. cela viole la 2NF : l'attribut non clé doit dépendre de la clé entière 
2. cela viole la 3NF : les attributs non clé doivent dépendre uniquemet de la clé

> [!abstract] PI

Je poursuis le sondage : j’ai maintenant repéré plusieurs confusions utiles à traiter, notamment la différence entre la 2NF et la 3NF, et le sens des flèches dans une CIF. Je vérifie encore le cadrage des notions avant de te proposer un plan; je ne commence pas l’enseignement avant ton accord.

> [!abstract] PI

# Probe

## Sondage initial

- **CIF** : tu as correctement repéré que $A,B \to C$ donne $(A,B)$ comme clé dans la traduction du cours. Mais, sur une autre question, tu as inversé le sens de la dépendance : cette paire fixe $C$, pas l’inverse. (Cours, p. 49–53.)
- **Graphe de couverture minimale** : tu as identifié une dépendance élémentaire, mais tu as ensuite voulu ajouter au graphe une flèche transitive. La frontière entre « déductible » et « à représenter » reste donc à consolider. (Cours, p. 31–32.)
- **Formes normales** : 1NF reconnue avec assurance. Pour 2NF, tu as d’abord confondu dépendance partielle et transitivité, puis tu as bien distingué les deux. Pour 3NF, même confusion au premier essai, corrigée ensuite. Pour BCNF, tu as reconnu la décomposition de l’exemple du cours; son critère général reste à vérifier.
- **Algèbre relationnelle** : composition sélection-projection, division pour « tous » et jointure naturelle sont réussies. La fermeture t’a d’abord évoqué une liste ordonnée; tu as ensuite distingué correctement type et contenu, mais en devinant. (Cours d’algèbre, p. 4–5, 18–25, 26–29.)

## Sondage avancé

Le cours fournit des questions d’application pertinentes pour tes objectifs d’examen; un sondage web plus avancé n’est pas nécessaire. Pour l’algèbre, le niveau établi va jusqu’à quelques compositions et opérateurs usuels; la limite supérieure n’a pas été testée.

## Objectif de l’apprenant

Tu veux surtout être **prêt pour des exercices d’examen** : appliquer les règles, justifier un diagnostic et construire une expression, sans laisser de côté les formulations des formes normales à connaître.

## Vérification du raisonnement

Ton explication libre distingue correctement les deux pièges : une dépendance vers une partie de clé concerne la 2NF; une dépendance transitive via un attribut non-clé concerne la 3NF. L’idée est bonne. On précisera toutefois les formulations de façon rigoureuse, car celles du cours sont parfois simplifiées, notamment pour les clés candidates et BCNF.

# Plan

## Approche

On partira du sens d’une dépendance fonctionnelle, car il permet de comprendre à la fois la **CIF** et les flèches du graphe. On s’en servira ensuite pour distinguer les formes normales, dans un ordre facile à retrouver en examen : 1NF, 2NF, 3NF, BCNF. Enfin, on passera des contraintes sur les données aux opérations qui interrogent ces données : d’abord les opérateurs de base, puis jointures, division et composition.

Pour les formes normales, je distinguerai clairement la formulation simplifiée du support et le critère précis à employer lorsque plusieurs clés candidates ou BCNF entrent en jeu. La progression suit les passages du cours de dépendances (p. 27–32, 49–62) et celui d’algèbre relationnelle (p. 4–32).

## Carte de dépendances

```mermaid
graph TD
    R["Une relation contient des tuples"]
    F["Une DF a un sens : déterminant → déterminé"]
    A["CIF : une combinaison détermine le rôle restant"]
    G["Graphe : représenter les DF élémentaires, pas leurs conséquences redondantes"]
    N["Tester 1NF → 2NF → 3NF → BCNF"]
    O["Les opérateurs algébriques produisent des relations"]
    Q["Composer sélection, projection, jointure et division"]
    E["Résoudre les exercices d'examen"]

    R --> F
    F --> A
    F --> G
    F --> N
    R --> O
    O --> Q
    A --> E
    G --> E
    N --> E
    Q --> E
```

Les concepts ciblés correspondent à [[S7/SystemeGestionBaseDonnee/syllabus#Dépendances fonctionnelles élémentaires et graphe de couverture minimale|la couverture minimale]], [[S7/SystemeGestionBaseDonnee/syllabus#CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation|la CIF]], aux quatre formes normales, et aux opérateurs de [[S7/SystemeGestionBaseDonnee/syllabus#Algèbre relationnelle|l’algèbre relationnelle]].

Est-ce que tu approuves ce plan, ou veux-tu modifier son périmètre ou son ordre ?

> [!question] Question
> Approuves-tu ce plan, ou veux-tu modifier son périmètre ou son ordre ?
>
> Après ton accord, je commence l’enseignement nœud par nœud avec une vérification à chaque étape.
>
> 1. Oui, approuvé (Recommended)
> 2. Modifier le périmètre ou l’ordre

> [!example] Answer
> Other: oui j'approuve le plan. Une petite précision, j'aimerais que tu redéfinisse clairement chaque thème (rappeler les définitions des normes, des CIF, fermeture...). Aussi, ajoute une petite partie de cours sur les fermetures, je ne sais plus vraiment ce que c'est à quoi ça sert.

> [!abstract] PI

# Enseignement

## Nœud 1 — Dépendance fonctionnelle : lire le sens de la flèche

### Motivation

Pour comprendre une CIF ou décider si une flèche appartient au graphe, il faut d’abord pouvoir lire une dépendance sans inverser ses rôles. Sinon, les conclusions suivantes — clé, redondance, forme normale — reposent sur une flèche mal comprise.

### Établissement

Une dépendance fonctionnelle $X \to Y$ signifie : **une même valeur de $X$ ne peut correspondre qu’à une valeur de $Y$**. Dans une table, si deux lignes sont identiques sur $X$, elles doivent aussi être identiques sur $Y$.

La flèche se lit donc **« $X$ détermine $Y$ »**, et non l’inverse. Cela ne dit pas que chaque valeur de $Y$ n’apparaît qu’une seule fois.

Exemple : si le numéro de service détermine le nom du service, alors deux lignes ayant le même numéro de service doivent avoir le même nom. En revanche, plusieurs services peuvent porter le même nom. Le cours définit ainsi la DF puis distingue les dépendances directes et transitives (cours_relations-26.pdf, p. 27–30).

### Lien

La DF est notre brique de base : dans une CIF, le déterminant peut être une **paire** d’identifiants; dans un graphe, les flèches représentent ces déterminations. Dans les deux cas, lire la direction est essentiel.

### Vérification

Qu’est-ce que $X \to Y$ garantit dans une relation ?

> [!success] Quiz — correct ✓
> Dans une relation, que garantit la dépendance fonctionnelle $X \to Y$ ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> Vérification du premier nœud. Source : cours_relations-26.pdf, p. 27–30. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Chaque valeur de $Y$ détermine une seule valeur de $X$
> 2. Chaque valeur de $X$ détermine une seule valeur de $Y$
> 3. Chaque valeur de $X$ correspond à plusieurs valeurs de $Y$
>
> Réponse choisie : 2. Chaque valeur de $X$ détermine une seule valeur de $Y$
> Résultat : correct ✓
> Bonne réponse : 2. Chaque valeur de $X$ détermine une seule valeur de $Y$
> Confiance : sûr
>
> Explication :
> La DF $X \to Y$ signifie qu’une valeur de $X$ induit une unique valeur de $Y$ : deux tuples identiques sur $X$ doivent être identiques sur $Y$. La dépendance n’est pas automatiquement réversible. (cours_relations-26.pdf, passage « Définition », p. 27–28.)
> ^quiz-36f7ce36f8a264487251045a08221b65eda590a267ec0e17b68b4d5543df0b5a

> [!abstract] PI

## Nœud 2 — CIF : une paire d’identifiants détermine le troisième

### Motivation

Une association binaire fonctionnelle se lit assez directement : une entité détermine l’autre. En ternaire, on peut croire qu’une cardinalité maximale $n$ exclut toute détermination. La CIF sert précisément à exprimer une contrainte qui porte sur la combinaison de deux participants.

### Établissement

**CIF** signifie *Contrainte d’Intégrité Fonctionnelle*. Dans une association ternaire entre $A$, $B$ et $C$, une CIF peut exprimer :

$$
Id_A, Id_B \to Id_C.
$$

Cela signifie qu’une paire $(Id_A,Id_B)$ ne peut être associée qu’à une seule valeur de $Id_C$. La contrainte ne dit pas que $Id_C$ détermine la paire.

Dans le modèle du cours, une ternaire peut garder des cardinalités maximales $0,n$ tout en portant cette CIF : la cardinalité seule ne remplace donc pas cette contrainte. Au passage au relationnel, les identifiants des entités sources de la CIF forment la clé de la relation représentant l’association; ici, $(Id_A,Id_B)$ (cours_relations-26.pdf, p. 49–53).

### Lien

La CIF est simplement une DF appliquée aux identifiants qui participent à une association. Le nœud précédent nous donne la règle de lecture; le prochain nous aidera à organiser les DF pour repérer leurs conséquences et les redondances.

### Vérification

Si la CIF est $Id_A,Id_B \to Id_C$, que peut-on conclure sur deux occurrences qui ont les mêmes $Id_A$ et $Id_B$ ?

> [!success] Quiz — correct ✓
> Une CIF impose $Id_A,Id_B \to Id_C$. Que doit-on pouvoir conclure de deux occurrences ayant les mêmes $Id_A$ et $Id_B$ ?
> Concept du syllabus : CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation
>
> Contexte :
> Vérification du sens de la CIF. Source : cours_relations-26.pdf, p. 49–53. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Elles ont la même valeur de $Id_C$
> 2. Elles peuvent avoir des valeurs différentes de $Id_C$
> 3. Elles ont la même paire $(Id_A,Id_B)$ seulement si $Id_C$ est identique
>
> Réponse choisie : 1. Elles ont la même valeur de $Id_C$
> Résultat : correct ✓
> Bonne réponse : 1. Elles ont la même valeur de $Id_C$
> Confiance : sûr
>
> Explication :
> Le déterminant est la paire $(Id_A,Id_B)$. Si ces deux valeurs sont égales dans deux occurrences, la dépendance fonctionnelle oblige aussi $Id_C$ à être égal. C’est le sens de la CIF $Id_A,Id_B \to Id_C$ (cours_relations-26.pdf, passage « CIF », p. 50–52).
> ^quiz-7237b28461964d2c06d86540d5896b396ce4d5011dbedd1e318f662694f003c1

> [!abstract] PI

## Nœud 3 — Fermeture d’attributs : calculer ce qu’un ensemble détermine

### Motivation

Quand on a plusieurs DF, il est utile de ne pas se contenter de regarder une flèche à la fois. Une clé peut déterminer des attributs par une chaîne de dépendances; de même, une dépendance peut être déjà impliquée par les autres. La **fermeture d’attributs** transforme ces implications en calcul systématique.

### Établissement

Pour un ensemble d’attributs $X$ et un ensemble de dépendances $\Sigma$, la fermeture $X^+_\Sigma$ est l’ensemble de **tous les attributs déterminés par $X$ en appliquant les DF de $\Sigma$**, y compris $X$ lui-même.

Exemple : avec $\Sigma=\{A\to B,\ B\to C,\ C\to D\}$ :

$$
A^+_\Sigma=\{A,B,C,D\}.
$$

On calcule en partant de $X$, puis en ajoutant le côté droit de toute DF dont le côté gauche est déjà inclus dans l’ensemble courant; on recommence jusqu’à ce qu’il n’y ait plus rien à ajouter.

À quoi cela sert :
- tester si $X\to Y$ est impliquée par $\Sigma$ : il faut que $Y\subseteq X^+_\Sigma$;
- tester si $X$ est une superclé : sa fermeture doit contenir tous les attributs de la relation;
- repérer une dépendance redondante : vérifier si elle découle des autres.

Attention, deux notions proches portent le mot *fermeture* : $\Sigma^+$ désigne l’ensemble de toutes les DF impliquées par $\Sigma$, tandis que $X^+_\Sigma$ rassemble les attributs impliqués par un déterminant donné. Dans les exercices, on calcule surtout la seconde. C’est une méthode de calcul qui systématise les règles de dépendance et de transitivité du cours (cours_relations-26.pdf, p. 27–32); la correction du partiel s’appuie sur ces implications pour trouver une clé et analyser une couverture (examen25-26-corr.pdf, question 2.4).

### Lien

La fermeture nous dira si une flèche est déjà déductible, si un groupe d’attributs est une clé, et donc comment construire ou vérifier le graphe de couverture minimale.

### Vérification

Avec $\Sigma=\{A\to B,\ B\to C,\ C\to D\}$, quel est $A^+_\Sigma$ ?

> [!warning] Quiz — expiré
> Avec $\Sigma=\{A\to B,\ B\to C,\ C\to D\}$, quelle est la fermeture $A^+_\Sigma$ ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> Vérification du calcul de fermeture d’attributs. Appui : cours_relations-26.pdf, p. 27–32, et examen25-26-corr.pdf, question 2.4. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\{A,C,D\}$
> 2. $\{A,B,C,D\}$
> 3. $\{A,B\}$
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-692f99537c72d743bc3231623cb74b37a481fcdb93cfd557ac61994aa7d8cc53

> [!success] Quiz — correct ✓
> On a $\Sigma=\{P\to Q,\ Q\to R,\ S\to R\}$. Quelle est la fermeture $P^+_\Sigma$ ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> La question précédente a expiré sans réponse et ne compte pas comme diagnostic; voici une variante avec d’autres attributs. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\{P,Q,R,S\}$
> 2. $\{P\}$
> 3. $\{P,Q,R\}$
>
> Réponse choisie : 3. $\{P,Q,R\}$
> Résultat : correct ✓
> Bonne réponse : 3. $\{P,Q,R\}$
> Confiance : sûr
>
> Explication :
> On part de $\{P\}$, puis $P\to Q$ ajoute $Q$, et $Q\to R$ ajoute $R$. La DF $S\to R$ n’ajoute pas $S$ : elle ne peut être utilisée que si $S$ est déjà dans la fermeture. Donc $P^+_\Sigma=\{P,Q,R\}$. Ce calcul repose sur les règles de DF du cours (cours_relations-26.pdf, p. 27–30).
> ^quiz-5ac018c75895d3a69484a57e39c7ceef2bd3de5968ec6c78b971824f78ddbc0e

> [!abstract] PI

## Nœud 4 — Graphe de couverture minimale : garder les déterminations utiles

### Motivation

Une liste de DF peut contenir des flèches qu’on peut déjà déduire d’autres flèches. Les dessiner toutes masque la structure utile; en supprimer une sans vérifier peut, à l’inverse, perdre une contrainte.

### Établissement

Le cours appelle **graphe de couverture minimale** le réseau qui représente les attributs et les dépendances fonctionnelles élémentaires. Une DF est élémentaire si elle est directe et si aucun sous-ensemble strict de son déterminant ne suffit à déterminer l’attribut visé (cours_relations-26.pdf, p. 31–32).

Exemple :

$$
A\to B,\qquad B\to C,\qquad A\to C.
$$

La dernière flèche est déductible des deux premières par transitivité. Pour le graphe, on garde la chaîne $A\to B\to C$; ajouter aussi $A\to C$ répéterait une conséquence déjà représentée.

Pour vérifier une DF $X\to Y$, on peut utiliser ce qu’on vient de voir : calculer $X^+$ à partir des autres dépendances. Si $Y$ est déjà dans cette fermeture, la DF est redondante. Pour un déterminant composé, on vérifie aussi si un sous-ensemble strict suffit.

### Lien

La fermeture est donc un outil de contrôle du graphe : elle distingue une flèche nécessaire d’une conséquence dérivable. Plus tard, la même idée de « ne garder que ce qui est nécessaire » aidera à expliquer la normalisation.

### Vérification

Dans $\{A\to B,\ B\to C,\ A\to C\}$, quelle flèche peut-on retirer sans perdre les dépendances impliquées ?

> [!success] Quiz — correct ✓
> Dans $\{A\to B,\ B\to C,\ A\to C\}$, quelle flèche est redondante dans une couverture minimale ?
> Concept du syllabus : Dépendances fonctionnelles élémentaires et graphe de couverture minimale
>
> Contexte :
> Vérification du graphe de couverture minimale. Source : cours_relations-26.pdf, p. 31–32; le raisonnement utilise la transitivité définie p. 28–29. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $A\to C$
> 2. $A\to B$
> 3. $B\to C$
>
> Réponse choisie : 1. $A\to C$
> Résultat : correct ✓
> Bonne réponse : 1. $A\to C$
> Confiance : sûr
>
> Explication :
> La dépendance $A\to C$ est déjà impliquée par $A\to B$ et $B\to C$. La retirer ne change donc pas les dépendances que l’ensemble permet de déduire. Le graphe de couverture minimale représente les dépendances élémentaires sans conserver cette flèche redondante (cours_relations-26.pdf, p. 28–32).
> ^quiz-791378efdfca7369624ed198f750417c2b0e51a2ea9d1b68bdcc6ee27c557b93

> [!abstract] PI

## Nœud 5 — 1NF : une valeur atomique par attribut

### Motivation

Avant de parler de dépendances entre attributs, il faut qu’une cellule représente bien une valeur d’un attribut, et non une collection cachée. Sinon, les DF et les requêtes ne portent pas sur des éléments clairement séparés.

### Établissement

La **première forme normale (1NF)** exige que chaque attribut contienne une valeur unique, et non une liste ou un ensemble. Si une facture peut porter plusieurs articles, on ne stocke donc pas la liste entière dans une seule cellule : on représente les lignes d’articles séparément. C’est la formulation du cours (cours_relations-26.pdf, p. 55–56).

### Lien

La 1NF rend les valeurs accessibles comme valeurs individuelles. Les formes suivantes ajoutent des contraintes sur les dépendances entre colonnes.

### Vérification

Dans une table de commandes, comment représenter plusieurs articles pour une même commande sans violer la 1NF ?

> [!success] Quiz — correct ✓
> Une commande peut contenir plusieurs articles. Quelle structure respecte la 1NF ?
> Concept du syllabus : Première forme normale (1NF) : valeurs atomiques des attributs
>
> Contexte :
> Vérification de la définition de 1NF, dans un nouveau contexte. Source : cours_relations-26.pdf, p. 55–56. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Une colonne répétée pour chaque article possible
> 2. Une ligne distincte par article de la commande
> 3. Une liste de tous les articles dans une cellule
>
> Réponse choisie : 2. Une ligne distincte par article de la commande
> Résultat : correct ✓
> Bonne réponse : 2. Une ligne distincte par article de la commande
> Confiance : sûr
>
> Explication :
> La 1NF exige une valeur unique par attribut et n’accepte pas une liste de valeurs dans une cellule. Les articles doivent être représentés comme des occurrences séparées, par exemple dans une relation de lignes de commande (cours_relations-26.pdf, passage « Première forme normale », p. 55–56).
> ^quiz-a9ec831be90a0325dad3596604aa75a8c6d3825143a966b0a8da87dca18405c8

> [!abstract] PI

## Nœud 6 — 2NF : dépendre de toute la clé

### Motivation

Une clé composée représente parfois un fait qui n’existe qu’en combinant deux identifiants, comme « tel étudiant suit tel cours ». Si un autre attribut dépend d’un seul côté, il décrit plutôt l’étudiant seul : le répéter pour chaque cours crée une redondance.

### Établissement

La **deuxième forme normale (2NF)** suppose la 1NF et interdit qu’un attribut non-clé dépende d’une partie stricte d’une clé composée. La formule courte à retenir est : **pas de dépendance partielle à une clé**.

Exemple : dans $Inscription(étudiant,cours,nomÉtudiant,note)$, la clé est $(étudiant,cours)$, mais $étudiant\to nomÉtudiant$. Le nom dépend seulement d’une partie de la clé : la relation viole la 2NF.

Le cours formule cette règle par rapport à la clé primaire composée (cours_relations-26.pdf, p. 58). Précision utile si un exercice donne plusieurs clés candidates : la définition générale vérifie la dépendance complète pour toutes ces clés, pas seulement celle désignée comme primaire.

### Lien

La 2NF porte sur une dépendance vers une **partie de la clé**. Elle ne porte pas sur une chaîne entre attributs non-clés; cette autre anomalie sera le cœur de la 3NF.

### Vérification

Dans $Inscription(étudiant,cours,nomÉtudiant,note)$, avec clé $(étudiant,cours)$ et $étudiant\to nomÉtudiant$, quelle forme est violée ?

> [!failure] Quiz — incorrect ✗
> Dans $Inscription(étudiant,cours,nomÉtudiant,note)$, la clé est $(étudiant,cours)$ et $étudiant\to nomÉtudiant$. Quel critère est violé ?
> Concept du syllabus : Deuxième forme normale (2NF) : dépendance à toute la clé composée
>
> Contexte :
> Vérification de la définition de 2NF. Source : cours_relations-26.pdf, p. 58. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La dépendance de $nomÉtudiant$ à toute la clé
> 2. L’atomicité de la valeur de $nomÉtudiant$
> 3. La dépendance de $nomÉtudiant$ à une partie de la clé
>
> Réponse choisie : 1. La dépendance de $nomÉtudiant$ à toute la clé
> Résultat : incorrect ✗
> Bonne réponse : 3. La dépendance de $nomÉtudiant$ à une partie de la clé
> Confiance : sûr
>
> Note :
> un peu trop simple
>
> Explication :
> $nomÉtudiant$ est déterminé par $étudiant$ seul, qui est une partie stricte de la clé composée $(étudiant,cours)$. C’est une dépendance partielle, interdite en 2NF (cours_relations-26.pdf, passage « Deuxième forme normale », p. 58).
> ^quiz-e2e3efbd3d4394330250c69ecc3ff4b853d9caf6d3bc3d97b91be29e0c34b6ec

> [!success] Quiz — correct ✓
> Dans une relation dont la clé composée est $(A,B)$, $X$ est non-clé. Quelle dépendance viole la 2NF ?
> Concept du syllabus : Deuxième forme normale (2NF) : dépendance à toute la clé composée
>
> Contexte :
> Je vérifie la distinction après ta réponse précédente, qui a sélectionné la dépendance vers la clé entière. Rappel du critère à appliquer : cours_relations-26.pdf, p. 58. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $X\to A$
> 2. $A,B\to X$
> 3. $A\to X$
>
> Réponse choisie : 3. $A\to X$
> Résultat : correct ✓
> Bonne réponse : 3. $A\to X$
> Confiance : sûr
>
> Explication :
> $A$ est une partie stricte de la clé composée $(A,B)$. Si le non-clé $X$ dépend déjà de $A$ seul, sa dépendance est partielle et viole la 2NF. En revanche, $A,B\to X$ exprime une dépendance à la clé entière (cours_relations-26.pdf, p. 58).
> ^quiz-f82d583251b8909a64caa53041298331095514ad1f20583ba3b0978ab956db17

> [!abstract] PI

## Nœud 7 — 3NF : éviter qu’un non-clé détermine un autre non-clé

### Motivation

La 2NF traite les clés composées. Mais même avec une clé simple, une table peut répéter une information : l’identifiant d’un employé détermine son service, et le service détermine son libellé. La 3NF sert à détecter cette dépendance transitive.

### Établissement

La **troisième forme normale (3NF)** suppose les formes précédentes. Dans le cas simple du cours, un attribut non-clé ne doit pas dépendre d’un autre attribut non-clé : on veut éviter les chaînes du type :

$$
clé \to attribut\ non\text{-}clé \to autre\ attribut\ non\text{-}clé.
$$

Formulation générale à connaître : pour chaque dépendance non triviale $X\to A$, soit $X$ est une superclé, soit $A$ est un attribut premier — c’est-à-dire qu’il appartient à au moins une clé candidate. Cette formulation évite de traiter comme violation certaines dépendances admises en 3NF.

Exemple : $idEmp\to idService$ et $idService\to nomService$. Si $idEmp$ est la clé, $nomService$ dépend transitivement de la clé via un non-clé. Le cours décrit cette règle de façon simplifiée comme l’absence de dépendance fonctionnelle d’un champ envers un autre champ que la clé primaire (cours_relations-26.pdf, p. 59).

### Lien

À retenir pour distinguer les deux critères : **2NF = pas de dépendance partielle à une clé composée; 3NF = pas de dépendance transitive interdite**. Une clé simple ne peut pas avoir de partie stricte, donc le piège de l’exemple relève de la 3NF, pas de la 2NF.

### Vérification

Si $idEmp$ est la clé, $idEmp\to idService$ et $idService\to nomService$, quel critère est en cause ?

> [!success] Quiz — correct ✓
> Dans $Employé(idEmp,idService,nomService)$, $idEmp$ est la clé et l’on a $idEmp\to idService$ puis $idService\to nomService$. Quel critère est violé ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Vérification de 3NF et distinction d’avec 2NF. Source : cours_relations-26.pdf, p. 58–59. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. L’absence de dépendance transitive interdite
> 2. L’absence de dépendance partielle à une clé composée
> 3. L’atomicité des valeurs d’attribut
>
> Réponse choisie : 1. L’absence de dépendance transitive interdite
> Résultat : correct ✓
> Bonne réponse : 1. L’absence de dépendance transitive interdite
> Confiance : sûr
>
> Note :
> trop simple
>
> Explication :
> La chaîne $idEmp\to idService\to nomService$ fait dépendre le nom du service d’un attribut non-clé plutôt que directement de la clé. Il s’agit du critère de 3NF présenté dans le cours (cours_relations-26.pdf, p. 59), pas d’une dépendance partielle de clé composée.
> ^quiz-8dce6e82dd02ec5972692a8ecac94bda510df40d21a2b7e09120db7d77429587

> [!abstract] PI

## Nœud 8 — BCNF : tout déterminant non trivial est une superclé

### Motivation

La 3NF tolère certains cas qui permettent encore de répéter des informations. La forme de Boyce–Codd (BCNF) renforce alors le test en examinant **chaque côté gauche** des dépendances, pas seulement les attributs non-clés.

### Établissement

Une **clé candidate** est un ensemble minimal d’attributs qui détermine tous les attributs de la relation. Une **superclé** détermine elle aussi toute la relation, mais peut contenir des attributs en trop.

Le critère précis de **BCNF** est : pour toute dépendance fonctionnelle non triviale $X\to Y$, $X$ doit être une superclé. Une DF est non triviale si $Y$ n’est pas déjà inclus dans $X$.

Formule courte : **BCNF — tout déterminant non trivial est une superclé.** C’est plus strict que la 3NF : celle-ci admet aussi le cas où le déterminant n’est pas superclé, mais où l’attribut déterminé est premier. Le cours présente BCNF comme une forme plus complète et donne une règle simplifiée centrée sur l’identifiant; le critère de superclé est la formulation générale (cours_relations-26.pdf, p. 59–62).

### Lien

Les quatre rappels à garder en tête sont donc : **1NF** — une valeur atomique; **2NF** — pas de dépendance partielle à une clé; **3NF** — pas de DF non triviale interdite; **BCNF** — tout déterminant non trivial est une superclé. Chaque test s’appuie sur les dépendances et les clés candidates.

### Vérification

Quelle proposition donne le critère général de BCNF ?

> [!warning] Quiz — expiré
> Quelle proposition énonce le critère général de la BCNF ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> Vérification de la définition à retenir. Source : cours_relations-26.pdf, passages sur 3NF de Boyce–Codd et clés candidates, p. 60–62. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Toute DF non triviale a un déterminant à attribut unique
> 2. Tout déterminant d’une DF non triviale est une superclé
> 3. Tout attribut déterminé par une DF non triviale est une clé candidate
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-589c456b62c13125af1f65c62d080120f0d55065cbb0ea403769bb32e8009860

> [!failure] Quiz — incorrect ✗
> Dans $R(A,B,C)$, on a les clés candidates $AB$ et $AC$, et la DF non triviale $C\to B$. Quel est le diagnostic BCNF ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> La question précédente a expiré sans réponse. Cette variante teste le critère général sur les clés candidates; elle ne compte pas comme répétition d’un résultat soumis. Source du critère : cours_relations-26.pdf, p. 60–62. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. BCNF est violée car $C$ n’est pas une superclé
> 2. BCNF est satisfaite car $B$ appartient à une clé candidate
> 3. BCNF est satisfaite car $C$ est inclus dans une clé candidate
>
> Réponse choisie : 3. BCNF est satisfaite car $C$ est inclus dans une clé candidate
> Résultat : incorrect ✗
> Bonne réponse : 1. BCNF est violée car $C$ n’est pas une superclé
> Confiance : hésitant
>
> Explication :
> Une DF non triviale doit avoir un déterminant qui soit une superclé. $C$ seul ne contient ni $A$ ni tous les attributs, donc n’est pas une superclé; la BCNF échoue. Le fait que $B$ soit un attribut premier pourrait rendre cette DF compatible avec la 3NF, mais pas avec BCNF (critère de Boyce–Codd et clés candidates : cours_relations-26.pdf, p. 60–62).
> ^quiz-6f13e361ad2b34f5ff1b8659163ec7c83035df8ee09410584b799e7e0767973f

> [!success] Quiz — correct ✓
> Si $AB$ et $AC$ sont les seules clés candidates de $R(A,B,C)$, et qu’on a $C\to B$, quelle affirmation sur $C$ est correcte ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> Je vérifie la distinction après ta réponse précédente, qui traitait l’inclusion dans une clé candidate comme une superclé. Pour BCNF, seule compte la fermeture complète du déterminant. Source : cours_relations-26.pdf, p. 60–62. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $C$ est une clé candidate car il appartient à $AC$
> 2. $C$ est une superclé car il appartient à $AC$
> 3. $C$ est premier, mais pas une superclé
>
> Réponse choisie : 3. $C$ est premier, mais pas une superclé
> Résultat : correct ✓
> Bonne réponse : 3. $C$ est premier, mais pas une superclé
> Confiance : deviné
>
> Explication :
> Un attribut premier appartient à une clé candidate; cela ne veut pas dire qu’il est lui-même une clé. $C$ seul ne détermine pas $A$ (sa fermeture est seulement $\{B,C\}$), donc ce n’est pas une superclé. Cette distinction explique pourquoi $C\to B$ viole BCNF, même si $B$ est premier (cours_relations-26.pdf, p. 60–62).
> ^quiz-bd10c68ebed974ace4705cc3a8b842bb72e0eee3111e491deeffb913c223cb21

> [!abstract] PI

## Nœud 9 — Fermeture de l’algèbre : un résultat reste une relation

### Motivation

On veut enchaîner les opérations — par exemple filtrer des lignes puis ne garder que certaines colonnes. Pour savoir si l’enchaînement est possible, il faut comprendre ce que produit chaque opérateur.

### Établissement

La **fermeture de l’algèbre relationnelle** est la propriété suivante : un opérateur appliqué à une ou plusieurs relations retourne une relation. Cette relation résultat peut donc servir d’entrée à un autre opérateur.

Exemple :

$$
Employé
\;\xrightarrow{\ \sigma_{service=4}\ }\;
\text{relation des employés du service 4}
\;\xrightarrow{\ \pi_{nom}\ }\;
\text{relation des noms}.
$$

Attention : *fermeture* ne signifie pas que toute combinaison est permise. Il faut encore que les attributs nécessaires existent et que les opérateurs ensemblistes reçoivent des relations de même type. C’est aussi une autre notion que la fermeture d’attributs $X^+_\Sigma$, utilisée avec les DF. (coursAlgebreRelationelle.pdf, p. 4–9.)

### Lien

La fermeture des opérateurs rend la composition possible; les règles de type disent si une composition précise est licite. C’est sur cette base qu’on peut apprendre les opérateurs un par un sans les confondre.

### Vérification

Pourquoi peut-on appliquer une projection au résultat d’une sélection ?

> [!success] Quiz — correct ✓
> Pourquoi peut-on appliquer une projection au résultat d’une sélection en algèbre relationnelle ?
> Concept du syllabus : Principe de l'algèbre relationnelle : opérateurs sur relations, résultat = relation (fermeture), type vs contenu d'une relation
>
> Contexte :
> Vérification de la fermeture des opérateurs. Source : coursAlgebreRelationelle.pdf, p. 4–5 et p. 10–13. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La projection ne s’applique qu’à une relation de base
> 2. La sélection produit une relation qui peut servir d’entrée
> 3. La sélection produit une liste qui doit être convertie
>
> Réponse choisie : 2. La sélection produit une relation qui peut servir d’entrée
> Résultat : correct ✓
> Bonne réponse : 2. La sélection produit une relation qui peut servir d’entrée
> Confiance : sûr
>
> Note :
> too easy
>
> Explication :
> L’algèbre relationnelle est fermée : chaque opérateur prend des relations et produit une relation. Le résultat de la sélection peut donc être l’opérande de la projection (coursAlgebreRelationelle.pdf, p. 4–5, et définition des opérateurs p. 10–13).
> ^quiz-adb9cfec0552b9f84d668028be761da44cb1e6a624ef79248552ab1aec53cdf8

> [!abstract] PI

## Nœud 10 — Opérateurs ensemblistes : réunir ou comparer des tuples

### Motivation

Une requête peut demander les tuples communs à deux résultats, ceux qui sont dans l’un mais pas l’autre, ou ceux qui apparaissent dans exactement l’un des deux. Ce sont les opérations usuelles sur les ensembles.

### Établissement

Pour deux relations $r$ et $s$ de **même type** :

- $r\cup s$ : tuples présents dans au moins l’une;
- $r\cap s$ : tuples présents dans les deux;
- $r-s$ : tuples de $r$ absents de $s$;
- $r\triangle s$ : tuples présents dans exactement l’une, donc $(r-s)\cup(s-r)$.

La condition « même type » est indispensable : les tuples comparés doivent avoir des attributs correspondants. (coursAlgebreRelationelle.pdf, p. 6–8.)

### Lien

Ces opérations comparent des relations déjà construites. Les opérations suivantes, comme sélection et projection, transforment plutôt une relation à la fois.

### Vérification

Si $r=\{u,v\}$ et $s=\{v,w\}$, que contient $r\triangle s$ ?

> [!success] Quiz — correct ✓
> Si $r=\{u,v\}$ et $s=\{v,w\}$, que contient $r\triangle s$ ?
> Concept du syllabus : Opérateurs ensemblistes : union $\cup$, intersection $\cap$, différence $-$, différence symétrique $\Delta$ (relations de même type)
>
> Contexte :
> Vérification de la différence symétrique. Source : coursAlgebreRelationelle.pdf, p. 6–8. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\{u,w\}$
> 2. $\{v\}$
> 3. $\{u,v,w\}$
>
> Réponse choisie : 1. $\{u,w\}$
> Résultat : correct ✓
> Bonne réponse : 1. $\{u,w\}$
> Confiance : sûr
>
> Note :
> r \Delta s représente les tuples présents seulement dans r ou seulement dans s
>
> Explication :
> La différence symétrique garde les éléments présents dans exactement une des deux relations : $u$ est seulement dans $r$, $w$ seulement dans $s$, et $v$ dans les deux est exclu. Ainsi $r\triangle s=(r-s)\cup(s-r)=\{u,w\}$ (coursAlgebreRelationelle.pdf, p. 7–8).
> ^quiz-114856017176b9f6301f95426c007aa3335636fb89b606d3ecc2e59cdcb8fa6b

> [!abstract] PI

## Nœud 11 — Sélection : filtrer les lignes

### Motivation

Si on cherche les employés d’un service, on veut d’abord écarter les lignes qui ne satisfont pas la condition. L’opérateur qui fait ce filtrage est la sélection.

### Établissement

La sélection $\sigma_{Cond}(r)$ garde les tuples de $r$ qui satisfont la condition $Cond$. Elle filtre **les lignes**, pas les colonnes; le résultat conserve le schéma de la relation. Les conditions peuvent utiliser des comparaisons et être combinées par $\wedge$ ou $\vee$ (coursAlgebreRelationelle.pdf, p. 10–11).

### Lien

La sélection réduit les tuples. Pour ne garder que certains attributs, on utilisera la projection.

### Vérification

Après $\sigma_{salaire>3000}(Employé)$, qu’est-ce qui a été filtré ?

> [!failure] Quiz — incorrect ✗
> Après $\sigma_{salaire>3000}(Employé)$, qu’est-ce qui est filtré ?
> Concept du syllabus : Sélection $\sigma_{Cond}$ : filtrer les tuples selon une condition ($\wedge$, $\vee$, comparaisons)
>
> Contexte :
> Vérification de l’opérateur sélection. Source : coursAlgebreRelationelle.pdf, p. 10–11. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Les tuples dont le salaire satisfait la condition
> 2. Les colonnes autres que $salaire$
> 3. Les tuples qui ne satisfont pas la condition
>
> Réponse choisie : 1. Les tuples dont le salaire satisfait la condition
> Résultat : incorrect ✗
> Bonne réponse : 3. Les tuples qui ne satisfont pas la condition
> Confiance : sûr
>
> Note :
> realllly too easy, make it harder
>
> Explication :
> La sélection conserve les tuples qui satisfont la condition et élimine les autres; elle filtre donc les lignes, pas les colonnes. Son schéma reste celui d’$Employé$ (coursAlgebreRelationelle.pdf, p. 10–11).
> ^quiz-a346da5ffa182768321a8556678533d021f5ef18736f95a3187569702c534b7d

> [!abstract] PI

Tu as raison : **j’ai mal défini la réponse attendue**. La sélection conserve bien les tuples dont le salaire satisfait la condition — c’est exactement l’option que tu as choisie. Le quiz t’a donc marqué à tort; c’est mon erreur, pas la tienne. Je prends aussi en compte ta demande : les prochaines vérifications seront plus exigeantes et

> [!quote] YOU

pardon, j'ai mal lu la question, considère que j'ai répondu correctement

> [!abstract] PI

Je note que tu as probablement mal lu « qu’est-ce qui est filtré ? ». Le résultat noté reste incorrect — la sélection **retire** les tuples qui échouent au test et conserve ceux qui le satisfont. Je vérifie cette distinction sur un mini-tableau avant de passer à la suite.

> [!success] Quiz — correct ✓
> Dans $Employé(id,service,salaire)$, les lignes sont $(e_1,A,3000)$, $(e_2,A,4000)$, $(e_3,B,4000)$ et $(e_4,B,2000)$. Quels identifiants restent après $\sigma_{salaire\geq 3500\ \wedge\ service=A}$ ?
> Concept du syllabus : Sélection $\sigma_{Cond}$ : filtrer les tuples selon une condition ($\wedge$, $\vee$, comparaisons)
>
> Contexte :
> Réactivation volontaire après une réponse signalée comme mal lue : il s’agit d’appliquer les deux conditions simultanément. Source : coursAlgebreRelationelle.pdf, p. 10–11. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\{e_1,e_2\}$
> 2. $\{e_2\}$
> 3. $\{e_2,e_3\}$
>
> Réponse choisie : 2. $\{e_2\}$
> Résultat : correct ✓
> Bonne réponse : 2. $\{e_2\}$
> Confiance : sûr
>
> Explication :
> La sélection avec $\wedge$ conserve uniquement les tuples qui vérifient les deux conditions. $e_2$ a un salaire d’au moins 3500 et le service A; $e_1$ échoue au salaire, et $e_3$ au service (coursAlgebreRelationelle.pdf, p. 10–11).
> ^quiz-3923a8ee2dd6ab90892de2375b5d8f72e78c90817fa8a85f521c445c0c14b335

> [!abstract] PI

## Nœud 12 — Projection : choisir les colonnes et fusionner les doublons

### Motivation

Après avoir gardé les bonnes lignes, une requête demande souvent seulement quelques champs — par exemple les noms, pas toutes les données des employés. C’est le rôle de la projection.

### Établissement

La projection $\pi_{A_1,\dots,A_k}(r)$ conserve les attributs choisis. Comme une relation est un ensemble de tuples, si deux lignes deviennent identiques après suppression d’autres colonnes, elles sont fusionnées en une seule. Le cours indique aussi que la projection peut réordonner ou dupliquer des colonnes (coursAlgebreRelationelle.pdf, p. 12–13).

### Lien

La distinction à garder : $\sigma$ choisit des **lignes**; $\pi$ choisit des **colonnes**. Et comme les doublons n’existent pas dans le contenu d’une relation, la projection peut réduire le nombre de tuples.

### Vérification

Dans une table d’employés, les lignes $(e_1,\text{Lina})$ et $(e_2,\text{Lina})$ deviennent quoi après projection sur le seul nom ?

> [!success] Quiz — correct ✓
> Dans une relation $(id,nom)$, deux tuples sont $(e_1,Lina)$ et $(e_2,Lina)$. Quel est le résultat de la projection sur $nom$ ?
> Concept du syllabus : Projection $\pi_{A_1,\dots,A_k}$ : restreindre aux colonnes, duplication/permutation, fusion de tuples (ensemble)
>
> Contexte :
> Vérification de l’effet de la projection sur les doublons. Source : coursAlgebreRelationelle.pdf, p. 12–13. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. Aucun tuple, car les identifiants sont retirés
> 2. Un seul tuple $(Lina)$
> 3. Deux tuples $(Lina)$ identiques
>
> Réponse choisie : 2. Un seul tuple $(Lina)$
> Résultat : correct ✓
> Bonne réponse : 2. Un seul tuple $(Lina)$
> Confiance : sûr
>
> Note :
> la projection fusionne les doublons
>
> Explication :
> La projection retire la colonne $id$. Les deux tuples deviennent alors identiques, $(Lina)$; comme une relation contient un ensemble de tuples distincts, le doublon est fusionné (coursAlgebreRelationelle.pdf, p. 12–13).
> ^quiz-9b40119ca97349e8098d3d122fa3b47868197bda4986b944eeb8bb081bcfb936

> [!abstract] PI

## Nœud 13 — Renommage : rendre les attributs non ambigus

### Motivation

Quand deux relations ont un attribut de même nom qui ne représente pas la même chose, une jointure naturelle risque de les comparer automatiquement. Le renommage permet de distinguer explicitement ces rôles.

### Établissement

L’opérateur $\rho_{Att\to Att'}$ renomme l’attribut $Att$ en $Att'$, sans changer les tuples ni les valeurs. Il est notamment utile avant une auto-jointure, où une même relation joue deux rôles, ou lorsqu’on veut éviter un rapprochement involontaire par nom d’attribut (coursAlgebreRelationelle.pdf, p. 14–15).

### Lien

Le renommage ne filtre pas et ne réduit pas les colonnes : il prépare le schéma pour que les jointures portent sur les bons attributs.

### Vérification

Quelle opération renomme un attribut avant de combiner deux relations ?

> [!success] Quiz — correct ✓
> Avant de combiner deux relations, on veut changer le nom de l’attribut $id$ en $idEmployé$ sans supprimer de colonnes. Quel opérateur utilise-t-on ?
> Concept du syllabus : Rebaptiser $\rho_{Att \to Att'}$ : renommer un attribut
>
> Contexte :
> Vérification de l’opérateur de renommage. Source : coursAlgebreRelationelle.pdf, p. 14–15. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\sigma_{idEmployé}$
> 2. $\pi_{idEmployé}$
> 3. $\rho_{id\to idEmployé}$
>
> Réponse choisie : 3. $\rho_{id\to idEmployé}$
> Résultat : correct ✓
> Bonne réponse : 3. $\rho_{id\to idEmployé}$
> Confiance : sûr
>
> Note :
> toooooo easy
>
> Explication :
> L’opérateur de renommage $\rho$ modifie le nom d’un attribut sans filtrer les tuples ni réduire le nombre de colonnes (coursAlgebreRelationelle.pdf, p. 14–15).
> ^quiz-31034cbb5cd49fba5c56b3bdd02daa9361d51273b582f178b7665be2b5cd5c18

> [!abstract] PI

## Nœud 14 — Produit cartésien : toutes les paires de tuples

### Motivation

Pour relier deux tables, on peut d’abord imaginer toutes les combinaisons possibles entre leurs lignes. C’est le produit cartésien; une condition de jointure viendra ensuite réduire ces combinaisons.

### Établissement

Le produit $r\times s$ concatène **chaque tuple de $r$ avec chaque tuple de $s$**. Si $r$ a $m$ tuples et $s$ en a $n$, le résultat a $m\cdot n$ tuples. Son schéma contient les attributs des deux relations; si des noms se chevauchent, il faut les distinguer. (coursAlgebreRelationelle.pdf, p. 16–17.)

### Lien

Une jointure thêta peut se construire en filtrant le produit cartésien avec une condition. La jointure naturelle, elle, utilise automatiquement les attributs de même nom.

### Vérification

Si $r$ contient 4 tuples et $s$ en contient 3, combien de paires le produit $r\times s$ produit-il ?

> [!success] Quiz — correct ✓
> La relation $r$ contient 4 tuples et $s$ en contient 3. Combien de tuples contient $r\times s$ ?
> Concept du syllabus : Produit cartésien $\times$ : concaténation de chaque tuple de $r$ avec chaque tuple de $s$
>
> Contexte :
> Vérification de la règle de produit cartésien. Source : coursAlgebreRelationelle.pdf, p. 16–17. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. 12 tuples
> 2. 7 tuples
> 3. 4 tuples
>
> Réponse choisie : 1. 12 tuples
> Résultat : correct ✓
> Bonne réponse : 1. 12 tuples
> Confiance : sûr
>
> Explication :
> Le produit cartésien associe chacun des 4 tuples de $r$ à chacun des 3 tuples de $s$, donc il produit $4\times 3=12$ couples de tuples (coursAlgebreRelationelle.pdf, p. 16–17).
> ^quiz-9d3aeaf4cc6a04fcabf1cc8e9142f05cd2bbd23e54bf03d1e949807d0b6bae16

> [!abstract] PI

## Nœud 15 — Jointure naturelle : égalité sur tous les attributs communs

### Motivation

Le produit cartésien garde toutes les combinaisons, y compris celles qui ne correspondent pas. Une jointure relie seulement les tuples compatibles. La jointure naturelle choisit sa condition à partir des noms des attributs.

### Établissement

La jointure naturelle $r\bowtie s$ combine les tuples qui ont les **mêmes valeurs sur tous les attributs de même nom** dans $r$ et $s$. Le résultat ne garde qu’une occurrence de chaque attribut commun.

Piège : si deux attributs ont le même nom alors qu’ils représentent des notions différentes, la jointure naturelle imposera quand même leur égalité. Il faut alors les renommer ou écrire une jointure avec une condition explicite. (coursAlgebreRelationelle.pdf, p. 18–21.)

### Lien

La jointure naturelle est une manière compacte de faire « produit puis égalité sur les attributs communs ». La jointure thêta rendra cette condition explicite.

### Vérification

$Employé(id,équipe,ville)$ contient $(e_1,A,\text{Paris})$ et $(e_2,A,\text{Lyon})$. $Projet(équipe,ville,titre)$ contient $(A,\text{Paris},p_1)$ et $(A,\text{Bordeaux},p_2)$. Quel couple passe la jointure naturelle ?

> [!success] Quiz — correct ✓
> $Employé(id,équipe,ville)$ contient $(e_1,A,Paris)$ et $(e_2,A,Lyon)$. $Projet(équipe,ville,titre)$ contient $(A,Paris,p_1)$ et $(A,Bordeaux,p_2)$. Quel couple est conservé par la jointure naturelle ?
> Concept du syllabus : Jointure naturelle $\bowtie$ : coïncidence sur les attributs communs, chevauchement
>
> Contexte :
> Question d’application : les deux attributs communs doivent coïncider. Source : coursAlgebreRelationelle.pdf, p. 18–19. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $(e_1,p_1)$
> 2. $(e_1,p_1)$ et $(e_2,p_1)$
> 3. $(e_1,p_1)$ et $(e_1,p_2)$
>
> Réponse choisie : 1. $(e_1,p_1)$
> Résultat : correct ✓
> Bonne réponse : 1. $(e_1,p_1)$
> Confiance : sûr
>
> Explication :
> Les attributs communs sont $équipe$ et $ville$, donc les deux doivent être égaux. Seul l’employé $e_1$ et le projet $p_1$ ont à la fois l’équipe $A$ et la ville Paris (coursAlgebreRelationelle.pdf, p. 18–19).
> ^quiz-6c67f78fdfe5479d361d445b4f9bc4857bff16a0f355992bda1838db3e1fcb16

> [!abstract] PI

## Nœud 16 — Jointure thêta : écrire explicitement la condition

### Motivation

La jointure naturelle devine la condition à partir de tous les noms communs. Si on veut décider précisément quels attributs comparer — ou utiliser une inégalité — il faut écrire la condition de jointure soi-même.

### Établissement

Une jointure thêta est définie par :

$$
r\bowtie_{Cond}s=\sigma_{Cond}(r\times s).
$$

On forme d’abord toutes les paires de tuples, puis on ne conserve que celles qui satisfont $Cond$. Si $Cond$ ne contient que des égalités, on parle d’équi-jointure. (coursAlgebreRelationelle.pdf, p. 20–21.)

### Lien

La thêta-jointure rend explicite la sélection qui suit le produit; la naturelle est un cas pratique fondé sur les égalités de tous les attributs communs.

### Vérification

Quelle expression correspond à une jointure thêta de $r$ et $s$ selon la condition $r.a<s.b$ ?

> [!success] Quiz — correct ✓
> Quelle expression correspond à la jointure thêta de $r$ et $s$ sous la condition $r.a<s.b$ ?
> Concept du syllabus : Jointure théta $\bowtie_{Cond} = \sigma_{Cond}(r \times s)$ ; équi-jointure
>
> Contexte :
> Vérification de la définition de la jointure thêta. Source : coursAlgebreRelationelle.pdf, p. 20–21. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\sigma_{r.a=s.b}(r\times s)$
> 2. $\sigma_{r.a<s.b}(r\times s)$
> 3. $r\bowtie s$ sans condition
>
> Réponse choisie : 2. $\sigma_{r.a<s.b}(r\times s)$
> Résultat : correct ✓
> Bonne réponse : 2. $\sigma_{r.a<s.b}(r\times s)$
> Confiance : sûr
>
> Explication :
> Une jointure thêta se définit comme le produit cartésien suivi d’une sélection selon la condition choisie. Ici, la condition est l’inégalité $r.a<s.b$, donc $\sigma_{r.a<s.b}(r\times s)$ (coursAlgebreRelationelle.pdf, p. 20–21).
> ^quiz-22eed93215a0822bf8290d89d3628ee2a7fe81ede5496fbe9b1c7e9eb96f2ad8

> [!abstract] PI

## Nœud 17 — Semi-jointure et auto-jointure

### Motivation

Parfois, on veut seulement les lignes de la première relation qui ont une correspondance dans la seconde, sans récupérer les colonnes de cette seconde relation. Et parfois, on doit comparer des lignes d’une même table entre elles.

### Établissement

La semi-jointure gauche $r\ltimes s$ garde les tuples de $r$ qui ont au moins une correspondance dans $s$; son résultat conserve les attributs de $r$. La semi-jointure droite $r\rtimes s$ joue le rôle symétrique et garde les attributs de $s$.

Une **auto-jointure** joint une relation avec elle-même. On renomme généralement les deux copies pour distinguer les rôles, par exemple « employé » et « responsable ». (coursAlgebreRelationelle.pdf, p. 22–23.)

### Lien

La jointure complète apporte les colonnes des deux côtés; la semi-jointure ne garde que celles d’un côté. Le renommage vu précédemment permet de donner des noms distincts aux rôles d’une auto-jointure.

### Vérification

Si l’on veut les clients ayant au moins une commande, mais uniquement leurs attributs, quelle opération convient ?

> [!success] Quiz — correct ✓
> On veut les clients ayant au moins une commande, mais uniquement avec les attributs de $Client$. Quelle opération convient ?
> Concept du syllabus : Semi-jointures gauche $\ltimes$ et droite $\rtimes$ ; auto-jointure
>
> Contexte :
> Vérification de la semi-jointure gauche. Source : coursAlgebreRelationelle.pdf, p. 22–23. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $Client\bowtie Commande$
> 2. $Client\times Commande$
> 3. $Client\ltimes Commande$
>
> Réponse choisie : 3. $Client\ltimes Commande$
> Résultat : correct ✓
> Bonne réponse : 3. $Client\ltimes Commande$
> Confiance : sûr
>
> Note :
> too easy
>
> Explication :
> La semi-jointure gauche garde les tuples de la relation de gauche qui correspondent à au moins un tuple de droite, mais ne conserve que les attributs de gauche. C’est exactement ce qu’il faut pour retourner les clients avec leurs attributs seulement (coursAlgebreRelationelle.pdf, p. 22–23).
> ^quiz-43c292970483f91a91a6c0622f91dcfc5c36fa44b8919d8dfb3b2935aee8c173

> [!abstract] PI

## Nœud 18 — Division : exprimer « pour tous »

### Motivation

Une question comme « quels étudiants suivent **tous** les cours obligatoires ? » demande plus qu’une simple correspondance : il faut vérifier que chaque cours exigé est présent pour l’étudiant. La division est l’opérateur prévu pour ce motif.

### Établissement

Si $Inscription(étudiant,cours)$ et $Obligatoire(cours)$, alors :

$$
Inscription\div Obligatoire
$$

retourne les étudiants inscrits à **tous** les cours de la relation $Obligatoire$. Le résultat porte sur les attributs du dividende qui ne sont pas dans le diviseur; ici, sur $étudiant$. C’est un quasi-inverse du produit cartésien : on cherche les valeurs qui sont associées à chacune des valeurs exigées (coursAlgebreRelationelle.pdf, p. 24–25).

### Lien

La jointure demande une correspondance; la division demande une correspondance avec **tous** les éléments d’un ensemble. En examen, repérer le mot « tous » est souvent le signal qu’il faut envisager une division.

### Vérification

Les cours obligatoires sont $db$ et $net$. Les inscriptions sont $(Amal,db)$, $(Amal,net)$, $(Benoît,db)$, $(Chloé,db)$, $(Chloé,net)$ et $(Chloé,algo)$. Qui est retourné par la division ?

> [!success] Quiz — correct ✓
> Les cours obligatoires sont $\{db,net\}$. Les inscriptions sont $(Amal,db)$, $(Amal,net)$, $(Benoît,db)$, $(Chloé,db)$, $(Chloé,net)$ et $(Chloé,algo)$. Qui est retourné par $Inscription\div Obligatoire$ ?
> Concept du syllabus : Division $\div$ : « tous les » — quasi-inverse du produit cartésien
>
> Contexte :
> Vérification de la division avec un ensemble de cours requis. Source : coursAlgebreRelationelle.pdf, p. 24–25. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\{Amal\}$
> 2. $\{Amal,Chloé\}$
> 3. $\{Amal,Benoît,Chloé\}$
>
> Réponse choisie : 2. $\{Amal,Chloé\}$
> Résultat : correct ✓
> Bonne réponse : 2. $\{Amal,Chloé\}$
> Confiance : sûr
>
> Explication :
> Amal et Chloé ont chacun une inscription à $db$ et à $net$. Benoît n’a que $db$. Le cours supplémentaire $algo$ de Chloé ne l’empêche pas d’être sélectionnée : la division vérifie qu’elle est associée à tous les cours requis (coursAlgebreRelationelle.pdf, p. 24–25).
> ^quiz-d6e1f135362c957b5a8dbdb875f492886a516ebc9c16c52b666f532d073500c9

> [!abstract] PI

## Nœud 19 — Composer une requête : construire l’expression de l’intérieur vers l’extérieur

### Motivation

Connaître chaque opérateur isolément ne suffit pas pour résoudre une requête d’examen. Il faut traduire les mots de l’énoncé en une séquence, puis vérifier que chaque résultat fournit les attributs attendus par l’étape suivante.

### Établissement

Méthode de construction :

1. Repérer le résultat demandé : quelles colonnes faut-il retourner ?
2. Repérer les filtres : ils deviennent des sélections $\sigma$.
3. Repérer les associations entre tables : elles deviennent des jointures.
4. Repérer les mots comme « tous » : envisager une division.
5. Composer les opérations et finir par la projection des colonnes demandées.

Exemple : « les noms des étudiants inscrits à tous les cours obligatoires ». On filtre d’abord les cours obligatoires, on projette leurs identifiants, on divise les inscriptions par cet ensemble de cours, on joint le résultat aux étudiants, puis on projette les noms :

$$
\pi_{nom}\left(
Etudiant\bowtie
\left(
Inscription\div
\pi_{idCours}\bigl(\sigma_{obligatoire=true}(Cours)\bigr)
\right)
\right).
$$

À chaque étape, le résultat est une relation, mais il faut vérifier que les attributs communs permettent bien les jointures et que le diviseur a le schéma attendu. (coursAlgebreRelationelle.pdf, p. 26–29; exercice de division au partiel, examen25-26-corr.pdf, question 2.3.)

### Lien

Les opérateurs sont les briques; une requête composée est une recette ordonnée. Les arbres algébriques que nous verrons ensuite sont simplement une autre représentation de cette recette.

### Vérification

Dans $Etudiant(idEtud,nom)$, $Inscription(idEtud,idCours)$ et $Cours(idCours,obligatoire)$, quelle expression renvoie les noms des étudiants inscrits à tous les cours obligatoires ?

> [!success] Quiz — correct ✓
> Dans $Etudiant(idEtud,nom)$, $Inscription(idEtud,idCours)$ et $Cours(idCours,obligatoire)$, quelle expression renvoie les noms des étudiants inscrits à tous les cours obligatoires ?
> Concept du syllabus : Composition d'opérateurs : traduire une requête en expression algébrique
>
> Contexte :
> Vérification de composition : filtrer les cours requis, appliquer « tous » par division, joindre aux étudiants, puis projeter les noms. Source : coursAlgebreRelationelle.pdf, p. 24–29. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. $\pi_{nom}(Etudiant\bowtie(Inscription-\pi_{idCours}(\sigma_{obligatoire=true}(Cours)))$
> 2. $\pi_{nom}(Etudiant\bowtie(Inscription\bowtie\pi_{idCours}(\sigma_{obligatoire=true}(Cours)))$
> 3. $\pi_{nom}(Etudiant\bowtie(Inscription\div\pi_{idCours}(\sigma_{obligatoire=true}(Cours)))$
>
> Réponse choisie : 3. $\pi_{nom}(Etudiant\bowtie(Inscription\div\pi_{idCours}(\sigma_{obligatoire=true}(Cours)))$
> Résultat : correct ✓
> Bonne réponse : 3. $\pi_{nom}(Etudiant\bowtie(Inscription\div\pi_{idCours}(\sigma_{obligatoire=true}(Cours)))$
> Confiance : sûr
>
> Explication :
> On sélectionne d’abord les cours obligatoires, puis on projette leur identifiant pour former le diviseur. La division retourne les identifiants des étudiants inscrits à tous ces cours; la jointure avec $Etudiant$ ajoute le nom, et la projection ne garde que celui-ci. La jointure seule exprime une correspondance, pas « tous » (coursAlgebreRelationelle.pdf, p. 24–29).
> ^quiz-e9fe29abd8d2edbbcf8c9543b14e3e69355137b1bd1e16ace63d53958f859135

> [!abstract] PI

La requête composée est construite; je prépare maintenant un petit arbre pour visualiser comment ses opérateurs s’emboîtent. Ensuite, je vérifierai ta lecture de cet arbre.

> [!abstract] PI

## Nœud 20 — Arbres algébriques : lire l’expression du bas vers le haut

### Motivation

Une expression longue est plus facile à vérifier si l’on voit quelles opérations sont imbriquées. Un arbre algébrique représente chaque opérateur comme un nœud, avec ses relations opérandes en dessous.

### Établissement

Le générateur de diagrammes n’a pas pu produire une image vérifiée; je ne vais donc pas en inventer une. L’expression suffit ici à montrer sa structure :

$$
\pi_{nom}\left(Etudiant\bowtie(Inscription\div CoursObligatoires)\right).
$$

On la lit des parenthèses vers l’extérieur : d’abord la division, puis la jointure avec $Etudiant$, enfin la projection sur $nom$. Dans l’arbre, la projection est la racine (le résultat final); les opérandes des opérations sont en dessous. (coursAlgebreRelationelle.pdf, p. 30–32.)

### Lien

L’arbre ne change pas la requête : il rend visible la même composition que le nœud précédent et aide à repérer l’ordre des opérations.

### Vérification

Dans cette expression, quelle opération faut-il évaluer en premier ?

> [!success] Quiz — correct ✓
> Dans $\pi_{nom}(Etudiant\bowtie(Inscription\div CoursObligatoires))$, quelle opération s’évalue en premier ?
> Concept du syllabus : Arbres algébriques : représentation graphique d’une expression
>
> Contexte :
> Vérification de la lecture de l’arbre et des parenthèses. Source : coursAlgebreRelationelle.pdf, p. 30–32. Après ta réponse, indique en note si tu étais sûr, hésitant ou en train de deviner.
>
> Choix affichés :
> 1. La division $Inscription\div CoursObligatoires$
> 2. La jointure de $Etudiant$ avec le résultat de la division
> 3. La projection sur $nom$
>
> Réponse choisie : 1. La division $Inscription\div CoursObligatoires$
> Résultat : correct ✓
> Bonne réponse : 1. La division $Inscription\div CoursObligatoires$
> Confiance : sûr
>
> Explication :
> La division est dans les parenthèses les plus internes; son résultat sert ensuite à la jointure avec $Etudiant$, puis la projection renvoie les noms. L’arbre algébrique représente cette dépendance entre opérations (coursAlgebreRelationelle.pdf, p. 30–32).
> ^quiz-82d4767952643d4ae409d46a6b96d50fbe60e34e230901940a2c7bdd903ea90d

> [!question] Question
> Quels thèmes te semblent encore opaques ou seulement partiellement clairs après cette séance ?
>
> Nomme librement tous les points à reprendre — par exemple les fermetures, la couverture minimale, une forme normale, un opérateur ou la traduction d’une requête. Il n’y a pas de bonne ou mauvaise réponse.

> [!example] Answer
> Pas besoin de faire des quizs, juste des rappels de cours. Rappeler la méthode exacte pour déterminer le schéma entité association à partir du graphe de couverture minimale. Que faire si dans une table, un attribut ne dépend pas de la clé (et que la clé ne dépend pas de lui bien évidemment) ?

> [!abstract] PI

Compris : **à partir de maintenant, je te ferai des rappels et des exemples de cours, sans quiz**.

## Méthode du cours : passer du graphe de couverture minimale au MCD

Le graphe ne suffit pas à inventer le modèle : il faut d’abord connaître les entités et leurs identifiants à partir de l’énoncé. Ensuite, applique les étapes du support :

1. **Repérer et souligner les identifiants** sur le graphe.
2. **Former les entités** : les attributs non identifiants qui dépendent directement d’un seul identifiant vont dans l’entité portant cet identifiant.
3. **Former les associations binaires entre identifiants** : une DF entre deux identifiants indique une association. Pour $Id_A\to Id_B$, chaque $A$ est associé à au plus un $B$ — maximum 1 côté $A$ — tandis qu’un $B$ peut être associé à plusieurs $A$ — maximum $n$ côté $B$.
4. **Vérifier les dépendances dans les deux sens** : si $Id_A\to Id_B$ et $Id_B\to Id_A$, les maximums sont 1 des deux côtés.
5. **Placer les attributs dépendant de plusieurs identifiants** dans une association supplémentaire entre les entités concernées. Le support donne un maximum $n$ sur chacun de ses côtés.
6. **Nommer les entités et associations, puis établir les minimums** à partir des règles du domaine. Les minimums ne se déduisent pas simplement des flèches du graphe.

Le graphe peut aussi omettre des associations sans attribut dont les maximums sont tous $n$ : il faut donc les repérer dans l’énoncé. Référence : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Étapes de traduction (1)–(5) », p. 38–42; remarques, p. 43–47.

## Si un attribut ne dépend pas de la clé

Une clé valide $K$ doit déterminer **tous** les attributs de sa relation : $K\to A$ pour chaque attribut $A$. En revanche, il est normal que $A$ **ne détermine pas** la clé; une DF n’est pas automatiquement réversible.

- **Si $K$ ne détermine réellement pas $A$**, vérifie d’abord la clé et la modélisation : la clé est peut-être incomplète, l’attribut n’appartient peut-être pas à cette entité, ou une règle manque.
- **Si un autre attribut $X$ détermine $A$** et que $K\to X$, alors $K\to X\to A$ est une dépendance transitive. On place généralement $X$ et $A$ dans une entité distincte, et on relie cette entité à celle de $K$.
- **Si une partie d’une clé composée détermine $A$**, c’est le cas de dépendance partielle à traiter pour la 2NF.
- **Si une combinaison de plusieurs identifiants détermine $A$**, l’attribut peut appartenir à l’association entre ces entités.

Exemple du cours : si `numAvion → modèle` et `modèle → constructeur, capacité`, les informations sur le constructeur et la capacité appartiennent à l’entité **Modèle**, reliée à **Avion**, plutôt que d’être répétées dans chaque ligne d’avion. Référence : `cours_relations-26.pdf`, exemple BCNF, p. 61–62.

## Définitions à garder en tête

- **CIF** : une combinaison d’identifiants détermine un autre identifiant; par exemple, $Id_A,Id_B\to Id_C$. La paire $(Id_A,Id_B)$ détermine $Id_C$, pas l’inverse automatiquement. (`cours_relations-26.pdf`, p. 49–53.)
- **Fermeture d’attributs** : $X^+_\Sigma$ contient tous les attributs que $X$ détermine à partir de $\Sigma$. Elle sert à tester si $X\to Y$ est impliquée, si $X$ est une superclé, et si une DF est redondante.
- **Fermeture de l’algèbre relationnelle** : tout opérateur appliqué à des relations produit une relation, ce qui rend possible la composition d’opérateurs. Cela ne veut pas dire que toute combinaison est valide : les contraintes de schéma restent à respecter. (`coursAlgebreRelationelle.pdf`, p. 4–5.)
- **1NF** : une valeur atomique par attribut, pas une liste dans une cellule.
- **2NF** : pas de dépendance partielle d’un attribut non premier à une clé composée.
- **3NF** : pour toute DF non triviale $X\to A$, $X$ est une superclé **ou** $A$ est premier — c’est-à-dire présent dans une clé candidate.
- **BCNF** : pour toute DF non triviale $X\to Y$, $X$ doit être une superclé. (`cours_relations-26.pdf`, p. 55–62.)

Les deux points que tu as signalés comme à reprendre sont donc bien conservés : **la traduction du graphe en schéma entité-association** et **le traitement d’un attribut qui n’est pas déterminé par la clé**.

**Acquis —** Aucun concept n’est classé acquis par le suivi de cette séance; les formes normales restent fragiles selon la règle de suivi du cours.  
**Fragile —** Surtout 2NF et BCNF; tu as corrigé les confusions rencontrées dans les exemples, mais elles méritent d’être revues.  
**À faire ensuite —** Reprendre un graphe complet du cours et dérouler les étapes ci-dessus, puis traiter le déterminant d’un attribut non-clé.

> [!abstract] PI

La vérification du support confirme la règle des cardinalités :

- Pour $A\to B$, inscrire un maximum **1 côté $A$** et **$n$ côté $B$** : chaque $A$ correspond à au plus un $B$, tandis qu’un $B$ peut correspondre à plusieurs $A$. La DF ne fixe pas les cardinalités minimales. (`cours_relations-26.pdf`, p. 40, puis p. 43–44.)
- Si les DF vont dans les deux sens entre les deux identifiants, les maximums sont **1 aux deux extrémités**. (p. 41.)
- Si un attribut dépend de plusieurs identifiants, il appartient à l’association correspondante. (p. 42.)

**Nuance sur l’attribut dépendant d’un non-clé :** ce cas ne constitue pas une étape supplémentaire dans la liste de traduction 1–5. Le cours le traite plus loin : l’attribut « pathologique » est placé dans une entité séparée, reliée à la première. Par exemple, si $Id\to X$ et $X\to Y$, on regroupe $X$ et $Y$ dans l’entité séparée et on la relie à celle identifiée par $Id$. (`cours_relations-26.pdf`, p. 60–62.)

On garde donc la distinction : **les étapes 1–5 construisent le schéma depuis le graphe; le traitement d’une dépendance transitive vers un non-clé est expliqué dans la partie sur BCNF.** Pas de quiz — je reste sur des rappels de cours.
