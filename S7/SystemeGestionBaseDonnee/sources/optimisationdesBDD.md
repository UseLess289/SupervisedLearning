Quelques éléments d’optimisation des bases de
                  données

               Sylvain Lombardy

               ENSEIRB-MATMECA


                  2026-2027
      Estimation de la complexité dans un SGBD



Dans un SGBD, les opérations coûteuses sont le chargement et la
sauvegarde de page mémoire.
On évalue donc la complexité d’une requête selon le nombre de
pages que l’on doit charger ou sauvegarder.
On néglige la complexité des opérations internes à chaque page.
On notera |R| le nombre pages nécessaires au stockage de la table
R.
                     Coût d’une sélection



         select *
         from R
         where R.C = 4 ;

Cette requête se traduit dans l’algorithme suivant :
Pour chaque page P de R
  Pour chaque tuple r dans P
           si r .C = 4 alors ajouter r au résultat.
Le nombre de pages chargées est |R| ;
on a donc une complexité linéaire.
                     Coût d’une sélection




         select *
         from R
         where R.C = 4 ;

Si la table est triée, on peut faire une recherche dichotomique :

                            −→ log2 |R|
                   Coût d’une sélection




        select *
        from R
        where R.C = 4 ;

Si on a un index sur R.C , on peut accéder eﬃcacement
aux enregistrements souhaités.
                   Arbre B : Arbres 2-3-4



Rappel :
Un arbre 2-3-4 est un arbre de recherche tel que
  • chaque nœud interne a 2, 3 ou 4 ﬁls ;
  • chaque nœud contient de 1 à 3 valeurs ;
  • l’arbre est parfaitement équilibré :
                  toutes les feuilles sont à la même profondeur
                 Insertion 10



                      12




          5; 7                     16




1; 3; 4    6         9; 11      13; 14; 15   17; 19
                 Insertion 0



                      12




          5; 7                    16




1; 3; 4    6       9; 10; 11   13; 14; 15   17; 19
                     Insertion 8



                          12




           3; 5; 7                    16




0; 1   4     6         9; 10; 11   13; 14; 15   17; 19
               Insertion



                    5; 12




       3       7                  16




0; 1   4   6       9; 10; 11   13; 14; 15   17; 19
               Insertion



                       5; 12




       3       7; 10                   16




0; 1   4   6    9              11   13; 14; 15   17; 19
               Insertion



                       5; 12




       3       7; 10                   16




0; 1   4   6   8; 9            11   13; 14; 15   17; 19
                            Arbre B+



Un B-tree fonctionne (presque) de la même manière qu’un arbre
2-3-4.
  • Les données sont stockées dans les feuilles ;
  • Chaque nœud contient entre n et 2n clés
  • Les feuilles sont chaînées entre elles pour faciliter les parcours.
En pratique, pour n ≈ 100, on stocke plus de 2 millions
d’enregistrements dans un arbre de hauteur 3, et plus de 300
millions dans un arbre de hauteur 4.
Arbre B+
                Index primaire et secondaire




Si une table a plusieurs index, il y a
   • un index primaire : les feuilles du B-tree contient les
     enregistrements ;
   • des index secondaires : le B-tree pointe sur les enregistrement
     du B-tree principal. En général l’index primaire est la clé de la
     table.
                            Sélection




        select *
        from R
        where R.C between -3 and 392 ;
Si l’index est primaire, il permet d’accéder au début de l’intervalle
eﬃcacement.
Les enregistrements recherchés sont sur des pages contigües.
Sinon, on peut avoir besoin de charger autant de pages qu’il y a de
résultats.
              Jointure simple




select *
from R inner join M using(C)
                   Simple boucle imbriquée


Eﬀectuons la jointure par boucle imbriquée :

Pour chaque tuple r dans R faire
      Pour chaque tuple m dans M faire
            si r .C = m.C alors ajouter hr , mi au résultat.


                       −→ |R| + |R|.TR .|M|,
– |R| est le nombre de pages pour stocker la table R ;
– |M| est le nombre de pages pour stocker la table M ;
– TR est le nombre d’enregistrements par page dans R.
               Boucle imbriquée sur les pages

On veut limiter le nombre d’accès à chaque page :
Pour chaque page P de R
  Pour chaque page Q de M
      Pour chaque tuple r dans P
         Pour chaque tuple m dans Q
            si r .C = m.C alors ajouter hr , mi au résultat.

                         −→ |R| + |R|.|M|
Si on a une mémoire-tampon suﬃsante, on peut charger k pages de
R à la fois :
                      −→ |R| + |R|/k.|M|
         Tables triées selon l’attribut de jointure


Si les 2 tables sont triées,
on peut avancer en parallèle sur les 2 tables.

                           −→ |R| + |M|

Au besoin, on peut trier une table.
On peut montrer, qu’avec une mémoire-tampon de n pages,
on peut trier une table R avec environ

                         2|R| logn |R| accès.
                     Jointure avec index


Supposons qu’on dispose d’un index sur M.C :

Pour chaque tuple r dans R faire
      pour tout m dans M tel que r .C = m.C
            ajouter hr , mi au résultat.

                       −→ |R| + |R|TR CM ,
où CM est le coût pour retrouver les enregistrements
      dans M à partir de r .C.
                         Optimisation



               select M.Nom
               from R inner join M using (IdM)
               where M.niveau>5
               and R.IdB = 100
Chaque requête est une succession d’opération.
L’ordre de ces opérations, représentable par un arbre est un plan
d’exécution
L’objectif est d’utilisé le meilleur (ou en tout cas un bon) plan
en terme de coût des opérations.
                            Plan 1

                                                        π
                                                       Nom




select M.Nom
from R inner join M using (IdM)                         σ
                                             M.Niveau > 5 ∧ R.IdB = 100
where M.niveau>5
and R.IdB = 100

                                                       ⊲⊳
                                                  M.IdM = R.IdM




Coût :                                          M           R
– Boucle imbriquée : |R| + |R|.TR .C (M, IdM) (IdM index de M)
– Sélection et projection à la volée (on the ﬂy)
                              Plan 2

                                                            π
                                                           Nom




select M.Nom
from R inner join M using (IdM)                            ⊲⊳
                                                       M.IdM = R.IdM
where M.niveau>5
and R.IdB = 100
                                                σ                         σ
                                            M.Niveau > 5               R.IdB = 100




Coût :                                           M             R
– Sélection sur M (conservation ordre) : |M|
– Sélection + tri fusion sur R : 2|R|. logn |R| (IdM index de M)
– Fusion + projection à la volée : |Mσ | + |Rσ |
                              Plan 3

                                                         π
                                                        Nom




select M.Nom
from R inner join M using(IdM)                           σ
                                                     M.Niveau > 5
where M.Niveau>5
and R.IdB = 100

                                                        ⊲⊳
                                                    M.IdM = R.IdM




Coût :                                          M                      σ
                                                                    R.IdB = 100

– Sélection + tri fusion sur R : 2|R|. logn |R|
– Fusion + sélection et projection à la volée : |M| + |Rσ |
                                                                        R
               Evaluation du meilleur plan


Pour estimer le coût d’un plan, il faut estimer la valeur des
opérations, ce qui nécessite d’estimer la taille des résultats
intermédiaires.
Le SGBD stocke de nombreuses informations permettant d’évaluer
le coût :
   • Nombre d’enregistrements et de pages de chaque table
   • Catalogue des index pour chaque table, avec pour chaque
     index
      • Nombre de clés, taille (en pages) de l’index
      • Hauteur de l’index, valeur min et max des clés
                              Explain



  • On peut demander au SGBD de donner son plan d’exécution
    pour une requête SQL

explain analyze
select a .∗
from a c t e u r a n a t u r a l j o i n r o l e
where n a t i o n _ a c t e u r =’AMERICAINE ’
group by numero_acteur
having count (∗) >=2;
                          QUERY PLAN
-------------------------------------------------------------
 HashAggregate (...)
   Group Key: a.numero_acteur
   Filter: (count(*) >= 2)
   Batches: 1 Memory Usage: 24kB
   Rows Removed by Filter: 23
   -> Hash Join (...)
         Hash Cond: (role.numero_acteur = a.numero_acteur)
         -> Seq Scan on role (...)
         -> Hash (...)
               Buckets: 1024 Batches: 1 Memory Usage: 11kB
               -> Seq Scan on acteur a (...)
                     Filter: (nation_acteur= ’AMERICAINE’)
                     Rows Removed by Filter: 10
 Planning Time: 0.436 ms
 Execution Time: 0.192 ms
(15 rows)
