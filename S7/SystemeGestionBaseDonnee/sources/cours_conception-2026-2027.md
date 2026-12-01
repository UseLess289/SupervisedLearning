Introduction       Modèle conceptuel          Normalisation   Compléments




               Conception d’une base de données

                       M. Mosbah / S. Lombardy
                ({mosbah,slombardy}@enseirb-matmeca.fr)

                             ENSEIRB-MATMECA


                                  2026-2027
Introduction          Modèle conceptuel          Normalisation   Compléments



                                          Plan



      Introduction


      Modèle conceptuel


      Normalisation


      Compléments
Introduction          Modèle conceptuel          Normalisation   Compléments



                                          Plan



      Introduction


      Modèle conceptuel


      Normalisation


      Compléments
Introduction               Modèle conceptuel      Normalisation             Compléments



                              Informations pratiques

          • Intervenants
               • Cours : S. Lombardy, M. Mosbah
               • TDs : A. Ben Ali, L. Louati, M. Vermeil, S. Lombardy
               • Projets : S.Lombardy, M. Mosbah
          • Organisation
               • Cours magistraux
               • 5 TD pour les aspects théoriques (modélisation, etc.)
               • 5 TP pour les aspects pratiques (SQL, etc.)
          • Contrôle de connaissance
               • Un projet : novembre (2 étapes : modélisation ; réalisation).
                 Soutenances mi-décembre
               • Un examen (16 novembre)
Introduction             Modèle conceptuel      Normalisation           Compléments



                                    Bibliographie



          • Inspiré par les cours réalisés par les précédents enseignants de
            l’ENSEIRB-MATMECA :
          • Outil de réalisation de diagrammes entité-association :
            http://www.analysesi.com/
          • Beaucoup de références. Livres : Bases de données, Gardarin,
            Ed. Eyrolles
Introduction            Modèle conceptuel      Normalisation          Compléments



                                      Historique


          • Informatique :
            Construire des systèmes pour effectuer des calculs (équations
            différentielles, calcul matriciel, etc.)
          • Aujourd’hui, on s’appuie de plus en plus sur des données →
            gestion de grandes quantités d’informations :
               • Stocker des données
               • Manipuler ces données
          • Données de natures diverses, opérations plus ou moins
            compliquées
Introduction             Modèle conceptuel       Normalisation           Compléments



                              Objectif d’un SGBD



          • Stocker, centraliser des données (BD) et les mettre à
            disposition des utilisateurs
          • Manipuler (de manière transparente pour l’utilisateur) des
            données (SGBD)
          • Exemples d’utilisation :
               • Gestion : paye, stock, etc.
               • Transactionnelles : banque, réservation, etc.
               • Documentation : bibliothèque, cartographie, etc.
Introduction             Modèle conceptuel     Normalisation              Compléments



                     Fonctionnalités d’un SGBD (1)
          • Gestion du stockage :
            Tailles importantes des données, éviter les redondances
          • Persistance :
            Les données survivent aux programmes qui les créent
          • Fiabilité :
            Mécanismes de reprise sur pannes (logiciel ou matériel)
          • Sécurité/Confidentialité :
            Contrôle des utilisateurs et des droits d’accès aux données
          • Interfaces homme-machine :
            Ergonomie, profils utilisateurs
          • Distribution :
            Données stockées sur différents sites
          • Optimisation
Introduction              Modèle conceptuel        Normalisation             Compléments



                      Fonctionnalités d’un SGBD (2)

          • Contrôle de concurrence : propriétés ACID, transactions
               • Atomicité :
                 Soit toutes les opérations de la transaction sont validées, soit
                 aucune ne l’est
               • Cohérence :
                 Préservation de la cohérence de la base (contraintes
                 d’intégrité, etc.)
               • Isolation :
                 Quelle que soit la manière dont les transactions concurrentes
                 sont exécutées, on doit pouvoir les ordonner de sorte à ce que
                 l’état final de la base soit le même qu’après une exécution
                 séquentielle des différentes transactions.
               • Durabilité :
                 Si une transaction est validée, tous les changements qu’elle a
                 effectués sur la base sont persistants
Introduction                  Modèle conceptuel         Normalisation              Compléments



               Architecture fonctionnelle d’un SGBD

               SGBD                                                           BD

                               CONTRÔLE
                               - Interface
                               - Gestion des vues              DICTIONNAIRE
                               - Intégrité
                               - Autorisation d'accès


                                                               STATISTIQUES
                             TRAITEMENT DES REQUÊTES
                 RÉSULTATS




                              - Optimisation
                              - Plan d'exécution
                              - Contrôle d'exécution
                              - Exécution opérateurs
                                                                 DONNÉES


                               GESTION DES
                               ACCÈS PHYSIQUES
                               - Buﬀers                           INDEX
                               - Mécanismes d'accès



                                SÉCURITÉ                         JOURNAL
                                 - Accès concurrents
                                 - Journalisation
Introduction              Modèle conceptuel      Normalisation             Compléments



                            Utilisateurs d’un SGBD
          • Administrateur
               • Définition du schéma logique
               • Définition des structures de stockage et les méthodes d’accès
               • Gestion des autorisations
               • Spécification des contraintes
               • Maintenance de la performance
          • Concepteur et programmeur
               • Est informaticien
               • Connaît au moins le LMD
               • Connaît bien le SGBD
               • Connaît un ou plusieurs langages de programmation
          • Utilisateur
               • Intervient en amont de la réalisation du SGBD
               • Peut participer à la validation du schéma conceptuel
               • Secrétariat, caissier, etc.
Introduction            Modèle conceptuel    Normalisation                 Compléments



                     Niveau d’abstraction des données



                                            Représentation du monde réel
                                SCHÉMA      Non redondant
           RÉEL               CONCEPTUEL



                                            Contraintes du SGBD utilisé
                                 SCHÉMA     Chemins d'accès
                                 LOGIQUE    Performances des traintements
                                            Redondances autorisées
                                            (optimisations)
           INTERNE
                                            Répartition physique des données
                                 SCHÉMA     Choix des unités de stockage
                                PHYSIQUE    (ex : ﬁchiers, etc.)
                                            Choix des paramètres phyisiques
                                            de stockage
Introduction              Modèle conceptuel        Normalisation             Compléments



                                 Principes de base


          • Indépendance physique
               • Les applications manipulant la base au niveau logique ne
                 doivent pas être réécrites si la structure physique est modifiée
          • Indépendance logique
               • Une modification au niveau logique n’implique aucune
                 modification des applications utilisant le niveau externe
        → Deux types de langages :
               • Description des données (schéma)
               • Manipulation des données (instance) : requêtes et mise à jour
Introduction             Modèle conceptuel        Normalisation            Compléments



                               Schéma et instance




          • Analogues à la notion de variable et de type dans les langages
            de programmation
          • Schéma : structure logique de la base de données
               • Exemple : ensembles de clients, de produits et de fournisseurs
          • Instance : le contenu effectif de la base de données à un
            instant donné
Introduction              Modèle conceptuel       Normalisation          Compléments



                               Modèles de données


          • Ensemble d’outils permettant de définir :
               • Le schéma et les instances
               • Les opérations possibles sur les instances
          • Modèle conceptuel de données :
               • Entité-association
               • (Diagramme de classes UML)
          • Modèle logique des données :
               • Modèle relationnel
          • Modèle physique de données :
               • Implémentation particulière du modèle logique de données par
                 le logiciel
Introduction              Modèle conceptuel   Normalisation      Compléments



                    Conception d’une base de données



          • Conception d’une base de données :
               1. Analyse des besoins
               2. Description conceptuelle
               3. Conception logique
               4. Conception physique
          • Les 2 premières phases sont indépendantes du SGBD
          • Le passage de 2 à 3 peut être en partie automatisé
Introduction          Modèle conceptuel          Normalisation   Compléments



                                          Plan



      Introduction


      Modèle conceptuel


      Normalisation


      Compléments
Introduction   Modèle conceptuel   Normalisation   Compléments
Introduction             Modèle conceptuel            Normalisation    Compléments



                                             Entité

          • Entité : population d’individus homogènes




          • Les produits ou les articles vendus par une entreprise sont de
            même nature (désignation, prix, etc.)
        → Ils peuvent être regroupés dans une même entité articles
         • Les articles et les clients ne sont pas de même nature
           (informations non homogènes)
        → On utilise deux entités distinctes
Introduction              Modèle conceptuel       Normalisation               Compléments



                                       Association

          • Association : liaison qui a une signification précise entre
            plusieurs entités




          • L’association commander relie les entités articles et clients
          • L’association livrer relie les entités articles et fournisseurs
          • L’entité clients est reliée indirectement à l’entité fournisseurs
            via l’entité articles
Introduction             Modèle conceptuel          Normalisation         Compléments



                                         Attribut

          • Attribut : propriété d’une entité ou d’une association




          • Le numéro article et le prix unitaire sont des attributs de
            l’entité articles,
            la quantité commandée est un attribut de l’association
            commander, etc.
          • Une entité et ses attributs ne doivent traiter que d’un seul sujet
        → Mettre les informations relatives aux fournisseurs dans une
          entité fournisseurs séparée plutôt que dans l’entité articles
Introduction             Modèle conceptuel       Normalisation              Compléments



                                       Identifiant

          • Identifiant : attribut sans doublon qui identifie l’entité de
            manière unique




          • Par convention, on souligne l’attribut identifiant sur le schéma
          • En général, si il n’y a pas d’attribut adapté, on ajoute un
            numéro auto-incrémenté
          • Une entité possède au moins un attribut (son identifiant)
          • Une association peut être dépourvue d’attribut
Introduction             Modèle conceptuel       Normalisation          Compléments



                                  Cardinalités (1)

          • Cardinalité : pour un lien entre une entité et une association,
            elle précise le minimum et le maximum de fois qu’un individu
            de l’entité peut être concerné par l’association




          • Exemple :
               • Un client a au moins commandé un article et peut en
                 commander n
               • Un article peut avoir été commandé entre 0 et n fois
Introduction           Modèle conceptuel     Normalisation   Compléments



                              Cardinalités (1.5)
           Clients

                                           Commander

               c8
               c7
               c6
               c5
               c4
               c3
               c2
               c1

                     a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 Articles
Introduction             Modèle conceptuel       Normalisation            Compléments



                                  Cardinalités (2)




          • Une cardinalité minimale de 0 : les individus de l’entité
            peuvent exister seuls
          • Une cardinalité minimale de 1 : les individus de l’entité ont
            besoin de l’association pour exister (un client n’existe que si il
            a commandé)
          • Une cardinalité maximale de 1 : les individus de l’entité sont
            reliés au maximum à un autre individu de l’autre entité
          • Une cardinalité maximale de n : les individus de l’entité
            peuvent reliés à plusieurs individus de l’autre entité
          • En général, on n’utilise pas de cardinalités minimales de plus
            de 1 car elle n’auront pas d’impact par la suite (cf. modèle
            relationnel)
Introduction             Modèle conceptuel     Normalisation         Compléments



                            Associations plurielles

          • Deux mêmes entités peuvent être plusieurs fois en association




          • Permet d’indiquer des liens de différentes natures
Introduction            Modèle conceptuel      Normalisation           Compléments



                             Association réflexive
          • Une association peut être reliée plusieurs fois avec la même
            entité




          • Un employé est dirigé par un autre employé (sauf le directeur
            général)
          • Un employé peut diriger plusieurs autres employés
Introduction            Modèle conceptuel     Normalisation           Compléments



                      Associations non binaires (1)
          • Une entité avec associations de cardinalités maximales 1 au
            centre et n à l’extérieur peut-être remplaçée par une
            association avec les cardinalités extérieures
Introduction            Modèle conceptuel      Normalisation          Compléments



                       Associations non binaires (2)
          • Passer par un schéma entités-associations avec des
            associations binaires dans un premier temps permet d’éviter les
            association n-aires abusives (cardinalités non adéquates)
Introduction            Modèle conceptuel      Normalisation             Compléments



                       Associations non binaires (3)


          • Une association peut être branchée à plus de trois entités
Introduction             Modèle conceptuel         Normalisation   Compléments



                                     Méthodologie


         1. Identifier les entités en présence
         2. Lister leurs attributs
         3. Ajouter les identifiants
         4. Établir les associations binaires entre les entités
         5. Lister leurs attributs
         6. Calculer les cardinalités
         7. Vérifier les règles de normalisation
         8. Effectuer les corrections nécessaires
Introduction          Modèle conceptuel          Normalisation   Compléments



                                          Plan



      Introduction


      Modèle conceptuel


      Normalisation


      Compléments
Introduction              Modèle conceptuel        Normalisation     Compléments



                                  Bonnes pratiques


          • Un bon schéma entités-associations doit répondre à 9 règles de
            normalisation :
               1. Normalisation des entités
               2. Normalisation des noms
               3. Normalisation des identifiants
               4. Normalisation des attributs
               5. Normalisation des associations
               6. Normalisation des cardinalités
               7. Première forme normale
               8. Deuxième forme normale
               9. Troisième forme normale
Introduction            Modèle conceptuel      Normalisation          Compléments



                         Normalisation des entités




          • Toutes les entités qui sont remplaçables par une association
            doivent être remplacées
Introduction             Modèle conceptuel        Normalisation            Compléments



                        Normalisation des noms (1)
          • Le nom d’une entité, d’une association ou d’un attribut doit
            être unique
          • Conseils :
               • Pour les entités, utiliser un nom commun au pluriel (ex :
                 clients)
               • Pour les associations, utiliser un verbe à l’infinitif (ex :
                 effectuer, concerner) éventuellement à la forme passive (être
                 commandé) et accompagné d’un adverbe (avoir lieu dans,
                 pendant, à)
               • Pour les attributs, utiliser un nom commun singulier (ex : nom,
                 numéro, libellé, description), éventuellement accompagné du
                 nom de l’entité ou de l’association dans laquelle il se trouve
                 (ex : nom de client, numéro d’article)
          • Remarque : lorsqu’il reste plusieurs fois le même nom, c’est
            parfois symptomatique d’une modélisation qui n’est pas
            terminée
Introduction            Modèle conceptuel    Normalisation   Compléments



                       Normalisation des noms (2)



          • Deux entités homogènes peuvent être fusionnées
Introduction             Modèle conceptuel       Normalisation           Compléments



                        Normalisation des noms (3)


          • Éviter les redondances : gaspillage d’espace et risque
            incohérence




          • Si les adresses ne sont pas les mêmes, où faut-il livrer ?
Introduction             Modèle conceptuel        Normalisation             Compléments



                       Normalisation des identifiants


          • Chaque entité doit posséder un identifiant
          • Conseils :
               • Éviter les identifiants composés de plusieurs attributs (ex :
                 nom et prénom) : mauvaises performances et problème
                 d’unicité possible
               • Préférer un identifiant court pour une recherche plus rapide
                 (éviter notamment les chaînes de caractères complexes)
               • Éviter les identifiants susceptibles de changer au cours du
                 temps (ex : les plaques d’immatriculation)
          • Conclusion : en général, l’identifiant est un entier, souvent
            incrémenté automatiquement
Introduction             Modèle conceptuel     Normalisation           Compléments



                      Normalisation des attributs (1)


          • Remplacer les attributs en plusieurs exemplaires en une
            association supplémentaire de cardinalités maximales n




          • Problème d’évolutivité des attributs en plusieurs exemplaires :
            comment faire si un employé a deux adresses secondaires ?
Introduction             Modèle conceptuel        Normalisation          Compléments



                      Normalisation des attributs (2)

          • Ne pas avoir d’attribut calculable à partir d’autres attributs




          • Risque d’incohérence entre les valeurs des attributs de base et
            celles des attributs calculés
          • Attributs calculables classiques à éviter :
               • l’âge : calculable à partir de la date de naissance
               • le département : calculable à partir du code postal
Introduction             Modèle conceptuel    Normalisation          Compléments



               Normalisation des attributs des associations (1)


          • Les attributs d’une association doivent dépendre directement
            des identifiants de toutes les entités en association




          • La quantité commandée dépend de numéro de client et du
            numéro d’article, la date de commande non
        → Création d’une entité commandes (idem pour les livraisons)
Introduction             Modèle conceptuel    Normalisation          Compléments



               Normalisation des attributs des associations (2)

          • Les attributs d’une association doivent dépendre directement
            des identifiants de toutes les entités en association




          • La quantité commandée dépend de numéro de client et du
            numéro d’article, la date de commande non
        → Création d’une entité commandes (idem pour les livraisons)
Introduction             Modèle conceptuel     Normalisation           Compléments



               Normalisation des attributs des associations (3)



          • Une entité avec une cardinalité de 1,1 ou 0,1 aspire les
            attributs de l’association
Introduction             Modèle conceptuel     Normalisation              Compléments



                   Normalisation des associations (1)

          • On élimine les associations fantômes, redondantes ou en
            plusieurs exemplaires




          • Les cardinalités sont toutes 1,1 donc c’est une association
            fantôme
Introduction              Modèle conceptuel        Normalisation               Compléments



                    Normalisation des associations (2)
          • Les associations redondantes signifient qu’il existe deux
            chemins pour aller d’une entité à une autre :
               • Ils doivent avoir deux significations ou deux durées de vie
                 différentes
               • Ou le chemin le plus court doit être supprimé




         • Si un client ne peut pas régler la facture d’un autre client,
           alors l’association payer est inutile
        → Elle doit être supprimée
Introduction              Modèle conceptuel        Normalisation              Compléments



                    Normalisation des associations (3)
          • Les associations en plusieurs exemplaires doivent, si elle le
            peuvent, être regroupée
               • Évolutivité : on privilégie les cardinalités maximales n
               • Une cadinalité minimale de plus de 1 est inutile si la cardinalité
                 maximale est n




          • Une association suffit pour remplacer les 4 associations
Introduction            Modèle conceptuel      Normalisation          Compléments



                   Normalisation des associations (4)

          • Une association ternaire (ou plus) ne doit pas avoir de
            cardinalité maximale 1.
Introduction          Modèle conceptuel          Normalisation   Compléments



                                          Plan



      Introduction


      Modèle conceptuel


      Normalisation


      Compléments
Introduction             Modèle conceptuel      Normalisation           Compléments



                 Gestion des dates et de l’historique (1)


          • Dans une bibliothèque, on peut vouloir stocker les emprunts en
            cours ou les emprunts historiques




          • Emprunts en cours : la date de retour prévu est un attribut de
            l’entité livres car un livre ne peut faire l’objet que d’un seul
            emprunt en cours
Introduction             Modèle conceptuel       Normalisation            Compléments



                 Gestion des dates et de l’historique (2)



          • Emprunts historiques :
               • Un livre peut faire l’objet de plusieurs emprunts historiques
               • Date d’emprunt est nécessaire pour connaître la date de retour
                 prévue
               • On évite d’avoir une date comme identifiant
               • Une dépendance fonctionnelle ne peut partir que d’un ou
                 plusieurs identifiant(s)
        → C’est le signe qu’il manque un identifiant : le numéro
          d’emprunt
Introduction         Modèle conceptuel   Normalisation    Compléments



               Gestion des dates et de l’historique (3)
Introduction             Modèle conceptuel      Normalisation          Compléments



                 Gestion des dates et de l’historique (4)



          • Même pour une entité historisée, il vaut mieux éviter que la
            date n’entre dans l’identifiant
          • Ici, l’entité emprunts historiques ne peut pas être transformée
            en une association (normalisation des attributs des
            associations) :
            date retour effectif ne dépend pas du numéro de livre et du
            numéro de membre, mais du numéro de livre et de la date
            d’emprunt
Introduction          Modèle conceptuel     Normalisation          Compléments



                                  Héritage (1)
      On peut déclarer une entité (B) comme extension d’une autre
      entité (A).
      Toute instance de B correspond alors à une instance de A et toute
      instance de A correspond au plus à une instance de B.
      On dit que B hérite de A, et on le représente par un arc dont la
      flèche est un triangle blanc.
Introduction                   Modèle conceptuel                        Normalisation                           Compléments



                                                Héritage (2)
      L’héritage des entités permet différentes choses :
        • Factorisation des attributs communs à plusieurs entités au sein
           d’une entité mère                        Personnes
                                                                               no personne
                    Etudiants           Enseignants                            nom
                  no etudiant         no enseignant                            prenom
                  nom etudiant        nom enseignant
                  prenom etudiant     prenom enseignant
                  date de naissance   specialite                        Etudiants             Enseignants
                                                                     date de naissance         specialite



          • Donner une entrée commune à des entités jouant un role
            similaire.
                                                          Factures   1,1 payer 1,n       Moyens paiement
                 payer 0,1 Factures 0,1 payer             ...                            id paiement
                           ...
                    1,n                 1,n
               Cartes bancaires    Cheque
               id carte            id cheque                               Cartes bancaires          Cheque
               type carte          banque                                                           banque
                                   no compte                               type carte
                                                                                                    no compte



      Dans ce cas ⊗ signifie qu’un moyen de paiement est soit une carte,
      soit un chèque, mais pas les 2.
