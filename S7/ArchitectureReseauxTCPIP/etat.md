---
matiere: ArchitectureReseauxTCPIP
---
# État d'apprentissage

| Concept | Statut | Dernière révision | Erreurs de compréhension |
|---|---|---|---|
| Architecture TCP/IP et modèles en couches | fragile | 2026-12-01 | Fonctions de Transport/Réseau OK, mais ordre des 7 couches et mapping couche↔fonction faux (Physique/Liaison confondus, réponse sûre) |
| Interconnexion des réseaux et encapsulation | fragile | 2026-12-01 | — |
| Commutation de paquets et de circuits ; modes connecté et datagramme | non vu | — | — |
| Trame Ethernet et routage | non vu | — | — |
| Adressage IPv4 et masques | non vu | — | — |
| Résolution d’adresses et protocole ARP | non vu | — | — |
| Service IP et datagramme IPv4 | fragile | 2026-10-09 | — |
| Fragmentation et réassemblage des datagrammes IP | fragile | 2026-10-10 | A d’abord interprété l’Offset comme des octets/bits (au lieu d’unités de 8 octets) ; le reste de fragment a aussi causé des erreurs dans l’exercice à options. Calcul de trous de réassemblage par intervalles réussi. |
| Sous-adressage, VLSM et agrégation de routes | non vu | — | — |
| Options IPv4 | non vu | — | — |
| Protocole ICMP, erreurs et outils ping/traceroute | non vu | — | — |
| IPv6 : adresses, datagramme et Neighbor Discovery | non vu | — | — |
| Rôle de la couche transport et ports | non vu | — | — |
| UDP : datagramme, checksum et multiplexage | non vu | — | — |
| TCP : connexion, segmentation, séquences et acquittements | fragile | 2026-12-01 | Handshake à 3 messages lu correctement sur schéma, mais raison de la numérotation non nulle inconnue (dontKnow) |
| TCP : fenêtrage et contrôle de flux | fragile | 2026-12-01 | Calcul débit = T×8/RTT faux (a répondu 10 au lieu de 10 485 600 bit/s, erreur d'unité/échelle) |
| TCP : contrôle de congestion | non vu | — | — |
