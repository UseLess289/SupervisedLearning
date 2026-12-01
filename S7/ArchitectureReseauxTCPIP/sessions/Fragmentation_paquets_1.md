# Probe

> [!question] Quiz
> Dans le cours, quel problème la fragmentation IP cherche-t-elle à résoudre ?
>
> Question diagnostique fondée sur le support : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 13–14. Ajoute dans la note un niveau de confiance (sûr / hésitant / au hasard).
>
> 1. Retrouver l’adresse MAC à partir d’une adresse IP
> 2. Choisir le meilleur chemin entre deux hôtes
> 3. Garantir que tous les datagrammes arrivent dans l’ordre
> 4. Adapter un datagramme à la MTU d’un réseau traversé


> [!success] Quiz — correct ✓
> Your answer: 4. Adapter un datagramme à la MTU d’un réseau traversé
> Correct answer: 4
>
> La fragmentation adapte la taille d’un datagramme aux MTU des réseaux traversés. Elle ne garantit ni l’ordre d’arrivée (cela relève d’autres mécanismes, notamment TCP), ni le choix de route, ni la résolution IP→MAC. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 13–14 (« Principe de la fragmentation »).


> [!question] Quiz
> Un fragment IPv4 porte un champ `Offset` égal à 100. À quelle position commence sa première donnée dans le datagramme d’origine ?
>
> Question de diagnostic : support `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute dans la note ton niveau de confiance (sûr / hésitant / au hasard).
>
> 1. Au 800ᵉ bit
> 2. Au 100ᵉ octet
> 3. Au 800ᵉ octet
> 4. Au 12 800ᵉ octet


> [!failure] Quiz — incorrect ✗
> Your answer: 1. Au 800ᵉ bit
> Correct answer: 3
>
> Note: unsure
>
> L’offset IPv4 est exprimé en unités de 8 octets : $100 \times 8 = 800$ octets depuis le début des données du datagramme d’origine. Il ne s’agit ni d’un nombre direct d’octets, ni de bits. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 (« Offset ») et 14 (« Décalage »).


> [!question] Quiz
> Dans le champ `Offset` IPv4, une valeur de 1 correspond à quel décalage par rapport au début des données du datagramme original ?
>
> Je vérifie si la confusion porte sur l’unité de l’offset. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Indique ta confiance dans la note.
>
> 1. 1 bit
> 2. 8 octets
> 3. 1 octet
> 4. 8 bits


> [!success] Quiz — correct ✓
> Your answer: 2. 8 octets
> Correct answer: 2
>
> Note: sure
>
> L’offset est compté en blocs de 8 octets : une valeur de 1 désigne donc un décalage de 8 octets. Ici, l’unité est l’octet (byte), pas le bit. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!question] Quiz
> Quelle interprétation des deux indicateurs IPv4 `DF` et `MF` est correcte ?
>
> Diagnostic à partir de `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Mets ton niveau de confiance dans la note.
>
> 1. DF indique le fragment initial ; MF indique que la fragmentation est permise
> 2. DF interdit la fragmentation ; MF signale d’autres fragments à suivre
> 3. DF indique le dernier fragment ; MF indique le premier fragment
> 4. DF signale d’autres fragments ; MF interdit la fragmentation


> [!success] Quiz — correct ✓
> Your answer: 2. DF interdit la fragmentation ; MF signale d’autres fragments à suivre
> Correct answer: 2
>
> `DF` signifie *Don’t Fragment* : la fragmentation est interdite. `MF` signifie *More Fragments* : d’autres fragments suivent, donc le fragment courant n’est pas le dernier. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!question] Quiz
> Dans l’exercice du cours, un lien a une MTU de 512 octets. À quoi correspond cette limite pour la fragmentation IP ?
>
> Question de diagnostic sur le prérequis « MTU ». Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 5–6 et exercice diapo 15. Indique ta confiance dans la note.
>
> 1. La taille minimale des paquets que le lien accepte
> 2. La taille maximale des seules données IP, hors en-tête
> 3. La taille maximale du message applicatif avant encapsulation
> 4. La taille maximale du datagramme IP transmis sur ce lien


> [!success] Quiz — correct ✓
> Your answer: 4. La taille maximale du datagramme IP transmis sur ce lien
> Correct answer: 4
>
> Note: sure
>
> Le cours présente la MTU comme la limite de taille des datagrammes à adapter au support traversé. Pour une fragmentation, il faut donc tenir compte de la taille totale du paquet IP, en-tête compris, et non seulement de ses données. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 5–6 (« adaptation de la taille des datagrammes au MTU ») et exercice diapo 15.


> [!question] Quiz
> Un datagramme IPv4 sans options traverse un lien de MTU 1 500 octets. Son en-tête fait 20 octets. Quelle est la plus grande quantité de données qu’un fragment non final peut transporter ?
>
> Premier essai de calcul, pour situer ton niveau avant de choisir les exemples. Référence du cours : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 7–9 et 14–15. Ajoute ton niveau de confiance dans la note.
>
> 1. 1 460 octets
> 2. 1 500 octets
> 3. 1 480 octets
> 4. 1 472 octets


> [!success] Quiz — correct ✓
> Your answer: 3. 1 480 octets
> Correct answer: 3
>
> Note: sure
>
> On retire l’en-tête de la MTU : $1500-20=1480$ octets de données. Comme un fragment non final doit avoir une longueur de données multiple de 8 octets, on vérifie $1480=185\times 8$ : la quantité maximale reste donc 1 480 octets. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 7–9 et 14.


> [!question] Quiz
> Un datagramme IPv4 contient 2 500 octets de données, sans options. Il traverse un lien de MTU 1 000 octets ; chaque fragment a un en-tête de 20 octets. En remplissant au maximum les fragments non finaux, quel triplet (données, Offset, MF) obtient-on ?
>
> Calcul diagnostique moyen : les Offsets sont exprimés dans le champ IPv4, pas en octets. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 13–15. Ajoute ta confiance dans la note.
>
> 1. $(976,0,1), (976,976,1), (548,1952,0)$
> 2. $(976,0,1), (976,122,1), (548,244,0)$
> 3. $(980,0,1), (980,123,1), (540,245,0)$
> 4. $(976,0,0), (976,122,0), (548,244,0)$


> [!success] Quiz — correct ✓
> Your answer: 2. $(976,0,1), (976,122,1), (548,244,0)$
> Correct answer: 2
>
> Note: sure
>
> La capacité brute vaut $1000-20=980$ octets, mais un fragment non final doit porter une quantité de données multiple de 8 : on descend à $976$. Le reste est $2500-2\times976=548$. Les Offsets sont $0$, $976/8=122$ et $1952/8=244$. `MF=1` pour les deux premiers fragments, puis `MF=0` pour le dernier. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9, 13–15.


> [!question] Quiz
> Dans l’exercice du cours, quelle règle s’applique aux options IPv4 quand un datagramme est fragmenté ?
>
> Dernière vérification liée à l’exercice du cours, qui distingue options copiées et non copiées. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 14–15. Ajoute ton niveau de confiance dans la note.
>
> 1. Les options copiées figurent dans tous les fragments ; les autres seulement dans le premier
> 2. Toutes les options figurent dans tous les fragments
> 3. Les options copiées figurent seulement dans le premier ; les autres dans tous les fragments
> 4. Aucune option ne figure dans les fragments après le premier


> [!success] Quiz — correct ✓
> Your answer: 1. Les options copiées figurent dans tous les fragments ; les autres seulement dans le premier
> Correct answer: 1
>
> Note: unsure
>
> Le support indique que les options copiées sont présentes dans tous les fragments, tandis que les options non copiées ne figurent que dans le premier. Cette différence peut modifier la longueur des en-têtes et donc la capacité de données de chaque fragment. Référence : `Cours RE202_2026_2027.md`, partie 2, diapo 14.


> [!abstract] PI

J’ai situé ton point de départ à partir du support. Tu sais identifier le rôle de la MTU, les indicateurs DF/MF, et tu as réussi un calcul de fragmentation de difficulté moyenne sans options. L’Offset a d’abord été confondu avec un nombre de bits — avec une confiance hésitante — puis tu l’as correctement utilisé dans des questions de suivi. Tu connais aussi la règle des options copiées, mais avec hésitation. La limite au-delà de ces calculs moyens n’est pas encore établie.

# Cours

### Plan proposé


```mermaid
graph TD
    A["Datagramme IP : en-tête + données"] --> C["Comparer sa taille à la MTU"]
    B["Les supports ont des MTU"] --> C
    C --> D["Découper les données en fragments"]
    D --> E["Coder position et fin : Offset, MF"]
    E --> F["Réassembler à destination"]
    D --> G["Calculer un cas moyen, puis l’exercice avec options"]
```




> [!abstract] PI

### Nœud 1 — Qu’y a-t-il dans un datagramme ?

Avant de découper un datagramme, il faut distinguer ce qu’on découpe de ce qui l’accompagne. **Un datagramme IPv4 est formé d’un en-tête et des données transportées.** Le schéma du datagramme dans le support montre ces deux parties séparément (`Cours RE202_2026_2027.md`, partie 2, diapo 7).

Cette distinction sera notre premier outil de calcul : on devra compter à la fois les données et leur en-tête.


> [!question] Quiz
> Quelles sont les deux grandes parties d’un datagramme IPv4 ?
>
> Vérification de ce premier repère, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapo 7. Ajoute ta confiance (sûr / hésitant / au hasard) dans la note.
>
> 1. Un en-tête IP et les données transportées
> 2. Une adresse source et une adresse destination
> 3. Des données applicatives uniquement
> 4. Un segment TCP et une trame Ethernet


> [!success] Quiz — correct ✓
> Your answer: 1. Un en-tête IP et les données transportées
> Correct answer: 1
>
> Note: sure
>
> Le datagramme IPv4 représenté dans le support comprend l’en-tête IP et les données. Les adresses source et destination sont des champs de l’en-tête, et la trame Ethernet est une unité d’une autre couche. Référence : `Cours RE202_2026_2027.md`, partie 2, diapo 7 (« Structure de datagramme IP »).


> [!abstract] PI

### Nœud 2 — Pourquoi faut-il parfois découper ?

Nous savons maintenant qu’un datagramme a une taille totale : son en-tête plus ses données. Mais pourquoi ne pas toujours l’envoyer d’un seul bloc ? Parce qu’il doit traverser des supports qui n’acceptent pas nécessairement des datagrammes de même taille.

**La MTU d’un support donne la taille maximale du datagramme IP qu’on peut y transmettre.** Le cours présente donc la fragmentation comme une adaptation à la MTU des supports traversés (`Cours RE202_2026_2027.md`, partie 2, diapos 5–6 et 13).

Le raisonnement se découvre alors : si le datagramme dépasse la limite d’un support, il ne peut pas y passer **tel quel**. Il faut le fractionner en morceaux assez petits pour respecter cette limite. Gardons en tête que la MTU concerne le datagramme entier : en-tête compris.


> [!question] Quiz
> Un support a une MTU de 600 octets. Quelle est la taille maximale du datagramme IP transmis sur ce support, en tenant compte de cette limite ?
>
> Vérification du sens de MTU et de la taille totale, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapos 5–6. Ajoute ta confiance dans la note.
>
> 1. 600 octets pour les seules données, en-tête exclu
> 2. 600 octets pour chaque fragment, plus son en-tête
> 3. 600 octets pour le message avant son en-tête IP
> 4. 600 octets pour le datagramme entier, en-tête compris


> [!success] Quiz — correct ✓
> Your answer: 4. 600 octets pour le datagramme entier, en-tête compris
> Correct answer: 4
>
> La MTU limite la taille du datagramme IP envoyé sur le support, donc elle comprend son en-tête. La capacité en données d’un fragment est inférieure à la MTU de la longueur de son en-tête. Référence : `Cours RE202_2026_2027.md`, partie 2, diapos 5–6 et 14.


> [!abstract] PI

### Nœud 3 — Quelle place reste-t-il pour les données ?

On sait pourquoi un découpage peut être nécessaire. Pour calculer les morceaux, distinguons maintenant la **taille totale** de chaque fragment et la **place pour ses données** : un fragment a lui aussi un en-tête IP (`Cours RE202_2026_2027.md`, partie 2, diapos 7–8 et 14).

Supposons une MTU de 1 000 octets et un en-tête de 20 octets. Après l’en-tête, il reste au plus $1000-20=980$ octets pour les données **avant de tenir compte de la règle d’alignement**. Cette soustraction vient simplement de la limite de taille : en-tête + données ne doit pas dépasser la MTU.


> [!question] Quiz
> Un fragment a un en-tête IP de 20 octets et doit tenir dans une MTU de 1 000 octets. Avant d’appliquer toute contrainte d’alignement, quelle place maximale reste-t-il pour ses données ?
>
> Vérification de la soustraction MTU − en-tête, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapos 7–8 et 14. Ajoute ta confiance dans la note.
>
> 1. 960 octets
> 2. 980 octets
> 3. 1 000 octets
> 4. 1 020 octets


> [!success] Quiz — correct ✓
> Your answer: 2. 980 octets
> Correct answer: 2
>
> La taille totale est l’en-tête plus les données, donc il reste $1000-20=980$ octets avant de tenir compte de l’alignement en unités de 8 octets. Référence : `Cours RE202_2026_2027.md`, partie 2, diapos 7–8 et 14.


> [!abstract] PI

### Nœud 4 — Comment retrouver la place de chaque fragment ?

On sait maintenant qu’un datagramme peut être séparé en portions de données. Mais la taille seule ne dit pas **où chaque portion allait** dans le datagramme d’origine. Il faut donc que les fragments portent leur position.

Le champ `Offset` donne la position du premier octet de données du fragment, mais en unités de 8 octets. Autrement dit, une valeur d’Offset de $k$ signifie que les données de ce fragment commencent à $8k$ octets du début des données originales. L’identification du datagramme d’origine, elle, permet de reconnaître les fragments qui vont ensemble (`Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14).

C’est aussi la raison de la contrainte rencontrée : pour que le fragment suivant puisse indiquer exactement sa position avec cet Offset, les fragments **non finaux** doivent transporter un nombre de données multiple de 8. Avec 980 octets disponibles dans notre exemple, on doit donc arrondir vers le bas au multiple de 8 : 976.


> [!question] Quiz
> Un fragment IPv4 a un champ `Offset` égal à 122. Où commence sa première donnée, relativement au début des données du datagramme d’origine ?
>
> Vérification de la signification de l’Offset, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute ton niveau de confiance dans la note.
>
> 1. Au 976ᵉ bit
> 2. Au 976ᵉ octet
> 3. Au 122ᵉ octet
> 4. Au 122ᵉ bit


> [!failure] Quiz — incorrect ✗
> Your answer: 1. Au 976ᵉ bit
> Correct answer: 2
>
> Note: sure
>
> L’Offset est compté en unités de 8 octets : $122\times8=976$ octets. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!question] Quiz
> Le champ `Offset` d’un fragment vaut 122. La position réelle du début de ses données est donc 976 octets. Quelle phrase décrit correctement le calcul ?
>
> Je vérifie précisément la différence entre l’unité du champ et l’unité de la position. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute ta confiance dans la note.
>
> 1. Le champ compte 122 blocs de 8 octets, soit 976 octets
> 2. Le champ compte 122 blocs de 8 octets, soit 976 bits
> 3. Le champ compte 122 blocs de 8 bits, soit 976 bits
> 4. Le champ compte 122 octets, soit 122 octets


> [!success] Quiz — correct ✓
> Your answer: 1. Le champ compte 122 blocs de 8 octets, soit 976 octets
> Correct answer: 1
>
> La valeur d’Offset est exprimée en blocs de 8 octets; la position du début des données se calcule donc en octets : $122\times8=976$ octets. La multiplication par 8 ne convertit pas le résultat en bits. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!abstract] PI

Le piège est bien **l’unité** : le champ compte des blocs de 8 **octets**, donc $122\times8$ donne 976 **octets**, pas bits. Je vérifie une dernière fois avec une autre valeur avant de m’appuyer sur cette règle.


> [!question] Quiz
> Si le champ `Offset` vaut 7, à quelle position, exprimée en octets, commence la donnée du fragment ?
>
> Vérification de transfert : l’Offset compte des blocs de 8 octets. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute ta confiance dans la note.
>
> 1. À 56 bits
> 2. À 7 octets
> 3. À 56 octets
> 4. À 7 bits


> [!success] Quiz — correct ✓
> Your answer: 3. À 56 octets
> Correct answer: 3
>
> Une unité d’Offset vaut 8 octets. La position vaut donc $7\times8=56$ octets. Le champ ne convertit pas ce résultat en bits. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!abstract] PI

### Nœud 5 — Pourquoi 980 devient-il 976 ?

Nous avons trouvé 980 octets de place brute. Mais si un fragment non final portait 980 octets de données, le suivant devrait commencer à la position 980. Or l’Offset est compté par blocs de 8 octets : 980 n’est pas un nombre entier de ces blocs.

Le plus grand multiple de 8 inférieur ou égal à 980 est $976=122\times8$. Donc, pour un fragment non final, on arrondit **vers le bas** la capacité disponible au multiple de 8 le plus proche. Ici, on transporte 976 octets de données, plus l’en-tête de 20 octets, soit 996 octets au total : le fragment tient bien dans la MTU de 1 000. Le dernier fragment, lui, peut avoir une taille de données qui n’est pas multiple de 8 (`Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14).


> [!question] Quiz
> Un fragment non final a 980 octets disponibles pour ses données après son en-tête. Quelle quantité maximale peut-il transporter tout en respectant la règle de l’Offset ?
>
> Vérification de l’alignement déduit de l’Offset, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14. Ajoute ta confiance dans la note.
>
> 1. 976 octets
> 2. 972 octets
> 3. 984 octets
> 4. 980 octets


> [!success] Quiz — correct ✓
> Your answer: 1. 976 octets
> Correct answer: 1
>
> Note: sure
>
> Il faut choisir le plus grand multiple de 8 qui ne dépasse pas 980 : $8\times122=976$ (alors que $8\times123=984>980$). Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!abstract] PI

### Nœud 6 — Comment sait-on quels fragments réunir ?

L’Offset dit **où** placer un fragment, mais il faut aussi savoir à quel datagramme il appartient et si d’autres fragments le suivent. Le cours indique que les fragments sont associés par le protocole, les adresses source et destination et le champ `Identification`. `MF` (*More Fragments*) indique s’il reste des fragments après celui-ci : les fragments non finaux ont `MF=1`, le dernier a `MF=0` (`Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14).

On a donc les pièces complémentaires : `Identification` rattache les fragments à leur datagramme, `Offset` les place, et `MF` marque la fin de la série.


> [!question] Quiz
> Quelle valeur de `MF` porte le dernier fragment d’un datagramme ?
>
> Vérification du repérage de fin, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute ta confiance dans la note.
>
> 1. `MF=0` seulement si l’Offset n’est pas nul
> 2. `MF=0`, car aucun fragment ne suit celui-ci
> 3. `MF=1`, car ce fragment est bien un fragment
> 4. `MF=1` seulement si l’Offset vaut zéro


> [!success] Quiz — correct ✓
> Your answer: 2. `MF=0`, car aucun fragment ne suit celui-ci
> Correct answer: 2
>
> Note: sure
>
> `MF` signifie *More Fragments*. Il vaut 1 s’il existe des fragments suivants et 0 pour le dernier fragment. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!abstract] PI

### Nœud 7 — Où le datagramme est-il reconstruit ?

Le découpage peut être fait par l’émetteur ou par un routeur qui doit adapter le datagramme à la MTU d’un support. Mais à quel endroit réunir les fragments ? Le support tranche : **seul le destinataire final réassemble le datagramme**, et l’opération est limitée dans le temps (`Cours RE202_2026_2027.md`, partie 2, diapos 13–14).

C’est la dernière pièce du modèle : les routeurs peuvent fragmenter, mais on ne compte pas sur eux pour reconstituer le datagramme original. Si le réassemblage n’aboutit pas à temps, les fragments incomplets sont abandonnés selon le cours.


> [!question] Quiz
> Selon le cours, où les fragments d’un datagramme IPv4 sont-ils réassemblés ?
>
> Vérification de la destination du réassemblage, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 13–14. Ajoute ta confiance dans la note.
>
> 1. Au premier routeur qui fragmente le datagramme
> 2. À l’émetteur, avant la transmission
> 3. À chaque routeur qui reçoit un fragment
> 4. Uniquement chez le destinataire final


> [!success] Quiz — correct ✓
> Your answer: 4. Uniquement chez le destinataire final
> Correct answer: 4
>
> Le support précise que le réassemblage est réservé au destinataire final, même si l’émetteur et les routeurs peuvent effectuer la fragmentation. Référence : `Cours RE202_2026_2027.md`, partie 2, diapos 5–6 et 13–14.


> [!abstract] PI

### Nœud 8 — Et si la fragmentation est interdite ?

Nous avons vu comment découper quand un datagramme ne tient pas. Mais le champ `DF` (*Don’t Fragment*) peut interdire ce découpage. Le support indique alors que si le datagramme ne peut pas passer sans fragmentation, il est détruit et une erreur ICMP est signalée (`Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14).

Ainsi, la MTU impose une limite de taille, tandis que `DF` peut interdire la solution de découpage : dans ce cas, le datagramme ne passe pas.


> [!question] Quiz
> Un datagramme dépasse la MTU du prochain support et porte `DF=1`. Que prévoit le cours ?
>
> Vérification du cas où le découpage est interdit, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute ta confiance dans la note.
>
> 1. Le routeur enlève l’en-tête IP pour respecter la MTU
> 2. Le datagramme est détruit et une erreur ICMP est signalée
> 3. Le routeur réassemble le paquet puis l’envoie sans limite
> 4. Le datagramme est fragmenté quand même, puis transmis


> [!success] Quiz — correct ✓
> Your answer: 2. Le datagramme est détruit et une erreur ICMP est signalée
> Correct answer: 2
>
> `DF` interdit la fragmentation. Si le datagramme ne peut pas être transmis à cause de la MTU, le support prévoit sa destruction et un message ICMP d’erreur. Référence : `Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14 (voir aussi le type 3, code 4, diap. 39).


> [!abstract] PI

### Nœud 9 — Mettre les règles en œuvre

Essayons les règles sur un exemple sans options, comme dans un exercice de calcul.

Un datagramme porte **2 600 octets de données**. La MTU vaut **1 000 octets** et l’en-tête de chaque fragment **20 octets**. Pour chaque fragment, la limite brute de données est $1000-20=980$ octets. Pour un fragment non final, on arrondit au multiple de 8 inférieur : **976 octets**.

Les portions de données sont donc $976,\ 976,\ 648$ octets. Leurs positions de départ dans les données d’origine sont $0,\ 976,\ 1952$ octets. En unités d’Offset, cela donne $0,\ 122,\ 244$. Enfin, les deux premiers fragments ont `MF=1` et le dernier `MF=0`. Les tailles totales IP sont respectivement $996,\ 996,\ 668$ octets : chacune respecte la MTU. On vérifie aussi que les données sont bien conservées : $976+976+648=2600$.

Le déroulé est toujours le même : **place brute → alignement si le fragment n’est pas final → position en octets divisée par 8 → MF**. Le support présente ces règles dans la partie 2, diapos 9 et 13–15.


> [!question] Quiz
> Un datagramme contient 2 600 octets de données, sans options. MTU : 1 000 octets ; en-tête : 20 octets par fragment. En remplissant au maximum les fragments non finaux, quelle série (données, Offset, MF) est correcte ?
>
> Vérification de transfert sur un nouvel exemple moyen. L’Offset est une position en octets encodée en blocs de 8 octets. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 13–15. Ajoute ta confiance dans la note.
>
> 1. $(976,0,0), (976,122,0), (648,244,0)$
> 2. $(976,0,1), (976,122,1), (648,244,0)$
> 3. $(980,0,1), (980,123,1), (640,245,0)$
> 4. $(976,0,1), (976,976,1), (648,1952,0)$


> [!success] Quiz — correct ✓
> Your answer: 2. $(976,0,1), (976,122,1), (648,244,0)$
> Correct answer: 2
>
> La place brute est $1000-20=980$ octets, donc le maximum multiple de 8 est 976. Le reste vaut $2600-2\times976=648$. Les offsets sont $0$, $976/8=122$ et $1952/8=244$. `MF=1` pour les deux premiers fragments seulement. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 13–15.


> [!abstract] PI

### Nœud 10 — Les options peuvent changer la capacité des fragments

Le calcul précédent avait un même en-tête de 20 octets dans chaque fragment. L’exercice du cours ajoute des options : alors, les en-têtes ne sont pas nécessairement tous de même taille.

La règle du support est : une option **copiée** apparaît dans tous les fragments ; une option **non copiée** apparaît seulement dans le premier (`Cours RE202_2026_2027.md`, partie 2, diapos 14–15). Comme les données disponibles dépendent de la taille de l’en-tête, la capacité peut donc différer d’un fragment à l’autre.

Le cours indique aussi que l’en-tête est complété par du padding pour que sa longueur soit un multiple de 4 octets (diapos 25–26). Dans l’exercice, il faudra donc calculer séparément l’en-tête du premier fragment et celui des suivants, sous une hypothèse explicite sur les longueurs d’options fournies.


> [!question] Quiz
> Lors d’une fragmentation IPv4, que devient une option marquée « copiée » ?
>
> Vérification de la règle d’options du cours, partie 2, diap. 14–15 et 25–26 de `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`. Ajoute ta confiance dans la note.
>
> 1. Elle est présente dans chaque fragment
> 2. Elle est présente seulement dans le dernier fragment
> 3. Elle est retirée avant de créer les fragments
> 4. Elle est présente seulement dans le premier fragment


> [!success] Quiz — correct ✓
> Your answer: 1. Elle est présente dans chaque fragment
> Correct answer: 1
>
> Le cours précise que les options copiées figurent dans tous les fragments, tandis que les options non copiées ne figurent que dans le premier. Référence : `Cours RE202_2026_2027.md`, partie 2, diapo 14 (voir les options IP, diap. 25–26).


> [!abstract] PI

#### Application — l’exercice du cours avec options

Le support donne 4 000 octets de données, 9 octets d’options copiées, 26 octets d’options non copiées, et une MTU de 512 (`Cours RE202_2026_2027.md`, partie 2, diapo 15).

Pour qu’on puisse calculer une réponse déterminée, posons explicitement que **4 000 désigne les données IP**, que les longueurs des options excluent le padding, et que l’en-tête est complété à un multiple de 4 octets.

- Premier fragment : en-tête de $20+9+26=55$ octets, complété à **56** ; il reste donc **456 octets** pour les données.
- Fragments suivants : en-tête de $20+9=29$ octets, complété à **32** ; il reste **480 octets** pour les données dans chacun.

Après avoir placé 456 octets dans le premier fragment, il reste $4000-456=3544$ octets. **Prédiction : combien de fragments au total faut-il pour transporter ces données en utilisant au maximum la place disponible ?**


> [!question] Quiz
> Avec 456 octets de données possibles dans le premier fragment, puis 480 dans chaque fragment suivant, combien de fragments faut-il pour transporter 4 000 octets de données ?
>
> Prédiction avant de révéler le résultat de l’exercice du cours. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 14–15. Ajoute ta confiance dans la note.
>
> 1. 11 fragments
> 2. 9 fragments
> 3. 10 fragments
> 4. 8 fragments


> [!failure] Quiz — incorrect ✗
> Your answer: 4. 8 fragments
> Correct answer: 2
>
> Après 456 octets dans le premier fragment, il reste 3 544 octets. Sept fragments de 480 octets en transportent 3 360, avec 184 octets pour un dernier : $1+7+1=9$ fragments. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 14–15. Ce résultat repose sur les hypothèses de padding explicitées dans la leçon, car l’énoncé ne précise pas le détail de sérialisation des options.


> [!question] Quiz
> Après avoir placé 7 fragments de 480 octets dans les 3 544 octets restants, combien de données reste-t-il ?
>
> Je localise l’erreur dans le décompte : est-ce la division en blocs de 480 ou la prise en compte du dernier reste ? Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, exercice diapo 15. Ajoute ta confiance dans la note.
>
> 1. 664 octets
> 2. 184 octets
> 3. 0 octet
> 4. 296 octets


> [!failure] Quiz — incorrect ✗
> Your answer: 3. 0 octet
> Correct answer: 2
>
> Sept fragments de 480 octets transportent $7\times480=3360$ octets. Il reste donc $3544-3360=184$ octets : ce reste exige un fragment supplémentaire. Référence : `Cours RE202_2026_2027.md`, partie 2, exercice de fragmentation, diapo 15.


> [!question] Quiz
> Il reste 1 000 octets de données, et chaque fragment suivant peut en transporter au plus 480. Combien de fragments faut-il au total pour emporter les 1 000 octets ?
>
> Vérification simplifiée de la prise en compte du fragment final quand il reste une partie après les fragments pleins. Ajoute ta confiance dans la note.
>
> 1. 2 fragments
> 2. 3 fragments
> 3. 1 fragment
> 4. 4 fragments


> [!success] Quiz — correct ✓
> Your answer: 2. 3 fragments
> Correct answer: 2
>
> Deux fragments pleins transportent $2\times480=960$ octets, mais il reste 40 octets à transporter dans un troisième fragment. Le nombre total est donc le quotient arrondi vers le haut, pas seulement le nombre de fragments pleins.


> [!abstract] PI

On a trouvé le point précis : tu as compté les fragments pleins, mais tu as omis le fragment qui transporte le **reste**. On l’a vérifié sur un cas plus simple : 1 000 octets à 480 par fragment, cela fait deux fragments pleins ($960$ octets), puis un troisième de 40 octets.

Dans l’exercice, les 3 544 octets après le premier fragment donnent sept fragments pleins de 480, soit 3 360 octets, **plus un fragment final de 184 octets**. Il faut donc compter ce dernier morceau : sept fragments pleins ne suffisent pas. Vérifions maintenant ce décompte sur les nombres de l’exercice.


> [!question] Quiz
> Il reste 3 544 octets à transporter, avec une capacité de 480 octets par fragment. Combien de fragments supplémentaires faut-il, en comptant aussi celui du reste ?
>
> Vérification du décompte après avoir séparé les fragments pleins du fragment final. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, exercice diapo 15. Ajoute ta confiance dans la note.
>
> 1. 6 fragments supplémentaires
> 2. 8 fragments supplémentaires
> 3. 9 fragments supplémentaires
> 4. 7 fragments supplémentaires


> [!success] Quiz — correct ✓
> Your answer: 2. 8 fragments supplémentaires
> Correct answer: 2
>
> Sept fragments pleins transportent $7\times480=3360$ octets, et le reliquat de 184 octets nécessite un huitième fragment supplémentaire. Avec le premier fragment de 456 octets, cela fera neuf au total. Référence : `Cours RE202_2026_2027.md`, partie 2, exercice de fragmentation, diapo 15.


> [!abstract] PI

Sous les hypothèses annoncées, voici le calcul complet. Les positions se calculent en cumulant les données déjà placées, puis en divisant ce cumul par 8 pour obtenir l’Offset.

| Fragment | Données (octets) | Offset | MF | Longueur totale (octets) |
|---:|---:|---:|---:|---:|
| 1 | 456 | 0 | 1 | 512 |
| 2 | 480 | 57 | 1 | 512 |
| 3 | 480 | 117 | 1 | 512 |
| 4 | 480 | 177 | 1 | 512 |
| 5 | 480 | 237 | 1 | 512 |
| 6 | 480 | 297 | 1 | 512 |
| 7 | 480 | 357 | 1 | 512 |
| 8 | 480 | 417 | 1 | 512 |
| 9 | 184 | 477 | 0 | 216 |

Par exemple, le dernier fragment commence après $456+7\times480=3816$ octets de données ; son Offset vaut donc $3816/8=477$. Sa longueur totale vaut $32+184=216$ octets.

**Prudence :** le cours donne les longueurs des options mais ne détaille pas explicitement leur padding dans l’exercice. Le résultat de 9 fragments et ce tableau sont donc ceux des hypothèses précisées plus haut, pas une réponse unique qu’on pourrait déduire de l’énoncé seul. Le cours couvre l’alignement des en-têtes à un multiple de 4 octets dans sa section sur les options IP (diapos 25–26).


> [!question] Quiz
> Sous les hypothèses de calcul explicitées, quelle ligne décrit le dernier fragment des 4 000 octets de données ?
>
> Vérification de la fin du calcul de l’exercice du cours. L’ordre du tuple est (données, Offset, MF, longueur totale IP), en octets sauf MF. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 14–15 et 25–26. Ajoute ta confiance dans la note.
>
> 1. $(184,477,0,216)$
> 2. $(184,477,1,216)$
> 3. $(184,3816,0,216)$
> 4. $(184,477,0,240)$


> [!failure] Quiz — incorrect ✗
> Your answer: 4. $(184,477,0,240)$
> Correct answer: 1
>
> Le dernier fragment transporte les 184 octets restants. Il commence après 3 816 octets de données d’origine, donc son Offset est $3816/8=477$. C’est le dernier, donc $MF=0$ ; avec l’en-tête suivant de 32 octets, sa longueur totale vaut $184+32=216$. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 14–15 et 25–26, sous les hypothèses annoncées.


> [!question] Quiz
> Dans cet exercice, pourquoi l’en-tête du dernier fragment fait-il 32 octets et non 56 ?
>
> Je vérifie si tu as repris par erreur l’en-tête du premier fragment pour les fragments suivants. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 14–15 et 25–26. Ajoute ta confiance dans la note.
>
> 1. Après le premier, aucune option ne reste ; l’en-tête fait 20 octets
> 2. Après le premier, seules les options copiées restent ; l’en-tête de 29 octets est complété à 32
> 3. Après le premier, seules les options non copiées restent ; l’en-tête de 46 octets est complété à 48
> 4. Après le premier, toutes les options restent ; l’en-tête de 55 octets est complété à 56


> [!success] Quiz — correct ✓
> Your answer: 2. Après le premier, seules les options copiées restent ; l’en-tête de 29 octets est complété à 32
> Correct answer: 2
>
> Le cours précise que les options copiées sont présentes dans tous les fragments et que les non copiées ne sont présentes que dans le premier. Les suivants ont donc $20+9=29$ octets avant padding, complétés à 32. Le premier conserve les deux groupes d’options. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 14–15 et 25–26.


> [!abstract] PI

Exact : 240 octets correspondrait à $184+56$, donc au padding d’en-tête du **premier** fragment. Mais les options non copiées ne sont pas dans les suivants : le dernier a l’en-tête de 32 octets. Recalculons seulement sa longueur totale.


> [!question] Quiz
> Le dernier fragment contient 184 octets de données et son en-tête fait 32 octets. Quelle est sa longueur totale IP ?
>
> Vérification du calcul après distinction entre en-tête du premier fragment et en-tête des suivants. Ajoute ta confiance dans la note.
>
> 1. 184 octets
> 2. 240 octets
> 3. 208 octets
> 4. 216 octets


> [!success] Quiz — correct ✓
> Your answer: 4. 216 octets
> Correct answer: 4
>
> La longueur totale du fragment comprend ses données et son propre en-tête : $184+32=216$ octets. On n’ajoute pas l’en-tête de 56 octets du premier fragment.


> [!abstract] PI

Un dernier détail sert à **regrouper** les fragments avant de les placer : l’`Identification` est recopiée dans tous les fragments d’un même datagramme. L’Offset donne la position ; l’Identification aide à reconnaître leur origine (`Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14).


> [!question] Quiz
> Quels fragments partagent la même valeur du champ `Identification` ?
>
> Vérification du regroupement des fragments, d’après `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14. Ajoute ta confiance dans la note.
>
> 1. Tous les fragments envoyés vers le même hôte
> 2. Tous les fragments ayant le même Offset
> 3. Tous les fragments qui passent par le même routeur
> 4. Les fragments issus du même datagramme original


> [!failure] Quiz — incorrect ✗
> Your answer: 2. Tous les fragments ayant le même Offset
> Correct answer: 4
>
> L’Identification est recopiée dans tous les fragments d’un datagramme complet donné ; combinée aux adresses source/destination et au protocole, elle aide à reconnaître le groupe à réassembler. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!question] Quiz
> Quelle association distingue correctement les champs `Identification` et `Offset` ?
>
> Je vérifie le contraste entre reconnaître le datagramme d’origine et localiser les données du fragment. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapos 9 et 14. Ajoute ta confiance dans la note.
>
> 1. Identification : position des données ; Offset : datagramme d’origine
> 2. Identification : datagramme d’origine ; Offset : position des données dans celui-ci
> 3. Identification : fragments suivants ; Offset : fragmentation interdite
> 4. Identification : MTU du lien ; Offset : taille de l’en-tête


> [!success] Quiz — correct ✓
> Your answer: 2. Identification : datagramme d’origine ; Offset : position des données dans celui-ci
> Correct answer: 2
>
> `Identification` sert à reconnaître les fragments d’un même datagramme ; `Offset` donne la position de leurs données dans le datagramme d’origine. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!abstract] PI

La distinction est : **Identification = « de quel datagramme ? » ; Offset = « où se placent ces données ? »** Deux fragments du même datagramme peuvent donc avoir des Offsets différents. Le même Offset ne suffit pas à prouver qu’ils vont ensemble. Vérifions cette distinction sur deux fragments.


> [!question] Quiz
> Deux fragments ont les mêmes adresses, le même protocole et la même `Identification`, mais des Offsets 0 et 57. Qu’est-ce que cela indique ?
>
> Vérification de la différence entre groupe et position, à partir des champs décrits dans `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14. Ajoute ta confiance dans la note.
>
> 1. Ils viennent de datagrammes différents, car leurs Offsets diffèrent
> 2. Ils sont des fragments différents, mais on ne peut pas savoir s’ils vont ensemble
> 3. Ils viennent du même datagramme et commencent à la même position
> 4. Ils viennent du même datagramme, mais leurs données commencent à des positions différentes


> [!success] Quiz — correct ✓
> Your answer: 4. Ils viennent du même datagramme, mais leurs données commencent à des positions différentes
> Correct answer: 4
>
> Les adresses, le protocole et l’Identification les rattachent au même datagramme. Les Offsets différents indiquent des positions différentes de leurs données dans celui-ci. Référence : `Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!abstract] PI

Acquis : aucun concept n’est encore `acquis` ; ce statut demande une vérification réussie lors d’une séance ultérieure.  
Fragile : datagramme IPv4 et fragmentation ; tu as corrigé les confusions sur l’Offset, l’identification, le fragment résiduel et la taille de l’en-tête final après des vérifications de suivi.  
À faire : refaire sans aide l’exercice à options, en distinguant pour chaque fragment ses données, son en-tête, son Offset et son indicateur MF.
