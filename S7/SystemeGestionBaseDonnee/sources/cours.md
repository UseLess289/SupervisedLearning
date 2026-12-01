Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues




                                       Le Langage SQL

                                    M.Mosbah - S.Lombardy

                                         ENSEIRB-MATMECA


                                              2026-2027




                                                                                                       1
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                        2
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                        3
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                          Introduction
         • SQL (pour Structured Query Langage) est un langage de
           communication standard avec les SGBDR qui implémente les
           opérateurs de l’algèbre relationnelle. Il a été conçu par IBM en
           1976, puis normalisé en 1986, 1992, 1999 et 2003
         • Plusieurs SGBDR existent, par exemple :
                • PostgreSQL
                • Oracle
                • MySQL
                • MariaDB
                • SQLite
         • Suivant le SGBDR choisi, il peut y avoir des variations, en
           général mineures, dans l’implémentation de la norme SQL
         • Nous nous intéresserons pour ce cours à la syntaxe de
           PostgreSQL, dont le développement a débuté en 1985 et qui
           utilise SQL depuis 1995.
                                                                                                       4
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                      Conseils généraux

         • SQL ne fait pas la différence entre les minuscules et les
           majuscules
         • Dans ce cours, nous adoptons la convention suivante :
                • Mots-clés SQL en majuscule
                • Autres noms en minuscule
         • SQL autorise les espaces et les sauts de ligne, cela permet de :
                • Couper les lignes trop longues
                • Indenter rigoureusement le texte
         • Syntaxe des commentaires :
                -- Commentaire de fin de ligne
                /* Commentaire de région */
         • Une instruction ou requête se termine par un point-virgule


                                                                                                       5
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                     Types de requêtes




      Il y a trois types de requêtes :
         • les requêtes structurelles ;
         • les requêtes de mises à jour ;
         • les requêtes de consultation.




                                                                                                       6
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                        7
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Création de tables (1)



         • articles (numéro article, désignation (unique), prix unitaire
           (non vide), couleur)
   1 CREATE TABLE a r t i c l e s
     (
   3     n o _ a r t i c l e s SERIAL PRIMARY KEY ,
         d e s i g n a t i o n VARCHAR( 2 5 5 ) UNIQUE ,
   5     p r i x REAL NOT NULL ,
         c o u l e u r VARCHAR( 3 1 )
   7 );




                                                                                                       8
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Création de tables (2)


         • Lors de la création d’une table, on spécifie chaque colonne :
          1        nom_colonne TYPE [ CONTRAINTE ]


         • Il existe de nombreux types :
           VARCHAR(t), INTEGER, NUMERIC(p,s), DATE, . . .
         • Les différentes contraintes sont :
                • NOT NULL : valeur non vide
                • UNIQUE : valeur unique
                • PRIMARY KEY : clé primaire
                • CHECK(Cond) : toute valeur doit vérifier la condition
                • REFERENCES Table(Attribut) : clé étrangère



                                                                                                       9
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Création de tables (3)
         • clients (numéro client, nom client, prénom client, date de
           naissance)
         • commandes (numéro commande, date commande, #numéro
           client(non vide))
   1 CREATE TABLE c l i e n t s
     (
   3    n o _ c l i e n t SERIAL PRIMARY KEY ,
        nom VARCHAR( 6 3 ) NOT NULL ,
   5    prenom VARCHAR( 6 3 ) ,
        n a i s s a n c e DATE
   7 );


   9 CREATE TABLE commandes
     (
  11    no_commande SERIAL PRIMARY KEY ,
        date_commande DATE DEFAULT NOW( ) ,
  13    c l i e n t INTEGER REFERENCES c l i e n t s ( n o _ c l i e n t )
     );

                                                                                                   10
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Création de tables (4)


       Il peut être pratique de nommer une contrainte
       pour avoir des messages d’erreur plus explicites
       −→ Ajout de CONSTRAINT nom_contrainte
     CREATE TABLE commandes
   2 (
       no_commande SERIAL CONSTRAINT pk_commandes PRIMARY KEY ,
   4   date_commande DATE DEFAULT NOW( ) ,
       c l i e n t INTEGER CONSTRAINT fk_commande_client
   6                                  REFERENCES c l i e n t s ( n o _ c l i e n t )
     );

       Remarque : Si la clé étrangère porte le même nom que l’attribut
       auquel elle fait référence, on peut ne spécifier que la table.



                                                                                                   11
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Création de tables (5)

       On peut aussi placer les contraintes en fin de table.
       −→ Ajout de FOREIGN KEY pour les clés étrangères
   1 CREATE TABLE commandes
     (
   3   no_commande SERIAL ,
       date_commande DATE DEFAULT NOW( ) ,
   5   c l i e n t INTEGER ,
       CONSTRAINT pk_commandes PRIMARY KEY( no_commande ) ,
   7   CONSTRAINT fk_commande_client FOREIGN KEY( c l i e n t )
           REFERENCES c l i e n t s ( n o _ c l i e n t )
   9 );


       Ceci permet de faire porter une contrainte sur plusieurs attributs :
       – PRIMARY KEY(ch1,ch2)
       – CHECK (ch1<ch2)
       ...

                                                                                                   12
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                        FOREIGN KEY

      La contrainte FOREIGN KEY force l’attribut à correspondre à une
      valeur existante dans la colonne référencée.
      Que se passe-t-il si la suppression ou modification de la valeur
      référencée rend la clé étrangère invalide ?
         • NO ACTION (défaut) La suppression ou la modification échoue ;
         • SET NULL La clé étrangère est mise à NULL (impossible si
           contrainte NOT NULL)
         • SET DEFAULT Met la clé étrangère à la valeur par défaut (si
           définie)
         • CASCADE Pour DELETE : efface l’enregistrement de la clé
           étrangère.
      Pour spécifier ces comportements, on ajoute après la déclaration de
      clé étrangère ON DELETE [action] et/ou ON UPDATE [action].
                                                                                                   13
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                    Modification et suppression de tables


          • Modification :
   1   ALTER TABLE c l i e n t s
          ADD COLUMN c o d e _ p o s t a l CHAR ( 5 ) ;
   3
       ALTER TABLE a r t i c l e s
   5      ALTER COLUMN d e s i g n a t i o n VARCHAR ( 1 2 7 ) ;

   7   ALTER TABLE a r t i c l e s
          DROP COLUMN c o u l e u r ;


          • Suppression :
       DROP TABLE c l i e n t s ;




                                                                                                   14
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



              Modification de tables : ajout de contraintes




       Il peut être pratique d’ajouter les contraintes entre tables après
       avoir créé toutes les tables
   1 ALTER TABLE commandes
         ADD CONSTRAINT fk_commande_client FOREIGN KEY ( c l i e n t )
   3     REFERENCES c l i e n t s ( n o _ c l i e n t ) ;




                                                                                                   15
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                        Intégrité de domaine : CHECK (1)


         • Permet d’assurer que les données d’une colonne appartiennent
           à une plage de valeurs
         • on peut ajouter une contrainte a une colonne existante
          1   ALTER TABLE a r t i c l e s
                  ADD CONSTRAINT c k _ p r i x CHECK( p r i x >= 0 ) ;


         • ou ajouter une colonne et sa (ses) contrainte(s) en même
           temps
              ALTER TABLE c l i e n t s
          2       ADD COLUMN g e n r e CHAR CONSTRAINT ck _g en re
                      CHECK( g e n r e IN ( ’M’ , ’ F ’ , ’ O ’ ) ) ;




                                                                                                   16
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                            Conditions


      Les expressions booléennes sont de la forme suivante :
        • Comparaison entre attributs ou constantes
           (=, <, >, >=, <=, <>)
        • Attr BETWEEN V1 AND V2
         • C1 AND C2 , C1 OR C2 , NOT C
         • Attr IS NULL, Attr IS NOT NULL
         • S1 LIKE S2 (avec wildcard % ( *) ou _ (1 caractère))
         • Val IN Liste
         • EXISTS (Table) (vrai si la table contient des valeurs)



                                                                                                   17
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                            Constantes


         • Les chaînes de caractères sont délimités par des single quotes ’
         • On peut donner une constante de n’importe quel type en
           précisant son type suivi de la valeur entre single quotes :
           int8 ’4000000000’
         • Les valeurs de type DATE peuvent avoir différents formats
           selon la locale.
           On utilisera la fonction TO_DATE(Date,Format) pour écrire
           des requêtes portables :
           TO_DATE(’25/08/2023’,’DD/MM/YYYY’)




                                                                                                   18
Langage SQL Création et mise à jour Consultation        Jointures      Regroupement Requêtes imbriquées Vues



                         Intégrité de domaine : CHECK (2)

         • Une contrainte peut impliquer plusieurs colonnes d’une même
           table :
          1 −− l a d a t e de r e t o u r p r e v u d o i t e t r e p o s t e r i e u r e
            −− a l a d a t e d ’ emprunt
          3 ALTER TABLE e m p r u n t s
                 ADD CONSTRAINT c k _ d a t e _ r e t o u r
          5           CHECK( d a t e _ r e t o u r > date_emprunt ) ;


         • Il n’est pas possible d’écrire avec une contrainte CHECK qui
           implique plusieurs colonnes issues de plusieurs tables.
           contrainte non-valide :
          1 ALTER TABLE r e f u s
                ADD CONSTRAINT c k _ q u a n t i t e
          3       CHECK( r e f u s . q u a n t i t e <= l i g n e s _ c o m m a n d e s . q u a n t i t e ) ;



                                                                                                                19
Langage SQL Création et mise à jour Consultation   Jointures    Regroupement Requêtes imbriquées Vues



                             Requêtes de mise à jour (1)



         • INSERT permet d’ajouter des lignes dans une table
          1   INSERT INTO c l i e n t s ( nom , prenom , c o d e _ p o s t a l )
                 VALUES ( ’ Gruau ’ , ’ C y r i l ’ , ’ 0 6 6 0 0 ’ ) ;


         • Les valeurs non spécifiées sont nulles ou prennent la valeur par
           défaut si elle est spécifiée.
         • Si le tuple qui suit VALUES renseigne tous les attributs dans
           l’ordre, il est inutile de les spécifier après le nom de la table.




                                                                                                    20
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                             Requêtes de mise à jour (2)




          • DELETE supprime des lignes dans une table :
            DLETE FROM Table WHERE Condition ;
       −− p o u r s u p p r i m e r l e s commandes q u i d a t e n t de p l u s de 6 m o i s
   2   DELETE FROM commandes WHERE (NOW( ) − date_commande ) >= 1 8 0 ;




                                                                                                   21
Langage SQL Création et mise à jour Consultation      Jointures      Regroupement Requêtes imbriquées Vues



                             Requêtes de mise à jour (3)


         • UPDATE met à jour des lignes dans une table :
           UPDATE Table SET Attr=Val [,Attr=Val]* [WHERE
           Condition]
     −− p o u r a p p l i q u e r une h a u s s e de 10\%
   2 UPDATE a r t i c l e s
         SET p r i x = p r i x ∗ 1 . 1 ;
   4 −− s u r p l u s i e u r s c o l o n n e s en meme temps
     UPDATE e m p l o y e s
   6     SET s a l a i r e _ m e n s u e l = s a l a i r e _ m e n s u e l ∗ 1 . 1 ,
                s a l a i r e _ a n n u e l = s a l a i r e _ m e n s u e l ∗ 12
   8     WHERE s e r v i c e = 4 ;




                                                                                                         22
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                    23
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                               Requêtes de consultation




         • Le résultat d’une requête de consultation est une table
           (anonyme)
         • La syntaxe de base est la suivante :
           SELECT Colonne(s) FROM Table(s) [WHERE Condition] ;




                                                                                                   24
Langage SQL Création et mise à jour Consultation      Jointures   Regroupement Requêtes imbriquées Vues



                     select : Projection et Sélection simples


       −− p o u r a f f i c h e r l e s numeros e t l e s noms d e s c l i e n t s :
   2   SELECT numero , nom
       FROM c l i e n t s ;
   4
       −− p o u r a f f i c h e r   la table    articles :
   6   SELECT ∗
       FROM a r t i c l e s ;
   8
     −− p o u r l i m i t e r l e s a r t i c l e s   a f f i c h e s a ceux qui coutent
  10 −− m o i n s de 100 ( e u r o s )
     SELECT ∗
  12 FROM a r t i c l e
     WHERE p r i x <= 1 0 0 ;




                                                                                                      25
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                               Colonnes calculées, Alias

         • Une colonne du résultat d’un SELECT peut être :
                • Un attribut d’une des tables listées après FROM,
                  en cas d’ambiguïté, on peut écrire Table.Attribut
                • Une valeur calculée à partir d’un ou plusieurs attributs :
                  - opérateurs arithmétiques : +, -, *, /
                  - concaténation de chaînes de caractères : ||
                  - fonctions sur les nombres %, ˆ,. . .
                  - fonction sur les chaînes de caractère SUBSTRING, UPPER,
                  ...
         • AS permet de donner un alias à une colonne du résultat
         • Précision : Une chaîne de caractères constante est limitée par
           des simples quotes ’
           Un nom d’attribut ou de table peut être limité par des doubles
           quotes "

                                                                                                   26
Langage SQL Création et mise à jour Consultation     Jointures      Regroupement Requêtes imbriquées Vues



                      Colonnes calculées, Alias : Exemple



   1 −−  a f f i c h e r l e p r i x u n i t a i r e TTC d e s a r t i c l e s
     SELECT d e s i g n a t i o n , p r i x ∗ 1 . 2 AS "PRIX t t c "
   3 FROM a r t i c l e s ;


   5 −−  a f f i c h e r l ’ i n i t i a l e + nom e t l ’ ag e d e s c l i e n t s
     SELECT SUBSTRING ( prenom FOR 1 ) | | ’ . ’ | | nom AS i d e n t i t e ,
   7    FLOOR ( (NOW( ) − n a i s s a n c e ) / 3 6 5 . 2 5 ) AS age ,
        (NOW( ) − n a i s s a n c e ) % 365 AS
   9             " distance anniversaire "
     FROM c l i e n t s ;




                                                                                                        27
Langage SQL Création et mise à jour Consultation       Jointures     Regroupement Requêtes imbriquées Vues



                                  Supprimer des doublons




         • Si DISTINCT suit SELECT, les doublons sont effacés
              −− l e s c o d e s p o s t a u x d e s c l i e n t s
          2   SELECT DISTINCT c o d e _ p o s t a l
              FROM c l i e n t s ;




                                                                                                         28
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                      Trier les résultats

         • ORDER BY permet de trier les lignes du résultat
           SELECT Colonne(s) FROM Table(s) [WHERE Condition]
           ORDER BY Attr [ASC|DESC] [,Attribut(s)]
          1 SELECT nom
            FROM c l i e n t s
          3 ORDER BY nom ASC ;



         • ASC pour l’ordre croissant, DESC pour l’ordre décroissant
         • si on trie suivant plusieurs colonnes, le tri est lexicographique
         • on peut utiliser un nom ou un alias de colonne comme clé de
           tri
         • on peut aussi utiliser un numéro de colonne


                                                                                                   29
Langage SQL Création et mise à jour Consultation    Jointures      Regroupement Requêtes imbriquées Vues



                                Opérateurs ensemblistes


          • Ces opérateurs s’appliquent à des tables qui ont les mêmes
            colonnes en terme de types
          • Select1 UNION Select2 , Select1 INTERSECT Select2 ,
            Select1 EXCEPT Select2
   1 −− p o u r a f f i c h e r l e s i d e n t i t e s de t o u s l e s   clients
     −− e t de t o u s l e s e m p l o y e s
   3 SELECT prenom | | ’ ’ | | nom AS i d e n t i t e
     FROM c l i e n t s
   5 UNION
     SELECT prenom | | ’ ’ | | nom
   7 FROM e m p l o y e s
     ORDER BY i d e n t i t e ASC ;




                                                                                                       30
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                    Opérateurs ensemblistes : Remarques




         • Les alias ne sont définis que dans le premier SELECT
         • ORDER BY n’est possible qu’à la fin de la dernière requête,
           car elle agit sur le résultat final
         • UNION élimine par défaut les doublons ;
           UNION ALL permet de les conserver




                                                                                                   31
Langage SQL Création et mise à jour Consultation         Jointures        Regroupement Requêtes imbriquées Vues



                                         Clause WHERE (1)


          • WHERE permet de réaliser des conditions de sélection
     −− p o u r a f f i c h e r l e s c l i e n t s d o n t l a d a t e de n a i s s a n c e
   2 −− n ’ e s t p a s l e 25 d e c e m b r e 1960
     SELECT ∗
   4 FROM c l i e n t s
     WHERE n a i s s a n c e <> TO_DATE( ’25 − dec − 2 0 0 0 ’ , ’DD−MON−YYYY ’ ) ;
   6
     −− s y n t a x e s p e c i f i q u e p o u r l ’ e x i s t e n c e
   8 SELECT ∗
     FROM c l i e n t s
  10 WHERE c o d e _ p o s t a l I S NOT NULL ;




                                                                                                              32
Langage SQL Création et mise à jour Consultation   Jointures     Regroupement Requêtes imbriquées Vues



                                      Clause WHERE (2)


     −− l e s a r t i c l e s b l e u s d o n t l e p r i x e s t s u p e r i e u r a 100
   2 −− ou i n f e r i e u r a 10
     SELECT ∗
   4 FROM a r t i c l e s
     WHERE c o u l e u r = ’BLEU ’
   6    AND ( p r i x >= 100 OR p r i x <= 1 0 ) ;


          • Pour un segment avec bornes incluses : BETWEEN. . .AND
     −− l e s a r t i c l e s d o n t l e p r i x e s t e n t r e 10 e t 20
   2 SELECT ∗
     FROM a r t i c l e s
   4 WHERE p r i x BETWEEN 10 AND 2 0 ;




                                                                                                     33
Langage SQL Création et mise à jour Consultation     Jointures     Regroupement Requêtes imbriquées Vues



                                      Clause WHERE (3)




          • Faire intervenir une liste de valeurs : IN
     −− p o u r a f f i c h e r l e s c l i e n t s q u i ne s ’ a p p e l l e n t
   2 −− n i ’ Dupont ’ , n i ’ Durand ’ , n i ’ Dubois ’
     SELECT ∗
   4 FROM c l i e n t s
     WHERE nom NOT IN ( ’ Dupond ’ , ’ Durand ’ , ’ Dubois ’ ) ;




                                                                                                       34
Langage SQL Création et mise à jour Consultation    Jointures     Regroupement Requêtes imbriquées Vues



                                        Clause WHERE (4)
          • LIKE permet de rechercher un motif dans une chaîne de
            caractère
          • % remplace toute série de caractères (y compris vide)
          • _ remplace un seul caractère
   1 −− l e s c l i e n t s d o n t l e nom commence p a r D
     SELECT ∗
   3 FROM c l i e n t s
     WHERE nom LIKE ’D% ’;
   5
     −− p o u r a f f i c h e r l e s   c l i e n t s d o n t l e nom f i n i t p a r e
   7 SELECT ∗
     FROM c l i e n t s
   9 WHERE nom LIKE ’%e ’ ;


  11 −− p o u r a f f i c h e r l e s c l i e n t s d o n t l e nom ne c o n t i e n t p a s y
     SELECT ∗
  13 FROM c l i e n t s
     WHERE nom NOT LIKE ’%y % ’;
                                                                                                      35
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                    36
Langage SQL Création et mise à jour Consultation      Jointures     Regroupement Requêtes imbriquées Vues



                                        Produit cartésien

         • Si l’on donne plusieurs tables dans la clause SELECT,
           le résultat est le produit cartésien des tables.
              −− c h a q u e a r t i c l e a p p a r i e a v e c l e nom de c h a q u e c l i e n t
          2   SELECT a r t i c l e s . ∗ , nom
              FROM c l i e n t s , a r t i c l e s ;


         • On rappelle qu’on peut utiliser la syntaxe Table.Attr pour lever
           les ambiguïtés
         • On peut donner un alias aux tables appelées après FROM
          1 −− c h a q u e a r t i c l e a s s o c i e a v e c l e nom de c h a q u e c l i e n t
            SELECT a r t i c l e s . ∗ , nom
          3 FROM c l i e n t s c , a r t i c l e s a
            WHERE a . p r i x <=100;




                                                                                                        37
Langage SQL Création et mise à jour Consultation        Jointures       Regroupement Requêtes imbriquées Vues



                                    Jointures internes (1)

         • La première syntaxe pour calculer une (théta) jointure
           est d’utiliser la sélection (WHERE) sur un produit direct.
            −− l e s f a c t u r e s a v e c l e s d o n n e e s d e s c l i e n t s
          2 SELECT ∗
            FROM f a c t u r e s , c l i e n t s
          4 WHERE f a c t u r e . c l i e n t = c l i e n t s . n o _ c l i e n t ;



         • On peut aussi réaliser des semi-jointures
            −− l e s c l i e n t s q u i o n t eu une f a c t u r e
          2 SELECT DISTINCT c l i e n t s . ∗
            FROM f a c t u r e s , c l i e n t s
          4 WHERE f a c t u r e . c l i e n t = c l i e n t s . n o _ c l i e n t ;



         • Le calcul est optimisé et PostgreSQL ne calcule pas le produit,
           mais directement la jointure

                                                                                                            38
Langage SQL Création et mise à jour Consultation        Jointures      Regroupement Requêtes imbriquées Vues



                                    Jointures internes (2)

         • On peut utiliser le mot clé INNER JOIN pour réaliser une
           jointure entre deux tables :
           . . .FROM Table1 INNER JOIN Table2 ON Cond
         • Le résultat est exactement le même que si on fait une sélection
           sur le produit
            −− l e s f a c t u r e s a v e c l e s d o n n e e s d e s c l i e n t s
          2 SELECT ∗
            FROM f a c t u r e s , c l i e n t s
          4 WHERE f a c t u r e s . c l i e n t = c l i e n t s . n o _ c l i e n t ;


          6 −− ou
            SELECT ∗
          8 FROM f a c t u r e s INNER JOIN c l i e n t s
                ON f a c t u r e . c l i e n t = c l i e n t s . n o _ c l i e n t ;




                                                                                                           39
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Jointures internes (3)


         • En cas d’équi-jointure sur des colonnes de même nom, on peut
           uniquement spécifier le nom de ces colonnes :
           . . .from Table1 INNER JOIN Table2 USING(Col1,. . .)
         • Si on effectue une jointure naturelle (équi-jointure sur toutes
           les colonnes de même nom) :
           . . .FROM Table1 NATURAL JOIN Table2
         • Avec ces deux syntaxes, les colonnes communes sont
           fusionnées
         • Les attributs communs sont accessibles directement ou comme
           attributs d’une des tables



                                                                                                   40
Langage SQL Création et mise à jour Consultation         Jointures       Regroupement Requêtes imbriquées Vues



                                     Jointures internes (4)


   1 −− t h e t a −j o i n t u r e
     SELECT ∗
   3 FROM r e a l i s a t e u r r INNER JOIN f i l m f
       ON r . n o _ r e a l i s a t e u r = f . n o _ r e a l i s a t e u r ;
   5
       −− e q u i −j o i n t u r e
   7   SELECT ∗
       FROM r e a l i s a t e u r INNER JOIN f i l m USING ( n o _ r e a l i s a t e u r ) ;
   9
       −− j o i n t u r e n a t u r e l l e
  11   SELECT ∗
       FROM r e a l i s a t e u r NATURAL JOIN f i l m ;




                                                                                                             41
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                          Jointures (5)




         • Pour réaliser des jointures entre plus de deux tables, il est
           conseillé d’utiliser des parenthèses.
     SELECT ∗
   2 FROM ( r e a l i s a t e u r NATURAL JOIN f i l m )
         INNER JOIN r o l e USING ( n u m e r o _ f i l m )
   4 WHERE d a t e _ d e _ s o r t i e >= TO_DATE( ’01 − Jan − 2 0 1 7 ’ , ’DD−Mon−YYYY ’ ) ;




                                                                                                   42
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                       Jointure externe


         • Lorsqu’on effectue une jointure interne ou naturelle, on perd
           toute l’information contenue dans les tuples que l’on n’a pas
           appariés
         • Dans une jointure externe, on conserve tous les tuples de l’une
           des deux tables (ou des deux), quitte à compléter avec NULL
         • Nous considérons les jointures externes :
                • gauche (LEFT OUTER JOIN),
                • droite (RIGHT OUTER JOIN),
                • complète (FULL OUTER JOIN),
            en fonction des tables dont on conservera toutes les lignes



                                                                                                   43
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                  Jointures externes (2)

                                    Jointure externe gauche :




                                  Jointure externe complète :




                                                                                                   44
Langage SQL Création et mise à jour Consultation     Jointures     Regroupement Requêtes imbriquées Vues



                                  Jointures externes (3)


          • La syntaxe est similaire à celle des jointures internes ; on peut
            utiliser ON ou USING
     −− t o u s l e s c l i e n t s a v e c l e u r s f a c t u r e s ( s ’ i l s en o n t )
   2 SELECT ∗
     FROM c l i e n t s LEFT OUTER JOIN f a c t u r e s
   4    ON c l i e n t s . n o _ c l i e n t = f a c t u r e s . c l i e n t ;

   6 −− tous l e s e n s e i g n a n t s et tous l e s bureaux
     SELECT ∗
   8 FROM e n s e i g n a n t s FULL OUTER JOIN b u r e a u x
        USING ( no_bureau ) ;




                                                                                                       45
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                          Auto-jointure



          • On parle d’auto-jointure lorsque l’on réalise une jointure entre
            deux instances d’une même table
   1 −− L e s e n s e i g n a n t s a y a n t l e meme b u r e a u
     SELECT ∗
   3 FROM e n s e i g n a n t s e1 INNER JOIN e n s e i g n a n t s e2
        USING ( no_bureau )
   5 ORDER BY e1 . n o m _e n s e i g n a nt ;




                                                                                                   46
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                    47
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                            Agrégation

         • Les opérateurs d’agrégation renvoient un résultat à partir de
           plusieurs lignes
                   syntaxe description
                   COUNT dénombrement des lignes non nulles
                   SUM        somme des valeurs numériques
                   MIN        valeur numérique minimale
                   MAX        valeur numérique maximale
                   AVG        moyenne des valeurs numériques
         • Le résultat est une table à une ligne
         • Dans ce cas, on ne peut pas faire apparaître d’attribut après le
           SELECT
           (sauf. . .)

                                                                                                   48
Langage SQL Création et mise à jour Consultation   Jointures     Regroupement Requêtes imbriquées Vues



                                  Agrégation : Exemple


   1 −− l e p r i x de l ’ a r t i c l e l e p l u s c h e r , l e m o i n s c h e r
     −−             e t l e p r i x moyen
   3 SELECT MAX( p r i x ) AS " P r i x l e p l u s c h e r " ,
          MIN( p r i x ) AS " P r i x l e m o i n s c h e r " ,
   5      AVG( p r i x ) AS " P r i x moyen "
     FROM a r t i c l e s ;
   7
       −− l e nombre de c l i e n t s
   9   SELECT COUNT( numero ) AS "Nombre de c l i e n t s "
       FROM c l i e n t s ;
  11
     −− comme ∗ s i g n i f i e t o u t e s l e s c o l o n n e s
  13 −− la requete suivante est equivalente a la precedente
     SELECT COUNT( ∗ ) AS "Nombre de c l i e n t s "
  15 FROM c l i e n t s ;




                                                                                                     49
Langage SQL Création et mise à jour Consultation     Jointures      Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (1)
          • GROUP BY permet d’agréger les lignes qui ont les mêmes
            valeurs sur certains attributs
            au lieu d’agréger toutes les lignes de la table.
          • Les attributs présents dans le GROUP BY peuvent apparaître
            après le SELECT (et eux seulement)
   1 −− l e nombre de f a c t u r e s p a r c l i e n t
     SELECT c l i e n t , COUNT( ∗ ) AS n b _ f a c t u r e s ,
   3                  AVG( montant ) AS montant_moyen
     FROM f a c t u r e s
   5 GROUP BY c l i e n t ;


   7 −− idem , a v e c t o u s l e s c l i e n t s
     SELECT n o _ c l i e n t , COUNT( n o _ f a c t u r e s ) AS n b _ f a c t u r e s ,
   9                                   AVG( montant ) AS montant_moyen
     FROM c l i e n t s LEFT OUTER JOIN f a c t u r e s
  11   ON c l i e n t s . n o _ c l i e n t = f a c t u r e s . c l i e n t
     GROUP BY n o _ c l i e n t ;

                                                                                                        50
Langage SQL Création et mise à jour Consultation        Jointures      Regroupement Requêtes imbriquées Vues



                           Requêtes de regroupement (2)

         • Attention :
           Tous les attributs qui apparaissent après le SELECT
           et qui ne sont pas arguments de fonctions d’agrégation
           doivent apparaître dans le group by.
           PostgreSQL autorise à afficher des attributs d’une table en ne
           mettant que la clé primaire dans le group by.
         • La requête suivante n’est pas correcte
     −− idem , a v e c t o u s l e s c l i e n t s
   2 SELECT n o _ c l i e n t , n o m _ c l i e n t ,
             COUNT( n o _ f a c t u r e s ) AS n b _ f a c t u r e s ,
   4            AVG( montant ) AS montant_moyen
     FROM c l i e n t s LEFT OUTER JOIN f a c t u r e s
   6   ON c l i e n t s . n o _ c l i e n t = f a c t u r e s . c l i e n t
     GROUP BY n o m _ c l i e n t ;



                                                                                                           51
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (3)

          • WHERE vient avant GROUP BY et permet d’effectuer une
            sélection avant le regroupement
          • Pour effectuer une sélection sur les groupes, il faut utiliser
            HAVING Cond
          • Les fonctions d’agrégations peuvent être utilisées dans la
            condition de HAVING
   1 −− p o u r a f f i c h e r l e nombre de commandes p a r c l i e n t
     −− m a i s u n i q u e m e n t p o u r l e s c l i e n t s q u i o n t 4 commandes
   3 −− ou p l u s , ou une commande de p l u s de 1000 e u r o s
     SELECT c l i e n t COUNT( ∗ ) AS nb_commandes
   5 FROM commandes
     WHERE d a t e >= TO_DATE( ’ 0 1 / 0 1 / 2 0 1 7 ’ , ’DD/MM/YYYY’ )
   7 GROUP BY c l i e n t , n o m _ c l i e n t
     HAVING COUNT( ∗ ) >= 4 OR MAX( montant ) >1000
   9 ORDER BY nb_commandes DESC , c l i e n t ;



                                                                                                   52
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (4)

      SELECT client, COUNT(*) AS nb_commandes
      FROM commandes
      WHERE date >= TO_DATE(’01-JAN-2022’,’DD-MON-YYYY’)
      GROUP BY client
      HAVING COUNT(*) >= 2 OR MAX(montant)>1000
      ORDER BY nb_commandes DESC, client;
        no_facture        client        date             montant
            1               12      10-SEP-2022          130.50
            2               15      05-MAR-2022          1020.00
            3               17      03-NOV-2022           80.50
            4               12      07-AUG-2021           37.50
            5               17      25-APR-2022           89.50
            6               21      07-JAN-2023          140.50


                                                                                                   53
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (4)

      SELECT client, COUNT(*) AS nb_commandes
      FROM commandes
      WHERE date >= TO_DATE(’01-JAN-2022’,’DD-MON-YYYY’)
      GROUP BY client
      HAVING COUNT(*) >= 2 OR MAX(montant)>1000
      ORDER BY nb_commandes DESC, client;
        no_facture        client          date           montant
            1               12      10-SEP-2022          130.50
            2               15      05-MAR-2022          1020.00
            3               17      03-NOV-2022           80.50
            4/             ///
                            12      ////////////////
                                    07-AUG-2021           37.50
                                                          //////
            5               17      25-APR-2022           89.50
            6               21      07-JAN-2023          140.50


                                                                                                   53
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (4)

      SELECT client, COUNT(*) AS nb_commandes
      FROM commandes
      WHERE date >= TO_DATE(’01-JAN-2022’,’DD-MON-YYYY’)
      GROUP BY client
      HAVING COUNT(*) >= 2 OR MAX(montant)>1000
      ORDER BY nb_commandes DESC, client;
        no_facture        client        date             montant
            1               12      10-SEP-2022          130.50
            2               15      05-MAR-2022          1020.00
            3               17      03-NOV-2022           80.50
            5               17      25-APR-2022           89.50
            6               21      07-JAN-2023          140.50



                                                                                                   53
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (4)

      SELECT client, COUNT(*) AS nb_commandes
      FROM commandes
      WHERE date >= TO_DATE(’01-JAN-2022’,’DD-MON-YYYY’)
      GROUP BY client
      HAVING COUNT(*) >= 2 OR MAX(montant)>1000
      ORDER BY nb_commandes DESC, client;
        no_facture        client          date           montant
            1/             ///
                            12      ////////////////
                                    10-SEP-2022          ////////
                                                         130.50
            2               15      05-MAR-2022          1020.00
            3               17      03-NOV-2022           80.50
            5               17      25-APR-2022           89.50
            6/             ///
                            21      ////////////////
                                    07-JAN-2023          ////////
                                                         140.50



                                                                                                   53
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (4)


      SELECT client, COUNT(*) AS nb_commandes
      FROM commandes
      WHERE date >= TO_DATE(’01-JAN-2022’,’DD-MON-YYYY’)
      GROUP BY client
      HAVING COUNT(*) >= 2 OR MAX(montant)>1000
      ORDER BY nb_commandes DESC, client;
        client    nb_commandes
          15           1
          17           2




                                                                                                   53
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                          Requêtes de regroupement (4)


      SELECT client, COUNT(*) AS nb_commandes
      FROM commandes
      WHERE date >= TO_DATE(’01-JAN-2022’,’DD-MON-YYYY’)
      GROUP BY client
      HAVING COUNT(*) >= 2 OR MAX(montant)>1000
      ORDER BY nb_commandes DESC, client;
        client    nb_commandes
          17           2
          15           1




                                                                                                   53
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                    54
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                Requêtes imbriquées (1)
          • Le type de retour d’une requête de sélection est une table
          • Une table peut être vue comme une liste de tuples
          • Si une table a une ligne (par agrégation), c’est une valeur (ou
            un tuple de valeurs)
          • On peut utiliser des sous-requêtes entourées de parenthèses à
            l’intérieur d’autres requêtes
   1 −−  a f f i c h e r l e s a r t i c l e s dont l e p r i x
     −− e s t s u p e r i e u r a t o u s c e u x d e s a r t i c l e s b l e u s
   3 SELECT ∗ FROM a r t i c l e s
     WHERE p r i x >= ( SELECT MAX( p r i x )
   5                           FROM a r t i c l e s
                               WHERE c o u l e u r = ’ b l e u ’ ) ;
   7 −− l e s a r t i c l e s d o n t l e p r i x e t
     −− l e r a y o n s o n t e g a u x a un a r t i c l e b l e u
   9 SELECT ∗ FROM a r t i c l e s
     WHERE ( p r i x , r a y o n ) IN ( SELECT DISTINCT p r i x , r a y o n
  11                           FROM a r t i c l e s
                               WHERE c o u l e u r = ’ b l e u ’ ) ;
                                                                                                   55
Langage SQL Création et mise à jour Consultation   Jointures    Regroupement Requêtes imbriquées Vues



                                Requêtes imbriquées (2)



         • Les requêtes SELECT peuvent aussi être utilisées dans des
           requêtes de mises à jour
     −− e f f a c e r l e s commandes s u r d e s a r t i c l e s     bleus
   2 DELETE FROM commandes
     WHERE n o _ a r t i c l e IN ( SELECT n o _ a r t i c l e
   4                          FROM a r t i c l e s
                              WHERE c o u l e u r = ’ b l e u ’ ) ;




                                                                                                    56
Langage SQL Création et mise à jour Consultation   Jointures     Regroupement Requêtes imbriquées Vues



                                Requêtes imbriquées (3)
         • On peut appliquer une comparaison avec une liste en utilisant
           ALL : vrai si la comparaison est vraie avec tous les termes
           SOME : vrai si la comparaison est vraie avec au moins un
           terme
          1 −− equivalent a la premiere requete
            SELECT ∗ FROM a r t i c l e s
          3 WHERE p r i x >= ALL ( SELECT DISTINCT p r i x
                                      FROM a r t i c l e s
          5                           WHERE c o u l e u r = ’BLEU ’ ) ;

          7 −− l e s a r t i c l e s d o n t l e p r i x e s t e g a l a un a r t i c l e   bleu
            SELECT ∗ FROM a r t i c l e s
          9 WHERE p r i x = SOME ( SELECT DISTINCT p r i x
                                            FROM a r t i c l e s
         11                                 WHERE c o u l e u r = ’BLEU ’ ) ;


         • Bien qu’équivalentes ces requêtes ne sont pas forcément de
           même efficacité
                                                                                                     57
Langage SQL Création et mise à jour Consultation       Jointures      Regroupement Requêtes imbriquées Vues



                                 Requêtes imbriquées (4)


         • EXISTS permet de tester si une requête retourne une table
           non vide
         • On peut utiliser dans une sous-requêtes des attributs d’une
           table utilisée par la requête appelante
          1 −− L e s c l i e n t s q u i o n t au m o i n s une f a c t u r e
            SELECT ∗ FROM c l i e n t s
          3 WHERE EXISTS (
              SELECT ∗
          5     FROM f a c t u r e s
                WHERE c l i e n t s . n o _ c l i e n t = f a c t u r e s . c l i e n t ) ;




                                                                                                          58
Langage SQL Création et mise à jour Consultation         Jointures       Regroupement Requêtes imbriquées Vues



                                  Requêtes imbriquées (5)



          • On peut utiliser une sous-requête après FROM
     −− p o u r a f f i c h e r t o u t e s l e s i n f o r m a t i o n s c o m p l e m e n t a i r e s
   2 −− e t l ’ a g e d e s 10 c l i e n t s l e s m o i n s a g e s
     SELECT ∗ , FLOOR ( (NOW( ) − b . n a i s s a n c e ) / 3 6 5 . 2 5 ) AS a ge
   4 FROM ( SELECT ∗
               FROM c l i e n t s
   6           ORDER BY n a i s s a n c e DESC
               LIMIT 1 0 ) a , a n n u a i r e _ c l i e n t b
   8 WHERE a . c l i e n t = b . numero ;


      Dans ce cas, il faut nommer la requête imbriquée.




                                                                                                             59
Langage SQL Création et mise à jour Consultation         Jointures       Regroupement Requêtes imbriquées Vues



                          Requêtes imbriquées (6) : WITH

          • On peut utiliser FROM pour isoler une sous-requête et la
            nommer
          • Ceci permet aussi d’utiliser plusieurs fois la sous-requête dans
            la requête principale
     −− p o u r a f f i c h e r t o u t e s l e s i n f o r m a t i o n s c o m p l e m e n t a i r e s
   2 −− e t l ’ a g e d e s 10 c l i e n t s l e s m o i n s a g e s
     WITH t e n _ y o u n g e r AS
   4 ( SELECT ∗
               FROM c l i e n t s
   6           ORDER BY n a i s s a n c e DESC
               LIMIT 10 )
   8 SELECT ∗ , FLOOR ( (NOW( ) − b . n a i s s a n c e ) / 3 6 5 . 2 5 ) AS a ge
     FROM te n _ yo u n g er , a n n u a i r e _ c l i e n t b
  10 WHERE t e n _ y o u n g e r . c l i e n t = b . numero ;




                                                                                                             60
Langage SQL Création et mise à jour Consultation    Jointures   Regroupement Requêtes imbriquées Vues



                                                   Plan

      Le langage SQL

      Création et mise à jour

      Consultation

      Jointures

      Regroupement

      Requêtes imbriquées

      Vues

                                                                                                    61
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                              Vues (1)



         • Les vues sont des images partielles de la base de données
         • Elles proposent une vision logique des données contenues dans
           une ou plusieurs tables
         • Une vue est considérée comme une table virtuelle, sa
           description est stockée sous la forme d’une requête, aucune
           donnée ne lui est associée




                                                                                                   62
Langage SQL Création et mise à jour Consultation   Jointures     Regroupement Requêtes imbriquées Vues



                                              Vues (2)




     CREATE [OR REPLACE ]
   2      VIEW nom_vue [ ( nouveau_nom_col1 ,
                           nouveau_nom_col2 ,                  . . . ) ] AS
   4      ( REQUETE )
     [ WITH LOCAL CHECK OPTION ]




                                                                                                     63
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                              Vues (3)


          • WITH LOCAL CHECK OPTION autorise l’insertion ou la mise
            à jour à travers la vue seulement si celle-ci est compatible avec
            l’affichage dans la vue.
          • Il est conseillé d’éviter l’insertion à travers des vues.
   1 CREATE OR REPLACE VIEW b a b i o l e s AS
     ( SELECT ∗
   3  FROM a r t i c l e s
      WHERE p r i x <= 1 0 )
   5   WITH LOCAL CHECK OPTION ;

   7 −−   requete incorrecte :
       UPDATE b a b i o l e s SET p r i x = p r i x + 2 WHERE p r i x >8;




                                                                                                   64
Langage SQL Création et mise à jour Consultation   Jointures   Regroupement Requêtes imbriquées Vues



                                          Tables/Vues


         • On peut créer une table nommée à partir du résultat d’une
           requête :
              CREATE TABLE nom_table AS
          2      ( Requete ) ;


         • Une nouvelle table est alors créée et peuplée avec le résultat de
           la requête
         • Contrairement à une vue, changer le contenu de la (les)
           table(s) impliquées dans la requête ne modifie pas le contenu
           de la nouvelle table.



                                                                                                   65
