Algèbre relationnelle




                        Algèbre relationnelle

                        M.Mosbah - S.Lombardy

                           ENSEIRB-MATMECA


                              2026-2027




                                                1
Algèbre relationnelle



                               Plan




       Algèbre relationnelle




                                      2
Algèbre relationnelle



                               Plan




       Algèbre relationnelle




                                      3
Algèbre relationnelle



                                  Définition

          • Un schéma relationnel permet de stocker des données sous
            forme de relations (ou tables).
          • Manipuler ces données nécessite d’avoir accès à des opérations
            qui permettent d’exprimer des requêtes naturelles :
            “Récupérer la liste des noms des élèves et des professeurs
            impliqués dans IT203”
          • L’algèbre relationnelle est une théorie mathématique proche de
            la théorie des ensembles dans laquelle on peut exprimer ces
            requêtes.
          • Pour cela, on utilise des opérateurs (unaires ou n-aires) qui
            s’appliquent sur les relations et dont le résultat est une
            relation.

                                                                             4
Algèbre relationnelle



                                     Relation




          • Dans l’algèbre relationnel, le type d’une relation r est la liste
            (ordonnée) du type de ses attributs
            services(no service, nom service, no employé) est de type
            entier × chaîne de caractères × entier
          • Le contenu d’une relation est un ensemble (non ordonné) de
            tuples distincts dont le type est celui de la relation




                                                                                5
Algèbre relationnelle



                             Opérateurs ensemblistes



          • L’algèbre relationnelle possède les opérations usuelles sur les
            ensembles :
                 1. Union
                 2. Intersection
                 3. Différence
                 4. Différence symétrique
          • On n’a pas d’opérateur Complément




                                                                              6
Algèbre relationnelle



                        Union, Intersection, Différence


          • Ce sont des opérateurs binaires sur des relations de même type.
          • Le résultat est une relation dont les attributs sont ceux de la
            première des deux relations.
          • On identifie chaque relation à son contenu.
          • Union : r ∪ s = {t | t ∈ r ou t ∈ s}
          • Intersection : r ∩ s = {t | t ∈ r et t ∈ s}
          • Différence : r − s = {t | t ∈ r et t ̸∈ s}
          • Différence symétrique : r ∆s = (r − s) ∪ (s − r )




                                                                              7
Algèbre relationnelle



                   Union, Différence, Intersection : Exemple

                           r   A   B
                                                s   A   B
                               α   1
                                                    α   2
                               α   2
                                                    β   3
                               β   1

                       A       B
                                                           A   B
                       α       1          A     B
                                                           α   1
                r ∪s = α       2   r −s = α     1   r ∆s =
                                                           β   1
                       β       1          β     1
                                                           β   3
                       β       3

                                            A   B
                                   r ∩s =
                                            α   2
                                                                   8
Algèbre relationnelle



                              Opérateurs relationnels


          • Les opérateurs élémentaires sont
                 1. Sélection
                 2. Projection
                 3. Rebaptiser
                 4. Produit cartésien
                 5. Jointure
                 6. Division
          • Ces opérateurs peuvent se composer (ainsi qu’avec les
            opérateurs ensemblistes)
          • Certains opérateurs sont unaires d’autres sont binaires ou
            n-aires



                                                                         9
Algèbre relationnelle



                                    Sélection


          • Cet opérateur unaire permet de sélectionner des éléments
            parmi le contenu d’une relation.
          • La sélection d’un tuple se fait selon une condition sur ses
            valeurs :
            conjonction (∧) ou disjonction (∨) de comparaisons entre
            attributs ou avec une constante
          • Notation : σCond (r )
          • Le résultat est une relation qui contient tous les n-uplets de r
            qui satisfont la condition Cond




                                                                               10
Algèbre relationnelle



                              Sélection : Exemple


          • Nous voulons connaître les informations concernant les
            employés dont le nom est Dupont

                          Employe    Nom     Num    Rue
                                    Dupont   124   Neuve
                                    Dupont   235   Neuve
                                    Durand   123   Vieille

                                     Nom     Num    Rue
                    σ(Nom=Dupont) = Dupont   124   Neuve
                                    Dupont   235   Neuve



                                                                     11
Algèbre relationnelle



                                       Projection

          • Cet opérateur unaire permet de restreindre une relation à
            certaines colonnes.
          • Notation : πA1 ,...,Ak (r ) où :
                  • r : nom de relation et
                  • chaque Ai est un attribut de r
          • Le résultat de cette opération est une relation avec k colonnes
          • L’opérateur permet aussi de dupliquer ou de permuter des
            colonnes
          • Comme le contenu d’une relation est un ensemble, la
            suppression de certains attributs peut conduire à fusionner des
            tuples dans le résultat


                                                                              12
Algèbre relationnelle



                             Projection : Exemple


          • Nous voulons extraire les noms des employés de la relation
            « Employe »

                         Employe    Nom     Num      Rue
                                   Dupont   124     Neuve
                                   Dupont   235     Neuve
                                   Durand   123     Vieille

                                    Nom
                  πNom (Employe) = Dupont
                                   Durand



                                                                         13
Algèbre relationnelle



                                       Rebaptiser




          • Cet opérateur unaire permet de renommer certaines colonnes.
          • Notation : ρAtti →Att ′ (r )
                                   i
          • Permet de renommer l’attribut Atti par Atti′




                                                                          14
Algèbre relationnelle



                           Rebaptiser : Exemple



                                      r   A
                                          10
                                          20

                                      r   B
                        ρA→B (r ) =       10
                                          20




                                                  15
Algèbre relationnelle



                               Produit cartésien


          • Cet opérateur binaire permet de construire, à partir de deux
            relations r et s une relation dont la liste des attributs est la
            concaténation de celles de r et s.
          • Notation : r × s
          • Un tuple est dans r × s si et seulement si on peut le découper
            en un tuple de r suivi d’un tuple de s
          • Autrement dit, pour obtenir les tuples de r × s, on concatène
            chaque tuple de r avec chaque tuple de s
          • Cet opérateur est associatif et peut être étendu en un
            opérateur n-aire



                                                                               16
Algèbre relationnelle



                            Produit cartésien : Exemple


                        r   A   B               s    C   D    E
                            α   1                    α   10   +
                            β   2                    β   10   −


                                    A   B   C       D    E
                                    α   1   α       10   +
                             r ×s = α   1   β       10   −
                                    β   2   α       10   +
                                    β   2   β       10   −



                                                                  17
Algèbre relationnelle



                              Jointure naturelle


          • Cet opérateur binaire permet de construire, à partir de deux
            relations r et s qui partagent des attributs de même nom (et
            de même type) une relation dont la liste des attributs est la
            concaténation de celle de r et des attributs de s distincts de
            ceux de r .
          • Notation : r 1 s ou en notation préfixe 1 (r , s)
          • Soit A l’ensemble des attributs communs. Un tuple z est dans
            r 1 s s’il existe un tuple x dans r et un tuple y dans s qui
            coïncident sur A tels que z est la concaténation de x et de y
            avec chevauchement sur A.



                                                                             18
Algèbre relationnelle



                            Jointure : Exemple


                        r   A B
                                        s   B C
                            α 10
                                            10 +
                            α 15
                                             1 −
                            β 1



                                     A B C
                             r 1 s = α 10 +
                                     β 1 −




                                                   19
Algèbre relationnelle



                                 Jointure théta
          • Au lieu d’identifier des colonnes, on peut faire des jointures sur
            des conditions plus élaborées
          • Dans ce cas, on a une certain condition Cond ou Θ qui porte
            sur les valeurs des attributs de deux relations r et s, et

                               r 1Cond s = σCond (r × s)

          • Le calcul de la jointure est généralement plus efficace que la
            composition du produit et de la sélection
          • Si la condition est une conjonction d’égalités entre attributs de
            r et attributs de s, on parle d’équi-jointure
          • Une jointure naturelle est une équi-jointure entre attributs
            identiques (suivie d’une projection pour éliminer les colonnes
            en double)
                                                                                 20
Algèbre relationnelle



                         Jointure théta : Exemple


                          r   A B
                                         s   B C
                              α 10
                                             10 +
                              α 15
                                              1 −
                              β 1



                                        A r .B s.B C
                                        α 10    1 −
                        r 1r .B>s.B s =
                                        α 15 10 +
                                        α 15    1 −



                                                       21
Algèbre relationnelle



                                 Semi-jointures


          • On peut utiliser une jointure pour filtrer les tuples d’une table
            par rapport à une autre
          • On effectue alors une semi-jointure
          • Semi-jointure gauche :

                            r ⋉Cond s = πAttr(r ) (r 1Cond s)

          • Semi-jointure droite :

                            r ⋊Cond s = πAttr(s) (r 1Cond s)




                                                                                22
Algèbre relationnelle



                                 Auto-jointure




          • On parle d’auto-jointure lorsque l’on réalise une jointure entre
            deux instances d’une même table




                                                                               23
Algèbre relationnelle



                                      Division



          • La division est un quasi-inverse du produit
          • Si les attributs de s sont une sous-liste des attributs de r , alors
            r ÷ s est la plus grande relation possible telle que s × (r ÷ s)
            est une sous-relation de r (à permutation des colonnes près)
          • Autrement dit, un tuple est dans r ÷ s si et seulement si,
            lorsqu’on le combine avec n’importe quel tuple de s, on
            obtient un tuple de r




                                                                                   24
Algèbre relationnelle



                                Division : Exemple

         Enseignement Enseignant  Nom
                        Pierre   Dubois
                        Michel   Pascal               Etudiant    Nom
                       Jacques   Dubois
                                                                 Dubois
                        Pierre   Pascal
                                                                 Pascal
                        Michel   Dubois
                        Pierre   Durand
                       Jacques   Durand



                                                  Enseignant
                        Enseignement ÷ Etudiant =   Pierre
                                                    Michel

                                                                          25
Algèbre relationnelle



                        Composition des opérateurs




          • On peut composer les opérateurs pour former des expressions
            qui expriment des requêtes élaborées
          • Certains opérateurs (différence symétrique, jointures) peuvent
            être obtenus à partir d’autres par composition.




                                                                             26
Algèbre relationnelle



                  Composition des opérateurs : Exemple (1)

                         Titulaire                     Compte
                                               Num      Solde  Id_Tit
            Id           Nom      Adresse
                                               120    25234.24   A25
           A25          Dupond   rue neuve
                                               135      -100     A25
           B212         Durand   rue vieille
                                               275       230    B212
          • Le compte de numéro Num appartient au client identifié par
            Id_Tit
          • Nous souhaitons obtenir :
                 1. Le numéro
                 2. Le solde
                 3. Le nom du titulaire de chaque compte débiteur



                                                                         27
Algèbre relationnelle



                  Composition des opérateurs : Exemple (2)

                         Titulaire                    Compte
                                               Num     Solde  Id_Tit
            Id           Nom      Adresse
                                               120   25234.24   A25
           A25          Dupond   rue neuve
                                               135     -100     A25
           B212         Durand   rue vieille
                                               275      230    B212

         1. Compte × Titulaire retourne une relation qui associe à chaque
            tuple de Compte, tous les tuples de Titulaire
         2. σId=Id_Tit (Compte × Titulaire) élimine les tuples où le
            compte n’est pas associé au bon titulaire
                                                     
         3. σSolde<0 σId=Id_Tit (Compte × Titulaire) retient les comptes
            débiteurs                                              
         4. πNom,Num,Solde σSolde<0 σId=Id_Tit (Compte × Titulaire)
            élimine les attributs non demandés
                                                                            28
Algèbre relationnelle



                  Composition des opérateurs : Exemple (3)



                                                                 
            πNom,Num,Solde σSolde<0 σId=Id_Tit (Compte × Titulaire)

                                              =
                                                                      
            πNom,Num,Solde σId=Id_Tit σSolde<0 (Compte) × Titulaire
                                              =
                                                                       
             πNom,Num,Solde        σSolde<0 (Compte) 1Id=Id_Tit Titulaire




                                                                              29
Algèbre relationnelle



                                 Arbres algébriques


          • L’expression de la composition des opérateurs sous la forme
            d’une formule peut être lourde
          • Les arbres algébriques permettent une représentation
            graphique plus lisible
          • Définition :
                  • Racine : résultat
                  • Feuilles : relations de base
                  • Arc : flux de données
                  • Nœuds intermédiaires : opérateurs




                                                                          30
Algèbre relationnelle



                        Arbres algébriques : Notations


       Selection            Jointure      Projection




           Cond                            Attributs     Op
                              Cond




                                                              31
Algèbre relationnelle



                          Arbres algébriques : Exemple




                         NoAuteur             NoAuteur
                           Titre                Nom




                        NBpages=20           NOM=Pierre




                         LIVRES             AUTEURS       32
