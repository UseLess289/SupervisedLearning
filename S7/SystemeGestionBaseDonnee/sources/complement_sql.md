Compléments sur SQL

   Sylvain Lombardy

   ENSEIRB-MATMECA


      2026-2027
                   Le langage PL/pgSQL



Le langage PL/pgSQL introduit des fonctionnalités de langage
impératif :
  • instructions séquentielles ;
  • variables ;
  • boucles ;
  • structures de contrôles ;
  • gestion des exceptions, etc
                         Script PL/pgSQL


Le script du fichier films.sql peut être exécuté par \i films.sql.
DO
$$
DECLARE
   n b _ f i l m s INTEGER ;
BEGIN
   SELECT COUNT( ∗ ) INTO n b _ f i l m s FROM f i l m ;
   RAISE NOTICE ’ Nombre ␣ de ␣ films ␣:␣% ’ , n b _ f i l m s ;
END;
$$
;
                         Script PL/pgSQL

Le script du fichier films.sql peut être exécuté par \i films.sql.
DO
$$
DECLARE
   n b _ f i l m s INTEGER ;
BEGIN
   SELECT COUNT( ∗ ) INTO n b _ f i l m s FROM f i l m ;
   IF ( nb_films > 0)
  THEN
      RAISE NOTICE ’ Nombre ␣ de ␣ films ␣:␣% ’ , n b _ f i l m s ;
   ELSE
      RAISE NOTICE ’La ␣ table ␣ film ␣ est ␣ vide ’ ;
  END I F ;
END;
$$
;
                Procédure stockée PL/pgSQL
Une procédure stockée est enregistrée et compilée par le SGBD ;
elle peut être exécutée par CALL films_recents(’01/01/2023’);.
CREATE OR REPLACE PROCEDURE f i l m s _ r e c e n t s ( b o r n e DATE)
LANGUAGE p l p g s q l
AS $$
DECLARE
   n b _ f i l m s INTEGER ;
BEGIN
   SELECT COUNT( ∗ ) INTO n b _ f i l m s
  FROM f i l m
  WHERE d a t e _ d e _ s o r t i e >= b o r n e ;
   IF ( nb_films > 0)
  THEN
      RAISE NOTICE ’ Nombre ␣ de ␣ films ␣:␣% ’ , n b _ f i l m s ;
   ELSE
      RAISE NOTICE ’ Aucun ␣ film ␣ recent ’ ;
  END I F ;
END;
$$
;
                 Fonction stockée PL/pgSQL
Une fonction stockée est enregistrée et compilée par le SGBD ;
elle peut être appelée dans une requête à la place d’une valeur.
Exemple : SELECT films_recents(’01/01/2023’);
CREATE OR REPLACE FUNCTION f i l m s _ r e c e n t s ( b o r n e DATE)
RETURNS INTEGER
LANGUAGE p l p g s q l
AS $$
DECLARE
   n b _ f i l m s INTEGER ;
BEGIN
   SELECT COUNT( ∗ ) INTO n b _ f i l m s
  FROM f i l m
  WHERE d a t e _ d e _ s o r t i e >= b o r n e ;
   RETURN n b _ f i l m s ;
END;
$$
;
                   Déclencheur (Trigger)


Un trigger est un code sql dont l’exécution est automatiquement
déclenchée lorsqu’une table est modifiée
(insertion, suppression ou mise à jour)
La création d’un trigger se fait en deux temps :
  • on décrit l’action à effectuer ;
     on a accès à OLD et NEW qui représente la table modifiée
     avant/après.
  • on spécifie sur quelle modification et quand l’action est
     déclenchée.
                    Déclencheur (Trigger)
CREATE OR REPLACE FUNCTION d e u x _ e q u i p e s _ p a s _ p l u s ( )
RETURNS TRIGGER
LANGUAGE p l p g s q l
AS $$
DECLARE
   n b _ e q u i p e s INTEGER ;
BEGIN
   SELECT COUNT( ∗ ) INTO n b _ e q u i p e s
  FROM r e n c o n t r e
  WHERE match = NEW. match ;
   I F ( n b _ e q u i p e s >= 2 )
  THEN
       RAISE EXCEPTION ’Il ␣y␣a␣ deja ␣2␣ equipes ␣ pour ␣ ce ␣ match ’ ;
  END I F ;
   RETURN NEW;
END;
$$
;
                         Déclencheur (Trigger)




CREATE OR REPLACE TRIGGER d e u x _ e q u i p e s
BEFORE INSERT ON r e n c o n t r e
FOR EACH ROW
EXECUTE PROCEDURE d e u x _ e q u i p e s _ p a s _ p l u s ( ) ;
