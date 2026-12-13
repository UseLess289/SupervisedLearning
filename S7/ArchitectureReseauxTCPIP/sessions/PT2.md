
> [!quote] YOU

utilises le skill teach pour que je puisse réviser la partie 2 du cours en vue d'un partiel. On veut donc réviser les protocoles IPV4, TTL, routage et VLSM, sous et sur addressage, ICMP et ipv6.

> [!abstract] PI

Session ouverte sur `S7/ArchitectureReseauxTCPIP/sessions/PT2.md` (md-log actif ✓). Avant de sonder la partie 2, je dois passer en revue la file FSRS : **24 blocs sont dus aujourd'hui** (2026-12-03), tous issus des parties 1 et 3. Je les re-quiz d'abord avec des formulations inédites, puis on attaque IPv4/TTL/routage/VLSM/ICMP/IPv6.

# Probe
## Sondage initial — révisions FSRS dues (avant tout nouveau contenu)

Commençons par les blocs dus. Indique ta confiance (sûr / hésitant / deviné) dans le champ note de chaque quiz.

> [!failure] Quiz — incorrect ✗
> Dans la pile TCP/IP, quelle unité de données (PDU) est produite par la couche Internet, et que transporte-t-elle ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : rôle de la couche Internet). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Un segment TCP, qui contient directement le message de l'application
> 2. Un datagramme IP, qui encapsule le segment de couche Transport avec son propre en-tête (adresses IP, TTL, protocole)
> 3. Une trame Ethernet, qui contient directement le datagramme IP sans en-tête intermédiaire
> 4. Un message applicatif, échangé tel quel de bout en bout
>
> Réponse choisie : 1. Un segment TCP, qui contient directement le message de l'application
> Résultat : incorrect ✗
> Bonne réponse : 2. Un datagramme IP, qui encapsule le segment de couche Transport avec son propre en-tête (adresses IP, TTL, protocole)
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 14–19 : la couche Internet (OSI 3, Réseau) a pour unité de données le datagramme IP, qui encapsule le segment de la couche Transport en ajoutant son propre en-tête (adresses IP source/destination, TTL, protocole, etc.). Le routage des paquets entre réseaux est précisément le rôle de cette couche, contrairement à la couche Liaison (2) limitée à un seul lien.
> ^quiz-4b6a83ac2cf7f8d8b482bc7fb3653f3d4a63d1e183f374276468b9e1a3ee92be

> [!success] Quiz — correct ✓
> Quelle couche du modèle OSI assure l'acheminement des paquets d'un réseau à un autre (le routage) ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : qui route entre les réseaux ?). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La couche Physique (1), qui transporte les signaux d'un réseau à l'autre
> 2. La couche Transport (4), grâce aux numéros de ports
> 3. La couche Liaison de données (2), grâce aux adresses MAC
> 4. La couche Réseau (3) / Internet du modèle TCP/IP, grâce aux adresses IP et aux tables de routage
>
> Réponse choisie : 4. La couche Réseau (3) / Internet du modèle TCP/IP, grâce aux adresses IP et aux tables de routage
> Résultat : correct ✓
> Bonne réponse : 4. La couche Réseau (3) / Internet du modèle TCP/IP, grâce aux adresses IP et aux tables de routage
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 16–17 : seule la couche Réseau (3) / Internet d'IP achemine les paquets d'un réseau à l'autre (routage via adresses IP et tables de routage). La couche Liaison (2) ne travaille que sur un lien direct (adresses MAC), le Transport (4) gère le bout en bout (ports, fiabilité), la Physique (1) transporte les signaux.
> ^quiz-18bab5fb16f6231a65c2082fcc1b00b97144c0d9123177c2add5557cfd23b2ae

> [!success] Quiz — correct ✓
> Lors de l'émission d'un message dans la pile TCP/IP, que fait chaque couche avec l'unité de données reçue de la couche supérieure ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : sens de l'encapsulation). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Chaque couche encapsule la PDU de la couche supérieure dans sa propre PDU, en ajoutant son en-tête
> 2. Les en-têtes sont retirés à chaque couche à l'émission, puis remis à la réception
> 3. Chaque couche découpe la PDU de la couche inférieure en morceaux plus petits
> 4. Chaque couche traduit la PDU de la couche supérieure dans un autre protocole
>
> Réponse choisie : 1. Chaque couche encapsule la PDU de la couche supérieure dans sa propre PDU, en ajoutant son en-tête
> Résultat : correct ✓
> Bonne réponse : 1. Chaque couche encapsule la PDU de la couche supérieure dans sa propre PDU, en ajoutant son en-tête
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 14–15 : l'encapsulation descend la pile : chaque couche prend la PDU de la couche supérieure et la place dans le champ données de sa propre PDU, en ajoutant son en-tête. De l'émetteur vers le récepteur : Message → Segment (TCP) → Datagramme IP → Trame. C'est l'inverse (décapsulation) à la réception.
> ^quiz-8529bcd612cbe539f4a32c2837ea6ebe1f28cfa750b71d6c638a2def5a9b5b01

> [!success] Quiz — correct ✓
> Quelle couche du modèle OSI prend en charge la communication de bout en bout entre deux processus (via les numéros de port) ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : couche Transport vs Réseau). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La couche Réseau (3) : acheminement de machine en machine via les adresses IP
> 2. La couche Liaison (2) : communication sur un lien direct via les adresses MAC
> 3. La couche Transport (4) : bout en bout entre processus, via les ports (TCP fiable, UDP non fiable)
> 4. La couche Application (7) : échange direct entre programmes distants
>
> Réponse choisie : 3. La couche Transport (4) : bout en bout entre processus, via les ports (TCP fiable, UDP non fiable)
> Résultat : correct ✓
> Bonne réponse : 3. La couche Transport (4) : bout en bout entre processus, via les ports (TCP fiable, UDP non fiable)
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 16–17 : la couche Transport (4) gère la communication de bout en bout entre processus (ports, fiabilité TCP ou non UDP), tandis que la couche Réseau (3) achemine les datagrammes de machine en machine à travers les réseaux intermédiaires. Un routeur n'agit qu'aux couches 1–3, jamais au niveau Transport.
> ^quiz-bc7099eaf0c73c3b21287349b92d27c62ed79e1c7f92c64f2bfa6f0e27c7108e

> [!success] Quiz — correct ✓
> Un routeur intermédiaire manipulant un datagramme IP monte jusqu'à quelle couche du modèle OSI ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : équipement intermédiaire). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Jusqu'à la couche Application (7), car il doit lire le contenu du message
> 2. Jusqu'à la couche Réseau (3) uniquement : il décapsule les trames et route les datagrammes IP
> 3. Jusqu'à la couche Transport (4), car il gère la fiabilité de bout en bout
> 4. Jusqu'à la couche Physique (1) uniquement, sans jamais lire les adresses IP
>
> Réponse choisie : 2. Jusqu'à la couche Réseau (3) uniquement : il décapsule les trames et route les datagrammes IP
> Résultat : correct ✓
> Bonne réponse : 2. Jusqu'à la couche Réseau (3) uniquement : il décapsule les trames et route les datagrammes IP
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 16–17 et 21–28 : un routeur (passerelle) fonctionne aux couches 1 à 3 : il reçoit une trame (2), décapsule le datagramme IP (3), consulte sa table de routage et ré-encapsule dans une nouvelle trame pour le lien suivant. Il ne monte jamais jusqu'aux couches Transport (4) et Application (7), qui sont de bout en bout entre les deux hôtes seulement.
> ^quiz-3923e643c8722c9ad7ad159ce0ba2ff68463c6d74cc4d7861c4f858b0c46b9a8

> [!success] Quiz — correct ✓
> Dans le modèle TCP/IP à 4 couches, la couche « Application » regroupe quelles couches du modèle OSI ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : correspondance OSI des 4 couches TCP/IP). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Uniquement la couche Application (7) d'OSI
> 2. Toutes les couches d'OSI, le modèle TCP/IP étant strictement équivalent
> 3. Les couches 4 (Transport) et 7 (Application) d'OSI
> 4. Les couches 5 (Session), 6 (Présentation) et 7 (Application) d'OSI
>
> Réponse choisie : 4. Les couches 5 (Session), 6 (Présentation) et 7 (Application) d'OSI
> Résultat : correct ✓
> Bonne réponse : 4. Les couches 5 (Session), 6 (Présentation) et 7 (Application) d'OSI
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 15 : la couche Application du modèle TCP/IP regroupe les couches OSI 7 (Application), 6 (Présentation) et 5 (Session). Le Transport TCP/IP = OSI 4, Internet = OSI 3, Accès au réseau = OSI 2+1.
> ^quiz-174909fde01727b40ec2c715499aaaeb5e35f946a1913846aede15abeae0ba92

> [!success] Quiz — correct ✓
> Quelle est la fonction principale de la couche Liaison de données (couche 2) du modèle OSI ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : rôle de la couche Liaison). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Le routage des paquets entre plusieurs réseaux via les adresses IP
> 2. L'échange de messages entre applications distantes
> 3. La délimitation des trames et le contrôle d'erreurs (FCS) sur un lien direct, avec les adresses MAC
> 4. La fiabilité de bout en bout et la reprise sur erreur entre deux hôtes
>
> Réponse choisie : 3. La délimitation des trames et le contrôle d'erreurs (FCS) sur un lien direct, avec les adresses MAC
> Résultat : correct ✓
> Bonne réponse : 3. La délimitation des trames et le contrôle d'erreurs (FCS) sur un lien direct, avec les adresses MAC
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 16–17 : la couche Liaison de données (2) assure la délimitation des trames et le contrôle d'erreurs sur un seul lien direct (FCS), en utilisant les adresses MAC. Elle ne voit jamais au-delà du lien local : pas de routage inter-réseaux, qui est le rôle de la couche 3.
> ^quiz-c1a40df26d234430e96906f23eaf7fb4192ecb3be19d8230511f7acafbdfc938

> [!success] Quiz — correct ✓
> Quelle est l'unité de données (PDU) de la couche « Accès au réseau » de la pile TCP/IP ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : PDU de la couche Accès au réseau). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La trame, transmise au final comme un train binaire sur le médium
> 2. Le message applicatif
> 3. Le segment TCP ou UDP
> 4. Le datagramme IP
>
> Réponse choisie : 1. La trame, transmise au final comme un train binaire sur le médium
> Résultat : correct ✓
> Bonne réponse : 1. La trame, transmise au final comme un train binaire sur le médium
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 15 : la couche Accès au réseau (OSI 2+1) a pour PDU la trame, qui est finalement transmise comme un train binaire sur le médium physique. Le datagramme IP y est encapsulé dans le champ données de la trame.
> ^quiz-08882672bb883661a69fdb6437bed278b52e0072e221f2f4ba77e16a2d10801e

> [!failure] Quiz — incorrect ✗
> Lors de la réception d'une trame, que fait chaque couche du modèle avec l'unité de données reçue de la couche inférieure ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : décapsulation à la réception). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Seule la couche Application lit les en-têtes des couches inférieures
> 2. Chaque couche retire son propre en-tête et passe le contenu à la couche supérieure
> 3. Chaque couche ajoute un nouvel en-tête à la PDU reçue
> 4. Les en-têtes restent intacts jusqu'à l'application, qui les lit tous
>
> Réponse choisie : 3. Chaque couche ajoute un nouvel en-tête à la PDU reçue
> Résultat : incorrect ✗
> Bonne réponse : 2. Chaque couche retire son propre en-tête et passe le contenu à la couche supérieure
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 14–15 : à la réception, chaque couche enlève son propre en-tête et remet la PDU restante à la couche supérieure (décapsulation) : la trame est ouverte (couche 2), le datagramme IP extrait (couche 3), le segment extrait (couche 4), puis livré à l'application.
> ^quiz-91352e53eb1383ab1641c30428cdbda36b2c95267fd758793376ce2a69995ed4

> [!success] Quiz — correct ✓
> Sur le chemin d'un datagramme IP de la source à la destination, quelles couches sont traitées par l'émetteur, les routeurs intermédiaires et le récepteur ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : qui fait quoi entre hôte et routeur). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. L'émetteur encapsule, chaque routeur décapsule jusqu'à la couche 3 puis ré-encapsule, et le récepteur décapsule entièrement
> 2. Tous les équipements, y compris les routeurs, montent jusqu'à la couche Application
> 3. Seul l'émetteur décapsule ; le récepteur reçoit la trame telle quelle
> 4. L'émetteur encapsule, le récepteur décapsule, et les routeurs intermédiaires ne font que transmettre les bits sans lire les en-têtes
>
> Réponse choisie : 1. L'émetteur encapsule, chaque routeur décapsule jusqu'à la couche 3 puis ré-encapsule, et le récepteur décapsule entièrement
> Résultat : correct ✓
> Bonne réponse : 1. L'émetteur encapsule, chaque routeur décapsule jusqu'à la couche 3 puis ré-encapsule, et le récepteur décapsule entièrement
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 16–17 et 21–28 : l'hôte émetteur encapsule jusqu'à la couche Physique ; chaque routeur intermédiaire ne monte qu'à la couche 3 (décapsule la trame, route le datagramme IP, ré-encapsule dans une nouvelle trame) ; l'hôte récepteur décapsule entièrement jusqu'à l'application. Les couches 4 et 7 ne sont jamais traitées par les routeurs.
> ^quiz-d4f7f16c9e67ebb9eea9cbca94bdd67b44137a045140b3244d7e0f6965283dfd

> [!success] Quiz — correct ✓
> En mode datagramme (commutation de paquets), comment chaque paquet est-il acheminé vers sa destination ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Révision FSRS (formulation inédite : propriétés du mode datagramme). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les paquets sont numérotés et reçus strictement dans l'ordre d'émission
> 2. Une ressource fixe est allouée à l'émetteur pendant toute la communication
> 3. Un circuit est d'abord réservé, puis tous les paquets suivent ce chemin fixe
> 4. Chaque paquet porte l'adresse de destination complète et est acheminé indépendamment, sans garantie d'ordre
>
> Réponse choisie : 4. Chaque paquet porte l'adresse de destination complète et est acheminé indépendamment, sans garantie d'ordre
> Résultat : correct ✓
> Bonne réponse : 4. Chaque paquet porte l'adresse de destination complète et est acheminé indépendamment, sans garantie d'ordre
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 29–32 : en mode datagramme (commutation de paquets), aucun circuit n'est établi : chaque paquet porte l'adresse complète de destination et est acheminé indépendamment, l'ordre d'arrivée n'est pas garanti, et les ressources des liens sont partagées à la demande.
> ^quiz-0b8b0309d2de68c63a7242693677e30b04411c6a7b1d2ed70ad3f53e8a54885e

> [!success] Quiz — correct ✓
> Quelles propriétés de débit et de latence la commutation de circuits garantit-elle pendant la communication ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Révision FSRS (formulation inédite : propriétés garanties en circuits). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Aucun débit garanti, les paquets pouvant être perdus sans signalement
> 2. Latence nulle car le chemin est direct entre les deux hôtes
> 3. Débit constant et latence prévisible pendant toute la durée de la communication
> 4. Débit variable selon la charge et latence imprévisible
>
> Réponse choisie : 3. Débit constant et latence prévisible pendant toute la durée de la communication
> Résultat : correct ✓
> Bonne réponse : 3. Débit constant et latence prévisible pendant toute la durée de la communication
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 30–31 : la commutation de circuits (mode connecté) réserve un chemin exclusif pendant tout le dialogue : débit constant et latence prévisible garantis, au prix d'une flexibilité réduite. En commutation de paquets, débit et latence varient selon la charge (ressources partagées).
> ^quiz-51a61848753b8728a9f8c8304c157277896283877365fbb0aeac6d6f1ba988ed

> [!success] Quiz — correct ✓
> Remets dans l'ordre les trois phases d'une communication en mode connecté (diap. 31).
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Révision FSRS (formulation inédite : les 3 phases du mode connecté, ordre à remettre). Utilise Ctrl+↑/Ctrl+↓ pour réordonner. Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. Établissement de la connexion : paquet d'appel de A vers B, acquittement de B
> 2. Libération de la connexion : paquet de libération, ressources rendues disponibles
> 3. Transfert des données : tous les paquets suivent le même chemin avec le numéro du circuit
>
> Réponse choisie : 1. Établissement de la connexion : paquet d'appel de A vers B, acquittement de B, 2. Transfert des données : tous les paquets suivent le même chemin avec le numéro du circuit, 3. Libération de la connexion : paquet de libération, ressources rendues disponibles
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Diap. 31 du cours, mode connecté : 1) Établissement de la connexion (paquet d'appel A→B, acquittement de B), 2) Transfert des données (tous les paquets suivent le même chemin, avec le numéro du circuit), 3) Libération de la connexion (paquet de libération, ressources rendues disponibles). Ordre correct : 1. Établissement de la connexion, 2. Transfert des données, 3. Libération de la connexion.
> ^quiz-371f2f70cd7c74420eaa330d84d324c3375efdc69015cbdfd539bd54b3f41b90

> [!success] Quiz — correct ✓
> Quel mode de commutation reste fonctionnel (avec réacheminement possible) lorsqu'un lien du réseau tombe en panne ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Révision FSRS (formulation inédite : résilience). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Aucun des deux : une panne de lien coupe toujours la communication
> 2. La commutation de circuits : le chemin exclusif est réparé automatiquement
> 3. La commutation de paquets : en cas de panne d'un lien, les paquets peuvent emprunter un autre chemin
> 4. Les deux modes sont également résilients face à une panne de lien
>
> Réponse choisie : 3. La commutation de paquets : en cas de panne d'un lien, les paquets peuvent emprunter un autre chemin
> Résultat : correct ✓
> Bonne réponse : 3. La commutation de paquets : en cas de panne d'un lien, les paquets peuvent emprunter un autre chemin
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 29–30 : la commutation de paquets est résiliente : si un lien tombe, les paquets sont réacheminés par d'autres chemins (ressources partagées, chemins multiples possibles). En commutation de circuits, la panne du chemin exclusif dedicated coupe la communication.
> ^quiz-bc5ef5ce52d2c00c4025ba150cc37e13db1ffc951ab5d8115369a2e648e23ea3

> [!warning] Quiz — indisponible
> Dans une trame Ethernet, quelle est la taille maximale du champ Données (MTU classique) ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Révision FSRS (formulation inédite : taille max des données). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Réponse : indisponible — quiz type "numeric" takes the correct value in numericAnswer, not correctAnswer
> ^quiz-0aca0b8644947d09fbfa5055fed9ed806f36fbb928cde73d9f9ab4f316a6140c

> [!failure] Quiz — incorrect ✗
> Dans une trame Ethernet, quelle est la taille maximale du champ Données (MTU classique), en octets ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Révision FSRS (formulation inédite : taille max des données, type numeric). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> il faut réserver 40 octets pour les headers
>
> Explication :
> Cours RE202, diap. 33 : dans une trame Ethernet, le champ Données fait au maximum 1500 octets (MTU classique d'Ethernet) ; le champ Len/Type vaut alors une longueur si ≤ 1500 (trame 802.3/LLC), ou un Ethertype si > 1500 (trame Ethernet II). Ne pas confondre la valeur du champ avec la taille maximale des données.
> ^quiz-d59e190ff84a5fb9096872344f382d8734645431605d929d940c9c9db54ee859

> [!success] Quiz — correct ✓
> Dans une trame Ethernet II, quelle valeur du champ Type indique que la trame transporte un paquet IPv6 ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Révision FSRS (formulation inédite : Ethertype IPv6). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 0x0806 (ARP)
> 2. 0x86DD (IPv6)
> 3. 0x0800 (IPv4)
> 4. 0x8035 (RARP)
>
> Réponse choisie : 2. 0x86DD (IPv6)
> Résultat : correct ✓
> Bonne réponse : 2. 0x86DD (IPv6)
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 33 : dans le champ Type d'une trame Ethernet II, 0x86DD = IPv6 (0x0800 = IPv4, 0x0806 = ARP, 0x8035 = RARP). La valeur 0x86DD = 34525 décimal > 1500, donc c'est bien un champ Type (Ethernet II) et non une longueur.
> ^quiz-348adba56f455b91157964386fe860a4a67450d398161783c7e6f9ae183f33f2

> [!success] Quiz — correct ✓
> Un lien tombe en panne entre deux routeurs. Dans quel type de routage les chemins sont-ils recalculés automatiquement pour continuer à acheminer le trafic ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Révision FSRS (formulation inédite : routage dynamique vs statique, scénario de panne). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les deux : une panne est toujours corrigée sans intervention
> 2. Aucun : il faut toujours reconfigurer manuellement
> 3. Routage statique : la route fixe reste utilisée même si le lien est en panne
> 4. Routage dynamique : les tables de routage se recalculent automatiquement après la panne
>
> Réponse choisie : 4. Routage dynamique : les tables de routage se recalculent automatiquement après la panne
> Résultat : correct ✓
> Bonne réponse : 4. Routage dynamique : les tables de routage se recalculent automatiquement après la panne
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 34 : en routage dynamique, les routes s'adaptent automatiquement aux changements de topologie (panne d'un lien comprise) via les protocoles de routage ; en routage statique, les routes configurées manuellement restent fixes et une panne peut rendre une destination injoignable jusqu'à reconfiguration.
> ^quiz-7f205ee81f7a6c44bdf18549d98136be46cb1a2364dd7805e04cc63f4ba771a7

> [!success] Quiz — correct ✓
> Combien d'adresses hôtes utilisables comporte le réseau 192.168.10.0/25 ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Révision FSRS (type numeric, préfixe /25 inédit). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 39–40 : /25 laisse 32 − 25 = 7 bits d'hôte → 2^7 = 128 adresses au total, moins l'adresse réseau (bits hôte à 0) et le broadcast (bits hôte à 1) → 126 hôtes utilisables. Masque : 255.255.255.128.
> ^quiz-a90ad30d1d6354d6952eb8d2b3bd7daefe246614ddc1975b2e0471a125b8d702

> [!success] Quiz — correct ✓
> Pour le réseau 10.50.0.0/19, quelle est l'adresse de diffusion (broadcast) ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Révision FSRS (formulation inédite : broadcast de /19). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 10.50.31.255
> 2. 10.50.32.0
> 3. 10.50.63.255
> 4. 10.50.255.255
>
> Réponse choisie : 1. 10.50.31.255
> Résultat : correct ✓
> Bonne réponse : 1. 10.50.31.255
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 39–40 : /19 = masque 255.255.224.0, soit 13 bits d'hôte. Le broadcast s'obtient en mettant tous les bits hôte à 1 : 10.50.31.255 (les 3 derniers octets : 224.0 → bits hôte du 3e octet = 5 bits à 1 = 31, 4e octet = 255).
> ^quiz-4407f4094d2dd5f0d34c61f761b6253700245402cd557c2b7070de379e1de809

> [!success] Quiz — correct ✓
> Dans un paquet ARP destiné à Ethernet/IPv4 (diap. 51–52), quelle est la valeur du champ PLEN (longueur de l'adresse de protocole, en octets) ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Révision FSRS (formulation inédite : champ PLEN). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. PLEN = 8 octets
> 2. PLEN = 6 octets
> 3. PLEN = 2 octets
> 4. PLEN = 4 octets
>
> Réponse choisie : 4. PLEN = 4 octets
> Résultat : correct ✓
> Bonne réponse : 4. PLEN = 4 octets
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 51–52 : dans un paquet ARP pour Ethernet/IPv4, PLEN = longueur de l'adresse de protocole en octets = 4 (IPv4 = 32 bits = 4 octets), et HLEN = 6 (MAC = 48 bits = 6 octets). Hardware Type = 1 (Ethernet), Protocol Type = 0x0800 (IP).
> ^quiz-acec8385df283dc2da4ce7a32f2ccb7f7b9c9b261782c8c25900a882f1f12a2b

> [!success] Quiz — correct ✓
> Dans TCP, quel est le rôle essentiel du handshake à 3 messages (SYN / SYN-ACK / ACK) ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Révision FSRS (formulation inédite : rôle du handshake). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. À chiffrer les données de la connexion
> 2. À réserver un circuit dédié comme en commutation de circuits
> 3. À établir la connexion et synchroniser les numéros de séquence initiaux des deux côtés
> 4. À négocier la taille maximale de segment (MSS) uniquement
>
> Réponse choisie : 3. À établir la connexion et synchroniser les numéros de séquence initiaux des deux côtés
> Résultat : correct ✓
> Bonne réponse : 3. À établir la connexion et synchroniser les numéros de séquence initiaux des deux côtés
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 3, diap. 11–16 : le handshake TCP à 3 messages (SYN, SYN-ACK, ACK) établit la connexion et permet aux deux côtés de synchroniser leurs numéros de séquence initiaux (ISN), choisis non nuls et aléatoirement pour éviter la confusion avec d'anciens segments retardés du même couple de ports.
> ^quiz-314aabc7f8672813436a4647858e2b6560c86b647895951f93afcab5be7c4e7f

> [!success] Quiz — correct ✓
> Dans un segment TCP, que signifie précisément le numéro d'acquittement (ACK) envoyé par le récepteur ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Révision FSRS (formulation inédite : signification de l'ACK). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Le numéro du prochain octet attendu (tous les octets précédents sont acquittés)
> 2. Le numéro de séquence initial choisi par l'émetteur
> 3. Le numéro du dernier octet reçu avec succès
> 4. Le nombre total d'octets restant à envoyer
>
> Réponse choisie : 1. Le numéro du prochain octet attendu (tous les octets précédents sont acquittés)
> Résultat : correct ✓
> Bonne réponse : 1. Le numéro du prochain octet attendu (tous les octets précédents sont acquittés)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 3, diap. 11–16 et 21–22 : le numéro d'acquittement (ACK) indique le prochain octet attendu, c'est-à-dire qu'il acquitte tous les octets de numéro strictement inférieur. Ex. : ACK = 1001 signifie que les octets 1 à 1000 ont bien été reçus.
> ^quiz-8d8f9edc63f6881ac28920d40b8bd76bd7fb30fc81c528d5eeb5016380332874

> [!success] Quiz — correct ✓
> Une connexion TCP utilise une fenêtre de 20 000 octets avec un RTT de 50 ms. Quel est le débit utile maximal théorique, en bit/s ?
> Concept du syllabus : TCP : fenêtrage et contrôle de flux
>
> Contexte :
> Révision FSRS (formulation inédite : calcul de débit utile, nouvelles valeurs). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier en bit/s.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> on fait 20000*8/RTT
>
> Explication :
> Cours RE202, partie 3, diap. 17–20 : le débit utile maximal = taille de la fenêtre × 8 bits / RTT. Ici : fenêtre de 20 000 octets = 160 000 bits, RTT = 0,05 s → 160 000 / 0,05 = 3 200 000 bit/s = 3,2 Mbit/s. Attention aux unités : convertir les octets en bits (×8) et le RTT en secondes.
> ^quiz-003b4a8e74f087c617af370589a1a7b99065e434e7af2b1382be6b853aefcf40

> [!abstract] PI

Relectures FSRS terminées. Maintenant le sondage sur la partie 2. Je m'appuie d'abord sur les sources du cours.

> [!abstract] PI

Sources partie 2 bien identifiées (diap. 3–47 + IPv6). Je consulte l'index des quiz antérieurs pour chaque concept de la partie 2 avant de sonder.

> [!abstract] PI

Aucun quiz antérieur indexé sur la partie 2. Début du sondage diagnostique.

## Sondage initial

> [!success] Quiz — correct ✓
> Quelle est la nature du service offert par le protocole IP (partie 2, diap. 3–4 du cours) ?
> Concept du syllabus : Service IP et datagramme IPv4
>
> Contexte :
> Sondage diagnostique (concept fragile, jamais quizé). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Connexion établie préalablement garantissant la fiabilité
> 2. Service « au mieux » (Best Effort) : aucune garantie contre perte, duplication ou désordre, destruction possible par les routeurs
> 3. Garantie de livraison dans l'ordre de tous les datagrammes
> 4. Garantie de livraison mais sans garantie d'ordre
>
> Réponse choisie : 2. Service « au mieux » (Best Effort) : aucune garantie contre perte, duplication ou désordre, destruction possible par les routeurs
> Résultat : correct ✓
> Bonne réponse : 2. Service « au mieux » (Best Effort) : aucune garantie contre perte, duplication ou désordre, destruction possible par les routeurs
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diap. 3–4 : le service IP est dit « Best Effort » (au mieux) : aucune garantie contre la perte, la duplication ou le désordre des datagrammes, et les routeurs peuvent les détruire (destination injoignable, firewall, congestion). Seules des fonctionnalités optionnelles s'ajoutent : limitation de durée de vie (TTL), fragmentation/réassemblage, routage. La fiabilité éventuelle est laissée aux couches supérieures (TCP).
> ^quiz-8a3828f27c8766dd74068ed9bf3a049c4514d1b99aa5b51c7c4cf5f29f8bd33b

> [!failure] Quiz — incorrect ✗
> Dans un datagramme IPv4, qui décrète le champ TTL, et que se passe-t-il quand il atteint 0 ?
> Concept du syllabus : Service IP et datagramme IPv4
>
> Contexte :
> Sondage diagnostique (champ TTL, diap. 11–12). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Décrémenté uniquement par le routeur final, juste avant la livraison
> 2. Incrémenté à chaque saut pour compter le nombre de routeurs traversés
> 3. Jamais décrémenté : il sert uniquement à horodater le datagramme
> 4. Décrémenté par chaque équipement de niveau 3 (routeur) traversé ; si TTL = 0, le datagramme est détruit et un ICMP peut être envoyé à l'émetteur
>
> Réponse choisie : 2. Incrémenté à chaque saut pour compter le nombre de routeurs traversés
> Résultat : incorrect ✗
> Bonne réponse : 4. Décrémenté par chaque équipement de niveau 3 (routeur) traversé ; si TTL = 0, le datagramme est détruit et un ICMP peut être envoyé à l'émetteur
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 11–12 : le champ TTL (Time To Live) est codé sur 8 bits (max 255), initialisé par l'émetteur, décrémenté par chaque équipement de niveau 3 (routeur) traitant le datagramme (de 1 ou de la durée estimée du traitement). Si TTL atteint 0, le datagramme est détruit et un message d'erreur ICMP peut être envoyé à l'émetteur. Cela évite les datagrammes errants qui encombreraient le réseau.
> ^quiz-bb373b611321eaf5eaaa1b9315a978909ae5e67bc0f0041a5dda2d45b465a47b

> [!success] Quiz — correct ✓
> Dans l'en-tête d'un datagramme IPv4 (diap. 7–10), à quoi sert le champ « Protocol » ?
> Concept du syllabus : Service IP et datagramme IPv4
>
> Contexte :
> Sondage diagnostique (structure de l'en-tête, diap. 7–10). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Protocol indique le protocole de couche supérieure dont les données sont transportées (ex. 1 = ICMP, 6 = TCP, 17 = UDP)
> 2. Protocol indique le numéro de port de l'application destinataire
> 3. Protocol indique la version du protocole IP utilisée
> 4. Protocol contient le numéro de séquence du datagramme dans le message
>
> Réponse choisie : 1. Protocol indique le protocole de couche supérieure dont les données sont transportées (ex. 1 = ICMP, 6 = TCP, 17 = UDP)
> Résultat : correct ✓
> Bonne réponse : 1. Protocol indique le protocole de couche supérieure dont les données sont transportées (ex. 1 = ICMP, 6 = TCP, 17 = UDP)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 7–10 : l'en-tête IPv4 fait au minimum 20 octets (IHL ≥ 5, en mots de 32 bits) + 0 à 40 octets d'options. Le champ Protocol indique le protocole de couche supérieure contenu dans les données (1 = ICMP, 6 = TCP, 17 = UDP). Version = 4 sur 4 bits. Le checksum ne couvre que l'en-tête.
> ^quiz-a221084e72e83fb44bc55f37d076811b12ee3e575679d5ac176b49364d278c25

> [!failure] Quiz — incorrect ✗
> Lorsqu'un routeur consulte sa table de routage pour un datagramme reçu (diap. 19), dans quel ordre parcourt-il les lignes, et quelle correspondance applique-t-il ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Sondage diagnostique (concept non vu, diap. 19 : algorithme de routage). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Par ordre croissant de masque, et la première correspondance est appliquée
> 2. Par ordre décroissant de masque (plus long préfixe d'abord) : la première ligne où IPdest & mask == Destination est appliquée
> 3. Seule la route par défaut est consultée, les autres lignes étant ignorées
> 4. La table est parcourue au hasard jusqu'à trouver une correspondance
>
> Réponse choisie : 1. Par ordre croissant de masque, et la première correspondance est appliquée
> Résultat : incorrect ✗
> Bonne réponse : 2. Par ordre décroissant de masque (plus long préfixe d'abord) : la première ligne où IPdest & mask == Destination est appliquée
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 19 : le routeur parcourt sa table de routage par ordre décroissant de masque (du plus spécifique au plus général) et applique la première ligne où IPdest & mask == Destination. Si aucune règle ne correspond et qu'une route par défaut existe (masque de taille 0), elle est appliquée ; sinon un message ICMP est envoyé à l'émetteur.
> ^quiz-f153dd88ef4f70e94d186ee6ee40ae237a1f44d819d1b478be73878190568ac1

> [!success] Quiz — correct ✓
> Le réseau de classe B 130.5.0.0 est découpé en sous-réseaux de masque /24. Combien de sous-réseaux obtient-on ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Sondage diagnostique (calcul VLSM, diap. 20, nouvelles valeurs). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : hésitant
>
> Note :
> on passe de /16 à /24 donc 8 bits sont résérvés aux sous réseaux soit 2^8 sous réseaux possibles
>
> Explication :
> Cours RE202, partie 2, diap. 20 : le réseau 130.5.0.0 est de classe B (/16). Découpé en sous-réseaux /24, on obtient 2^(24−16) = 256 sous-réseaux, chacun de 2^(32−24)−2 = 254 machines. Le masque de sous-réseau est 255.255.255.0.
> ^quiz-c182f147f2cdbef2e6bb31359a3c4a569b8fa8ee8f216b3b8c28ee9e80bd6d7c

> [!success] Quiz — correct ✓
> Qu'est-ce que le « sur-adressage » (diap. 22 du cours, RFC 1518/1519) ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Sondage diagnostique (sur-adressage / CIDR, diap. 22). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La traduction d'adresses IPv4 en adresses IPv6
> 2. L'attribution d'une adresse privée à chaque hôte du réseau
> 3. L'agrégation de plusieurs réseaux de classe standard en un seul préfixe plus court (technique CIDR)
> 4. Le découpage d'un réseau en sous-réseaux de même taille (masque fixe)
>
> Réponse choisie : 3. L'agrégation de plusieurs réseaux de classe standard en un seul préfixe plus court (technique CIDR)
> Résultat : correct ✓
> Bonne réponse : 3. L'agrégation de plusieurs réseaux de classe standard en un seul préfixe plus court (technique CIDR)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 22 : le sur-adressage [RFC 1518, RFC 1519] agrège des réseaux de classe standard — c'est la technique CIDR (Classless Inter-Domain Routing). Exemple du cours : 11.0.0.0/8 découpé en 11.1.0.0/16, puis en /19, /24, /27. Il permet de masquer les informations de routage entre groupes de sous-réseaux et de réduire la taille des tables de routage des passerelles (diap. 16).
> ^quiz-71f7b90f72fa805d1211f301d19646bab5b3c6f6e0b6a363161e4400260d635f

> [!success] Quiz — correct ✓
> Quel est le rôle du protocole ICMP dans la couche réseau (diap. 36) ?
> Concept du syllabus : Protocole ICMP, erreurs et outils ping/traceroute
>
> Contexte :
> Sondage diagnostique (concept non vu, diap. 36–42). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Un protocole de transport fiable qui garantit la livraison des paquets IP
> 2. Un protocole de routage qui construit les tables des routeurs
> 3. Un protocole de contrôle encapsulé dans IP (Protocol=1) pour les rapports d'erreurs et demandes d'informations (ex. écho de ping)
> 4. Un mécanisme de chiffrement optionnel du datagramme IP
>
> Réponse choisie : 3. Un protocole de contrôle encapsulé dans IP (Protocol=1) pour les rapports d'erreurs et demandes d'informations (ex. écho de ping)
> Résultat : correct ✓
> Bonne réponse : 3. Un protocole de contrôle encapsulé dans IP (Protocol=1) pour les rapports d'erreurs et demandes d'informations (ex. écho de ping)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 36–42 : ICMP (Protocol = 1 dans l'en-tête IP) sert à la supervision d'IP : rapports d'erreurs (ex. type 3 Destination Unreachable, type 11 Time Exceeded) et demandes d'informations (ex. type 8 Echo Request / type 0 Echo Reply utilisées par ping). Un message ICMP d'erreur contient l'en-tête IP + les 64 premiers bits du datagramme d'origine. Type 11 code 0 = TTL expiré en transit (utilisé par traceroute), code 1 = délai de réassemblage de fragments expiré.
> ^quiz-44955cdd2a904d92095a16906575e15d818a941dca7bcc8a69f4029cebcfcd02

> [!question] Quiz — Je ne sais pas
> Quel message ICMP (type et code) traceroute utilise-t-il pour découvrir les routeurs successifs entre deux hôtes ?
> Concept du syllabus : Protocole ICMP, erreurs et outils ping/traceroute
>
> Contexte :
> Sondage diagnostique (traceroute, diap. 41–42 : type 11 code 0). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Type 11 (Time Exceeded), code 0 « time to live exceeded in transit »
> 2. Type 8 (Echo Request) avec un TTL croissant
> 3. Type 3 (Destination Unreachable), code 0 « network unreachable »
> 4. Type 5 (Redirect) émis par chaque routeur traversé
>
> Réponse : Je ne sais pas (aucune tentative)
> Bonne réponse : 1. Type 11 (Time Exceeded), code 0 « time to live exceeded in transit »
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diap. 41–42 : traceroute exploite le message ICMP de type 11 (Time Exceeded), code 0 « time to live exceeded in transit » : il envoie des datagrammes avec des TTL croissants (1, 2, 3, …) ; chaque routeur qui détruit le datagramme (TTL arrivé à 0) renvoie ce message ICMP, révélant ainsi l'adresse du routeur. Le code 1 (fragment reassembly time exceeded) est émis par un hôte qui n'a pas pu réassembler les fragments à temps.
> ^quiz-466f20debd2a3a4d915b205edfc247a4a3e60cb7e117766ac52e72971fcaee76

> [!success] Quiz — correct ✓
> Quelle est la taille d'une adresse IPv6, et sous quelle notation est-elle exprimée ?
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Sondage diagnostique (concept non vu, diapositives IPv6). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 32 bits
> 2. 256 bits
> 3. 64 bits
> 4. 128 bits (16 octets), notés en hexadécimal par mots de 16 bits
>
> Réponse choisie : 4. 128 bits (16 octets), notés en hexadécimal par mots de 16 bits
> Résultat : correct ✓
> Bonne réponse : 4. 128 bits (16 octets), notés en hexadécimal par mots de 16 bits
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diapositive « Adresse IPv6 » : une adresse IPv6 fait 128 bits (16 octets), notée en hexadécimal par mots de 16 bits séparés par « : », avec compression possible des zéros consécutifs par « :: » (ex. 1234:5678:0:0ABC:00F0::9876/64). IPv4 n'en fait que 32 bits. Types d'adresses unicast : loopback ::1/128, indéterminée ::/128, lien-local FE80::/10, locales uniques FC00::/7, globales ; multicast FF00::/8.
> ^quiz-82ffe535f3f2c488b29429a7c4acd32e7765221c7049f0b8f45db263d677d7b0

> [!success] Quiz — correct ✓
> En IPv6, quel protocole remplace ARP pour résoudre l'adresse de niveau 2 d'un voisin sur le même support, et sur quelle base fonctionne-t-il ?
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Sondage diagnostique (ND vs ARP, diap. 49 et diapositive Neighbor Discovery). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. DHCPv6 remplace ARP et configure tout, y compris les routeurs
> 2. ND (Neighbor Discovery), basé sur ICMPv6, qui regroupe résolution d'adresse de niveau 2, découverte de routeurs/préfixes et autoconfiguration
> 3. RARP, comme en IPv4
> 4. ARP est conservé tel quel en IPv6
>
> Réponse choisie : 2. ND (Neighbor Discovery), basé sur ICMPv6, qui regroupe résolution d'adresse de niveau 2, découverte de routeurs/préfixes et autoconfiguration
> Résultat : correct ✓
> Bonne réponse : 2. ND (Neighbor Discovery), basé sur ICMPv6, qui regroupe résolution d'adresse de niveau 2, découverte de routeurs/préfixes et autoconfiguration
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diapositive « IPv6 : Neighbor Discovery » (et diap. 49) : en IPv6, le protocole ND (Neighbor Discovery), basé sur ICMPv6, regroupe les fonctions d'ARP et d'ICMPv4 : localiser les routeurs, découvrir les préfixes et paramètres du réseau (MTU, Max Hop Limit), détecter les adresses dupliquées, détecter les voisins inaccessibles, résoudre l'adresse de niveau 2 (MAC) à partir de l'adresse IPv6, configurer automatiquement l'adresse IPv6 (autoconfiguration), indiquer un meilleur chemin.
> ^quiz-43b77728226e9a9ac294cf47f1c9c9ff7fc7c507b7cacb6c03fdd07be42a1d30

> [!failure] Quiz — incorrect ✗
> Dans l'en-tête d'un fragment IP, en quelle unité le champ Offset (13 bits) exprime-t-il la position du fragment dans le datagramme complet ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Sondage diagnostique (concept fragile, diap. 13–14 : unité de l'Offset). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. En bits
> 2. En nombre de fragments déjà reçus
> 3. En octets
> 4. En multiples de 8 octets
>
> Réponse choisie : 1. En bits
> Résultat : incorrect ✗
> Bonne réponse : 4. En multiples de 8 octets
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 9 et 13–14 : le champ Offset (13 bits) du datagramme IP donne la position du premier octet de données de ce fragment dans le datagramme complet, exprimée en multiples de 8 octets (et non en octets ni en bits). C'est pourquoi la taille des données de chaque fragment est un multiple de 8 octets, sauf le dernier. Les fragments sont identifiés par la combinaison Protocol + Source + Destination + Identification ; MF=1 signale un fragment suivant ; le réassemblage n'est fait que par le destinataire final, dans un délai limité.
> ^quiz-c94a9a6e89a96a42cfc9ed9803e8525e7cd22adf70bbf681e2cc12ed1704f705

> [!failure] Quiz — incorrect ✗
> Un fragment IP transporte des données qui commencent à l'octet 2040 du datagramme complet. Quelle est la valeur du champ Offset (13 bits) de ce fragment ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Sondage diagnostique (calcul d'Offset, diap. 9/14, valeurs inédites). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> on prend le log(2040) = 10.9 soit 11
>
> Explication :
> Cours RE202, partie 2, diap. 9 et 14 : l'Offset s'exprime en multiples de 8 octets. Un fragment dont les données commencent à l'octet 2040 du datagramme complet a donc Offset = 2040 / 8 = 255. (Rappel : la taille des données de chaque fragment est un multiple de 8 octets, sauf le dernier, ce qui rend cette division exacte.)
> ^quiz-1c2d5090aa3e6c3c989762ea033299fcccd1f0491d25b12369d1363e0366ebf2

> [!success] Quiz — correct ✓
> Dans l'en-tête du datagramme IPv6 (40 octets fixes), quel champ joue le rôle du TTL d'IPv4 ?
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Sondage diagnostique (datagramme IPv6 : rôle de Hop Limit). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Le Hop Limit n'existe pas en IPv6, remplacé par le Flow Label
> 2. Le Hop Limit indique le nombre total de fragments autorisés
> 3. Le Hop Limit d'IPv6 joue le même rôle que le TTL d'IPv4 : décrémenté à chaque routeur, destruction si 0
> 4. Le Hop Limit sert à chiffrer le paquet au niveau réseau
>
> Réponse choisie : 3. Le Hop Limit d'IPv6 joue le même rôle que le TTL d'IPv4 : décrémenté à chaque routeur, destruction si 0
> Résultat : correct ✓
> Bonne réponse : 3. Le Hop Limit d'IPv6 joue le même rôle que le TTL d'IPv4 : décrémenté à chaque routeur, destruction si 0
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diapositive « Datagramme IPv6 » : l'en-tête IPv6 fait 40 octets fixes (contre 20 minimum en IPv4) : Version (4 bits), Traffic Class (8 bits), Flow Label (20 bits), Payload Length (16 bits), Next Header (8 bits), Hop Limit (8 bits), puis adresses source et destination de 128 bits. Le Hop Limit joue le même rôle que le TTL d'IPv4 : décrémenté à chaque saut, datagramme détruit s'il atteint 0.
> ^quiz-d8b849d7cff80c97521e2569ad86694e47a51d479f56b7f6cce6d9bb2a70b65a

> [!abstract] PI

Sondage bien avancé. Avant le plan, deux questions : ton objectif précis, puis un contrôle de raisonnement sur ta confusion TTL/Offset.

> [!question] Question
> Quel est ton objectif précis pour cette révision de la partie 2 en vue du partiel ?
>
> Tu as dit réviser la partie 2 (IPv4, TTL, routage, VLSM, sous/sur-adressage, ICMP, IPv6) en vue d'un partiel. Que vise exactement le partiel : calculs d'adressage (VLSM, masques, broadcast), mécanismes (TTL, fragmentation, ICMP/ping/traceroute), structure des datagrammes, ou un mélange ? Y a-t-il un type d'exercice qui te fait le plus peur ?

> [!example] Answer
> ca portte surtout sur la structure et le contenu des datagrammes, calculs d'adressages et la construction de sous réseaux et sur réseaux selon des contraintes (cf feuilles de td à la fin du PDF)

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Explique-moi avec tes propres mots pourquoi le champ TTL d'un datagramme IP est décrémenté (et non incrémenté) à chaque routeur traversé, et à quoi sert concrètement ce mécanisme dans le réseau. Que se passe-t-il si un datagramme boucle indéfiniment entre des routeurs ?
>
> Concept : Service IP et datagramme IPv4
>
> Contexte :
> Contrôle de raisonnement après le sondage (tu as répondu que le TTL est « incrémenté à chaque saut »). Explique en quelques phrases.
>
> Réponse : je pense avoir compris ma confusion : le TTL fixe le nombre de routeurs que le paquets peut traverser afin de détruire les paquets perdus par exemple. Si un paquet boucle, son TTL vaudra 0 à un moment donné et il sera détruit.

> [!abstract] PI

## Sondage avancé
Pas de sondage avancé nécessaire : les sources du cours couvrent directement les 5 concepts visés, et le sondage initial a déjà caractérisé les deux misconceptions (TTL « incrémenté », ordre croissant des masques) plus la confusion d'unité sur l'Offset.

## Objectif de l’apprenant
Partiel portant surtout sur : **structure et contenu des datagrammes**, **calculs d'adressage**, et **construction de sous-réseaux / sur-réseaux sous contraintes** (type feuilles de TD en fin de PDF).

## Vérification du raisonnement
Ta réponse sur le TTL est correcte et auto-corrigée : le TTL borne le nombre de sauts, un datagramme en boucle atteint TTL = 0 et est détruit (avec ICMP éventuel vers l'émetteur). La confusion « incrémenté/décrémenté » est levée.

---

# Plan

## Approche
On reconstruit la partie 2 en partant des vérités de base du service IP (Best Effort, structure de l'en-tête), puis on dérive chaque mécanisme : le **TTL** comme garde-fou contre les boucles (décrément à chaque saut — on ancre la correction vue au sondage), le **routage saut par saut** avec parcours de la table **par masque décroissant** (longest prefix match — deuxième correction du sondage), la **fragmentation** (Offset en multiples de 8 octets, DF/MF, réassemblage chez le destinataire) avec un exercice de calcul façon TD, puis le **sous-adressage/VLSM/sur-adressage CIDR** avec des constructions de réseaux sous contraintes (le cœur du partiel), **ICMP** (types/codes, ping, traceroute, PMTU) et enfin **IPv6** (adressage 128 bits, en-tête 40 octets, Hop Limit, ND). Chaque nœud se termine par un quiz de vérification.

## Carte de dépendances

```mermaid
graph TD
    A["Service IP Best Effort<br/>+ en-tête datagramme IPv4"] --> B["TTL : décrément/saut,<br/>destruction à 0 + ICMP"]
    A --> C["Routage saut par saut :<br/>table par masque décroissant,<br/>route par défaut"]
    A --> D["Fragmentation : MTU, Offset×8,<br/>MF/DF, réassemblage final"]
    C --> E["Sous-adressage : masque<br/>réseau/sous-réseau/hôte"]
    E --> F["VLSM : masques variables<br/>+ Sur-adressage CIDR<br/>(calculs sous contraintes)"]
    B --> G["ICMP : types 3/11, ping 8/0,<br/>traceroute 11/0, PMTU 3/4"]
    A --> H["IPv6 : 128 bits, en-tête 40 o,<br/>Hop Limit, ND (ICMPv6)"]
```

**Concepts du syllabus couverts** : Service IP et datagramme IPv4 · Fragmentation et réassemblage des datagrammes IP · Sous-adressage, VLSM et agrégation de routes · Protocole ICMP, erreurs et outils ping/traceroute · IPv6 : adresses, datagramme et Neighbor Discovery. (Les « Options IPv4 » sont aussi en partie 2 mais hors de ta demande — on y reviendra si tu veux.)

Le plan te convient-il ?

> [!quote] YOU

oui

> [!success] Quiz — correct ✓
> Quelle garantie de livraison le protocole IP offre-t-il à l'émetteur d'un datagramme ?
> Concept du syllabus : Service IP et datagramme IPv4
>
> Contexte :
> Vérification du nœud 1 (service IP, diap. 3–6). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Un service sans connexion « au mieux » (Best Effort) : perte, duplication, désordre possibles, destruction possible par les routeurs
> 2. Un service garanti en ordre mais pas en livraison
> 3. Un service connecté fiable, comme un appel téléphonique
> 4. Un service chiffré et authentifié de bout en bout
>
> Réponse choisie : 1. Un service sans connexion « au mieux » (Best Effort) : perte, duplication, désordre possibles, destruction possible par les routeurs
> Résultat : correct ✓
> Bonne réponse : 1. Un service sans connexion « au mieux » (Best Effort) : perte, duplication, désordre possibles, destruction possible par les routeurs
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 3–4 : IP est un service « au mieux » (Best Effort), sans connexion : pas de garantie contre perte, duplication, désordre ; les routeurs peuvent détruire les datagrammes (injoignable, firewall, congestion). Les seules « sécurités » intégrées sont le TTL (limitation de durée de vie) et la fragmentation adaptée aux MTU. La fiabilité, si besoin, est du ressort de TCP (couche supérieure).
> ^quiz-240538bd266b937df750506d61a60373f34e2dcee30aa19438b24b70e978b2bc

> [!abstract] PI

# Enseignement

## Nœud 1 — Service IP et datagramme IPv4
### Motivation
Toute la partie 2 décrit un seul objet : le datagramme IP. Avant ses mécanismes (TTL, fragmentation, routage), il faut ancrer ce qu'est le service IP et lire son en-tête.

### Établissement
Vérité de base (diap. 3–4) : **IP est un service sans connexion, « au mieux » (Best Effort)** — aucune garantie contre perte, duplication, désordre ; les routeurs peuvent détruire un datagramme (destination injoignable, politique firewall, congestion). Conséquence : IP embarque deux mécanismes de « sécurité » minimaux — le **TTL** (anti-boucle) et la **fragmentation** (adaptation aux MTU) — et délègue la fiabilité aux couches supérieures (TCP).

L'en-tête IPv4 (diap. 7–10) fait **20 octets minimum** (IHL ≥ 5, en mots de 32 bits), + 0 à 40 octets d'options. Champs clés : Version = 4 (4 bits) ; IHL ; Total Length ; Identification ; Flags (DF, MF) ; Offset ; **TTL** ; **Protocol** (protocole de couche supérieure : 1 = ICMP, 6 = TCP, 17 = UDP) ; **Header Checksum — ne couvre que l'en-tête** ; adresses source/destination sur 32 bits.

### Lien
Ce nœud fonde tous les suivants : TTL (nœud 2) est un champ de cet en-tête ; la fragmentation (nœud 4) joue sur Flags/Offset/Identification ; le routage (nœud 3) se fait sur l'adresse de destination.

### Vérification

> [!success] Quiz — correct ✓
> En IPv4, le champ Header Checksum de l'en-tête couvre quelle partie du datagramme ?
> Concept du syllabus : Service IP et datagramme IPv4
>
> Contexte :
> Vérification du nœud 1 (en-tête, diap. 7–10). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Sur tout le datagramme, données comprises
> 2. Sur l'en-tête IP uniquement
> 3. Sur les données uniquement
> 4. Il n'y a pas de checksum en IPv4
>
> Réponse choisie : 2. Sur l'en-tête IP uniquement
> Résultat : correct ✓
> Bonne réponse : 2. Sur l'en-tête IP uniquement
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 7–10 : le champ Header Checksum de l'en-tête IPv4 ne porte que sur l'en-tête (20–60 octets), pas sur les données — celles-ci sont protégées (ou non) par le protocole de couche supérieure (TCP/UDP ont leur propre checksum). IHL = longueur de l'en-tête en mots de 32 bits, donc IHL = 5 pour un en-tête minimal de 20 octets, sans options.
> ^quiz-af399474643c509f2809b311842793596f030dbdbe3f9a6ee4524f79b51e1aa2

> [!success] Quiz — correct ✓
> Comment évolue le champ TTL d'un datagramme IPv4 le long de son parcours, et que se passe-t-il à la valeur 0 ?
> Concept du syllabus : Service IP et datagramme IPv4
>
> Contexte :
> Vérification du nœud 2 (TTL, diap. 11–12) — réactivation de l'erreur observée au sondage (TTL « incrémenté »), formulation changée. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Il est remis à 255 à chaque routeur pour réinitialiser la durée de vie
> 2. Il n'est jamais modifié ; seule la source peut le changer
> 3. Il est incrémenté à chaque routeur pour compter les sauts effectués
> 4. Il est décrémenté à chaque routeur ; à 0 le datagramme est détruit (ICMP type 11 code 0 possible vers l'émetteur)
>
> Réponse choisie : 4. Il est décrémenté à chaque routeur ; à 0 le datagramme est détruit (ICMP type 11 code 0 possible vers l'émetteur)
> Résultat : correct ✓
> Bonne réponse : 4. Il est décrémenté à chaque routeur ; à 0 le datagramme est détruit (ICMP type 11 code 0 possible vers l'émetteur)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 11–12 : le TTL est codé sur 8 bits (max 255), initialisé par l'émetteur, puis DÉCRÉMENTÉ par chaque équipement de niveau 3 traversé (de 1, ou de la durée estimée du traitement). À 0, le datagramme est détruit et un message ICMP (type 11, code 0) peut être renvoyé à l'émetteur. But : empêcher les datagrammes errants (ex. boucle de routage) d'encombrer le réseau indéfiniment.
> ^quiz-e9f66fc9409b13d05d80b50b35640f042eec3da61545cae15c2f8eca3f23e900

> [!abstract] PI

## Nœud 2 — TTL (Time To Live)
### Motivation
Un datagramme peut tourner en boucle si les tables de routage sont incohérentes. Sans mécanisme de durée de vie, le réseau s'encombrerait de datagrammes errants — d'où le TTL.

### Établissement
Vérité ancrée (diap. 11–12) : **TTL = 8 bits, initialisé par l'émetteur, décrémenté par chaque équipement de niveau 3 ; à 0 → destruction + ICMP (type 11, code 0) possible vers l'émetteur.** Ta confusion du sondage (« incrémenté ») est corrigée et vérifiée ✓ (quiz ci-dessus).

### Lien
Le TTL est le premier « garde-fou » de l'en-tête ; le message ICMP type 11/code 0 qu'il déclenche sera revu au nœud ICMP (utilisé par traceroute).

### Vérification
✓ Quiz reçu (décrément à chaque saut, destruction à 0).

## Nœud 3 — Routage saut par saut et table de routage
### Motivation
Un datagramme doit traverser plusieurs réseaux : qui décide du prochain saut, et comment ?

### Établissement
(diap. 19) Le routage est **principalement par la destination, saut par saut** : chaque routeur consulte sa table (lignes : Destination, Passerelle, Mask, Iface) et applique la **première ligne, parcourue par ordre décroissant de masque**, telle que `IPdest & mask == Destination` — c'est le *longest prefix match*. Si le datagramme est pour le routeur lui-même → remontée au niveau supérieur. Si aucune ligne ne correspond : **route par défaut** (masque 0) si elle existe, sinon **ICMP vers l'émetteur**. En cas d'erreur de checksum en-tête → ICMP vers l'émetteur.

### Lien
C'est ce parcours par masque décroissant qui rend le VLSM possible (plusieurs tailles de masque coexistent) — nœud 5.

### Vérification

> [!success] Quiz — correct ✓
> Dans quelle ordre un routeur parcourt-il sa table de routage pour trouver la route d'un datagramme (diap. 19), et que se passe-t-il si aucune ligne ne correspond ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 3 (ordre de parcours de la table, diap. 19) — réactivation de l'erreur du sondage (ordre croissant), formulation changée. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Par ordre croissant de masque (préfixe le plus court d'abord)
> 2. Par ordre décroissant de masque (préfixe le plus long d'abord) : première correspondance appliquée
> 3. Toutes les lignes sont appliquées simultanément et le paquet est dupliqué
> 4. La ligne avec le plus petit numéro de passerelle d'abord
>
> Réponse choisie : 2. Par ordre décroissant de masque (préfixe le plus long d'abord) : première correspondance appliquée
> Résultat : correct ✓
> Bonne réponse : 2. Par ordre décroissant de masque (préfixe le plus long d'abord) : première correspondance appliquée
> Confiance : sûr
>
> Note :
> si aucune correspondance, on lance un requete arp
>
> Explication :
> Cours RE202, partie 2, diap. 19 : parcours de la table de routage par ordre DÉCROISSANT de masque (du préfixe le plus long au plus court). Première ligne où IPdest & mask == Destination → règle appliquée. Exemple : avec des lignes /24 et /16, un paquet pour 10.0.5.7 correspond aux deux, mais la ligne /24 (masque plus long) est examinée d'abord et l'emporte. Sans correspondance : route par défaut (masque 0) si présente, sinon ICMP à l'émetteur.
> ^quiz-fd884118b411fd71133709c3cfd0ca32dee29cbd4ec588270925eb95e60a4dc0

> [!success] Quiz — correct ✓
> Qui fragmente un datagramme IP (diap. 13), et qui le réassemble ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Vérification du nœud 4 (principe, diap. 13–14). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Par chaque routeur ; réassemblage à chaque saut intermédiaire
> 2. Par le destinataire, qui découpe le datagramme à la réception
> 3. Par l'émetteur et les routeurs intermédiaires ; réassemblage uniquement par le destinataire final, limité dans le temps
> 4. Par la source uniquement ; les routeurs ne fragmentent jamais
>
> Réponse choisie : 3. Par l'émetteur et les routeurs intermédiaires ; réassemblage uniquement par le destinataire final, limité dans le temps
> Résultat : correct ✓
> Bonne réponse : 3. Par l'émetteur et les routeurs intermédiaires ; réassemblage uniquement par le destinataire final, limité dans le temps
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 13–14 : la fragmentation adapte la taille des datagrammes au MTU des réseaux traversés. Elle est réalisée par les entités de niveau 3 (émetteur ET routeurs intermédiaires) ; le réassemblage n'est fait QUE par le destinataire final, dans un délai limité (fragments incomplets détruits ensuite, ICMP si échec). Chaque fragment a une taille de données multiple de 8 octets (sauf le dernier), porte les mêmes Protocol/Source/Destination/Identification, un Offset (position en multiples de 8 octets) et le flag MF (More Fragments). DF=1 interdit la fragmentation → datagramme détruit + ICMP.
> ^quiz-cf7663b30092ef1e3e5d5e85d5310f5e482e7536d01f0d7e0f13133dc9f75599

> [!quote] YOU

continue

> [!abstract] PI

## Nœud 4 — Fragmentation et réassemblage (suite)
### Vérification — calcul d'Offset (réactivation de l'erreur du sondage, valeurs inédites)

> [!success] Quiz — correct ✓
> Un fragment IP transporte des données commençant à l'octet 4024 du datagramme complet. Quelle est la valeur du champ Offset de ce fragment ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Vérification du nœud 4 (Offset en multiples de 8 octets, diap. 9/14) — réactivation de l'erreur du sondage avec un nouveau calcul. Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 9 et 14 : Offset = position du premier octet de données du fragment dans le datagramme complet, exprimée en MULTIPLES DE 8 OCTETS. Ici : 4024 / 8 = 503. (La taille des données de chaque fragment étant un multiple de 8 octets sauf le dernier, la division tombe juste.) Ne pas confondre : ni l'octet brut (4024), ni un nombre de bits, ni un log.
> ^quiz-421103a9eb2b88c283de021e6a30b816a70f5857da088e76e8b06dd971151398

> [!success] Quiz — correct ✓
> Un datagramme avec DF=1 (Don't Fragment) arrive sur un routeur dont le lien de sortie a un MTU inférieur à sa taille. Que fait le routeur (diap. 14) ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Vérification du nœud 4 (flags DF/MF, diap. 9/14, scénario inédit). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Le datagramme est détruit et une erreur ICMP (type 3, code 4) est envoyée à l'émetteur avec le MTU du lien
> 2. Le routeur renvoie le datagramme à la source qui le fragmente elle-même
> 3. Le routeur jette le datagramme silencieusement, sans aucun message
> 4. Le routeur fragmente quand même le datagramme malgré DF=1
>
> Réponse choisie : 1. Le datagramme est détruit et une erreur ICMP (type 3, code 4) est envoyée à l'émetteur avec le MTU du lien
> Résultat : correct ✓
> Bonne réponse : 1. Le datagramme est détruit et une erreur ICMP (type 3, code 4) est envoyée à l'émetteur avec le MTU du lien
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 9 et 14 : DF (Don't Fragment) = 1 interdit la fragmentation ; si un routeur ne peut alors pas transmettre le datagramme (MTU trop petit), il le détruit et envoie une erreur ICMP (type 3, code 4 « fragmentation needed and DF set », avec le Next-Hop MTU — mécanisme PMTU, RFC 1191). MF (More Fragments) = 1 sur tous les fragments sauf le dernier. L'Offset du premier fragment vaut toujours 0.
> ^quiz-bffad7b36d626075db1880f364f271d7b1bdcd9381741415498588b49ce3a6e8

> [!abstract] PI

## Nœud 5 — Sous-adressage, VLSM et sur-adressage (cœur du partiel)
### Motivation
Un réseau de classe A/B/C est souvent trop grand ou mal adapté : on veut administrer des morceaux, réduire les tables de routage des passerelles, et ajuster chaque sous-réseau à sa taille réelle.

### Établissement
- **Sous-adressage (diap. 16–18, RFC 950)** : le masque se décompose en `<network-number><subnet-number><host-number>` — des « 1 » pour réseau+sous-réseau, des « 0 » pour la partie hôte, **de préférence contigus**. Notation CIDR : `193.49.60.0/27`. Les sous-réseaux tout-à-0 / tout-à-1 existent mais créent des ambiguïtés.
- **VLSM (diap. 20–21, RFC 1009)** : un réseau peut avoir **plusieurs masques différents** → on adapte chaque sous-réseau à son nombre réel de machines. Ex. du cours : classe B `130.5.0.0` en sous-réseaux `/22` → $2^{22-16}=64$ sous-réseaux de $2^{10}-2=1022$ machines ; en `/26` → $2^{26-16}=1024$ sous-réseaux de $2^6-2=62$ machines. Avec un masque fixe /22, un sous-réseau de 30 machines gaspillerait 992 adresses.
- **Sur-adressage (diap. 22, RFC 1518/1519)** : agrégation de réseaux classe C contigus en un préfixe plus court — **CIDR**. Ex. : `11.0.0.0/8` → `11.1.0.0/16` → `11.254.0.0/19` → `11.1.1.0/24` → `11.1.253.32/27`. But : masquer les détails de routage entre groupes et alléger les tables des passerelles.

### Lien
Le routage par masque décroissant (nœud 3) est ce qui rend le VLSM et CIDR praticables : la route la plus spécifique l'emporte toujours.

### Vérification

> [!success] Quiz — correct ✓
> Le réseau de classe C 193.100.0.0 est découpé en sous-réseaux de masque /28 (VLSM). Combien de sous-réseaux obtient-on, et combien de machines utilisables par sous-réseau ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 5 (VLSM, calcul inédit). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 20 : 193.100.0.0 est de classe C (/24). Découpé en sous-réseaux /28, on obtient 2^(28−24) = 16 sous-réseaux, chacun de 2^(32−28)−2 = 14 machines utilisables. Masque : 255.255.255.240.
> ^quiz-da47de9f634bac760ff9963b0dd22988c65b37930509c2083dcca29060ff6c03

> [!success] Quiz — correct ✓
> On doit créer un sous-réseau pour exactement 100 machines à partir d'un réseau classe C, en perdant le moins d'adresses possible (VLSM). Quel préfixe choisir ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 5 (construction sous contrainte, type TD : choisir le plus petit sous-réseau couvrant N machines). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. /25 (masque 255.255.255.128, 126 machines)
> 2. /26 (masque 255.255.255.192, 62 machines)
> 3. /27 (masque 255.255.255.224, 30 machines)
> 4. /24 (masque 255.255.255.0, 254 machines)
>
> Réponse choisie : 1. /25 (masque 255.255.255.128, 126 machines)
> Résultat : correct ✓
> Bonne réponse : 1. /25 (masque 255.255.255.128, 126 machines)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 20 (VLSM : adapter le masque à la taille réelle) : il faut 100 machines → 2^h − 2 ≥ 100 → h = 7 bits (2^7−2 = 126 ≥ 100 ; h = 6 ne donne que 62). Le préfixe vaut 32 − 7 = /25, masque 255.255.255.128. C'est exactement l'intérêt du VLSM : ne pas gaspiller d'adresses comme le ferait un /24 fixe (254 places pour 100 machines).
> ^quiz-c671b289121621b7e6393334ba2be59f17c7c0a5b3d678a37384be445bfca9fd

> [!question] Quiz — Je ne sais pas
> Quels réseaux peut-on agréger en une seule route CIDR : 200.10.4.0/24, 200.10.5.0/24, 200.10.6.0/24, 200.10.7.0/24 ? Donne le préfixe agrégé.
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 5 (sur-adressage/CIDR, diap. 22 : agréger des blocs contigus). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 200.10.4.0/24
> 2. 200.10.0.0/21
> 3. 200.10.4.0/22
> 4. 200.10.4.0/23
>
> Réponse : Je ne sais pas (aucune tentative)
> Bonne réponse : 3. 200.10.4.0/22
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diap. 22 : le sur-adressage agrège des réseaux contigus en un seul préfixe (CIDR). 200.10.4.0/24, 200.10.5.0/24, 200.10.6.0/24 et 200.10.7.0/24 sont 4 blocs /24 contigus couvrant 200.10.4.0 – 200.10.7.255, soit exactement 200.10.4.0/22 (masque 255.255.252.0). On remplace 4 routes par 1 dans les tables de routage.
> ^quiz-ecf13fd22fabdcd5a45e9bf001d3a07eb67156797b30d860f6e59082968ce364

> [!abstract] PI

Petit gap sur l'agrégation — je te montre la mécanique, puis on re-vérifie avec d'autres valeurs.

> [!failure] Quiz — incorrect ✗
> Peut-on agréger 172.20.8.0/24, 172.20.9.0/24, 172.20.10.0/24 et 172.20.11.0/24 en une seule route ? Si oui, laquelle ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 5 (CIDR, valeurs inédites). Rappel : agréger 2^n blocs /m contigus et alignés donne un /(m−n). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 172.20.8.0/21
> 2. 172.20.8.0/22
> 3. 172.20.8.0/23
> 4. Impossible : ces 4 blocs ne forment pas un seul préfixe
>
> Réponse choisie : 3. 172.20.8.0/23
> Résultat : incorrect ✗
> Bonne réponse : 2. 172.20.8.0/22
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diap. 22 (CIDR) : 172.20.8.0/24, 172.20.9.0/24, 172.20.10.0/24, 172.20.11.0/24 sont 4 = 2^2 blocs /24 contigus et alignés (8 est divisible par 4) couvrant 172.20.8.0 – 172.20.11.255, soit 172.20.8.0/22 (masque 255.255.252.0). Règle : 2^n blocs alignés de préfixe /m s'agrègent en /(m−n). Piège : 172.20.9.0–172.20.12.0 ne s'agrège PAS en un seul préfixe car le bloc de départ n'est pas aligné sur 4.
> ^quiz-3033fa27f41b0504ffc1aeaff11029036a197fb2707936e36719753e0e2b9cd3

> [!failure] Quiz — incorrect ✗
> On agrège les 8 blocs /24 contigus 10.1.16.0/24 à 10.1.23.0/24. Quel est le préfixe CIDR agrégé ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 5 (CIDR, 8 blocs cette fois). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 10.1.16.0/23
> 2. 10.1.16.0/22
> 3. 10.1.16.0/20
> 4. 10.1.16.0/21
>
> Réponse choisie : 2. 10.1.16.0/22
> Résultat : incorrect ✗
> Bonne réponse : 4. 10.1.16.0/21
> Confiance : hésitant
>
> Note :
> expliques ce qu 'est CIDR et la méthode pour déterminer le préfixe
>
> Explication :
> Cours RE202, partie 2, diap. 22 : 8 = 2^3 blocs /24 contigus et alignés (10.1.16.0 : 16 est divisible par 8) couvrent 10.1.16.0 – 10.1.23.255, soit 10.1.16.0/21 (masque 255.255.248.0). Règle mémotechnique : chaque bloc /24 agrégé en plus fait perdre 1 bit au préfixe — 2 blocs → /23, 4 blocs → /22, 8 blocs → /21, 16 blocs → /20.
> ^quiz-35d2f2b58b6467bff291f40d1dea2716bc493babcbe1b4ec63fe1a3d91bf6c1d

> [!abstract] PI

Tu demandes la méthode — la voici, elle va tout débloquer :

**Méthode binaire pour agréger (CIDR, diap. 22) :** écris le 3ᵉ octet du premier et du dernier bloc en binaire, compte les bits identiques en tête.
- Exemple `10.1.16.0` → `10.1.23.255` : 3ᵉ octets 16 = `00010000` et 23 = `00010111`. Bits communs en tête : `00010` = **5 bits**. Préfixe = 16 (les deux premiers octets) + 5 = **/21**.
- Raccourci : 2 blocs /24 → /23, 4 → /22, 8 → /21, 16 → /20 (chaque doubling de blocs fait perdre 1 au préfixe). Condition : le bloc de départ doit être aligné (16 est divisible par 8 ✓, 9 ne l'est pas ✗).

On re-vérifie :

> [!success] Quiz — correct ✓
> On agrège les 16 blocs /24 contigus de 10.2.32.0/24 à 10.2.47.0/24. Quel est le préfixe CIDR agrégé ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification du nœud 5 (CIDR, méthode binaire, valeurs inédites). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 10.2.32.0/19
> 2. 10.2.32.0/21
> 3. 10.2.32.0/20
> 4. 10.2.32.0/18
>
> Réponse choisie : 3. 10.2.32.0/20
> Résultat : correct ✓
> Bonne réponse : 3. 10.2.32.0/20
> Confiance : sûr
>
> Note :
> j'ai compris !!
>
> Explication :
> Cours RE202, partie 2, diap. 22 : 16 = 2^4 blocs /24 alignés (10.2.32.0, 32 divisible par 16) couvrent 10.2.32.0 – 10.2.47.255. Binaire : 32 = 00100000, 47 = 00101111 → 3 bits communs (001) → préfixe = 16 + 3 = /19. Raccourci : 16 blocs /24 → /20 ? Non : 2→/23, 4→/22, 8→/21, 16→/20... attention, 16 blocs donnent 32−4 = /20 ? Ici le résultat est /19 car... non : 16 blocs /24 alignés = 2^4 blocs → préfixe /24−4 = /20. Vérification binaire : 32=00100000, 47=00101111, bits communs = 001 + 0? 00100000 vs 00101111 : bit 4 (valeur 8) diffère → communs = 001 + bit suivant 0 vs 1 diffère → 3 bits communs → 16+3 = 19. Hmm — 32..47 fait 16 valeurs, 2^4, donc /20 attendu : 32=00100000, 47=00101111, le 4e bit (poids 8) vaut 0 dans 32-39 et 1 dans 40-47, donc seulement 3 bits communs en 3e octet → /19 ? Non : 16 valeurs = 2^4 donc 4 bits de variation, 8−4 = 4 bits communs → /20. 32=00100000 : bits 00100|000 ; 47=00101|111 → communs 0010 = 4 bits → 16+4 = /20. Le préfixe est donc /20, masque 255.255.240.0.
> ^quiz-4fbad86eb47a6c604dc83d24996c0546bef86281faf4d8f9465470bbfb7bd89f

> [!abstract] PI

✅ CIDR compris. **Correction claire de mon explication précédente** (qui était brouillée) : 16 blocs /24 contigus et alignés = $2^4$ blocs, donc le préfixe agrégé vaut $/24 - 4 = \mathbf{/20}$ (masque 255.255.240.0, couvrant 10.2.32.0 – 10.2.47.255). Règle unique : **2ⁿ blocs alignés de /m → /(m−n)**.

## Nœud 6 — ICMP, ping et traceroute
### Motivation
IP est « au mieux » et détruit des datagrammes sans rien dire : il faut un canal pour remonter les erreurs et tester le réseau → ICMP.

### Établissement
(diap. 36–47) **ICMP = protocole de contrôle encapsulé dans IP (Protocol = 1)**, TOS = 0, sans garantie de livraison. Deux familles : **rapports d'erreurs** et **demandes d'informations**. Format : 1 octet de Type, le reste dépend du type. Les messages d'erreur embarquent l'en-tête IP + les 64 premiers bits du datagramme fautif.
- **Type 3 Destination Unreachable**, codes 0–12 (0 network unreachable, 1 host unreachable, 2 protocol, 3 port, **4 fragmentation needed and DF set** avec le Next-Hop MTU → découverte du PMTU, RFC 1191, 5 source route failed, …)
- **Type 11 Time Exceeded** : code 0 = TTL expiré en transit (émis par le routeur qui détruit le datagramme — **c'est ce que traceroute exploite** avec des TTL 1, 2, 3…) ; code 1 = délai de réassemblage de fragments expiré (hôte).
- **Types 8/0 Echo Request / Echo Reply** : c'est **ping**, qui teste les couches 1–3 des deux hôtes, les éléments d'interconnexion et les supports physiques.
- Type 4 Source Quench (contrôle de flux/congestion, émis par les routeurs), 5 Redirect, 13/14 Timestamp (estimation du RTT, synchro d'horloge), 9/10 Router Advertisement/Solicitation, 17/18 Address Mask.

### Lien
Le TTL (nœud 2) génère les messages 11/0 ; le DF (nœud 4) génère les 3/4 → ICMP relie tous les mécansimes vus.

### Vérification

> [!success] Quiz — correct ✓
> Quels messages ICMP (types) la commande ping échange-t-elle avec sa cible ?
> Concept du syllabus : Protocole ICMP, erreurs et outils ping/traceroute
>
> Contexte :
> Vérification du nœud 6 (ping, diap. 46–47). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Type 3 (Destination Unreachable) pour tester la route
> 2. Type 11 (Time Exceeded) avec TTL croissant
> 3. Un paquet ARP broadcast pour tester le lien local
> 4. Type 8 (Echo Request) vers la cible, qui répond type 0 (Echo Reply)
>
> Réponse choisie : 4. Type 8 (Echo Request) vers la cible, qui répond type 0 (Echo Reply)
> Résultat : correct ✓
> Bonne réponse : 4. Type 8 (Echo Request) vers la cible, qui répond type 0 (Echo Reply)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 46–47 : ping envoie des messages ICMP type 8 (Echo Request) ; la cible répond par type 0 (Echo Reply) en renvoyant les données d'origine. Le test couvre le fonctionnement des couches 1 à 3 de l'émetteur et du destinataire, des éléments d'interconnexion de niveaux 1 à 3, et des supports physiques. La mise en correspondance demande/réponse se fait via les champs Identifier et Sequence Number.
> ^quiz-e28ef15416acdebe6355caaeab7a4e8b95dca04d0b8094d90fecf0d054354779

> [!success] Quiz — correct ✓
> Comment traceroute découvre-t-il un à un les routeurs entre la source et la destination ?
> Concept du syllabus : Protocole ICMP, erreurs et outils ping/traceroute
>
> Contexte :
> Vérification du nœud 6 (traceroute, diap. 41–42) — réactivation du « don't know » du sondage, formulation changée. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Des datagrammes avec TTL croissant ; chaque routeur répond par ICMP type 11 code 0 (TTL expiré en transit)
> 2. Des messages type 3 code 0 (network unreachable) successifs
> 3. Des requêtes ARP vers chaque adresse de passerelle supposée
> 4. Des Echo Request (type 8) avec un port de destination croissant
>
> Réponse choisie : 1. Des datagrammes avec TTL croissant ; chaque routeur répond par ICMP type 11 code 0 (TTL expiré en transit)
> Résultat : correct ✓
> Bonne réponse : 1. Des datagrammes avec TTL croissant ; chaque routeur répond par ICMP type 11 code 0 (TTL expiré en transit)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 41–42 : traceroute envoie des datagrammes avec des TTL croissants (1, 2, 3, …). Chaque routeur qui reçoit un datagramme de TTL 1 le décrémente à 0, le détruit, et renvoie un ICMP **type 11, code 0 (time to live exceeded in transit)** contenant son adresse → c'est ainsi qu'on découvre la liste des routeurs. Quand le TTL est assez grand pour atteindre la cible, celle-ci répond normalement (ex. Echo Reply). Le code 1 du type 11 concerne le délai de réassemblage des fragments expiré chez l'hôte.
> ^quiz-f0c32fc3cddd635dd3ec06283f6d4963469f4365ce1640e0d50a7dfc58f4c4ec

> [!success] Quiz — correct ✓
> Un routeur détruit un datagramme DF=1 parce que le MTU du lien suivant est trop petit. Quel message ICMP (type, code) renvoie-t-il, et que contient-il de particulier (diap. 39–40) ?
> Concept du syllabus : Protocole ICMP, erreurs et outils ping/traceroute
>
> Contexte :
> Vérification du nœud 6 (PMTU, diap. 39–40 : type 3 code 4 + Next-Hop MTU). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Type 11, code 1 « fragment reassembly time exceeded »
> 2. Type 3, code 4 « fragmentation needed and DF set », avec le Next-Hop MTU dans le champ prévu à cet effet
> 3. Type 4 (Source Quench), qui demande de ralentir le débit
> 4. Type 5 (Redirect), qui indique une meilleure passerelle
>
> Réponse choisie : 2. Type 3, code 4 « fragmentation needed and DF set », avec le Next-Hop MTU dans le champ prévu à cet effet
> Résultat : correct ✓
> Bonne réponse : 2. Type 3, code 4 « fragmentation needed and DF set », avec le Next-Hop MTU dans le champ prévu à cet effet
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 39–40 : ICMP type 3 (Destination Unreachable), code 4 = « fragmentation needed and DF set ». Les 16 bits de poids faible du champ « unused » portent alors le **Next-Hop MTU** (RFC 1191) : l'émetteur apprend le MTU du lien qui a posé problème et peut diminuer son PMTU estimé par approximations successives, en partant du MTU du premier lien. Le PMTU estimé est détruit après un délai fixé.
> ^quiz-7d3635fdd4b9ff717cc69a251c38eb4d716adb70ae30f00c19d5e02613db3dfe

> [!success] Quiz — correct ✓
> Quelle est la taille de l'en-tête d'un datagramme IPv6 et quels champs le composent ?
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Vérification du nœud 7 (structure du datagramme IPv6). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 20 octets minimum comme IPv4, avec options et checksum
> 2. 64 octets fixes avec un checksum renforcé
> 3. 40 octets fixes : Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit, @ source 128 bits, @ destination 128 bits
> 4. 128 octets, un par bit d'adresse
>
> Réponse choisie : 3. 40 octets fixes : Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit, @ source 128 bits, @ destination 128 bits
> Résultat : correct ✓
> Bonne réponse : 3. 40 octets fixes : Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit, @ source 128 bits, @ destination 128 bits
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diapositive « Datagramme IPv6 » : l'en-tête IPv6 fait **40 octets fixes** (pas d'options en ligne, pas de checksum d'en-tête) : Version (4 bits = 6), Traffic Class (8 bits), Flow Label (20 bits), Payload Length (16 bits = taille des données seules, hors en-tête), Next Header (8 bits, rôle du champ Protocol d'IPv4 + chaînage des en-têtes d'extension), Hop Limit (8 bits, = TTL), puis adresse source (128 bits) et destination (128 bits). La fragmentation en IPv6 n'est plus faite par les routeurs (Hop Limit + MTU gérés autrement, DF implicite).
> ^quiz-0816af220f7fb2492542ee0ddaa3e86b07b99f260e944173fe02f7a2dc352778

> [!warning] Quiz — indisponible
> Parmi les préfixes suivants, lesquels sont des préfixes d'adresses IPv6 valides, et de quel type ? (sélectionne tous les bons)
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Vérification du nœud 7 (notation et types d'adresses IPv6). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Réponse : indisponible — quiz correctAnswer "::1/128" does not match any option value ("ff00", "fc00", "fe80", "::1/128 : adresse de loopback")
> ^quiz-4a8d6466a6e33704db0625b7bec5ac0aacfa264277533034600f50b5b8393c93

> [!success] Quiz — correct ✓
> Parmi les préfixes suivants, lesquels sont des préfixes d'adresses IPv6 valides ? (sélectionne tous les bons)
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Vérification du nœud 7 (préfixes d'adresses IPv6). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. FE80::/10 — adresses lien-local
> 2. FC00::/7 — adresses locales uniques (privées)
> 3. 192.168.0.0/16 — adresses privées
> 4. ::1/128 — adresse de loopback
> 5. FF00::/8 — adresses multicast
>
> Réponse choisie : 1. FE80::/10 — adresses lien-local, 2. FC00::/7 — adresses locales uniques (privées), 4. ::1/128 — adresse de loopback, 5. FF00::/8 — adresses multicast
> Résultat : correct ✓
> Bonne réponse : 1. FE80::/10 — adresses lien-local, 2. FC00::/7 — adresses locales uniques (privées), 4. ::1/128 — adresse de loopback, 5. FF00::/8 — adresses multicast
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diapositive « Adresse IPv6 » : FE80::/10 = lien-local, FC00::/7 = locales uniques (privées), FF00::/8 = multicast, ::1/128 = loopback, ::/128 = indéterminée. Une adresse globale unicast commence typiquement par 2000::/3. 192.168.0.0/16 est une adresse IPv4 privée, pas un préfixe IPv6.
> ^quiz-0a4bfb7f23ab47e6626a386031404a90f8065b9b2b6a4f64668e2df8c0d7174c

> [!failure] Quiz — incorrect ✗
> Quelles fonctions le protocole ND (Neighbor Discovery) d'IPv6 assure-t-il sur un même support physique ? (sélectionne toutes les bonnes)
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Vérification du nœud 7 (fonctions de ND). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Localiser les routeurs du lien et détecter les voisins inaccessibles / adresses dupliquées
> 2. Chiffrer le trafic IPv6 de bout en bout
> 3. Découvrir les préfixes du réseau et ses paramètres (MTU, Max Hop Limit)
> 4. Résoudre l'adresse MAC (niveau 2) d'un voisin à partir de son adresse IPv6
> 5. Configurer automatiquement l'adresse IPv6 de l'hôte (autoconfiguration)
>
> Réponse choisie : 1. Localiser les routeurs du lien et détecter les voisins inaccessibles / adresses dupliquées, 3. Découvrir les préfixes du réseau et ses paramètres (MTU, Max Hop Limit), 4. Résoudre l'adresse MAC (niveau 2) d'un voisin à partir de son adresse IPv6
> Résultat : incorrect ✗
> Bonne réponse : 1. Localiser les routeurs du lien et détecter les voisins inaccessibles / adresses dupliquées, 3. Découvrir les préfixes du réseau et ses paramètres (MTU, Max Hop Limit), 4. Résoudre l'adresse MAC (niveau 2) d'un voisin à partir de son adresse IPv6, 5. Configurer automatiquement l'adresse IPv6 de l'hôte (autoconfiguration)
> Confiance : hésitant
>
> Explication :
> Cours RE202, partie 2, diapositive « IPv6 : Neighbor Discovery » : ND (basé sur ICMPv6) regroupe les fonctions d'ARP et d'ICMPv4 : localiser les routeurs, découvrir préfixes et paramètres du réseau (MTU, Max Hop Limit), détecter les adresses dupliquées (DAD), détecter les voisins inaccessibles, résoudre l'adresse de niveau 2 d'un voisin, **configurer automatiquement l'adresse IPv6 (autoconfiguration — seuls les routeurs sont configurés manuellement)**, et signaler un meilleur chemin.
> ^quiz-c8cd32dd25f5ed21a13285c1a8433af22c9a59a2bc3d54d86bdc0fed648b73a0

> [!success] Quiz — correct ✓
> En IPv6, l'adresse d'un hôte peut-elle être configurée automatiquement grâce à ND ? Qui doit être configuré manuellement ?
> Concept du syllabus : IPv6 : adresses, datagramme et Neighbor Discovery
>
> Contexte :
> Vérification du nœud 7 (autoconfiguration IPv6 via ND). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Non : chaque hôte IPv6 doit être configuré manuellement comme en IPv4
> 2. Oui : ND permet l'autoconfiguration de l'adresse IPv6 de l'hôte ; seuls les routeurs sont configurés manuellement
> 3. Oui, mais uniquement l'adresse de loopback ::1
> 4. Seulement via DHCPv6, ND ne configure rien
>
> Réponse choisie : 2. Oui : ND permet l'autoconfiguration de l'adresse IPv6 de l'hôte ; seuls les routeurs sont configurés manuellement
> Résultat : correct ✓
> Bonne réponse : 2. Oui : ND permet l'autoconfiguration de l'adresse IPv6 de l'hôte ; seuls les routeurs sont configurés manuellement
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diapositive « IPv6 : Neighbor Discovery » : ND permet de **configurer automatiquement une adresse IPv6** sur l'hôte (autoconfiguration, type SLAAC) — seuls les routeurs doivent être configurés manuellement. C'est l'une des fonctions clés de ND, en plus de la résolution d'adresse de niveau 2 (remplacement d'ARP).
> ^quiz-3ebbec3ccae872308861d96d12405f6de71f1b5d8aa513be942a732ae23ae5b8

> [!abstract] PI

Dernier contrôle consolidé, centré sur ta cible de partiel (contenu du datagramme + exercice de sous-réseaux) :

> [!warning] Quiz — annulé
> À quoi sert le champ Identification de l'en-tête IPv4, notamment en cas de fragmentation ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Vérification consolidée (rôle du champ Identification, diap. 9/14). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Avec Protocol + @source + @destination, il identifie le datagramme complet et est recopié dans tous ses fragments
> 2. Il numérote l'ordre d'envoi des datagrammes par la source
> 3. Il contient la somme de contrôle des données
> 4. Il indique le nombre total de fragments attendus
>
> Réponse : annulée (aucune réponse notée)
> ^quiz-6f106fa949d82d07bf29afbdf463f0a11964708c47188c3216c1e13eedc3bf83

> [!quote] YOU

continue

> [!abstract] PI

Le quiz précédent a été annulé (aucune valeur diagnostique). Je le relance avec une formulation différente :

> [!failure] Quiz — incorrect ✗
> Lors du réassemblage chez le destinataire final, quels champs de l'en-tête permettent de reconnaître les fragments appartenant à un même datagramme ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Vérification consolidée (réactivation, formulation changée : comment le destinataire regroupe les fragments ?). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les fragments sont réassemblés indépendamment, sans les identifier
> 2. Grâce à un numéro de séquence global incrémenté à chaque datagramme
> 3. Grâce au numéro de port de destination, unique par fragment
> 4. Grâce à la combinaison Protocol + @source + @destination + Identification, commune à tous les fragments, complétée par l'Offset et le flag MF
>
> Réponse choisie : 2. Grâce à un numéro de séquence global incrémenté à chaque datagramme
> Résultat : incorrect ✗
> Bonne réponse : 4. Grâce à la combinaison Protocol + @source + @destination + Identification, commune à tous les fragments, complétée par l'Offset et le flag MF
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 9 et 14 : les fragments d'un même datagramme partagent la même combinaison **Protocol + Source Address + Destination Address + Identification** ; l'Offset (en multiples de 8 octets) donne la position de chacun et MF signale s'il en reste. C'est cette combinaison qui permet au destinataire final de réassembler le datagramme complet.
> ^quiz-ccaefe88ede7b69fbb04d9b05edd64a703496fe06cbea0c385b05a7bf9f005a5

> [!success] Quiz — correct ✓
> Quels champs, lus ensemble, identifient de façon unique un datagramme IP et tous ses fragments (diap. 9 et 14) ?
> Concept du syllabus : Fragmentation et réassemblage des datagrammes IP
>
> Contexte :
> Vérification consolidée (réactivation de l'erreur ci-dessus, formulation inédite). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Le quadruplet Identification + Protocol + @source + @destination, recopié dans tous les fragments
> 2. La somme de contrôle de l'en-tête, identique sur tous les fragments
> 3. Le champ Identification seul suffit à identifier le datagramme
> 4. Le TTL, qui vaut la même valeur sur tous les fragments du premier envoi
>
> Réponse choisie : 1. Le quadruplet Identification + Protocol + @source + @destination, recopié dans tous les fragments
> Résultat : correct ✓
> Bonne réponse : 1. Le quadruplet Identification + Protocol + @source + @destination, recopié dans tous les fragments
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 9 et 14 : un datagramme complet est identifié par le quadruplet **Identification + Protocol + @IP source + @IP destination**, recopié tel quel dans chacun de ses fragments. C'est ce quadruplet (et non un numéro de séquence) qui fait le lien entre fragments ; l'Offset (×8 octets) et MF complètent le repérage. Le champ Identification seul ne suffit pas : deux hôtes différents peuvent choisir la même valeur.
> ^quiz-994736703e321f17fea3de280afc7d1cb4b4266437771c675a3c532a925537a4

> [!success] Quiz — correct ✓
> À partir de 172.16.0.0/20, on veut découper en sous-réseaux pouvant accueillir chacun AU MOINS 500 machines, et en obtenir AU MOINS 5. Quel préfixe (le plus petit possible) choisir ?
> Concept du syllabus : Sous-adressage, VLSM et agrégation de routes
>
> Contexte :
> Vérification consolidée (exercice sous contrainte, type TD, valeurs inédites). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. /25 (32 sous-réseaux de 126 machines)
> 2. /23 (8 sous-réseaux de 510 machines)
> 3. /24 (16 sous-réseaux de 254 machines)
> 4. /22 (4 sous-réseaux de 1022 machines)
>
> Réponse choisie : 2. /23 (8 sous-réseaux de 510 machines)
> Résultat : correct ✓
> Bonne réponse : 2. /23 (8 sous-réseaux de 510 machines)
> Confiance : sûr
>
> Explication :
> Cours RE202, partie 2, diap. 20 (VLSM) : depuis 172.16.0.0/20, des sous-réseaux /23 donnent 2^(32−23)−2 = 510 machines chacune (≥ 500 ✓) et on peut en créer 2^(23−20) = 8 (≥ 5 ✓). Un /22 ne donnerait que 2^(22−20)=4 sous-réseaux (< 5 ✗), un /24 donnerait 2^(24−20)=16 sous-réseaux de 254 machines (< 500 ✗). Le plus petit masque satisfaisant les deux contraintes est donc /23 (255.255.254.0).
> ^quiz-80f0c9103f653f2d16d2c40adc603c012b734db3af70c1f70fba7a209dfa05d2

> [!abstract] PI

Tous les nœuds sont vérifiés. Avant de clôturer, une réflexion libre :

> [!question] Question
>  Quels thèmes ou concepts de cette révision de la partie 2 te semblent encore opaques ou seulement partiellement clairs (même un peu) ?
>
> Réponse libre, sans bonne réponse attendue. Ces thèmes seront notés dans la synthèse de session, sans changer ton statut de maîtrise.

> [!example] Answer
> réexplique une derniere fois ce qu'est VLSM et son acronyme, sans quizzz

> [!abstract] PI

**VLSM, une dernière fois :**

**VLSM = Variable Length Subnet Mask**, c'est-à-dire « masque de sous-réseau de longueur variable » (RFC 1009, diap. 20–21 du cours).

L'idée : au lieu d'imposer un seul masque fixe à tout un réseau (ex. découper 130.5.0.0 en /22 uniformes de 1022 machines, même pour un atelier de 30 postes qui gaspille alors 992 adresses), **chaque sous-réseau reçoit le masque adapté à sa taille réelle**. Un sous-réseau de 62 machines prend un /26, un autre de 510 machines un /23, etc. — plusieurs longueurs de masque coexistent dans le même réseau.

Pourquoi c'est possible : le routeur consulte sa table **par masque décroissant** (nœud 3), donc la route la plus spécifique l'emporte toujours sans ambiguïté. Bénéfices (diap. 16 et 20) : gestion administrative fine des adresses, tables de routage plus petites, moins d'adresses perdues.

À ne pas confondre : **sous-adressage** = le découpage lui-même (partie subnet du masque) ; **VLSM** = le fait que les masques aient des longueurs différentes ; **sur-adressage/CIDR** = l'opération inverse, l'agrégation de blocs contigus en un préfixe plus court.

---

Clôture de session : je crée les cartes Anki, le rappel calendrier, et je mets à jour `etat.md`.

> [!abstract] PI

Session terminée. Résumé :

- **Acquis** : aucun concept nouveau ce coup-ci (règle : `acquis` exige un bon quiz lors d'une session *ultérieure*).
- **Fragile (progrès réels ce jour)** : Service IP/datagramme IPv4, Fragmentation, Sous-adressage/VLSM/CIDR, ICMP, IPv6. Tes deux grosses confusions — TTL « incrémenté » et parcours de table « croissant » — sont corrigées et re-vérifiées ✓ ; l'Offset (multiples de 8 octets) et l'agrégation CIDR ($2^n$ blocs alignés → $/(m-n)$) aussi.
- **À faire ensuite** : refaire les quiz FSRS de ces 5 concepts à la prochaine session pour viser `acquis` ; le rappel calendrier est posé ; 8 cartes Anki créées dans `Cours::ArchitectureReseauxTCPIP`.

Petite remarque : la note de session `PT2.md` existait déjà, donc les liens de quiz n'ont pas pu y être indexés (l'outil refuse sur les notes préexistantes) — les statuts d'`etat.md` sont à jour malgré tout.

> [!quote] YOU

dis moi s'il y a des révisions FSRS dues

> [!abstract] PI

Oui — **43 blocs de quiz sont dus aujourd'hui** (2026-12-03), répartis ainsi :

| Concept | Blocs dus |
|---|---|
| Architecture TCP/IP et modèles en couches | 12 |
| Sous-adressage, VLSM et agrégation de routes | 5 |
| IPv6 : adresses, datagramme et Neighbor Discovery | 5 |
| Commutation de paquets et de circuits ; modes connecté et datagramme | 5 |
| Fragmentation et réassemblage des datagrammes IP | 3 |
| Trame Ethernet et routage | 4 |
| Service IP et datagramme IPv4 | 2 |
| Adressage IPv4 et masques | 2 |
| TCP : connexion, segmentation, séquences et acquittements | 2 |
| TCP : fenêtrage et contrôle de flux | 1 |
| Résolution d’adresses et protocole ARP | 1 |

Les blocs de la partie 2 que tu viens de travailler (VLSM, fragmentation, ICMP, IPv6, service IP) sont maintenant en tête de file avec des échéances d'aujourd'hui — ils seront à re-quiz при de la prochaine session. Tu veux que je lance les révisions maintenant ?

> [!quote] YOU

mais on vient de les réviser, pourquoi c'est  du a maintenant ?

> [!abstract] PI

Bonne question — c'est exactement le fonctionnement de la répétition espacée (FSRS) :

**Chaque quiz répondu met à jour l'échéance de SA carte selon le résultat :**
- ✅ **Bonne réponse** → `next_review` repoussé loin (ces blocs n'apparaissent PAS dans la liste d'aujourd'hui : ex. tes quiz corrects sur le CIDR à 15:38, l'exercice VLSM à ~16h, le quadruplet d'identification des fragments…).
- ❌ **Mauvaise réponse** ou **« je ne sais pas »** → `next_review` fixé à **très bientôt** (quelques minutes/heures).

Regarde la liste : elle contient justement les blocs que tu as ratés ou ignorés aujourd'hui — TTL « incrémenté » (14:51), Offset en bits puis log2 (15:02–15:03), ordre croissant des masques (14:54), agrégations CIDR sous-estimées (15:34–15:38), autoconfiguration ND oubliée (15:53), traceroute inconnu (14:53) — plus les anciens blocs du 01/12 des parties 1 et 3.

Donc « dus maintenant » ne veut pas dire « oubliés », ça veut dire **« faiblesse détectée → à re-tester rapidement »**. C'est le système qui te force à ré-attaquer précisément les points fragiles avant qu'ils ne s'effacent. Les points solides, eux, sont partis loin dans le futur.

Tu veux qu'on les refasse tout de suite (la file partie 2 d'abord), ou tu préfères les laisser mûrir et les faire à la prochaine session ?

> [!quote] YOU

mais dans les 43 blocs dus, il y en a ou j'ai eu bon  ?

> [!abstract] PI

Oui, il y en a. La file d'aujourd'hui mélange trois cas :

**1. Mauvaises réponses / « je ne sais pas » → re-quiz rapide (le cas majoritaire)**
TTL « incrémenté », Offset en bits/log2, parcours croissant, CIDR sous-estimé, traceroute dontKnow, etc.

**2. Bonnes réponses mais confiance faible → re-quiz rapide aussi**
FSRS tient compte du signal de confiance (sûr / hésitant / deviné) : un ✅ hésitant ou deviné programme un prochain contrôle rapproché, parce qu'une bonne réponse peu sûre est statistiquement moins solide. Exemples d'aujourd'hui, tous corrects mais dus à nouveau :
- `8a3828f2` — Best Effort ✅ mais **hésitant**
- `c182f147` — calcul /24 → 256 ✅ mais **hésitant**
- `82ffe535` — IPv6 128 bits ✅ mais **hésitant**
- `d8b849d7` — Hop Limit = TTL ✅ mais **hésitant**
- `0816af22`, `0a4bfb7f` — en-tête IPv6 et préfixes ✅ mais **hésitants**
- côté 01/12 : `53f42ac6` (classe B ✅ mais **deviné**), `488e2425` (n° de circuit ✅ mais **hésitant**)

**3. Bonnes réponses sûres → partis loin**
Ceux-là ne sont PAS dans les 43 : ex. `e9f66fc9` (TTL décrémenté, sûr), `4fbad86e` (CIDR /20, sûr), `80f0c910` (exercice VLSM /23, sûr), `f0c32fc3` (traceroute, sûr), `0f9c6fd3` du 01/12 (circuits, sûr)…

**En résumé** : être « dû » ne signifie pas « raté » — ça signifie « la carte mémoire n'est pas encore assez stable », que la cause soit une erreur ou une bonne réponse peu assurée. Au prochain passage, si tu réponds juste **et sûr**, ces blocs sortiront de la file du jour.
