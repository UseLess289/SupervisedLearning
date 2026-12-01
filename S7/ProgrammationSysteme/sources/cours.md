EIN7-PROG2 - Programmation système
2e année Informatique



M. Faverge
mfaverge@enseirb-matmeca.fr

ENSEIRB-MATMECA
2026–2027

https://cours-mf.gitlabpages.inria.fr/pg204/
Objectifs du cours

   Qu’est-ce qu’un système d’exploitation ?

     • Principes généraux
     • Abstractions fournies aux programmes : fichiers, processus,
       mémoire, communications
     • Exemples pratiques de programmation système en C/POSIX
     • Comprendre les couches basses d’un logiciel sur un système
       informatique




                                                                     2/206
Objectifs du cours

   Qu’est-ce qu’un système d’exploitation ?

     • Principes généraux
     • Abstractions fournies aux programmes : fichiers, processus,
       mémoire, communications
     • Exemples pratiques de programmation système en C/POSIX
     • Comprendre les couches basses d’un logiciel sur un système
       informatique

   Ce que le cours n’est pas :

     • un cours de programmation C
     • apprenez le C ! Lisez Le langage C, de B. Kernighan et D. Ritchie
     • un cours de shell
     • apprenez votre shell ! Utilisez man

                                                                           2/206
Plan

  Introduction


  Appels système


  Fichiers


  Processus et gestion mémoire


  Signaux


  Mémoire partagée et synchronisation


  Threads


  Concurrence


  Réseau - sockets



                                        3/206
Introduction
Qu’est-ce qu’un système d’exploitation ?


   Un système d’exploitation :

     • gère et cache la complexité du matériel au programmeur
     • fournit une machine abstraite aux programmes
     • fournit une protection entre les utilisateurs (souvent)


                                 Applications
                            interface de machine virtuelle

                         Système d’exploitation
                           interface de machine physique

                                    Matériel



                                                                 4/206
Qu’est-ce qu’un système d’exploitation ?



   Services proposés par l’OS

     • Gestionnaire de ressources matérielles
          • cache la complexité du matériel
          • arbitre les requêtes d’accès aux ressources et permet un usage
            équitable
          • gère les erreurs
          • empêche les usages impropres de la machine
     • Facilite l’utilisation de la machine
          • ensemble de bibliothèques standard
            (fenêtrage par ex.)
          • rend la programmation plus facile, plus simple




                                                                             5/206
Qu’est-ce qu’un système d’exploitation ?



   Quelles ressources, quels services ?

     • Temps processeur :
          • Ordonnancement des tâches sur le processeur (scheduling)
     • Mémoire :
          • Allocation
          • Protection mémoire
     • Entrées/sorties :
          • Système de fichiers et droits
          • Gestion des diverses cartes et protocoles réseau,
          • Fenêtrage
     • Consommation d’énergie : réglage de fréquence, . . .



                                                                       6/206
Qu’est-ce qu’un système d’exploitation ?



   Structurer les données

     • Multiplexer le réseau
         • Un seul flux de bits qui contient des informations de différents
           programmes vers différents serveurs
         • Comme un tuyau qui contiendrait plusieurs produits qu’on peut
           séparer à la sortie
     • Organiser le disque dur
         • Un immense tableau de blocs où on veut stocker une arborescence
           de dossiers et fichiers
         • Comme une grande feuille de papier sur laquelle on écrirait à
           plusieurs en même temps




                                                                              7/206
Où sont les systèmes d’exploitation ?

   Dans les supercalculateurs :
   En juin 2026, LineShine devient n°1 du TOP500 avec 2, 198 Eflops
   mesurés sur le benchmark HPL.
   https://www.top500.org (mise à jour deux fois par an)




                                                                      8/206
Où sont les systèmes d’exploitation ?




   Dans les centres de données (datacenter) : banques, assurances, . . .




                                                                           9/206
Où sont les systèmes d’exploitation ?

   Dans les systèmes embarqués : box Internet, équipements
   multimédia




           Box                 Smartphone             Objet connecté




        Automobile               Capteur               Multimédia



   Dans les équipements mobiles : téléphones Android, objets
   connectés, dans les kits mains libres, . . .

                                                                       10/206
Où sont les systèmes d’exploitation ?



   Cloud computing
   Le service peut être réparti entre plusieurs machines.

   • Le programme Google : navigateur                         Client
     (Chrome OS)                                                 requêtes

   • L’ordinateur Google : des milliers                       Service
     d’ordinateurs dans des centres de
     données et de calcul répartis dans le
     monde                                        Calcul    Stockage        Réseau



   • Services : système de fichiers (web),
     mail/chat (communication réseau),
     ...


                                                                                     11/206
Où sont les systèmes d’exploitation ?

   Des systèmes spécialisés
   Tous les systèmes n’utilisent pas un OS généraliste.


     • Systèmes qui n’exécutent qu’un seul programme
          • et ce programme n’a pas besoin de s’exécuter ailleurs
     • Systèmes temps réel ou critiques :
          • OS spécialisé ou exécutif adapté aux contraintes
            (avionique, spatial, automobile)
          • Exemples de familles ou standards : VxWorks, QNX, FreeRTOS,
            AUTOSAR, ARINC 653
     • Langages et outils de génération de code pour systèmes critiques
          • restreindre le modèle de programmation pour faciliter l’analyse
          • temps de réaction et comportement mieux maîtrisés
          • Lustre, Esterel, Signal, SCADE

                                                                              12/206
Cacher la complexité du matériel

   Les machines sont très différentes

     • Type et nombre de processeurs/cœurs
     • Quantité de mémoire
     • Type de disque dur ou carte réseau

   On veut qu’un même programme fonctionne partout sans devoir être
   modifié

     • Peu importe la quantité de mémoire disponible, je peux lancer
       mon programme
     • J’ai une carte réseau : peu importe ce qu’elle sait faire, je l’utilise
       de la même façon
     • Peu importe si mon disque dur est un SSD ou un NAS connecté
       par le réseau, j’utilise mes fichiers de la même façon

                                                                             13/206
Un peu d’histoire

   Années 50-60

     • Un seul programme à la fois, sur un seul processeur

   Années 70

     • Un autre programme peut s’exécuter quand le premier est bloqué
          • attente de la fin d’une lecture sur le disque dur

   Années 80

     • Interactivité
          • Les programmes réagissent aux actions de l’utilisateur
          • L’utilisateur peut alterner entre plusieurs programmes

   Années 90

     • Plusieurs processeurs puis plusieurs cœurs par processeur
          • Plusieurs programmes s’exécutent en même temps

                                                                        14/206
Un peu d’histoire




                    Complexité → besoin d’OS



                                               15/206
Un peu d’histoire




   Au début, un OS = quelques
   bibliothèques
   Hypothèses simplificatrices :
     • pas de mauvais
       programmeurs/utilisateurs
     • un programme à la fois
   ⇒ Mauvaise utilisation :
     • du temps machine
     • du temps de l’utilisateur




                                   16/206
Structure d’un OS moderne



 Une structure en oignon
                Ring 3

                Ring 2                  Least privileged     Structure d’un OS moderne
                Ring 1

                Ring 0

                Kernel



                                         Most privileged
             Device drivers

             Device drivers

              Applications




   https://blog.xmco.fr/info- minix- un- systeme- dexploitation- cache- dans- vos- processeurs- intel/




                                                                                                         17/206
Structure d’un OS moderne



  Différents composants logiciels

    • Un noyau qui s’exécute en mode privilégié et peut tout faire
         • Modifier la mémoire, parler aux périphériques, etc.
         • Ce n’est pas le super-utilisateur/administrateur/root
              • Il a juste un peu plus de droits que les autres
    • Des programmes qui s’exécutent en mode non privilégié
         • Ils peuvent uniquement utiliser/modifier leur mémoire
              • Sauf s’ils font un appel système (voir plus loin)
         • Par exemple, des outils en ligne de commande (cp, mv, . . . )
         • Plein d’autres programmes !
              • Par exemple un compilateur est juste un programme qui lit un fichier
                source et écrit un fichier binaire




                                                                                       18/206
Un logiciel très complexe




     • supporter de nombreuses plates-formes différentes ;
     • efficacement, pour satisfaire les utilisateurs ;
     • Linux : plusieurs dizaines de millions de lignes de code et des
       milliers de contributeurs.
                                                                         19/206
Exemples

    • Linux, sur de nombreuses architectures
    • De nombreux autres Unix (Solaris, BSD, etc.)
    • MacOS X qui dérive de BSD
    • Android qui dérive de Linux
    • Windows
    • GNU/Hurd, basé sur un micro-noyau, avec une organisation
      assez différente
    • De nombreux autres OS spécifiques (Plan 9, VxWorks, RTOS
      embarqués, etc.)




                                                                 20/206
Généalogie




             21/206
Références



    • Livre
        • Operating System Concepts, Silbershatz, Galvin, Gagne
          (10e édition)
    • Cours en ligne
        • J. Kubiatowicz, CS 162, Berkeley University
        • D. Maziere, CS 140, Stanford University
        • A. Cohen, INF570, école Polytechnique
    • Autres ressources en ligne
        • https://www.top500.org
        • https://www.wikipedia.org
        • https://man7.org/linux/man-pages/
        • https://pubs.opengroup.org/onlinepubs/9799919799/



                                                                  22/206
Appels système
Principes des systèmes d’exploitation




   Abstraction :

     • Simplifier et standardiser
     • Portabilité du noyau
     • Interface POSIX
     • Faciliter le développement de pilotes
     • Stabiliser l’environnement d’exécution
   Abstractions étudiées dans le cours :
   Fichiers, processus, mémoire virtuelle, threads, communication




                                                                    23/206
Principes des systèmes d’exploitation




   Protection

     • Identification, droits d’utilisation/d’accès
     • Isolation entre processus, entre utilisateurs
     • Chiffrement des données
     • Définition de politiques de sécurité (réseau, fichiers, ...)




                                                                      24/206
Principes des systèmes d’exploitation


   Virtualisation

     • Favorise la portabilité et la programmation
          • Système de fichiers VFS sur Linux
          • Pilotes SCSI pour tout un ensemble de périphériques, même s’ils
            ne sont pas SCSI
          • Vue homogène des caractéristiques du matériel
     • Favorise la stabilité et l’évolution :
          • Pas de crash de machine
          • Isolation des processus
          • Simulation d’une machine/OS sur une autre (qemu)
          • IPv4 sur IPv6
     • POSIX : normalise les fonctions système


                                                                              25/206
Notion de processus




    • Un processus est associé à un contexte qui lui est propre
        • Il a une vision de la mémoire qui lui est propre
        • Il ne peut pas voir la mémoire des autres processus
    • Il est isolé sur la machine et a l’impression d’être seul
        • Les autres processus sont cachés, de même que le système




                                                                     26/206
Modes d’exécution (processus/processeur)

   Un processus peut s’exécuter selon deux modes d’exécution du
   processeur.
   Mode utilisateur (non privilégié)
     • Par défaut le processeur exécute le code en mode non privilégié
     • Les programmes peuvent juste faire des additions, lectures,
       écritures, . . . dans leur mémoire
     • Quand ils exécutent ces instructions de base, le processeur ne
       touche que les données privées du processus (cf. mémoire
       virtuelle plus loin)




                                                                         27/206
Modes d’exécution (processus/processeur)

   Un processus peut s’exécuter selon deux modes d’exécution du
   processeur.
   Mode noyau (privilégié)
     • Si un processus veut faire autre chose que les opérations
       précédentes, il doit demander l’autorisation au noyau par une
       instruction spéciale : un appel système (syscall)
     • Le matériel passe en mode privilégié et s’assure via l’OS que
       l’opération demandée par le processus est possible :
         • ouvrir un fichier, le modifier, le renommer, allouer de la mémoire,
           créer une tâche, terminer une tâche, . . .
         • tout ce qui est potentiellement sensible et qui pourrait nuire aux
           autres tâches et utilisateurs




                                                                                 28/206
Appels système


  Mode noyau

    • Certaines instructions machines autorisées (gestion de la
      mémoire et interruptions) sont interdites en mode utilisateur

  Noyau :

    • Le noyau est un gestionnaire de processus, mais n’est pas un
      processus.
    • Gère les ressources et les accès au matériel.
    • Il est conçu pour rester en mémoire
    • Chargé au démarrage de la machine
    • Un processus utilisateur passe en mode noyau pour utiliser un
      service proposé par le noyau

                                                                      29/206
Appels système

   Appels système :
     • À l’interface entre mode
       utilisateur et mode noyau
     • Changement de mode :
       instruction machine dédiée
       (syscall, sysenter, int, . . . )
     • Le noyau a un gestionnaire
       d’interruption
     • Une fonction noyau permet de
       faire des choses qu’un
       programme utilisateur ne peut
       pas faire directement
     • Les appels système sont coûteux
       !!!
       Plusieurs centaines de cycles




                                          30/206
Appels système


  Appel système :

    • Une fonction de la bibliothèque C encapsule souvent l’appel
      système réel
    • En cas d’erreur, beaucoup d’interfaces POSIX retournent -1 et
      renseignent errno
    • Certaines interfaces ont un contrat différent : toujours lire la page
      de manuel
    • affichage du texte d’erreur avec :
      void perror(const char *s);
      ou %m dans fprintf()
    • trace des appels système d’un programme avec :
      strace executable

                                                                          31/206
Appel strace

   Exemple
   > strace echo Hello World!
   execve("/bin/echo", ["echo", "Hello", "World!"],
                       [/* 30 vars */]) = 0
   uname({sys="Linux", node="debian", ...}) = 0
   brk(0)                                  = 0x804d000
   access("/etc/ld.so.nohwcap", F_OK)      = -1 ENOENT
                           (No such file or directory)
   mmap2(NULL, 8192, PROT_READ|PROT_WRITE,
                     MAP_PRIVATE|MAP_ANONYMOUS, -1, 0)
        = 0xb7f35000 access("/etc/ld.so.preload", R_OK)
        = -1 ENOENT (No such file or directory)
   open("/etc/ld.so.cache", O_RDONLY)      = 3
   ...
   write(1,"Hello World!\n",13) = 13
   ...




                                                          32/206
Fichiers
Comment accéder aux fichiers ?




   Il existe plusieurs niveaux de gestion des fichiers.

     • Organisation persistante sur le support
          • structure du système de fichiers
          • structure des fichiers, inodes
     • Structures maintenues par le noyau
          • table des descripteurs de fichiers (par processus)
          • table des fichiers ouverts
          • table des inodes




                                                                 33/206
Stockage : structure du système de fichiers

     • Bloc de démarrage :                            Bloc de démarrage

          • code de démarrage
                                                           Superbloc
            éventuel

     • Superbloc :                          Table des inodes
                                             métadonnées
          • paramètres du système de         droits, tailles
            fichiers                         pointeurs vers blocs
                                                                       nombre fixé
                                                                       à la création
          • nombre de nœuds
            alloués/libres
          • liste des nœuds                 Blocs de données
            alloués/libres                   contenu des fichiers
                                             entrées de répertoires
     • Table des inodes
                                                                           zone de
     • Blocs de données                                                   stockage

          • contient les données des
            fichiers
          • pour un répertoire, liste des
            noms des fichiers

                                                                                       34/206
Fichiers / inodes




     • 2 structures en Unix :
         • le contenu du fichier ;
         • les informations sur le fichier (métadonnées) : inode
     • Informations d’un inode :
         • Type de fichier
         • Nombre de liens durs partageant l’inode
         • Longueur du fichier en octets
         • Identifiant de périphérique
         • Identifiant de l’utilisateur (UID) propriétaire, de son groupe (GID)
         • Dates d’accès, de modification et de changement d’état
         • Droits d’accès




                                                                                  35/206
Structure des inodes

   inode : regroupe les informations d’un fichier
   et la table des blocs de données, avec accès directs ou indirects
                  Inode          Blocs de
                              données directs


               Informations                     Blocs de données
                                                    indirects

                    1
                                                                   Blocs de     Blocs de données
                    2
                                                                   pointeurs   doublement indirects
                    3
                   ...                                                1

                   13            Blocs de                             2
                                 pointeurs                            ...
                   14

                   15               1                                128

                                    2
                                    ...
                                                                      1
                                   128                                2
                                                                      ...

                                    1                                128

                                    2
                                    ...

                                   128




                                                                                                      36/206
Gestion des fichiers : tables du noyau

                               Table des fichiers ouverts   Table des inodes
               Processus
                    fd 0                                          inode A

                    fd 1
                                                                  inode B
                    fd 2
                                                                  inode C
                    fd 3

                    fd 4                                          inode D
                                            ...                      ...


                 une table             une entrée par          inodes actifs
               par processus          appel à open()            en mémoire




     • Une table des descripteurs de fichiers ouverts/accédés par
       processus




                                                                               37/206
Gestion des fichiers : tables du noyau

                                Table des fichiers ouverts   Table des inodes
                Processus
                     fd 0                                          inode A

                     fd 1
                                                                   inode B
                     fd 2
                                                                   inode C
                     fd 3

                     fd 4                                          inode D
                                             ...                      ...


                  une table             une entrée par          inodes actifs
                par processus          appel à open()            en mémoire




     • Une table des descripteurs de fichiers ouverts/accédés par
       processus
     • Une table des fichiers ouverts pour chaque open appelé. Il peut
       y avoir le même fichier plusieurs fois dans cette table. Il en existe
       une seule pour le système.




                                                                                37/206
Gestion des fichiers : tables du noyau

                                Table des fichiers ouverts   Table des inodes
                Processus
                     fd 0                                          inode A

                     fd 1
                                                                   inode B
                     fd 2
                                                                   inode C
                     fd 3

                     fd 4                                          inode D
                                             ...                      ...


                  une table             une entrée par          inodes actifs
                par processus          appel à open()            en mémoire




     • Une table des descripteurs de fichiers ouverts/accédés par
       processus
     • Une table des fichiers ouverts pour chaque open appelé. Il peut
       y avoir le même fichier plusieurs fois dans cette table. Il en existe
       une seule pour le système.
     • Une seule table des inodes.
       Gère le nombre d’ouvertures de chaque fichier, et stocke les
       informations des fichiers en mémoire.
                                                                                37/206
Gestion des fichiers : dup() et fork()


                    Table des fichiers ouverts   Table des inodes
     Processus
         fd 0                                          inode A

         fd 1
                             position, flags           inode B
         fd 2
                                                       inode C
          fd 33
         fd

          fd 44
         fd                                            inode D
                                  ...                     ...


                          position courante         même inode
                              partagée              en mémoire




   Alias sur le descripteur de fichier : par dup() ou fork()




                                                                    38/206
Gestion des fichiers : plusieurs open()


                     Table des fichiers ouverts   Table des inodes
     Processus
          fd 0                                          inode A

          fd 1
                               position 1               inode B
          fd 2
                                                        inode C
          fd 33
         fd
                               position 2
          fd 44
         fd                                             inode D
                                  ...                      ...


                               positions             même inode
                            indépendantes            en mémoire




   Alias sur les inodes (fichiers ouverts), en faisant de multiples open()
   sur le même fichier.



                                                                             39/206
Quelques fonctions de base


    • Manipulation des inodes
      stat(), unlink(), chown(), chmod(), mknod(),
      access(), link(), ...
    • Manipulation des descripteurs de fichier
      read(), write(), creat(), open(), lseek(),
      fcntl(), ...
      open() crée un nouveau descripteur. Avec O_CREAT, il peut
      aussi créer un nouveau fichier si le nom n’existe pas.
    • Fonctions de bibliothèque C :
      fopen(), fclose(), fread(), ...
      Ce ne sont pas des appels système !!!
      Utilisent des FILE* au lieu d’un id de descripteur de fichier
      (fileno() permet de passer de l’un à l’autre).

                                                                      40/206
Informations sur les fichiers




   Récupérer des informations sur un inode :

       int stat(const char * path, struct stat *buf)

   Retourne : 0 si pas d’erreur, -1 sinon

     • EACCES : problème de permission dans les chemins d’accès
     • ENOENT : chemin inexistant
     • ELOOP : trop de liens symboliques dans le chemin
       (un lien pointe typiquement vers un des répertoires parent)




                                                                     41/206
Structure définie par stat



   struct stat {
    dev_t     st_dev;     /* Périphérique                  */
    ino_t     st_ino;     /* Numéro i-nœud                 */
    mode_t    st_mode;    /* Protection et type            */
    nlink_t   st_nlink;   /* Nb liens matériels            */
    uid_t     st_uid;     /* UID propriétaire              */
    gid_t     st_gid;     /* GID propriétaire              */
    dev_t     st_rdev;    /* Type périphérique             */
    off_t     st_size;    /* Taille totale en octets       */
    blksize_t st_blksize; /* Taille de bloc pour E/S       */
    blkcnt_t st_blocks; /* Nombre de blocs alloués         */
    time_t    st_atime;   /* Heure dernier accès           */
    time_t    st_mtime;   /* Heure dernière modification   */
    time_t    st_ctime;   /* Heure dernier changement état */
   };




                                                                42/206
Macros pour st_mode




  Comment tester le type d’un fichier avec le champ st_mode ?

    • S_ISREG(m) : vrai si c’est un fichier normal
    • S_ISDIR(m) : vrai si c’est un répertoire
    • S_ISCHR(m) : vrai si c’est un périphérique de type caractère
    • S_ISBLK(m) : vrai si c’est un périphérique de type bloc
    • S_ISFIFO(m) : vrai si c’est une FIFO
    • S_ISLNK(m) : vrai si c’est un lien symbolique
    • S_ISSOCK(m) : vrai si c’est une socket




                                                                     43/206
Tester les autorisations d’accès

   Solution alternative sans passer par stat() :

        int access(const char *pathname, int mode);

   Modes :

     • R_OK : lecture ?
     • W_OK : écriture ?
     • X_OK : exécution ?
     • F_OK : le fichier existe ?

   Retourne : -1 en cas d’erreur ou si demande interdite, 0 sinon.
   Teste les droits avec les identifiants réels du processus.



                                                                     44/206
access() : attention

   Test puis utilisation
   Ne pas faire access() puis open() en pensant être protégé : le
   fichier peut changer entre les deux appels.




   C’est un problème classique de séparation entre :

     • le test d’une propriété ;
     • l’utilisation de cette propriété.

   Solution : appeler directement l’opération voulue (open(),
   execve(), . . . ) et traiter son retour et errno.




                                                                    45/206
Créer un fichier (n’importe quel type)




            int mknod(const char *pathname,
                   mode_t mode, dev_t dev);

   Mode : l’un des modes possibles de fichier, avec un ou logique avec
   les permissions


   Exemple
   S_IFREG|S_IRUSR|S_IXUSR pour un fichier normal




                                                                         46/206
Créer/détruire des liens



      • Créer un nouveau lien vers un fichier :
                  int link(const char *oldpath, const char
                                 *newpath);
         Pas possible de faire de nouveaux liens vers des répertoires.


      • Détruire un lien dur (et le fichier si c’est le seul lien)
                           int unlink(const char *pathname);
         Renvoie : 0 si pas d’erreur, -1 sinon

              • EISDIR: le fichier est un répertoire


    Voir l’exemple : fichiers/link.c, link2.c ; fiche web.


                                                                         47/206
Ouvrir/créer un fichier

   Ouvrir et créer un nouveau fichier :

    int open(const char *pathname, int flags, ...);
      int creat(const char *pathname, mode_t mode);

   Retourne : une valeur non négative de descripteur de fichier si pas
   d’erreur, -1 sinon.
   flags : accès
     • O_RDONLY (read), O_WRONLY (write), O_RDWR (read/write)
   flags : création et comportement
     • O_CREAT : crée le fichier s’il n’existe pas
     • O_APPEND : ajoute au fichier existant
     • O_EXCL : avec O_CREAT, échoue si le fichier existe déjà
     • O_TRUNC : si le fichier existe déjà, le vider de son contenu
                                                                         48/206
Fermer un fichier




                           int close(int fd);

   Ferme un descripteur de fichier.
   Lorsqu’il s’agit du dernier descripteur de fichier pointant sur un fichier
   donné, et que celui-ci a été détruit avec unlink, alors il est
   effectivement détruit après cet appel.




                                                                                49/206
Lire des données



      ssize_t read(int fd, void *buf, size_t count);

     • Lit au plus count octets du fichier décrit par le descripteur de
       fichier fd et les place dans le buffer buf
     • Le buffer doit être alloué avant cet appel
     • count ne doit pas dépasser la taille du buffer
     • Retourne le nombre d’octets lus, ou -1 si erreur
     • Pour count > 0, retourne 0 en fin de fichier

   Erreurs :

     • EINTR : interrompu par un signal avant toute lecture


                                                                          50/206
Écrire des données




     ssize_t write(int fd, const void *buffer, size_t
                          count);

   Écrit dans le fichier donné par fd les count premiers octets du tableau
   buffer.
   Retourne : -1 si erreur ou le nombre d’octets écrits. Une écriture
   partielle (0 < n < count) est possible sans erreur : poursuivre avec
   les octets restants. Sur erreur EINTR, réessayer ; traiter séparément
   les autres erreurs. Un retour nul ne fait pas progresser la boucle.



    Voir l’exemple : fichiers/test_close.c ; fiche web.


                                                                           51/206
Exemple : lecture d’un fichier

   Exemple
   size_t readfile(const char *pathname, size_t count, char *buf) {
     int fd = open(pathname, O_RDONLY);
     if (fd == -1) { perror("open"); exit(EXIT_FAILURE); }

       size_t done = 0;
       while (done < count) {
         ssize_t n = read(fd, buf + done, count - done);
         if (n == 0) break; /* Fin de fichier */
         if (n < 0) {
           if (errno == EINTR) continue;
           perror("read");
           break;
         }
         done += (size_t)n;
       }
       close(fd);
       return done;
   }




                                                                      52/206
Manipulation des répertoires


            DIR *opendir(const char *name);
           struct dirent *readdir(DIR *dir);
                   int closedir(DIR *dir);

   Structure des entrées associées à un répertoire
   struct dirent {
      ino_t          d_ino;       /* numéro de l’inode                */
      off_t          d_off;       /* décalage vers le prochain dirent */
      unsigned short d_reclen;    /* longueur de cet enregistrement   */
      unsigned char d_type;       /* type du fichier                  */
      char           d_name[256]; /* nom du fichier                   */
   };




                  Ne pas utiliser les 4 premiers champs.


                                                                           53/206
Exemple : parcours d’un répertoire

   Exemple
   pDIR = opendir(".");
   if ( pDIR == NULL ) {
     perror("opendir() failed");
     exit( -1 );
   }
   /* Lire chaque entrée du répertoire
      et afficher son nom */
   pDirEnt = readdir( pDIR );
   while ( pDirEnt != NULL ) {
     printf( "%s\n", pDirEnt->d_name );
     pDirEnt = readdir( pDIR );
   }
   /* Fermer le répertoire */
   closedir( pDIR );




    Voir l’exemple : fichiers/readdir.c ; fiche web.


                                                       54/206
Processus et gestion mémoire
Processus et gestion mémoire

Abstraction pour le processus et la
mémoire
Abstraction de processus




   Processus
   Un programme qui s’exécute ainsi que son contexte (mémoire, état
   des descripteurs de fichiers)

   Dans les systèmes d’exploitation :

     • Support pour de multiples processus
     • Chaque processus a un espace d’adressage privé
          • Garantit le cloisonnement entre processus (sécurité et protection)
          • Abstraction de la mémoire (mémoire virtuelle)
          • Cache le noyau et les autres processus !




                                                                                 55/206
Abstraction de mémoire : adressage virtuel




   • Adresse sur n bits → 2n adresses
     possibles
   • Espace d’adressage :
       • les adresses et cellules mémoire
       • les états associés à ces cellules
   • Chaque processus ne voit que son
     espace d’adressage




                                             56/206
Abstraction de mémoire : adressage virtuel



   • La mémoire est organisée pour
     chaque processus en différentes
     zones ou segments
   • Stack : pile où sont stockées les
     variables locales
   • Heap (tas) : allocation dynamique,
     par malloc
   • Data : zone de données globales ou
     statiques
   • Texte : zone de code, des
     instructions du programme



                                             57/206
Processus et gestion mémoire

Gestion mémoire par l’OS
Lien entre mémoire virtuelle et mémoire réelle




     • Traduction mémoire virtuelle → mémoire réelle faite par le CPU
       (MMU/TLB)
     • Mécanisme de pages :
         • La mémoire est gérée par blocs, les pages (par exemple 4 Kio, ou
           de grandes pages de 2 Mio sur x86)
         • Chaque page virtuelle présente est associée à une page physique
     • La traduction s’appuie sur un mapping des pages (traduction par
       dictionnaire)
     • L’adresse virtuelle est composée de différents champs
       permettant de construire l’adresse réelle




                                                                              58/206
Lien entre mémoire virtuelle et mémoire réelle




                                                 59/206
Allocation mémoire



    • Un ensemble de pages physiques est alloué à un processus,
      pour les différentes zones
    • Allocation paresseuse
        • L’allocation de la page physique n’est réellement faite que lorsqu’on
          y accède
        • Permet une gestion plus économique de la mémoire (plutôt qu’une
          allocation gloutonne)
    • Politique de gestion mémoire :
        • Que faire si plus de pages physiques disponibles ?
        • Rôle du swap :
             • Si plus de pages physiques, stocke sur disque les pages de
               processus en attente




                                                                              60/206
Processus et gestion mémoire

Interface de programmation pour la
gestion mémoire
Changer la taille du tas (heap)



               int brk(void *end_segment);
                void *sbrk(intptr_t displacement);

   Définit l’adresse virtuelle de la fin du tas :

     • soit directement avec brk
     • soit avec un déplacement avec sbrk

              brk retourne 0 si succès, -1 sinon.
           sbrk retourne l’ancienne fin du tas, ou (void *)-1.

   Ces fonctions ne sont pas à utiliser directement, utiliser malloc
   plutôt.


                                                                       61/206
Allouer de la mémoire dans le tas


             void *malloc(size_t size);
        void *calloc(size_t count, size_t size);
            void *realloc(void *p, size_t size);

   Retourne : un pointeur sur une nouvelle zone libre de size octets sur
   le tas, NULL si erreur.


     • Beaucoup d’OS font de l’allocation paresseuse :
          • comportement optimiste : réserve de l’espace virtuel et retourne
            souvent non nul
     • La mémoire physique est consommée plus tard, au premier
       accès aux pages
     • L’OS peut être amené à terminer certains processus pour libérer
       de la place

                                                                               62/206
Affichage des différentes zones mémoire




   int t[10];
   void zones() {
     int s=0;
     void *p = malloc(10);
     printf("Code: %p Data: %p Heap: %p,%p Stack: %p",
            zones, t,
            sbrk(0), p,
            &s);
   }




    Voir l’exemple : processus/test_memarea.c, test_malloc1.c ; fiche web.


                                                                             63/206
Libérer une zone mémoire allouée sur le tas


                        void free(void *ptr)

     • Libère une zone allouée avec malloc, calloc ou realloc
     • Comportement indéfini si le pointeur a déjà été libéré
       (segmentation fault, . . . )
     • Comportement indéfini aussi si le pointeur ne désigne pas le
       début d’une allocation encore valide
     • Si ptr est NULL, aucune opération n’est effectuée

   Pour déboguer les programmes et les pointeurs fantômes
     • gdb : précise l’endroit problématique
     • valgrind : trouve les allocations non libérées (fuites mémoire)

   Toute la mémoire d’un processus est libérée lorsqu’il termine
                                                                         64/206
Processus et gestion mémoire

Gestion de processus par l’OS
Notion de processus

   Caractéristiques statiques
    • PID : Process Identifier, identifiant unique d’un processus
    • PPID : Parent Process Identifier, identifiant de son parent dans
      l’arborescence des processus
    • Utilisateur propriétaire
    • Droits d’accès aux ressources (fichiers, . . . )

   Caractéristiques dynamiques
    • Priorité, état des registres, . . .
    • Données statistiques : temps CPU consommé, temps utilisateur,
      temps système, . . .
    • Table des descripteurs de fichiers ouverts


                                                                         65/206
Structure d’un processus (PCB)


   • État : en cours d’exécution, en
     attente, prêt, zombie, . . .
   • État de la machine : registres, PC
   • ID, parent : identifiants du processus
     (PID) et de son parent (PPID)
   • Fichiers : liste des descripteurs de
     fichiers ouverts
   • Limites : définit une limite sur le
     nombre de processus fils, le nombre
     de descripteurs de fichiers ouverts,
     ...
     (man getrlimit)


                                              66/206
Autres informations




     • Signaux : quels comportements sont prévus, pour quels signaux
       (vu plus tard)
     • Table des pages mémoire : quelles pages mémoire sont
       allouées par le processus
     • Threads : informations sur les threads (vues après)




                                                                       67/206
Changement de contexte



 Comment le processeur
 passe-t-il d’un processus à un
 autre ?
   • Cela s’appelle un context
     switch.
   • Le temps du context switch
     doit être réduit au minimum
     (cf. commande time)
   • L’OS définit une politique
     d’ordonnancement
     (scheduling)



                                   68/206
Changement de contexte



  Mécanismes classiques pour le scheduling

    • Mécanisme de préemption :
        • Un processus est interrompu au bout d’un quota de temps (10 ms
          par exemple)
        • Avec un ordonnancement coopératif, les tâches ne sont pas
          préemptées : les processus doivent laisser la main à l’OS
          volontairement.
    • Algorithme d’ordonnancement :
        • Utilise des priorités
        • Tourniquet (round robin) : tous les processus ont droit à un quota
          de temps à tour de rôle




                                                                               69/206
État d’un processus




     • Prêt : est en attente du processeur, dépend de l’ordonnancement
     • En exécution : occupe le processeur
     • Suspendu : en attente d’une entrée/sortie
     • Stoppé, tracé : en attente d’un signal, en position d’attente (pour
       synchronisation avec d’autres processus par ex.)
     • Zombie : terminé, en attente d’être collecté par son processus
       parent (PCB encore présent)

   La commande ps donne la liste des processus en cours et leur état.
   pstree donne la filiation entre processus.



                                                                             70/206
État d’un processus



     • Création : créé par clonage avec fork()
     • Prêt : prêt à être exécuté, en attente du processeur




                                                              71/206
Processus et gestion mémoire

Interface de programmation des
processus
Comment créer un processus

   Sous Windows
    • On lance un nouveau processus avec CreateProcess() en
      disant quel programme on veut lancer avec quelles options
    • Quand on clique sur l’icône d’un programme, c’est cette fonction
      qui est appelée.

   Sous Unix
   1. On crée un clone du processus courant avec fork()
   2. Éventuellement, on change quelques paramètres
   3. On appelle exec() pour transformer le processus en un
      programme différent
   4. Les icônes et le shell Unix utilisent ces commandes.



                                                                         72/206
Interface de programmation des processus




    • Création :
      fork() et similaires
    • Exécution :
      exec() et similaires
    • Envoi de signaux et arrêt :
      kill() et autres
    • Mise en attente, synchronisation :
      wait() et autres




                                           73/206
Création de processus par clonage



   • Fonctions fork() ou
     clone()
   • Le processus fils :
       • exécute le même
         programme
       • possède une copie de
         l’espace virtuel du père
   • Sous Linux, seule méthode
     de création !




                                    74/206
Coût de création



   • Création d’un Process
     Control Block (pas cher)
   • Copie des pages (Très cher
     si on les copie toutes au
     lancement !)
   • Utilisation de copie à
     l’écriture (copy on write) :
     on marque la page comme
     devant être copiée, mais elle
     n’est copiée qu’à la
     prochaine écriture (du père
     ou du fils)


                                     75/206
Création de clones : fork


                           pid_t fork(void);

   Duplique le processus courant. Les deux processus sont identiques
   sauf pour leurs identifiants de processus respectifs : PID pour le fils,
   PPID pour le parent (voir getpid() et getppid()).
   Le processus fils :
     • ne récupère pas les signaux en attente
     • hérite des gestionnaires et du masque des signaux du parent
   Retourne :
     • 0 si c’est le fils
     • Le PID du fils (> 0) si c’est le père
     • -1 si erreur
   Autres variantes : clone() (sert aussi aux threads), vfork().
                                                                              76/206
Création de clones : fork (exemple)




   pid_t id=fork();
   switch(id) {
     case 0: // code du fils
       ...
       break;
     case -1: // erreur
       break;
     default: // code du père
   }




    Voir l’exemple : processus/fork-v0.c, fork-v1.c, fork-v2.c ; fiche web.


                                                                              77/206
Lancement d’un exécutable (execve)



     int execve(const char *path, char *const argv[],
                   char *const envp[]);

   Paramètres :

     • path : le chemin de l’exécutable
     • argv : tableau des arguments passés au main du programme
     • envp : tableau de chaînes NOM=valeur pour l’environnement du
       nouveau programme
     • argv et envp se terminent par un pointeur NULL
     • getenv() consulte une variable ; environ donne accès au
       tableau de l’environnement courant


                                                                  78/206
Lancement d’un exécutable (execve)


     int execve(const char *path, char *const argv[],
                   char *const envp[]);

   Si réussi :

     • Remplace pile, tas, données et code par ceux du programme
       chargé
     • Garde les PID et PPID ; conserve les descripteurs ouverts sauf
       ceux marqués FD_CLOEXEC
     • Le bit SUID peut changer l’identifiant effectif (selon les
       restrictions du système)
     • L’appel ne retourne pas

   En cas d’échec : retourne -1 et renseigne errno. Variantes : execl,
   execv, execvp, execlp, execle, execve (execvpe avec GNU)
                                                                        79/206
Démarrage : vue simplifiée de Linux



   Si tous les processus sont créés par clonage, qui est le premier ?




                                                                        80/206
Démarrage : vue simplifiée de Linux



   Si tous les processus sont créés par clonage, qui est le premier ?
   Processus 0




                                                                        80/206
Démarrage : vue simplifiée de Linux



   Si tous les processus sont créés par clonage, qui est le premier ?
   Processus 0:

     • Un par CPU, partagent leurs données
     • Construit complètement par le noyau et tourne en mode noyau
     • Contexte initial préparé par le noyau au démarrage. Pas de
       mémoire dynamique.
     • Construit et initialise les structures pour la gestion de la mémoire
       virtuelle
     • Crée des threads noyaux (swap, log, . . . )
     • Crée le processus 1



                                                                          80/206
Démarrage : vue simplifiée de Linux



   Si tous les processus sont créés par clonage, qui est le premier ?
   Processus 1 :

     • Un seul
     • Son espace utilisateur initial est préparé par le noyau
     • Finit l’initialisation du système
     • Passe en mode utilisateur, devient un processus visible
     • Exécute /sbin/init
     • Recueille les orphelins non adoptés par un sous-récolteur
     • Ancêtre de tous les processus utilisateur ; les threads noyau sont
       à part


                                                                        81/206
Terminaison d’un processus



                    void _exit(int status);

   Étapes de la terminaison
    • Ferme tous les fichiers ouverts
    • Libère toutes les pages allouées (sauf celles partagées)
    • Les fils sont adoptés par init, ou par un sous-récolteur sous
      Linux
    • Le père reçoit le signal SIGCHLD (ignoré par défaut)
    • Si le processus est le responsable d’une session, envoie SIGHUP
      à tous les autres processus de la session (les termine par défaut)



                                                                       82/206
Terminaison d’un processus




                     void _exit(int status);

    • L’entier status est le code de terminaison
    • Récupéré par wait, par exemple, dans un processus parent
    • Récupéré par le shell. Si différent de 0, signifie une erreur

  L’appel ne revient jamais




                                                                      83/206
Solution plus haut niveau




                      void exit(int status);

   Étapes de la terminaison
     • Appelle toute fonction enregistrée avec atexit()
     • Vide les tampons de la bibliothèque C (stdio)
     • Exécute les mêmes étapes que _exit().

   En général, utiliser exit() ; réserver _exit() aux cas bas niveau,
   notamment après fork() avant exec().




                                                                        84/206
Session de processus



  Une session :

    • Groupe de processus, indépendant de la hiérarchie de
      processus. Il y a un responsable de session.
    • Lorsque le responsable de la session termine, les autres
      reçoivent SIGHUP (les termine par défaut).
    • Associé aux connexions, terminaux, démons.

  Fonctions :

        setsid(), getsid(), setpgid(), tcgetsid(), . . .




                                                                 85/206
Créer une session




                         pid_t setsid(void);

   Si le processus n’est pas chef de groupe de processus :

     • cela crée une session et un groupe dont il est le responsable
     • le processus n’a plus de terminal le contrôlant
     • retourne l’ID de la session (le PID du processus)

   S’il est déjà chef de groupe de processus :

     • retourne -1.



                                                                       86/206
Créer un service (daemon)




    • Un démon traditionnel est détaché du terminal de contrôle
    • Procédure pour transformer un processus :
        • Appeler fork() dans le processus
        • Terminer le processus père (exit())
        • Appeler setsid() pour rendre le processus fils indépendant




                                                                       87/206
Signaux
Signaux




  Événements gérés par les processus et générés par les processus
  ou l’OS.
  Ils provoquent des changements d’état d’un processus.




                                                                    88/206
Signaux

Surveillance de processus fils,
gestion des erreurs
Attente d’un processus fils



            pid_t wait(int *status);
   pid_t waitpid(pid_t pid, int *status, int options);

     • Attend les changements d’état d’un processus fils et retourne le
       PID
     • D’un processus fils ayant terminé
     • D’un fils arrêté ou ayant repris l’exécution par un signal
     • Un fils terminé reste zombie jusqu’à ce que son parent collecte
       son statut avec wait() ou waitpid()
     • Si pas de père, init l’adopte
     • init attend ses enfants


                                                                          89/206
Attente d’un processus fils




                              90/206
waitpid() : quel fils attendre ?




   Valeur de pid dans waitpid(pid, &status, options) ?

     • pid > 0 : waitpid suspend l’exécution jusqu’à un changement
       d’état du fils pid
     • pid = 0 : attend n’importe quel fils du même groupe de
       processus
     • pid < −1 : attend n’importe quel fils du groupe -pid
     • pid = −1 : attend n’importe quel fils

    wait(&status) est équivalent à waitpid(-1, &status, 0).




                                                                     91/206
waitpid() : quelles options ?




     • WNOHANG : ne pas bloquer si aucun fils ne change d’état.
       Retourne 0 dans ce cas.
     • WUNTRACED : détecte qu’un fils est arrêté (avec un signal
       SIGSTOP, SIGTSTP, SIGTTIN ou SIGTTOU)
     • WCONTINUED : détecte qu’un fils a repris l’exécution (avec un
       signal SIGCONT)




                                                                       92/206
waitpid() : quels états ?




   Si waitpid() retourne un PID strictement positif :

     • WIFEXITED(status) : vrai si terminaison normale
       WEXITSTATUS(status)=code de retour du processus
     • WIFSIGNALED(status) : vrai si terminé par signal
       WTERMSIG(status)=signal ayant terminé le processus
     • WIFSTOPPED(status) : vrai si arrêté
       WSTOPSIG(status)=signal ayant arrêté le processus
     • WIFCONTINUED(status) : vrai si exécution reprise par le
       signal SIGCONT.




                                                                 93/206
waitpid() : exemple

   int status;
   pid_t p = fork();
   switch(p) {
     case -1: perror("fork"); exit(1);
     case 0: for (;;) pause(); // Attend les signaux
     default:
     if ( waitpid(p, &status, WUNTRACED | WCONTINUED) == -1 ) {
       perror("waitpid"); exit(1);
     }
     if ( WIFEXITED(status) ) {
       printf("exited with value %d\n", WEXITSTATUS(status));
     }
     else if ( WIFCONTINUED(status) ) {
       printf("continued\n");
     }
     else if ( WIFSTOPPED(status) ) {
       printf("stopped by signal %d\n", WSTOPSIG(status));
     }
     else if ( WIFSIGNALED(status) ) {
       printf("killed by signal %d\n", WTERMSIG(status));
     }
   }


                                                                  94/206
Signaux

Synchronisation entre processus
Synchronisation

  Principe de l’envoi/réception de signaux

    • L’envoi et la réception sont asynchrones
    • Envoi pendant l’exécution du processus cible, ou pas
    • Réception du signal n’importe où dans l’exécution

  Gestionnaire de signal (signal handler)

    • Est appelé lors de la réception du signal

  Signal en attente Reçu mais pas encore traité

    • Soit bloqué
    • Soit le noyau ne l’a pas encore délivré au processus
      Attention : les signaux standards ne sont pas mis en file
      d’attente.

                                                                  95/206
Capture du signal (quand ?)



   Lors d’un changement du mode noyau vers le mode utilisateur :

     • Retour d’appel système
     • Retour d’un changement de contexte




                                                                   96/206
Envoyer un signal


                       int kill(pid_t pid, int sig);

   Envoie le signal sig au(x) processus pid.
   Quelles valeurs possibles pour pid ?

      • pid > 0 : envoie au processus pid
      • pid = 0 : envoie à tous les processus du groupe du processus courant
      • pid < −1 : envoie à tous les processus du groupe -pid
      • pid = −1 : envoie à tous les processus auxquels on a le droit d’envoyer un
        signal, sauf soi-même et init

   Valeurs de retour

      • 0 si succès, -1 si échec, avec comme errno :
      • EINVAL : numéro de signal invalide
      • EPERM : pas le droit d’envoyer ce signal à ce processus
      • ESRCH : le processus (ou groupe) n’existe pas

                                                                                     97/206
Envoyer un signal

   Valeurs de signaux :
   Actions par défaut (modifiables sauf pour SIGKILL et SIGSTOP) :

      • SIGHUP : signal de terminaison du terminal
      • SIGINT : Ctrl-C
      • SIGQUIT : Ctrl-\
      • SIGKILL : terminaison. Ne peut pas être bloqué
      • SIGBUS / SIGSEGV : erreur de bus mémoire, violation de segment
      • SIGPIPE : FIFO cassée (écriture sans lecture)
      • SIGALRM : signal d’alarme
      • SIGSTOP, SIGTSTP : suspendent l’exécution
      • SIGCONT : reprend l’exécution
      • SIGCHLD : changement d’état d’un fils ; ignoré par défaut
      • SIGUSR1 / SIGUSR2 : signaux utilisateurs ; terminaison par défaut

   SIGKILL et SIGSTOP ne peuvent être ni capturés, ni ignorés, ni bloqués. SIGCONT
   permet la reprise même lorsqu’il est bloqué.

                                                                                     98/206
Réception des signaux (obsolète)




          sig_t signal(int sig, sig_t func);
                typedef void (*sig_t) (int);

   Installe un nouveau gestionnaire pour le signal sig.
   Retourne l’ancien gestionnaire de ce signal (ou SIG_ERR)
   Gestionnaires prédéfinis :

     • SIG_DFL : gestionnaire par défaut
     • SIG_IGN : signal ignoré




                                                              99/206
Gestion des signaux



   Exécution du gestionnaire de signal

     • Reçoit la valeur du signal responsable
     • Bloque la réception d’autres signaux identiques
     • Attention aux appels utilisés dans le gestionnaire : seuls certains
       sont async-signal-safe (voir man 7 signal-safety)

   Retour du gestionnaire :

     • L’exécution du processus reprend où elle était
     • Certains appels système interrompus sont automatiquement
       relancés (open, write, . . . selon l’OS et les options)



                                                                         100/206
Attente de signaux




                            int pause(void);

     • Suspend l’exécution jusqu’à la réception d’un signal :
          • Soit le signal termine le processus (pause ne revient pas),
          • Soit il appelle un gestionnaire de signal.
     • Les signaux ignorés (SIG_IGN) n’interrompent pas pause.

   Retourne toujours -1.




                                                                          101/206
Programmer une alarme / mettre en sommeil


            unsigned int alarm(unsigned int s);

    • Envoie le signal SIGALRM au processus appelant après s
      secondes.
    • Par défaut : le signal termine le processus

            unsigned int sleep(unsigned int s);

    • Met le processus en attente pendant s secondes.
    • Retourne le nombre de secondes restantes si un signal
      l’interrompt.
    • Peut utiliser SIGALRM selon le système ; sous Linux, utilise
      nanosleep. Ne pas supposer une implémentation unique.

                                                                     102/206
Signaux

Exemples
Sommeil avec pause() (contre-exemple)


   // Gestionnaire
   void rien(int sig) {
   }

   void mysleep(unsigned int s) {
     // Installe le nouveau gestionnaire
     signal(SIGALRM, rien);
     // Lance le signal dans s secondes
     alarm(s);
     // Attend le signal d’alarme
     pause();
     // Rétablit le comportement par défaut
     signal(SIGALRM,SIG_DFL);
   }



                                              103/206
Ping-pong



  char *string;                                                  void ping_sh(int s){
                                                                   (void)s;
  void ping(pid_t p) {                                             write(STDOUT_FILENO, string, 5);
    // Gestionnaire                                              }
    signal(SIGUSR1, ping_sh);
    for (int i=0; i<10; i++) {                                   int main(){
      if (p==0) {                                                  pid_t p;
        // Processus fils                                          // Création de deux processus
        kill(getppid(), SIGUSR1);                                  p = fork();
        pause(); sleep(1);                                         switch(p) {
      }                                                            case -1:
      else {                                                         perror("fork");
        // Processus père                                            exit(1);
        pause(); sleep(1);                                         case 0:
        kill(p, SIGUSR1);                                            string="pong\n";
      }                                                              break;
    }                                                              default:
  }                                                                  string="ping\n";
                                                                   }
                                                                   ping(p);
                                                                   return 0;
                                                                 }




     Voir l’exemple : signaux/pingpong1.c, pingpong2.c, pingpong3.c ; fiche web.


                                                                                                      104/206
Explications : double réception


                    0          0          0          0          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial




                                                                    105/206
Explications : double réception


                    0          0          0          1          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial
    2. Réception de SIGUSR1




                                                                    105/206
Explications : double réception


                    0          0          0           1          0




             KILL       STOP       CONT        USR1       USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Nouvelle réception de SIGUSR1 : le bit reste à 1




                                                                     105/206
Explications : double réception


                    0          0          0           0          0




             KILL       STOP       CONT        USR1       USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Nouvelle réception de SIGUSR1 : le bit reste à 1
    4. Traitement de SIGUSR1 : le bit repasse à 0




                                                                     105/206
Explications : double réception


                    0            0           0            0           0




             KILL         STOP        CONT         USR1        USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Nouvelle réception de SIGUSR1 : le bit reste à 1
    4. Traitement de SIGUSR1 : le bit repasse à 0

               Signal reçu deux fois, mais traité une seule fois.



                                                                          105/206
Explications : attente trop tardive


                    0          0          0          0          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial




                                                                    106/206
Explications : attente trop tardive


                    0          0          0          1          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial
    2. Réception de SIGUSR1




                                                                    106/206
Explications : attente trop tardive


                    0          0          0          0          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Traitement de SIGUSR1




                                                                    106/206
Explications : attente trop tardive


                    0          0          0          0          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Traitement de SIGUSR1
    4. Appel à pause()




                                                                    106/206
Explications : attente trop tardive


                    0          0          0          0          0




             KILL       STOP       CONT       USR1       USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Traitement de SIGUSR1
    4. Appel à pause()
    5. Attente d’un signal déjà consommé




                                                                    106/206
Explications : attente trop tardive


                    0          0              0          0          0




             KILL       STOP           CONT       USR1       USR2




    1. État initial
    2. Réception de SIGUSR1
    3. Traitement de SIGUSR1
    4. Appel à pause()
    5. Attente d’un signal déjà consommé

                                   Interblocage

                                                                        106/206
Conclusion




        Ne JAMAIS utiliser
      signal()/pause() !!!



                             107/206
Signaux

Synchronisation avancée
Synchronisation avancée : problème



 Que se passe-t-il si un processus
 reçoit un signal avant de
 l’attendre avec pause() ?




                                     108/206
Synchronisation avancée : problème



 Que se passe-t-il si un processus
 reçoit un signal avant de
 l’attendre avec pause() ?
 → Bug difficile à détecter et à
 reproduire.




                                     108/206
Synchronisation avancée : solution




     • Masquer (bloquer) le signal qu’on veut gérer
     • Mettre en place le gestionnaire
     • Débloquer le signal et attendre ce signal
     • Le signal ne doit pas arriver entre le moment où on l’a débloqué
       et le moment où on l’attend.
     • Cette opération doit être atomique

   L’interface de programmation vue pour l’instant ne suffit pas




                                                                          109/206
Définir un gestionnaire de signaux



    int sigaction(int signum, const struct sigaction
              *act, struct sigaction *old);

     • Examine ou change le gestionnaire de signaux :
     • Si act est non nul, installe ce gestionnaire pour le signal signum
     • Si old est non nul, récupère l’ancien gestionnaire pour le signal
       signum
     • Retourne :
         • 0 si pas d’erreur, -1 sinon avec errno
         • EINVAL : signal invalide ou tentative de changer le gestionnaire
           pour SIGKILL ou SIGSTOP



                                                                              110/206
Structure du gestionnaire de signaux


   struct sigaction {
      // Même chose que pour signal
      void (*sa_handler)(int);
      // Gestionnaire de signal, avec
      // information sur son contexte d’exécution
      void (*sa_sigaction)(int, siginfo_t *, void *);
      // Ensemble des signaux bloqués pendant
      // l’exécution du gestionnaire
      sigset_t sa_mask;
      // Options pour le gestionnaire
      int sa_flags;
   };


   Soit sa_handler est défini, soit sa_sigaction, pas les deux.


                                                                  111/206
Quelques options du gestionnaire




    • SA_NOCLDSTOP : pour le signal SIGCHLD (signal d’info d’un fils à
      son père), ne capturera le signal que sur terminaison du fils, pas
      pour un arrêt (SIGSTOP) ou une reprise (SIGCONT) du fils
    • SA_RESTART : relance certains appels système interrompus par
      le signal (open, write, read, . . . )
    • SA_SIGINFO : utilise le gestionnaire indiqué par
      sa_sigaction au lieu de sa_handler
      man 2 sigaction pour plus de (nombreux) détails sur cette
      interface




                                                                      112/206
Manipuler un ensemble de signaux sigset_t


    • int sigemptyset(sigset_t *set);
    • int sigfillset(sigset_t *set);
    • int sigaddset(sigset_t *set, int signum);
    • int sigdelset(sigset_t *set, int signum);
    • int sigismember(const sigset_t *set, int
      signum);

  Vide, remplit (avec tous les signaux), ajoute un signal ou en enlève
  un d’un ensemble de signaux passé par référence.
  Teste si un signal est dans un ensemble.

                           man 3 sigsetops


                                                                         113/206
Exemple : compter les signaux reçus

                                                            À observer
  static volatile sig_atomic_t count_signal = 0;
                                                               • sigsuspend() attend avec
  static void count(int signum) {
    (void)signum;                                                un masque temporaire.
    count_signal++;
  }                                                            • Seul SIGUSR1 est débloqué
  int main() {                                                   parmi les signaux blocables.
    sigset_t waiting;
    sigfillset(&waiting);                                      • Les signaux standards ne
    sigdelset(&waiting, SIGUSR1);
                                                                 sont pas comptés comme
      struct sigaction sa = {0};                                 une file.
      sa.sa_handler = count;
      sigemptyset(&sa.sa_mask);
      sigaction(SIGUSR1, &sa, NULL);
                                                            Depuis le shell

      printf("pid = %ld\n", (long)getpid());                pid=...
      while(1) {                                            for i in $(seq 1 20); do
        printf("count signal = %d\n", (int)count_signal);     kill -USR1 $pid
        sigsuspend(&waiting);                               done
      }
  }                                                         kill -STOP $pid
                                                            for i in $(seq 1 20); do
                                                              kill -USR1 $pid
                                                            done
                                                            kill -CONT $pid




                                                                                            114/206
Examiner et bloquer des signaux




   int sigprocmask(int how, const sigset_t *set,
   sigset_t *old);
   Si set est non nul, how décrit l’opération :

     • SIG_BLOCK : les signaux de l’ensemble set sont bloqués, en
       plus de ceux déjà bloqués
     • SIG_UNBLOCK : les signaux de l’ensemble set sont débloqués

   Si old n’est pas nul, récupère l’ancien ensemble de signaux bloqués.
   Les tentatives de bloquer SIGKILL ou SIGSTOP sont ignorées.




                                                                     115/206
Débloquer des signaux et suspendre l’exécution



   int sigsuspend(const sigset_t *set);

     • Effectue les opérations suivantes de façon atomique
     • L’ensemble des signaux bloqués devient celui défini par set
       (utile pour débloquer des signaux)
     • Suspend l’exécution du processus, comme le ferait pause().
     • Usage typique :
         • Appel de sigprocmask pour bloquer des signaux
         • Opérations critiques, comme installer le gestionnaire
         • Appel de sigsuspend pour débloquer les signaux et suspendre
           l’exécution, en attente de signaux




                                                                         116/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert       ouvert       ouvert       ouvert

                      0            0            0            0            0




             KILL         STOP         CONT         USR1         USR2




    1. État initial




                                                                              117/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert       ouvert       bloqué       ouvert

                      0            0            0            0            0




             KILL         STOP         CONT         USR1         USR2




    1. État initial
    2. Masquer le signal attendu (sigprocmask)




                                                                              117/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert       ouvert       bloqué       ouvert

                      0            0            0            1            0




             KILL         STOP         CONT         USR1         USR2




    1. État initial
    2. Masquer le signal attendu (sigprocmask)
    3. Réception de SIGUSR1 (une ou plusieurs fois)




                                                                              117/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert       ouvert       bloqué       ouvert

                      0            0            0            1            0




             KILL         STOP         CONT         USR1         USR2




    1. État initial
    2. Masquer le signal attendu (sigprocmask)
    3. Réception de SIGUSR1 (une ou plusieurs fois)
    4. Installation du gestionnaire (sigaction)




                                                                              117/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert       bloqué       ouvert       bloqué

                      0            0            0            1            0




             KILL         STOP         CONT         USR1         USR2




    1. État initial
    2. Masquer le signal attendu (sigprocmask)
    3. Réception de SIGUSR1 (une ou plusieurs fois)
    4. Installation du gestionnaire (sigaction)
    5. Attente et démasquage du signal (sigsuspend)




                                                                              117/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert       ouvert       bloqué       ouvert

                      0            0            0            0            0




             KILL         STOP         CONT         USR1         USR2




    1. État initial
    2. Masquer le signal attendu (sigprocmask)
    3. Réception de SIGUSR1 (une ou plusieurs fois)
    4. Installation du gestionnaire (sigaction)
    5. Attente et démasquage du signal (sigsuspend)
    6. Traitement de SIGUSR1 et retour



                                                                              117/206
Exemple du ping/pong revu et corrigé

             ouvert       ouvert              ouvert         bloqué       ouvert

                      0            0                   0              0            0




             KILL         STOP                 CONT          USR1         USR2




    1. État initial
    2. Masquer le signal attendu (sigprocmask)
    3. Réception de SIGUSR1 (une ou plusieurs fois)
    4. Installation du gestionnaire (sigaction)
    5. Attente et démasquage du signal (sigsuspend)
    6. Traitement de SIGUSR1 et retour

                                       Tout fonctionne !!!
                                                                                       117/206
Mémoire partagée et
synchronisation
Mémoire partagée


  Mémoire virtuelle

    • Segmente la mémoire en pages
    • Fait correspondre des pages de mémoire virtuelle à des pages
      physiques
    • Isole chaque processus de l’action des autres

  Partage de mémoire
  Des pages virtuelles de processus différents sont mappées sur des
  pages physiques identiques.
  Point de rendez-vous
  Un fichier, un objet nommé ou une relation fork() permettent à
  plusieurs processus de retrouver les mêmes pages physiques.

                                                                      118/206
Mémoire partagée




                   119/206
Deux familles d’interfaces de mémoire partagée

   Projections POSIX : mmap(2), munmap(2)
     • Un fichier peut être projeté dans l’espace d’adressage.
     • Avec MAP_SHARED, les écritures sont partagées.
     • Le fichier sert de point de rendez-vous.
     • Les pages peuvent être synchronisées avec le fichier.
     • Persistant au redémarrage de la machine (c’est un fichier).

   IPC System V (option XSI de POSIX)
     • Une clé identifie un segment mémoire partagé.
     • Le fichier sert seulement à fabriquer la clé avec ftok.
     • Pas de synchronisation avec le fichier.
     • Pas de persistance au redémarrage de la machine.


                                                                     120/206
Avec mmap : quand utiliser quoi ?




 mmap anonyme           open + mmap              shm_open + mmap
 Hérité avec fork().    Rendez-vous : fichier.   Rendez-vous : nom
 Données temporaires    Gros fichiers, données   POSIX.
 entre processus        à conserver.             IPC temporaire sans
 apparentés.                                     fichier ordinaire.




   À retenir
   Pour partager les écritures : MAP_SHARED. Avec MAP_PRIVATE, les
   écritures restent privées.



                                                                   121/206
Mémoire partagée et
synchronisation

Partage mémoire par un fichier
Projeter un fichier en mémoire


     void *mmap(void *addr, size_t len, int prot, int
              flags, int fd, off_t offset);

   Établit une projection de len octets. MAP_SHARED partage les
   modifications ; MAP_PRIVATE conserve les écritures privées.
   Arguments :
     • addr : adresse où placer le contenu du fichier. NULL = l’OS
       choisit (mieux)
     • len : longueur non nulle en octets ; pas nécessairement multiple
       de la taille de page. Préparer la taille du fichier avec ftruncate
       avant d’accéder à toute la zone projetée.
     • prot : autorisation d’accès sur les pages décrite par ou binaire
       entre PROT_NONE (pas d’accès), PROT_READ (lecture),
       PROT_WRITE (écriture), PROT_EXEC (exécution)
                                                                        122/206
Projeter un fichier en mémoire


     void *mmap(void *addr, size_t len, int prot, int
              flags, int fd, off_t offset);

   Réserve une plage d’adresses virtuelles et l’associe au fichier décrit
   par fd, ou à de la mémoire anonyme avec MAP_ANONYMOUS.
   Arguments :

     • flags :
          • MAP_PRIVATE : pages privées, pas de partage
          • MAP_SHARED : pages partagées avec d’autres processus
          • MAP_ANONYMOUS : mémoire anonyme ; utiliser fd = -1, offset
            = 0
     • fd et offset : descripteur d’un fichier ouvert et position dans le
       fichier (multiple d’une taille de page)

                                                                            123/206
Projeter un fichier en mémoire




     void *mmap(void *addr, size_t len, int prot, int
              flags, int fd, off_t offset);

   Retourne :

     • Adresse de la projection ou MAP_FAILED (pas NULL)
     • Erreurs :
         • EACCES : droits incompatibles ; fichier lisible requis, et ouvert en
           lecture/écriture pour MAP_SHARED|PROT_WRITE
         • ENOMEM : pas assez de mémoire




                                                                                  124/206
Retirer une projection mémoire




             int munmap(void *start, size_t len);

     • Libère la plage d’adresses virtuelles créée avec mmap
     • Retire la projection ; ne remplace pas msync(..., MS_SYNC)
       pour attendre l’écriture d’une projection partagée vers le fichier
     • Accès ultérieurs aux pages → segmentation fault

   Retourne 0 si succès, -1 si erreur.




                                                                            125/206
Partage mémoire par un fichier


   Exemple
     // Fichier existant, taille >= SIZE > 10
     int f = open( "monfichier", O_RDWR );
     if ( f == -1 ) {
       perror("open"); exit(1);
     }

     // Projection partagée du fichier
     char *A = mmap( NULL, SIZE, PROT_READ|PROT_WRITE,
                     MAP_SHARED, f, 0 );
     if (A == MAP_FAILED) {
       perror("mmap"); exit(1);
     }
     A[10] = ’a’;

     // Destruction
     munmap(A, SIZE);
     close(f);


    Voir l’exemple : shm/mmap1.c, mmap2.c, mmap3.c ; fiche web.


                                                                  126/206
Mémoire partagée et
synchronisation

Partage mémoire System V / XSI
System V : cycle de vie

   Création du segment en 3 étapes :

    1. Générer une clé à partir d’un nom de fichier : ftok()
    2. Récupérer l’identifiant de la zone mémoire partagée : shmget()
    3. Attacher le segment mémoire partagé à l’espace mémoire du
       processus : shmat()

   Modification :

     • Contrôler le segment mémoire : shmctl()

   Destruction :

     • Détacher le segment mémoire de l’espace mémoire du
       processus : shmdt()
     • Détruire le segment mémoire si plus personne ne l’utilise :
       shmctl()

                                                                     127/206
Création : 1 – créer une clé à partir d’un fichier




            key_t ftok(const char *path, int id);

     • Calcule une clé (non garantie unique) à partir :
         • D’un fichier existant path
         • D’un entier id choisi par l’utilisateur
     • Le fichier sert de point de rendez-vous
     • Retourne -1 si erreur (pas de fichier ou pas d’accès)




                                                               128/206
Création : 2 – trouver un segment de mémoire partagée




       int shmget(key_t k,size_t size, int shmflg);

     • k est la clé (cf. ftok())
     • size donne la taille
     • shmflg donne les drapeaux de création et les droits d’accès
     • Si la clé est déjà associée à un segment de mémoire
         • Retourne l’identifiant existant
     • Si la clé n’existe pas et IPC_CREAT est présent, ou si k =
       IPC_PRIVATE
         • Retourne l’identifiant du segment nouvellement créé



                                                                     129/206
Création : 3 – attacher un segment de mémoire partagée




     void *shmat(int shmid, const void *shmaddr, int
                        shmflg);

   Associe le segment de mémoire partagée d’identifiant shmid à
   l’espace d’adressage du processus appelant.

     • shmid : un identifiant de mémoire (voir shmget())
     • shmaddr : adresse où devra être placé le segment. Si NULL,
       l’OS choisit (mieux)
     • shmflg : 0 ou un ou binaire entre plusieurs valeurs possibles,
       dont SHM_RDONLY : le segment est en lecture seule



                                                                        130/206
Destruction : détacher un segment de mémoire partagée




               int shmdt(const void *shmaddr);

    • Désassocie le segment de l’espace d’adressage de l’adresse
      virtuelle shmaddr
    • Le segment mémoire n’est pas détruit et peut continuer à être
      accédé par d’autres processus
    • shmaddr doit avoir été obtenu avec shmat




                                                                      131/206
Modification : contrôler un segment mémoire partagé




     int shmctl(int shmid, int cmd, struct shmid_ds
                         *buf);

     • Effectue une opération sur le segment identifié par shmid
     • Exemples pour cmd
         • IPC_RMID : marque le segment pour destruction ; destruction
           effective après le dernier détachement
         • IPC_STAT : collecte des informations sur le segment et les place
           dans buf (man shmctl pour la description des champs)
         • IPC_SET : change les droits d’accès sur le segment
     • Retourne -1 en cas d’erreur.



                                                                              132/206
Résumé




  Créer une zone de mémoire partagée System V
   • Générer une clé à partir d’un fichier avec ftok
   • Obtenir un identifiant de segment avec shmget
   • Attacher le segment avec shmat

  Pointeurs et mémoire partagée
   • Les zones de mémoire partagée peuvent commencer à des
     adresses différentes pour chaque processus (mémoire virtuelle)
   • Ne pas stocker de pointeurs en mémoire partagée !




                                                                  133/206
Partage mémoire System V



   Exemple
    // Créer la clé
    key_t key = ftok("./block.txt", 1);
    if ( key == -1 ) { perror("ftok"); exit(1); }

    // Obtenir l’identifiant du segment
    id = shmget( key, SIZE, IPC_CREAT|0644 );
    if ( id == -1 ) { perror("shmget"); exit(1); }

    // Attacher le segment
    A = shmat( id, NULL, 0 );
    if ( A == (void*)-1 ) { perror("shmat"); exit(1); }

    // Détacher puis marquer pour destruction
    shmdt(A);
    shmctl( id, IPC_RMID, NULL);




                                                          134/206
Threads
Threads

Définition des threads
Threads




  Définition : une exécution séquentielle dans un processus (aussi
  appelé processus léger)
  Exécution multithread :

    • Dans un processus unique, plusieurs exécutions séquentielles
    • Tous les threads partagent le même espace d’adressage virtuel
      du processus
    • !! Pas de protection ni séparation mémoire entre threads !!




                                                                      135/206
Ce qui est partagé ou non


 Partagé entre les threads : Code,   Propre à chaque thread :
 données, descripteurs de fichier    Registres, pile ; sa mémoire reste
                                     accessible aux autres threads




                                                                    136/206
Ce qui est partagé ou non

   Données communes entre les threads

     • Contenu de la mémoire (programme, tas, état des
       entrées/sorties)

   État propre à chaque thread

     • Pile distincte, mais accessible via un pointeur partagé
     • Valeurs des registres
     • Informations sur l’ordonnancement du thread
     • Gardées dans le Thread Control Block (TCB)

   Deux composantes d’un processus :

     • Mémoire virtuelle (protection)
     • Threads (pour exécution parallèle)

                                                                 137/206
Exemples de programmes multi-threadés


   Systèmes embarqués
   Avions, ascenseurs, systèmes médicaux, audio/vidéo : un programme,
   plusieurs activités concurrentes.


   Systèmes d’exploitation
   Opérations parallèles dans le noyau, sans séparation mémoire interne
   entre ces activités.


   Bases de données
   Requêtes concurrentes et activités de maintenance en arrière-plan.


   Serveurs réseau
   Plusieurs requêtes simultanées : fichiers, web, réservation, . . .



                                                                          138/206
Exemples de programmes multi-threadés




  Programmes parallèles (plusieurs processeurs/cœurs)

    • Expression du parallélisme pour des cœurs qui partagent la
      mémoire
    • Pour du calcul hautes performances, on a parfois 1 cœur = 1
      thread.
    • Les threads facilitent la programmation et la communication
      entre cœurs
    • API et directives pour le parallélisme : OpenMP par exemple




                                                                    139/206
Threads vs processus



 Création de threads
   • Moins coûteuse que celle de
     processus
   • Pas de pages à copier
   • Allocation de piles séparées
 Exécution :
   • Ordonnancement des threads par le
     système d’exploitation
   • Attention : exécution parallèle, ne
     pas faire d’hypothèse sur l’ordre
     d’exécution !


                                           140/206
Threads

Interface de programmation POSIX
Création de threads


   Fonction POSIX

        int pthread_create(pthread_t *thread,
           const pthread_attr_t *attr,
          void *(*start_routine)(void *),
                   void *restrict arg);

     • Un peu plus compliqué que fork !
     • Sous Linux, voir la fonction système clone.
     • Avec GCC/Clang sur Linux : compiler et lier avec -pthread
     • Crée un thread après l’appel
     • Les fonctions pthread retournent un code d’erreur directement :
       ne pas consulter errno pour ces erreurs

                                                                         141/206
Création de threads


   Fonction POSIX

         int pthread_create(pthread_t *thread,
            const pthread_attr_t *attr,
           void *(*start_routine)(void *),
                    void *restrict arg);

     • thread : adresse où écrire l’identifiant du thread créé
     • attr : correspond aux attributs du thread (détaché, joignable, ou
       NULL par défaut).
       Voir pthread_detach(3), pthread_attr_init(3)
     • start_routine : fonction exécutée par le nouveau thread
     • arg : paramètre passé à la fonction start_routine

                                                                           142/206
Terminaison d’un thread




              void pthread_exit(void *retval);

    • Termine l’exécution du thread
    • La valeur retval (valeur arbitraire) est la valeur de retour du
      thread
    • Appelée implicitement si le thread termine normalement
    • Ne rend jamais la main
    • Ne libère pas les ressources du thread ! Voir pthread_join()
      ou pthread_detach()
    • Attention aux fuites mémoire



                                                                        143/206
Attendre la fin d’exécution d’un thread




     int pthread_join(pthread_t tid, void **retval);

     • Suspend l’exécution du thread appelant jusqu’à ce que le thread
       tid termine.
     • Si retval est non nul, *retval reçoit le pointeur donné par le thread
       tid lors de l’appel à pthread_exit()
     • *retval vaut PTHREAD_CANCELED si le thread tid a été annulé
     • Le thread tid ne doit pas avoir été détaché
     • Libère les ressources du thread ayant terminé




                                                                          144/206
Threads et signaux



   Gestionnaires communs, masque propre à chaque thread
   Un signal vise le processus ou un thread particulier.
   Utiliser les interfaces adaptées aux threads :

                Processus                     Threads
                 kill()            →      pthread_kill()
             sigprocmask()         →     pthread_sigmask()
              sigsuspend()        ≈→         sigwait()

   Avec sigwait, bloquer d’abord les signaux attendus ; ils sont consommés
   sans exécuter de gestionnaire.



                                                                             145/206
Exemple : création de threads


  Fonction exécutée                                   Programme principal
  #include <stdio.h>                                  int main() {
  #include <pthread.h>                                  pthread_t pid[POOL];
  #include <stdlib.h>                                   int i;
  #include <unistd.h>                                   int x=3;
                                                        void *ptr = (void *)&x;
  /* Fonction exécutée par les threads. */
  void *start(void *ptr) {                                for (i=0; i<POOL; i++) {
    int x = *(int *)ptr;                                    pthread_create(&pid[i], NULL,
    printf("[pid=%d] Nouveau thread=%d\n",                                 start, ptr);
           getpid(), x);                                  }
    // Équivalent à pthread_exit(NULL)                    printf("Thread principal en cours\n");
    return NULL;
  }                                                       for (i=0; i<POOL; i++) {
                                                            pthread_join(pid[i], NULL);
                                                          }
                                                          return EXIT_SUCCESS;
                                                      }




     Voir l’exemple : threads/thread.c ; fiche web.


                                                                                                   146/206
Concurrence
Concurrence




   Programmes concurrents et mémoire partagée
   Source de maux de tête et de bugs difficiles à reproduire.

  Valable pour les processus avec mémoire partagée (shmget, mmap)
  et pour les threads.




                                                                    147/206
Concurrence

Identification des problèmes
Concurrence et mémoire partagée




  La plupart du temps, les threads travaillent sur des données
  différentes, l’ordonnancement n’est pas important :

 Thread 1 :                            Thread 2 :
 x = 1;                                y = 2;




                                                                 148/206
Concurrence et mémoire partagée




  Que se passe-t-il avec le code suivant si initialement y vaut 4 ?
 Thread 1 :                             Thread 2 :
 x = 1;                                 y = 2;
 x = y-1;                               y = y*2;




                                                                      148/206
Concurrence et mémoire partagée




  Quelles sont les valeurs possibles de x ? (initialement x = 1)
 Thread 1 :                             Thread 2 :
 x = x+2;                               x = x *3;




                                                                   148/206
Concurrence et mémoire partagée




  Quelles sont les valeurs possibles de x ? (initialement x = 1)
 Thread 1 :                             Thread 2 :
 x = x+2;                               x = x *3;
   → Non déterministe !




                                                                   148/206
Opérations atomiques


    • Séquence d’opérations qui s’exécute complètement ou pas du
      tout
    • Séquence d’opérations indivisible
    • Aucun autre thread ne peut observer un état intermédiaire de
      cette séquence
    • Opérations atomiques usuelles :
        • Un accès mémoire (taille native et alignement adaptés à la
          machine)
        • Une opération de calcul réalisée par une instruction machine
    • Exemple d’opérations non atomiques :
        • Certains calculs (division par exemple, si plusieurs instructions
          sont nécessaires)
        • x++ : lecture, calcul, écriture peuvent s’entrelacer
        • Accès à une variable 64 bits sur machine 32 bits

                                                                              149/206
Autre exemple de problème




 On peut supposer les opérations   Thread 1 :
 (incrément, comparaison)
                                   while (x<1000) x++;
 atomiques.                        printf("le thread 1 gagne!
 Programme non déterministe !          ");
   • Les deux peuvent gagner
                                   Thread 2 :
   • Les deux peuvent ne pas
     terminer ...                  while (x>-1000) x--;
                                   printf("le thread 2 gagne!
                                       ");




                                                           150/206
Opérations atomiques : retour sur les exemples

   Décomposition possible de x++ (pseudo-assembleur) :
   LOAD r, [x]
   ADD   r, 1
   STORE [x], r


   Deux threads peuvent lire la même valeur avant de la modifier : un
   incrément peut être perdu.

     • Les entrelacements étudiés supposent des lectures et écritures
       atomiques dans un ordre séquentiellement cohérent.
     • Indivisible ne signifie pas impossible à préempter : c’est l’effet
       observé par les autres threads qui compte, pas une annulation
       des calculs.



                                                                            151/206
Concurrence

Solutions logicielles
Analogie vie courante

      • Rend les choses plus faciles à comprendre
      • Mais ordinateurs moins intelligents que les personnes

   Exemple de coordination :
   Thread 1                          Thread 2
   Vérifie frigo
   Plus de lait !
   Va au supermarché                 Vérifie frigo
   Achète du lait                    Plus de lait !
   Revient                           Va au supermarché
                                     Achète du lait
                                     Revient




    Voir l’exemple : concurrence/milk0.c ; fiche web.


                                                                152/206
Analogie vie courante

      • Rend les choses plus faciles à comprendre
      • Mais ordinateurs moins intelligents que les personnes

   Exemple de coordination :
   Thread 1                          Thread 2
   Vérifie frigo
   Plus de lait !
   Va au supermarché                 Vérifie frigo
   Achète du lait                    Plus de lait !
   Revient                           Va au supermarché
                                     Achète du lait
                                     Revient
   Résultat : trop de lait !


    Voir l’exemple : concurrence/milk0.c ; fiche web.


                                                                152/206
Définitions

   Synchronisation
   Utiliser des opérations atomiques pour coordonner les threads.

   Exclusion mutuelle
     • Un seul thread fait une action particulière à un moment donné
     • Un thread exclut les autres de faire cette action en même temps


   Section critique
   Zone de code qu’un seul thread peut exécuter à la fois.

   Verrou
   Mécanisme qui empêche un thread de faire une action :

     • Attend si verrouillé
     • Si pas verrouillé, verrouille en entrant (section critique), déverrouille en partant.



                                                                                               153/206
Solution 1




   Verrouille le frigo en partant.




                                     154/206
Solution 1




   Verrouille le frigo en partant.
   → Très contraignant. Empêche d’utiliser le frigo pour prendre un jus
   d’orange !

               Comment implémenter un verrou en mémoire ?




                                                                          154/206
Solution 2




   • Laisser un post-it sur le frigo                    if (!lait) {
     en partant                                           if (!postit) {
                                                             postit=true;
   • L’enlever en revenant
                                                             lait++;
   • Si post-it, renoncer à acheter                          postit=false;
     cette fois                                           }
                                                        }




    Voir l’exemple : concurrence/milk1.c ; fiche web.


                                                                             155/206
Solution 2




    • Laisser un post-it sur le frigo                   if (!lait) {
      en partant                                          if (!postit) {
                                                             postit=true;
    • L’enlever en revenant
                                                             lait++;
    • Si post-it, renoncer à acheter                         postit=false;
      cette fois                                          }
                                                        }

   Résultat : toujours trop de lait !




    Voir l’exemple : concurrence/milk1.c ; fiche web.


                                                                             155/206
Solution 3

   Utiliser des post-its différents par thread

    • Mettre son post-it                                // Thread 1
                                                        postit_1=true;
    • Si pas de post-it de l’autre, et si               if (!postit_2) {
      plus de lait, en chercher                           // Sec. crit.
                                                          if (!lait) lait++;
    • Enlever son post-it                               }
                                                        postit_1=false;
    • Si post-it de l’autre, renoncer
      cette fois                                        // Thread 2
                                                        postit_2=true;
                                                        if (!postit_1) {
                                                          // Sec. crit.
                                                          if (!lait) lait++;
                                                        }
                                                        postit_2=false;




    Voir l’exemple : concurrence/milk2.c ; fiche web.


                                                                               156/206
Solution 3

   Utiliser des post-its différents par thread

    • Mettre son post-it                                // Thread 1
                                                        postit_1=true;
    • Si pas de post-it de l’autre, et si               if (!postit_2) {
      plus de lait, en chercher                           // Sec. crit.
                                                          if (!lait) lait++;
    • Enlever son post-it                               }
                                                        postit_1=false;
    • Si post-it de l’autre, renoncer
      cette fois                                        // Thread 2
                                                        postit_2=true;
 Résultat : Il est possible que                         if (!postit_1) {
 personne n’achète de lait !                              // Sec. crit.
                                                          if (!lait) lait++;
 Ici, pas de boucle d’attente : ce n’est                }
 pas un interblocage.                                   postit_2=false;




    Voir l’exemple : concurrence/milk2.c ; fiche web.


                                                                               156/206
Solution 4



   Algorithme de Peterson
    • Mettre notre post-it
                                                        Algorithme
    • Écrire que c’est le tour de l’autre
                                                        // Thread 1
    • Tant qu’il y a l’autre post-it et que             postit_1 = true; tour=2;
                                                        while (postit_2 && tour==2);
      c’est le tour de l’autre, attendre                if (!lait) lait++; // Sec. crit.
                                                        postit_1 = false;
    • Si pas de lait, en prendre
                                                        // Thread 2
    • Enlever son post-it                               postit_2 = true; tour=1;
                                                        while (postit_1 && tour==1) ;
                                                        if (!lait) lait++; // Sec. crit.
                                                        postit_2 = false;




    Voir l’exemple : concurrence/milk3.c ; fiche web.


                                                                                           157/206
Solution 4



   Algorithme de Peterson
    • Mettre notre post-it
                                                        Algorithme
    • Écrire que c’est le tour de l’autre
                                                        // Thread 1
    • Tant qu’il y a l’autre post-it et que             postit_1 = true; tour=2;
                                                        while (postit_2 && tour==2);
      c’est le tour de l’autre, attendre                if (!lait) lait++; // Sec. crit.
                                                        postit_1 = false;
    • Si pas de lait, en prendre
                                                        // Thread 2
    • Enlever son post-it                               postit_2 = true; tour=1;
                                                        while (postit_1 && tour==1) ;
                                                        if (!lait) lait++; // Sec. crit.
                                                        postit_2 = false;



   Résultat : correct dans le modèle séquentiellement cohérent. En C, il faut utiliser des
   atomiques : atomic_load, atomic_store, avec un ordre séquentiellement
   cohérent.


    Voir l’exemple : concurrence/milk3.c ; fiche web.


                                                                                             157/206
Solution 5

   Algorithme de Dekker
    • Mettre son post-it
                                                        Algorithme
    • Tant qu’il y a le post-it de l’autre :
                                                        // Thread 1
                                                        postit_1=true;
    • Si ce n’est pas mon tour :                        while (postit_2) {
                                                           if (turn!=1) {
           • enlever mon post-it                              postit_1 = false;
                                                              while (turn != 1);
           • attendre tant que ce n’est                       postit_1 = true;
                                                           }
             pas mon tour                               }
                                                        if (!lait) lait++; // Sec. crit.
           • remettre mon post-it                       turn = 2;
                                                        postit_1=false;
    • Si plus de lait, en acheter
    • C’est le tour de l’autre
    • Enlever son post-it




    Voir l’exemple : concurrence/milk4.c ; fiche web.


                                                                                           158/206
Solution 5

   Algorithme de Dekker
    • Mettre son post-it
                                                        Algorithme
    • Tant qu’il y a le post-it de l’autre :
                                                        // Thread 1
                                                        postit_1=true;
    • Si ce n’est pas mon tour :                        while (postit_2) {
                                                           if (turn!=1) {
           • enlever mon post-it                              postit_1 = false;
                                                              while (turn != 1);
           • attendre tant que ce n’est                       postit_1 = true;
                                                           }
             pas mon tour                               }
                                                        if (!lait) lait++; // Sec. crit.
           • remettre mon post-it                       turn = 2;
                                                        postit_1=false;
    • Si plus de lait, en acheter
    • C’est le tour de l’autre
    • Enlever son post-it
   Résultat : correct dans le modèle séquentiellement cohérent. En C, il faut utiliser des
   atomiques : atomic_load, atomic_store, avec un ordre séquentiellement
   cohérent.
    Voir l’exemple : concurrence/milk4.c ; fiche web.


                                                                                             158/206
Solutions logicielles : bilan



     • Algorithme de Peterson
         • Plus simple que celui de Dekker
         • Peut être étendu à plus de 2 threads
     • Bilan des solutions logicielles :
         • Solution relativement compliquée, juste pour deux threads
         • Suppose des accès mémoire atomiques
         • Suppose des accès mémoire faits dans l’ordre séquentiel pour
           chaque thread
              • Peut être changé par le compilateur si les dépendances sont
                respectées
              • Peut être changé par le matériel (out-of-order execution)
         • Fait de l’attente active (while (p);). Très coûteux en temps CPU
           !



                                                                              159/206
De Peterson aux atomiques C

  Reprendre le même programme, avec les mêmes variables et les
  mêmes étapes.




    Voir l’exemple : concurrence/milk5.c ; fiche web.


                                                                 160/206
De Peterson aux atomiques C

  Reprendre le même programme, avec les mêmes variables et les
  mêmes étapes.

      • Les lectures et écritures des post-it et du tour doivent elles aussi
        respecter les hypothèses du modèle.
      • atomic_load, atomic_store et atomic_fetch_add
        utilisent ici l’ordre séquentiellement cohérent.
      • Le test suivi de l’achat reste une séquence : Peterson en protège
        l’exécution. L’attente reste active.




    Voir l’exemple : concurrence/milk5.c ; fiche web.


                                                                           160/206
Concurrence

Solutions matérielles
Solutions matérielles pour la synchronisation




     • Verrous (pthread)
     • Sémaphores (POSIX)
     • Moniteurs et variables conditionnelles (pthread, Java)




                                                                161/206
Solution 1 au problème du lait



 Si on peut mettre un verrou       // Thread 1 et 2
 uniquement pour le lait,          verrou_lait.verrouille();
 solution facile :                 // Section critique
   • Verrouille() : attend tant    if (!lait) lait++;
                                   verrou_lait.deverrouille();
     que le verrou est mis,
     ensuite met le verrou         Verrouille et déverrouille doivent être
   • Déverrouille() : enlève le    atomiques
     verrou et réveille ceux qui
     attendent
 Protège accès section critique
 (1 thread à la fois)



                                                                       162/206
Séquence atomique d’instructions




   • Test & set :                          int verrou=0;
       • Met le verrou et vérifie s’il y   test&set() { // Atomique
         était déjà                           resultat = verrou;
                                              verrou = 1;
   • Sur la plupart des
                                              return resultat;
     architectures :
                                           }
       • Une instruction asm
   • Variantes :
       • Permute deux valeurs dont
         une est en mémoire (x86)
       • Compare et swap (68xxx)




                                                                      163/206
Utilisation du verrou


    • Si verrou pas mis, test&set lit    int verrou=0;
      0 et le met. Le while quitte.      test&set(p) { // Atomique
                                            resultat = *p;
    • Si verrou mis, test&set lit 1 et
                                            *p = 1;
      le met à 1 (ne change rien).
                                            return resultat;
      Le while boucle.                   }
  Attente active : consomme des          verrouille() {
  cycles en attendant                      // Attente active
                                           while (test&set(&verrou)
                                             );
                                         }
                                         deverrouille() {
                                           verrou = 0;
                                         }



                                                                 164/206
Attente active




     • Consomme des cycles en attendant
     • Ralentit autres threads/processus qui ne sont pas en attente
     • Inversion des priorités : si le thread en attente active a une
       priorité plus haute que le thread ayant le verrou → rien n’avance !

   Question
     • Possible de faire un verrou sans attente ? Non
     • Possible de faire un verrou sans attente active ? En partie




                                                                        165/206
Attente active limitée

  verrouille() {                         deverrouille() {
    // Courte attente active               if (un thread dort) {
    while (test&set(&porte));                RemoveThrdFromWaitingList;
    if (verrou == OCCUPE) {                  PutThrdInActiveList;
      PutThrdInWaitingList;                }
      porte = 0 & sleep();                 else {
    } else {                                 verrou = LIBRE;
      verrou = OCCUPE;                     }
      porte = 0;                         }
    }
  }



      • Idée : faire de l’attente active uniquement pour vérifier atomiquement la
        valeur du verrou




                                                                                166/206
Programmation des verrous

   Opérations principales
    • Verrouiller : pthread_mutex_lock()
    • Déverrouiller : pthread_mutex_unlock()

  Nécessite la création d’un mutex (verrou pour exclusion mutuelle) :
  int pthread_mutex_init(pthread_mutex_t *m, const
  pthread_mutexattr_t *attr);
  Création d’un nouveau mutex. Si attr est NULL, attributs par défaut
  pour le mutex.
  int pthread_mutex_destroy(pthread_mutex_t *m);
  Libère les ressources allouées pour le mutex.
  C’est de l’attente passive, voir pthread_spin_lock() pour
  l’attente active.
                                                                        167/206
Programmation des verrous



  Verrouiller un mutex :
  int pthread_mutex_lock(pthread_mutex_t *m)
  Si le mutex est déjà verrouillé, bloque le thread (l’endort).
  Renvoie 0 en cas de succès ; sinon, renvoie directement un numéro
  d’erreur (ne pas consulter errno) :

    • EDEADLK : avec un mutex PTHREAD_MUTEX_ERRORCHECK, le
      thread possède déjà le mutex. Pas de détecteur général
      d’interblocage.

  Déverrouiller :
  int pthread_mutex_unlock(pthread_mutex_t *m);


                                                                      168/206
Sémaphores



    • Les sémaphores généralisent les verrous
    • Inventés par Dijkstra à la fin des années 1960
    • Principale primitive de synchronisation à l’origine dans UNIX
    • Définition : un sémaphore est un entier non négatif qui a deux
      opérations
        • P() : opération atomique qui attend que le sémaphore soit positif
          et le décrémente de 1.
          Proberen (tester en néerlandais) = puis-je ?
        • V() : opération atomique qui incrémente le sémaphore de 1, et
          réveille les threads/processus bloqués sur P(). Verhogen
          (incrémente en néerlandais) = vas-y




                                                                              169/206
Sémaphores




   • Comme des entiers >= 0          Valeur initiale = 1
                                     → Sémaphore = verrou
   • Seules opérations :
       • initialisation lors de la   semaphore.P();
         création                    // section critique
       • P(), atomique               semaphore.V();
       • V(), atomique




                                                            170/206
Sémaphores



   • Comme des entiers >= 0          Valeur initiale = 0
                                     → Permet d’attendre un autre
   • Seules opérations :
                                     thread.
       • initialisation lors de la
         création
                                     Exemple d’attente d’un thread
       • P(), atomique               pendant la terminaison d’un autre
       • V(), atomique               thread :
                                     Threadjoin() {
                                       semaphore.P();
                                     }
                                     Threadexit() {
                                       semaphore.V();
                                     }




                                                                   171/206
Sémaphores




  Valeur initiale k > 1
  → Utilisé pour limiter l’accès à une ressource à k threads au plus.
   semaphore.P();
   // k threads ici au plus en même temps
   semaphore.V();


  Utile si ressource en k exemplaires seulement (processeur,
  périphériques, . . . ).




                                                                        172/206
Programmation des sémaphores nommés

  Création d’un sémaphore

  sem_t *sem_open(const char *name, int flags, ...);

  Avec O_CREAT, ajouter mode_t mode, unsigned int value.

  Arguments :

     • Seulement quelques valeurs possibles de flags parmi celles de open : O_CREAT et
       O_EXCL
     • name : nom portable commençant par /, sans autre barre oblique
     • value : valeur initiale obligatoire avec O_CREAT ; ignorée si le sémaphore existe déjà. Pas de
       valeur par défaut.

  Retourne SEM_FAILED sur erreur et renseigne errno.

  Désalloue les ressources du sémaphore :


                                  int sem_close(sem_t *s);


  sem_unlink(name) retire le nom. L’objet est détruit une fois les dernières références fermées.
  Prévoir qui crée et qui supprime le nom. Comme unlink() pour un fichier : retirer le nom ne
  ferme pas les références déjà ouvertes.

                                                                                                   173/206
Programmation des sémaphores anonymes

  Création d’un sémaphore
  int sem_init(sem_t *sem, int pshared, unsigned int
  value);
  Arguments :

    • pshared : spécifie le niveau de partage du sémaphore (0 :
      threads du processus ; non nul : entre processus). Dans le
      second cas, placer le sémaphore en mémoire partagée.
    • value : valeur d’initialisation du sémaphore.

  Désalloue les ressources du sémaphore :

                 int sem_destroy(sem_t *sem);



                                                                   174/206
Programmation des sémaphores



  Incrémente un sémaphore, V()

                     int sem_post(sem_t *s);

  Ajoute une unité disponible et peut réveiller un thread en attente.
  Décrémente un sémaphore, P(), et bloque le processus si nécessaire

                     int sem_wait(sem_t *s);

  Attend une unité disponible et la consomme atomiquement. Retourne
  0 en cas de succès, -1 avec errno sinon ; recommencer si errno
  == EINTR.


                                                                        175/206
Exemple producteur/consommateurs

                                       Tampon partagé
                         écrit                               lit
         Producteur                                                 Consommateur




  Définition du problème :

     • Un producteur écrit des données dans un tampon partagé (taille limitée)
     • Un consommateur les enlève du tampon
     • Besoin d’une synchronisation entre consommateur et producteur
           • Le producteur doit attendre si le tampon est plein
           • Le consommateur doit attendre si le tampon est vide
     • Tampon = ressource partagée modifiée.
       → Besoin d’une section critique

   Exemple
     • séquence de pipe, gcc (cpp | cc1 | cc2 | as | ld)
     • filtres sur des images


                                                                                   176/206
Un mot sur les variables de condition




   Comment tester atomiquement une condition et dormir si elle est
   fausse ?

     • Si la condition est un entier qui doit être positif, un sémaphore
       suffit.
     • Les variables de condition peuvent servir aux autres cas :
          • Prendre un verrou.
          • Tester si la condition est vraie.
          • Si oui, continuer en tenant le verrou.
          • Sinon, dormir en relâchant atomiquement le verrou, puis être
            réveillé plus tard en reprenant atomiquement le verrou.




                                                                           177/206
Avec les pthreads


   Pour attendre qu’une condition devienne vraie :
   Exemple type
      pthread_mutex_lock(&mutex);
      /* attente passive que <condition> soit vraie */
      while (!<condition>)
        pthread_cond_wait(&cond, &mutex);
      /* <condition> est vraie */
      ...
      pthread_mutex_unlock(&mutex);


   Le thread qui influe sur <condition> doit réveiller ceux qui
   attendent ci-dessus avec pthread_cond_signal() ou
   pthread_cond_broadcast().

                                                                  178/206
Concurrence

Interblocages
Interblocages




   Ressources : entités nécessaires aux threads pour leur exécution

     • Processeur, temps, espace disque, mémoire, périphérique
     • Certaines ressources sont partageables entre threads, d’autres
       non (nécessite une section critique) :
          • Imprimante non partageable pendant l’impression
          • Fichiers en lecture seule sont partageables
     • Ressources préemptables : on peut les retirer aux threads

   Un but essentiel des systèmes d’exploitation est de gérer les
   ressources.



                                                                        179/206
Interblocages



   Interblocages (deadlocks) : situations de blocage dues au partage de
   ressources entre threads/processus.


                                         possédé par
                      Thread 1                                   Verrou X


                                  attente circulaire
                     attend      personne ne peut progresser          attend
                                  sans intervention extérieure



                      Verrou Y                                   Thread 2
                                        possédé par




                                                                               180/206
Conditions pour un interblocage



     • Dépend de l’exécution, donc n’est pas déterministe
        Thread 1       Thread 2
        x.P();         y.P();
        y.P();         x.P();
        // pas bloqué // pas bloqué
        y.V();         x.V();
        x.V();         y.V();
       Un interblocage ne se produit pas toujours pour ce code.
     • Implique plusieurs ressources
         • Impossible de raisonner sur chaque ressource indépendamment
     • Pas de déblocage sans intervention extérieure



                                                                         181/206
Quelques exemples



    • Carrefour avec priorité à droite
        • Chaque voiture possède un segment de route et veut acquérir le
          segment suivant
        • Pour traverser, elle doit avoir deux segments
    • Résolution de l’interblocage
        • Une voiture fait marche arrière (rollback). Plusieurs voitures
          devront éventuellement reculer.
        • Une voiture est enlevée (préemption). Problème si la voiture
          enlevée possède une autre ressource.
    • Famine possible : impossibilité de traverser si beaucoup de trafic
      dans une direction.



                                                                           182/206
Dîner des philosophes (Dijkstra, Hoare)



    • 5 fourchettes pour 5 personnes
    • Besoin de 2 fourchettes pour manger
    • Les philosophes prennent celle de
      droite puis celle de gauche
   → Interblocage possible
 Prévention :
    • Un des philosophes repose une
      fourchette
    • Ne jamais prendre la dernière
      fourchette si aucun philosophe
      affamé n’a deux fourchettes après
 Famine possible.




                                            183/206
4 conditions pour un interblocage


    1. Exclusion mutuelle
    2. Les threads/processus attendent en possédant déjà des
       ressources
    3. Pas de préemption
          • Les ressources ne sont relâchées que volontairement par un
            thread/processus
    4. Attente circulaire
          • Il y a un ensemble T1..Tn de threads en attente, avec
            T1 attend une ressource prise par T2
            T2 attend une ressource prise par T3
            ...
            Tn attend une ressource prise par T1



                                                                         184/206
Empêcher les interblocages


    • Éliminer les symétries ou attentes circulaires
        • Pas toujours possible ni souhaitable
        • Forcer un ordre pour prendre les ressources
    • Utiliser la préemption
        • Risque d’état incohérent (tuer un processus par exemple)
    • Détecter une situation potentielle d’interblocage
        • Construire un graphe d’utilisation des ressources
        • Détecter les cycles (algorithme d’allocation du banquier)
    • Imposer des timeouts
        • Pas de garantie en soi que l’interblocage ne se reproduira pas
    • Détection de l’interblocage par un autre thread
        • Rollback possible.


                                                                           185/206
Interblocages : conclusion



     • Problèmes de concurrence
         • Non déterminisme des calculs
         • Interblocages, famines
     • Solutions
         • Accès concurrents à une donnée dont au moins un écrit
           → dans une section critique
         • Exclusion mutuelle logicielle possible, si accès mémoire atomique
         • Utiliser des primitives éprouvées (mutex, sémaphores, atomiques)
     • Interblocages
         • Bug difficile à reproduire
         • Nécessite 4 conditions pour se produire




                                                                           186/206
Réseau - sockets
Communiquer avec des sockets

  Une socket est un point de communication, manipulé par un
  descripteur de fichier.
   Sur Internet : deux modes usuels
    • SOCK_STREAM, avec TCP : connexion préalable, puis flux
      d’octets fiable et ordonné, dans les deux sens.
    • SOCK_DGRAM, avec UDP : messages indépendants
      (datagrammes), sans connexion préalable ; perte, duplication ou
      désordre possibles.


    • Le serveur attend des demandes à une adresse connue.
    • Le client prend l’initiative de le contacter.
    • Ces rôles ne fixent pas le sens des échanges de données.


                                                                    187/206
Créer une socket

   int socket(int domain, int type, int protocol);

     • Domaine :
          • AF_UNIX : communication locale, adresse souvent définie par un
            chemin dans le système de fichiers ;
          • AF_INET : IPv4 ; 127.0.0.1 est la boucle locale ;
          • AF_INET6 : IPv6 ; ::1 est la boucle locale.
     • Type : SOCK_STREAM ou SOCK_DGRAM dans la suite.
     • Protocole : 0 choisit le protocole par défaut pour ce domaine et
       ce type (TCP ou UDP pour les cas Internet ci-dessus).

   Retour : descripteur ≥ 0, ou -1 avec errno en cas d’erreur. Le
   descripteur 0 est valide.
   Créer une socket ne la connecte pas à une autre machine.


                                                                             188/206
Adresses et ports

   Sur Internet, une adresse de socket associe :

     • une adresse IP : quelle interface réseau ?
     • un port : quel service, pour un protocole donné ?

   Qui choisit le port ?
     • Serveur : un port connu des clients.
     • Client : généralement, un port local temporaire attribué par le
       système.




                                                                         189/206
Ports et services usuels

     • SSH : 22/tcp.
     • HTTP : 80/tcp.
     • HTTPS : 443/tcp.

   Ports privilégiés
   Les ports inférieurs à 1024 sont traditionnellement privilégiés sous
   Unix. Les règles exactes dépendent du système.




                                                                          190/206
Ordre des octets

   Les ports et les adresses IPv4 sont stockés dans l’ordre réseau :
   octet de poids fort en premier.
   De l’hôte vers le réseau
     • htons : entier de 16 bits (par exemple, un port).
     • htonl : entier de 32 bits (par exemple, une adresse IPv4).

   Du réseau vers l’hôte
     • ntohs : entier de 16 bits.
     • ntohl : entier de 32 bits.




                                                                       191/206
Une structure d’adresse selon le domaine

   struct sockaddr * est le type générique attendu par les appels.
   La structure réelle dépend du domaine ; on fournit aussi sa taille.
   Champs utiles (présentation simplifiée)
   /* <sys/un.h> : struct sockaddr_un */
   sa_family_t sun_family; /* AF_UNIX */
   char sun_path[...];      /* chemin, taille selon le système */

   /* <netinet/in.h> : struct sockaddr_in */
   sa_family_t sin_family; /* AF_INET */
   in_port_t sin_port;      /* port, ordre réseau */
   struct in_addr sin_addr; /* adresse IPv4, ordre réseau */



     • IPv6 utilise struct sockaddr_in6.
     • struct sockaddr_storage permet de recevoir une adresse
       sans connaître sa famille à l’avance.

                                                                         192/206
Préparer une adresse locale IPv4

   Un serveur sur le port 7000
   struct sockaddr_in local = {0};
   local.sin_family = AF_INET;
   local.sin_port = htons(7000);
   local.sin_addr.s_addr = htonl(INADDR_ANY);


     • INADDR_ANY : accepter les communications à destination de
       n’importe quelle adresse IPv4 locale.
     • Ce n’est pas l’adresse d’une machine distante.
     • Pour limiter le service à la machine courante : utiliser
       htonl(INADDR_LOOPBACK) (127.0.0.1).

   On a préparé une adresse ; aucune socket n’est encore créée ni liée
   à cette adresse.

                                                                     193/206
Associer une adresse locale : bind

   int bind(int sock, const struct sockaddr *addr,
            socklen_t len);


     • Associe à la socket une adresse locale (et un port sur Internet).
     • Utilisé par le serveur pour rendre son point de rendez-vous
       connu.
     • Retour : 0 en cas de succès, -1 avec errno en cas d’erreur
       (par exemple, adresse déjà utilisée).
   Avec l’adresse IPv4 de la diapositive précédente
   int listener = socket(AF_INET, SOCK_STREAM, 0);
   if (listener == -1) { perror("socket"); exit(EXIT_FAILURE); }
   if (bind(listener, (const struct sockaddr *)&local,
            sizeof local) == -1) {
       perror("bind"); close(listener); exit(EXIT_FAILURE);
   }


                                                                           194/206
Réseau - sockets

Mode connecté : TCP
Côté serveur : listen

   int listen(int sock, int backlog);
   Après socket et bind, place la socket en écoute.

     • La socket devient passive : elle sert à accueillir les connexions.
     • backlog fixe une limite à la file des connexions en attente,
       éventuellement ajustée par le système.
     • Ce n’est pas le nombre maximal de clients déjà pris en charge.
     • listen n’attend pas l’arrivée d’un client.
     • Retour : 0 en cas de succès, -1 avec errno en cas d’erreur.




                                                                            195/206
Côté serveur : accept

   int accept(int sock, struct sockaddr *addr, socklen_t *len);


    • Sur une socket bloquante, attend si aucune connexion n’est en
      attente.
    • Retourne un nouveau descripteur ≥ 0 pour communiquer avec
      ce client, ou -1 avec errno en cas d’erreur.
    • La socket d’écoute reste ouverte pour les connexions suivantes.
    • addr reçoit l’adresse du client ; *len contient la capacité
      fournie, puis la taille de l’adresse retournée.

   Si l’adresse du client n’est pas utile
   int client = accept(listener, NULL, NULL);
   if (client == -1) { perror("accept"); /* traiter l’erreur */ }




                                                                      196/206
Côté client : résoudre un nom distant

   getaddrinfo remplace l’ancienne API gethostbyname : IPv4 et IPv6,
   avec le port, dans une liste d’adresses prêtes à l’emploi.

   Chercher les adresses d’un serveur distant
   /* <netdb.h> */
   struct addrinfo hints = {0}, *addresses;
   hints.ai_family = AF_UNSPEC; /* IPv4 ou IPv6 */
   hints.ai_socktype = SOCK_STREAM;
   int error = getaddrinfo("www.google.com", "443",
                           &hints, &addresses);
   if (error != 0) {
       fprintf(stderr, "%s\n", gai_strerror(error));
       exit(EXIT_FAILURE);
   }
   /* Utiliser la liste, puis freeaddrinfo(addresses). */



   La résolution ne crée pas de connexion. Le port est déjà dans l’ordre réseau.
   Sur le port 443, HTTPS nécessite ensuite TLS.


                                                                              197/206
Côté client : connect

   int connect(int sock, const struct sockaddr *server,
               socklen_t len);


     • Demande une connexion à l’adresse distante du serveur.
     • En général, pas de bind côté client : le système choisit
       l’adresse et le port locaux.
     • Sur une socket bloquante, attend le succès ou l’échec de la
       tentative ; le serveur peut ne pas encore avoir appelé accept.
     • Retour : 0 en cas de succès, -1 avec errno en cas d’erreur.

   Après succès, le client communique avec la même socket. Le
   serveur utilise celle renvoyée par accept.




                                                                        198/206
Essayer les adresses du serveur

   Suite de getaddrinfo : chaque adresse peut échouer.

   Garder la première connexion réussie
   int sock = -1;
   for (struct addrinfo *a = addresses; a; a = a->ai_next) {
       sock = socket(a->ai_family, a->ai_socktype, a->ai_protocol);
       if (sock == -1) continue;
       if (connect(sock, a->ai_addr, a->ai_addrlen) == 0)
           break;
       close(sock);
       sock = -1;
   }
   freeaddrinfo(addresses);
   if (sock == -1) {
       fprintf(stderr, "Connexion impossible\n");
       exit(EXIT_FAILURE);
   }
   /* Échanger avec sock, puis close(sock). */




                                                                      199/206
TCP : de la connexion aux échanges


                Client                                  Serveur
              socket()                                  socket()

                                                         bind()

                                                        listen()
                                    connexion
              connect()                                 accept()
                                                               nouvelle
                                                               socket
                                      octets
          read() / write()                         read() / write()

               close()                                   close()


   La socket d’écoute reste disponible pour un autre accept.




                                                                          200/206
TCP : lire et écrire un flux d’octets

   Sur la socket connectée, des deux côtés :
    ssize_t write(int sock, const void *buf, size_t size);
    ssize_t read(int sock, void *buf, size_t size);
    ssize_t send(int sock, const void *buf, size_t size,
                 int flags);
    ssize_t recv(int sock, void *buf, size_t size,
                 int flags);


     • Avec flags = 0, send/recv correspondent à write/read.
     • Retour : nombre d’octets transférés, ou -1 avec errno. Une
       lecture ou une écriture peut être partielle.
     • Pour une taille demandée non nulle, une lecture renvoie 0 quand
       le pair a terminé ses envois et que les données ont été lues.
     • Fermer la socket avec close après les échanges.

                                                                     201/206
TCP ne délimite pas les messages

   Un flux, pas une suite de messages
   Le client écrit Bonjour, puis !.
   Le serveur peut lire Bon, puis jour!, ou tout recevoir en une seule
   lecture.

    • L’application fixe son protocole : taille connue, séparateur ou
      longueur annoncée avant le contenu.
    • Il faut boucler pour transférer toute la quantité attendue, en
      traitant les erreurs et les interruptions (EINTR).
    • Une écriture réussie ne prouve pas que l’application distante a
      traité les données.
    • Écrire sur une connexion rompue peut provoquer SIGPIPE et
      une erreur EPIPE (voir la section sur les signaux).


                                                                         202/206
Réseau - sockets

Mode non connecté : UDP
UDP : envoyer un datagramme

   ssize_t sendto(int sock, const void *buf, size_t size,
                  int flags, const struct sockaddr *dest,
                  socklen_t len);


    • La socket est créée avec SOCK_DGRAM.
    • Chaque appel envoie un message à l’adresse dest, sans
      connexion préalable ; on utilise ici flags = 0.
    • Retour : nombre d’octets envoyés, ou -1 avec errno. Un
      message trop grand peut être refusé.
    • Le succès ne garantit pas la livraison au destinataire.
    • Sans bind préalable, le système attribue un port local lors du
      premier envoi.




                                                                       203/206
UDP : recevoir un datagramme

   ssize_t recvfrom(int sock, void *buf, size_t size,
                    int flags, struct sockaddr *src,
                    socklen_t *len);


   Recevoir le message et l’adresse de son émetteur
   struct sockaddr_storage peer;
   socklen_t len = sizeof peer;
   char buf[1024];
   ssize_t n = recvfrom(sock, buf, sizeof buf, 0,
                        (struct sockaddr *)&peer, &len);
   if (n == -1) { perror("recvfrom"); /* traiter l’erreur */ }



     • Appel bloquant par défaut ; réponse avec sendto et peer. Réinitialiser
       len à chaque appel.
     • Un datagramme par appel ; l’excédent est perdu si le tampon est trop
       petit. Aucun ’\0’ n’est ajouté.
     • n = 0 peut désigner un datagramme vide, pas une fin de connexion.

                                                                              204/206
UDP : un échange de messages


               Client                                  Serveur
             socket()                                  socket()

                                                        bind()
                                    requête
             sendto()                                 recvfrom()


                                    réponse
            recvfrom()                                 sendto()

              close()                                  close()


  Ni listen ni accept ; chaque flèche en pointillés représente un
  datagramme dont la livraison n’est pas garantie.




                                                                    205/206
Servir plusieurs clients TCP

     • Serveur séquentiel : accepte un client, traite sa demande, ferme
       la socket connectée, puis accepte le suivant.
     • Un thread par client :
         • le thread principal attend dans accept ;
         • il confie la nouvelle socket à un thread de service ;
         • il revient à accept pendant que le service s’exécute.
     • Pool de threads :
         • un nombre fixé de threads traite les connexions ;
         • le thread principal dépose les sockets acceptées dans une file ;
         • les threads de service les retirent : modèle
           producteur/consommateur.

   Chaque socket connectée doit être fermée après traitement. Un
   serveur peut aussi confier le service à des processus.


                                                                              206/206
