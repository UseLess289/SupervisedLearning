[[Fragmentation_paquets_1]]
# Probe

> [!question] Quiz
> D’après le cours, où le datagramme fragmenté est-il réassemblé ?
>
> Réponds et indique dans la note ton niveau de confiance (sûr / hésitant / au hasard). Question de repérage des bases, appuyée sur le support du cours.
>
> 1. Chez le premier routeur après la fragmentation
> 2. Uniquement chez le destinataire final
> 3. À chaque routeur qui reçoit des fragments


> [!success] Quiz — correct ✓
> Your answer: 2. Uniquement chez le destinataire final
> Correct answer: 2
>
> Note: sure
>
> Le réassemblage est effectué uniquement par le destinataire final : les routeurs intermédiaires peuvent fragmenter, mais ne reconstituent pas le datagramme. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diapositives 5–6 et 13–14 (fonctionnalités IP et principe de fragmentation).


> [!question] Quiz
> Un fragment a un Offset égal à 185. Quelle position cet Offset désigne-t-il ?
>
> Choisis l’interprétation correcte et ajoute dans la note ton niveau de confiance (sûr / hésitant / au hasard). Référence de la question : support de cours, partie 2, diap. 9 et 14.
>
> 1. L’octet 185 des données du datagramme original
> 2. Le 185e fragment du datagramme original
> 3. L’octet 1480 des données du datagramme original


> [!failure] Quiz — incorrect ✗
> Your answer: 1. L’octet 185 des données du datagramme original
> Correct answer: 3
>
> Note: sure
>
> L’Offset est exprimé en unités de 8 octets. La position du premier octet de données du fragment est donc $185 \times 8 = 1480$ octets après le début des données du datagramme original. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 (définition de l’Offset) et diap. 14 (décalage multiple de 8).


> [!question] Quiz
> Un fragment contient les octets de données 1480 à 2959 du datagramme original (indices à partir de 0). Quelle valeur d’Offset faut-il mettre dans son en-tête IPv4 ?
>
> Fais le calcul puis indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Question ancrée dans la définition de l’Offset du cours, partie 2, diap. 9 et 14.
>
> 1. 185
> 2. 2960
> 3. 1480


> [!success] Quiz — correct ✓
> Your answer: 1. 185
> Correct answer: 1
>
> Note: sure
>
> L’Offset encode l’indice du premier octet, mais en unités de 8 octets. Ici, le premier octet est le 1480e, donc la valeur inscrite est $1480/8=185$. Le cours définit l’Offset comme la position du premier octet de données en multiples de 8. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 et 14.


> [!question] Quiz
> Dans une fragmentation en trois fragments, quelle valeur du bit MF (More Fragments) doit porter le troisième fragment ?
>
> Indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support de cours, partie 2, diap. 9 et 14.
>
> 1. MF vaut 1 seulement sur le premier fragment
> 2. MF vaut 1 sur le troisième fragment
> 3. MF vaut 0 sur le troisième fragment


> [!success] Quiz — correct ✓
> Your answer: 3. MF vaut 0 sur le troisième fragment
> Correct answer: 3
>
> MF signale qu’il existe des fragments suivants. Le troisième étant le dernier, MF vaut 0 ; les fragments précédents portent MF=1. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 9 (champ MF) et diap. 14 (signalement des fragments suivants).


> [!question] Quiz
> Un datagramme IPv4 transporte 4 000 octets de données. Avec un MTU de 1 500 octets et un en-tête de 20 octets, quelle est la plus grande quantité de données qu’un fragment non final peut transporter ?
>
> Le MTU inclut l’en-tête IP. Donne aussi ton niveau de confiance dans la note (sûr / hésitant / au hasard). Le support introduit le MTU et les règles de fragmentation en partie 2, diap. 13–15.
>
> 1. 1 500 octets
> 2. 1 488 octets
> 3. 1 480 octets


> [!success] Quiz — correct ✓
> Your answer: 3. 1 480 octets
> Correct answer: 3
>
> La taille totale d’un fragment ne peut pas dépasser le MTU. Il faut donc soustraire l’en-tête : $1500-20=1480$ octets de données. Cette quantité est divisible par 8, comme requis pour les données d’un fragment non final. La diapositive présente l’adaptation au MTU et la contrainte des multiples de 8; l’en-tête minimal de 20 octets découle de l’IHL minimal de 5 mots de 32 bits (diap. 8). Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 8 et 13–15.


> [!question] Quiz
> Deux fragments IPv4 arrivent dans le désordre. Quel ensemble de champs permet d’établir qu’ils appartiennent au même datagramme ?
>
> Réponds et précise ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support de cours, partie 2, diap. 14.
>
> 1. Destination, protocole, MF et longueur totale
> 2. Source, destination, Offset et TTL
> 3. Source, destination, protocole et Identification


> [!success] Quiz — correct ✓
> Your answer: 3. Source, destination, protocole et Identification
> Correct answer: 3
>
> Le cours indique que les fragments d’un même datagramme sont identifiés par le protocole, l’adresse source, l’adresse destination et l’Identification. L’Offset et MF aident à replacer les morceaux et à savoir si d’autres suivent, mais ne remplacent pas ces champs d’identification. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 14.


> [!question] Question
> Pour la suite, quel aspect de la fragmentation veux-tu surtout maîtriser ?
>
> J’ai vérifié les bases du réassemblage, des champs Offset/MF, du calcul de charge utile et de l’identification des fragments. L’Offset en unités de 8 octets mérite encore un renforcement : tu l’avais d’abord interprété comme un nombre d’octets, puis tu as correctement répondu à un calcul voisin.
>
> 1. Résoudre des exercices complets de fragmentation (Recommended)
> 2. Comprendre DF, ICMP et la découverte du MTU de chemin
> 3. Comprendre les limites de la fragmentation et comment l’éviter
> 4. Approfondir le réassemblage et les fragments manquants


> [!example] Answer
> Other: option 1 then 4


> [!question] Quiz
> Selon le cours, que devient un datagramme dont il manque un fragment lorsque le délai de réassemblage expire ?
>
> Indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support de cours, partie 2, diap. 13–14.
>
> 1. Le routeur renvoie automatiquement le fragment manquant
> 2. Les fragments reçus sont détruits et le réassemblage échoue
> 3. Les fragments disponibles sont remis à l’application


> [!success] Quiz — correct ✓
> Your answer: 2. Les fragments reçus sont détruits et le réassemblage échoue
> Correct answer: 2
>
> Le réassemblage est limité dans le temps et les fragments incomplets sont détruits après expiration du délai. Le support ajoute qu’un message ICMP est envoyé en cas d’échec de réassemblage. Les routeurs ne retransmettent pas automatiquement un fragment manquant. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 13–14.


> [!question] Quiz
> Un datagramme contient 4 000 octets de données. Avec un MTU de 1 500 octets et un en-tête de 20 octets, le premier fragment transporte 1 480 octets de données. Quel Offset doit porter le troisième fragment ?
>
> Les fragments non finaux transportent la plus grande charge utile permise, multiple de 8. Indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support de cours, partie 2, diap. 8–9 et 13–15.
>
> 1. 185
> 2. 2 960
> 3. 370


> [!success] Quiz — correct ✓
> Your answer: 3. 370
> Correct answer: 3
>
> Les deux premiers fragments portent chacun 1 480 octets. Le troisième commence donc à l’octet $2\times1480=2960$ du champ de données original. L’Offset est exprimé en unités de 8 octets, donc $2960/8=370$. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 8–9 (longueur d’en-tête et définition d’Offset) et diap. 13–15 (taille/fragmentation).


> [!abstract] PI

**Diagnostic provisoire :** tu maîtrises le réassemblage côté destinataire, le rôle de MF, l’identification des fragments et plusieurs calculs combinant MTU et Offset. Une confusion est apparue sur l’unité de l’Offset : tu l’as d’abord pris pour un nombre d’octets, puis tu as réussi deux calculs d’application, dont un combiné.

J’attends une vérification du cadrage avant de te proposer le plan de suite : **exercices complets de fragmentation, puis réassemblage**, comme tu l’as demandé.


> [!question] Quiz
> Dans un datagramme fragmenté, où trouve-t-on une option IPv4 marquée comme « copiée » ?
>
> Le prochain exercice peut contenir des options copiées et non copiées : cette règle détermine la longueur d’en-tête des fragments. Indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support RE202, partie 2, diap. 14.
>
> 1. Uniquement dans le dernier fragment
> 2. Dans tous les fragments
> 3. Uniquement dans le premier fragment


> [!success] Quiz — correct ✓
> Your answer: 2. Dans tous les fragments
> Correct answer: 2
>
> Note: sure
>
> Une option marquée copiée est présente dans tous les fragments. À l’inverse, les options non copiées ne figurent que dans le premier fragment. Cette distinction change la taille d’en-tête à prendre en compte pour calculer la place disponible dans chaque fragment. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 14.


> [!question] Quiz
> Un MTU vaut 512 octets. Le premier fragment a un en-tête de 56 octets, et les suivants un en-tête de 32 octets. Quelle paire donne les charges utiles maximales des fragments non finaux : premier / suivants ?
>
> Chaque fragment respecte la MTU, et les charges utiles non finales doivent être des multiples de 8. Indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support RE202, partie 2, diap. 8 et 14–15.
>
> 1. 480 octets / 480 octets
> 2. 456 octets / 480 octets
> 3. 456 octets / 456 octets


> [!success] Quiz — correct ✓
> Your answer: 2. 456 octets / 480 octets
> Correct answer: 2
>
> Pour chaque fragment, la longueur totale est en-tête + données et doit rester au plus à 512. Premier fragment : $512-56=456$, multiple de 8. Fragments suivants : $512-32=480$, également multiple de 8. Le changement de taille d’en-tête vient de l’absence des options non copiées après le premier fragment. Référence : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 2, diap. 8 (IHL) et diap. 14–15 (options, MTU, fragmentation).


> [!question] Quiz
> Les fragments d’un même datagramme arrivent dans le désordre. Sur quoi le destinataire s’appuie-t-il pour les replacer ?
>
> Indique ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : le cours décrit le mode datagramme en partie 1, diap. 31, puis les champs de fragmentation en partie 2, diap. 9 et 14.
>
> 1. Sur l’Offset et l’identification du datagramme
> 2. Sur la taille totale et le champ MF seuls
> 3. Sur l’ordre d’arrivée et la valeur TTL


> [!success] Quiz — correct ✓
> Your answer: 1. Sur l’Offset et l’identification du datagramme
> Correct answer: 1
>
> Le mode datagramme ne garantit pas l’ordre d’arrivée. Pour chaque datagramme, les champs Source, Destination, Protocol et Identification identifient le groupe de fragments, et l’Offset indique où replacer les données de chacun. Références : `S7/ArchitectureReseauxTCPIP/sources/Cours RE202_2026_2027.md`, partie 1, diap. 31; partie 2, diap. 9 et 14.


> [!abstract] PI

## Plan de suite

J’interprète ton choix comme l’ordre **1 puis 4** : d’abord résoudre un exercice complet de fragmentation, puis comprendre le réassemblage. Le diagnostic montre que tu as déjà plusieurs repères solides — notamment MTU, MF, identification et fragments arrivant dans le désordre. Le point à consolider est l’Offset : tu l’as d’abord pris pour un nombre d’octets, puis tu as réussi des calculs d’application, y compris combinés.

On partira des contraintes simples — un fragment contient un en-tête et des données, et sa longueur totale doit respecter le MTU — pour découvrir comment calculer la place disponible, tenir compte des options et produire les offsets et indicateurs MF. On appliquera ensuite la méthode à l’exercice du cours : 4 000 octets de données, options copiées et non copiées, MTU de 512 octets. Le support ne détaille pas le bourrage des options ; j’expliciterai donc cette convention avant le calcul. Enfin, on suivra comment le destinataire regroupe et replace les fragments, et ce qui se passe si le réassemblage reste incomplet.

```mermaid
flowchart TD
    A["Longueur totale = en-tête + données"]
    B["La longueur totale respecte le MTU"]
    C["Options → en-tête propre à chaque fragment"]
    D["Calculer la place disponible pour les données"]
    E["Offset en unités de 8 → aligner les fragments non finaux"]
    F["Construire fragments : longueur, Offset, MF"]
    G["Identifier et replacer les fragments"]
    H["Réassemblage final ou expiration du délai"]
    A --> D
    B --> D
    C --> D
    D --> E --> F --> G --> H
```

Le parcours reste ancré dans le support RE202, partie 2, diapositives 8–15. **Je ne commence pas encore l’explication** : dis-moi si ce plan te convient.


> [!quote] YOU

go


> [!abstract] PI

### 1. La taille à faire tenir dans le MTU

**Pourquoi commencer ici ?** Pour savoir combien de données entrent dans un fragment, il faut d’abord savoir quelle taille le réseau limite.

Un fragment IP contient un **en-tête** et des **données**. Son champ *Total Length* compte les deux :  
$$\text{longueur totale}=\text{longueur de l’en-tête}+\text{longueur des données}.$$

Donc le MTU ne nous donne pas directement la quantité de données disponible : il faut en retirer l’en-tête. C’est le point de départ du calcul. Référence : support RE202, partie 2, diap. 8 et 14.


> [!question] Quiz
> Dans un fragment IPv4, que compte le champ *Total Length* ?
>
> Vérifie le premier nœud avant qu’on s’en serve pour calculer la place disponible dans un fragment. Indique aussi ton niveau de confiance dans la note (sûr / hésitant / au hasard). Référence : support RE202, partie 2, diap. 8.
>
> 1. La longueur de l’en-tête et des données
> 2. La longueur de l’en-tête seulement
> 3. La longueur des données seulement


> [!warning] Quiz — cancelled
> (user skipped)


> [!quote] YOU

je crois que tu es entrain de faire les mêmes questions que dans la premier entrainement (Fragmentation_paquets_1.md). Essaye peut etre de poser des questions ou situations plus complexes. En continuant dans le skill teach, reprends ou nous en etions. Tu peux appeler le researcher pour augmenter la difficulté des questions si le cours ne suffit pas.


> [!abstract] PI

Tu as raison : j’ai relancé des vérifications trop élémentaires alors que la séance 1 allait déjà jusqu’à l’exercice complet avec options, au reliquat et au réassemblage. Je l’ai relue. Je saute donc le nœud de base interrompu et je reprends au niveau suivant : **vérifier si des fragments reçus permettent réellement de reconstituer toute la suite d’octets**, pas seulement reconnaître le dernier fragment.

### Réassemblage : repérer un trou dans les données

On sait déjà utiliser l’Offset pour trouver le début d’un fragment. La difficulté maintenant est de vérifier la **couverture** : le dernier fragment indique où les données se terminent, mais il ne garantit pas que toutes les données précédentes soient arrivées.

Situation : trois fragments du même datagramme sont reçus dans le désordre. Leurs tailles de données et Offsets sont :

- Offset 0, 640 octets, MF=1
- Offset 100, 480 octets, MF=1
- Offset 160, 320 octets, MF=0

Pour établir la continuité, convertis chaque Offset en position de départ avec $8\times\text{Offset}$, puis examine les intervalles couverts. Les règles d’Offset, de MF et de réassemblage limité dans le temps sont dans le support RE202, partie 2, diap. 9 et 13–14.


> [!question] Quiz
> Ces trois fragments suffisent-ils à reconstituer toutes les données du datagramme ? Si non, quels octets manquent ?
>
> Les indices d’octets commencent à 0. Fais le raisonnement avec les positions en octets, puis indique dans la note ton niveau de confiance (sûr / hésitant / au hasard). Référence : support RE202, partie 2, diap. 9 et 13–14.
>
> 1. Non ; les octets 640 à 799 manquent
> 2. Non ; les octets 800 à 1 279 manquent
> 3. Oui ; la couverture continue de 0 à 1 599


> [!success] Quiz — correct ✓
> Your answer: 1. Non ; les octets 640 à 799 manquent
> Correct answer: 1
>
> Un Offset de 0 commence à l’octet $0$ et couvre $0$ à $639$. Un Offset de 100 commence à $100\times8=800$ et couvre $800$ à $1279$. Un Offset de 160 commence à $160\times8=1280$ et couvre $1280$ à $1599$. Il manque donc $640$ à $799$. MF=0 indique que le fragment est le dernier, mais ne prouve pas que les intervalles antérieurs sont complets. Le cours définit l’Offset et MF (diap. 9 et 14) et précise que le réassemblage incomplet expire (diap. 13–14).


> [!abstract] PI

La séance précédente a déjà établi le tableau complet. Plutôt que de le recalculer, on va le **vérifier comme une capture** : une ligne peut sembler valide isolément, mais ne pas s’emboîter avec les données voisines.

Dans le tableau de l’exercice, un fragment intermédiaire transporte 480 octets, a un en-tête de 32 octets et porte l’Offset 417. Pour contrôler la ligne, convertis l’Offset en position de départ, puis trouve le dernier octet transporté et la longueur totale. Le cours donne les valeurs et règles nécessaires (partie 2, diap. 8–9 et 14–15) ; le calcul de contrôle a été vérifié par le researcher.


> [!question] Quiz
> Quelle plage d’octets de données d’origine ce fragment couvre-t-il, et quelle est sa longueur totale IP ?
>
> Donne la plage avec le dernier octet inclus. Indique dans la note ton niveau de confiance (sûr / hésitant / au hasard). Données : Offset 417, 480 octets de données, en-tête de 32 octets.
>
> 1. 417–896 ; longueur totale 512 octets
> 2. 3 336–3 815 ; longueur totale 512 octets
> 3. 3 336–3 816 ; longueur totale 512 octets
> 4. 3 336–3 815 ; longueur totale 480 octets


> [!warning] Quiz — cancelled
> (user skipped)
