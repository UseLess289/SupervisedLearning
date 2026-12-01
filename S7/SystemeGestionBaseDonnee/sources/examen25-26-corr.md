                                      Année 2025-2026                                                       1è session


                                                       Systèmes de gestion de bases de données
                                                                     EIN7-ITEC2
                                                                      Correction


                                      Filière : Informatique                 Année : 2è                Semestre : 7
                                      Date de l’examen : 13 novembre 2025             Durée de l’examen : 2 heures
                                       Documents autorisés         ⊠    sans document        □
                                       Calculatrice autorisée      □    non autorisée       ⊠




                                                            Sujet

 N.B. : - Les réponses aux questions doivent être argumentées et aussi concises que possible.
        - Le barème est donné à titre indicatif.


1    Question de cours                                                                                             (∼2 points)

    À quel moment de la transaction les verrous doivent-il être relâchés pour assurer la récupérabilité ?
Dans quel(s) cas l’ordonnanceur du serveur de bases de données peut-il être amené à interrompre une transac-
tion dans le cadre d’un ordonnancement par verrous ?

Correction. Pour assurer la récupérabilité, les verrous doivent être relâchés après la dernière action, donc au
moment du commit.
L’ordonnanceur peut être amené à interrompre une transaction en cas de bloquage mutuel (deadlock).

2    Conception                                                                                                    (∼9 points)

    La question 3 nécessite d’avoir répondu à la question 2 ; les autres questions sont indépendantes.
    1. On veut créer une base de données pour gérer une conférence scientifique.
       — Les chercheurs qui souhaitent participer doivent proposer un article. Chaque article a un titre, des
          auteurs, un résumé, et une url à laquelle l’article complet peut être téléchargé. On souhaite aussi
          conserver la date à laquelle l’article a été proposé.
       — Pour chaque chercheur, on stocke le nom, le prénom, l’institution d’origine (université, laboratoire,...)
          et le mail. Un même chercheur peut proposer plusieurs articles, avec différents co-auteurs.
       — La conférence a un comité de programme composé d’un ensemble de chercheurs (qui ne proposent pas
          forcément d’article). On enregistre les conflits d’intérêts : si un membre du comité programme est en
          conflit d’intérêts par rapport à un article proposé, il ne pourra pas intervenir dans la discussion pour
          la validation de l’article. C’est le cas par exemple, s’il est l’un des auteurs, ou si l’un des auteurs est
          de la même équipe, un ancien doctorant, etc.
       — Chaque article proposé est confié à trois membres du comité de programme qui doivent l’évaluer.
          Pour cela, le membre du comité peut évaluer lui-même l’article, mais il peut aussi demander à un
          autre chercheur (qui ne fait pas partie du comité), de procéder à l’évaluation ; dans ce cas, on doit
          savoir qui a évalué.
       — Lors de l’évaluation d’un article, l’évaluateur donne une appréciation de son expertise par rapport
          au sujet (un entier entre 0 et 4), une note à l’article (entre -3 et 3) qui reflète l’adéquation du sujet avec
          le thème de la conférence, l’intérêt des résultats présentés, et la qualité de la rédaction. Il fournit aussi
          un texte qui explicite les raisons de sa note.
       — Une fois les articles évalués, une discussion finale a lieu pour savoir quels sont les articles qui seront
          présentés à la conférence. Lors de cette discussion, tous les membres du comité de programme (sauf
          conflit d’intérêts) peuvent écrire des commentaires sur chaque article (même s’ils n’ont pas participé
          à l’évaluation). Pour savoir où en est la décision sur chaque article, on conserve son statut : ”non
          fixé”, ”accepté”, ”refusé”, ”probablement accepté”, ”probablement refusé”.
  Établir le modèle conceptuel de données pour représenter cette base.
  Préciser si besoin les contraintes que vous ne pouvez pas faire apparaı̂tre sur votre schéma.

  Correction.

                                  Chercheurs                                            Institutions

                                IdChercheur                                            IdInstitution
                        0,n                         1,1         appartenir       1,n
                                Nom                                                    Laboratoire
                                Prénom                                                 Université
                                                    0,n
                                Mail                             propose               Adresse
                                                                                       Pays

                                                          0,n            exprimer         1,1    Commentaire
                           Comité de programme                                                  IdCommentaire
                                                          0,n
                                         0,n                                                    Texte
                                                                                                           1,1
                                                                        1,n
                                  CIF                                                  Articles
                                                                                                 0,n     concerner
                                                                                 IdArticle
                                                     être en conflit 0,n         Titre
                                    évaluer             raison                   Résumé
                                  Note                                           URL
          Chaque article          Expertise                                0,n   Date soumission
            devra avoir           Motivation                                     Statut
          3 évaluations


2. À partir du modèle conceptuel ci-dessous, déterminer le modèle relationnel. Préciser les contraintes
   (nulle, unique) sur les clés étrangères.

                                        contrôler   0,1    Personnages    0,n posséder
                                                        id personnage           quantite
                                             1,1        nom personnage               0,n
                                         Pilote         points vie
                                                        points expérience    Équipements
                                      id_pilote
                                      pseudonyme                   0,1      id équipement
                                                                            nom équipement
                                                             composer
                                                                            bonus attaque
                                                                   1,n      bonus defense
                                Joueur            IA          Équipe          0,1        0,n
                              nom joueur        version     id équipe
                              mail joueur                                       remplacer
                                                            nom équipe


  Correction.
    Personnages       (id personage,nom prsonnage,points vie,points expérience, ♯id équipe)
          Pilotes     (id pilote,pseudonyme,♯id personage (unique,non nulle))
   Équipements       (id équipement,nom equipement, bonus attaque, bonus défense, ♯équipnt remplaçant)
        Équipes      (id équipe,nom équipe)
         Joueurs      (♯id pilote, nom joueur, mail joueur)
              IA      (♯id pilote, version)
     Possessions      (♯id personage,♯id équipement, quantité)
3. En vous appuyant sur le modèle relationnel trouvé ci-dessus, exprimez les requêtes suivantes à l’aide
   de l’algèbre relationnelle (pas de SQL !) :
   — La liste des équipements possédés par un des membres de l’équipe ”The Peanut Dogs”.
   — La liste des équipements qui sont possédés au moins en un exemplaire par chaque personnage.

  Correction.

              σid equipe=’The Peanut Dogs’ (Equipe) ⋊
                                                    ⋉ Personnages ⋊
                                                                  ⋉ Possessions ⋊ Equipements
                    (σquantité>0 (Possessions) ÷ πid personnage (Personnages)) ⋊ Equipements
     4. On considère une relation R(a, b, c, d, e) et on suppose qu’on a les dépendances fonctionnelles sui-
        vantes :
                                     a −→ b         a, c −→ d, e   b, d −→ e
       (a) Dessiner le graphe de couverture minimale.
       (b) Quelle est la clé primaire de cette relation ?
        (c) Cette relation est-elle en 2ème forme normale ? Justifier.
       (d) Donner un schéma relationnel permettant de stocker les attributs a, b, c, d et e qui respecte la 3ème
            forme normale (On ne notera pas les contraintes de clés étrangères).

        Correction.

                                              a               b

                                              c               d               e
        La clé primaire de la relation est (a, c).
        La relation n’est pas en 2ème forme normale ; par exemple, b ne dépend que de a, donc pas de l’ensemble
        de la clé primaire. Pour être en 3ème forme normale, on doit décomposer la table comme suit :

                                               (a, b)     (a, c, d)    (b, d, e)


3     Implémentation                                                                                      (∼9 points)

     On considère un schéma relationnel qui représente les consultations de patients par des médecins.
     — MEDECIN (id medecin, nom medecin, prenom medecin, specialite)
     — PATIENT (id patient, nom patient, prenom patient, date de naissance,
                            ♯medecin referent(id medecin))
     — CONSULTATION (♯id patient, date consultation,♯id medecin(non nulle))
Dans les questions suivantes, utiliser SQL. Lorsqu’on demande de calculer une liste de patients, de medecins,
ou de consultation, on veut l’ensemble des champs qui figurent dans la table correspondante.
     1. Calculer sans doublon la liste des patients dont le Dr House est référent.
     2. Calculer la liste des paires nom/prénom portées à la fois par un médecin et un patient.
     3. Calculer la liste de tous les médecins, avec pour chacun, le nombre de patients dont il est référent (at-
        tention, certains spécialistes ne sont référents d’aucun patient).
     4. Calculer la liste des médecins dont la majorité (la moitié ou plus) des consultations concernent un pa-
        tient dont ils sont référents.
     5. Calculer la liste des patients qui ont effectué le plus de consultations au cours de l’année 2024. (Il peut y
        avoir des ex-aequo).
     6. Écrire une vue qui permet d’afficher toutes les paires de médecins (m1 , m2 ), avec m1 ̸= m2 , telles que
        le médecin m1 a effectué une consultation avec un patient donc le médecin m2 est référent. La vue
        comprendra donc huit colonnes (4 par médecin).

Correction.
1.
select distinct Patient . *
from P a t i e n t inner j o i n Medecin on P a t i e n t . m e d e c i n r e f e r e n t = Medecin . id medecin
where nom medecin = ’ House ’ ;
2.
s e l e c t nom patient as Nom, prenom patient as Prenom
from P a t i e n t
intersect
s e l e c t nom medecin as Nom, prenom medecin as Prenom
from Medecin
3.
s e l e c t Medecin . * , count ( i d p a t i e n t ) as ”Nb p a t i e n t s ”
from Medecin l e f t o u t e r j o i n P a t i e n t on P a t i e n t . m e d e c i n r e f e r e n t = Medecin . id medecin
group by id medecin ;
4.
s e l e c t M. *
from Medecin M inner j o i n C o n s u l t a t i o n using ( id medecin )
group by id medecin
having count ( * ) <= 2 * (
        s e l e c t count ( * )
       from P a t i e n t P inner j o i n C o n s u l t a t i o n C using ( i d p a t i e n t )
       where C . id medecin = M. id medecin and P . m e d e c i n r e f e r e n t = M. id medecin
);
ou
s e l e c t M. *
from
   Medecin M
   inner j o i n
        ( s e l e c t id medecin , count ( * ) as n b C o n s u l t a t i o n s
          from C o n s u l t a t i o n
          group by id medecin ) C
   on M. id medecin = C . id medecin
   inner j o i n
        ( s e l e c t id medecin , count ( * ) as nbConsultRef
          from C o n s u l t a t i o n inner j o i n P a t i e n t using ( i d p a t i e n t )
          where id medecin = m e d e c i n r e f e r e n t
          group by id medecin ) CR
   on M. id medecin = CR . id medecin
where n b C o n s u l t a t i o n s <= 2 * nbConsultRef ;
5.
select Patient . *
from P a t i e n t n a t u r a l j o i n C o n s u l t a t i o n
where d a t e c o n s u l t a t i o n between t o d a t e ( ’ 01/01/2024 ’ , ’DD/MM/YYYY ’ )
                                            and t o d a t e ( ’ 31/12/2024 ’ , ’DD/MM/YYYY ’ )
group by i d p a t i e n t
having count ( * ) >= a l l (
   s e l e c t count ( * )
   from C o n s u l t a t i o n
   where d a t e c o n s u l t a t i o n between t o d a t e ( ’ 01/01/2024 ’ , ’DD/MM/YYYY ’ )
                                               and t o d a t e ( ’ 31/12/2024 ’ , ’DD/MM/YYYY ’ )
   group by i d p a t i e n t
);
6.
c r e a t e view C o n s u l t a t i o n R e f e r e n t as
s e l e c t M1 . * , M2, *
from Medecin M1 n a t u r a l j o i n C o n s u l t a t i o n n a t u r a l j o i n P a t i e n t
        inner j o i n Medecin M2 on P a t i e n t . m e d e c i n r e f e r e n t = M2. id medecin
where M1. id medecin = M2. id medecin ;
