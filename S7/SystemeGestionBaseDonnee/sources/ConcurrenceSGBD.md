Concurrence dans un SGBD

     Sylvain Lombardy

      ENSEIRB-MATMECA


         2026-2027
                  Le concept de transaction



Une transaction est une unité de programme qui accède aux
données de la base en lecture et/ou en écriture.
  • elle commence sur un état cohérent de la base
    (respect des contraintes)
  • elle se termine par une validation (commit) qui doit laisser la
    base dans un état cohérent
  •        durant l’exécution de la transaction,
      l’état de la base peut ne pas être cohérent
                  Le concept de transaction



Une transaction est une unité de programme qui accède aux
données de la base en lecture et/ou en écriture.
  • elle commence sur un état cohérent de la base
    (respect des contraintes)
  • elle se termine par une validation (commit) qui doit laisser la
    base dans un état cohérent
  •        durant l’exécution de la transaction,
      l’état de la base peut ne pas être cohérent
                 Le concept de transaction




Deux types de problèmes :
  • Problèmes systèmes
    −→ récupérabilité
  • Exécutions concurrentes de plusieurs transactions
    −→ sérialisabilité
                       Propriétés ACID



Pour préserver l’intégrité des données,
le SGBD doit garantir certaines propriétés :
   • Atomicité Soit toutes les opérations de la transaction sont
     validées,
     ou aucune ne l’est
   • Cohérence L’éxécution d’une transation préserve la cohérence
     de la base
                        Propriétés ACID



Pour préserver l’intégrité des données,
le SGBD doit garantir certaines propriétés :
   • Isolation Quelle que soit la manière dont les transactions
     concurrentes sont exécutées, on doit pouvoir les ordonner de
     sorte à ce que l’état ﬁnal de la base soit le même qu’après une
     exécution séquentielle des diﬀérentes transactions.
   • Durabilité Si une transaction est validée, tous les changements
     qu’elle a eﬀectués sur la base sont persistants (crash, collision)
                            Exemple

Transaction qui transfert un montant du compte A au compte B


1. READ(A)
2. A:=A-1000
3. WRITE(A)
4. READ(B)
5. B:=B+1000
6. WRITE(B)

  • Atomicité Si la transaction échoue à l’étape 6, alors, les
    modiﬁcations sur A doivent être annulées
                          Exemple

Transaction qui transfert un montant du compte A au compte B


1. READ(A)
2. A:=A-1000
3. WRITE(A)
4. READ(B)
5. B:=B+1000
6. WRITE(B)

  • Cohérence La somme des montants des deux comptes n’est
    pas modiﬁé par la transaction
                             Exemple

Transaction qui transfert un montant du compte A au compte B


1. READ(A)
2. A:=A-1000
3. WRITE(A)
4. READ(B)
5. B:=B+1000
6. WRITE(B)

  • Durabilité Une fois le tranfert validé, l’argent est
    déﬁnitivement sur le compte B
                            Exemple

Transaction qui transfert un montant du compte A au compte B


1. READ(A)
2. A:=A-1000
3. WRITE(A)
4. READ(B)
5. B:=B+1000
6. WRITE(B)

  • Isolation Si une autre transaction accède en lecture à A et B
    entre les étapes 3 et 6, elle verra la base dans un état
    incohérent
                États d’une transaction



                        Partnt validée          Validée


       Active


                            Échec               Avortée


• Active La transaction reste dans cet état durant son exécution
                États d’une transaction



                         Partnt validée         Validée


       Active


                            Échec               Avortée


• Partiellement validée La transaction passe dans cet état après
  sa dernière opération
                États d’une transaction



                        Partnt validée         Validée


       Active


                           Échec               Avortée


• Echec La transaction passe dans cet état si on découvre
  qu’une exécution normale(ACID) ne peut avoir lieu
                États d’une transaction


                        Partnt validée         Validée


       Active


                            Échec              Avortée


• Avortée La transaction passe dans cet état après annulation de
  toutes les modiﬁcations faites par la transaction (Roll back)
  Deux options
  −→ réexécuter la transaction
  −→ tuer la transaction
                États d’une transaction



                         Partnt validée         Validée


       Active


                            Échec               Avortée


• Validée La transaction passe dans cet état lorsque les
  propriétés ACID sont garanties
                  Exécutions concurrentes



Pour être eﬃcace, on souhaite exécuter plusieurs transactions en
concurrence
  • meilleure utilisation du processeur :
    une transaction peut utiliser le processeur pendant qu’une
    autre accède aux données
  • réduction du temps de réponse :
    une transaction courte n’a pas à attendre qu’une transaction
    longue termine
   Ordonnancement (Scheduling)



                   READ(A)
READ(A)
                   TMP:=A*0,1
A:=A-100
                   A:=A-TMP
WRITE(A)
                   WRITE(A)
READ(B)
                   READ(B)
B:=B+100
                   B:=B+TMP
WRITE(B)
                   WRITE(B)
            Ordonnancement (Scheduling)


                                 READ(A)
         READ(A)
                                 TMP:=A*0,1
         A:=A-100
                                 A:=A-TMP
         WRITE(A)
                                 WRITE(A)
         READ(B)
                                 READ(B)
         B:=B+100
                                 B:=B+TMP
         WRITE(B)
                                 WRITE(B)
Ordonnancemenent O1 en série T1 → T2

             A : 1000 7−→ 900 7−→ 810
             B : 1000 7−→ 1100 7−→ 1190
            Ordonnancement (Scheduling)


                                 READ(A)
         READ(A)
                                 TMP:=A*0,1
         A:=A-100
                                 A:=A-TMP
         WRITE(A)
                                 WRITE(A)
         READ(B)
                                 READ(B)
         B:=B+100
                                 B:=B+TMP
         WRITE(B)
                                 WRITE(B)
Ordonnancemenent O2 en série T2 → T1

             A : 1000 7−→ 900 7−→ 800
             B : 1000 7−→ 1100 7−→ 1200
             Ordonnancement (Scheduling)


                                  READ(A)
         READ(A)
                                  TMP:=A*0,1
         A:=A-100
                                  A:=A-TMP
         WRITE(A)
                                  WRITE(A)
         READ(B)
                                  READ(B)
         B:=B+100
                                  B:=B+TMP
         WRITE(B)
                                  WRITE(B)
Ordonnancemenent O3 entrelacé équivalent à T1 → T2

                    A : 1000 7−→ 810
                    B : 1000 7−→ 1190
              Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

              T1          Base              T2
       A1 =           A = 1000       A2 =
       B1 =           B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base              T2
       A1 = 1000      A = 1000       A2 =
       B1 =           B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base              T2
       A1 = 900       A = 1000       A2 =
       B1 =           B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base            T2
       A1 = 900       A = 1000       A2 = 1000
       B1 =           B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base            T2
       A1 = 900       A = 1000       A2 = 900
       B1 =           B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base            T2
       A1 = 900       A = 900        A2 = 900
       B1 =           B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base            T2
       A1 = 900       A = 900        A2 = 900
       B1 = 1000      B = 1000       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base            T2
       A1 = 900       A = 900        A2 = 900
       B1 = 1100      B = 1100       B2 =
            Ordonnancement (Scheduling)

                                 READ(A)
        READ(A)
                                 TMP:=A*0,1
        A:=A-100
                                 A:=A-TMP
        WRITE(A)
                                 WRITE(A)
        READ(B)
                                 READ(B)
        B:=B+100
                                 B:=B+TMP
        WRITE(B)
                                 WRITE(B)
Ordonnancemenent O4 non acceptable

            T1            Base            T2
       A1 = 900       A = 900        A2 = 900
       B1 = 1100      B = 1100       B2 = 1100
           Ordonnancement (Scheduling)

                                READ(A)
       READ(A)
                                TMP:=A*0,1
       A:=A-100
                                A:=A-TMP
       WRITE(A)
                                WRITE(A)
       READ(B)
                                READ(B)
       B:=B+100
                                B:=B+TMP
       WRITE(B)
                                WRITE(B)
Ordonnancemenent O4 non acceptable

           T1            Base             T2
      A1 = 900       A = 900         A2 = 900
      B1 = 1100      B = 1200        B2 = 1200
                          Sérialisabilité




Un ordonnancement entrelacé est sérialisable s’il est équivalent à un
ordonnancement en série.
Si chaque transaction préserve la cohérence de la base,
   • un ordonnancement en série préserve la cohérence,
  • un ordonnancement sérialisable préserve la cohérence.
                         Sérialisabilité




Problème : Soit O un ordonnancement de n transactions T1 ,
T2 ,. . .,Tn
             O est-il sérialisable ?

  Tester tous les ordonnancements en série coute n!.
−→ on cherche des conditions suﬃsantes de sérialisabilité.
                      c-sérialisabilité



• Deux instructions ti et tj de deux transactions sont en conﬂit
  si l’une d’elle accède en écriture sur un objet
  et l’autre accède au même objet en lecture ou en écriture.
• Un swap d’instructions dans un ordonnancement consiste à
  échanger
  deux instructions consécutives non conﬂictuelles.
• Un ordonnancement est c-sérialisable si on peut obtenir un
  ordonnancement en série par une suite de swaps.
                         c-sérialisabilité

Pour décider si un ordonnancement est c-sérialisable, on a besoin
de considérer uniquement les instruction de lecture et d’écriture.
                      T1           T2
                      READ(A)
                      WRITE(A)
                                   READ(A)
                                   WRITE(A)
                      READ(B)
                      WRITE(B)
                                   READ(B)
                                   WRITE(B)
                         c-sérialisabilité

Pour décider si un ordonnancement est c-sérialisable, on a besoin
de considérer uniquement les instruction de lecture et d’écriture.
                      T1           T2
                      READ(A)
                      WRITE(A)
                                   READ(A)
                      READ(B)
                                   WRITE(A)
                      WRITE(B)
                                   READ(B)
                                   WRITE(B)
                         c-sérialisabilité

Pour décider si un ordonnancement est c-sérialisable, on a besoin
de considérer uniquement les instruction de lecture et d’écriture.
                      T1           T2
                      READ(A)
                      WRITE(A)
                      READ(B)
                                   READ(A)
                                   WRITE(A)
                      WRITE(B)
                                   READ(B)
                                   WRITE(B)
                         c-sérialisabilité

Pour décider si un ordonnancement est c-sérialisable, on a besoin
de considérer uniquement les instruction de lecture et d’écriture.
                      T1           T2
                      READ(A)
                      WRITE(A)
                      READ(B)
                                   READ(A)
                      WRITE(B)
                                   WRITE(A)
                                   READ(B)
                                   WRITE(B)
                         c-sérialisabilité

Pour décider si un ordonnancement est c-sérialisable, on a besoin
de considérer uniquement les instruction de lecture et d’écriture.
                      T1           T2
                      READ(A)
                      WRITE(A)
                      READ(B)
                      WRITE(B)
                                   READ(A)
                                   WRITE(A)
                                   READ(B)
                                   WRITE(B)
                         c-sérialisabilité

Cet ordonnancement est sérialisable, mais pas c-sérialisable.
                       T1          T2
                       READ(A)
                       A:=A+10
                       WRITE(A)
                                   READ(B)
                                   B:=B-10
                                   WRITE(B)
                       READ(B)
                       B:=B+5
                       WRITE(B)
                                   READ(A)
                                   A:=A+20
                                   WRITE(A)
                   Tester la c-sérialisabilité



Soit O un ordonnancement de n transactions T1 , . . . , Tn .
On construit le graphe de précédence avec n sommets.
Il y a un arc i −→ j s’il existe une instruction ti de Ti et une
instruction tj de Tj telles que
   • ti et tj sont en conﬂit
  • ti est ordonnancée avant tj
O est c-sérialisable si son graphe de précédence est acyclique.
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
           Tester la c-sérialisabilité
T1         T2         T3         T4             T5
           READ(X)
READ(Y)
READ(Z)
                                                READ(V)
                                                READ(W)
                                                WRITE(W)
           READ(Y)
           WRITE(Y)
                      WRITE(Z)
READ(U)
                                 READ(Y)
                                 WRITE(Y)
                                 READ(Z)
                                 WRITE(Z)
READ(U)
WRITE(U)                         1          2

                                                     5

                                 3          4
                  Tester la c-sérialisabilité
     T1          T2          T3         T4            T5
                 READ(X)
     READ(Y)
     READ(Z)
                                                      READ(V)
                                                      READ(W)
                                                      WRITE(W)
                 READ(Y)
                 WRITE(Y)
                             WRITE(Z)
     READ(U)
                                         READ(Y)
                                         WRITE(Y)
                                         READ(Z)
                                         WRITE(Z)
     READ(U)                            1         2
     WRITE(U)
                                                           5

L’ordonnancement est c-sérialisable     3        4
         Reprise sur panne. Récupérabilité


                       t
Ti
                      COMMIT
     WRITE
             A


             READ   COMMIT
Tj
            Reprise sur panne. Récupérabilité

                             t
  Ti
                          COMMIT
       WRITE
               A


               READ    COMMIT
  Tj

Cet ordonnancement n’est pas récupérable.
Si Ti est invalidé au moment de son commit,
Tj aura lu une valeur incohérente.
            Reprise sur panne. Récupérabilité

                             t
  Ti
                       COMMIT
       WRITE
               A


               READ       COMMIT
  Tj

Cet ordonnancement est récupérable.
Si Ti est invalidé au moment de son commit,
il est encore temps d’invalider Tj .
             Reprise sur panne. Récupérabilité

                                t
  Ti
                         COMMIT
       WRITE
                 A


                READ         COMMIT
  Tj

Un ordonnancement est récupérable si lorsqu’une transaction Ti
écrit sur un objet et qu’une transaction Tj lit ensuite cette objet,
alors Ti est validée avant Tj .
            Reprise sur panne. Récupérabilité


                              t
  Ti
                        COMMIT
       WRITE
                A


               READ        COMMIT
  Tj

Pour garantir les propriétés ACID, un SGBD doit s’assurer que les
ordonnancements sont récupérables.
                   Avortement en cascade

               T1           T2            T3
               READ(B)
               WRITE(A)
                            READ(A)
                            WRITE(A)
                                          READ(A)
               COMMIT
                            COMMIT
                                          COMMIT




Si T1 échoue, alors T2 et donc T3 doivent être avortées.
               Ordonnancement sans cascade

                             t
  Ti
                        COMMIT
       WRITE
                A       Cascade : Ti avorte ⇒ Tj avorte


               READ        COMMIT
  Tj

Un ordonnancement est sans cascade si l’accès en lecture par une
transaction Tj à une donnée modiﬁée précédemment par une
transaction Ti se fait toujours après le commit de Ti .
Un ordonnancement sans cascade est bien sûr récupérable.
               Ordonnancement sans cascade

                             t
  Ti
          COMMIT
       WRITE
                A     Sans cascade : Ti avorte 6⇒ Tj avorte


               READ        COMMIT
  Tj

Un ordonnancement est sans cascade si l’accès en lecture par une
transaction Tj à une donnée modiﬁée précédemment par une
transaction Ti se fait toujours après le commit de Ti .
Un ordonnancement sans cascade est bien sûr récupérable.
            Objectifs de l’ordonnancement



• On veut mettre en place des mécanismes qui assurent a priori
  un ordonnancement sérialisable et récupérable.
• En pratique, il est plus eﬃcace de garantir des conditions plus
  strictes : ordonnancement c-sérialisable et sans cascade.
• Bien sûr, un ordonnancement en série est sérialisable et
  récupérable.
• Il faut trouver le meilleur ordonnancement possible avec des
  mécanismes eﬃcaces.
                Contrôle de la concurrence




• Verrous
• Estampilles
                            Verrous




• Un verrou est une autorisation d’accès à une donnée.
• Lorsqu’une transaction veut accéder à une donnée,
  elle demande un verrou correspondant au gestionnaire.
• Si le verrou est disponible, elle l’obtient, sinon elle est bloquée
  (mise en attente) jusqu’à ce que le verrou se libère.
                             Verrous


Il existe deux types de verrous :
   • Verrou exclusif. Si une transaction prend un verrou exclusif sur
      une donnée aucune autre transaction ne peut prendre de
      verrou sur la même donnée jusqu’à ce qu’il soit relaché.
   • Verrou partagé. Plusieurs transactions peuvent prendre en
      même temps un verrou partagé sur une même donnée.
      – on ne peut pas prendre un verrou partagé sur une donnée si
      le verrou exclusif est pris (par une autre transaction) ;
      – on ne peut pas prendre le verrou exclusif tant qu’un verrou
      partagé est pris.
                            Verrous


Il existe deux types de verrous :
   • Verrou exclusif.
      Verrou en écriture
      LOCKX (A)
   • Verrou partagé.
      Verrou en lecture
      LOCKS (A)
   • Une transaction peut relacher un verrou
      UNLOCK(A)
                             Exemple

Un protocole de verrouillage force les transactions à prendre et à
libérer les verrous.


LOCK_S(A)
READ(A)
UNLOCK(A)
LOCK_S(B)
READ(B)
UNLOCK(B)
PRINT(A+B)

En général les prises de verrous sont insérées par le SGBD.
                           Deadlock

                     T1             T2
                BX
                     LOCKX (B)
                     READ(B)
                     B := B − 100
                     WRITE(B)
                                                AS
                                    LOCKS (A)
                                    READ(A)
                                    LOCKS (B)   WAIT
              WAIT   LOCKX (A)
                     WRITE(A)
                                    READ(B)



Cet ordonnancement conduit a un deadlock ;
une des deux transactions doit être avortée.
                  Verrouillage à deux phases



Le verrouillage à 2 phases est une stratégie qui consiste
  • à prendre un verrou partagé pour chaque lecture ;
  • à prendre un verrou exclusif pour chaque écriture ;
  • à relâcher les verrous uniquement lors du commit.
Cette stratégie permet de garantir la c-sérialisabilité
et la récupérabilité de l’ordonnancement.
                          Estampilles



Les estampilles sont une alternative aux verrous.
  • Chaque transaction Ti reçoit une estampille ST (Ti ) :
     numéro d’ordre selon la date de début.
  • Chaque objet D de la base a deux estampilles :

       STW (D) := max{ST (Ti ) | Ti a écrit avec succès sur D};
        STR (D) := max{ST (Ti ) | Ti a lu avec succès D}.
                           Estampilles



Si Ti veut lire D,
   • si ST (Ti ) ⩾ STW (D), alors la lecture est autorisée et

                   STR (D) := max(STR (D), ST (Ti ));

  • si ST (Ti ) < STW (D), alors Ti est annulée et relancée avec
    une nouvelle estampille.
                           Estampilles




Si Ti veut écrire sur D,
   • si ST (Ti ) ⩾ max(STR (D), STW (D)), alors l’écriture est
     autorisée et
                         STW (D) := ST (Ti );
  • sinon Ti est annulée et relancée avec une nouvelle estampille.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y
READ(Y)                                                         Z
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   2
READ(Y)                                                         Z
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   2
READ(Y)                                                         Z
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3
READ(Y)                                                         Z
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   3
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   3     3
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5     3
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5     3!
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5     3
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5     3
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5!    3
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5     5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                                Estampilles
T1           T2         T3           T4          T5                 STR   STW
                                                 READ(X)        X   5     5
             READ(Y)                                            Y   3     3
READ(Y)                                                         Z   5     5
                        READ(Y)
                        WRITE(Y)
                        READ(Z)
                        WRITE(Z)
                                                 READ(Z)
             READ(Z)
             ABORT
READ(X)
                                     WRITE(Z)
                                     ABORT
                                                 WRITE(X)
                                                 WRITE(Z)


     Si Ti a l’estampille i, T2 et T4 doivent être relancées.
                         Estampilles




• L’estampillage évite les blocages.
• Il ne règle pas les problèmes de récupérabilité.
                  Transactions en SQL




• Une transaction débute dès l’exécution d’une commande SQL ;
• elle continue avec toutes les commandes suivantes ;
• elle se termine soit par un COMMIT soit par un ROLLBACK ;
• le SGBD peut détecter les deadlocks et annuler une
  transaction.
