---
matiere: "ArchitectureReseauxTCPIP"
date: 2026-12-05
concepts: ["Rôle de la couche transport et ports","UDP : datagramme, checksum et multiplexage","TCP : connexion, segmentation, séquences et acquittements","TCP : fenêtrage et contrôle de flux","TCP : contrôle de congestion"]
---
tu
> [!quote] YOU

utilises le skill teach pour récviser la partie 3 de ce cours en vue d'un partiel. Donc les protocoles TCP et UDP, la composition de leur datagrammes et segments, et surtout le systeme d'acquittement, de fenetrage et le tahoe.

> [!abstract] PI

# Probe

## Sondage initial

La note `S7/ArchitectureReseauxTCPIP/sessions/PT3.md` est bien reliée : la séance peut être journalisée. J’ai repéré des révisions FSRS échues sur TCP ; je les fais d’abord, avant le sondage sur le reste de la partie 3.

**Révision échue — TCP : connexion, segmentation, séquences et acquittements.**  
Un segment transporte les octets de séquence `5000` à `5599`. Le récepteur n’a encore rien signalé de perdu. Quel acquittement cumulatif annonce-t-il s’il a reçu ces octets ?  
*Repère de cours : support RE202, partie 3, diap. 21–22 — l’ACK indique le prochain octet attendu.* Inclue ton niveau de confiance dans la note si tu le souhaites.

> [!quote] YOU

tu dois utiliser les bridges de quiz ou ask_user_question pour tester mes connaissances

> [!success] Quiz — correct ✓
> Révision FSRS échue — si un segment TCP porte les octets de séquence 5000 à 5599 et que le récepteur les reçoit dans l’ordre sans trou, quel numéro d’acquittement cumulatif annonce-t-il ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Choisis le prochain octet attendu. Tu peux indiquer ta confiance dans la note facultative. Référence du cours : support RE202, partie 3, diap. 21–22 (ACK cumulatif = numéro du prochain octet attendu).
>
> Choix affichés :
> 1. 5599
> 2. 5600
> 3. 5000
>
> Réponse choisie : 2. 5600
> Résultat : correct ✓
> Bonne réponse : 2. 5600
> Confiance : sûr
>
> Explication :
> ✓ L’ACK vaut 5600 : il désigne le prochain octet attendu, donc tous les octets de séquence inférieure à 5600 sont implicitement acquittés. Le dernier octet reçu est 5599, mais l’ACK n’indique pas ce dernier octet. Source : support RE202, partie 3, diap. 21–22 (acquittement cumulatif).
> ^quiz-e92a11fe2accb7b90fe4ad94964454d90448fb34d60f46f8bfc34308c020d6e7

> [!success] Quiz — correct ✓
> Révision FSRS échue — un segment TCP commence au numéro de séquence 8200 et transporte 350 octets de données. Quel numéro de séquence porte le premier octet de données du segment suivant si les octets sont contigus ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Ici, raisonne en octets numérotés et non en numéros de segments. Tu peux indiquer ta confiance dans la note facultative. Référence du cours : support RE202, partie 3, diap. 13 et 21–22 (numérotation des octets).
>
> Choix affichés :
> 1. 8549
> 2. 8201
> 3. 8550
>
> Réponse choisie : 3. 8550
> Résultat : correct ✓
> Bonne réponse : 3. 8550
> Confiance : sûr
>
> Explication :
> Le segment couvre les octets 8200 à 8549 inclus : 350 octets au total. Le prochain octet commence donc à 8550. TCP numérote les octets transportés, pas les segments. Source : support RE202, partie 3, diap. 13 et 21–22.
> ^quiz-67a71ad3642055a383de29cd5f8aa9d9bc59469e2ee3c65acba545597761051e

> [!success] Quiz — correct ✓
> Révision FSRS échue — dans l’exemple du cours, l’émetteur a 2400 octets non acquittés en vol et reçoit un ACK annonçant une fenêtre de réception de 3600 octets à partir du prochain octet attendu. Quelle quantité d’octets supplémentaires peut-il envoyer au plus avant d’avoir besoin d’un nouvel ACK, en supposant qu’aucune autre limite n’intervient ?
> Concept du syllabus : TCP : fenêtrage et contrôle de flux
>
> Contexte :
> Distingue la taille totale annoncée de la fenêtre de la quantité déjà utilisée. Tu peux indiquer ta confiance dans la note facultative. Référence du cours : support RE202, partie 3, diap. 17–20 et 21–22 (fenêtre annoncée et octets non acquittés).
>
> Choix affichés :
> 1. 1200 octets
> 2. 2400 octets
> 3. 3600 octets
>
> Réponse choisie : 1. 1200 octets
> Résultat : correct ✓
> Bonne réponse : 1. 1200 octets
> Confiance : sûr
>
> Explication :
> La fenêtre autorise jusqu’à 3600 octets non acquittés, et 2400 sont déjà en vol. Il reste donc 3600 − 2400 = 1200 octets envoyables avant le prochain ACK. Source : support RE202, partie 3, diap. 17–20 et 21–22.
> ^quiz-4ae8d0b0d09d29efe999cb9739509ec371c365acccd89d6e042e2d9af8dc8ce0

> [!abstract] PI

Tu as raison : les questions de connaissance doivent passer par le bridge `quiz` (et les préférences par `ask_user_question`), pas rester en prose. J’ai maintenant lancé les trois révisions TCP par `quiz` ; tu les as réussies avec confiance. Le noteur n’a pas pu indexer leurs liens, car les concepts ne figurent pas dans le frontmatter actuel de `PT3.md`. Je poursuis le sondage par les bridges.

> [!failure] Quiz — incorrect ✗
> Sondage — quel énoncé décrit correctement l’en-tête du datagramme UDP ?
> Concept du syllabus : UDP : datagramme, checksum et multiplexage
>
> Contexte :
> Référence du cours : support RE202, partie 3, diap. 5–8, format du datagramme UDP et pseudo-en-tête. Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. Quatre champs de 16 bits : ports source/destination, longueur et checksum.
> 2. Quatre champs de 32 bits : adresses source/destination, longueur et checksum.
> 3. Cinq champs de 16 bits : ports, longueur, checksum et numéro de séquence.
>
> Réponse choisie : 3. Cinq champs de 16 bits : ports, longueur, checksum et numéro de séquence.
> Résultat : incorrect ✗
> Bonne réponse : 1. Quatre champs de 16 bits : ports source/destination, longueur et checksum.
> Confiance : hésitant
>
> Explication :
> L’en-tête UDP contient quatre champs de 16 bits : port source, port destination, longueur et checksum, soit 8 octets. Les adresses IP et l’identifiant de protocole apparaissent dans le pseudo-en-tête utilisé pour le checksum, pas dans l’en-tête UDP transmis. Source : support RE202, partie 3, diap. 5–8.
> ^quiz-e17b80bd25e8ec0493ef3ff68d43a0de117a3150274e9d499ac2ecd915acf4c0

> [!success] Quiz — correct ✓
> Sondage ciblé — quand UDP calcule son checksum, quel élément supplémentaire au segment UDP lui permet aussi de vérifier les adresses IP source et destination ?
> Concept du syllabus : UDP : datagramme, checksum et multiplexage
>
> Contexte :
> Question de suivi sur la distinction entre l’en-tête UDP transmis et les données auxiliaires du calcul. Référence du cours : support RE202, partie 3, diap. 7–8. Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. Un numéro de séquence ajouté à l’en-tête UDP pour valider l’ordre.
> 2. Un pseudo-en-tête, utilisé au calcul mais non transmis en UDP.
> 3. Un champ d’adresses dans l’en-tête UDP, transmis avec le datagramme.
>
> Réponse choisie : 2. Un pseudo-en-tête, utilisé au calcul mais non transmis en UDP.
> Résultat : correct ✓
> Bonne réponse : 2. Un pseudo-en-tête, utilisé au calcul mais non transmis en UDP.
> Confiance : hésitant
>
> Explication :
> Le pseudo-en-tête inclut les adresses IP source et destination, l’identifiant du protocole et la longueur UDP. Il contribue au calcul du checksum sans être transmis comme partie du datagramme UDP. Cela ne transforme pas UDP en protocole fiable et ordonné. Source : support RE202, partie 3, diap. 7–8.
> ^quiz-a4fccc957ecdea0789dc058fcbcd34c4f63d85e92a964112fb9b58613cbe9dae

> [!success] Quiz — correct ✓
> Sondage — avec TCP Tahoe, `cwnd` vaut 12 MSS et `ssthresh` vaut 8 MSS lorsqu’une perte de segment est détectée. Quelle action décrit le comportement de Tahoe après cette perte ?
> Concept du syllabus : TCP : contrôle de congestion
>
> Contexte :
> Ici, on teste la réaction à une perte, pas l’évolution normale de la fenêtre. Référence du cours : support RE202, partie 3, diap. 24–28, terminologie et algorithme Tahoe. Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. Fixer `ssthresh` à 6 MSS, garder `cwnd` à 12 MSS et continuer en avoidance.
> 2. Fixer `ssthresh` à 12 MSS, remettre `cwnd` à 6 MSS et continuer en avoidance.
> 3. Fixer `ssthresh` à 6 MSS, remettre `cwnd` à 1 MSS et repartir en slow start.
>
> Réponse choisie : 3. Fixer `ssthresh` à 6 MSS, remettre `cwnd` à 1 MSS et repartir en slow start.
> Résultat : correct ✓
> Bonne réponse : 3. Fixer `ssthresh` à 6 MSS, remettre `cwnd` à 1 MSS et repartir en slow start.
> Confiance : hésitant
>
> Explication :
> Tahoe divise la fenêtre courante par deux pour fixer `ssthresh` (12/2 = 6 MSS), puis remet `cwnd` à 1 MSS et repart en slow start. Ne pas confondre avec Reno, qui ajoute fast retransmit et fast recovery. Source : support RE202, partie 3, diap. 24–28.
> ^quiz-ea2c53df086b0c934c761ad1cbc6db6b19000fee00b26baa89016a5456c3046a

> [!success] Quiz — correct ✓
> Sondage — un même ordinateur exécute un serveur DNS et un serveur web. À quoi servent principalement les ports de transport dans cette situation ?
> Concept du syllabus : Rôle de la couche transport et ports
>
> Contexte :
> Référence du cours : support RE202, partie 3, diap. 2–3 et 5–10 (processus applicatifs et multiplexage/démultiplexage). Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. À choisir le prochain routeur qui acheminera le paquet IP.
> 2. À remettre les données reçues au bon service applicatif sur l’hôte.
> 3. À garantir que les octets arrivent dans l’ordre au service.
>
> Réponse choisie : 2. À remettre les données reçues au bon service applicatif sur l’hôte.
> Résultat : correct ✓
> Bonne réponse : 2. À remettre les données reçues au bon service applicatif sur l’hôte.
> Confiance : sûr
>
> Explication :
> Les adresses IP identifient les hôtes ; les ports permettent à la couche transport de multiplex-er les émissions et de remettre les données reçues au service ou processus visé. Les ports ne déterminent pas le prochain routeur et, seuls, ne garantissent pas l’ordre : cette fiabilité relève de TCP. Source : support RE202, partie 3, diap. 2–3 et 5–10.
> ^quiz-0f0df6d4652741738b4c0495a264ff563d4ee47bd63679612bf8d9804ddb5546

> [!failure] Quiz — incorrect ✗
> Sondage — quand TCP remet des données à IP, quelle est la relation correcte entre les données applicatives, le segment TCP et le datagramme IP ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Référence du cours : support RE202, partie 3, diap. 13 (TCP segmente le flot et chaque segment est encapsulé dans un datagramme IP). Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. Les données deviennent la charge utile d’un segment TCP, lui-même encapsulé dans IP.
> 2. Le datagramme IP devient une charge utile TCP, puis TCP l’encapsule dans un segment.
> 3. Un segment TCP et un datagramme IP sont deux noms pour la même unité.
>
> Réponse choisie : 2. Le datagramme IP devient une charge utile TCP, puis TCP l’encapsule dans un segment.
> Résultat : incorrect ✗
> Bonne réponse : 1. Les données deviennent la charge utile d’un segment TCP, lui-même encapsulé dans IP.
> Confiance : sûr
>
> Note :
> l encapsulation remonte les couches du modele
>
> Explication :
> TCP découpe le flot d’octets en segments, puis chaque segment est encapsulé dans un datagramme IP : données applicatives → segment TCP → datagramme IP. Segment TCP et datagramme IP sont deux unités distinctes. Source : support RE202, partie 3, diap. 13.
> ^quiz-15409174718473625910c6c51af962275f5487c7d5b94e30ab28b745d7c23796

> [!success] Quiz — correct ✓
> Sondage ciblé — à la réception, une machine reçoit un datagramme IP qui transporte TCP. Quel ordre décrit le traitement des enveloppes par les couches ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> On suit cette fois le chemin de réception, de l’extérieur vers les données applicatives. Référence du cours : support RE202, partie 3, diap. 13, et rappel sur l’encapsulation dans la pile TCP/IP. Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. IP et TCP traitent le datagramme en parallèle, sans ordre d’enveloppes.
> 2. TCP traite le datagramme, remet IP à l’application, puis IP restitue le flux.
> 3. IP traite le datagramme, remet le segment à TCP, puis TCP remet le flux à l’application.
>
> Réponse choisie : 3. IP traite le datagramme, remet le segment à TCP, puis TCP remet le flux à l’application.
> Résultat : correct ✓
> Bonne réponse : 3. IP traite le datagramme, remet le segment à TCP, puis TCP remet le flux à l’application.
> Confiance : sûr
>
> Explication :
> À la réception, on dépile les enveloppes en sens inverse de l’émission : IP lit son datagramme et remet la charge utile (segment TCP) à TCP ; TCP traite ensuite le segment et remet les données au bon service applicatif. Source : support RE202, partie 3, diap. 13 (encapsulation segment dans datagramme IP).
> ^quiz-f3d9582a48415c252eb1674bab1db79984f959dbe1ea8e4348d776e6a6e92c55

> [!question] Question
> Pour préparer au mieux le partiel, quel type d’exercice veux-tu prioriser ?
>
> Le périmètre est déjà clair : UDP/TCP, composition des datagrammes et segments, ACK, fenêtre et Tahoe. Cette réponse m’aidera à régler les exemples et le niveau de calcul.
>
> 1. Calculs et lecture de traces (Recommended)
> 2. Questions de cours et comparaisons
> 3. Un mélange des deux

> [!example] Answer
> 1. Calculs et lecture de traces (Recommended)

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Explique avec tes mots le chemin des données à l’émission, depuis l’application jusqu’à IP, puis le chemin inverse à la réception. Dans ton explication, précise ce que tu voulais dire par « l’encapsulation remonte les couches du modèle ».
>
> Concept : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Je cherche à départager un simple lapsus sur l’ordre des enveloppes d’un modèle mental inversé. Pas besoin de mémoriser les termes exacts : déroule juste le trajet et explique pourquoi.
>
> Réponse : je dois d'abord me corriger, l'encapsulation descend le modèle TCP/OSI : le paquet est émit au niveau applicatif, la charge est mise dans des segments TCP, puis encapsulés dans des datagrammes IP pour le transport. A la récéption, les datagrammes IP sont décapsulés, (ou au niveau des routeurs) puis on décapsule les segments TCP.

> [!abstract] PI

# Probe

## Sondage initial

J’ai d’abord revu les trois items TCP échus qui correspondaient directement au sujet : séquence/ACK, progression des numéros d’octet et fenêtre. Tu les as réussis tous les trois, avec confiance. Le sondage sur la couche transport et les ports est également réussi.

Deux points ressortent des questions notées :

- **UDP** : tu as d’abord inclus un numéro de séquence dans son en-tête, puis identifié le pseudo-en-tête de checksum. La composition de l’en-tête UDP est donc à stabiliser.
- **Encapsulation TCP/IP** : tu as inversé l’ordre à l’émission, tout en étant sûr ; la question de suivi sur le décapsulage à la réception est réussie. Il s’agit peut-être d’un lapsus, mais je vais rendre le sens d’encapsulation très explicite.

Sur **Tahoe**, tu as donné la bonne réaction à une perte — `ssthresh` divisé par deux, `cwnd` remise à `1 MSS`, reprise en slow start — mais avec hésitation. Je traiterai cette règle et sa distinction avec le contrôle de flux.

## Sondage avancé

Pas de sondage web avancé : tu veux réviser le périmètre du cours pour le partiel, et les questions du cours ont déjà fait apparaître les points à travailler.

## Objectif de l’apprenant

Tu privilégies les **calculs et la lecture de traces**, notamment autour des ACK, des fenêtres et de Tahoe, tout en voulant revoir UDP/TCP et leurs unités de transmission.

## Vérification du raisonnement

Tu t’es corrigé : à l’émission, les données descendent la pile ; le segment TCP est transporté dans un datagramme IP. À la réception, tu as bien décrit le décapsulage IP puis TCP. Deux précisions à ancrer : on parle ici des **données applicatives**, pas d’un « paquet » déjà formé au départ ; et un routeur traite IP pour acheminer le datagramme, il ne dépile pas normalement le segment jusqu’à TCP. La réponse confirme donc une bonne correction du sens général, avec une confusion initiale entre paquet et données applicatives.

Je vérifie maintenant le chemin de dépendances et les pièges classiques avant de te proposer un plan précis.

> [!success] Quiz — correct ✓
> Sondage — associe chaque champ de l’en-tête TCP à son rôle principal.
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Référence du cours : support RE202, partie 3, diap. 21–22 (schéma du segment et acquittements). Indique éventuellement ta confiance dans la note facultative.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Le Sequence Number indique le numéro du premier octet porté par ce segment ; l’Acknowledgment Number est le prochain octet attendu dans le sens opposé ; Window Size annonce la capacité d’acceptation du récepteur ; le checksum contrôle l’intégrité. Le schéma du cours montre ces champs dans l’en-tête TCP. Source : support RE202, partie 3, diap. 21–22.
> ^quiz-d01b5bf11735cf051590d735792c51bb56d96cbf005237928aadc09b833b1707

> [!abstract] PI

# Plan

## Approche

Je te propose de partir du sens des enveloppes — données applicatives → segment TCP ou datagramme UDP → datagramme IP — pour dissiper l’inversion apparue dans le sondage. On comparera ensuite les en-têtes UDP et TCP, puis on construira la fiabilité TCP à partir de la numérotation par octet et des ACK cumulatifs. Enfin, on fera dépendre le fenêtrage de ces ACK, en séparant **contrôle de flux** (`rwnd`) et **contrôle de congestion** (`cwnd`), avant de dérouler Tahoe sur des traces et des calculs.

Le support donne pour Tahoe une initialisation à `2 MSS`, une croissance exponentielle en slow start, puis `+1 MSS` par RTT en congestion avoidance ; à la perte, `ssthresh = cwnd/2` et `cwnd = 1 MSS`. Pour le partiel, on suivra ce modèle du cours, sans importer les variantes ou raffinements des RFC. Sources : support RE202, partie 3, diap. 24–28.

## Carte de dépendances

```mermaid
graph TD
    A["Données applicatives et encapsulation"] --> B["Ports : remise au bon service"]
    A --> C["UDP : datagramme et checksum"]
    A --> D["TCP : segment et flux d’octets"]
    D --> E["Séquences et ACK cumulatifs"]
    E --> F["Fenêtre glissante et contrôle de flux (rwnd)"]
    E --> G["Contrôle de congestion (cwnd)"]
    G --> H["TCP Tahoe : slow start, avoidance, perte"]
    F --> I["Lire et résoudre une trace TCP"]
    H --> I
```

Les concepts du cours concernés : [[syllabus#Rôle de la couche transport et ports|ports]], [[syllabus#UDP : datagramme, checksum et multiplexage|UDP]], [[syllabus#TCP : connexion, segmentation, séquences et acquittements|TCP, séquences et ACK]], [[syllabus#TCP : fenêtrage et contrôle de flux|fenêtrage]], [[syllabus#TCP : contrôle de congestion|congestion et Tahoe]].

Est-ce que tu valides ce plan pour qu’on commence l’enseignement, nœud par nœud ?

> [!question] Question
> Valides-tu ce plan pour qu’on commence l’enseignement, nœud par nœud ?
>
> Le plan suit les notions du cours et met l’accent sur les calculs et la lecture de traces, comme tu l’as choisi.
>
> 1. Oui, je valide
> 2. À modifier

> [!example] Answer
> 1. Oui, je valide

> [!abstract] PI

# Enseignement

## Nœud 1 — Transport : distinguer machine, service et enveloppe

### Motivation

Avant de décrire UDP ou TCP, clarifions à quoi sert la couche transport : un datagramme IP atteint une machine, mais sur cette machine plusieurs applications peuvent attendre des données. Et pour raisonner sur la composition, il faut aussi savoir quelle enveloppe contient quelle autre.

### Établissement

À l’émission, on descend la pile :

$$
\text{données applicatives}
\rightarrow
\text{données transportées par UDP ou segment TCP}
\rightarrow
\text{datagramme IP}
$$

Le port source/destination sert à la remise au service applicatif ; l’adresse IP désigne la machine. À la réception, l’hôte dépile en sens inverse : IP remet la charge utile à UDP ou TCP, puis le transport remet les données au service visé. Un routeur achemine selon IP ; il ne dépile pas le segment jusqu’à l’application.

Garde cette image : **la couche extérieure dépend du point de vue**. À l’émission, le datagramme IP enveloppe le segment TCP ; à la réception, on retire d’abord cette enveloppe IP.

### Lien

C’est le socle des deux formats qu’on va étudier : UDP met ses propres champs autour des données ; TCP ajoute aussi son en-tête, puis son segment est encapsulé par IP. Source : support RE202, partie 3, diap. 2–3 et 13.

### Vérification

Je vérifie d’abord la différence entre « identifier la machine » et « remettre au service ».

> [!success] Quiz — correct ✓
> Un hôte reçoit un datagramme IP destiné à son adresse, mais deux services attendent sur cette machine. Quelle information permet à la couche transport de choisir le service visé ?
> Concept du syllabus : Rôle de la couche transport et ports
>
> Contexte :
> Vérifie la différence entre identifier une machine et identifier un service. Référence : support RE202, partie 3, diap. 2–3 et 5–10. Tu peux indiquer ta confiance dans la note facultative.
>
> Choix affichés :
> 1. Le numéro du prochain routeur
> 2. L’adresse IP de destination seule
> 3. Le port de destination
>
> Réponse choisie : 3. Le port de destination
> Résultat : correct ✓
> Bonne réponse : 3. Le port de destination
> Confiance : sûr
>
> Explication :
> Le port de destination permet à UDP ou TCP de remettre les données au service applicatif visé sur l’hôte. L’adresse IP identifie l’hôte, pas à elle seule le processus ou service. Source : support RE202, partie 3, diap. 2–3 et 5–10.
> ^quiz-70050016edd67ba893feb8ca1874161d68ba49b2c403617508cf8b8fdcb25a07

> [!abstract] PI

## Nœud 2 — UDP : datagramme, en-tête et checksum

### Motivation

UDP est le contraste utile avec TCP : il remet directement des datagrammes sans connexion et sans garantir livraison ou ordre. Pour savoir exactement ce que cela signifie, regardons ce qu’il place réellement sur le réseau.

### Établissement

Un datagramme UDP, c’est **un en-tête UDP suivi des données**. L’en-tête contient quatre champs de 16 bits :

| Champ | Rôle |
|---|---|
| Port source | Service émetteur |
| Port destination | Service visé |
| Length | Longueur totale du datagramme UDP : en-tête + données |
| Checksum | Contrôle d’intégrité |

Quatre champs de 16 bits font un en-tête de **8 octets**. Il n’y a pas de numéro de séquence UDP : l’ordre n’est pas garanti par UDP.

Pour calculer le checksum, le cours ajoute un **pseudo-en-tête** avec les adresses IP source et destination, le protocole et la longueur UDP. Il contribue au calcul, mais **n’est pas transmis comme partie du datagramme UDP**. Ce détail rattache contrôle d’intégrité et bon adressage sans transformer UDP en transport fiable.

### Lien

Le port destination du nœud précédent choisit le service ; dans UDP, ce port est précisément un champ du datagramme. Les adresses IP identifient les machines autour de cette enveloppe. Source : support RE202, partie 3, diap. 5–10, surtout le schéma « Structure de Datagramme UDP » (diap. 7) et le pseudo-en-tête (diap. 8).

### Vérification

Je vérifie la taille de l’en-tête en partant de ses champs.

> [!success] Quiz — correct ✓
> Un datagramme UDP ne contient aucune donnée applicative. Combien d’octets occupe alors son en-tête ?
> Concept du syllabus : UDP : datagramme, checksum et multiplexage
>
> Contexte :
> Le cours montre quatre champs d’en-tête de 16 bits. Donne la taille en octets. Indique éventuellement ta confiance dans la note facultative. Référence : support RE202, partie 3, diap. 7.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> on a quatre champs de 16 bits = 2 octets
>
> Explication :
> Chaque champ d’en-tête UDP occupe 16 bits. Les quatre champs font donc 64 bits, soit 8 octets (64/8). Les données peuvent être absentes, mais l’en-tête reste présent. Source : support RE202, partie 3, diap. 7, schéma « Structure de Datagramme UDP ».
> ^quiz-df8b1e99776fe719e8ae2778b9a7ebbe8d944e6c6be30bfefcf820c096c27921

> [!success] Quiz — correct ✓
> Vérification de la note sur les unités — complète les deux quantités séparément.
> Concept du syllabus : UDP : datagramme, checksum et multiplexage
>
> Contexte :
> On clarifie si les 2 octets correspondent à un seul champ ou aux quatre champs cumulés. Référence : support RE202, partie 3, diap. 7.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> Un champ de 16 bits vaut 2 octets. Comme l’en-tête UDP contient quatre champs de cette taille, l’en-tête complet vaut 4 × 2 = 8 octets. Source : support RE202, partie 3, diap. 7, schéma « Structure de Datagramme UDP ».
> ^quiz-722451447dc92259e9a5abfcd2e5ec8768c0eb1956e1de85d6f92631ace8a193

> [!abstract] PI

## Nœud 3 — TCP : segment, numéros de séquence et ACK cumulatifs

### Motivation

Un flux traverse un réseau où des segments peuvent être perdus ou arriver dans le désordre. Pour reconstruire le flux, TCP doit pouvoir répondre à deux questions : « quels octets sont dans ce segment ? » et « jusqu’où ai-je reçu sans trou ? »

### Établissement

Un **segment TCP** comprend un en-tête TCP et éventuellement des données ; le segment entier devient la charge utile d’un datagramme IP. Dans le schéma du cours, l’en-tête de base contient notamment :

- les ports source et destination ;
- `Sequence Number` et `Acknowledgment Number` ;
- la taille d’en-tête, les indicateurs (`SYN`, `ACK`, `FIN`, etc.) ;
- `Window Size`, checksum et pointeur urgent ;
- des options éventuelles.

Le schéma indique un en-tête de base de **20 octets**, avant options. Source : support RE202, partie 3, diap. 21.

Point générateur : TCP numérote **les octets**, pas les segments. Si un segment commence à `SEQ = 900` et transporte 300 octets, il porte les octets 900 à 1199 inclus. Son suivant contigu commence donc à 1200.

L’ACK est **cumulatif** : il indique le prochain octet attendu dans le sens opposé. Si un segment arrive en avance mais qu’il manque encore les octets à partir de 900, le récepteur ne peut pas annoncer 1400 comme reçu en ordre ; il continue d’ACKer 900. Le segment en avance peut être gardé en mémoire s’il est dans la fenêtre.

### Lien

Le numéro de séquence définit la position des octets ; l’ACK indique la limite contiguë reçue. Cette relation permettra ensuite de calculer quels octets occupent la fenêtre et lesquels restent autorisés. Source : support RE202, partie 3, diap. 13 et 21–22.

### Vérification

Je vérifie maintenant le comportement d’un ACK cumulatif quand un segment arrive hors ordre.

> [!success] Quiz — correct ✓
> Le récepteur attend l’octet 900. Un segment contenant les octets 1200 à 1399 arrive avant celui qui porte 900 à 1199. Quel numéro d’ACK cumulatif le récepteur annonce-t-il encore ?
> Concept du syllabus : TCP : connexion, segmentation, séquences et acquittements
>
> Contexte :
> Le segment arrivé en avance peut être gardé en mémoire s’il est dans la fenêtre ; l’ACK indique toujours le premier octet manquant. Référence : support RE202, partie 3, diap. 21–22. Indique éventuellement ta confiance dans la note facultative.
>
> Choix affichés :
> 1. 900
> 2. 1200
> 3. 1400
>
> Réponse choisie : 1. 900
> Résultat : correct ✓
> Bonne réponse : 1. 900
> Confiance : sûr
>
> Explication :
> L’ACK reste 900 : les octets 900 à 1199 manquent, donc 900 est toujours le prochain octet attendu en ordre. La réception des octets 1200 à 1399 ne permet pas de faire avancer l’ACK cumulatif au-delà du trou. Source : support RE202, partie 3, diap. 21–22.
> ^quiz-6128392f95468e8ff7658cabae74eadcbee97e0f12fb4bf461872d794305a0b1

> [!abstract] PI

## Nœud 4 — TCP : fenêtre glissante et contrôle de flux

### Motivation

L’ACK simple « j’envoie un bloc, puis j’attends » laisse le lien inactif pendant les allers-retours. Pour mieux utiliser le réseau, TCP autorise plusieurs octets non acquittés en vol — mais sans dépasser ce que le récepteur est prêt à accepter.

### Établissement

La fenêtre annoncée par le récepteur, `rwnd`, est une **plage d’octets**. L’ACK fournit son bord gauche : le prochain octet attendu. Si le récepteur annonce `rwnd = 1000` à partir de `ACK = 2000`, il autorise les octets de séquence **2000 à 2999**.

Supposons que l’émetteur ait déjà envoyé 2000 à 2599 sans recevoir leur ACK. Ces octets occupent déjà une partie de la plage ; il peut donc encore envoyer 2600 à 2999, soit 400 octets. L’ACK fait avancer le bord gauche ; la fenêtre « glisse » avec lui.

Le point à retenir : `rwnd` n’est pas « autant d’octets supplémentaires quoi qu’il arrive ». C’est la capacité annoncée à partir de l’ACK ; les octets déjà en vol sont déjà dans la plage.

### Lien

Le nœud précédent nous donne le bord gauche de la fenêtre : l’ACK cumulatif. La fenêtre indique jusqu’où le récepteur accepte les octets au-delà de ce bord. C’est du **contrôle de flux** : protéger le récepteur. Source : support RE202, partie 3, diap. 17–20 et 21–22.

### Vérification

Je te donne une plage concrète pour vérifier à la fois son bord droit et les octets déjà occupés.

> [!success] Quiz — correct ✓
> Un ACK annonce `ACK = 2000` et `rwnd = 1000`. L’émetteur a déjà envoyé sans acquittement les octets 2000 à 2599. Quel est le numéro de séquence du premier octet encore autorisé à envoyer dans cette fenêtre ?
> Concept du syllabus : TCP : fenêtrage et contrôle de flux
>
> Contexte :
> La fenêtre annoncée couvre une plage qui commence à l’ACK et comprend 1000 octets. Donne le numéro du premier octet non encore envoyé dans cette plage. Référence : support RE202, partie 3, diap. 17–20 et 21–22. Indique éventuellement ta confiance dans la note facultative.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> La plage annoncée va de 2000 à 2999 inclus. Les octets 2000 à 2599 ont déjà été envoyés ; le premier octet encore disponible est donc 2600 (il restera 2600 à 2999, soit 400 octets). Source : support RE202, partie 3, diap. 17–20 et 21–22.
> ^quiz-03cc6a30eb6418ce3ddc3988a5aad0b40de9e1a29405338038893382448b2d5c

> [!abstract] PI

## Nœud 5 — Contrôle de congestion : TCP Tahoe

### Motivation

La fenêtre `rwnd` protège le récepteur, mais elle ne dit pas si les routeurs du réseau sont saturés. C’est un problème différent : il faut une limite liée au réseau, et une règle pour la faire évoluer quand sa capacité est inconnue.

### Établissement

TCP combine deux limites :

$$
\text{fenêtre d’émission} = \min(\text{rwnd},\text{cwnd})
$$

- `rwnd` vient du récepteur : « combien d’octets puis-je accepter ? » C’est le **contrôle de flux**.
- `cwnd` est l’estimation de l’émetteur sur ce que le réseau peut supporter. C’est le **contrôle de congestion**.

Dans le modèle Tahoe de ton support :

1. **Slow start** : `cwnd` commence à `2 MSS` ; elle double à chaque RTT.
2. À `ssthresh`, passage en **congestion avoidance** : `cwnd` augmente de `1 MSS` par RTT.
3. **Perte** : `ssthresh = cwnd/2`, `cwnd = 1 MSS`, puis reprise en slow start.

Le cours oppose Reno à Tahoe en ajoutant fast retransmit et fast recovery à Reno. Pour le partiel, retiens surtout le reset de Tahoe : **`cwnd` repart à `1 MSS`**, contrairement à la confusion classique avec une variante qui conserve une fenêtre plus grande. Source : support RE202, partie 3, diap. 24–28, en particulier la diapo 27 pour la règle Tahoe.

### Lien

Le fenêtrage du nœud précédent limitait les octets en vol selon ce que le récepteur peut absorber. Tahoe ajoute une limite distincte pour éviter de surcharger le chemin réseau ; l’émetteur respecte la plus petite des deux.

### Vérification

Je combine maintenant les deux limites et une perte Tahoe dans un seul état de trace.

> [!failure] Quiz — incorrect ✗
> Trace combinée — complète les valeurs d’émission puis l’état Tahoe après la perte.
> Concept du syllabus : TCP : contrôle de congestion
>
> Contexte :
> On suppose le modèle Tahoe du support, et on ignore toute limite autre que `rwnd` et `cwnd`. Source : support RE202, partie 3, diap. 25–28.
>
> Réponse choisie : (aucune)
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Explication :
> La fenêtre d’émission est min(rwnd,cwnd) = min(14,10) = 10 MSS. Avec 8 MSS déjà en vol, il reste 2 MSS à envoyer. À la perte, dans le modèle Tahoe de la diapo 27, ssthresh devient cwnd/2 = 5 MSS et cwnd repart à 1 MSS en slow start. Source : support RE202, partie 3, diap. 25–28.
> ^quiz-6b52543655ad3181fb3e37817c6658a54c3ad88a52db58d703ce93012d416bdc

> [!abstract] PI

La règle Tahoe après la perte est correcte, et tu as trouvé la limite totale de 10 MSS. Le point à corriger est la quantité **encore envoyable** : 8 MSS sont déjà en vol, donc il reste `10 − 8 = 2 MSS`, pas 8. `cwnd` borne le total en vol, pas un supplément à ajouter au vol existant. Je vérifie cette différence sur d’autres valeurs avant de passer à la suite.

> [!success] Quiz — correct ✓
> Réactivation ciblée — avec `rwnd = 18 MSS`, `cwnd = 12 MSS` et 7 MSS déjà en vol, combien de MSS supplémentaires peuvent être envoyées avant un nouvel ACK, au plus ?
> Concept du syllabus : TCP : contrôle de congestion
>
> Contexte :
> On re-teste la distinction que tu viens de manquer : capacité totale en vol versus octets supplémentaires. Nouvelles valeurs pour éviter de répéter le même calcul. Référence : support RE202, partie 3, diap. 25–28.
>
> Réponse choisie : (aucune)
> Résultat : correct ✓
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> la fenetre vaut min(rwnd, cwnd) soit 12 et 12-7 = 5
>
> Explication :
> La limite totale est min(18,12) = 12 MSS. Sept MSS sont déjà en vol, donc il reste 12 − 7 = 5 MSS envoyables. La fenêtre ne s’ajoute pas au volume déjà en vol : elle en fixe le maximum total. Source : support RE202, partie 3, diap. 25–28.
> ^quiz-ed2cebc047955795d1d871d1ca97955f83e66134e9f2bfec0120dd382972cb1b

> [!abstract] PI

La confusion entre la limite totale et le supplément est corrigée sur de nouvelles valeurs. Je vérifie maintenant la trajectoire propre à Tahoe : le passage du slow start à l’augmentation linéaire en congestion avoidance.

> [!failure] Quiz — incorrect ✗
> Trace Tahoe sans perte — complète les deux valeurs de `cwnd`.
> Concept du syllabus : TCP : contrôle de congestion
>
> Contexte :
> Le support initialise `cwnd` à 2 MSS et fait doubler `cwnd` à chaque RTT en slow start. À partir de `ssthresh`, il passe en congestion avoidance et croît ensuite de 1 MSS par RTT. Référence : support RE202, partie 3, diap. 27–28.
>
> Réponse choisie : (aucune)
> Résultat : incorrect ✗
> Bonne réponse : (non définie)
> Confiance : sûr
>
> Note :
> en slow start on incrément le cwnd de 1, puis ca augmente exponentiellement
>
> Explication :
> En slow start, `cwnd` double à chaque RTT : 2 → 4 → 8 MSS. En atteignant `ssthresh = 8 MSS`, TCP passe en congestion avoidance ; un RTT supplémentaire ajoute 1 MSS, donc `cwnd = 9 MSS`. Source : support RE202, partie 3, diap. 27–28.
> ^quiz-dd6bb8e831baf49b8a96a986d6aaaacfc8aefc3312d93b5dc34b0dddd4bbf752

> [!abstract] PI

Tu as inversé les deux régimes : **slow start double `cwnd` par RTT**, tandis que **congestion avoidance ajoute seulement `1 MSS` par RTT**. Pourquoi cette différence ? Au début, TCP explore rapidement la capacité : quand une fenêtre entière de segments revient acquittée, l’émetteur a reçu assez d’ACK pour augmenter sa fenêtre d’environ une fenêtre entière — d’où le doublement dans le modèle du cours. Une fois au seuil, il avance plus prudemment, d’un MSS par RTT.

Exemple du support : `2 → 4 → 8 MSS` en slow start ; si `ssthresh = 8 MSS`, le RTT suivant donne `9 MSS` en congestion avoidance. Je vérifie cette transition avec d’autres valeurs.

> [!success] Quiz — correct ✓
> Tahoe démarre ici avec `cwnd = 5 MSS` et `ssthresh = 10 MSS`. Sans perte, quelle valeur de `cwnd` obtient-on après un RTT en slow start puis un RTT en congestion avoidance ?
> Concept du syllabus : TCP : contrôle de congestion
>
> Contexte :
> Après le premier RTT, `cwnd` atteint le seuil et le RTT suivant relève de congestion avoidance. Indique éventuellement ta confiance dans la note facultative. Référence : support RE202, partie 3, diap. 27–28.
>
> Choix affichés :
> 1. 20 MSS
> 2. 11 MSS
> 3. 6 MSS
>
> Réponse choisie : 2. 11 MSS
> Résultat : correct ✓
> Bonne réponse : 2. 11 MSS
> Confiance : sûr
>
> Note :
> j'ai compris mon erreur précédente
>
> Explication :
> En slow start, `cwnd` double : 5 → 10 MSS. En atteignant `ssthresh`, Tahoe passe en congestion avoidance, qui ajoute 1 MSS par RTT : 10 → 11 MSS. Source : support RE202, partie 3, diap. 27–28.
> ^quiz-dcb5ae68506f1c9d05aa3074d9b5dfc0b995648ad0ebc40982c4c65a9b90e9de

> [!abstract] PI

### Synthèse pour le partiel

Le fil logique à reconstruire est :

1. **UDP** : datagramme = en-tête de 8 octets + données ; ports, longueur, checksum. Pas de numéro de séquence ni de garantie d’ordre/livraison. Le pseudo-en-tête aide au checksum mais ne fait pas partie du datagramme transmis.
2. **TCP** : segment = en-tête + données ; `SEQ` numérote les octets, `ACK` indique le prochain octet attendu. L’ACK est cumulatif.
3. **Fenêtre** : à partir de l’ACK, `rwnd` donne la plage acceptée par le récepteur. Les octets déjà en vol occupent déjà cette plage.
4. **Congestion/Tahoe** : limite totale en vol = `min(rwnd,cwnd)`. La quantité encore envoyable est cette limite moins ce qui est déjà en vol. En Tahoe : slow start double, congestion avoidance ajoute `1 MSS/RTT`, perte → `ssthresh=cwnd/2`, `cwnd=1 MSS`, reprise en slow start.

Pour une trace, déroule dans cet ordre : **SEQ et longueur → ACK du prochain octet attendu → plage annoncée → octets déjà en vol → limite `min(rwnd,cwnd)` → état Tahoe**.

Le schéma personnalisé Tahoe n’a pas pu être rendu par l’outil visuel ; je n’en ajoute donc pas de non vérifié. Le support de cours contient le mécanisme Tahoe à la **diapo 27** et son évolution à la **diapo 28** : [[sources/Cours%20RE202_2026_2027.md#TCP Tahoe|support RE202, partie 3]].

Quels thèmes te semblent encore opaques ou seulement partiellement clairs ? Nomme-les librement, même si ce n’est qu’un détail.

> [!question] Question
> Quels thèmes ou concepts te semblent encore opaques ou seulement partiellement clairs ?
>
> Nomme librement tous les points qui restent flous, même s’ils ne le sont qu’en partie. Cette réponse ne change pas les statuts de maîtrise.

> [!example] Answer
> aucun

> [!abstract] PI

Séance terminée. Tu as indiqué qu’aucun point ne restait opaque. Les **13 cartes Anki** ont été créées dans `Cours::ArchitectureReseauxTCPIP`, et le rappel de révision est programmé au **2 décembre à 09:00**.

- **Acquis :** aucun nouveau concept pour l’instant — il faudra une réussite lors d’une séance ultérieure pour les marquer acquis.
- **Fragile :** rôle des ports, datagramme UDP, séquences et ACK TCP, fenêtre de flux, congestion et Tahoe. Les confusions repérées sur la taille de l’en-tête UDP, les octets déjà en vol et les phases de croissance Tahoe ont été corrigées pendant la séance.
- **À revoir ensuite :** une trace mixte combinant `SEQ`/`ACK`, `rwnd`/`cwnd` et les transitions Tahoe. Référence principale : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.pdf`, partie 3, diap. 7, 13, 21–22 et 27–28.
