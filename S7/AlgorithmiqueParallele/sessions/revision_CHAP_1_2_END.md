---
matiere: "AlgorithmiqueParallele"
date: 2026-10-12
concepts: []
---

> [!quote] YOU

utilise le skill teach pour finaliser l'apprentissage des chapitres 1 et 2. Utilise l'autre session pour continuer le travail. Fais attention à n epas te répéter. L'objectif est de couvrir le fichier etat.md.

> [!abstract] PI

Le journal est bien lié à `S7/AlgorithmiqueParallele/sessions/revision_CHAP_1_2_END.md`. Je continue à partir de l’`etat.md` : les quatre notions des chapitres 1–2 restent fragiles, avec des erreurs déjà repérées sur Amdahl, les accès PRAM, les bornes du maximum et le saut de pointeur. Je vais cibler ces points plutôt que reprendre les explications précédentes, puis mettre à jour chaque concept au fil des quiz. Aucun quiz antérieur n’est indexé pour ces notions dans le journal lié. 

# Probe
## Sondage initial

Pour commencer, un cas différent de l’exemple déjà travaillé : **si 20 % du temps séquentiel est incompressible, quelle accélération maximale peut-on approcher en ajoutant toujours plus de processeurs ?** Choisis une réponse et ajoute une confiance (sûr / hésitant / deviné) dans la note.

> [!quote] YOU

je n'ai pas de quiz. Utilise le skil quiz pour bien le poser

> [!success] Quiz — correct ✓
> Un programme a une fraction intrinsèquement séquentielle de 20 %. Quand le nombre de processeurs tend vers l’infini, vers quelle accélération maximale la loi d’Amdahl borne-t-elle le gain ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Choisis une réponse et indique ta confiance dans la note : sûr, hésitant ou deviné.
>
> Choix affichés :
> 1. Une accélération sans borne
> 2. Une accélération de 4
> 3. Une accélération de 20
> 4. Une accélération de 5
>
> Réponse choisie : 4. Une accélération de 5
> Résultat : correct ✓
> Bonne réponse : 4. Une accélération de 5
> Confiance : sûr
>
> Note :
> c'est 1/fT(N,1)
>
> Explication :
> Si la fraction séquentielle est $f=0{,}2$, la loi d’Amdahl donne une accélération limite de $1/f=5$ quand $P\to\infty$. Le complément parallélisable ne peut pas supprimer ce plancher séquentiel. Source du cours : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « 1 — Notations et limites », sous-section « Loi d'Amdahl » ; voir aussi `Repères -- modèles et complexité parallèle.md`, section « Loi d'Amdahl ».
> ^quiz-68415656290a755b2301649c75d22fa51c14b535f000284da231ca47857937f4

> [!abstract] PI

Tu as raison : j’avais formulé la question dans le chat au lieu d’ouvrir un quiz noté. Je viens de le lancer correctement. Réponse juste et confiance sûre ; ta note sur la formule mérite toutefois une vérification pour distinguer le temps parallèle du gain.

> [!warning] Quiz — expiré
> Le temps séquentiel vaut $100$ unités, dont $20$ sont incompressibles. Avec $P=4$ processeurs et un parallélisme parfait sur le reste, quel couple $(T_P, \operatorname{Speedup}_P)$ obtient-on selon la borne d’Amdahl ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Question de diagnostic : on vérifie la distinction entre temps parallèle et accélération, car ta note précédente associait le plafond à $1/(fT(N,1))$. Choisis le couple et indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. $(45,\ 2{,}2)$
> 2. $(25,\ 4)$
> 3. $(40,\ 2{,}5)$
> 4. $(20,\ 5)$
>
> Réponse : expirée (aucune réponse notée)
> ^quiz-2d2825f55de17b4432b71aa74758e2c98ecb5c1c026a09ed7da109c7851b7d44

> [!success] Quiz — correct ✓
> Deux processeurs lisent simultanément la même case mémoire. À l’étape suivante, ils tentent tous deux d’écrire dans une même case. Quel énoncé décrit exactement le modèle CREW ?
> Concept du syllabus : Modèles PRAM (EREW, CREW, CRCW)
>
> Contexte :
> Choisis l’énoncé correct et ajoute ta confiance à la note (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. La lecture commune est permise, mais l’écriture commune est interdite.
> 2. La lecture commune est interdite, mais l’écriture commune est permise.
> 3. La lecture commune et l’écriture commune sont permises.
> 4. La lecture commune et l’écriture commune sont interdites.
>
> Réponse choisie : 1. La lecture commune est permise, mais l’écriture commune est interdite.
> Résultat : correct ✓
> Bonne réponse : 1. La lecture commune est permise, mais l’écriture commune est interdite.
> Confiance : sûr
>
> Explication :
> CREW signifie Concurrent Read, Exclusive Write : les lectures simultanées d’une même adresse sont permises, mais pas les écritures concurrentes à la même adresse. CRCW autorise aussi les écritures, avec une règle de conflit à préciser ; EREW interdit les deux types de conflit. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles » ; `Chapitre 2 -- Compléments et preuves.md`, section « 1. Modèles PRAM : fixer la règle de conflit ».
> ^quiz-57783f9dfd9301433369fdde09937b2f48ace1f0c91ab4ddcca7622d574c7dd4

> [!quote] YOU

utilise le skill teach pour finaliser l'apprentissage des chapitres 1 et 2. Utilise l'autre session pour continuer le travail. Fais attention à n epas te répéter. L'objectif est de couvrir le fichier etat.md.

> [!abstract] PI

D’accord, je poursuis cette séance à partir de l’`etat.md`, sans reprendre les questions déjà réussies. Je note aussi que le quiz Amdahl suivant a expiré sans réponse : je ne le compterai pas. Pour l’instant, l’identification de CREW est juste et sûre ; je vérifie maintenant une nuance différente du modèle PRAM.

> [!success] Quiz — correct ✓
> Dans une CRCW consistante, plusieurs processeurs écrivent simultanément à la même adresse. Quelle condition doit respecter cet algorithme ?
> Concept du syllabus : Modèles PRAM (EREW, CREW, CRCW)
>
> Contexte :
> Ce quiz explore une nuance de CRCW non testée dans la question précédente. Indique ta confiance dans la note (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. Toutes les écritures concurrentes y déposent des valeurs distinctes.
> 2. Toutes les écritures concurrentes y déposent la même valeur.
> 3. Les écritures concurrentes sont refusées même en CRCW.
> 4. Une priorité fixe choisit une seule écriture concurrente.
>
> Réponse choisie : 2. Toutes les écritures concurrentes y déposent la même valeur.
> Résultat : correct ✓
> Bonne réponse : 2. Toutes les écritures concurrentes y déposent la même valeur.
> Confiance : sûr
>
> Explication :
> CRCW autorise les écritures concurrentes, mais leur sémantique dépend de la variante. Dans la variante consistante étudiée au cours, plusieurs écritures sur la même case doivent toutes écrire la même valeur. Ce n’est ni une règle de priorité, ni une interdiction des conflits. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles » ; `Chapitre 2 -- Compléments et preuves.md`, section « 1. Modèles PRAM : fixer la règle de conflit ».
> ^quiz-378be604801cc25b86cc07a8b4a15c760db51a56fce1f46c0b846ec1489a4933

> [!success] Quiz — correct ✓
> Pour réduire le maximum par groupes en CRCW consistante, la fiche donne $P=O(N)$ processeurs et $T=O(\log\log N)$ rondes. Quelle conclusion sur les métriques en découle ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Question de diagnostic ciblée sur la distinction travail / $PT$ et le compromis ressources-temps. Indique ta confiance (sûr / hésitant / deviné) dans la note.
>
> Choix affichés :
> 1. Le travail est $O(N\log\log N)$ et égale nécessairement $PT$.
> 2. Le coût $PT$ est $O(N\log\log N)$, mais cela ne fixe pas le travail exact.
> 3. Le coût $PT$ est $O(N)$ car il y a seulement $O(N)$ processeurs.
> 4. Le travail est $O(N^2)$ car le modèle CRCW est utilisé.
>
> Réponse choisie : 2. Le coût $PT$ est $O(N\log\log N)$, mais cela ne fixe pas le travail exact.
> Résultat : correct ✓
> Bonne réponse : 2. Le coût $PT$ est $O(N\log\log N)$, mais cela ne fixe pas le travail exact.
> Confiance : hésitant
>
> Explication :
> Sous la convention du cours, les $O(N)$ processeurs actifs pendant $O(\log\log N)$ rondes donnent $PT=O(N\log\log N)$. Cela ne prouve pas à lui seul une borne égale pour le travail exact : le travail $W$ compte les opérations réellement effectuées. La borne $\Theta(N^2)$ caractérise plutôt la comparaison directe de toutes les paires. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves.md`, section « 3. Maximum en CRCW consistante », sous-section « Réduction par groupes » ; `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-e8203b69f217e82c436ad371b5aaeb3aa88bc47ac6d38e6ea11a3a29b9efd569

> [!success] Quiz — correct ✓
> On a la chaîne $A\to B\to C\to D\to\mathrm{nil}$ et l’agrégat est la concaténation (associative, mais non commutative). Après convergence du saut de pointeur, quelle valeur correspond au résultat stocké en $B$ ?
> Concept du syllabus : Saut de pointeur et scan
>
> Contexte :
> Réactivation ciblée : $etat.md$ indique que le suffixe avait été trouvé auparavant. Ici le contexte change et la concaténation teste aussi le sens des opérandes. Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. $BCD$
> 2. $DCB$
> 3. $ABC$
> 4. $B$
>
> Réponse choisie : 1. $BCD$
> Résultat : correct ✓
> Bonne réponse : 1. $BCD$
> Confiance : sûr
>
> Note :
> la question m'a déjà été posée.
>
> Explication :
> Le pointeur de $B$ suit les maillons vers l’avant jusqu’à la fin de la liste, donc son agrégat est le suffixe $B\otimes C\otimes D$. La mise à jour combine le segment courant puis celui de son successeur, ce qui conserve l’ordre même si l’opération n’est pas commutative. Ce n’est ni le préfixe $ABC$, ni l’ordre inversé $DCB$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 3 — Saut de pointeur » ; `Chapitre 2 -- Compléments et preuves.md`, section « 4. Saut de pointeur et scan d'une liste ».
> ^quiz-4fe3d3a935fac51265303eef704e94c43bdf8d11db70f4d121353484bacf0cd6

> [!abstract] PI

Tu as raison : c’était une répétition, malgré le changement de présentation. Je ne la compterai pas comme une nouvelle vérification, et je vais éviter les mêmes exemples de suffixe. La mise à jour de l’`etat.md` conserve donc ce point comme à consolider.

> [!question] Question
> À la fin de cette révision, quelle capacité veux-tu prioriser pour les chapitres 1 et 2 ?
>
> Je vais de toute façon couvrir les quatre lignes encore fragiles de l’etat.md ; ce choix m’aidera à orienter les exemples et la synthèse.
>
> 1. Résoudre des exercices en justifiant chaque étape (Recommended)
> 2. Expliquer les preuves et les bornes
> 3. Comparer les algorithmes et leurs ressources

> [!example] Answer
> 2. Expliquer les preuves et les bornes
> 3. Comparer les algorithmes et leurs ressources

> [!failure] Quiz — incorrect ✗
> Un algorithme réalise $W=18$ opérations et son chemin de dépendances le plus long vaut $S=7$ pas. Avec $P=3$ processeurs identiques, quelle borne inférieure usuelle obtient-on sur son temps parallèle $T_P$ ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Diagnostic d’une autre composante que la loi d’Amdahl : distingue la limite due à la capacité totale de calcul de celle due aux dépendances. Ajoute ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. $T_P\ge 3$
> 2. $T_P\ge 6$
> 3. $T_P\ge 13$
> 4. $T_P\ge 7$
>
> Réponse choisie : 1. $T_P\ge 3$
> Résultat : incorrect ✗
> Bonne réponse : 4. $T_P\ge 7$
> Confiance : hésitant
>
> Explication :
> Les bornes sont $T_P\ge W/P=18/3=6$ par capacité totale de calcul, et $T_P\ge S=7$ par chemin de dépendances. Il faut les satisfaire toutes deux, donc $T_P\ge\max(6,7)=7$. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-7818b337fb9bc0d2ced22c51d58b996bfb82319b9f6ec4f5ab05256eae2fb847

> [!success] Quiz — correct ✓
> Un calcul demande $30$ opérations au total. Elles sont réparties entre $5$ processeurs, et son plus long chemin de dépendances comporte $4$ pas. Quelle borne inférieure doit respecter $T_P$ ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Je vérifie la source de la confusion dans la question précédente : la borne $P$ est-elle confondue avec un temps, ou l’une des deux contraintes $W/P$ et $S$ est-elle oubliée ? Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. $T_P\ge 4$
> 2. $T_P\ge 30$
> 3. $T_P\ge 6$
> 4. $T_P\ge 5$
>
> Réponse choisie : 3. $T_P\ge 6$
> Résultat : correct ✓
> Bonne réponse : 3. $T_P\ge 6$
> Confiance : sûr
>
> Note :
> T_p \ge max(W/P, S)
>
> Explication :
> La capacité de $5$ processeurs impose $T_P\ge W/P=30/5=6$, tandis que les dépendances imposent $T_P\ge S=4$. Les deux contraintes s’appliquent, donc la borne combinée est $T_P\ge\max(6,4)=6$. Le nombre de processeurs est un diviseur du travail dans cette borne, pas une durée. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-f344f78cda00e9632a8a9e6c51ef3470792d53ae4f3249e7765d13cc97382e83

> [!success] Quiz — correct ✓
> Un benchmark augmente simultanément le nombre de processeurs $P$ et la taille d’entrée $N(P)$, en gardant approximativement constante la quantité de travail par processeur. Quel type de scalabilité mesure-t-il ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Question de transfert sur la définition de scalabilité, pas sur la formule d’Amdahl. Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. La scalabilité forte
> 2. L’efficacité parallèle
> 3. Le travail optimal
> 4. La scalabilité faible
>
> Réponse choisie : 4. La scalabilité faible
> Résultat : correct ✓
> Bonne réponse : 4. La scalabilité faible
> Confiance : sûr
>
> Note :
> définition de la scalabilité faible
>
> Explication :
> En scalabilité faible, $N$ augmente en même temps que $P$, souvent pour conserver une quantité de travail par processeur constante. En scalabilité forte, au contraire, $N$ reste fixé pendant que $P$ augmente. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « 1 — Notations et limites », sous-section « Scalabilité » ; `Repères -- modèles et complexité parallèle.md`, section « Scalabilité forte et faible ».
> ^quiz-3dadfba6594e172bc4809586ee7b266a8baf9821430ba08cf925a809ff3efcc7

> [!success] Quiz — correct ✓
> Un algorithme utilise $P=4$ processeurs alloués pendant $T_P=6$ pas et effectue $W=20$ opérations élémentaires. Sous la convention énergétique simplifiée du cours, que peut-on conclure ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Dernière vérification de cette notion : séparer le nombre total d’opérations du proxy énergétique $PT$. Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. Le proxy vaut $4$ ; il est défini comme le nombre de processeurs.
> 2. Le proxy vaut $6$ ; il est défini comme le temps.
> 3. Le proxy vaut $24$ ; il n’est pas égal au travail $20$.
> 4. Le proxy vaut $20$ ; il est défini comme le travail.
>
> Réponse choisie : 3. Le proxy vaut $24$ ; il n’est pas égal au travail $20$.
> Résultat : correct ✓
> Bonne réponse : 3. Le proxy vaut $24$ ; il n’est pas égal au travail $20$.
> Confiance : sûr
>
> Note :
> E \sim PT
>
> Explication :
> Dans la convention simplifiée, $E\approx P T_P=4\times6=24$. Le travail $W=20$ compte les opérations réellement exécutées ; il n’est pas défini comme $PT_P$ et les deux quantités peuvent différer, par exemple si des processeurs alloués restent inactifs. La convention suppose une puissance constante par processeur et n’est pas une loi physique générale. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer » ; `Chapitre 1 -- Introduction.md`, section « 1 — Notations et limites », bloc « Énergie (modèle simplifié) ».
> ^quiz-8a100ad99ec2517fa524da20c6834cdd379fe191611dc6e502440b2141e98802

> [!success] Quiz — correct ✓
> Un algorithme de maximum est démontré en $O(1)$ pas avec des écritures simultanées en CRCW consistante. Quelle conclusion est justifiée pour une exécution CREW ?
> Concept du syllabus : Modèles PRAM (EREW, CREW, CRCW)
>
> Contexte :
> Diagnostic de transfert de borne : les deux quiz précédents portaient sur les règles d’accès elles-mêmes. Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. La borne $O(1)$ vaut dans tous les PRAM si le travail est identique.
> 2. La borne $O(1)$ n’est pas automatiquement valable en CREW.
> 3. La borne $O(1)$ vaut en EREW car il interdit davantage de conflits.
> 4. La borne $O(1)$ vaut aussi en CREW car les lectures sont concurrentes.
>
> Réponse choisie : 2. La borne $O(1)$ n’est pas automatiquement valable en CREW.
> Résultat : correct ✓
> Bonne réponse : 2. La borne $O(1)$ n’est pas automatiquement valable en CREW.
> Confiance : sûr
>
> Note :
> Au contraire, en crew la borne est plutot log N
>
> Explication :
> La démonstration exploitant des écritures concurrentes CRCW ne justifie pas cette même borne dans CREW, où les écritures à une même case sont exclusives. Les règles du modèle font partie des hypothèses de l’algorithme et de sa complexité ; il faut une analyse ou une simulation dans le modèle cible. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles », avertissement « Le modèle fait partie de l'algorithme » ; `Chapitre 2 -- Compléments et preuves.md`, section « 1. Modèles PRAM : fixer la règle de conflit ».
> ^quiz-7ade2c25937aac7f616cac904522ca963557e908b7af296107c3f1e8c74cb2b2

> [!success] Quiz — correct ✓
> On compare le tournoi du maximum en CREW à la comparaison de toutes les paires en CRCW consistante. Quel résumé respecte simultanément le modèle, le temps et le travail ?
> Concept du syllabus : Maximum parallèle et bornes inférieures
>
> Contexte :
> Question de synthèse distincte du quiz précédent : elle vérifie le compromis global des deux constructions. Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. Tournoi : $T=\Theta(\log N), W=\Theta(N)$ ; toutes paires : $T=O(1), W=\Theta(N^2)$ en CRCW.
> 2. Tournoi : $T=\Theta(\log N), W=\Theta(N)$ ; toutes paires : $T=O(1), W=\Theta(N^2)$ en CREW.
> 3. Tournoi : $T=\Theta(\log N), W=\Theta(N\log N)$ ; toutes paires : $T=O(1), W=\Theta(N)$ en CRCW.
> 4. Tournoi : $T=O(1), W=\Theta(N)$ en CREW ; toutes paires : $T=\Theta(\log N), W=\Theta(N^2)$ en CRCW.
>
> Réponse choisie : 1. Tournoi : $T=\Theta(\log N), W=\Theta(N)$ ; toutes paires : $T=O(1), W=\Theta(N^2)$ en CRCW.
> Résultat : correct ✓
> Bonne réponse : 1. Tournoi : $T=\Theta(\log N), W=\Theta(N)$ ; toutes paires : $T=O(1), W=\Theta(N^2)$ en CRCW.
> Confiance : sûr
>
> Explication :
> Le tournoi fait $N-1$ comparaisons en $\lceil\log_2N\rceil$ niveaux, d’où $W=\Theta(N)$ et $T=\Theta(\log N)$ ; ses accès simultanés sont compatibles avec CREW. La construction toutes paires compare chaque candidat à tous les autres en parallèle, avec $\Theta(N^2)$ comparaisons/processeurs et $O(1)$ temps, mais elle dépend des écritures concurrentes CRCW consistantes. La profondeur logarithmique du tournoi est aussi optimale dans le modèle de comparaison : après $t$ niveaux, l’information issue d’un candidat couvre au plus $2^t$ entrées, donc $2^t\ge N$. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 2 — Calcul du maximum » ; `Chapitre 2 -- Compléments et preuves.md`, sections « 2. Maximum en CREW : tournoi et borne inférieure » et « 3. Maximum en CRCW consistante ».
> ^quiz-8bd1b7461400d6adc39d992254b1dac28855264fdc361322d3c51d81e397a3f5

> [!success] Quiz — correct ✓
> Pour paralléliser un scan par blocs avec une opération associative mais non commutative, quelle propriété permet de regrouper les calculs sans changer le résultat ?
> Concept du syllabus : Saut de pointeur et scan
>
> Contexte :
> On évite volontairement l’exemple de liste et la question de suffixe déjà vus ; ce quiz cible l’hypothèse algébrique du scan. Indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. On peut changer les parenthèses tout en gardant l’ordre des éléments.
> 2. Il faut calculer toutes les opérations dans l’ordre séquentiel initial.
> 3. On peut réordonner les éléments sans changer le résultat.
> 4. Il faut remplacer l’opération par une opération commutative.
>
> Réponse choisie : 1. On peut changer les parenthèses tout en gardant l’ordre des éléments.
> Résultat : correct ✓
> Bonne réponse : 1. On peut changer les parenthèses tout en gardant l’ordre des éléments.
> Confiance : sûr
>
> Note :
> il suffit de l'associativité
>
> Explication :
> L’associativité autorise à changer le parenthésage, ce qui rend possible la réduction par blocs et l’arbre de calcul. Elle n’autorise pas à permuter les éléments : cette liberté nécessiterait la commutativité. L’algorithme doit donc préserver l’ordre des opérandes pour une opération non commutative. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 3 — Saut de pointeur » ; `Chapitre 2 -- Compléments et preuves.md`, section « 4. Saut de pointeur et scan d'une liste ».
> ^quiz-00c49dc2152108dad2a3afd1f5357c80d213f2ed9f916f3e5e1e8e08ed52d0ba

> [!abstract] PI

# Probe
## Sondage initial

La sonde a fait ressortir un point à réparer avant le reste : tu as d’abord pris $P$ pour une borne de temps, puis tu as formulé correctement $T_P\ge\max(W/P,S)$ avec assurance sur un autre cas. Tu distingues aussi $E\approx PT$ du travail, reconnais la scalabilité faible et connais le plafond d’Amdahl $1/f$ ; la formule notée $1/(fT_1)$ reste à clarifier.

Pour le chapitre 2, tu distingues correctement EREW/CREW/CRCW, la règle des écritures en CRCW consistante, et le fait qu’une borne CRCW ne se transfère pas automatiquement en CREW. Tu as comparé sûrement le tournoi CREW aux comparaisons toutes-paires CRCW, mais reconnu avec hésitation le coût de la réduction par groupes. En scan, l’associativité sans commutativité est acquise ; j’écarte le quiz sur le suffixe, que tu as signalé comme répétitif.

J’ai tenté d’indexer les quiz dans `etat.md`, mais l’outil de journalisation refuse les liens : les concepts ne figurent pas dans le frontmatter de cette note. Je ne vais pas les ajouter manuellement. Les constats d’apprentissage, eux, sont mis à jour dans `S7/AlgorithmiqueParallele/etat.md`.

## Sondage avancé

Pas besoin de quiz hors programme : les sources des chapitres 1 et 2 suffisent à sonder les points fragiles visés par l’`etat.md`.

## Objectif de l’apprenant

Tu veux surtout comprendre les preuves et les bornes, et comparer les algorithmes selon temps, processeurs, travail, coût simplifié et modèle PRAM.

# Plan

Je prépare la carte de dépendances et le chemin d’explication à partir de tes réponses et des sources du cours ; je te les présente pour accord avant de commencer l’enseignement.

Le sondage est terminé. J’attends la vérification du plan pédagogique ; je te le présenterai pour accord avant de commencer l’enseignement.

> [!abstract] PI

# Plan
## Approche

Je vais partir de la distinction entre travail, span et temps parallèle, puis clarifier la loi d’Amdahl par les unités : le speedup est sans dimension, donc son plafond est $1/f$, pas $1/(fT_1)$. Ensuite, on reliera les règles PRAM au compromis concret du calcul du maximum — sans confondre travail et $PT$ — avant d’aborder le saut de pointeur et le scan par l’associativité et la préservation de l’ordre.

La sonde a montré que plusieurs bases sont déjà solides : la scalabilité faible, le proxy énergétique, les règles PRAM, et le résumé du tournoi face à la méthode toutes-paires. Je ne les réexpliquerai pas depuis zéro. Je ciblerai les hésitations sur le coût par groupes, $W$ contre $PT$, et la formule d’Amdahl. Je ne reprendrai pas le quiz de suffixe que tu as signalé comme répétitif.

Sources principales : [[S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle#Trois quantités à distinguer|Repères, mesures parallèles]], [[S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM#2 — Calcul du maximum|Chapitre 2, maximum]] et [[S7/AlgorithmiqueParallele/sources/Chapitre 2 -- Compléments et preuves#4. Saut de pointeur et scan d'une liste|Compléments, saut de pointeur et scan]].

## Carte de dépendances

```mermaid
graph TD
    M["Mesures : T, W, S"] --> B["Bornes du temps parallèle"]
    M --> A["Amdahl et plafond du speedup"]
    R["Règles d'accès PRAM"] --> X["Maximum : algorithmes et borne"]
    B --> X
    X --> C["Comparer T, W, P et PT"]
    O["Associativité, ordre préservé"] --> J["Saut de pointeur et scan"]
    C --> S["Synthèse des compromis"]
    J --> S
```

Cette séquence te convient-elle, ou souhaites-tu modifier quelque chose avant que je commence l’enseignement ?

> [!quote] YOU

très bien. Continue. Avant, relis le skill teach et son update avec questions à justifications. Essaye de les utiliser

> [!abstract] PI

J’ai relu le skill mis à jour. Il demande aussi une courte vérification de raisonnement libre sur les points que les choix multiples ne suffisent pas à éclairer. Je l’ajoute avant l’enseignement, ciblée sur la formule d’Amdahl que tu avais notée $1/(fT_1)$. Le plan reste suspendu à cette vérification si elle révèle qu’il faut l’ajuster.

> [!tip] Probe de raisonnement — réponse enregistrée
> Exercice :
> Explique avec tes mots le raisonnement qui mène, dans la loi d’Amdahl, à la limite de speedup $1/f$. Que représentent $fT_1$ et $1/(fT_1)$, et pourquoi le second ne peut-il pas être le speedup ?
>
> Concept : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Justifie en t’appuyant sur le sens des grandeurs et leurs unités, pas seulement sur le résultat à mémoriser. Cette réponse n’est pas notée automatiquement ; je commenterai ce qui est juste ou à clarifier avant l’enseignement.
>
> Réponse : la limite du speedup est dûe à la partie séquentiel (fT_1) qui ne peut être accélérée avec P tandis que la partie parallele elle tend vers 0

> [!abstract] PI

# Probe
## Vérification du raisonnement

Tu as identifié le mécanisme essentiel : la fraction séquentielle impose un temps plancher $fT_1$, tandis que la partie parallélisable tend vers zéro. Il manque seulement le dernier passage au **speedup** : celui-ci est un rapport de temps. À la limite, $T_1/(fT_1)=1/f$. Et comme $f$ est sans unité, $1/(fT_1)$ a l’unité inverse d’un temps : ce n’est pas un speedup.

Cette vérification ne change pas le plan que tu as approuvé ; je peux maintenant l’appliquer en ciblant ce point.

# Enseignement
## Nœud 1 — Travail, temps et span

### Motivation

Pour comprendre pourquoi ajouter des processeurs accélère parfois un calcul — et parfois très peu — il faut d’abord séparer deux obstacles : la quantité totale de calcul et les dépendances qui empêchent certaines opérations d’avancer en parallèle.

### Établissement

Partons du travail $W$ : le nombre total d’opérations élémentaires. Si l’on dispose de $P$ processeurs et que chacun peut faire au plus une opération par pas, combien d’opérations peuvent-ils accomplir en $t$ pas au maximum ? C’est de cette capacité que l’on peut tirer une borne nécessaire sur le temps.

Choisis une réponse et **justifie-la brièvement dans la note**, avec ton niveau de confiance.

> [!quote] YOU

tu as oublié de générer le quiz

> [!abstract] PI

Oui, tu as raison — j’ai posé la question sans ouvrir le quiz noté. Je le lance maintenant.

> [!success] Quiz — correct ✓
> Avec $P$ processeurs pouvant chacun faire au plus une opération par pas, quelle condition nécessaire relie le temps $T_P$ au travail total $W$ ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Choisis la condition et justifie-la brièvement dans la note optionnelle ; indique aussi ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. $T_P\ge W$
> 2. $T_P\ge P$
> 3. $T_P\ge P/W$
> 4. $T_P\ge W/P$
>
> Réponse choisie : 4. $T_P\ge W/P$
> Résultat : correct ✓
> Bonne réponse : 4. $T_P\ge W/P$
> Confiance : sûr
>
> Note :
> l'inéquation est homogène et physiquement correcte
>
> Explication :
> En $T_P$ pas, les $P$ processeurs peuvent exécuter au plus $P T_P$ opérations. Pour accomplir le travail $W$, il faut donc $P T_P\ge W$, soit $T_P\ge W/P$. Cette borne vient de la capacité totale de calcul, indépendamment de la forme des dépendances. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-c409817b61cf42fa4fae8ead5cc677a25dcd26862e55a45ab89eedff9368ee7a

> [!abstract] PI

## Nœud 1 — Travail, temps et span (suite)

### Établissement

Ta justification est bonne : la capacité totale en $t$ pas est au plus $Pt$, donc accomplir $W$ opérations impose $Pt\ge W$, soit $T_P\ge W/P$.

Il y a une deuxième limite, indépendante de cette capacité. Dans le graphe de dépendances, le **span** $S$ est la longueur du plus long chemin. Les opérations de ce chemin doivent s’exécuter l’une après l’autre : même avec beaucoup de processeurs, il faut au moins $S$ pas. On obtient donc deux contraintes simultanées :

$$
T_P\ge \frac{W}{P}
\qquad\text{et}\qquad
T_P\ge S
\quad\Longrightarrow\quad
T_P\ge\max\left(\frac{W}{P},S\right).
$$

Cette formule donne une **borne inférieure**, pas nécessairement le temps exact. Elle suppose le modèle du cours : processeurs identiques, opérations élémentaires et pas synchrones. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».

### Lien

Les deux obstacles ont maintenant une origine concrète : $W/P$ vient du budget total d’opérations, $S$ de la chaîne de dépendances. Cela explique pourquoi $P$ tout seul n’est pas une borne de temps. Ces repères serviront ensuite à distinguer le travail d’un algorithme de son coût simplifié $PT$.

### Vérification

Dernier contrôle sur ce nœud : imaginons deux graphes de calcul qui ont le même travail total, mais des chemins de dépendances de longueurs très différentes. Avant de passer à la suite, vérifions ce que cela implique pour le plancher de temps.

> [!quote] YOU

continue

> [!abstract] PI

Tu as raison : j’ai annoncé la vérification sans ouvrir le quiz. Je le lance explicitement.

> [!success] Quiz — correct ✓
> Deux graphes de calcul ont le même travail total $W$, mais le second possède un chemin de dépendances beaucoup plus long. Quelle conclusion est justifiée sur leurs bornes de temps avec beaucoup de processeurs ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Choisis une réponse, puis justifie-la brièvement dans la note optionnelle ; indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. Le second a un plancher de temps plus élevé à cause de son span.
> 2. Le second a un plancher plus bas car son span est plus long.
> 3. Les deux ont le même plancher car leur travail est identique.
> 4. Le premier a un plancher de temps plus élevé car son span est plus court.
>
> Réponse choisie : 1. Le second a un plancher de temps plus élevé à cause de son span.
> Résultat : correct ✓
> Bonne réponse : 1. Le second a un plancher de temps plus élevé à cause de son span.
> Confiance : sûr
>
> Explication :
> La borne $T_P\ge S$ vient du plus long chemin de dépendances, et ne disparaît pas quand $P$ augmente. À $W$ identique, un graphe avec un span plus grand a donc une borne de temps incompressible plus élevée. Source : `S7/AlgorithmiqueParallele/sources/Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».
> ^quiz-e0e0c9e99f2e93e78e7b68c31ab160102d5e9ba13f7292a1bff3304796e8724d

> [!abstract] PI

## Nœud 2 — Loi d’Amdahl

### Motivation

On sait maintenant pourquoi une chaîne de dépendances impose un temps incompressible. Amdahl pose une autre question : même si le parallélisme est exploité parfaitement, quel gain maximal peut-on espérer si une partie du travail reste séquentielle ?

### Établissement

Soit $T_1$ le temps séquentiel, et $f$ la fraction de ce temps qui ne peut pas être parallélisée. Cette partie coûte toujours $fT_1$. Le reste, $(1-f)T_1$, est réparti idéalement sur $P$ processeurs. Ainsi,

$$
T_P\ge fT_1+\frac{(1-f)T_1}{P}.
$$

Le speedup est le rapport $T_1/T_P$ ; en divisant le temps parallèle par $T_1$, on obtient une expression sans unité :

$$
\operatorname{Speedup}_P\le
\frac{1}{f+(1-f)/P}.
$$

Quand $P\to\infty$, le terme parallélisable tend vers zéro, mais pas le temps $fT_1$. Le plafond devient donc $1/f$. Ce raisonnement suppose que le reste est parfaitement parallélisable ; il ne promet pas que ce plafond est atteint en pratique.

### Lien

Le temps plancher $fT_1$ s’ajoute au temps des parties accélérées. Le **speedup**, lui, divise un temps séquentiel par un temps parallèle : il est sans unité. C’est pourquoi $1/(fT_1)$ ne peut pas être ce gain.

### Vérification

Avant de passer aux modèles PRAM, vérifions que tu peux déduire ensemble le plancher de temps et le plafond de speedup à partir de $f$ et $T_1$. Je lance le quiz.

> [!quote] YOU

tu as oublié de générer le quiz

> [!abstract] PI

Exact — j’ai encore annoncé le quiz sans l’ouvrir. Désolé ; je le lance maintenant.

> [!success] Quiz — correct ✓
> Un programme prend $160\,\mathrm{ms}$ en séquentiel, et sa fraction incompressible est $f=1/8$. À mesure que $P$ devient très grand, vers quel couple (temps plancher, speedup plafond) tend-on selon Amdahl ?
> Concept du syllabus : Travail, temps, span et loi d'Amdahl
>
> Contexte :
> Choisis le couple, justifie-le brièvement dans la note optionnelle et indique ta confiance (sûr / hésitant / deviné).
>
> Choix affichés :
> 1. $(160\,\mathrm{ms},\ 1)$
> 2. $(0\,\mathrm{ms},\ \infty)$
> 3. $(20\,\mathrm{ms},\ 8)$
> 4. $(8\,\mathrm{ms},\ 20)$
>
> Réponse choisie : 3. $(20\,\mathrm{ms},\ 8)$
> Résultat : correct ✓
> Bonne réponse : 3. $(20\,\mathrm{ms},\ 8)$
> Confiance : sûr
>
> Note :
> temps planché = f T
>
> Explication :
> Le temps incompressible vaut $fT_1=(1/8)\times160\,\mathrm{ms}=20\,\mathrm{ms}$. Le plafond du speedup vaut $T_1/(fT_1)=1/f=8$, sans unité. Cela illustre la différence entre un temps plancher et un rapport de temps. Source : `S7/AlgorithmiqueParallele/sources/Chapitre 1 -- Introduction.md`, section « 1 — Notations et limites », sous-section « Loi d'Amdahl » ; `Repères -- modèles et complexité parallèle.md`, section « Loi d'Amdahl ».
> ^quiz-a64d3f901258f9470c8023220333e28cd1eba91e41768588ba593efc66cd9ec0

> [!abstract] PI

## Nœud 3 — Les règles d’accès PRAM font partie du problème

### Motivation

Avant de comparer deux temps d’exécution, il faut savoir quelles actions simultanées le modèle autorise. Sinon, un algorithme peut sembler constant simplement parce qu’on lui a accordé une opération concurrente que le modèle de comparaison interdit.

### Établissement

Une PRAM est un modèle à processeurs synchronisés qui partagent une mémoire. Les sigles décrivent les conflits d’accès qu’elle autorise :

| Modèle | Lectures concurrentes | Écritures concurrentes |
|---|---|---|
| EREW | interdites | interdites |
| CREW | permises | interdites |
| CRCW | permises | permises selon une règle précisée |

Dans la variante **CRCW consistante** du cours, les processeurs qui écrivent simultanément à la même adresse doivent écrire **la même valeur**. CRCW ne suffit donc pas, à lui seul, à spécifier la sémantique des conflits.

### Lien

Le temps $T_P$ est mesuré **dans un modèle donné**. L’algorithme, son nombre de processeurs et ses règles de conflits sont donc indissociables de sa borne. Une démonstration valide en CREW ne s’applique pas automatiquement à CRCW — ni l’inverse.

Source : `S7/AlgorithmiqueParallele/sources/Chapitre 2 -- PRAM.md`, section « 1 — Définitions et modèles » ; `Chapitre 2 -- Compléments et preuves.md`, section « 1. Modèles PRAM : fixer la règle de conflit ».

### Vérification

Tu as déjà correctement reconnu qu’une borne CRCW ne se transfère pas automatiquement en CREW. Vérifions la nuance dans l’autre sens : une borne inférieure obtenue pour le tournoi en CREW peut-elle être appliquée telle quelle au modèle plus puissant CRCW ? Je lance le quiz.
