Modèle relationnel   Dépendances fonctionnelles   Retour sur la modélisation   Formes normales




                         Schéma relationnel

                       M. Mosbah / S. Lombardy
                       (mosbah@enseirb-matmeca.fr)

                              ENSEIRB-MATMECA


                                   2026-2027
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             Plan



      Modèle relationnel


      Dépendances fonctionnelles


      Retour sur la modélisation


      Formes normales
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             Plan



      Modèle relationnel


      Dépendances fonctionnelles


      Retour sur la modélisation


      Formes normales
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                      Systèmes logiques : historique

          • Fichiers binaires et gérés par des programmes exécutables :
            modification de la structure des données très problématique
            (premier disque dur : 5MB, IBM 1956)
          • SGBD hiérarchiques : Données organisées en arbre
            Information Management System, IBM 1966
          • SGBD réseaux : Données organisées en graphe
            Integrated Data Store, General Electric 1965
            −→ modèles navigationnels : on accède aux données en
            suivant un chemin (pointeurs).
          • SGBD objets : Données stockées dans des objets persistants
            GemStone, 1986
          • Pour chacun de ces systèmes, il existe des méthodes de
            traductions du MLD vers le MPD
Modèle relationnel          Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                      Systèmes logiques : historique (2)
          • SGBD relationnels (SGBDR) : Données organisées en tables
            (relations)
            System R, IBM 1974, Ingres, Berkeley 1974
            −→ accès aux données via un langage quasiment naturel :
            SQL pour Structured Query Langage
          • mapping objet-relationnel (ORM)
            TopLink 1994, Hibernate 2002
          • Les bases de données NoSQL
            Bigtable, Google 2005, Cassandra 2008, MongoDB 2009
                 • Relachement des propriétés ACID
                 • Permet la gestion d’un très grand nombre de données
                   (Big Data)
          • Pour ce cours : modèle logique relationnel, abrégé :
            « modèle relationnel »
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                        Modèle logique de données



          • Le modèle logique de données propose une modélisation plus
            concrète
          • Il est proche du modèle physique de données (qui sera
            implémenté)
          • Il peut être traduit directement depuis le modèle conceptuel de
            données
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Tables, lignes et colonnes

          • Table : regroupe les données qui ont la même structure
          • Colonne : décrit les champs en commun
          • Ligne : contient les valeurs de ces champs pour un
            enregistrement
          • Les lignes d’une table doivent être uniques
        numéro client    nom      prénom         adresse
             1         Dupont Michel          127, rue. . .
             2         Durand      Jean   314, boulevard. . .
             3         Dubois      Claire   51, avenue. . .
             4         Dupuis      Marie     2, impasse. . .
            ...           ...       ...            ...
         • Exemple : table des renseignements clients
Modèle relationnel      Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                   Contraintes



      On peut fixer des contraintes sur des colonnes (ou un ensemble de
      colonnes)
        • non nulle : le champ doit avoir une valeur définie pour chaque
           enregistrement
        • unique : il ne doit pas exister deux enregistrements où le
           champ (ou le n-uplet de champs) a la même valeur
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                   Clés primaires



          • Clé primaire : ensemble des colonnes permettant d’identifiant
            une ligne
            −→ contrainte “unique”
          • Une clé primaire ne peut avoir la valeur vide
            −→ contrainte “non nulle”
          • La valeur de la clé primaire ne devrait pas changer au cours du
            temps
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                 Clés étrangères

          • Il se peut qu’une colonne C1 d’une table ne doive contenir que
            des valeurs prises par la colonne C2 d’une autre table (par
            exemple, le numéro du client sur une commande doit
            correspondre à un vrai numéro de client). C2 doit être sans
            doublons (bien souvent il s’agit d’une clé primaire). On dit
            alors que C1 est clé étrangère et qu’elle référence C2.
          • Par convention, on souligne les clés primaires et on fait
            précéder les clés étrangères d’un dièse # dans la description
            des colonnes d’une table :
          • clients(numéro client, nom client, prénom, adresse
            client)
          • commandes(numéro commande, date de commande,
            #numéro client (non nulle))
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                     Remarques



          • Une même table peut avoir plusieurs clés étrangères mais une
            seule clé primaire
          • Une clé étrangère peut aussi être primaire (dans la même
            table)
          • Une clé étrangère peut être composée (c’est le cas si la clé
            primaire référencée est composée)
          • Chaque colonne qui compose une clé primaire ne peut pas
            recevoir la valeur vide (NULL)
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                 Schéma relationnel

          • Représentation des tables d’une base de données relationnelle
            par un schéma relationnel :
                 • Tables sont appelées relations
                 • Liens entre les clés étrangères et leur clé primaire symbolisés
                   par un connecteur
Modèle relationnel          Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                     Traduction d’un MCD en un MLDR



          • Pour traduire un MCD en un MLDR, il suffit d’appliquer cinq
            règles :
                1. Traduction d’une entité
                2. Traduction d’une association binaire 1 : n
                3. Traduction d’une association binaire n : m
                4. Traduction d’une association binaire 1 : 1
                5. Traduction d’une association non binaire
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                          Notations


          • Une association binaire est de type :
                 • 1 : 1 (un à un) : si aucune des deux cardinalités maximales
                   n’est n
                 • 1 : n (un à plusieurs) : si une des deux cardinalités maximales
                   est n
                 • n : m (plusieurs à plusieurs) : si les deux cardinalités maximales
                   sont n
          • Un schéma relationnel ne peut faire la différence entre 0, n et
            1, n
          • Par contre, il peut la faire entre 0, 1 et 1, 1
Modèle relationnel   Dépendances fonctionnelles   Retour sur la modélisation   Formes normales
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                    Règle 1 : Entité


          • Une entité devient une table :
                 • Les attributs deviennent les colonnes
                 • L’identifiant constitue la clé primaire de la table
          • Exemple :
                                                Articles
                                          numero article
                                          designation
                                          prix unitaire de vente

             l’entité article devient :
             articles(numéro article, désignation, prix
             unitaire de vente)
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                      Règle 2 : Association binaire 1 : n



          • Une association binaire de type 1 : n disparaît :
                 • Au profit d’une clé étrangère dans la table côté 0, 1 ou 1, 1 qui
                   référence la clé primaire de l’autre table
                 • Cette clé étrangère ne peut pas recevoir la valeur vide si la
                   cardinalité est 1, 1
          • Il ne devrait pas y avoir d’attribut dans une association de type
            1 : n, s’il en reste, ils glissent vers la table côté 1.
Modèle relationnel    Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                           Règle 2 : Exemple


          • fournisseurs(numero fournisseur, nom contact,
            numero téléphone contact)
          • livraisons(numero livraison, date de livraison,
            nom livreur, #numero fournisseur (non vide))
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                      Règle 3 : Association binaire n : m




          • Une association binaire de type n : m devient une table :
                 • La clé primaire est composée de deux clés étrangères (qui
                   référencent les deux clés primaires des deux tables en
                   association)
                 • Les attributs de l’association deviennent des colonnes de cette
                   nouvelle table
Modèle relationnel     Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                            Règle 3 : Exemple

          • lignes de
            commande(#numero commande, #numero article,
            quantité commandée)
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                      Règle 4 : Association binaire 1 : 1


          • Une association binaire de type 1 : 1 est :
                 • Traduite comme une association binaire de type 1 : n
                 • En plus, la clé étrangère se voit imposer une contrainte
                   d’unicité
          • Si les associations fantômes ont été éliminées, il devrait y avoir
            au moins un côté de cardinalité 0, 1. C’est alors dans la table
            du côté opposé que doit aller la clé étrangère.
          • Si les deux côtés sont de cardinalité 0, 1 alors la clé étrangère
            peut être placée indifféremment dans l’une des deux tables.
Modèle relationnel    Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                           Règle 4 : Exemple



          • services(numero service, nom service, #numéro
            employé (non vide, unique))
          • employés(numéro employé, nom)
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                       Règle 5 : Association non binaire




          • Une association non binaire est traduite par une table
            supplémentaire :
                 • La clé primaire est composée d’autant de clés étrangères que
                   d’entités en association
                 • Les attributs de l’association deviennent des colonnes de cette
                   nouvelle table
Modèle relationnel   Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                          Règle 5 : Exemple
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                          Cas particulier : Héritage
          • Si une entité hérite d’une autre entité, la clé de la relation qui
            représente l’entité fille est l identifiant de l’entité mère.




                                     A(IdA, attrA1, attrA2)

                                     B(#IdA, attrB1, attrB2)




          • On peut ensuite se poser la question de fusionner les relations
            pour des raisons d’optimisation.
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             Plan



      Modèle relationnel


      Dépendances fonctionnelles


      Retour sur la modélisation


      Formes normales
Modèle relationnel          Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Dépendances fonctionnelles



          • Méthode pour établir efficacement un modèle
            entités-associations bien normalisé :
                1. Étudier les dépendances fonctionnelles
                2. Obtention du graphe de couverture minimale
                3. Traduction du graphe en modèle
          • Traditionnellement employé pour normaliser des modèles
            relationnels
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                      Définition


          • Un attribut Y dépend fonctionnellement d’un attribut X si et
            seulement si une valeur de X induit une unique valeur de Y
          • On note une dépendance fonctionnelle par une flèche simple :

                                             X →Y




                                         IdA −→ IdB
Modèle relationnel          Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                        Transitivité


          • Une dépendance fonctionnelle est transitive :

                            si X → Y et Y → Z alors X → Z

          • Exemple :
            si numéro commande → numéro client → nom client
            alors numéro commande → nom client
          • Une dépendance fonctionnelle est directe si elle ne peut pas
            être déduite d’autres dépendances fonctionnelles par
            transitivité.
                 • directe : numéro commande → numéro client
                 • non directe (transitive) : numéro commande → nom client
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                     Dépendances fonctionnelles multiples
          • si X → Y et X → Z alors on note X → Y , Z
          • Un attribut Y peut dépendre fonctionnellement non pas d’un
            seul attribut, mais de plusieurs ;
            si chaque couple de valeurs de X et de Z induit une unique
            valeur de Y , on note X , Z → Y ;
            graphiquement :




          • on peut combiner les deux types de dépendances multiples :
            X , Y → Z , T ou X → Y, où X et Y sont des ensembles
            d’attributs.
Modèle relationnel          Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                     Dépendances fonctionnelles élémentaires




          • Dépendance fonctionnelles élémentaire :
            X → Y directe telle qu’il n’existe pas X ′ strictement contenu
            dans X tel que X ′ → Y
          • Dépendance fonctionnelles élémentaire maximale :
            X → Y où Y est l’ensemble des attributs Y tels que X → Y
            est une dépendance fonctionnelle élémentaire
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                     Graphe de couverture minimale


          • Graphe de couverture minimale :
            Réseau obtenu en représentant tous les attributs et toutes les
            dépendances fonctionnelles élémentaires entre ces derniers
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                 Méthodologies




          • Nous avons vu à la fin de la section « Modèle conceptuel » une
            méthodologie pour obtenir un modèle conceptuel de donnée
          • Nous allons maintenant voir une méthodologie à partir de
            l’étude des dépendances fonctionnelles directes
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                              Méthodologie classique

         1. Identifier les entités en présence
         2. Lister leurs attributs
         3. Ajouter les identifiants
         4. Établir les associations binaires entre les entités
         5. Lister leurs attributs
         6. Calculer les cardinalités
         7. Vérifier les règles de normalisation, en particulier :
                 • Normalisation des entités (associations non binaires, etc.)
                 • Normalisation des associations et des attributs
                 • Vérifier les formes normales (cf. plus loin)
         8. Effectuer les corrections nécessaires
Modèle relationnel          Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



             Méthodologie avec dépendances fonctionnelles

          • Identifier les entités et leur donner un identifiant
          • Ajouter les attributs et leur dépendances fonctionnelles
            directes avec les identifiants (commencer par les dépendances
            élémentaires)
          • Traduire le graphe de couverture minimale obtenu en un
            schéma entités-associations
          • Ajuster les cardinalités minimales
          • La majorité des règles de normalisation devraient être vérifiées,
            vérifier notamment :
                 • La normalisation des noms
                 • Les attributs en plusieurs exemplaires
                 • Les associations redondantes ou en plusieurs exemplaires
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                         Remarques




          • Le modèle doit :
                 • Être exhaustif : contenir toutes les informations nécessaires
                 • Éviter les redondances : perte d’espace, plus de travail de
                   maintenance, risque d’incohérence
          • Ces méthodologies sont plutôt utilisées itérativement pour
            converger vers une modélisation pertinente
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



         Traduction à partir des dépendances fonctionnelles



          • Plusieurs étapes pour passer du graphe de couverture minimale
            à un schéma entités-associations normalisé
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                          Étapes de traduction (1)




          • Étape 1 : repérer et souligner les identifiants
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Étapes de traduction (2)




          • Étape 2 : tous les attributs non identifiant qui dépendent
            directement d’un identifiant et d’un seul, forment (avec
            l’identifiant) une entité
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Étapes de traduction (3)




          • Étape 3 : les dépendances élémentaires entre les identifiants
            forment des associations binaires dont les cardinalités
            maximales sont 1 au départ de la dépendance fonctionnelle et
            n à l’arrivée
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Étapes de traduction (4)




          • Étape 4 : sauf si entre deux identifiants se trouvent deux
            dépendances élémentaires réflexives, auquel cas l’association
            binaire a deux cardinalités maximales valant 1
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Étapes de traduction (5)




          • Étape 5 : les attributs (non identifiants) qui dépendent de
            plusieurs identifiants sont les attributs d’une association
            supplémentaire dont les cardinalités maximales sont toutes n
Modèle relationnel   Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                             Schéma obtenu
Modèle relationnel           Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                         Remarques



          • Il faut donner un nom aux entités et aux associations
          • Il reste les cardinalités minimales à établir
        • En pratique, il faut connaître les entités pour établir le graphe
          de couverture minimale
        → Aide surtout à :
                 • Établir les associations entre les entités
                 • Normaliser les entités et leurs associations jusqu’en troisième
                   forme normale de Boyce-Codd
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                          Dépendances plurielles
          • Une ou plusieurs dépendances fonctionnelles partent ou
            arrivent plusieurs fois du même attribut




          • Ajouter un commentaire sur la flèche permet de clarifier la
            signification de chaque dépendance
          • Ce commentaire donnera le nom des associations
            correspondantes
          • Dépendances fonctionnelles entre médecins et remplacements
            → associations plurielles entre entités médecins et
            remplacements
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                            Dépendances réflexives


          • Dépendances fonctionnelles réflexives : X → X




          • Intérêt : seulement si elles ont une signification particulière
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Associations sans attributs


          • Attention : associations avec cardinalités maximales n et sans
            attribut ne figurent pas sur le graphe de couverture minimale




          • Possiblilité d’introduire une notation spéciale
          • Exemple : une dépendance non élémentaire qui ne débouche
            sur aucun attribut
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             Plan



      Modèle relationnel


      Dépendances fonctionnelles


      Retour sur la modélisation


      Formes normales
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             CIF


          • Une relation binaire peut être vue comme un ensemble de
            paires (d’identifiants) ;
          • si cette relation est fonctionnelle, on a une relation de
            dépendance fonctionnelle d’une des entrées de la paires sur
            l’autre.




          • IdA −→ IdB
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             CIF


          • Dans une relation ternaire, on n’a jamais de cardinalité 1,1 :
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             CIF


          • On peut avoir une ternaire avec des cardinalités 0,n




      tout en ayant une dépendance fonctionnelle IdA,IdB −→ IdC
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                            CIF


          • On peut représenter cela par une CIF




      Dépendance fonctionnelle IdA,IdB −→ IdC
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                        CIF : passage au relationnel

          • Si une association ternaire (ou plus. . .) est associée à une CIF,
            la clé de la relation qui représente l’association est formée des
            identifiants des entités sources de la CIF.




          • Dans ce cas, la relation est :
            relier(#IdA, #IdB, #IdC)
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                             Plan



      Modèle relationnel


      Dépendances fonctionnelles


      Retour sur la modélisation


      Formes normales
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                                Formes normales




          • Pour vérifier que la structure du modèle relationnel (et du
            modèle conceptuel) est correcte, on fixe des contraintes que
            l’on appelle formes normales.
          • Les formes normales sont classées par ordre de contrainte :
            pour respecter la NF2, il faut respecter la NF1 plus une autre
            contrainte, etc.
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                          Première forme normale

          • À un instant donné dans une entité ou une relation, pour un
            individu, un attribut ne peut prendre qu’une valeur, et non pas
            un ensemble ou une liste de valeurs




          • Si un attribut prend plusieurs valeurs, alors ces valeurs doivent
            faire l’objet d’une entité supplémentaire, en association avec la
            première
Modèle relationnel   Dépendances fonctionnelles   Retour sur la modélisation   Formes normales
Modèle relationnel       Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                         Deuxième forme normale




          • La clé primaire d’une relation peut être composée de plusieurs
            champs mais les autres champs de la relation doivent dépendre
            de la clé en entier (et non pas d’une partie de la clé)
          • Cette deuxième forme normale est forcément respectée si la clé
            est formée d’un seul champ.
Modèle relationnel      Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                        Troisième forme normale




          • Aucun champ d’une relation ne doit dépendre
            fonctionnellement d’un champ (ou d’un ensemble de champs)
            autre(s) que la clé primaire.
          • En pratique on utilise la troisième forme normale de
            Boyce-Codd, plus complète.
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



               Troisième forme normale de Boyce-Codd (1)




          • En plus de la 3NF, on demande qu’aucune partie de la clé
            primaire ne dépende fonctionnellement d’autres attributs.
          • Une relation peut comporter différents champs (ou ensembles
            de champs) susceptibles d’être utilisés comme clé primaire : on
            les appelle clés candidates ; pour vérifier la forme normale de
            Boyce-Codd, on ne considère pas les clés candidates.
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



               Troisième forme normale de Boyce-Codd (2)

         • Version simplifié : tous les attributs d’une entité doivent
           dépendre directement de son identifiant et d’aucun autre
           attribut
         • Si ce n’est pas le cas, il faut placer l’attribut pathologique
           dans une entité séparée en association avec la première
        numéro avion constructeur modèle capacité                propriétaire
              1             Airbus         380         180        Air France
              2            Boeing          747         314      British Airways
              3             Airbus         380         180            KLM
          • Redondance (→ risque d’incohérence) pour les colonnes
            constructeur et capacité
Modèle relationnel         Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



               Troisième forme normale de Boyce-Codd (3)

          • Version simplifié : tous les attributs d’une entité doivent
            dépendre directement de son identifiant et d’aucun autre
            attribut
          • Si ce n’est pas le cas, il faut placer l’attribut pathologique
            dans une entité séparée en association avec la première




          • La colonne constructeur devrait également être dans une entité
            séparée constructeurs (en association avec modèles d’avion)
Modèle relationnel   Dépendances fonctionnelles   Retour sur la modélisation   Formes normales
Modèle relationnel        Dépendances fonctionnelles   Retour sur la modélisation   Formes normales



                           Autres formes normales



          • Il existe d’autres formes normales (4NF, 5NF, . . .)
          • Pour des raisons d’optimisation et d’efficacité, on peut être
            amené à ne pas respecter les formes normales dans le modèle
            relationnel.
            Il faut toutefois que ceci soit réfléchi :
            on construit d’abord un modèle normalisé, puis, si nécessaire,
            on dénormalise.
