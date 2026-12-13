---
matiere: "ArchitectureReseauxTCPIP"
date: 2026-12-03
concepts: ["Résolution d’adresses et protocole ARP"]
---

> [!quote] YOU

utilise le skill teach pour m'aider à préparer un examen. Dans cette session, nous allons réviser le cours du protocole ARP à la partie 3 exclue.

> [!abstract] PI

Session prête : le log est actif sur `sessions/arp_to_pt3.md`, et la file FSRS ne contient aucun bloc dû pour ARP (les blocs dus concernent d'autres concepts — on y reviendra en fin de session si tu veux). Le concept **Résolution d'adresses et protocole ARP** est noté `non vu` dans `etat.md`. Je lance donc la phase de sondage, ancrée sur le cours (diap. 43–55, partie 1 — la partie 3 TCP/UDP est exclue comme demandé).

# Probe

## Sondage initial

Première question diagnostique — le problème fondamental que résout ARP :

> [!success] Quiz — correct ✓
> Pourquoi deux machines sur le même réseau physique ne peuvent-elles pas communiquer directement en utilisant uniquement leurs adresses IP ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Question de sondage initial. Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Parce que les adresses IP font 32 bits et ne tiennent pas telles quelles dans le champ d'adresse d'une trame Ethernet
> 2. Parce que la résolution est obligatoire même lorsque les deux machines sont sur des réseaux différents
> 3. Parce que les entités du réseau physique s'identifient par leur adresse de niveau 2, et qu'il faut la connaître pour acheminer la trame
> 4. Parce que le routeur convertit systématiquement chaque adresse IP en adresse MAC avant tout envoi
>
> Réponse choisie : 3. Parce que les entités du réseau physique s'identifient par leur adresse de niveau 2, et qu'il faut la connaître pour acheminer la trame
> Résultat : correct ✓
> Bonne réponse : 3. Parce que les entités du réseau physique s'identifient par leur adresse de niveau 2, et qu'il faut la connaître pour acheminer la trame
> Confiance : sûr
>
> Explication :
> D'après le cours (Cours RE202, diap. 43–44) : les entités réseau sont désignées par leur adresse de niveau 3 (IP), mais sur le réseau physique elles sont identifiées par leur adresse de niveau 2 « physique » (ex. MAC Ethernet). La résolution d'adresse consiste à obtenir l'adresse de niveau 2 d'une entité à partir de son adresse de niveau 3 — il n'existe pas de fonction de traduction simple entre les deux formats (diap. 46).
> ^quiz-674307debfe1db435af9772a23931e6120d81e06d484eaf76b9af80f5a5c364f

> [!abstract] PI

Correct et sûr. On continue le sondage sur la solution retenue (table statique vs découverte dynamique) :

> [!success] Quiz — correct ✓
> Pourquoi le cours préconise-t-il une solution hybride (découverte dynamique + table cache) plutôt qu'une table de traduction statique ou une découverte pure ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Parce qu'une table statique serait trop volumineuse et difficile à maintenir, et qu'une découverte pure coûterait trop en bande passante
> 2. Parce que la découverte dynamique seule est gratuite en bande passante
> 3. Parce qu'une table statique est interdite par la RFC 826
> 4. Parce que le cache ARP n'est utile que pour les adresses des routeurs
>
> Réponse choisie : 1. Parce qu'une table statique serait trop volumineuse et difficile à maintenir, et qu'une découverte pure coûterait trop en bande passante
> Résultat : correct ✓
> Bonne réponse : 1. Parce qu'une table statique serait trop volumineuse et difficile à maintenir, et qu'une découverte pure coûterait trop en bande passante
> Confiance : sûr
>
> Explication :
> D'après le cours (Cours RE202, diap. 45–46) : une table de traduction statique peut devenir volumineuse et difficile à maintenir ; la découverte par protocole réseau est automatique mais peut coûter en bande passante. La solution hybride retenue est la découverte dynamique (ARP) combinée à une table cache dynamique.
> ^quiz-27532bbcc3d758fc8860706a586cf44a9d438fc22d5d1f347d9c8dc73521957f

> [!abstract] PI

Encore correct. Sondage sur le mécanisme de la requête ARP :

> [!success] Quiz — correct ✓
> Lorsqu'une entrée IP↔MAC est absente de la table dynamique, comment se déroule l'échange ARP en fonctionnement normal ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Une requête « who has » en multicast à un groupe dédié ARP
> 2. Une requête « who has » en unicast directement à la machine cible
> 3. Une requête « is-at » en broadcast, à laquelle toutes les entités répondent
> 4. Une requête « who has » en broadcast (FF:FF:FF:FF:FF:FF), à laquelle seule l'entité cible répond par un « is-at » en unicast
>
> Réponse choisie : 4. Une requête « who has » en broadcast (FF:FF:FF:FF:FF:FF), à laquelle seule l'entité cible répond par un « is-at » en unicast
> Résultat : correct ✓
> Bonne réponse : 4. Une requête « who has » en broadcast (FF:FF:FF:FF:FF:FF), à laquelle seule l'entité cible répond par un « is-at » en unicast
> Confiance : sûr
>
> Explication :
> D'après le cours (Cours RE202, diap. 47 et 53) : si l'entrée IP↔MAC est absente de la table dynamique, l'entité envoie une requête ARP « who has » en broadcast (adresse Ethernet de destination FF:FF:FF:FF:FF:FF). Toutes les entités du réseau la reçoivent, mais seule l'entité cible est autorisée à répondre, par une réponse « is-at » en unicast qui complète la table dynamique.
> ^quiz-2f97f2a8d5d73efd9cac93845376c65dcf9b4870ba17a598260f5ff0df7cf623

> [!abstract] PI

Toujours correct. Sondage sur la structure du paquet ARP :

> [!failure] Quiz — incorrect ✗
> Dans un paquet ARP pour Ethernet/IP, quelles sont les valeurs des champs HLEN, PLEN et Operation (requête puis réponse) ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. HLEN = 4, PLEN = 6, Operation = 1 pour une requête et 2 pour une réponse
> 2. HLEN = 6, PLEN = 4, Operation = 1 pour une requête et 2 pour une réponse
> 3. HLEN = 8, PLEN = 4, Operation = 1 pour une requête et 2 pour une réponse
> 4. HLEN = 6, PLEN = 4, Operation = 2 pour une requête et 1 pour une réponse
>
> Réponse choisie : 3. HLEN = 8, PLEN = 4, Operation = 1 pour une requête et 2 pour une réponse
> Résultat : incorrect ✗
> Bonne réponse : 2. HLEN = 6, PLEN = 4, Operation = 1 pour une requête et 2 pour une réponse
> Confiance : hésitant
>
> Note :
> Il serait nécéssaire de réviser la structure du paquet arp
>
> Explication :
> D'après le cours (Cours RE202, diap. 51–52) : dans le cas Ethernet + IP, Hardware Type = 1, Protocol Type = 0x0800, HLEN = 6 octets (adresse Ethernet 48 bits), PLEN = 4 octets (adresse IP 32 bits), et Operation = 1 pour ARP Request (who has), = 2 pour ARP Reply (is-at).
> ^quiz-764684c4178252e3869b36b3d4ffa3d5dc7f9509b515f928a8d1a7a076bbf5dd

> [!abstract] PI

Noté — une vraie zone de fragilité sur la structure du paquet (HLEN). Continuons le sondage avec le scénario d'exercice du cours (diap. 55) :

> [!success] Quiz — correct ✓
> Caches ARP vides : la machine 192.168.1.1 envoie un paquet IP à 192.168.1.2, puis à 192.168.2.1. Quels échanges ARP ont lieu ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Aucune requête ARP pour 192.168.1.2 car le cache est déjà rempli par défaut
> 2. Une seule requête ARP pour 192.168.1.2, puis une requête ARP directement pour 192.168.2.1 en broadcast
> 3. Requête ARP pour la passerelle d'abord, puis pour 192.168.1.2
> 4. Requête ARP pour 192.168.1.2 (même réseau), puis requête ARP pour l'adresse de la passerelle du réseau 2, le routeur se chargeant de la suite
>
> Réponse choisie : 4. Requête ARP pour 192.168.1.2 (même réseau), puis requête ARP pour l'adresse de la passerelle du réseau 2, le routeur se chargeant de la suite
> Résultat : correct ✓
> Bonne réponse : 4. Requête ARP pour 192.168.1.2 (même réseau), puis requête ARP pour l'adresse de la passerelle du réseau 2, le routeur se chargeant de la suite
> Confiance : sûr
>
> Explication :
> D'après le cours (Cours RE202, diap. 43 et 55) : l'acheminement est direct si source et destination sont sur le même réseau physique, indirect via un routeur sinon. Avec des caches vides, 192.168.1.1 fait d'abord une requête ARP broadcast « who has 192.168.1.2 » (même réseau) ; pour 192.168.2.1 (réseau différent), il résout l'adresse MAC de la passerelle/routeur (ex. 192.168.1.254) par ARP, et c'est au routeur d'acheminer vers le réseau 2.
> ^quiz-e7b46072825bffd094cb90dc7f0fd7b5c8122f941eb73ae97582712c05c06b9d

> [!abstract] PI

Dernier sondage sur les limites d'ARP et la gestion du cache :

> [!success] Quiz — correct ✓
> Quelles sont les principales limites d'ARP et pourquoi son cache doit-il être géré avec un compromis temporel ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Le cache ARP conserve les entrées indéfiniment pour supprimer tout trafic de requêtes
> 2. ARP authentifie chaque réponse grâce à une signature dans le champ Operation
> 3. ARP ne fonctionne que dans un LAN et n'authentifie pas les réponses, ce qui le rend vulnérable au spoofing
> 4. ARP fonctionne de bout en bout sur Internet grâce aux routeurs qui relaient les requêtes
>
> Réponse choisie : 3. ARP ne fonctionne que dans un LAN et n'authentifie pas les réponses, ce qui le rend vulnérable au spoofing
> Résultat : correct ✓
> Bonne réponse : 3. ARP ne fonctionne que dans un LAN et n'authentifie pas les réponses, ce qui le rend vulnérable au spoofing
> Confiance : sûr
>
> Explication :
> D'après le cours (Cours RE202, diap. 48–49) : ARP fonctionne uniquement dans un réseau local (LAN), n'authentifie pas les réponses (vulnérable au ARP spoofing / Man in the Middle), et génère du trafic supplémentaire en cas de nombreuses requêtes. Le cache est un compromis : garder les correspondances assez longtemps pour limiter la charge, mais pas trop longtemps pour éviter les entrées obsolètes.
> ^quiz-b2dbc42e45b5cf23beec569d1b6d50f827e343c9056977753092530716a3df56

> [!abstract] PI

Le sondage a localisé ta frontière : solide sur le principe, le mécanisme et le scénario, mais **fragile sur la structure exacte du paquet ARP** (HLEN). J'indexe les 5 quiz répondus dans `etat.md`, puis je te présente le plan :

> [!abstract] PI

Les liens de quiz seront enregistrés après validation du plan (la frontmatter `concepts` de la note sera mise à jour à ce moment). Voici le plan :

## Sondage avancé

Inutile ici : le sondage initial a déjà couvert toutes les strates du concept ARP (problème, solution, mécanisme, structure, scénario, limites) et a localisé précisément le seul point fragile.

## Objectif de l’apprenant

Préparer l'examen en maîtrisant le protocole ARP tel que couvert par le cours (partie 1, diap. 43–55), la partie 3 (TCP/UDP) étant exclue.

## Vérification du raisonnement

Aucun contrôle supplémentaire nécessaire : chaque aspect a pu être évalué par quiz noté.

# Plan

## Approche

Tu maîtrises déjà le **pourquoi** d'ARP, le choix de la solution hybride, le mécanisme requête/réponse et le scénario multi-réseaux — on consolidera rapidement. Le cœur de la session sera la **structure exacte du paquet ARP** (ton point fragile : HLEN), construite champ par champ, puis l'**exercice de décodage de trames** (diap. 54) et le scénario de la diap. 55, pour finir sur les limites/sécurité et les évolutions.

## Carte de dépendances

```mermaid
graph TD
    A["N1: IP (niv.3) vs MAC (niv.2) — pourquoi résoudre"] --> B["N2: solution hybride ARP + cache"]
    B --> C["N3: requête who-has broadcast / réponse is-at unicast"]
    C --> D["N4: structure du paquet ARP (HTYPE, PTYPE, HLEN, PLEN, Op, Sender/Target)"]
    D --> E["N5: décodage de trames + scénario 2 réseaux (diap. 54-55)"]
    E --> F["N6: limites LAN/sans auth + évolutions (Proxy, Gratuitous, RARP, ND)"]
```

**Nœud prioritaire : N4** (ta seule erreur du sondage, avec hésitation).

> [!question] Question
> Ce plan te convient-il pour cette session de révision ARP ?
>
> 1. Oui, on démarre l'enseignement (Recommended)
> 2. Non, je veux modifier le plan d'abord

> [!example] Answer
> 1. Oui, on démarre l'enseignement (Recommended)

> [!abstract] PI

Concepts enregistrés. Je rattrape maintenant l'indexation des quiz du sondage :

> [!abstract] PI

# Enseignement

## Nœud 1 — Pourquoi la résolution d'adresses existe

### Motivation
Avant de voir ARP lui-même, il faut ancrer la vérité de base qui motive tout le protocole : sur un réseau physique, les machines ne se « voient » pas par leur adresse IP.

### Établissement
**Vérité inconditionnelle :** toute communication sur un réseau physique se fait par trames adressées en adresses de niveau 2 (physiques, ex. MAC Ethernet 48 bits) — l'adresse IP (niveau 3, 32 bits) sert à désigner l'entité de bout en bout, mais ne suffit pas à acheminer une trame localement. La résolution d'adresse, c'est obtenir l'adresse de niveau 2 d'une entité à partir de son adresse de niveau 3 (Cours RE202, diap. 43–44). Corollaire : même réseau physique → acheminement **direct** ; réseaux différents → acheminement **indirect** via un routeur (diap. 43).

### Lien
C'est le nœud racine de toute la carte : sans cette distinction niveau 2 / niveau 3, ARP n'a aucune raison d'exister.

### Vérification

> [!warning] Quiz — annulé
> La machine A connaît l'adresse IP de la machine B, située sur le même réseau Ethernet. Que doit-elle obtenir avant de pouvoir envoyer la trame à B ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification du nœud 1 (formulation différente du sondage). Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. Elle doit d'abord obtenir l'adresse MAC de la destination pour construire la trame Ethernet
> 2. Elle n'a besoin de rien de plus, l'adresse IP suffit dans l'en-tête Ethernet
> 3. Elle doit d'abord demander au routeur une autorisation d'envoi sur le réseau local
> 4. Elle doit d'abord convertir l'adresse IP en adresse IPv6
>
> Réponse : annulée (aucune réponse notée)
> ^quiz-44ac888307765f0efaeaf896ebed6bf4abe276a2c3ed72c1b2e0bd1b0c26776d

> [!quote] YOU

continue

> [!abstract] PI

Le quiz précédent a été annulé — je le relance (un quiz annulé n'apporte aucune information diagnostique) :

> [!success] Quiz — correct ✓
> La machine A connaît l'adresse IP de la machine B, située sur le même réseau Ethernet. Que doit-elle obtenir avant de pouvoir envoyer la trame à B ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification du nœud 1 (formulation différente du sondage). Indique ta confiance (sûr / hésitant / deviné) dans le champ note.
>
> Choix affichés :
> 1. Elle doit d'abord convertir l'adresse IP en adresse IPv6
> 2. Elle doit d'abord obtenir l'adresse MAC de la destination pour construire la trame Ethernet
> 3. Elle doit d'abord demander au routeur une autorisation d'envoi sur le réseau local
> 4. Elle n'a besoin de rien de plus, l'adresse IP suffit dans l'en-tête Ethernet
>
> Réponse choisie : 2. Elle doit d'abord obtenir l'adresse MAC de la destination pour construire la trame Ethernet
> Résultat : correct ✓
> Bonne réponse : 2. Elle doit d'abord obtenir l'adresse MAC de la destination pour construire la trame Ethernet
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 43–44 : une trame Ethernet est acheminée grâce à l'adresse MAC (niveau 2) de destination ; l'adresse IP (niveau 3) seule ne permet pas de construire cette trame. C'est exactement le rôle de la résolution d'adresse : obtenir l'adresse physique à partir de l'adresse logique.
> ^quiz-808d0954e25e9917ca3c019d7b779cea67157be5decb3967874ed5fe9d5bbe11

> [!abstract] PI

## Nœud 2 — Pourquoi ARP + cache (et pas une table statique)

### Motivation
La résolution est nécessaire à chaque envoi : la question devient « comment obtenir cette correspondance IP↔MAC sans la renseigner à la main sur chaque machine ? »

### Établissement
Trois familles de méthodes (Cours RE202, diap. 45) : traduction simple (parfois possible), **table statique** (volumineuse, difficile à maintenir), **découverte par protocole** (automatique, mais coûte en bande passante). La solution retenue est **hybride** : découverte dynamique par ARP, combinée à une **table cache dynamique** qui évite de re-demander à chaque paquet (diap. 46).

### Lien
Repose sur le nœud 1 : puisque la MAC manque à chaque envoi, on automatise sa découverte — mais on la mémorise localement pour ne pas payer le coût réseau à chaque fois.

### Vérification

> [!success] Quiz — correct ✓
> Quel est le rôle de la table cache associée à ARP dans le compromis entre coût réseau et fraîcheur des informations ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification du nœud 2 (formulation différente du sondage). Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. Configurer à la main chaque correspondance IP↔MAC sur chaque machine du réseau
> 2. Mémoriser les correspondances apprises dans un cache, pour éviter une requête ARP à chaque paquet
> 3. Interroger un serveur central d'annuaire à chaque envoi de paquet
> 4. Ne jamais mémoriser, et diffuser une requête à chaque paquet pour rester à jour
>
> Réponse choisie : 2. Mémoriser les correspondances apprises dans un cache, pour éviter une requête ARP à chaque paquet
> Résultat : correct ✓
> Bonne réponse : 2. Mémoriser les correspondances apprises dans un cache, pour éviter une requête ARP à chaque paquet
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 45–46 : la table statique devient volumineuse et difficile à maintenir ; la découverte pure coûte en bande passante à chaque résolution. Le cache ARP mémorise les correspondances récemment apprises pour éviter les requêtes inutiles, d'où la solution hybride ARP + table dynamique.
> ^quiz-0ecd3d73e94eb6fc1fd764ace94b48314f76ac2ed6b059e56d2616ad3dcc7449

> [!abstract] PI

## Nœud 3 — Le mécanisme requête/réponse ARP

### Motivation
Le cache étant vide au démarrage, il faut un mécanisme pour découvrir la MAC correspondant à une IP : qui demande, comment, et qui répond ?

### Établissement
Si l'entrée est absente du cache, l'entité envoie une **requête ARP « who has » en broadcast** (destination Ethernet `FF:FF:FF:FF:FF:FF`) ; toutes les entités la reçoivent, mais **seule la cible répond**, par une **réponse « is-at » en unicast** vers le demandeur (Cours RE202, diap. 47, 53). Dans la réponse, les rôles Sender/Target sont **inversés** : c'est la cible qui devient l'émetteur, et son adresse MAC renseigne le champ qui était vide dans la requête.

### Lien
Repose sur le nœud 2 : la requête broadcast est la « découverte dynamique », la réponse alimente le cache.

### Vérification

> [!success] Quiz — correct ✓
> Dans la réponse ARP (« is-at »), comment sont traités l'adresse de destination Ethernet et les champs Sender/Target par rapport à la requête ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification du nœud 3, sur le détail de l'inversion des rôles dans la réponse. Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. La réponse est unicast, mais les champs Sender et Target restent identiques à ceux de la requête
> 2. La réponse est aussi en broadcast, identique à la requête mais avec Operation = 2
> 3. La réponse est envoyée en multicast au groupe de toutes les machines du LAN
> 4. La réponse est unicast vers le demandeur, avec les champs Sender et Target inversés : la MAC recherchée passe dans Sender·HA
>
> Réponse choisie : 4. La réponse est unicast vers le demandeur, avec les champs Sender et Target inversés : la MAC recherchée passe dans Sender·HA
> Résultat : correct ✓
> Bonne réponse : 4. La réponse est unicast vers le demandeur, avec les champs Sender et Target inversés : la MAC recherchée passe dans Sender·HA
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 53 : dans l'ARP Reply envoyée en unicast au demandeur, les champs Sender et Target sont inversés par rapport à la requête — Target·HA (vide dans la requête, souvent 00:00:00:00:00:00) devient Sender·HA renseigné avec l'adresse MAC recherchée.
> ^quiz-107621e218a86bed81115bcde25441d2225dc9cb430e6269a2c90a3769c0354d

> [!abstract] PI

## Nœud 4 — Structure du paquet ARP (nœud prioritaire)

### Motivation
La requête broadcast partie, il reste à savoir **ce qui est mis dedans** : ARP doit fonctionner sur plusieurs types de réseaux (pas seulement Ethernet), donc le paquet ne peut pas supposer les tailles d'adresses — il doit les déclarer explicitement.

### Établissement
Le paquet ARP générique (Cours RE202, diap. 51–52) contient : Hardware·Type (=1 pour Ethernet), Protocol·Type (=0x0800 pour IP), **HLEN** = longueur de l'adresse matérielle **en octets**, **PLEN** = longueur de l'adresse de protocole en octets, Operation (=1 requête, =2 réponse), puis Sender·HA, Sender·IP, Target·HA, Target·IP. Comment aurais-je pu trouver HLEN moi-même ? Une adresse Ethernet fait 48 bits, donc $48/8 = 6$ octets → HLEN = 6 ; une adresse IPv4 fait 32 bits, donc $32/8 = 4$ → PLEN = 4.

### Lien
Repose sur le nœud 3 : ce sont exactement ces champs Operation=1/2 et Sender/Target qui distinguent la requête broadcast de la réponse unicast.

### Vérification

> [!success] Quiz — correct ✓
> Une adresse Ethernet fait 48 bits et le paquet ARP est destiné à IPv4. Quelle est la valeur du champ HLEN (longueur de l'adresse matérielle en octets) dans ce paquet ARP ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification du nœud 4 — calcul direct à partir de la taille des adresses. Indique ta confiance dans le champ note.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> 6*8=48 bits soit la taille d'une adresse MAC
>
> Explication :
> Cours RE202, diap. 51–52 : HLEN est la longueur de l'adresse matérielle en octets. Une adresse Ethernet (MAC) fait 48 bits = 6 octets, donc HLEN = 6 (et PLEN = 4 pour une adresse IPv4 de 32 bits). C'est le point sur lequel le sondage avait montré une hésitation (HLEN = 8 proposé).
> ^quiz-66fae474d45febe92149a0c8dee277e40f5890ae65b0bde7fa193a31e17cf50c

> [!abstract] PI

HLEN ancré par le calcul. Passons au décodage de trames (exercice de la diap. 54) :

## Nœud 5 — Décodage de trames et scénario multi-réseaux

### Motivation
À l'examen, on te donnera des trames en hexadécimal (diap. 54) : il faut savoir lire chaque champ. Prenons la première trame de l'exercice : `FF FF FF FF FF FF | 08 00 20 02 45 9E | 08 06 | 00 01 | 08 00 | 06 | 04 | 00 01 | 08 00 20 02 45 9E | 81 68 FE 06 | 00 00 00 00 00 00 | 81 68 FE 05`.

### Établissement
Lecture : destination = broadcast, source = `08:00:20:02:45:9E`, type Ethernet = `0x0806` (ARP), puis HTYPE=1, PTYPE=0x0800, HLEN=6, PLEN=4, **Operation = 0x0001 → requête « who has »**, Sender HA/IP = `08:00:20:02:45:9E` / `129.104.254.6`, Target HA = `00:00:00:00:00:00` (inconnue), Target IP = `129.104.254.5`. La deuxième trame est la réponse unicast (Operation = 2) avec les rôles inversés.

### Lien
C'est la mise en pratique concrète des nœuds 3 et 4 : mêmes champs, lus sur des octets réels.

### Vérification

> [!success] Quiz — correct ✓
> Dans la première trame de l'exercice (diap. 54), que valent le champ Operation et le type de trame, et que signifient-ils ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Décodage de la trame 1 de l'exercice (diap. 54), valeurs légèrement différentes du sondage. Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. Operation = 1 : c'est une requête « who has 129.104.254.5 » envoyée en broadcast par 129.104.254.6
> 2. Operation = 6 : la longueur de l'adresse matérielle
> 3. Operation = 2 : c'est une réponse « is-at » envoyée en unicast
> 4. Operation = 0x0806 : la trame est de type ARP et non IP
>
> Réponse choisie : 1. Operation = 1 : c'est une requête « who has 129.104.254.5 » envoyée en broadcast par 129.104.254.6
> Résultat : correct ✓
> Bonne réponse : 1. Operation = 1 : c'est une requête « who has 129.104.254.5 » envoyée en broadcast par 129.104.254.6
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 52–54 : dans la trame 1 (dest FF:FF:FF:FF:FF:FF, type 0x0806), le champ Operation vaut 0x0001 = ARP Request « who has » ; la cible 129.104.254.5 répondra par un ARP Reply (Operation = 2) en unicast. Sender IP = 81 68 FE 06 = 129.104.254.6 ; Target IP = 81 68 FE 05 = 129.104.254.5.
> ^quiz-08cfa308330a0e19e15f86950e8081fcfa71475f1b963a3480965a08c4bc88b5

> [!abstract] PI

Scénario multi-réseaux avec des valeurs neuves (variante de la diap. 55) :

> [!success] Quiz — correct ✓
> Caches ARP vides : 10.0.0.5 envoie un paquet IP à 10.0.0.9 (même réseau), puis à 10.1.0.3 (réseau différent, passerelle 10.0.0.1). Quels échanges ARP ont lieu ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Scénario de la diap. 55 avec des adresses différentes de celles du sondage. Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. ARP pour la passerelle d'abord, puis ARP pour 10.0.0.9
> 2. Une seule ARP pour 10.0.0.9, le paquet pour 10.1.0.3 étant routé sans ARP
> 3. ARP « who has 10.0.0.9 » en direct, puis ARP « who has 10.0.0.1 » (la passerelle) pour atteindre 10.1.0.3
> 4. ARP « who has 10.0.0.9 », puis ARP « who has 10.1.0.3 » en broadcast sur le réseau local
>
> Réponse choisie : 3. ARP « who has 10.0.0.9 » en direct, puis ARP « who has 10.0.0.1 » (la passerelle) pour atteindre 10.1.0.3
> Résultat : correct ✓
> Bonne réponse : 3. ARP « who has 10.0.0.9 » en direct, puis ARP « who has 10.0.0.1 » (la passerelle) pour atteindre 10.1.0.3
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 43 et 55 : même réseau physique → acheminement direct, donc ARP résout directement 10.0.0.9. Réseaux différents (10.1.0.3) → acheminement indirect via la passerelle : on résout par ARP l'adresse MAC de la passerelle (ex. 10.0.0.1), jamais celle de la destination finale, qui est sur un autre réseau.
> ^quiz-40e8ab368a4b83d0ef729cf916a50fc2b6c526c0645660c7e59537cb870d970c

> [!abstract] PI

## Nœud 6 — Limites, sécurité et évolutions d'ARP

### Motivation
Dernier nœud : savoir ce qu'ARP ne fait pas, et quoi le remplace ailleurs — classique à l'examen.

### Établissement
Limites (Cours RE202, diap. 49) : ARP ne fonctionne **que dans un LAN**, n'**authentifie pas** les réponses (vulnérable au *ARP spoofing* / *Man in the Middle*, diap. 48–50) et génère du trafic si nombreuses requêtes. Évolutions : **Proxy ARP** (une entité répond à la place d'une autre), **Gratuitous ARP** (met à jour les tables des voisins), **RARP** (historiquement, obtenir une IP depuis une MAC — remplacé par BOOTP/DHCP), et **ND (Neighbor Discovery)** qui remplace ARP en IPv6, basé sur ICMPv6 et plus sécurisé.

### Lien
Nœud final de la carte : il coiffe tout le mécanisme en disant où s'arrêtent ses garanties.

### Vérification

> [!success] Quiz — correct ✓
> Par quel protocole la résolution d'adresses est-elle remplacée en IPv6, et sur quelle base ?
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification du nœud 6 sur les évolutions. Indique ta confiance dans le champ note.
>
> Choix affichés :
> 1. DHCP, qui remplace définitivement ARP dans tous les réseaux
> 2. Aucun : ARP fonctionne aussi en IPv6 sans changement
> 3. ND (Neighbor Discovery), basé sur ICMPv6 et plus sécurisé
> 4. RARP, conservé tel quel en IPv6
>
> Réponse choisie : 3. ND (Neighbor Discovery), basé sur ICMPv6 et plus sécurisé
> Résultat : correct ✓
> Bonne réponse : 3. ND (Neighbor Discovery), basé sur ICMPv6 et plus sécurisé
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 49 : en IPv6, ARP est remplacé par ND (Neighbor Discovery), basé sur ICMPv6 et plus sécurisé. RARP servait historiquement à obtenir une IP à partir d'une MAC et a été remplacé par BOOTP/DHCP ; Proxy ARP et Gratuitous ARP sont des usages particuliers d'ARP en IPv4.
> ^quiz-40e906dfc99e1ff08e5c8505eedfc25cfc117c7da515e1826d24e84a4c9dcec4

> [!abstract] PI

Dernier verrou sur le point fragile (structure complète), sous forme d'association :

> [!warning] Quiz — annulé
> Dans un paquet ARP pour Ethernet/IP (diap. 51–52), associe chaque champ à sa valeur correcte.
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification finale du nœud 4 : associer chaque champ à sa valeur pour Ethernet/IP. Indique ta confiance dans le champ note.
>
> Réponse : annulée (aucune réponse notée)
> Confiance : sûr
> ^quiz-8ed72b978540cd985ca9efb4fb6d2dd215122ea4459f66bbc6523312cf2b7d34

> [!abstract] PI

Quiz annulé — je le relance :

> [!success] Quiz — correct ✓
> Dans un paquet ARP pour Ethernet/IP (diap. 51–52), associe chaque champ à sa valeur correcte.
> Concept du syllabus : Résolution d’adresses et protocole ARP
>
> Contexte :
> Vérification finale du nœud 4 : associer chaque champ à sa valeur pour Ethernet/IP. Indique ta confiance dans le champ note.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Cours RE202, diap. 51–52 : pour Ethernet + IPv4, Hardware·Type = 1 (Ethernet), Protocol·Type = 0x0800 (IP), HLEN = 6 octets (MAC 48 bits), PLEN = 4 octets (IPv4 32 bits) ; Operation = 1 (requête) ou 2 (réponse) selon le cas.
> ^quiz-f55c89641ae6bea3f84056e20910746db3a91bc8810b1469e41a222532a43e2e

> [!abstract] PI

Tous les nœuds sont validés. Je mets à jour `etat.md` :

> [!abstract] PI

`etat.md` à jour : le concept ARP passe de `non vu` à `fragile` (il ne deviendra `acquis` qu'après un quiz correct lors d'une prochaine session). Avant de clôturer la session :

> [!question] Question
> Avant de terminer : quels thèmes ou points du cours ARP te semblent encore opaques ou seulement partiellement clairs (même un doute minime) ?
>
> 1. Rien, tout est clair

> [!example] Answer
> 1. Rien, tout est clair

> [!abstract] PI

Tout est clair. Je lance la pipeline de fin de session — cartes Anki atomiques d'abord :

> [!abstract] PI

Session terminée. Récapitulatif :

- **Acquis** : aucun concept aujourd'hui (il faut un quiz correct lors d'une *prochaine* session).
- **Fragile** : **Résolution d'adresses et protocole ARP** — tout est correct en fin de session, avec une erreur corrigée en sondage (HLEN = 8 → 6, ancré par le calcul 48 bits / 8). 7 cartes Anki atomiques créées dans `Cours::ArchitectureReseauxTCPIP`, rappel de révision programmé.
- **À faire ensuite** : refaire un quiz ARP à la prochaine session pour passer le concept à `acquis` — et note que la file FSRS contient aussi 24 blocs dus sur d'autres concepts (couches TCP/IP, commutation, trame Ethernet, adressage IPv4, TCP), à réviser quand tu prépareras ces parties.
