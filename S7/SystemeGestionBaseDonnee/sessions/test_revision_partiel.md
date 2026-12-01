> [!quote] YOU

────────────────────────────────────────────────────────────
Continue la feuille de révision. Pour rappelle, tu dois
considérer le skill teach et le prompt était le suivant : notre objectif est de réviser les questions de cours. Tu en as un exemple dans l'extrait de partiel du dossier source.Ensuite, tu peux chercher dans les autres sources d'autres questions techniques comme celle-la.

> [!abstract] PI

# Probe
## Sondage initial

Je repars des thèmes encore fragiles de l’état de révision. Le sujet d’examen donne un exemple de question de cours sur les verrous et les interblocages ; pour cadrer la révision vers les questions techniques des sources, je commence par un diagnostic sur le coût d’une sélection.

###

> [!success] Quiz — correct ✓
> Une relation $R$ occupe $|R|$ pages. On cherche les tuples tels que $R.C=4$. Quelle affirmation décrit correctement les coûts présentés dans le cours ?
> Concept du syllabus : Coût des sélections et index
>
> Contexte :
> Question diagnostique sur les sélections. Ajoute en note ton degré de confiance : sûr, hésitant ou deviné. Référence : `S7/SystemeGestionBaseDonnee/sources/optimisationdesBDD.pdf`, section « Coût d’une sélection », pp. 3–5 (pagination du syllabus).
>
> Choix affichés :
> 1. Sans index ni tri, le parcours coûte $|R|$ pages ; si la relation est triée, une recherche dichotomique coûte environ $\log_2 |R|$.
> 2. Sans index ni tri, le parcours coûte $|R|$ pages ; le tri seul permet un coût constant.
> 3. Dans les deux cas, le coût est linéaire en $|R|$ ; seul un index réduit le coût.
> 4. Sans index ni tri, le parcours coûte environ $\log_2 |R|$ pages ; si elle est triée, il coûte $|R|$.
>
> Réponse choisie : 1. Sans index ni tri, le parcours coûte $|R|$ pages ; si la relation est triée, une recherche dichotomique coûte environ $\log_2 |R|$.
> Résultat : correct ✓
> Bonne réponse : 1. Sans index ni tri, le parcours coûte $|R|$ pages ; si la relation est triée, une recherche dichotomique coûte environ $\log_2 |R|$.
> Confiance : deviné
>
> Note :
> not sure, but guessed
>
> Explication :
> Sans structure d’accès, le SGBD examine chaque page : coût $|R|$. Si les données sont triées, la recherche dichotomique réduit le nombre d’accès à environ $\log_2 |R|$. Un index peut aussi permettre un accès efficace. Source : `S7/SystemeGestionBaseDonnee/sources/optimisationdesBDD.pdf`, section « Coût d’une sélection », pp. 3–5 (pagination du syllabus).
> ^quiz-b529add9ab36bd6f7313bad768544322dc89def28980c66f52e4a4ac63f7d356

> [!question] Question
> Pour cette feuille de révision, quel périmètre veux-tu privilégier ?
>
> L’extrait de partiel commence par une question de cours sur la récupérabilité et les interblocages ; les autres sources contiennent aussi des points techniques sur algèbre relationnelle, optimisation, concurrence et SQL.
>
> 1. Réviser les questions de cours techniques de toutes les sources, en commençant par l’extrait du partiel (Recommandé)
> 2. Rester sur l’optimisation des bases de données
> 3. Commencer par concurrence et verrous, puis élargir
> 4. Autre périmètre

> [!example] Answer
> 3. Commencer par concurrence et verrous, puis élargir

> [!abstract] PI

Le sujet choisi, **concurrence et verrous**, apparaît dans les sources et dans le corrigé du partiel, mais pas comme concept dans `syllabus.md`. Je vais donc le réviser comme contenu de cours non indexé dans le syllabus ; je ne pourrai pas l’associer à une ligne de maîtrise ni indexer ces quiz sous un concept inexistant. Je vérifie d’abord la question du partiel, puis une nuance technique proche.

> [!warning] Quiz — expiré
> Dans le cadre du verrouillage à deux phases présenté dans le cours, quelle combinaison répond aux deux points de la question de cours du partiel ?
>
> Contexte :
> Sondage diagnostique : ajoute en note ton degré de confiance (sûr, hésitant ou deviné). Référence : `S7/SystemeGestionBaseDonnee/sources/examen25-26-corr.pdf`, p. 1, question 1 ; la stratégie est détaillée dans `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Verrouillage à deux phases ».
>
> Choix affichés :
> 1. Relâcher chaque verrou après son accès ; l’ordonnanceur interrompt une transaction dès qu’elle attend.
> 2. Relâcher les verrous au commit ; l’ordonnanceur peut interrompre une transaction en cas de blocage mutuel.
> 3. Relâcher les verrous au commit ; l’ordonnanceur interrompt une transaction dès qu’une lecture est bloquée.
> 4. Relâcher les verrous après la dernière écriture ; l’ordonnanceur n’interrompt qu’après une panne système.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-9c025561cb526ea0b67dd88487a316c6c87cc6aebba5364e9d9fef10bbcd4a2e

> [!warning] Quiz — expiré
> Reprenons le diagnostic : selon la question du partiel et le cours sur les verrous, quelle association est juste ?
>
> Contexte :
> La soumission précédente a expiré sans réponse ; cette reprise n’est pas une nouvelle évaluation de ta maîtrise. Ajoute en note ton degré de confiance (sûr, hésitant ou deviné). Référence : `S7/SystemeGestionBaseDonnee/sources/examen25-26-corr.pdf`, p. 1, question 1 ; `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Verrouillage à deux phases ».
>
> Choix affichés :
> 1. Chaque verrou est relâché après son accès ; toute attente conduit à avorter une transaction.
> 2. Les verrous sont relâchés au commit ; toute demande de verrou bloquée conduit à avorter une transaction.
> 3. Les verrous sont relâchés au commit ; un deadlock peut conduire l’ordonnanceur à avorter une transaction.
> 4. Les verrous sont relâchés après la dernière écriture ; seule une panne conduit à avorter une transaction.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-891493ddf5b900d7b85c72ba9b48424dfed3424cf8fc8cdaa27cb0130fed6056

> [!success] Quiz — correct ✓
> Dans le cadre du verrouillage à deux phases présenté dans le cours, quelle combinaison répond aux deux points de la question de cours du partiel ?
>
> Contexte :
> Le quiz précédent a expiré sans réponse. Ajoute en note ton degré de confiance (sûr, hésitant ou deviné). Référence : `S7/SystemeGestionBaseDonnee/sources/examen25-26-corr.pdf`, p. 1, question 1 ; `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, sections « Verrouillage à deux phases » et « Deadlock ».
>
> Choix affichés :
> 1. Chaque verrou est relâché après son accès ; toute attente conduit à avorter une transaction.
> 2. Les verrous sont relâchés après la dernière écriture ; seule une panne conduit à avorter une transaction.
> 3. Les verrous sont relâchés au commit ; toute demande de verrou bloquée conduit à avorter une transaction.
> 4. Les verrous sont relâchés au commit ; un deadlock peut conduire l’ordonnanceur à avorter une transaction.
>
> Réponse choisie : 4. Les verrous sont relâchés au commit ; un deadlock peut conduire l’ordonnanceur à avorter une transaction.
> Résultat : correct ✓
> Bonne réponse : 4. Les verrous sont relâchés au commit ; un deadlock peut conduire l’ordonnanceur à avorter une transaction.
> Confiance : hésitant
>
> Note :
> pas sur du concept de deadlock. Pour moi dans un modele a deux verrous, les accès en lecture sont faits avec un verrou partagé et verrou exclusif pour l ecriture. Elle sont relachés au commit. Il y a un deadlock si probleme de concurrence sur une donéne
>
> Explication :
> Dans le verrouillage à deux phases décrit par le cours, les verrous sont conservés jusqu’au commit. Le cas explicitement cité où l’ordonnanceur peut avorter une transaction est le deadlock (blocage mutuel), distinct d’une simple attente. Source : `S7/SystemeGestionBaseDonnee/sources/examen25-26-corr.pdf`, p. 1, correction de la question 1 ; `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, sections « Verrouillage à deux phases » et « Deadlock ».
> ^quiz-cee05fde69415796bc85490bfb382167aa60e559af90e5b3fe209e9a7ad4a1f4

> [!success] Quiz — correct ✓
> Deux transactions détiennent chacune un verrou exclusif sur une donnée différente. Chacune demande ensuite le verrou exclusif détenu par l’autre et attend. Quel diagnostic correspond à cette situation ?
>
> Contexte :
> Sondage avancé ciblé : tu as indiqué ne pas être sûr du concept de deadlock. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Deadlock » (exemple T1/T2) ; l’examen indique qu’une transaction peut être avortée dans ce cas (`S7/SystemeGestionBaseDonnee/sources/examen25-26-corr.pdf`, p. 1, question 1).
>
> Choix affichés :
> 1. Une attente simple : une transaction attend une ressource libre que l’autre libérera bientôt.
> 2. Un deadlock : chaque transaction attend une ressource détenue par l’autre.
> 3. Un conflit de lecture : deux verrous partagés s’empêchent mutuellement d’avancer.
> 4. Une annulation en cascade : une transaction dépend d’une écriture non validée de l’autre.
>
> Réponse choisie : 2. Un deadlock : chaque transaction attend une ressource détenue par l’autre.
> Résultat : correct ✓
> Bonne réponse : 2. Un deadlock : chaque transaction attend une ressource détenue par l’autre.
> Confiance : sûr
>
> Explication :
> C’est un deadlock (blocage mutuel) : T1 attend une ressource détenue par T2, tandis que T2 attend celle détenue par T1 ; aucune ne peut progresser sans intervention de l’ordonnanceur. Une simple attente n’implique pas ce cycle. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Deadlock », exemple T1/T2 ; `S7/SystemeGestionBaseDonnee/sources/examen25-26-corr.pdf`, p. 1, question 1.
> ^quiz-de63b3ed743bdda2877317bcae6e59e9d11ff809aadf0e54325f3a36692e08c0

> [!success] Quiz — correct ✓
> T1 écrit une valeur de $X$, puis T2 lit cette valeur. Pour que l’ordonnancement soit récupérable, quelle relation entre leurs validations est nécessaire ?
>
> Contexte :
> Sondage avancé sur le lien entre lecture d’une valeur écrite et récupérabilité. Ajoute ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Reprise sur panne. Récupérabilité », définition de l’ordonnancement récupérable.
>
> Choix affichés :
> 1. T2 doit valider avant que T1 valide.
> 2. Aucun ordre de validation n’est nécessaire si T2 a lu après l’écriture.
> 3. Les deux transactions doivent valider au même instant.
> 4. T1 doit valider avant que T2 valide.
>
> Réponse choisie : 4. T1 doit valider avant que T2 valide.
> Résultat : correct ✓
> Bonne réponse : 4. T1 doit valider avant que T2 valide.
> Confiance : sûr
>
> Note :
> c'est logique
>
> Explication :
> Un ordonnancement est récupérable si, lorsqu’une transaction $T_i$ écrit une donnée lue ensuite par $T_j$, $T_i$ est validée avant $T_j$. Sinon $T_j$ pourrait avoir validé une valeur issue de $T_i$ avant que l’échec de $T_i$ ne soit connu. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Reprise sur panne. Récupérabilité », définition textuelle.
> ^quiz-59cfd78a44601361bd3145fd8e99fa00c1b9160524bc288b68af2e82a46aecc3

> [!failure] Quiz — incorrect ✗
> Le verrouillage à deux phases de ce cours conserve les verrous jusqu’au commit et garantit la c-sérialisabilité ainsi que la récupérabilité. Quelle autre affirmation est correcte ?
>
> Contexte :
> Dernier sondage sur la portée de la stratégie de verrouillage, pour distinguer les garanties des effets secondaires. Ajoute ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, sections « Verrouillage à deux phases » et « Deadlock ».
>
> Choix affichés :
> 1. Cette stratégie garantit un ordonnancement en série, sans entrelacement.
> 2. Cette stratégie garantit aussi qu’aucune transaction n’est avortée.
> 3. Cette stratégie peut quand même provoquer un deadlock.
> 4. Cette stratégie élimine les deadlocks en empêchant toute attente.
>
> Réponse choisie : 1. Cette stratégie garantit un ordonnancement en série, sans entrelacement.
> Résultat : incorrect ✗
> Bonne réponse : 3. Cette stratégie peut quand même provoquer un deadlock.
> Confiance : hésitant
>
> Explication :
> La stratégie de verrouillage à deux phases garantit la c-sérialisabilité et la récupérabilité, mais cela ne signifie pas l’absence de deadlocks : le cours montre un deadlock entre deux transactions, dont l’une doit être avortée. Elle n’interdit pas non plus l’entrelacement ; elle le contraint. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Verrouillage à deux phases » et exemple « Deadlock ».
> ^quiz-8ff444fba8afe993db59f9ddd3131f862fa14157af5b26b5901708654add11db

> [!failure] Quiz — incorrect ✗
> Le verrouillage à deux phases impose-t-il que toutes les opérations de T1 finissent avant que T2 commence ?
>
> Contexte :
> Je vérifie la distinction que ta réponse précédente a révélée : « c-sérialisable » ne signifie pas forcément « exécuté en série ». Ajoute ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, sections « Exécutions concurrentes », « Ordonnancement O3 entrelacé équivalent à T1 → T2 » et « Verrouillage à deux phases ».
>
> Choix affichés :
> 1. Non : les opérations peuvent s’entrelacer, mais l’ordonnancement doit être équivalent à un ordre en série.
> 2. Oui : une transaction peut commencer seulement après la validation de l’autre, mais leurs opérations peuvent ensuite s’entrelacer.
> 3. Oui : la stratégie interdit l’entrelacement et exécute une transaction entière après l’autre.
> 4. Non : les opérations peuvent s’entrelacer sans contrainte sur leur équivalence à un ordre en série.
>
> Réponse choisie : 2. Oui : une transaction peut commencer seulement après la validation de l’autre, mais leurs opérations peuvent ensuite s’entrelacer.
> Résultat : incorrect ✗
> Bonne réponse : 1. Non : les opérations peuvent s’entrelacer, mais l’ordonnancement doit être équivalent à un ordre en série.
> Confiance : hésitant
>
> Explication :
> La c-sérialisabilité autorise des entrelacements ; elle exige qu’on puisse les transformer en ordonnancement en série par échanges d’instructions non conflictuelles. Le cours donne explicitement un ordonnancement O3 entrelacé équivalent à $T1 \to T2$. Ainsi, le protocole ne force pas une exécution strictement en série. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, section « Ordonnancement O3 entrelacé équivalent à T1 → T2 » et définition de la « c-sérialisabilité ».
> ^quiz-90ad57be71652d8f353a8a01fba424e3c1735f89ea690796746d1e9f7a0e05f2

> [!success] Quiz — correct ✓
> Considère l’ordonnancement entrelacé suivant : $T1$ lit puis écrit $A$, tandis que $T2$ lit puis écrit $B$ ; les deux transactions n’accèdent à aucune donnée commune. Que peut-on conclure sur la c-sérialisabilité ?
>
> Contexte :
> Sondage de suivi après deux réponses suggérant une confusion entre exécution en série et ordonnancement sérialisable. Ajoute ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, définition de la c-sérialisabilité : échanges d’instructions consécutives non conflictuelles.
>
> Choix affichés :
> 1. Il est c-sérialisable : les opérations non conflictuelles peuvent être réordonnées en série.
> 2. Il l’est uniquement si $T1$ valide avant que $T2$ commence.
> 3. Il ne l’est pas : des écritures empêchent toute équivalence avec un ordre en série.
> 4. Il ne l’est pas : tout entrelacement est différent d’une exécution en série.
>
> Réponse choisie : 1. Il est c-sérialisable : les opérations non conflictuelles peuvent être réordonnées en série.
> Résultat : correct ✓
> Bonne réponse : 1. Il est c-sérialisable : les opérations non conflictuelles peuvent être réordonnées en série.
> Confiance : sûr
>
> Note :
> définition précédente de la c-sérialisable
>
> Explication :
> Comme les transactions accèdent à des données distinctes, leurs opérations ne sont pas en conflit. On peut donc les échanger pour regrouper les opérations de $T1$, puis celles de $T2$ (ou l’inverse) : l’ordonnancement est c-sérialisable même s’il est entrelacé. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, définition de la « c-sérialisabilité » : swaps d’instructions consécutives non conflictuelles.
> ^quiz-413c28c280873c3d32f24be1cdfbfbb6846dd425c338c3f6247b95c0a6f547c5

> [!abstract] PI

## Sondage avancé

Les réponses établissent un premier niveau sur la récupérabilité et le deadlock. Elles révèlent aussi une confusion ciblée : tu as d’abord associé le verrouillage à deux phases à une exécution strictement sérielle ; tu as ensuite réussi un cas où deux transactions sans données communes peuvent s’entrelacer. Je vérifie maintenant si la distinction tient au-delà de cet exemple.

## Objectif de l’apprenant

Tu veux commencer par les questions techniques de concurrence et de verrous, à partir de l’extrait du partiel, puis élargir aux autres sources.

## Vérification du raisonnement

Comme les choix précédents ne suffisent pas à départager une confusion persistante d’une hésitation de vocabulaire, explique le lien entre verrouillage à deux phases, exécution entrelacée et c-sérialisabilité.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Avec tes propres mots, explique la différence entre un ordonnancement en série et un ordonnancement c-sérialisable. Puis relie cette distinction au verrouillage à deux phases : que garantit-il, que permet-il quand même, et comment un deadlock peut-il apparaître ?
>
> Contexte :
> Appuie-toi sur le cas de deux transactions qui n’accèdent pas aux mêmes données, et sur le cas de deux transactions qui attendent chacune un verrou détenu par l’autre. Il n’y a pas de note à deviner : l’objectif est de voir ton raisonnement.
>
> Réponse : La c-sériabilité exige que l'on puisse les transformer en ordonnancement en série par échange d'instruction si ca ne crée pas de conflit. Une exécution entrelacée est un terme plus générique qui désigne le fait de pouvoir executer une instruction ou une autre sans respecter un ordre d'accès ou de demande. Enfin, le verouillage à deux phases est une technique qui permet d'assurer la c-serialisabilité et la récupérabilité. Je l'ai déja décrite juste avant

> [!abstract] PI

Ton raisonnement a le bon cœur : la c-sérialisabilité signifie qu’on peut transformer l’ordonnancement en un ordre sériel par échanges d’instructions non conflictuelles. Deux nuances restent à consolider : un entrelacement n’autorise pas à réordonner librement les opérations internes de chaque transaction ; l’ordre propre à chaque transaction est préservé. Et tu n’as pas encore explicité pourquoi les verrous peuvent créer un deadlock malgré leurs garanties de sérialisabilité et de récupérabilité. Ces deux nuances seront au centre du plan.

> [!abstract] PI

J’attends une vérification rapide du vocabulaire et des dépendances du cours avant de te proposer le Plan ; je reste dans le périmètre des sources.

J’attends cette vérification avant de proposer le Plan.

> [!abstract] PI

# Plan
## Approche

On va consolider la question du partiel, puis traiter la confusion révélée par le diagnostic. Tu as répondu juste sur l’ordre de validation nécessaire à la récupérabilité et sur le cas de deadlock ; en revanche, tu as d’abord assimilé « c-sérialisable » à « exécuté en série ». Tu as ensuite reconnu qu’un entrelacement d’opérations sans conflit peut être c-sérialisable. Je propose donc de partir de la différence entre ces deux notions, puis de relier les garanties du protocole de verrous à la récupérabilité et aux deadlocks.

Nous resterons fidèles au poly : il appelle « verrouillage à deux phases » le protocole qui conserve les verrous jusqu’au commit. Je ne développerai pas ici les variantes de la terminologie générale.

La concurrence et les verrous ne figurent pas dans `syllabus.md` : aucun concept de syllabus ne correspond donc à ce plan, et cette partie ne pourra pas être suivie dans une ligne dédiée d’`etat.md`.
je va
## Carte de dépendances

```mermaid
graph TD
    A[Transactions : opérations et ordre interne] --> B[Ordonnancement en série ou entrelacé]
    B --> C[C-sérialisabilité : échanges sans conflit]
    D[Lecture, écriture et commit] --> E[Récupérabilité : ordre des commits]
    F[Verrous S/X et attentes] --> G[Protocole du cours : conserver jusqu'au commit]
    C --> G
    E --> G
    F --> H[Attentes circulaires]
    G --> H
    H --> I[Deadlock : l'ordonnanceur avorte une transaction]
```

Les sources principales seront `ConcurrenceSGBD.pdf` (notamment les sections sur les ordonnancements, la récupérabilité, le deadlock et le verrouillage à deux phases) et le corrigé du partiel 2025–2026, p. 1, question 1.

> [!abstract] PI

# Enseignement

## Nœud 1 — Ordonnancement en série et c-sérialisabilité

### Motivation

Le point à éclaircir est la différence entre « les transactions s’exécutent l’une après l’autre » et « l’entrelacement reste équivalent à un ordre où elles s’exécuteraient l’une après l’autre ». Cette distinction explique comment le SGBD peut autoriser la concurrence sans accepter n’importe quel résultat.

### Établissement

**Point de départ :** un ordonnancement entrelace éventuellement les opérations de plusieurs transactions, mais conserve l’ordre des opérations à l’intérieur de chacune. On ne déplace donc pas arbitrairement les opérations d’une même transaction.

Partons de deux transactions :
- $T1$ lit puis écrit $A$ ;
- $T2$ lit puis écrit $B$.

Si $A$ et $B$ sont distincts, leurs opérations sont sans conflit. On peut alors échanger les opérations des deux transactions pour regrouper celles de $T1$, puis celles de $T2$ — ou l’inverse. L’ordonnancement initial était **entrelacé**, mais on peut le transformer en un ordonnancement **en série** par des échanges sans conflit : il est **c-sérialisable**.

La nuance à retenir : **c-sérialisable ne veut pas dire déjà exécuté en série**. Cela veut dire transformable en série par des échanges d’opérations non conflictuelles. Le cours définit ces échanges et donne aussi un exemple d’ordonnancement entrelacé équivalent à $T1 \to T2$ (`ConcurrenceSGBD.pdf`, pp. 20 et 33).

### Lien

Cette distinction est la base de la garantie apportée par le protocole de verrous étudié ensuite : autoriser des entrelacements, tout en empêchant ceux qui ne respectent pas la c-sérialisabilité.

### Vérification

> [!warning] Quiz — expiré
> Deux transactions entrelacent leurs opérations : $T1$ lit puis écrit $A$, et $T2$ lit puis écrit $B$, sans accéder à la donnée de l’autre. Quelle description est juste ?
>
> Contexte :
> Vérification du nœud 1. Indique en note ton degré de confiance. Ce contenu de concurrence n’a pas de concept correspondant dans `syllabus.md`. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, définition de la c-sérialisabilité, p. 33, et exemple d’entrelacement, p. 20.
>
> Choix affichés :
> 1. L’ordonnancement n’est pas c-sérialisable puisqu’il contient des écritures.
> 2. L’ordonnancement est entrelacé et c-sérialisable.
> 3. L’ordonnancement n’est pas c-sérialisable puisqu’il est entrelacé.
> 4. L’ordonnancement est déjà en série puisqu’il ne contient pas de conflit.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-923a6d38d0dba5cedc314fe6efddd423852e8f36e559eda6d246a07c6d1d4509

> [!success] Quiz — correct ✓
> Reprenons la vérification : $T1$ lit et écrit $A$, $T2$ lit et écrit $B$, et aucune des deux ne touche la donnée de l’autre. Comment qualifier l’ordonnancement si leurs opérations sont entrelacées ?
>
> Contexte :
> La soumission précédente a expiré sans réponse, donc elle ne donne aucune information sur ta maîtrise. Ajoute ton degré de confiance en note. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, définition de la c-sérialisabilité, p. 33.
>
> Choix affichés :
> 1. Non c-sérialisable, car ses opérations sont entrelacées.
> 2. Exécuté en série, car il n’y a pas de conflit.
> 3. Entrelacé et c-sérialisable.
> 4. Non c-sérialisable, car chaque transaction écrit une donnée.
>
> Réponse choisie : 3. Entrelacé et c-sérialisable.
> Résultat : correct ✓
> Bonne réponse : 3. Entrelacé et c-sérialisable.
> Confiance : sûr
>
> Explication :
> Les opérations sur des données distinctes ne sont pas en conflit : elles peuvent être échangées pour regrouper chaque transaction dans un ordre sériel. L’ordonnancement d’origine reste entrelacé, mais il est c-sérialisable. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, définition de la c-sérialisabilité, p. 33, et exemple, p. 20.
> ^quiz-8cb948bdd021dc8c2b29e0f5a308bdb61b3def9d70db748a9d2814692a973f8f

> [!abstract] PI

Tu as maintenant répondu avec assurance au cas entrelacé sans conflit. On passe au second lien : **la c-sérialisabilité concerne l’ordre logique des opérations ; la récupérabilité concerne l’ordre des validations après une lecture dépendante.**

## Nœud 2 — Récupérabilité et libération des verrous

### Motivation

Être équivalent à un ordre sériel ne suffit pas à garantir une reprise sûre après une panne. Il faut aussi éviter qu’une transaction valide un résultat qui dépend d’une écriture encore susceptible d’être annulée.

### Établissement

Supposons que $T1$ écrive une nouvelle valeur de $X$, puis que $T2$ lise cette valeur. Si $T1$ échoue ensuite, l’écriture est annulée : la valeur lue par $T2$ n’était pas durable. Pour que l’ordonnancement soit récupérable, $T2$ ne doit donc pas valider avant $T1$.

C’est le raisonnement derrière la réponse attendue au partiel : dans le protocole de verrouillage du poly, le verrou d’écriture est conservé jusqu’au commit. Une transaction qui demande un verrou partagé incompatible ne peut pas lire la valeur avant que l’écrivain ait validé et relâché son verrou. Le cours définit la récupérabilité par l’ordre des commits et relie cette règle de verrouillage à sa garantie (`ConcurrenceSGBD.pdf`, pp. 52 et 64 ; `examen25-26-corr.pdf`, p. 1).

### Lien

Le lien est donc : **verrou conservé jusqu’au commit → lecture dépendante retardée → écrivain validé avant le lecteur → ordonnancement récupérable**.

### Vérification

> [!warning] Quiz — expiré
> T1 détient un verrou exclusif sur $X$ après l’avoir modifiée. T2 demande un verrou partagé sur $X$. Selon le protocole du cours, quand T2 peut-elle lire cette valeur ?
>
> Contexte :
> Vérification du lien entre compatibilité des verrous et récupérabilité. Indique en note ton degré de confiance. Ce thème n’a pas de concept correspondant dans `syllabus.md`. Sources : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, verrous partagés/exclusifs p. 60 et verrouillage à deux phases p. 64 ; corrigé du partiel, p. 1.
>
> Choix affichés :
> 1. Seulement après que T2 a validé elle-même.
> 2. Immédiatement, car un verrou partagé est compatible avec un verrou exclusif.
> 3. Dès que T1 a fini l’écriture, même si elle n’a pas encore validé.
> 4. Après que T1 a validé et relâché son verrou exclusif.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-84c5c0701ed38bc61515a5dc089253e2ae16d73791dcb5c5514e0b9c1cab247b

> [!success] Quiz — correct ✓
> Reprenons : après une écriture de $T1$ sur $X$, quand la demande de verrou partagé de $T2$ pourra-t-elle être satisfaite, selon la règle du poly ?
>
> Contexte :
> La tentative précédente a expiré sans réponse et ne compte pas comme diagnostic. Ajoute ton degré de confiance en note. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, verrous S/X p. 60 et verrouillage à deux phases p. 64.
>
> Choix affichés :
> 1. Tout de suite, car S et X sont compatibles sur une même donnée.
> 2. Dès que T1 termine son écriture, avant son commit.
> 3. Quand T1 valide et relâche son verrou exclusif.
> 4. Quand T2 valide et libère son verrou partagé.
>
> Réponse choisie : 3. Quand T1 valide et relâche son verrou exclusif.
> Résultat : correct ✓
> Bonne réponse : 3. Quand T1 valide et relâche son verrou exclusif.
> Confiance : sûr
>
> Explication :
> S et X sont incompatibles pour la même donnée. Le poly indique que les verrous sont relâchés au commit ; T2 attend donc le commit de T1 avant de lire. Cette règle empêche de lire une écriture encore annulable et soutient la récupérabilité. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, compatibilité S/X p. 60 et verrouillage à deux phases p. 64.
> ^quiz-aced3db0b8432f11cfd48ad4264dd3493014eabe33b385ecefd134600acd7414

> [!abstract] PI

Tu as correctement relié le verrou partagé de $T2$ au commit de $T1$. Il reste à réunir les garanties et leur limite : les verrous contraignent l’ordre des opérations, mais ne font pas disparaître tous les blocages.

## Nœud 3 — Garanties du protocole et deadlock

### Motivation

Le protocole retarde certaines opérations incompatibles pour protéger la cohérence. Mais « une transaction attend » ne signifie pas nécessairement que le système peut avancer sans intervention : deux attentes peuvent se bloquer mutuellement.

### Établissement

Dans le protocole décrit par **ce poly**, une lecture demande un verrou partagé et une écriture un verrou exclusif ; les verrous sont conservés jusqu’au commit. Le cours affirme que cette règle garantit la c-sérialisabilité et la récupérabilité.

Elle n’impose toutefois pas que toutes les opérations de $T1$ terminent avant que $T2$ commence. Des opérations compatibles peuvent s’entrelacer ; les verrous empêchent les accès incompatibles, et l’ordonnancement résultant reste soumis aux garanties du protocole.

Un deadlock survient quand les attentes forment un cycle : par exemple, $T1$ détient un verrou et attend celui de $T2$, tandis que $T2$ détient un verrou et attend celui de $T1$. Aucune ne peut avancer ; le cours indique qu’une transaction doit être avortée. **Le protocole garantit certaines propriétés d’ordonnancement, pas l’absence de deadlocks** (`ConcurrenceSGBD.pdf`, pp. 63–64 ; `examen25-26-corr.pdf`, p. 1).

### Lien

On peut donc tenir ensemble les trois idées : **entrelacement permis**, **c-sérialisabilité et récupérabilité garanties par le protocole du cours**, mais **deadlock possible si les attentes forment un cycle**.

### Vérification

> [!warning] Quiz — expiré
> T1 détient un verrou sur $A$ et attend un verrou détenu par T2 sur $B$. T2 détient ce verrou sur $B$ et attend à son tour le verrou de T1 sur $A$. Que peut-il se passer sous le protocole du cours ?
>
> Contexte :
> Vérification du dernier nœud : distingue les garanties d’ordonnancement de l’absence de deadlock. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, exemple « Deadlock », p. 63, et verrouillage à deux phases, p. 64 ; corrigé du partiel, p. 1.
>
> Choix affichés :
> 1. Les deux transactions peuvent valider, car ce cycle est récupérable.
> 2. Le deadlock est impossible, car le protocole interdit toute attente.
> 3. Les transactions terminent nécessairement en série sans intervention.
> 4. Un deadlock est possible ; l’ordonnanceur peut avorter une transaction.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-4a41ad0e299c90dd28b771a6850d6d93fb0ec65251d4cd3c5c2439908d13b9c1

> [!success] Quiz — correct ✓
> T1 garde le verrou de $A$ et attend $B$ ; T2 garde $B$ et attend $A$. Quel est le diagnostic ?
>
> Contexte :
> La question précédente a expiré sans réponse et ne compte pas comme résultat. Indique ton degré de confiance en note. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, « Deadlock », p. 63, et « Verrouillage à deux phases », p. 64.
>
> Choix affichés :
> 1. Deadlock : l’ordonnanceur peut avorter l’une des transactions.
> 2. Validation simultanée : le cycle garantit que les deux peuvent valider.
> 3. Aucune attente circulaire : le protocole interdit ce type d’attente.
> 4. Exécution en série : une transaction termine automatiquement après l’autre.
>
> Réponse choisie : 1. Deadlock : l’ordonnanceur peut avorter l’une des transactions.
> Résultat : correct ✓
> Bonne réponse : 1. Deadlock : l’ordonnanceur peut avorter l’une des transactions.
> Confiance : sûr
>
> Explication :
> Chaque transaction attend le verrou détenu par l’autre : c’est un cycle d’attente, donc un deadlock. Le cours dit qu’une transaction doit être avortée. La c-sérialisabilité et la récupérabilité garanties par le protocole ne signifient pas qu’il n’y aura jamais de deadlock. Source : `S7/SystemeGestionBaseDonnee/sources/ConcurrenceSGBD.pdf`, « Deadlock », p. 63, et « Verrouillage à deux phases », p. 64 ; corrigé du partiel, p. 1.
> ^quiz-cb0687bedd3b7874c63eda6f64846d897a0a3f8cad83832661228640a2e1f88a

> [!question] Question
> Quels thèmes ou notions te semblent encore opaques, même partiellement, après cette révision ? Cite-les librement, y compris ceux que tu comprends seulement en partie.
>
> Cette réflexion sert à préparer la suite de la feuille ; elle ne modifie pas ton statut de maîtrise.

> [!example] Answer
> les notions de formes normales, propriété ACID et tout ce genre de notions plus théoriques. Aussi, tu peux comparer syllabus et et etat.md avec les sources pour essayer de découvrir des thémaitques par encore abordées.

> [!abstract] PI

## Comparaison du syllabus, de l’état et des sources

Le constat principal : **le syllabus et `etat.md` ne couvrent qu’une partie des thèmes présents dans les sources.**

- `syllabus.md` recense 12 concepts d’algèbre relationnelle et 6 d’optimisation des BDD.
- `etat.md` ne contient que les 6 concepts d’optimisation : **les 12 concepts d’algèbre relationnelle n’y sont pas suivis**.
- Plusieurs thèmes des autres sources n’apparaissent ni dans le syllabus ni dans `etat.md`.

### Thèmes présents dans les sources mais absents du syllabus

| Thème à ajouter à l’inventaire | Sources pertinentes |
|---|---|
| **Modèle conceptuel et traduction vers le modèle relationnel** : entités, associations, identifiants, cardinalités, clés étrangères | `sources/cours_conception-2026-2027.md`, `sources/cours_relations-26.md` |
| **Dépendances fonctionnelles et normalisation** : couverture minimale, clés, 1NF, 2NF, 3NF, BCNF, décomposition | `sources/cours_relations-26.md`, `sources/cours_conception-2026-2027.md` |
| **Transactions et propriétés ACID** ; ordonnancements, sérialisabilité, récupérabilité, avortements en cascade | `sources/ConcurrenceSGBD.md` |
| **Contrôle de concurrence** : verrous, deadlocks, verrouillage à deux phases et estampilles | `sources/ConcurrenceSGBD.md` |
| **SQL** : définition et mise à jour des données, jointures, agrégats, regroupement, sous-requêtes, vues | `sources/cours.md` |
| **PL/pgSQL** : fonctions, procédures stockées et déclencheurs | `sources/complement_sql.md` |

L’extrait de partiel confirme l’intérêt de ces ajouts : il pose une question sur les verrous, un exercice sur les dépendances fonctionnelles et les formes normales, puis des questions SQL (`sources/examen25-26.md` et `sources/examen25-26-corr.md`).

Je n’ai pas modifié le syllabus pour ces thèmes. La concurrence n’y ayant pas de concept correspondant, ses quiz ne peuvent pas être rattachés à une ligne de maîtrise. De plus, `md-log` a refusé de modifier les concepts du frontmatter de la note existante.

**Acquis dans cette séance —** Réponses justes en quiz sur la récupérabilité, l’attente d’un verrou incompatible et l’identification d’un deadlock ; tu as aussi distingué un entrelacement sans conflit d’une exécution déjà sérielle.  
**Fragile —** La distinction entre exécution en série et c-sérialisabilité, ainsi que le fait que le protocole du cours n’empêche pas les deadlocks, ont d’abord posé problème ; les réponses se sont corrigées pendant la séance, à revalider plus tard. Aucun statut formel `acquis` n’est enregistré pour la concurrence.  
**À faire ensuite —** Réviser les notions théoriques que tu as nommées comme opaques — en priorité les **formes normales** et **ACID** — puis décider si tu veux compléter le syllabus et l’état avec les thèmes manquants ci-dessus.

> [!quote] YOU

trouve un moyen d'update le syllabus avec toutes les données dont tu disposes. Aussion rajoutera en thème les CIF

> [!abstract] PI

Mis à jour [`S7/SystemeGestionBaseDonnee/syllabus.md`](S7/SystemeGestionBaseDonnee/syllabus.md) à partir des sources du dossier. Il couvre maintenant **62 concepts**, regroupés par thème : conception, modèle relationnel et normalisation, algèbre relationnelle, SQL/PLpgSQL, concurrence et transactions, optimisation.

Les **CIF** sont ajoutées comme thème distinct : *« CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation »* — `cours_relations-26.pdf`, pp. 49–53. J’ai aussi ajouté les références au sujet et au corrigé du partiel.

`etat.md` n’a pas été modifié : il ne suit toujours que les concepts d’optimisation, et reste donc à compléter pour correspondre à ce syllabus élargi.

> [!quote] YOU

ok commencons à apprendre ce qui manque

> [!abstract] PI

# Probe
## Sondage initial

On commence par les formes normales, que tu as signalées comme opaques. Leur raisonnement s’appuie sur les dépendances fonctionnelles ; je teste d’abord cette base, puis on vérifiera les formes normales une par une. Les concepts ajoutés au syllabus ne sont pas encore indexés dans `etat.md`, donc les quiz correspondants ne pourront peut-être pas y être reliés automatiquement.

> [!success] Quiz — correct ✓
> Dans une relation, que signifie la dépendance fonctionnelle $X \to Y$ ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> Sondage initial, sur le prérequis des formes normales. Ajoute en note ton degré de confiance : sûr, hésitant ou deviné. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, définition des dépendances fonctionnelles, p. 28.
>
> Choix affichés :
> 1. Chaque valeur de $Y$ détermine une unique valeur de $X$.
> 2. Chaque valeur de $X$ détermine une unique valeur de $Y$.
> 3. Chaque valeur de $X$ ne peut apparaître que sur une seule ligne.
> 4. Chaque valeur de $X$ doit être égale à la valeur correspondante de $Y$.
>
> Réponse choisie : 2. Chaque valeur de $X$ détermine une unique valeur de $Y$.
> Résultat : correct ✓
> Bonne réponse : 2. Chaque valeur de $X$ détermine une unique valeur de $Y$.
> Confiance : sûr
>
> Explication :
> $X \to Y$ signifie que deux lignes ayant la même valeur (ou le même ensemble de valeurs) pour $X$ doivent aussi avoir la même valeur pour $Y$ ; autrement dit, $X$ détermine fonctionnellement $Y$. Cela n’impose pas que $X$ soit unique dans chaque ligne. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, section « Dépendances fonctionnelles — Définition », p. 28.
> ^quiz-60d58391ea2e0733db940d98ebfc1e195009a45383b6e38b0bba0960cad6c469

> [!success] Quiz — correct ✓
> Une relation `Client(id, emails)` stocke dans une seule cellule la liste des courriels d’un client. Quelle forme normale n’est pas respectée ?
> Concept du syllabus : Première forme normale (1NF) : valeurs atomiques des attributs
>
> Contexte :
> Sondage sur les formes normales. Ajoute en note ton degré de confiance : sûr, hésitant ou deviné. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Première forme normale », pp. 55–56.
>
> Choix affichés :
> 1. La 2NF, car un attribut dépend d’une partie de la clé composée.
> 2. La 1NF, car une cellule contient plusieurs valeurs pour l’attribut.
> 3. La BCNF, car le déterminant de la dépendance n’est pas une superclé.
> 4. La 3NF, car un attribut non clé dépend d’un autre attribut non clé.
>
> Réponse choisie : 2. La 1NF, car une cellule contient plusieurs valeurs pour l’attribut.
> Résultat : correct ✓
> Bonne réponse : 2. La 1NF, car une cellule contient plusieurs valeurs pour l’attribut.
> Confiance : sûr
>
> Explication :
> La première forme normale exige qu’un attribut ne prenne qu’une valeur pour un individu dans une ligne ; une liste de courriels dans une cellule viole donc la 1NF. Les dépendances partielles ou transitives concernent les formes normales supérieures. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, section « Première forme normale », pp. 55–56.
> ^quiz-23e4104813dd24c19784d2eb34498baeff899cace2c6c31f7c8876b1c3cf8f43

> [!success] Quiz — correct ✓
> Dans `Inscription(idEtudiant, idCours, nomEtudiant, note)`, la clé primaire est `(idEtudiant, idCours)` et `idEtudiant → nomEtudiant`. Quel diagnostic est correct ?
> Concept du syllabus : Deuxième forme normale (2NF) : dépendance à toute la clé composée
>
> Contexte :
> Sondage sur une dépendance partielle et la 2NF. Ajoute en note ton degré de confiance : sûr, hésitant ou deviné. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Deuxième forme normale », p. 58.
>
> Choix affichés :
> 1. La relation viole la 3NF : `idEtudiant` dépend de `nomEtudiant`.
> 2. La relation respecte la 2NF : `nomEtudiant` dépend de toute la clé.
> 3. La relation viole la 1NF : `nomEtudiant` dépend de `idEtudiant`.
> 4. La relation viole la 2NF : `nomEtudiant` dépend d’une partie de la clé.
>
> Réponse choisie : 4. La relation viole la 2NF : `nomEtudiant` dépend d’une partie de la clé.
> Résultat : correct ✓
> Bonne réponse : 4. La relation viole la 2NF : `nomEtudiant` dépend d’une partie de la clé.
> Confiance : hésitant
>
> Note :
> elle doit dépendre de tooute la clé ?
>
> Explication :
> La clé est composée de `idEtudiant` et `idCours`, mais `nomEtudiant` est déterminé par `idEtudiant` seul : il dépend d’une partie stricte de la clé, ce qui viole la 2NF. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, section « Deuxième forme normale », p. 58.
> ^quiz-66003c040ea519d7ff118849a75525aebc3e092be578ba5fcb4e5e575aa3a4cf

> [!failure] Quiz — incorrect ✗
> Dans `R(A, B, C)`, la clé est `A` et les dépendances sont $A \to B$ et $B \to C$, avec `B` non clé. Quel diagnostic correspond à la 3NF telle que présentée dans le cours ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Sondage sur les dépendances transitives et la 3NF. Ajoute en note ton degré de confiance : sûr, hésitant ou deviné. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Troisième forme normale », p. 59.
>
> Choix affichés :
> 1. La relation viole la 1NF : une dépendance transitive contient plusieurs flèches.
> 2. La relation respecte la 3NF : la clé `A` détermine finalement tous les attributs.
> 3. La relation viole la 3NF : `C` dépend d’un attribut non clé `B`.
> 4. La relation viole la 2NF : la clé `A` contient plusieurs attributs.
>
> Réponse choisie : 2. La relation respecte la 3NF : la clé `A` détermine finalement tous les attributs.
> Résultat : incorrect ✗
> Bonne réponse : 3. La relation viole la 3NF : `C` dépend d’un attribut non clé `B`.
> Confiance : sûr
>
> Explication :
> Le cours présente la 3NF comme l’interdiction qu’un attribut dépende fonctionnellement d’un attribut autre que la clé. Ici, $A \to B$ et $B \to C$ donnent une dépendance transitive de $C$ via l’attribut non clé $B$, ce qui viole la 3NF. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, section « Troisième forme normale », p. 59.
> ^quiz-dad9dcbf6ec893d03d9bb57bc187480d258c5ceeade302137a665bf114a9e57b

> [!success] Quiz — correct ✓
> La clé primaire d’une relation détermine indirectement tous ses attributs via d’autres colonnes. Cela suffit-il à respecter la 3NF telle que formulée dans le cours ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Sondage de suivi : ta réponse précédente privilégiait « la clé détermine finalement tous les attributs ». Vérifions si la dépendance transitive via un attribut non clé reste un problème. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Troisième forme normale », p. 59.
>
> Choix affichés :
> 1. Non : une dépendance transitive via un attribut non clé peut violer la 3NF.
> 2. Oui : il suffit que la clé détermine tous les attributs, directement ou non.
> 3. Oui : la 3NF ne concerne que les attributs qui ne sont pas déterminés par la clé.
> 4. Non : toute clé primaire composée viole nécessairement la 3NF.
>
> Réponse choisie : 1. Non : une dépendance transitive via un attribut non clé peut violer la 3NF.
> Résultat : correct ✓
> Bonne réponse : 1. Non : une dépendance transitive via un attribut non clé peut violer la 3NF.
> Confiance : sûr
>
> Explication :
> La clé qui détermine tous les attributs est nécessaire, mais la formulation du cours exige aussi que les dépendances passent directement par la clé, sans dépendance transitive d’un attribut non clé vers un autre. Dans $A \to B \to C$, si $A$ est la clé et $B$ non clé, $C$ dépend d’un non-clé : la 3NF est violée. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, section « Troisième forme normale », p. 59.
> ^quiz-aba570558780a63020286c7c0ce1de3d292866a691cbef3a16e529c1a86c6d47

> [!failure] Quiz — incorrect ✗
> Dans le tableau d’avions du cours, plusieurs avions peuvent avoir le même modèle, et chaque modèle détermine son constructeur et sa capacité. Quelle conclusion motive la décomposition ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> Sondage avancé sur la BCNF, à partir de l’exemple du poly. Ajoute en note ton degré de confiance : sûr, hésitant ou deviné. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Troisième forme normale de Boyce–Codd », pp. 61–62.
>
> Choix affichés :
> 1. Le numéro d’avion détermine les autres colonnes ; cela crée une répétition des numéros.
> 2. Le modèle détermine constructeur et capacité ; ces attributs sont répétés pour les avions du modèle.
> 3. La capacité détermine le propriétaire et le numéro d’avion ; les modèles sont répétés.
> 4. Le propriétaire détermine le modèle et la capacité ; les constructeurs sont répétés.
>
> Réponse choisie : 1. Le numéro d’avion détermine les autres colonnes ; cela crée une répétition des numéros.
> Résultat : incorrect ✗
> Bonne réponse : 2. Le modèle détermine constructeur et capacité ; ces attributs sont répétés pour les avions du modèle.
> Confiance : sûr
>
> Explication :
> Le modèle détermine le constructeur et la capacité, alors que plusieurs avions peuvent partager ce modèle. Ces propriétés du modèle sont donc répétées dans les lignes des avions, ce qui crée un risque d’incohérence. Le cours recommande de séparer l’information dépendant du modèle dans une entité/table dédiée. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Troisième forme normale de Boyce–Codd », pp. 61–62.
> ^quiz-594b83176031d59c512dd7b190dfe8f5f07721540db09583b9be0d13ab583df0

> [!warning] Quiz — expiré
> Pour éviter de répéter constructeur et capacité sur chaque avion d’un même modèle, quelle décomposition correspond au cours ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> Sondage de suivi après une confusion sur la dépendance à l’origine de la redondance. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, exemple de la BCNF, pp. 61–62.
>
> Choix affichés :
> 1. `Avion(idAvion, modele, proprietaire)` et `Modele(modele, constructeur, capacite)`.
> 2. `Avion(idAvion, modele, constructeur, capacite, proprietaire)` et `Modele(idAvion, modele)`.
> 3. `Avion(idAvion, constructeur, proprietaire)` et `Modele(modele, capacite, proprietaire)`.
> 4. `Avion(modele, constructeur, capacite)` et `Modele(idAvion, proprietaire)`.
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-51b1e928769c052ae2aa83b28077b434e4a8202c26c523ad3cdd445f537c28d5

> [!failure] Quiz — incorrect ✗
> Dans le schéma `Avion(idAvion, modele, constructeur, capacite, proprietaire)`, le modèle détermine constructeur et capacité. Quelle séparation stocke ces attributs une seule fois par modèle ?
> Concept du syllabus : Forme normale de Boyce–Codd (BCNF) et clés candidates
>
> Contexte :
> La question précédente a expiré sans réponse et ne compte pas comme diagnostic. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, exemple de la BCNF, pp. 61–62.
>
> Choix affichés :
> 1. `Avion(modele, constructeur, capacite)` et `Modele(idAvion, proprietaire)`.
> 2. `Avion(idAvion, constructeur, proprietaire)` et `Modele(modele, capacite, proprietaire)`.
> 3. `Avion(idAvion, modele, proprietaire)` et `Modele(modele, constructeur, capacite)`.
> 4. `Avion(idAvion, modele, constructeur, capacite, proprietaire)` et `Modele(idAvion, modele)`.
>
> Réponse choisie : 2. `Avion(idAvion, constructeur, proprietaire)` et `Modele(modele, capacite, proprietaire)`.
> Résultat : incorrect ✗
> Bonne réponse : 3. `Avion(idAvion, modele, proprietaire)` et `Modele(modele, constructeur, capacite)`.
> Confiance : sûr
>
> Explication :
> Le cours déplace dans `Modele` les attributs déterminés par le modèle — constructeur et capacité — et conserve dans `Avion` l’identifiant, le modèle et le propriétaire. Ainsi, ces caractéristiques sont stockées une seule fois par modèle. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, exemple de la BCNF, pp. 61–62.
> ^quiz-47538696ce700b61889c145063a9f841a87e3572479b7148b36094d8426619f3

> [!question] Question
> Pour cette séance, quelle partie des thèmes manquants veux-tu apprendre en priorité ?
>
> Le diagnostic montre que tu maîtrises la définition d’une dépendance fonctionnelle et le repérage d’une cellule non atomique. La règle de 2NF reste incertaine ; la 3NF et la BCNF ont révélé des confusions sur les dépendances transitives et la décomposition. ACID et les CIF sont aussi absents du suivi actuel.
>
> 1. Continuer sur dépendances fonctionnelles et formes normales, jusqu’à la décomposition (Recommandé)
> 2. Commencer par les propriétés ACID et les transactions
> 3. Commencer par les CIF et les associations ternaires
> 4. Faire une première vue d’ensemble des trois, puis choisir une suite

> [!example] Answer
> 1. Continuer sur dépendances fonctionnelles et formes normales, jusqu’à la décomposition (Recommandé)

> [!abstract] PI

## Sondage avancé

Pour décomposer une relation, il faut d’abord savoir ce que les dépendances permettent d’identifier. Je vérifie donc la recherche d’une clé à partir d’un ensemble de dépendances.

> [!success] Quiz — correct ✓
> Pour $R(A,B,C)$, on connaît $A \to B$ et $B \to C$. Quel ensemble est une clé de la relation ?
> Concept du syllabus : Dépendances fonctionnelles : dépendances directes, transitives et multiples
>
> Contexte :
> Sondage avancé : une clé doit déterminer tous les attributs et être minimale. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, définition des dépendances fonctionnelles p. 28 ; exercice analogue de recherche de clé dans `sources/examen25-26-corr.pdf`, p. 3, question 2.4.
>
> Choix affichés :
> 1. $\{C\}$
> 2. $\{B\}$
> 3. $\{A,C\}$
> 4. $\{A\}$
>
> Réponse choisie : 4. $\{A\}$
> Résultat : correct ✓
> Bonne réponse : 4. $\{A\}$
> Confiance : hésitant
>
> Explication :
> À partir de $A$, on déduit $B$, puis $C$ par transitivité : $A^+ = \{A,B,C\}$. L’ensemble $\{A\}$ détermine donc toute la relation et est minimal puisqu’un ensemble vide ne détermine pas les attributs. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, dépendances fonctionnelles et transitivité, pp. 28–29 ; exercice de recherche de clé dans `sources/examen25-26-corr.pdf`, p. 3, question 2.4.
> ^quiz-4a8faacc7f3a7c0695846d094af121216464a8951936a36b0d4a8cd572d56496

> [!success] Quiz — correct ✓
> Pour $R(A,B,C)$ avec les dépendances $A \to B$ et $B \to C$, quelle décomposition conserve ces deux dépendances dans des relations et sépare la dépendance transitive ?
> Concept du syllabus : Troisième forme normale (3NF)
>
> Contexte :
> Sondage avancé sur la décomposition. Ajoute en note ton degré de confiance. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, 3NF p. 59 ; exercice de synthèse en 3NF dans `sources/examen25-26-corr.pdf`, p. 3, question 2.4.
>
> Choix affichés :
> 1. $R_1(A,B)$ et $R_2(A,C)$
> 2. $R_1(A,B)$ et $R_2(B,C)$
> 3. $R_1(A,C)$ et $R_2(A,B)$
> 4. $R_1(A)$ et $R_2(B,C)$
>
> Réponse choisie : 2. $R_1(A,B)$ et $R_2(B,C)$
> Résultat : correct ✓
> Bonne réponse : 2. $R_1(A,B)$ et $R_2(B,C)$
> Confiance : sûr
>
> Explication :
> La relation $R_1(A,B)$ contient la dépendance $A \to B$, et $R_2(B,C)$ contient $B \to C$. Cette décomposition représente les deux dépendances séparément et évite de stocker $C$ dans la même relation comme dépendance transitive via l’attribut non clé $B$. Source : `S7/SystemeGestionBaseDonnee/sources/cours_relations-26.pdf`, « Troisième forme normale », p. 59 ; décomposition en 3NF de l’exercice du partiel, `sources/examen25-26-corr.pdf`, p. 3, question 2.4.
> ^quiz-50459949d71865c47e09f6869285fec20f85bd22cf90a5c9d42f421379b498ef

> [!abstract] PI

## Objectif de l’apprenant

Tu choisis de commencer par les dépendances fonctionnelles et les formes normales, jusqu’à la décomposition, avant de passer aux autres thèmes manquants.

Le diagnostic donne une base sur la définition d’une dépendance fonctionnelle et la 1NF. Tu as identifié une dépendance partielle en 2NF mais avec hésitation. Pour la 3NF, ta première réponse était erronée ; tu as ensuite repéré la dépendance transitive et réussi une décomposition simple. La redondance déterminée par le modèle et sa décomposition en BCNF restent difficiles.

## Vérification du raisonnement

Pour savoir si le principe des dépendances partielles et transitives est clair — au-delà du choix d’une option — explique-le à partir des deux cas proposés.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Dans une table `Inscription(etudiant, cours, nomEtudiant, note)` dont la clé est `(etudiant, cours)` et où `etudiant → nomEtudiant`, explique pourquoi `nomEtudiant` pose un problème de 2NF. Puis, dans `R(A,B,C)` où `A` est clé, `A → B` et `B → C`, explique pourquoi la 3NF peut être violée même si `A` détermine finalement `C`, et propose une décomposition qui conserve les deux dépendances.
>
> Concept : Deuxième forme normale (2NF) : dépendance à toute la clé composée et Troisième forme normale (3NF)
>
> Contexte :
> Réponds avec ton raisonnement et les dépendances qui te semblent importantes. Si une partie reste incertaine, indique-la librement ; cette réponse ne sera pas notée comme un quiz.
>
> Réponse : 'nomEtudiant' pose un problème car cet attribut dépend d'une partie de la clé et pas de la clé tout entière. Pour l'autre cas, le problème est que l'attribut C ne dépend pas de la clé. Il faudrati R1(A,B) et R2(A,C)

> [!abstract] PI

Ton raisonnement sur la 2NF est correct : `nomEtudiant` dépend d’une partie de la clé composée. Pour la 3NF, une nuance importante reste à corriger : avec $A \to B$ et $B \to C$, **$A$ détermine bien $C$ par transitivité**. Le problème est que $C$ dépend aussi du non-clé $B$. Ta proposition $(A,B)$ et $(A,C)$ ne garde pas la dépendance $B \to C$ dans une relation ; elle ne répond donc pas à la contrainte de préserver les deux dépendances. Cela confirme que le point à enseigner est le rôle du déterminant non-clé et le choix d’une décomposition.

Je vérifie maintenant les formulations du cours sur les formes normales et les clés avant de te proposer un Plan.

> [!abstract] PI

La vérification du contenu du cours est en cours ; je préparerai le Plan à partir de ces définitions, sans élargir au-delà de la matière.

> [!abstract] PI

J’attends le retour de vérification des sources avant de te proposer le Plan.

> [!abstract] PI

# Plan
## Approche

On va construire la normalisation depuis les dépendances fonctionnelles, en réutilisant ta définition correcte de $X \to Y$ et la 1NF que tu as identifiée avec assurance. L’ordre sera : transitivité et recherche de clé ; 2NF et dépendances partielles ; 3NF et dépendances transitives ; BCNF à partir de la redondance de l’exemple des avions ; puis une décomposition complète, en contrôlant les attributs et les dépendances conservées.

Cet ordre cible les points diagnostiqués : la règle de 2NF reste hésitante ; pour la 3NF, tu as d’abord oublié que $A \to B$ et $B \to C$ impliquent $A \to C$ ; et la redondance liée au modèle ainsi que la décomposition BCNF ont été difficiles. On appliquera enfin la méthode à l’exercice du partiel $R(a,b,c,d,e)$ (`examen25-26-corr.pdf`, p. 3).

Pour la 3NF et la BCNF, je suivrai **la formulation et les exemples du poly**, en signalant qu’il s’agit de sa présentation simplifiée plutôt que d’en faire une définition générale. ACID et les CIF restent les prochains thèmes à traiter après ce bloc.

## Carte de dépendances

```mermaid
graph TD
    A[Valeurs atomiques : 1NF déjà vérifiée] --> E[Normalisation]
    B[Dépendances fonctionnelles] --> C[Transitivité et fermeture]
    C --> D[Clé et couverture minimale]
    D --> F[2NF : dépendance partielle]
    D --> G[3NF : dépendance transitive via un non-clé]
    D --> H[BCNF : redondance liée à un déterminant non identifiant]
    F --> I[Décomposition]
    G --> I
    H --> I
    I --> J[Vérifier tous les attributs et dépendances conservés]
```

Le plan couvre les concepts du syllabus [[syllabus#Syllabus — Modèle relationnel, dépendances et normalisation|Modèle relationnel, dépendances et normalisation]] : dépendances fonctionnelles, couverture minimale, 2NF, 3NF, BCNF et décomposition.

Valides-tu ce plan, ou souhaites-tu le modifier ?
cc
> [!quote] YOU

Please, read this file and continue the teaching. You should use you teach skill
