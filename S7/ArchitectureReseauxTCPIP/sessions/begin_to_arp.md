---
matiere: "ArchitectureReseauxTCPIP"
date: 2026-12-01
concepts: ["Architecture TCP/IP et modèles en couches","Interconnexion des réseaux et encapsulation","Commutation de paquets et de circuits ; modes connecté et datagramme","Trame Ethernet et routage","Adressage IPv4 et masques"]
---

> [!quote] YOU

Use the teach skill to help me prepare my exam. For this session, our goal is to verify my knowledge from the begining of the source to the ARP slide(excluded).

> [!abstract] PI

Session liée à `S7/ArchitectureReseauxTCPIP/sessions/begin_to_arp.md`, matière **ArchitectureReseauxTCPIP**. Je vois 7 blocs FSRS dus (à retravailler avant toute nouvelle matière) et un périmètre : du début du support jusqu'à la diapo ARP **exclue** (donc diap. 14–40 de la partie 1 : modèles en couches, interconnexion/encapsulation, commutation, trame Ethernet/routage, adressage IPv4).

Commençons par consulter l'index des quiz antérieurs pour les concepts dus, et lire la source du cours.

> [!abstract] PI

J'ai tout ce qu'il faut. Voici le déroulé de la session :

# Probe
## Sondage initial

Périmètre : du début du support (diap. 1) jusqu'à la diapo ARP exclue → 5 concepts du syllabus : **Architecture TCP/IP et modèles en couches**, **Interconnexion des réseaux et encapsulation**, **Commutation de paquets et de circuits ; modes connecté et datagramme**, **Trame Ethernet et routage**, **Adressage IPv4 et masques**.

Avant toute nouvelle matière, je dois d'abord retravailler les **7 blocs FSRS dus** (révisions espacées), en commençant par ceux sur l'architecture en couches. Aucun quiz antérieur n'est indexé pour ces concepts, donc je pars sur des formulations neuves.

**Bloc dû n°1 — Architecture TCP/IP et modèles en couches** (revision FSRS, formulation différente de la précédente) :

> [!failure] Quiz — incorrect ✗
> Dans le modèle OSI, quelle couche est responsable de la « transmission fiable sur le support physique » entre deux équipements directement connectés (délimitation des trames, contrôle d'erreurs, adresses MAC) ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS d'un bloc dû (contexte changé). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La couche Physique (couche 1)
> 2. La couche Réseau (couche 3)
> 3. La couche Liaison de données (couche 2)
> 4. La couche Transport (couche 4)
>
> Réponse choisie : 2. La couche Réseau (couche 3)
> Résultat : incorrect ✗
> Bonne réponse : 3. La couche Liaison de données (couche 2)
> Confiance : sûr
>
> Explication :
> D'après le support (Cours RE202, diap. 16 et 17) : la couche Liaison de données (couche 2) « assure la transmission fiable sur le support physique », avec les sous-couches LLC/MAC ; la couche Physique (couche 1) se contente de transporter les signaux électriques/optiques. La couche Réseau (3) gère l'acheminement et l'adressage, le Transport (4) le bout-en-bout.
> ^quiz-48421791c2d3177c7101c970c0a96537a095d8f3b6a79f70f06bd57ee5b14e4a

> [!abstract] PI

Le lien sera re-ajouté après validation du Plan (le frontmatter `concepts` du fichier de session est encore vide — `md_log_set_concepts` n'est appelé qu'après approbation du Plan). Je continue les révisions dues.

**Bloc dû n°2 — TCP : fenêtrage et contrôle de flux** (revision FSRS, valeurs changées : ta dernière erreur portait sur les unités) :

> [!success] Quiz — correct ✓
> Une connexion TCP annonce une fenêtre de réception de 32 Ko (32 768 octets) et le RTT mesuré est de 40 ms. Quel est le débit maximal théorique obtenable sur cette connexion ?
> Concept du syllabus : TCP : fenêtrage et contrôle de flux
>
> Contexte :
> Révision FSRS d'un bloc dû (valeurs changées par rapport à la question précédente). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 6 553,6 bit/s
> 2. 6 553 600 bit/s
> 3. 819 200 bit/s
> 4. 262 144 bit/s
>
> Réponse choisie : 2. 6 553 600 bit/s
> Résultat : correct ✓
> Bonne réponse : 2. 6 553 600 bit/s
> Confiance : sûr
>
> Note :
> fenetre*8/RTT
>
> Explication :
> Débit = taille de fenêtre × 8 / RTT (Cours RE202, partie 3, diap. 17–20) : 32 768 octets × 8 = 262 144 bits par RTT de 0,040 s, soit 262 144 / 0,040 = 6 553 600 bit/s. 819 200 bit/s oublie la conversion octets→bits ; 6 553,6 bit/s traite le RTT en millisecondes sans convertir en secondes ; 262 144 bit/s est la fenêtre exprimée en bits sans diviser par le RTT.
> ^quiz-edccf7bcf7fb2e23d928ffcf65f6c0273572a7ec3137e7efa36332b2f5bf4e46

> [!abstract] PI

Correct, bien joué (unité maîtrisée cette fois). 

**Bloc dû n°3 — Architecture TCP/IP et modèles en couches** (nouveau contexte : structure du modèle TCP/IP lui-même) :

> [!failure] Quiz — incorrect ✗
> Dans le modèle TCP/IP (modèle Internet) présenté dans le cours, combien de couches comporte la pile, et par quelle couche sont regroupées les fonctions des couches Application/Présentation/Session du modèle OSI ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS d'un bloc dû (contexte changé). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 3 couches — Application, Réseau, Physique
> 2. 7 couches — le modèle TCP/IP reprend telles quelles les 7 couches OSI
> 3. 5 couches — regroupées dans une couche « Application/Transport »
> 4. 4 couches — regroupées dans la couche Application
>
> Réponse choisie : 3. 5 couches — regroupées dans une couche « Application/Transport »
> Résultat : incorrect ✗
> Bonne réponse : 4. 4 couches — regroupées dans la couche Application
> Confiance : hésitant
>
> Explication :
> Le modèle TCP/IP comporte 4 couches (Cours RE202, diap. 14–15) : Application (qui englobe Application/Présentation/Session d'OSI), Transport, Internet/Réseau, et Accès au réseau (Liaison+Physique). Les PDU associées : Message, Segment TCP / Datagramme UDP, Datagramme IP, Trame.
> ^quiz-4273c075371fa6018c9c0f30b04ac9256702cb28d92e075745d91a0988b52888

> [!abstract] PI

Encore une erreur sur l'architecture (hésitant cette fois) — la confusion couche↔fonction persiste, je le note pour le Plan.

**Bloc dû n°4 — TCP : connexion, segmentation, séquences et acquittements** (ton point fragile noté : la raison d'une numérotation initiale non nulle) :

> [!success] Quiz — correct ✓
> Lors du handshake TCP (SYN), pourquoi l'expéditeur choisit-il un numéro de séquence initial (ISN) aléatoire et non nul plutôt que de commencer à 0 ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Révision FSRS d'un bloc dû (contexte changé). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Pour la sécurité et la fiabilité : éviter qu'un segment retardé d'une ancienne connexion soit confondu avec un segment de la nouvelle connexion
> 2. Parce que le protocole l'exige mécaniquement : le SYN doit être numéroté 1 pour être acquitté
> 3. Pour des raisons de performance : un ISN nul ralentirait l'établissement de la connexion
> 4. Cela n'a pas d'importance : seul l'acquittement final compte, pas la valeur initiale
>
> Réponse choisie : 1. Pour la sécurité et la fiabilité : éviter qu'un segment retardé d'une ancienne connexion soit confondu avec un segment de la nouvelle connexion
> Résultat : correct ✓
> Bonne réponse : 1. Pour la sécurité et la fiabilité : éviter qu'un segment retardé d'une ancienne connexion soit confondu avec un segment de la nouvelle connexion
> Confiance : sûr
>
> Explication :
> Le numéro de séquence initial non nul (choisi aléatoirement) évite qu'un segment périmé d'une connexion précédente, encore présent dans le réseau, soit interprété comme appartenant à la nouvelle connexion (Cours RE202, partie 3, diap. 11–16 : numérotation des octets échangés, acquittements cumulatifs). C'est une mesure de fiabilité/sécurité contre la confusion de segments, pas une contrainte mécanique du SYN ni un gain de performance.
> ^quiz-993475be1a4e035e0fd1ffc04c23d86057a115ebec0350fb47e1c1cfc4968440

> [!abstract] PI

Correct. 

**Bloc dû n°5 — TCP : connexion, segmentation, séquences et acquittements** (autre facette : sémantique de l'acquittement cumulatif) :

> [!success] Quiz — correct ✓
> A envoie à B deux segments portant respectivement les octets 1000–1499 puis 1500–1999. Après réception du premier segment uniquement, B renvoie un acquittement portant le numéro 1500. Que signifie cet acquittement ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Révision FSRS d'un bloc dû (contexte changé). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Que B a reçu 1500 octets au total depuis le début de la connexion, indépendamment de la numérotation de départ
> 2. Que B a reçu le segment 1500–1999 et que le segment 1000–1499 est perdu
> 3. Que B refuse la connexion et demande une retransmission complète depuis l'octet 0
> 4. Que B a bien reçu les octets 1000 à 1499 et attend désormais l'octet 1500 (acquittement cumulatif)
>
> Réponse choisie : 4. Que B a bien reçu les octets 1000 à 1499 et attend désormais l'octet 1500 (acquittement cumulatif)
> Résultat : correct ✓
> Bonne réponse : 4. Que B a bien reçu les octets 1000 à 1499 et attend désormais l'octet 1500 (acquittement cumulatif)
> Confiance : sûr
>
> Explication :
> TCP acquitte de façon cumulative (Cours RE202, partie 3, diap. 11–16) : ACK = n signifie « j'ai reçu tous les octets jusqu'à n−1, j'attends l'octet n ». ACK 1500 signifie donc que 1000–1499 sont reçus et que 1500 est attendu ; cela ne dit rien du second segment.
> ^quiz-48d62fd8cd8a9e88b00311e252d3735d5b5b32afec954195ff807d2d4d21daac

> [!abstract] PI

Correct. 

**Bloc dû n°6 — Architecture TCP/IP et modèles en couches** (autre angle : les unités de données de la pile) :

> [!failure] Quiz — incorrect ✗
> Dans la pile protocolaire TCP/IP représentée dans le cours, comment s'appelle l'unité de données (PDU) produite par la couche Internet (protocole IP) et transmise à la couche d'accès au réseau ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS d'un bloc dû (contexte changé). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Une trame
> 2. Un segment
> 3. Un datagramme
> 4. Un paquet générique sans nom propre
>
> Réponse choisie : 1. Une trame
> Résultat : incorrect ✗
> Bonne réponse : 3. Un datagramme
> Confiance : hésitant
>
> Explication :
> D'après la diap. 15 du cours : la couche Application produit un Message, la couche Transport un Segment TCP ou un Datagramme UDP, la couche Internet un Datagramme (IP), et la couche d'accès au réseau une Trame. « Paquet » est le terme générique de la commutation de paquets, pas le nom de la PDU de la couche 3.
> ^quiz-0f9406365c74713133dbc583cf0ca7ddb5cb375ff7812319e052fa80484504d9

> [!abstract] PI

Encore une confusion couche↔PDU (trame/datagramme) — le pattern se confirme sur ce concept.

**Bloc dû n°7 — Architecture TCP/IP et modèles en couches** (dernier bloc dû, formulation inversée) :

> [!success] Quiz — correct ✓
> Dans le rappel du modèle OSI (diap. 17), quelle couche a pour fonction « l'envoi et le routage des paquets de données » entre réseaux ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS du dernier bloc dû (formulation inversée : fonction → couche). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La couche Transport (couche 4)
> 2. La couche Réseau (couche 3)
> 3. La couche Physique (couche 1)
> 4. La couche Liaison de données (couche 2)
>
> Réponse choisie : 2. La couche Réseau (couche 3)
> Résultat : correct ✓
> Bonne réponse : 2. La couche Réseau (couche 3)
> Confiance : sûr
>
> Explication :
> Diap. 17 du cours : la couche Réseau (3) assure « l'envoi et routage des paquets de données » ; la Liaison (2) fait la « délimitation des unités d'informations et le contrôle d'erreurs » sur un lien direct ; le Transport (4) gère le « transport de bout en bout, fiable et non fiable » ; la Physique (1) la « transmission des données binaires ».
> ^quiz-16b8dbb880bbdede94341c9a114b1f7242b975c1f70e2ffc3c18eea3be1c773c

> [!abstract] PI

Les 7 révisions FSRS sont faites. Bilan : **TCP fenêtrage ✓, TCP connexion ✓✓**, mais **Architecture en couches : 3 erreurs sur 4** (confusion couche 2/3 et trame/datagramme persistante). Je passe maintenant au sondage des concepts du périmètre (début → avant ARP).

## Sondage avancé

Je vérifie d'abord l'index des quiz antérieurs pour chaque concept du périmètre :

> [!abstract] PI

Aucun quiz indexé pour ces concepts. Je sonde chaque fil du périmètre, un par un.

**Fil 1 — Interconnexion des réseaux et encapsulation** :

> [!success] Quiz — correct ✓
> Lorsqu'un réseau Ethernet doit communiquer avec un réseau Token Ring via un élément d'interconnexion, le cours (diap. 25–26) parle d'« encapsulation ». En quoi consiste concrètement cette encapsulation ?
> Concept du syllabus : Interconnexion des réseaux et encapsulation
>
> Contexte :
> Sondage diagnostique sur le périmètre début→ARP. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Envelopper les données d'un protocole dans l'unité de données d'un autre protocole, le temps de traverser le réseau intermédiaire
> 2. Traduire définitivement les adresses IP en adresses MAC dans les deux réseaux
> 3. Répéter le signal physique tel quel d'un support à l'autre sans aucune modification
> 4. Chiffrer les données de bout en bout entre les deux réseaux
>
> Réponse choisie : 1. Envelopper les données d'un protocole dans l'unité de données d'un autre protocole, le temps de traverser le réseau intermédiaire
> Résultat : correct ✓
> Bonne réponse : 1. Envelopper les données d'un protocole dans l'unité de données d'un autre protocole, le temps de traverser le réseau intermédiaire
> Confiance : sûr
>
> Note :
> Peux tu me rappeler ce qu'est un réseau Token Ring
>
> Explication :
> Diap. 24–26 du cours : l'adaptation des protocoles se fait « via extraction / encapsulation » — les données d'un réseau sont encapsulées dans l'unité de données du protocole du réseau traversé (ex. datagramme IP transporté dans une trame Ethernet, puis extrait/ré-encapsulé dans une trame Token Ring), l'élément d'interconnexion jouant le rôle de passerelle (gateway).
> ^quiz-d01721b23cef61f8c90253963791f35759f422f14bffa063c04128951fff95ca

> [!abstract] PI

Correct (et je répondrai à ta question sur Token Ring juste après). 

**Fil 2 — Commutation de paquets et de circuits ; modes connecté et datagramme** (statut « non vu ») :

> [!question] Quiz — Je ne sais pas
> Selon le tableau comparatif du cours (diap. 30), quelle différence essentielle distingue la commutation de paquets de la commutation de circuits au niveau de l'allocation des ressources ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Sondage diagnostique (concept non vu jusqu'ici). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les deux modes allouent les ressources de façon identique
> 2. Seule la commutation de circuits partage les ressources, la commutation de paquets n'alloue rien
> 3. Commutation de paquets : ressources partagées ; commutation de circuits : ressources dédiées
> 4. Commutation de paquets : ressources dédiées ; commutation de circuits : ressources partagées
>
> Réponse : Je ne sais pas (aucune tentative)
> Bonne réponse : 3. Commutation de paquets : ressources partagées ; commutation de circuits : ressources dédiées
> Confiance : hésitant
>
> Explication :
> Diap. 29–30 du cours : en commutation de paquets, l'allocation des ressources est partagée (les liens sont utilisés à la demande, chaque paquet acheminé indépendamment) ; en commutation de circuits, un chemin exclusif est dédié entre A et B pendant tout le dialogue, garantissant débit constant et latence prévisible mais moins de flexibilité et de résilience.
> ^quiz-a558a7129a6092f2cc9ee15c83b24ea4aefe0c4223d5f5682617fb613e939311

> [!abstract] PI

« Je ne sais pas » — écart réel, cohérent avec le statut « non vu ». Je sonde un deuxième aspect de ce fil (modes connecté/datagramme) :

> [!success] Quiz — correct ✓
> En commutation de paquets, que se passe-t-il pour l'ordre d'arrivée des paquets en mode non connecté (datagramme), d'après le cours (diap. 31) ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Sondage diagnostique. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les paquets sont détruits s'ils arrivent dans le désordre
> 2. L'ordre d'envoi est toujours garanti, comme en mode connecté
> 3. Chaque paquet est acquitté individuellement avant l'envoi du suivant
> 4. Les paquets peuvent suivre des chemins différents et la station réceptrice doit les réordonner pour reconstituer le message
>
> Réponse choisie : 4. Les paquets peuvent suivre des chemins différents et la station réceptrice doit les réordonner pour reconstituer le message
> Résultat : correct ✓
> Bonne réponse : 4. Les paquets peuvent suivre des chemins différents et la station réceptrice doit les réordonner pour reconstituer le message
> Confiance : deviné
>
> Note :
> il faudrar que tu fasses unn rappel sur mode connecté / mode non connecté
>
> Explication :
> Diap. 31–32 du cours : en mode non connecté (datagramme), « les paquets peuvent suivre des chemins différents et la station réceptrice doit les réordonner pour reconstituer le message », sans établissement de session, avec une latence faible. En mode connecté, l'ordre est garanti mais avec une latence d'établissement plus élevée.
> ^quiz-2025f1f82acbbfe9beefa3365c02b23458ba23d027cbe98379e1266c1c0e5697

> [!abstract] PI

Correct mais « deviné » — à consolider. 

**Fil 3 — Trame Ethernet et routage** (statut « non vu ») :

> [!failure] Quiz — incorrect ✗
> Dans la structure d'une trame Ethernet (diap. 33), que signifie un champ Longueur/Type dont la valeur est supérieure à 1500 ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Sondage diagnostique. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La trame est invalide et doit être rejetée par le récepteur
> 2. C'est une trame Ethernet II : le champ indique le type du protocole de couche supérieure transporté (ex. 0x0800 = IPv4, 0x86DD = IPv6)
> 3. C'est une trame 802.3 avec LLC : le champ indique la longueur des données, forcément supérieure à 1500 octets
> 4. Le champ indique le nombre de sauts restants avant la destination
>
> Réponse choisie : 1. La trame est invalide et doit être rejetée par le récepteur
> Résultat : incorrect ✗
> Bonne réponse : 2. C'est une trame Ethernet II : le champ indique le type du protocole de couche supérieure transporté (ex. 0x0800 = IPv4, 0x86DD = IPv6)
> Confiance : hésitant
>
> Note :
> je crois me rappeler que la longueur d'une trame ethernet est 1500 o  donc si supérieur, la trame est invalide
>
> Explication :
> Diap. 33 du cours : si le champ Len/Type ≤ 1500, c'est une trame 802.3 avec LLC et le champ donne la longueur des données ; si > 1500, c'est une trame Ethernet II et le champ est un Ethertype indiquant le protocole transporté (0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP, 0x8035 RARP).
> ^quiz-d73bcd90e9f94104c262779905999b9c3addfb6878282aafce0193ff0138c341

> [!abstract] PI

Erreur diagnostique intéressante : tu confonds la **taille max des données (1500 octets)** avec le **seuil du champ Len/Type**. Je sonde l'autre moitié du concept (le routage) :

> [!failure] Quiz — incorrect ✗
> D'après la diap. 34, quelle différence fait le cours entre routage statique et routage dynamique ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Sondage diagnostique. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Statique : les routes sont configurées manuellement et ne changent pas ; dynamique : les routes s'adaptent automatiquement aux changements du réseau
> 2. Il n'y a pas de différence : les deux termes désignent la même chose
> 3. Statique : un seul chemin est utilisé ; dynamique : plusieurs chemins sont utilisés simultanément
> 4. Statique : le chemin est fixé par la source ; dynamique : chaque routeur décide indépendamment du prochain saut
>
> Réponse choisie : 4. Statique : le chemin est fixé par la source ; dynamique : chaque routeur décide indépendamment du prochain saut
> Résultat : incorrect ✗
> Bonne réponse : 1. Statique : les routes sont configurées manuellement et ne changent pas ; dynamique : les routes s'adaptent automatiquement aux changements du réseau
> Confiance : hésitant
>
> Note :
> j'héssite avec la réponse 1
>
> Explication :
> Diap. 34 du cours : « Routage statique vs. dynamique : les routes sont configurées manuellement et ne changent pas vs. les routes s'adaptent automatiquement aux changements du réseau ». Les autres couples (à la source vs. saut par saut, déterministe vs. stochastique, chemin unique vs. multiple) sont des critères distincts du même tableau.
> ^quiz-028c525767734f2c45579ca61f55a9e00b51262cccaa10216f028d0ccca4c1ac

> [!abstract] PI

Autre confusion : « statique/dynamique » mélangé avec « à la source/saut par saut ». Dernier fil du périmètre :

**Fil 4 — Adressage IPv4 et masques** (statut « non vu ») :

> [!success] Quiz — correct ✓
> Que signifie la notation « /24 » dans l'adresse 192.168.10.25/24, et quelle est la partie réseau de cette adresse ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Sondage diagnostique. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. /24 signifie 24 hôtes possibles sur le réseau ; partie réseau = 192.168.0.0
> 2. /24 = 24 bits réservés au réseau (masque 255.255.255.0) ; partie réseau = 192.168.10.0, partie hôte = 25
> 3. /24 est une classe d'adresse particulière, distincte des classes A à E
> 4. /24 = 24 bits réservés à l'hôte ; partie réseau = 192.0.0.0
>
> Réponse choisie : 2. /24 = 24 bits réservés au réseau (masque 255.255.255.0) ; partie réseau = 192.168.10.0, partie hôte = 25
> Résultat : correct ✓
> Bonne réponse : 2. /24 = 24 bits réservés au réseau (masque 255.255.255.0) ; partie réseau = 192.168.10.0, partie hôte = 25
> Confiance : sûr
>
> Explication :
> Diap. 39–40 du cours : la notation CIDR /n indique le nombre de bits à 1 du masque (réseau) ; /24 équivaut à 255.255.255.0. Pour 192.168.10.25/24 : partie réseau 192.168.10.0, partie hôte 25. Les 0 et 255 de la partie hôte sont des valeurs spéciales (adresse réseau et adresse de diffusion).
> ^quiz-a613d24bb3620568a4fea375d178dac514b374b630181624b53f6ee0a13fbb1a

> [!abstract] PI

Correct. Je creuse un cran sur le même fil (les classes d'adresses) :

> [!success] Quiz — correct ✓
> L'adresse 172.16.5.4 appartient à quelle classe d'adresses IPv4, et combien de machines (hôtes) peut-on théoriquement adresser sur ce réseau ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Sondage diagnostique. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Classe D (224.0.0.0 – 239.255.255.255) : aucune, c'est du multicast
> 2. Classe C (192.0.0.0 – 223.255.255.255) : 256 − 2 = 254 hôtes
> 3. Classe B (128.0.0.0 – 191.255.255.255) : 65 536 − 2 = 65 534 hôtes
> 4. Classe A (1.0.0.0 – 127.255.255.255) : 16 777 216 − 2 hôtes
>
> Réponse choisie : 3. Classe B (128.0.0.0 – 191.255.255.255) : 65 536 − 2 = 65 534 hôtes
> Résultat : correct ✓
> Bonne réponse : 3. Classe B (128.0.0.0 – 191.255.255.255) : 65 536 − 2 = 65 534 hôtes
> Confiance : deviné
>
> Note :
> c'est de la déduction car tu donne les range de chaque classe. Note : il faudra faire un focus particulier sur ce thème (donner le masque, le nombre de machines, l'adresse broadcast etc...)
>
> Explication :
> Diap. 35–38 du cours : la classe est donnée par les premiers bits — classe A : 1.x–127.x (16 777 216 − 2 hôtes), classe B : 128.x–191.255.x (65 536 − 2 hôtes), classe C : 192.0.x–223.255.x (256 − 2 hôtes), classe D : 224–239 (multicast), classe E : 240–255 (expérimental). 172.16.5.4 tombe dans la classe B.
> ^quiz-53f42ac6e2796cd36dee4f4ab49bdc217c2a55f7b29b810d568743b14fbd77d8

> [!abstract] PI

Correct mais « deviné » (déduit des options) — il faudra un vrai focus là-dessus. Une dernière question de ce fil, sans les réponses dans les options :

> [!success] Quiz — correct ✓
> Pour le réseau 10.1.2.0/26, quel est le masque en notation décimale pointée et quelle est l'adresse de diffusion (broadcast) de ce réseau ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Sondage diagnostique, calcul demandé (les valeurs ne figurent pas dans les options telles quelles). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Masque 255.255.255.240 ; broadcast 10.1.2.15
> 2. Masque 255.255.255.192 ; broadcast 10.1.2.255
> 3. Masque 255.255.255.224 ; broadcast 10.1.2.31
> 4. Masque 255.255.255.192 ; broadcast 10.1.2.63
>
> Réponse choisie : 4. Masque 255.255.255.192 ; broadcast 10.1.2.63
> Résultat : correct ✓
> Bonne réponse : 4. Masque 255.255.255.192 ; broadcast 10.1.2.63
> Confiance : sûr
>
> Explication :
> Diap. 39–40 du cours : /26 = 26 bits réseau, soit un masque 255.255.255.192, laissant 6 bits d'hôte → 2^6 = 64 adresses, dont 62 utilisables (0 = adresse réseau, 63 = diffusion). L'adresse de broadcast est donc 10.1.2.63. /26 correspond à un bloc de 64 adresses, pas de 16 (/28), 32 (/27) ni 256 (/24).
> ^quiz-1d9794627868c5d8d8308ef02212b6a38e18b48aaf63bd449adab827b6169ca8

> [!abstract] PI

Bon calcul. Avant le Plan, un contrôle de raisonnement ciblé sur la confusion récurrente couche 2 / couche 3 :

## Vérification du raisonnement

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> En tes propres mots : quelle est la différence de rôle entre la couche Liaison de données (couche 2) et la couche Réseau (couche 3) du modèle OSI ? Donne un exemple concret de ce que fait chacune (adresses utilisées, type d'unité de données, portée : lien direct ou de bout en bout à travers plusieurs réseaux).
>
> Concept : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Contrôle de raisonnement après le sondage : plusieurs réponses sur les couches étaient erronées ou hésitantes. Explique librement, il n'y a pas de note automatique — c'est moi qui analyse ta réponse.
>
> Réponse : j'ai de la peine à identifier ce qu'est la couche liaison de donnée, j'ai besoin de revoir ça en profondeur

> [!abstract] PI

Analyse de ta réponse : tu confirmes toi-même que la couche Liaison de données est le point aveugle — ce n'est pas un détail, c'est la fondation sur laquelle reposent trame Ethernet, encapsulation et routage. Le Plan va donc la reconstruire en premier.

# Plan

## Approche

1. **Architecture TCP/IP et modèles en couches** (fragile, 3 erreurs/4 aux révisions) : reconstruire proprement les 7 couches OSI avec leurs fonctions, la pile TCP/IP à 4 couches, les PDU (Message/Segment/Datagramme/Trame) — avec un focus explicite sur la **distinction couche 2 (liaison, MAC, trame, lien direct) vs couche 3 (réseau, IP, datagramme, routage de bout en bout)**.
2. **Interconnexion et encapsulation** (déjà correct) : consolidation rapide.
3. **Commutation paquets/circuits et modes connecté/datagramme** (non vu, 1 « ne sais pas ») : Establish tableau comparatif + 3 phases du mode connecté.
4. **Trame Ethernet et routage** (2 erreurs diagnostiquées) : corriger la confusion « données max 1500 octets ≠ seuil Len/Type », champ Ethertype, puis les 4 critères de routage bien séparés (statique/dynamique ≠ source/saut-par-saut).
5. **Adressage IPv4 et masques** (solide mais partiellement deviné) : focus demandé — masque, nombre d'hôtes, adresse réseau/broadcast, classes.

## Carte de dépendances

```mermaid
graph TD
    A[OSI 7 couches + fonctions] --> B[Pile TCP/IP 4 couches + PDU]
    B --> C[Couche 2 vs 3 : liaison vs réseau]
    C --> D[Trame Ethernet : champs, Len/Type, Ethertype]
    C --> E[Encapsulation interconnexion]
    B --> F[Commutation paquets/circuits + modes]
    C --> G[Adressage IPv4 : classes, masque, hôtes, broadcast]
    D --> H[Routage : critères statique/dynamique, source/saut]
    E --> H
    G --> H
```

(Réponse à ta question : **Token Ring** = ancien réseau local en anneau (IEEE 802.5, « jeton sur anneau ») où une trame circule de station en station ; dans le cours il sert juste d'exemple de support hétérogène à interconnecter avec Ethernet, d'où l'encapsulation.)

Approuve-tu ce Plan pour qu'on passe à l'enseignement ?

> [!quote] YOU

oui. Penses à utiliser tous les types de quiz !

> [!abstract] PI

Plan approuvé. J'enregistre les concepts dans la note de session, puis les liens des quiz déjà répondus :


> [!abstract] PI

Passons à l'enseignement.

# Enseignement

## Nœud 1 — Architecture TCP/IP et modèles en couches

### Motivation
Toutes tes erreurs du sondage viennent d'un même endroit : confondre **qui fait quoi** entre les couches 2 et 3 (et leurs unités de données). Avant trame Ethernet, encapsulation ou adressage, il faut un modèle en couches solide — c'est la carte sur laquelle tout le reste se pose.

### Établissement
Deux modèles, à ne pas mélanger (Cours RE202, diap. 14–18) :

**Le modèle OSI (7 couches)**, de la couche 1 (bas) à la couche 7 (haut) :

| # | Couche | Fonction (diap. 17) |
|---|---|---|
| 7 | Application | Applications réseaux (HTTP, FTP, DNS…) |
| 6 | Présentation | Formatage et cryptage des données |
| 5 | Session | Établissement et maintien des sessions |
| 4 | Transport | Transport de bout en bout, fiable (TCP) et non fiable (UDP) |
| 3 | Réseau | Envoi et **routage** des paquets, **adressage logique (IP)** |
| 2 | Liaison | Délimitation des unités, contrôle d'erreurs sur un **lien direct**, **adresses MAC** |
| 1 | Physique | Transmission des données binaires (signaux électriques/optiques) |

**Le modèle TCP/IP (4 couches)** (diap. 15) : Application (fusionne 7+6+5 d'OSI) → Transport → Internet (≈ Réseau) → Accès au réseau (fusionne Liaison + Physique).

**Les PDU associées** — c'est là que tu as trébuché : chaque couche a *son* nom d'unité :
- Application → **Message**
- Transport → **Segment** (TCP) ou **Datagramme** (UDP)
- Internet/IP → **Datagramme** (IP)
- Accès réseau → **Trame**

La règle qui désamorce la confusion : la couche 2 parle **trames** et **MAC** sur un seul lien ; la couche 3 parle **datagrammes** et **IP** et fait traverser plusieurs réseaux.

### Lien
C'est la fondation de tout le périmètre : la trame Ethernet (nœud 4) est une unité de couche 2, le routage (nœud 4) une fonction de couche 3, et l'encapsulation (nœud 2) n'est que le passage d'une PDU d'une couche dans la trame de la couche inférieure.

### Vérification
Premier quiz, de type **order** — remets les 7 couches OSI dans l'ordre, de la couche 1 (la plus basse) à la couche 7 (la plus haute) :

> [!failure] Quiz — incorrect ✗
> Remets les 7 couches du modèle OSI dans le bon ordre, de la couche 1 (la plus basse, proche du câble) à la couche 7 (la plus haute, proche de l'application) :
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Vérification du nœud 1. Utilise Ctrl+↑/Ctrl+↓ pour réordonner. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Présentation
> 2. Transport
> 3. Session
> 4. Physique
> 5. Réseau
> 6. Application
> 7. Liaison de données
>
> Réponse choisie : 1. Application, 2. Présentation, 3. Session, 4. Transport, 5. Réseau, 6. Liaison de données, 7. Physique
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Ordre OSI (diap. 17 du cours), du bas vers le haut : 1 Physique (transmission binaire), 2 Liaison (trames, MAC, lien direct), 3 Réseau (routage, IP), 4 Transport (bout en bout, TCP/UDP), 5 Session, 6 Présentation, 7 Application. Mnémonique : de bas en haut on passe du câble à l'app, et couches 2 et 3 sont celles que tu confondais — Liaison = trame/MAC/lien direct, Réseau = datagramme/IP/routage.
> ^quiz-418bf3a1c63af0c38b0fd6aab5854c199f029d4576f88b990fcb783394755668

> [!abstract] PI

Tu as inversé le sens (Application en « 1 » au lieu de Physique) — erreur systématique et sûre, donc on corrige tout de suite avant d'avancer. Quiz de type **match**, ciblé sur la confusion couche↔fonction :

> [!success] Quiz — correct ✓
> Associe chaque couche OSI à sa fonction principale (diap. 17 du cours) :
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Vérification du nœud 1, ciblage couche 2 vs couche 3. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> l'ordre des réponses était inversé dans la question précédente, cela est du à inversement au niveau de l'affichage du quiz
>
> Explication :
> Diap. 17 : Physique (1) = transmission des données binaires ; Liaison (2) = délimitation + contrôle d'erreurs sur un lien direct, adresses MAC, trames ; Réseau (3) = envoi et routage des paquets, adressage IP, datagrammes ; Transport (4) = bout en bout, fiable (TCP) ou non fiable (UDP). La couche 2 ne voit qu'un seul lien ; la couche 3 fait traverser plusieurs réseaux.
> ^quiz-d9f8957d8af995c2e982799b5b5b3a2c23cac9f58efa6bd0066f4c1137cafef9

> [!abstract] PI

Mapping correct. Encore une vérification du nœud 1 sur les noms de PDU, cette fois en **cloze** :

> [!success] Quiz — correct ✓
> Complète les unités de données (PDU) de la pile TCP/IP (diap. 15) :
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Vérification du nœud 1. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Diap. 15 du cours : Message (Application) → Segment TCP / Datagramme UDP (Transport) → Datagramme IP (Internet) → Trame (accès réseau) → train binaire (physique). Chaque couche encapsule la PDU de la couche du dessus dans la sienne.
> ^quiz-813e093c425616d13b1f8b44232d1e28bfb353b789c3e7372f8c6245e8c3e840

> [!abstract] PI

## Nœud 2 — Interconnexion des réseaux et encapsulation

### Motivation
Tu as déjà bon sur l'encapsulation au sondage : ce nœud sert à l'ancrer dans le modèle en couches qu'on vient de poser — l'interconnexion, c'est précisément le moment où une PDU change de « contenant ».

### Établissement
Pourquoi interconnecter (diap. 21–24) : les supports sont hétérogènes (évolution rapide des technos, débits, distances, coûts différents). But : assurer la communication entre entités sur des supports hétérogènes et garantir l'interopérabilité des applications. Trois principes (diap. 24) :
- **Diviser pour régner** : segmenter pour performance, administration, sécurité.
- **Adaptation** : des signaux physiques et des protocoles — l'adaptation protocolaire se fait par **extraction / encapsulation**.
- **Filtrage** : contrôle des échanges.

Au niveau réseau (diap. 27–28) : on masque l'hétérogénéité des supports, on identifie les entités par **adresses IP**, et IP offre un service unifié à la couche 4 (UDP, TCP) quel que soit le support (filaire ou sans fil). L'élément d'interconnexion à un niveau donné est une **passerelle (gateway)**.

### Lien
L'encapsulation vue au nœud 1 (Message → Segment → Datagramme → Trame) *est* le mécanisme de l'interconnexion : quand une trame Ethernet arrive chez un routeur, le datagramme IP en est extrait, puis ré-encapsulé dans la trame du support suivant.

### Vérification

> [!success] Quiz — correct ✓
> Dans le vocabulaire du cours (diap. 24), comment appelle-t-on l'élément d'interconnexion opérant à un niveau (couche n) donné, par exemple un équipement qui fait le lien entre deux réseaux au niveau de la couche réseau ?
> Concept du syllabus : Interconnexion des réseaux et encapsulation
>
> Contexte :
> Vérification du nœud 2. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Une passerelle (gateway)
> 2. Un hub
> 3. Un répéteur de signaux
> 4. Un commutateur de paquets
>
> Réponse choisie : 1. Une passerelle (gateway)
> Résultat : correct ✓
> Bonne réponse : 1. Une passerelle (gateway)
> Confiance : sûr
>
> Explication :
> Diap. 24 du cours : « Élément d'interconnexion ↔ Passerelle (gateway) ». Selon le niveau choisi, on parle de répéteur (couche 1), pont/switch (couche 2), routeur ou passerelle (couche 3) — le terme générique du cours pour l'élément d'interconnexion à la couche n est « passerelle ».
> ^quiz-dd20f8d2a3a9514adcf56767ca88776fc0283e28f7e29914a0b592a02a336507

> [!failure] Quiz — incorrect ✗
> Remets dans l'ordre les trois phases d'une communication en mode connecté (analogie du téléphone, diap. 31) :
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Vérification du nœud 3 (type order). Utilise Ctrl+↑/Ctrl+↓ pour réordonner. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Transfert des données : tous les paquets suivent le même chemin, avec le numéro du circuit
> 2. Établissement de la connexion : paquet d'appel de A vers B, acquittement de B
> 3. Libération de la connexion : paquet de libération, ressources rendues disponibles
>
> Réponse choisie : 1. Libération de la connexion : paquet de libération, ressources rendues disponibles, 2. Transfert des données : tous les paquets suivent le même chemin, avec le numéro du circuit, 3. Établissement de la connexion : paquet d'appel de A vers B, acquittement de B
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Diap. 31 du cours, mode connecté (comme le téléphone) : 1) établissement de la connexion (paquet d'appel A→B trace le circuit, B confirme ou refuse), 2) transfert des données (tous les paquets suivent le même chemin et portent le numéro du circuit, pas l'adresse de B), 3) libération de la connexion (paquet de libération, ressources disponibles pour d'autres).
> ^quiz-643067f4fc18c88cb61b74f48e5638e73bdaa4d369c83f70234e97321555258f

> [!abstract] PI

Encore inversé (même phénomène d'affichage que tu as signalé). Je réexplique avec l'analogie et je re-vérifie autrement :

## Nœud 3 — Commutation de paquets et de circuits ; modes connecté et datagramme

### Motivation
Tu ne savais pas distinguer paquets/circuits au sondage : ce nœud pose le vocabulaire de base de la transmission, indispensable avant IP (qui est un mode datagramme).

### Établissement
**Commutation de paquets** (diap. 29) : le message est découpé en paquets (données + adresses source/destination), chaque paquet acheminé **indépendamment** selon la meilleure route ; ressources **partagées**, résilience élevée, débit/latence **variables**.

**Commutation de circuits** (diap. 30) : un chemin **exclusif et dédié** est négocié entre A et B pour toute la durée du dialogue ; débit constant, latence prévisible, mais flexibilité limitée et faible résilience.

**Mode connecté** (diap. 31) = « comme le téléphone » : **décrocher (établissement) → parler (transfert) → raccrocher (libération)**. En transfert, les paquets portent le **numéro du circuit**, pas l'adresse de B. **Mode datagramme** : pas de session, ordre non garanti, latence faible, le récepteur réordonne.

### Lien
IP fonctionne en mode **datagramme** (couche 3) ; la garantie d'ordre/fiabilité est laissée à TCP (couche 4) — d'où le « mode connecté » de TCP au-dessus d'un réseau en paquets.

### Vérification

> [!success] Quiz — correct ✓
> Pendant la phase de transfert d'une communication en mode connecté, que contiennent les paquets envoyés de A vers B ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Vérification du nœud 3 (formulation changée). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. L'adresse IP complète de B à chaque paquet, comme en mode datagramme
> 2. Rien : la phase de transfert n'utilise plus d'en-tête
> 3. Le numéro du circuit établi, et non plus l'adresse de destination B
> 4. Une copie du paquet d'appel initial
>
> Réponse choisie : 3. Le numéro du circuit établi, et non plus l'adresse de destination B
> Résultat : correct ✓
> Bonne réponse : 3. Le numéro du circuit établi, et non plus l'adresse de destination B
> Confiance : hésitant
>
> Explication :
> Diap. 31 du cours : en mode connecté, phase 2 « Transfert des données » — tous les paquets du message sont envoyés à B en suivant le même chemin et « contiennent le numéro du circuit et non plus l'adresse de B ». C'est le circuit qui a été tracé à l'établissement.
> ^quiz-488e242571dc472be93e23e866b84ae26ef3bc92a57130ac72afda4677d08a00

> [!abstract] PI

## Nœud 4 — Trame Ethernet et routage

### Motivation
Tes deux erreurs ici viennent d'une confusion précise : la **taille maximale des données (1500 octets)** n'a rien à voir avec la **valeur du champ Len/Type**. Ce nœud fixe la structure exacte de la trame, puis les critères de routage.

### Établissement
**Structure de la trame Ethernet 802.3** (diap. 33), de gauche à droite :

| Champ                          | Taille           | Rôle                                                                                                                                                                   |
| ------------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Préambule                      | 7 octets         | Synchronise l'horloge du récepteur                                                                                                                                     |
| SFD (Start of Frame Delimiter) | 1 octet          | Début effectif de la trame                                                                                                                                             |
| Adresse MAC destination        | 6 octets         |                                                                                                                                                                        |
| Adresse MAC source             | 6 octets         |                                                                                                                                                                        |
| Len/Type                       | 2 octets         | **≤ 1500** → trame 802.3, champ = longueur des données ; **> 1500** → trame Ethernet II, champ = type du protocole (0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP, 0x8035 RARP) |
| Données                        | 46 à 1500 octets | Charge utile (d'où le « 1500 » que tu confondais avec le seuil)                                                                                                        |
| FCS                            | 4 octets         | Détection d'erreurs                                                                                                                                                    |

**Le routage** (diap. 34) : diriger les paquets d'un point à un autre. Quatre critères **distincts**, deux à deux : à la source vs saut par saut ; déterministe vs stochastique ; chemin unique vs multiple ; **statique (routes configurées manuellement, ne changent pas) vs dynamique (s'adaptent automatiquement)**.

### Lien
La trame est l'unité de la couche 2 (nœud 1) : elle transporte un datagramme IP (couche 3) dans son champ Données quand Len/Type = 0x0800. Le routage est la fonction de couche 3 qui décide du prochain saut.

### Vérification — quiz de type **diagram** sur la structure de la trame :

> [!success] Quiz — correct ✓
> Dans la trame Ethernet ci-dessous, le champ « Len/Type » contient la valeur 0x0800. De quel type de trame s'agit-il, et quel protocole de couche supérieure transporte-t-elle ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Vérification du nœud 4 (diagram). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Trame 802.3 avec LLC, le champ indique une longueur de 2048 octets de données
> 2. Trame invalide : 0x0800 n'est pas une valeur autorisée du champ Len/Type
> 3. Trame Ethernet II transportant un paquet ARP
> 4. Trame Ethernet II transportant un datagramme IPv4
>
> Réponse choisie : 4. Trame Ethernet II transportant un datagramme IPv4
> Résultat : correct ✓
> Bonne réponse : 4. Trame Ethernet II transportant un datagramme IPv4
> Confiance : sûr
>
> Note :
> la valeur du chaps len/type est supérieur à 1500 donc décrit le datagramme utilisé. 0x0800 correspond bien à l'ipv4
>
> Explication :
> Diap. 33 du cours : Len/Type > 1500 → trame Ethernet II, le champ est un type de protocole. 0x0800 = IPv4 (0x86DD = IPv6, 0x0806 = ARP, 0x8035 = RARP). Attention à ne pas confondre avec la taille maximale des données (1500 octets), qui est une autre chose que la valeur du champ.
> ^quiz-f1d08dc1310ac68de92ce25ff2fd676c016c2a6f9d0c6d6be074a56a804de0fe

> [!success] Quiz — correct ✓
> Associe chaque valeur du champ Type d'une trame Ethernet II (diap. 33) au protocole transporté :
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Vérification du nœud 4 (type match). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : hésitant
>
> Note :
> c'est quoi RARP ?
>
> Explication :
> Diap. 33 du cours : 0x0800 = IPv4, 0x86DD = IPv6, 0x0806 = ARP, 0x8035 = RARP. Ces valeurs (> 1500) indiquent le protocole de couche supérieure ; une valeur ≤ 1500 indiquerait au contraire une longueur de données (trame 802.3/LLC).
> ^quiz-88b05bac55462955c61cf84ae01ec6874128cead7d16bfde87fe58f37c5dc4f7

> [!success] Quiz — correct ✓
> Un administrateur configure à la main les routes de son réseau et ne les change plus, même si la topologie évolue. D'après la diap. 34, de quel type de routage s'agit-il — et que se passe-t-il au contraire en routage dynamique ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Vérification du nœud 4 (contexte nouveau : scénario d'administration). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Routage dynamique : la décision de chemin est prise par chaque routeur intermédiaire ; en statique, elle est prise par la source
> 2. Routage statique : routes configurées manuellement et fixes ; en dynamique, les routes s'adaptent automatiquement aux changements du réseau
> 3. Routage à chemin unique : un seul chemin utilisé ; en dynamique, plusieurs chemins simultanés
> 4. Routage stochastique : le chemin varie selon des probabilités ; en statique, le chemin est toujours le même
>
> Réponse choisie : 2. Routage statique : routes configurées manuellement et fixes ; en dynamique, les routes s'adaptent automatiquement aux changements du réseau
> Résultat : correct ✓
> Bonne réponse : 2. Routage statique : routes configurées manuellement et fixes ; en dynamique, les routes s'adaptent automatiquement aux changements du réseau
> Confiance : sûr
>
> Explication :
> Diap. 34 : statique = routes configurées manuellement, ne changent pas ; dynamique = s'adaptent automatiquement aux changements. « Source vs saut par saut », « déterministe vs stochastique » et « chemin unique vs multiple » sont trois autres critères, indépendants — ne pas les mélanger.
> ^quiz-fb5698c322649e702262f9a30151289d010e7f9da8d5baf7d2013c218525a7c6

> [!failure] Quiz — incorrect ✗
> On vous attribue le bloc 10.20.0.0/20. Combien d'adresses hôtes utilisables (machines adressables) ce réseau comporte-t-il ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Vérification du nœud 5 (type numeric, calcul demandé — /20 n'a pas été vu en sondage). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> il reste 4 bits pour les machines moins deux adresses occupées par l adresse réseau et broadcast soit 2^4 - 2
>
> Explication :
> Diap. 39–40 du cours : /20 laisse 32 − 20 = 12 bits d'hôte → 2^12 = 4096 adresses au total, moins 2 réservées (adresse réseau = tous les bits hôte à 0, adresse de diffusion = tous à 1) → 4094 hôtes utilisables. Le masque correspondant est 255.255.240.0 et le broadcast 10.20.15.255.
> ^quiz-09b8f0fa85c6ac3e4c16a7e5ca1d4db59d4276074a203b49804b466886d70fca

> [!abstract] PI

Erreur de calcul (tu as compté 4 bits hôte au lieu de 12 : $32-20=12$, pas 4). Je corrige le nœud avant de continuer :

## Nœud 5 — Adressage IPv4 et masques

### Motivation
Tu maîtrises la notation /n mais le calcul « bits restants → nombre d'hôtes » a flanché sur /20. C'est purement arithmétique : **bits hôte = 32 − n**, puis $2^{\text{bits hôte}} - 2$.

### Établissement
Rappel (diap. 35–40) : adresse IPv4 = 32 bits = 4 octets, notation décimale pointée. Décomposition {Net#, Host#} : bits de poids fort = réseau, bits de poids faible = hôte. Le masque sépare les deux (diap. 39–40) : 1 = bit réseau, 0 = bit hôte. Notation CIDR /n = nombre de bits réseau. Valeurs spéciales de la partie hôte : tous les 0 = **adresse réseau**, tous les 1 = **adresse de diffusion (broadcast)** → hôtes utilisables = $2^{32-n} - 2$.

Classes (diap. 35–38) : A = 1–127 (8 bits réseau, $2^{24}-2$ hôtes), B = 128–191 (16 bits réseau, $2^{16}-2$), C = 192–223 (24 bits réseau, $2^8-2$), D = 224–239 (multicast), E = 240–255 (expérimental).

### Lien
Le masque sert à décider si deux adresses sont sur le **même réseau** — c'est la base du routage (nœud 4) et, plus tard, de l'ARP (quand la destination est sur le même réseau → acheminement direct).

### Vérification — nouveau calcul, préfixe différent :

> [!success] Quiz — correct ✓
> Pour le réseau 10.0.0.0/27, combien d'adresses hôtes utilisables comporte-t-il ? (bits hôte = 32 − 27, puis 2^bits − 2)
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Vérification du nœud 5 (type numeric, nouveau préfixe). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> l'adresse ipv4 est codée sur 32 bits donc on a 32-27=5 bits hotes soit 2^5 - 2 adresses dispos
>
> Explication :
> 32 − 27 = 5 bits d'hôte → 2^5 = 32 adresses, moins l'adresse réseau (…0) et le broadcast (…31) → 30 hôtes utilisables. Masque : 255.255.255.224. Erreur fréquente à éviter : ne pas confondre le nombre de bits réseau (27) avec les bits hôte (5) — on soustrait toujours de 32.
> ^quiz-41687a67e52011cfb6be57581e1ca0acf24f9b48e5b43cde9d034a97a3555987

> [!success] Quiz — correct ✓
> Complète pour le bloc 10.20.0.0/20 (diap. 39–40) :
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Vérification du nœud 5 (type cloze). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> /20 = 20 bits à 1 → trois premiers octets pleins (255.255.255) non : 20 bits = 8+8+4, le 3e octet vaut 11110000 = 240, le 4e vaut 0 → masque 255.255.240.0. Le bloc fait 2^12 = 4096 adresses : 10.20.0.0 à 10.20.15.255, donc broadcast = 10.20.15.255 (dernier bloc de 256 adresses entièrement à 1 dans la partie hôte).
> ^quiz-ac5eab8931aa2874eea9e08dc035e54c066c954d44f6d6e8518d424b509e964d

> [!abstract] PI

Tous les nœuds sont couverts. Avant de clôturer, une réflexion libre :

> [!question] Question
> Quels thèmes ou concepts te semblent encore opaques ou seulement partiellement clairs après cette session (même ceux que tu as réussis en devinant) ? Nomme-les librement.
>
> Réflexion de fin de session, sans bonne réponse attendue — tes thèmes seront notés dans la synthèse, sans changer ton statut de maîtrise.

> [!example] Answer
> je pense que je vais refaire une passe sur ce chapitre en entier plus tard, puis je verrais ce qui reste opaque

> [!abstract] PI

Merci — noté pour la synthèse. Je crée maintenant les cartes Anki atomiques de la session :

> [!abstract] PI

Session terminée. Bilan :

- **Acquis** : aucun concept ne passe `acquis` cette session (il faut une réponse correcte lors d'une session ultérieure) — TCP fenêtrage et TCP connexion ont été confirmés corrects en révisions FSRS.
- **Fragile** : les 5 concepts du périmètre (architecture en couches, interconnexion/encapsulation, commutation, trame Ethernet/routage, adressage IPv4) — avec des progrès nets en fin de session (match couche↔fonction, PDU en cloze, Ethertype, routage statique, calculs /27 et /20 tous corrects).
- **À faire ensuite** : ta passe complète sur le chapitre, en priorité la **distinction couche 2 (trame/MAC/lien direct) vs couche 3 (datagramme/IP/routage)** et les **calculs de masques/hôtes/broadcast** ($2^{32-n}-2$) ; 10 cartes Anki ont été créées dans `Cours::ArchitectureReseauxTCPIP` et `etat.md` est à jour.

> [!quote] YOU

ajoute un rappelle dans l agenda google pour la prochaine révision

> [!abstract] PI

C'est fait : **20 rappels Google Calendar créés** (un par bloc de quiz FSRS dû, dédupliqués par ID de bloc — aucun doublon possible).

La prochaine révision retombe aujourd'hui (2026-12-01, entre 18h25 et 20h57 selon les blocs) : les blocs les plus urgents concernent **Architecture TCP/IP et modèles en couches** (7 blocs) et **Commutation de paquets et de circuits** — exactement les zones fragiles de la session.


> [!quote] YOU

ok je suis de retour. Révisons cette partie encore une fois pour voir si je la maitrise mieux

> [!abstract] PI

Bienvenue ! Nouvelle session : je vérifie d'abord la file FSRS et le statut du log avant toute révision.

> [!abstract] PI

La session est toujours liée à `begin_to_arp.md`, et **20 blocs sont dus** — exactement ceux de la session précédente. C'est une session de révision : je re-quizze ces blocs avec des **contextes et valeurs changés**. Je consulte d'abord l'index des formulations récentes pour chaque concept :

> [!abstract] PI

# Probe
## Sondage initial

Je re-quizze les blocs dus avec des **formulations inédites** (comparées à l'index ci-dessus). On commence par les points faibles de la dernière session : l'architecture en couches.

**Révision 1 — Architecture TCP/IP et modèles en couches** (nouveau contexte : le rôle concret d'un équipement) :

> [!success] Quiz — correct ✓
> Un commutateur (switch) Ethernet du réseau local reçoit une trame dont le FCS indique une erreur de transmission : il la rejette. À quelle couche OSI appartient cette décision, et quelles adresses manipule-t-il ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : rôle d'un équipement concret). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Couche Liaison de données (2) — adresses MAC, trames, lien direct
> 2. Couche Réseau (3) — adresses IP, datagrammes, routage entre réseaux
> 3. Couche Physique (1) — signaux bruts, sans vérification d'erreur de trame
> 4. Couche Transport (4) — ports, fiabilité de bout en bout
>
> Réponse choisie : 1. Couche Liaison de données (2) — adresses MAC, trames, lien direct
> Résultat : correct ✓
> Bonne réponse : 1. Couche Liaison de données (2) — adresses MAC, trames, lien direct
> Confiance : hésitant
>
> Explication :
> Diap. 16–17 du cours : le contrôle d'erreurs sur le lien (FCS) et les adresses MAC relèvent de la couche Liaison de données (2), qui travaille sur un lien direct entre deux équipements. La couche Réseau (3) route des datagrammes IP entre réseaux ; la Physique (1) ne fait que transporter les signaux ; le Transport (4) gère le bout en bout.
> ^quiz-cb857aa515c522badcc84e9ad6913f5c9dde9e9c524c624b70f273cf09f1bd10

> [!abstract] PI

Correct (mais hésitant). 

**Révision 2 — Architecture TCP/IP et modèles en couches** (l'ordre des couches, formulé autrement) :

> [!success] Quiz — correct ✓
> Dans le modèle OSI, quelle couche se situe immédiatement au-dessus de la couche Réseau (couche 3), et immédiatement en dessous de la couche Session (couche 5) ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation par voisinage de couches, inédite). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La couche Liaison de données (couche 2)
> 2. La couche Transport (couche 4)
> 3. La couche Physique (couche 1)
> 4. La couche Présentation (couche 6)
>
> Réponse choisie : 2. La couche Transport (couche 4)
> Résultat : correct ✓
> Bonne réponse : 2. La couche Transport (couche 4)
> Confiance : sûr
>
> Explication :
> Ordre OSI du bas vers le haut (diap. 17) : 1 Physique, 2 Liaison, 3 Réseau, 4 Transport, 5 Session, 6 Présentation, 7 Application. La couche 4 Transport est donc entre Réseau (3) et Session (5) : transport de bout en bout, fiable (TCP) ou non (UDP).
> ^quiz-fa027dd850872b32b79a99621da3f504f81b3a16fb687fbfbd30183475c37484

> [!abstract] PI

Correct et sûr cette fois. 

**Révision 3 — Architecture TCP/IP et modèles en couches** (mapping TCP/IP ↔ OSI, autre sens) :

> [!success] Quiz — correct ✓
> Dans le modèle TCP/IP à 4 couches (diap. 15), quelles couches du modèle OSI sont regroupées dans la couche « Accès au réseau » ?
> Concept du syllabus : Architecture TCP/IP et modèles en couches
>
> Contexte :
> Révision FSRS (formulation inédite : couche basse du modèle TCP/IP). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les couches Liaison de données (2) et Physique (1) d'OSI
> 2. Aucune : la couche Accès au réseau n'existe pas dans le modèle OSI
> 3. Les couches Session (5) et Présentation (6) d'OSI
> 4. Les couches Réseau (3) et Transport (4) d'OSI
>
> Réponse choisie : 1. Les couches Liaison de données (2) et Physique (1) d'OSI
> Résultat : correct ✓
> Bonne réponse : 1. Les couches Liaison de données (2) et Physique (1) d'OSI
> Confiance : hésitant
>
> Explication :
> Diap. 15 du cours : la pile TCP/IP à 4 couches = Application (OSI 7+6+5), Transport (OSI 4), Internet (OSI 3), Accès au réseau (OSI 2+1 = Liaison + Physique). L'unité de données de cette couche basse est la trame, transmise au final comme train binaire.
> ^quiz-6a42747458d8fea122c87db0d6382d9245f03df7204fe40c20883b172bdec969

> [!abstract] PI

Architecture en progrès. Passons à la commutation (ton « ne sais pas » de la dernière fois) :

**Révision 4 — Commutation de paquets et de circuits** (nouveau contexte) :

> [!failure] Quiz — incorrect ✗
> Sur un lien partagé, deux utilisateurs envoient leurs données en même temps : chaque message est découpé en unités qui empruntent le lien à la demande, indépendamment les unes des autres. De quelle commutation s'agit-il, et que devient l'allocation des ressources dans l'autre mode ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Révision FSRS (formulation inédite, scénario concret). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Les deux modes partagent toujours les ressources de la même façon
> 2. Commutation de circuits (ressources dédiées) ; dans l'autre mode (paquets), les ressources sont partagées
> 3. Commutation de paquets (ressources partagées) ; dans l'autre mode (circuits), un chemin exclusif est dédié pendant tout le dialogue
> 4. Commutation de paquets, mais avec un chemin exclusif dédié comme en circuits
>
> Réponse choisie : 2. Commutation de circuits (ressources dédiées) ; dans l'autre mode (paquets), les ressources sont partagées
> Résultat : incorrect ✗
> Bonne réponse : 3. Commutation de paquets (ressources partagées) ; dans l'autre mode (circuits), un chemin exclusif est dédié pendant tout le dialogue
> Confiance : sûr
>
> Explication :
> Diap. 29–30 du cours : commutation de paquets = allocation partagée, paquets acheminés indépendamment, débit/latence variables, forte résilience. Commutation de circuits = chemin exclusif dédié (comme le téléphone), débit constant et latence prévisible, mais flexibilité limitée.
> ^quiz-3229710fbcdaa3f471497ad5ed0f018e14f413516b4266e15b81e424b3588f8e

> [!abstract] PI

Encore inversé — et sûr de lui : tu associes « partagé/à la demande » à la commutation de **circuits**, alors que c'est l'inverse. Je corrige :

**Rappel ciblé** : l'analogie du cours (diap. 30–31) — la **commutation de circuits, c'est le téléphone** : quand tu appelles, une ligne **exclusive et dédiée** t'est réservée pour toute la conversation (débit constant). La **commutation de paquets, c'est la poste/autoroute** : tes paquets partagent les liens avec tout le monde, à la demande, et peuvent emprunter des chemins différents.

**Révision 5 — même concept, formulation inversée** :

> [!success] Quiz — correct ✓
> Lors d'un appel téléphonique classique, une ligne exclusive est réservée entre les deux interlocuteurs pendant toute la durée de l'appel. Quelle commutation cela illustre-t-il, et quelle propriété des ressources en découle (contrairement à l'autre mode) ?
> Concept du syllabus : Commutation de paquets et de circuits ; modes connecté et datagramme
>
> Contexte :
> Révision FSRS (formulation inversée : analogie téléphonique explicite). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. La commutation de paquets : ressources partagées, paquets acheminés indépendamment
> 2. Le mode connecté, qui est identique à la commutation de paquets
> 3. Le mode datagramme : pas de réservation, ordre non garanti
> 4. La commutation de circuits : ressources dédiées, chemin exclusif, débit constant et latence prévisible
>
> Réponse choisie : 4. La commutation de circuits : ressources dédiées, chemin exclusif, débit constant et latence prévisible
> Résultat : correct ✓
> Bonne réponse : 4. La commutation de circuits : ressources dédiées, chemin exclusif, débit constant et latence prévisible
> Confiance : sûr
>
> Explication :
> Diap. 30–31 : l'appel téléphonique = commutation de circuits (ou mode connecté) : négociation d'un chemin exclusif dédié jusqu'à la fin du dialogue, débit constant, latence prévisible. En commutation de paquets (mode datagramme), les ressources sont partagées et chaque paquet est acheminé indépendamment.
> ^quiz-0f9c6fd3761bfa9b69e5314ffb4d88fee17c51986dc40b5d711fb9a2193e808d

> [!abstract] PI

Correct. Maintenant la trame Ethernet — je teste l'autre branche du champ Len/Type (≤ 1500), celle que tu n'as pas encore vue :

> [!success] Quiz — correct ✓
> Dans une trame reçue, le champ Len/Type contient la valeur décimale 800. Comment interpréter ce champ ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Révision FSRS (formulation inédite : branche ≤ 1500 du champ Len/Type). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. C'est une trame Ethernet II : 800 est le code du protocole transporté
> 2. 800 ≤ 1500 → trame 802.3 avec LLC : le champ indique la longueur des données (800 octets)
> 3. La trame est invalide car 800 ne correspond à aucun protocole connu
> 4. Le champ indique que la trame contient 800 trames encapsulées
>
> Réponse choisie : 2. 800 ≤ 1500 → trame 802.3 avec LLC : le champ indique la longueur des données (800 octets)
> Résultat : correct ✓
> Bonne réponse : 2. 800 ≤ 1500 → trame 802.3 avec LLC : le champ indique la longueur des données (800 octets)
> Confiance : sûr
>
> Explication :
> Diap. 33 du cours : si Len/Type ≤ 1500, c'est une trame 802.3 avec LLC et le champ donne la longueur des données en octets ; si > 1500 (ex. 0x0800 = 2048), c'est une trame Ethernet II et le champ est un Ethertype (type de protocole). Le seuil 1500 est aussi la taille maximale du champ Données, mais ce sont deux choses distinctes.
> ^quiz-d8c3285b1d7e7127a8c9a1895c7c8449ca44987ed54c3a8da314015d216c76d5

> [!abstract] PI

Correct. On vérifie le critère de routage que tu avais mélangé la dernière fois :

**Révision 7 — Trame Ethernet et routage** (routage à la source vs saut par saut) :

> [!success] Quiz — correct ✓
> Dans le routage « à la source » (source routing), qui décide du chemin complet que suivront les paquets — et qui décide dans le routage « saut par saut » (diap. 34) ?
> Concept du syllabus : Trame Ethernet et routage
>
> Contexte :
> Révision FSRS (formulation inédite : critère source vs saut par saut). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. À la source : chaque routeur choisit ; saut par saut : l'émetteur fixe tout le chemin
> 2. Les deux : la décision est identique, seul le nom change
> 3. À la source : l'émetteur fixe tout le chemin ; saut par saut : chaque routeur intermédiaire choisit le prochain saut
> 4. Ni l'un ni l'autre : c'est le protocole de transport qui décide du chemin
>
> Réponse choisie : 3. À la source : l'émetteur fixe tout le chemin ; saut par saut : chaque routeur intermédiaire choisit le prochain saut
> Résultat : correct ✓
> Bonne réponse : 3. À la source : l'émetteur fixe tout le chemin ; saut par saut : chaque routeur intermédiaire choisit le prochain saut
> Confiance : sûr
>
> Explication :
> Diap. 34 : « Routage à la source vs. saut par saut : la décision de chemin est prise par l'émetteur vs. par chaque routeur intermédiaire ». C'est un critère indépendant de statique/dynamique (routes manuelles vs adaptatives).
> ^quiz-e836bf9fe7329ec24ded236b49dab00781cae55080c332029cfb8593231655ea

> [!abstract] PI

Correct. Dernier fil : l'adressage, avec un calcul sur un préfixe inédit :

**Révision 8 — Adressage IPv4 et masques** (calcul numeric, nouveau préfixe) :

> [!success] Quiz — correct ✓
> Pour le réseau 172.16.0.0/22, combien d'adresses hôtes utilisables comporte-t-il ?
> Concept du syllabus : Adressage IPv4 et masques
>
> Contexte :
> Révision FSRS (type numeric, préfixe /22 inédit). Indique ta confiance (sûr / hésitant / deviné) dans le champ note. Réponds par un nombre entier.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> on fait 32-22 = 10 soit 2^10 - 2 adresses
>
> Explication :
> 32 − 22 = 10 bits d'hôte → 2^10 = 1024 adresses, moins l'adresse réseau (172.16.0.0) et le broadcast (172.16.3.255) → 1022 hôtes utilisables. Masque : 255.255.252.0. (Diap. 39–40 : valeurs spéciales de la partie hôte = 0 → réseau, 255/dernier → diffusion.)
> ^quiz-6263f4957fbc71f9fce40478036001b7c2d5c353add0fdf8b0f3688b7c82df54

> [!abstract] PI

Calcul juste. Je passe aux blocs TCP dus (hors périmètre mais à réviser) :

**Révision 9 — TCP : fenêtrage et contrôle de flux** (nouvelles valeurs) :

> [!success] Quiz — correct ✓
> Fenêtre de réception annoncée : 16 Ko (16 384 octets) ; RTT mesuré : 80 ms. Débit maximal théorique de la connexion ?
> Concept du syllabus : TCP : fenêtrage et contrôle de flux
>
> Contexte :
> Révision FSRS (valeurs changées : 16 Ko / 80 ms). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. 204 800 bit/s
> 2. 131 072 bit/s
> 3. 13 107,2 bit/s
> 4. 1 638 400 bit/s
>
> Réponse choisie : 4. 1 638 400 bit/s
> Résultat : correct ✓
> Bonne réponse : 4. 1 638 400 bit/s
> Confiance : sûr
>
> Note :
> on fait 16000*8/0.08
>
> Explication :
> Débit = fenêtre × 8 / RTT (diap. 17–20, partie 3) : 16 384 o × 8 = 131 072 bits par RTT de 0,080 s → 131 072 / 0,080 = 1 638 400 bit/s. 204 800 oublie le ×8 ; 13 107,2 traite le RTT en ms ; 131 072 oublie la division par le RTT.
> ^quiz-5d37942a9d731f4e04288c3b0a28e920fbe3401c5d5f2c3f4e3729271806c405

> [!abstract] PI

Correct. 

**Révision 10 — TCP : connexion, segmentation, séquences et acquittements** (handshake, nouvelle formulation) :

> [!success] Quiz — correct ✓
> Handshake TCP : A envoie un segment SYN avec numéro de séquence seq = 5000. B répond SYN+ACK avec seq = 9000 et ack = 5001. Que signifie la valeur ack = 5001 envoyée par B ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Révision FSRS (valeurs changées). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. B acquitte le SYN de A : le SYN consomme un numéro de séquence, B attend donc l'octet 5001
> 2. C'est une erreur : l'acquittement aurait dû être 5000
> 3. B indique qu'il a reçu 5001 octets de données de A
> 4. ack = 5001 est le numéro de séquence choisi par B pour sa réponse
>
> Réponse choisie : 1. B acquitte le SYN de A : le SYN consomme un numéro de séquence, B attend donc l'octet 5001
> Résultat : correct ✓
> Bonne réponse : 1. B acquitte le SYN de A : le SYN consomme un numéro de séquence, B attend donc l'octet 5001
> Confiance : sûr
>
> Explication :
> Diap. 11–16 (partie 3) : le segment SYN consomme un numéro de séquence. ACK = n signifie « tout reçu jusqu'à n−1, j'attends n » (acquittement cumulatif). Donc ack = 5001 = « SYN bien reçu (il compte pour 1), j'attends l'octet 5001 » ; seq = 9000 est le numéro initial de B, indépendant.
> ^quiz-6f6d1eca3dfa9711979c26895f9a4d3f8a5e9bf7955efcf6dc88312eed3f8ce0

> [!abstract] PI

Correct. 

**Révision 11 — TCP : connexion, segmentation, séquences et acquittements** (segmentation, lien avec la trame) :

> [!success] Quiz — correct ✓
> Pourquoi TCP découpe-t-il le flux de données en segments de taille limitée (MSS), et par quoi cette taille est-elle contrainte ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Révision FSRS (formulation inédite : MSS et lien avec la couche accès réseau). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Pour économiser la mémoire du récepteur, indépendamment du réseau
> 2. Pour que chaque segment tienne dans une trame du réseau sous-jacent : la MSS est contrainte par le MTU (ex. 1500 octets en Ethernet, MSS typique 1460 octets)
> 3. Ce n'est pas nécessaire : TCP envoie toujours le flux en un seul segment
> 4. Pour des raisons de chiffrement uniquement : seuls les petits segments peuvent être chiffrés
>
> Réponse choisie : 2. Pour que chaque segment tienne dans une trame du réseau sous-jacent : la MSS est contrainte par le MTU (ex. 1500 octets en Ethernet, MSS typique 1460 octets)
> Résultat : correct ✓
> Bonne réponse : 2. Pour que chaque segment tienne dans une trame du réseau sous-jacent : la MSS est contrainte par le MTU (ex. 1500 octets en Ethernet, MSS typique 1460 octets)
> Confiance : sûr
>
> Explication :
> Diap. 11–16 (partie 3) : TCP segmente le flux en segments dont la taille (MSS) doit permettre l'encapsulation dans une seule trame IP/Ethernet — d'où le lien avec le champ Données de la trame (46–1500 octets, diap. 33) : MSS typique 1460 octets en Ethernet. Chaque segment est numéroté (numérotation des octets) et acquitté cumulativement.
> ^quiz-36753d6a087bc6dc44a44dc0e1e5acb9c06388eb61845458f4df6ea8bebaa656

> [!abstract] PI

Toutes les révisions sont passées. J'indexe les nouveaux quiz et mets à jour `etat.md` :

> [!abstract] PI

Fin de session — réflexion libre avant les cartes :

> [!question] Question
> Après cette révision, quels thèmes ou concepts te semblent encore opaques ou seulement partiellement clairs ? Nomme-les librement.
>
> Réflexion de fin de session, sans bonne réponse attendue.

> [!example] Answer
> aucune

> [!abstract] PI

Aucun point opaque — bien. Je crée les cartes Anki de cette session de révision :

> [!abstract] PI

Bilan de cette session de révision :

- **Acquis** (corrects dans cette session ultérieure) : **Architecture TCP/IP et modèles en couches**, **Trame Ethernet et routage**, **Adressage IPv4 et masques** — notamment couche 2 vs 3, ordre OSI, mapping TCP/IP, Len/Type (les deux branches), routage source/saut, calcul /22.
- **Fragile** : **Commutation de paquets et de circuits** — tu as encore inversé paquets/circuits sur un scénario « lien partagé » (sûr de toi), corrigé ensuite avec l'analogie du téléphone. **Interconnexion** inchangé (fragile, non re-testé).
- **Ensuite** : 9 nouvelles cartes Anki dans `Cours::ArchitectureReseauxTCPIP` ; un point à retravailler avant l'examen : la distinction **paquets = partagé / circuits = dédié**.
