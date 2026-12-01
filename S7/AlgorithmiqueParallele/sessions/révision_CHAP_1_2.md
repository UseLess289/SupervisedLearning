l#cours/algorithmique-parallele 
# Probe

> [!question] Quiz
> Pour un algorithme parallèle, quelle association entre mesure et signification est correcte ?
>
> Sondage initial — réponds selon ce que tu sais déjà, sans réviser. Ajoute ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T_P$ compte le plus long chemin de dépendances, $W$ le nombre de processeurs, $S$ les pas parallèles.
> 2. $T_P$ compte les opérations totales, $W$ les pas parallèles, $S$ le nombre de processeurs utilisés.
> 3. $T_P$ compte les pas parallèles, $W$ les opérations totales, $S$ le plus long chemin de dépendances.


> [!success] Quiz — correct ✓
> Your answer: 3. $T_P$ compte les pas parallèles, $W$ les opérations totales, $S$ le plus long chemin de dépendances.
> Correct answer: 3
>
> Réponse correcte : $T_P(N)$ mesure le temps parallèle en pas synchrones, $W(N)$ le nombre total d’opérations élémentaires, et $S(N)$ la longueur du plus long chemin de dépendances. Source du cours : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!question] Quiz
> Dans le modèle idéal du cours, quelle borne relie le temps parallèle, le travail, le nombre de processeurs et le span ?
>
> Sondage de niveau — ajoute ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T_P(N)\geq\min\!\left(\frac{W(N)}{P},S(N)\right)$
> 2. $T_P(N)\geq\max\!\left(\frac{W(N)}{P},S(N)\right)$
> 3. $T_P(N)\geq\max\!\left(W(N),\frac{S(N)}{P}\right)$


> [!success] Quiz — correct ✓
> Your answer: 2. $T_P(N)\geq\max\!\left(\frac{W(N)}{P},S(N)\right)$
> Correct answer: 2
>
> Note: guessed
>
> La capacité de calcul impose au moins $W/P$ pas, tandis que les dépendances imposent au moins $S$ pas : les deux contraintes s’appliquent, donc on prend leur maximum. Source du cours : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!question] Question
> À quoi reconnaîtras-tu que tu maîtrises vraiment ces deux chapitres ?
>
> Choisis le résultat concret qui compte le plus pour toi ; cela guidera la profondeur des exercices et des preuves.
>
> 1. Savoir résoudre seul les exercices et justifier les calculs (Recommandé)
> 2. Pouvoir expliquer les idées et les preuves sans notes
> 3. Maîtriser les deux : exercices, preuves et choix de modèles
> 4. Préparer efficacement un examen


> [!example] Answer
> 3. Maîtriser les deux : exercices, preuves et choix de modèles


> [!question] Quiz
> Une fraction $f=0{,}1$ du temps séquentiel est intrinsèquement séquentielle ; le reste est parfaitement parallélisable. Quelle est la limite du speedup quand $P\to\infty$ ?
>
> Question de transfert sur le chapitre 1 — ajoute ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Le speedup tend vers $100$.
> 2. Le speedup augmente sans limite avec $P$.
> 3. Le speedup tend vers $10$.


> [!failure] Quiz — incorrect ✗
> Your answer: 1. Le speedup tend vers $100$.
> Correct answer: 3
>
> La loi donne $\operatorname{Speedup}_P\leq 1/(f+(1-f)/P)$. Quand $P\to\infty$, le terme parallélisable tend vers zéro et la limite vaut $1/f=10$. Source du cours : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl » ; voir aussi `Repères -- modèles et complexité parallèle.md`, section « Loi d’Amdahl ».



> [!question] Quiz
> Reprenons au point exact où on s’est arrêtés : avec une fraction séquentielle $f=0{,}1$ et $P=9$, quelle borne supérieure donne la loi d’Amdahl sur le speedup ?
>
> Sondage de niveau, avant l’explication. Choisis la valeur puis indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Au plus $5$
> 2. Au plus $9$
> 3. Au plus $10$


> [!failure] Quiz — incorrect ✗
> Your answer: 3. Au plus $10$
> Correct answer: 1
>
> La borne est $1/(f+(1-f)/P)=1/(0{,}1+0{,}9/9)=1/0{,}2=5$. La fraction séquentielle laisse un plancher de temps même avec plus de processeurs. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!question] Quiz
> Pour distinguer la limite à $P\to\infty$ du cas à $P$ fini, quelle expression donne la borne d’Amdahl pour une fraction séquentielle $f$ et $P$ processeurs ?
>
> Réponds sans calculer de nombres. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $\dfrac{1}{f+(1-f)P}$
> 2. $\dfrac{1}{f/P+(1-f)}$
> 3. $\dfrac{1}{f+(1-f)/P}$


> [!success] Quiz — correct ✓
> Your answer: 3. $\dfrac{1}{f+(1-f)/P}$
> Correct answer: 3
>
> La part séquentielle conserve son temps relatif $f$; seule la part parallélisable $(1-f)$ est divisée par $P$. Le temps normalisé vaut donc $f+(1-f)/P$, et le speedup est son inverse. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!question] Quiz
> En modèle CREW, deux processeurs lisent la même case mémoire au même pas, tandis qu’un seul processeur écrit dans cette case. Ces accès sont-ils autorisés ?
>
> Sondage sur les modèles PRAM du chapitre 2. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Non, tout accès simultané à une case est interdit
> 2. Oui, la lecture partagée est permise et l’écriture reste exclusive
> 3. Oui, lecture et écriture partagées sont toutes deux permises


> [!success] Quiz — correct ✓
> Your answer: 2. Oui, la lecture partagée est permise et l’écriture reste exclusive
> Correct answer: 2
>
> Note: sure
>
> CREW signifie *Concurrent Read, Exclusive Write* : les lectures concurrentes sont autorisées, mais les écritures concurrentes ne le sont pas. Source : `Chapitre 2 -- PRAM.md`, section « Définitions et modèles ».


> [!question] Quiz
> Dans le modèle CRCW consistant, plusieurs processeurs écrivent simultanément à la même adresse. Quelle condition rend ces écritures valides ?
>
> Sondage de niveau sur la règle de conflit qui permet l’algorithme CRCW du maximum. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Toutes les écritures concurrentes donnent la même valeur
> 2. Les écritures concurrentes sont interdites comme en CREW
> 3. Les processeurs écrivent des valeurs différentes, puis on garde la plus grande


> [!success] Quiz — correct ✓
> Your answer: 1. Toutes les écritures concurrentes donnent la même valeur
> Correct answer: 1
>
> Note: sure
>
> La variante CRCW consistante impose que les processeurs qui écrivent simultanément à la même adresse écrivent tous la même valeur. Dans l’algorithme du maximum, les écritures en conflit sont toutes des zéros. Source : `Chapitre 2 -- PRAM.md`, section « Définitions et modèles » ; `Chapitre 2 -- Compléments et preuves.md`, section 3.


> [!question] Quiz
> Pour trouver le maximum de $N$ valeurs par tournoi en CREW, quels ordres de grandeur obtient-on pour le temps et le nombre total de comparaisons ?
>
> Sondage sur le maximum, avant de reprendre les preuves. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Temps $\Theta(\log N)$, comparaisons $\Theta(N\log N)$
> 2. Temps $\Theta(N)$, comparaisons $\Theta(\log N)$
> 3. Temps $\Theta(\log N)$, comparaisons $\Theta(N)$


> [!failure] Quiz — incorrect ✗
> Your answer: 1. Temps $\Theta(\log N)$, comparaisons $\Theta(N\log N)$
> Correct answer: 3
>
> Le tournoi a environ un niveau par doublement du nombre de candidats, donc $$ le temps est $$ logarithmique; chaque comparaison élimine un candidat et il y a exactement $N-1$ comparaisons. Source : `Chapitre 2 -- PRAM.md`, section « Calcul du maximum » ; `Chapitre 2 -- Compléments et preuves.md`, section 2.


> [!question] Quiz
> Au tournoi, on alloue $P=N$ processeurs pendant $T=\Theta(\log N)$ pas. Quelle paire de valeurs distingue correctement travail et coût simplifié $PT$ ?
>
> Cette question vérifie si le piège du sondage précédent venait d’une confusion entre les métriques. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $W=\Theta(N)$ et $PT=\Theta(N\log N)$
> 2. $W=\Theta(N)$ et $PT=\Theta(N)$
> 3. $W=\Theta(N\log N)$ et $PT=\Theta(N\log N)$


> [!success] Quiz — correct ✓
> Your answer: 1. $W=\Theta(N)$ et $PT=\Theta(N\log N)$
> Correct answer: 1
>
> Le travail compte les comparaisons réellement effectuées : $N-1=\Theta(N)$. Le coût simplifié compte les processeurs alloués pendant chaque pas : $PT=N\cdot\Theta(\log N)=\Theta(N\log N)$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, paragraphe « Tournoi parallèle » ; pour la distinction générale, `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!question] Quiz
> Dans le modèle de comparaison, après $t$ niveaux, l’information issue d’un candidat peut couvrir au plus $2^t$ entrées. Quelle conséquence cela impose pour calculer un maximum de $N$ entrées ?
>
> Sondage sur la preuve de borne inférieure du chapitre 2. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $t\geq\lceil\log_2N\rceil$
> 2. $t\geq\lceil N/2\rceil$
> 3. $t\geq\lceil\sqrt{N}\rceil$


> [!success] Quiz — correct ✓
> Your answer: 1. $t\geq\lceil\log_2N\rceil$
> Correct answer: 1
>
> Note: sure
>
> Pour certifier le maximum, les comparaisons doivent avoir permis de tenir compte des $N$ entrées. Comme la portée d’information double au plus par niveau, il faut $2^t\geq N$, donc $t\geq\lceil\log_2N\rceil$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, sous-section « Pourquoi $\Omega(\log N)$ est nécessaire ».


> [!question] Quiz
> Dans le saut de pointeur, si chaque pointeur vise le maillon suivant, quel agrégat chaque position obtient-elle naturellement après assez de rondes ?
>
> Sondage sur le résultat et l’orientation du calcul. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. L’agrégat de toute la liste, identique à chaque position
> 2. L’agrégat du préfixe, de la tête jusqu’à cette position
> 3. L’agrégat du suffixe, de cette position jusqu’à la fin


> [!success] Quiz — correct ✓
> Your answer: 3. L’agrégat du suffixe, de cette position jusqu’à la fin
> Correct answer: 3
>
> Le lien pointe vers l’aval : chaque ronde ajoute à l’agrégat courant celui du segment suivant et double la portée. On obtient donc l’agrégat du suffixe à partir de chaque position. Source : `Chapitre 2 -- PRAM.md`, section « Saut de pointeur » ; `Chapitre 2 -- Compléments et preuves.md`, section 4.


> [!question] Quiz
> Pour que le saut de pointeur combine correctement des valeurs avec une opération associative mais non commutative, que faut-il préserver ?
>
> Sondage sur la condition algébrique et l’ordre dans la récurrence. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. L’ordre des segments dans chaque combinaison
> 2. L’opération doit être idempotente
> 3. L’opération doit aussi être commutative


> [!success] Quiz — correct ✓
> Your answer: 1. L’ordre des segments dans chaque combinaison
> Correct answer: 1
>
> L’associativité autorise le changement de parenthésage, mais pas la permutation des facteurs. La combinaison doit donc garder le segment courant avant le segment suivant dans le sens de la liste. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, paragraphe sur l’ordre des opérandes.


> [!question] Quiz
> Le saut de pointeur naïf utilise $N$ processeurs pendant $\Theta(\log N)$ rondes. Quels ordres de grandeur décrit-il ?
>
> Sondage sur le compromis temps-travail du chapitre 2. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Temps $\Theta(\log N)$ et travail $\Theta(N\log N)$
> 2. Temps $\Theta(N)$ et travail $\Theta(N)$
> 3. Temps $\Theta(\log N)$ et travail $\Theta(N)$


> [!success] Quiz — correct ✓
> Your answer: 1. Temps $\Theta(\log N)$ et travail $\Theta(N\log N)$
> Correct answer: 1
>
> Chaque position est mise à jour à chacune des $\Theta(\log N)$ rondes, soit $\Theta(N\log N)$ opérations au total avec $N$ processeurs. Le regroupement en blocs peut ramener le travail à $\Theta(N)$. Source : `Chapitre 2 -- PRAM.md`, section « Saut de pointeur » et « Version à travail optimal par blocs ».


> [!question] Quiz
> Quel type d’accès simultané à une même case est interdit en EREW ?
>
> Dernier sondage de distinction des modèles PRAM, pour vérifier que le sigle est complet. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Les lectures concurrentes et les écritures concurrentes
> 2. Les écritures concurrentes seulement
> 3. Les lectures concurrentes seulement


> [!success] Quiz — correct ✓
> Your answer: 1. Les lectures concurrentes et les écritures concurrentes
> Correct answer: 1
>
> Note: sure
>
> EREW signifie *Exclusive Read, Exclusive Write* : aucune lecture concurrente ni écriture concurrente de la même case n’est permise. Source : `Chapitre 2 -- PRAM.md`, section « Définitions et modèles ».


> [!abstract] PI

J’ai repris la séance après la question d’Amdahl laissée en suspens. Le sondage confirme notamment que la formule se reconnaît, mais que son application numérique reste à consolider ; j’ai aussi repéré une confusion entre le travail du tournoi et le coût simplifié $PT$. Je termine la cartographie avant de te proposer l’ordre de révision.


> [!abstract] PI

J’ai retrouvé le point d’arrêt et terminé le sondage de niveau. Je prépare maintenant le plan de révision à partir des sources des chapitres 1 et 2 ; je te le présenterai avant de commencer les explications, comme le demande le skill `teach`.


> [!question] Quiz
> Au début du saut de pointeur, chaque valeur $A^0[i]$ représente le maillon $i$ et chaque `Next` vise le maillon suivant. Après $k$ rondes, jusqu’à combien de maillons consécutifs l’agrégat $A^k[i]$ couvre-t-il ?
>
> Je vérifie la récurrence qui justifie le doublement de portée, pas seulement le résultat final. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Jusqu’à $k+1$ maillons
> 2. Jusqu’à $2^k$ maillons
> 3. Jusqu’à $k^2$ maillons


> [!success] Quiz — correct ✓
> Your answer: 2. Jusqu’à $2^k$ maillons
> Correct answer: 2
>
> À chaque ronde, $A^{k+1}[i]$ combine deux segments de longueur au plus $2^k$ : le segment courant et celui qui commence au pointeur suivant. La portée double donc et atteint au plus $2^{k+1}$ après la ronde suivante. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, récurrence du saut de pointeur.


> [!question] Quiz
> Dans l’algorithme CRCW consistant du maximum, pourquoi les écritures concurrentes dans `gagnant[i]` respectent-elles la règle du modèle ?
>
> Sondage d’application : relie le modèle CRCW consistant à l’algorithme concret du cours. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Les processeurs écrivent des valeurs différentes que le modèle arbitre
> 2. Tous les processeurs qui écrivent à cette case y écrivent $0$
> 3. Un seul processeur peut atteindre cette case à chaque ronde


> [!success] Quiz — correct ✓
> Your answer: 2. Tous les processeurs qui écrivent à cette case y écrivent $0$
> Correct answer: 2
>
> Note: sure
>
> Chaque processeur qui constate $x_i<x_j$ écrit 0 dans `gagnant[i]`; plusieurs écritures éventuelles dans cette case sont donc identiques, ce qui satisfait la CRCW consistante. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Maximum en CRCW consistante ».


> [!question] Quiz
> Si plusieurs entrées sont égales au maximum dans l’algorithme CRCW du cours, que contient le tableau `gagnant` après les comparaisons ?
>
> Dernier niveau de diagnostic directement couvert par le cours : vérifie la conséquence des ex æquo. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Chaque entrée maximale peut rester marquée comme gagnante
> 2. Une seule entrée maximale est nécessairement marquée
> 3. Aucune entrée n’est marquée, car les égalités s’annulent


> [!success] Quiz — correct ✓
> Your answer: 1. Chaque entrée maximale peut rester marquée comme gagnante
> Correct answer: 1
>
> L’algorithme met à zéro $i$ lorsqu’il existe une valeur strictement plus grande que $x_i$. En cas d’égalité au maximum, aucun autre élément ne l’élimine : plusieurs indicateurs gagnants restent donc à 1. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Maximum en CRCW consistante ».


> [!abstract] PI

Le sondage du cours est maintenant complet pour les modèles PRAM et le saut de pointeur : les réponses sont justes sur les règles d’accès, les ex æquo, le doublement de portée et l’ordre des agrégats. Je vérifie encore la limite supérieure de ces deux sujets avant de figer le plan.

J’ai mis à jour `S7/AlgorithmiqueParallele/etat.md` avec les résultats du sondage. Je termine de localiser la limite pour PRAM et le saut de pointeur ; ensuite, je te présenterai le plan et sa carte de dépendances avant de commencer la révision.


> [!question] Quiz
> **Sondage web — PRAM, application.** Deux processeurs lisent la même case au même pas, puis écrivent chacun dans une case différente. Cette situation est-elle autorisée en EREW et en CREW ?
>
> Question avancée de diagnostic, vérifiée dans la référence web d’Amit Gupta, *Introduction to PRAMs*, section « Comparison of CREW and EREW » (lien ci-dessous dans l’explication). Elle ne définit pas le contenu à enseigner. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Autorisée en EREW, interdite en CREW
> 2. Interdite en EREW, autorisée en CREW
> 3. Interdite dans les deux modèles


> [!failure] Quiz — incorrect ✗
> Your answer: 3. Interdite dans les deux modèles
> Correct answer: 2
>
> EREW interdit les lectures concurrentes ; CREW les autorise, et les écritures sur des cases distinctes ne créent pas de conflit d’écriture. Ancrage du cours : `Chapitre 2 -- PRAM.md`, section « Définitions et modèles ». Sondage web vérifié par le researcher : Amit Gupta, *Introduction to PRAMs*, section « Comparison of CREW and EREW », https://www.cse.iitb.ac.in/~ranade/606/prams.pdf. Cette question sert au diagnostic, pas à ajouter une notion au cours.


> [!question] Quiz
> **Sondage web — PRAM, cas limite.** En CRCW consistante, trois processeurs écrivent simultanément dans la même case : deux écrivent $0$ et le troisième écrit $1$. Le conflit est-il valide ?
>
> Je précise si l’erreur précédente venait de l’exclusivité des lectures ou d’une confusion générale sur les conflits. Sondage avancé vérifié dans Amit Gupta, *Introduction to PRAMs*, définition du CRCW « Common ». Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Oui, si la majorité écrit la même valeur
> 2. Oui, le modèle choisit une des valeurs
> 3. Non, les valeurs écrites doivent être identiques


> [!success] Quiz — correct ✓
> Your answer: 3. Non, les valeurs écrites doivent être identiques
> Correct answer: 3
>
> En CRCW consistante, toutes les écritures simultanées à la même adresse doivent écrire la même valeur ; un mélange de 0 et 1 est donc invalide. Ancrage du cours : `Chapitre 2 -- Compléments et preuves.md`, section 1, « Modèles PRAM : fixer la règle de conflit ». Sondage web vérifié par le researcher : Amit Gupta, *Introduction to PRAMs*, définition du CRCW « Common », https://www.cse.iitb.ac.in/~ranade/606/prams.pdf. Diagnostic seulement, pas extension du contenu enseigné.


> [!question] Quiz
> **Sondage web — PRAM, frontière EREW/CREW.** Deux processeurs lisent simultanément la même case mémoire, sans y écrire. Dans quel modèle cet accès est-il permis ?
>
> Je vérifie si l’interdiction porte sur les lectures concurrentes elles-mêmes. Cette question de diagnostic est recoupée par Amit Gupta, *Introduction to PRAMs*, section « Comparison of CREW and EREW ». Ajoute ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. En EREW, mais pas en CREW
> 2. Dans aucun des deux modèles
> 3. En CREW, mais pas en EREW


> [!success] Quiz — correct ✓
> Your answer: 3. En CREW, mais pas en EREW
> Correct answer: 3
>
> Note: sure
>
> CREW autorise les lectures concurrentes ; EREW signifie *Exclusive Read, Exclusive Write* et les interdit. Source du cours : `Chapitre 2 -- PRAM.md`, section 1, tableau des modèles. Sondage web vérifié par le researcher : Amit Gupta, *Introduction to PRAMs*, « Comparison of CREW and EREW », https://www.cse.iitb.ac.in/~ranade/606/prams.pdf. Il s’agit de localiser la frontière de compréhension, non d’ajouter une matière extérieure au cours.


> [!question] Quiz
> **Sondage web — PRAM, transfert.** Un algorithme correct en CREW effectue une lecture simultanée de la même case par plusieurs processeurs. Est-il automatiquement valide en EREW sans modification ?
>
> Question de transfert vérifiée par le researcher dans A. V. Gerbessiotis, *The PRAM model*, sections « The PRAM model » et « Broadcasting ». Elle reste un sondage ; on n’ajoute pas ce contenu au cours. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Oui, les processeurs peuvent toujours relire la même case
> 2. Oui, car EREW interdit seulement les écritures
> 3. Non, la lecture concurrente viole EREW


> [!success] Quiz — correct ✓
> Your answer: 3. Non, la lecture concurrente viole EREW
> Correct answer: 3
>
> Note: sure
>
> Non. CREW autorise précisément un accès que EREW interdit : plusieurs processeurs ne peuvent pas lire simultanément la même adresse en EREW. Il faut donc vérifier ou adapter le déroulement. Source du cours : `Chapitre 2 -- PRAM.md`, tableau des modèles et encadré « Le modèle fait partie de l’algorithme ». Sondage web vérifié par le researcher : A. V. Gerbessiotis, *The PRAM model*, « The PRAM model » et « Broadcasting », https://web.njit.edu/~alexg/courses/cis485/S1999/l2-485.pdf. Diagnostic seulement.


> [!question] Quiz
> **Sondage web — saut de pointeur, application.** Un maillon est à $13$ liens de la fin. Combien de rondes suffisent pour que la portée du saut atteigne cette distance ?
>
> Question avancée de diagnostic vérifiée dans A. V. Gerbessiotis, *The PRAM model*, section « Pointer Jumping ». Elle n’élargit pas le contenu enseigné. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $4$ rondes
> 2. $13$ rondes
> 3. $3$ rondes


> [!success] Quiz — correct ✓
> Your answer: 1. $4$ rondes
> Correct answer: 1
>
> La portée double à chaque ronde. Il faut $k$ tel que $2^k\geq13$ ; or $2^3=8<13\leq16=2^4$, donc $4$ rondes. Ancrage du cours : `Chapitre 2 -- Compléments et preuves.md`, section 4. Sondage web vérifié par le researcher : A. V. Gerbessiotis, *The PRAM model*, « Pointer Jumping », https://web.njit.edu/~alexg/courses/cis485/S1999/l2-485.pdf. Diagnostic seulement, pas matière nouvelle.


> [!question] Quiz
> **Sondage web — saut de pointeur, combinaison.** L’opération $ 
> ewcommand{lank}{
ule{1.5em}{0.4pt}} $ est associative mais non commutative, et le segment de $i$ précède celui de son successeur. Quel ordre de combinaison préserve l’ordre de la liste ?
>
> Question avancée vérifiée par le researcher dans Harald Räcke, *PRAM Algorithms*, section « Parallel Prefix ». Diagnostic uniquement ; la source de cours reste la référence pour l’enseignement. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $A[i]\otimes A[Next[i]]$
> 2. $A[Next[i]]\otimes A[i]$
> 3. $A[i]\otimes A[i]$


> [!success] Quiz — correct ✓
> Your answer: 1. $A[i]\otimes A[Next[i]]$
> Correct answer: 1
>
> On combine d’abord l’agrégat du segment courant, puis celui du segment suivant : $A[i]\otimes A[Next[i]]$. L’associativité autorise de changer le parenthésage, pas de permuter les segments. Ancrage du cours : `Chapitre 2 -- Compléments et preuves.md`, section 4, note « Suffixe ou préfixe ? ». Sondage web vérifié par le researcher : Harald Räcke, *PRAM Algorithms*, PA 4.2, « Parallel Prefix », p. 48–49, https://lxmayr1.in.tum.de/lehre/2014WS/pa/split/part-PRAM-Algorithms-single.pdf. Diagnostic seulement.


> [!abstract] PI

Petite coquille de rendu dans la question précédente : un fragment LaTeX parasite s’est glissé dans l’énoncé. Il fallait simplement lire « l’opération est associative mais non commutative » ; la formule demandée et la correction restent celles indiquées.


> [!question] Quiz
> **Sondage web — saut de pointeur, fin de liste.** Lors d’une mise à jour, le pointeur suivant vaut `nil`. Que doit faire le processeur associé ?
>
> Question avancée vérifiée par le researcher dans A. V. Gerbessiotis, *The PRAM model*, section « Pointer Jumping ». Elle vérifie le cas terminal sans élargir le programme enseigné. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Garder l’agrégat courant et laisser le pointeur à `nil`
> 2. Lire le maillon suivant puis combiner son agrégat
> 3. Remplacer l’agrégat courant par l’élément neutre


> [!success] Quiz — correct ✓
> Your answer: 1. Garder l’agrégat courant et laisser le pointeur à `nil`
> Correct answer: 1
>
> Le terminal n’a pas de successeur à consulter : on conserve l’agrégat déjà calculé et le pointeur reste terminal. Ancrage du cours : `Chapitre 2 -- Compléments et preuves.md`, section 4, traitement des pointeurs `nil`. Sondage web vérifié par le researcher : A. V. Gerbessiotis, *The PRAM model*, « Pointer Jumping », https://web.njit.edu/~alexg/courses/cis485/S1999/l2-485.pdf. Diagnostic seulement.


> [!question] Quiz
> **Sondage web — saut de pointeur, transfert.** Avec des pointeurs vers le maillon suivant, l’algorithme décrit au cours calcule-t-il naturellement les préfixes depuis la tête ?
>
> Question de transfert vérifiée par le researcher dans Harald Räcke, *PRAM Algorithms*, PA 4.2, « Parallel Prefix », p. 48–49. C’est un sondage de niveau ; l’enseignement reste limité aux sources du cours. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Oui, chaque position reçoit le préfixe depuis la tête
> 2. Non, il calcule naturellement les suffixes
> 3. Oui, chaque position reçoit l’agrégat de toute la liste


> [!success] Quiz — correct ✓
> Your answer: 2. Non, il calcule naturellement les suffixes
> Correct answer: 2
>
> Avec des liens vers l’aval, chaque mise à jour ajoute le segment suivant ; le résultat naturel à chaque position est donc l’agrégat du suffixe. Pour calculer les préfixes, il faut adapter l’orientation ou le scan. Ancrage du cours : `Chapitre 2 -- Compléments et preuves.md`, section 4, note « Suffixe ou préfixe ? ». Sondage web vérifié par le researcher : Harald Räcke, *PRAM Algorithms*, PA 4.2, « Parallel Prefix », p. 48–49, https://lxmayr1.in.tum.de/lehre/2014WS/pa/split/part-PRAM-Algorithms-single.pdf. Diagnostic seulement.


> [!question] Quiz
> On dispose de $P$ processeurs, d’un travail total $W$ et d’un chemin de dépendances de longueur $S$. Quelle borne inférieure sur le temps parallèle découle de ces deux contraintes ?
>
> Lors du premier sondage, tu avais choisi la bonne borne mais indiqué que tu l’avais devinée. Je vérifie maintenant si tu peux la relier aux deux contraintes séparées. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T_P\geq\max(W/P,S)$
> 2. $T_P\geq\max(W,S/P)$
> 3. $T_P\geq\min(W/P,S)$


> [!success] Quiz — correct ✓
> Your answer: 1. $T_P\geq\max(W/P,S)$
> Correct answer: 1
>
> La capacité des processeurs impose au moins $W/P$ pas pour exécuter le travail ; les dépendances imposent au moins $S$ pas, même avec davantage de processeurs. Les deux bornes doivent être respectées, donc $T_P\geq\max(W/P,S)$. Source : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!question] Quiz
> La méthode CRCW consistante compare toutes les paires pour éliminer les candidats non maximaux. Quel compromis temps-processeurs décrit cette méthode ?
>
> Dernier sondage course-grounded sur le maximum : il faut distinguer la vitesse gagnée et les ressources allouées. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Temps $O(\log\log N)$ avec $O(N)$ processeurs
> 2. Temps $O(1)$ avec $\Theta(N^2)$ processeurs
> 3. Temps $\Theta(\log N)$ avec $\Theta(N)$ processeurs


> [!success] Quiz — correct ✓
> Your answer: 2. Temps $O(1)$ avec $\Theta(N^2)$ processeurs
> Correct answer: 2
>
> Comparer simultanément toutes les paires exige $\Theta(N^2)$ processeurs ; en CRCW consistante, les écrits de marqueurs sont identiques et le temps de comparaison est $O(1)$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Maximum en CRCW consistante ».


> [!question] Quiz
> On garde la taille d’entrée $N$ fixe et on mesure l’évolution du temps quand $P$ augmente. Quel type de scalabilité étudie-t-on ?
>
> Sondage sur le vocabulaire de scalabilité du chapitre 1, qui fait aussi partie du syllabus des chapitres 1–2. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. La scalabilité forte
> 2. La scalabilité faible
> 3. Aucune scalabilité n’est définie


> [!question] Quiz — I don't know
> Your answer: I don't know
> Correct answer: 1
>
> La scalabilité forte étudie la baisse de $T(N,P)$ en augmentant $P$ à taille d’entrée $N$ fixée. En scalabilité faible, la taille varie aussi avec $P$ selon une relation $N=N(P)$ qui doit être précisée. Source : `Chapitre 1 -- Introduction.md`, section « Scalabilité » ; `Repères -- modèles et complexité parallèle.md`, « Scalabilité forte et faible ».


> [!question] Quiz
> Dans l’approximation énergétique simplifiée du cours, quelle quantité estime l’énergie consommée par $P$ processeurs pendant un temps $T$ ?
>
> Dernier diagnostic pour relier le coût $PT$ au modèle d’énergie du chapitre 1. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $E=P\,T$, sous l’hypothèse d’une puissance constante par processeur
> 2. $E=T/P$, quelle que soit la puissance des processeurs
> 3. $E=W$, indépendamment de l’architecture et de la puissance


> [!success] Quiz — correct ✓
> Your answer: 1. $E=P\,T$, sous l’hypothèse d’une puissance constante par processeur
> Correct answer: 1
>
> Le cours utilise $E(N,P)=P\,T(N,P)$ en supposant une puissance constante par processeur ; c’est une approximation de modèle, pas une loi physique générale. Source : `Chapitre 1 -- Introduction.md`, « Énergie (modèle simplifié) » ; `Repères -- modèles et complexité parallèle.md`, « Trois quantités à distinguer ».


> [!abstract] PI

## Plan de révision

Je reprends l’objectif noté dans la séance précédente : maîtriser les exercices, les preuves et le choix du modèle. Le sondage montre que le socle est déjà là pour certaines notions, mais que quelques résultats restent fragiles : la limite d’Amdahl et son calcul numérique, la distinction entre scalabilité forte et faible, et le décompte des comparaisons du tournoi. Pour les modèles PRAM et le saut de pointeur, tes réponses vont jusqu’aux questions avancées vérifiées ; leur frontière exacte n’est pas localisée.

Je propose de partir des mesures et des contraintes qui limitent le temps, puis d’enchaîner sur Amdahl et la scalabilité. On passera ensuite aux règles PRAM, qui déterminent quelles solutions sont valides, avant de comparer les méthodes du maximum — en séparant temps, travail et coût $PT$ — et de terminer par la récurrence du saut de pointeur et le scan par blocs. Je resterai dans les sources du cours ; les questions web n’ont servi qu’au diagnostic. Sources : `Repères -- modèles et complexité parallèle.md`, `Chapitre 1 -- Introduction.md`, `Chapitre 2 -- PRAM.md` et `Chapitre 2 -- Compléments et preuves.md`.

```mermaid
flowchart TD
    M["Mesures : travail W, span S, temps T_P"]
    M --> B["Borne : max(W/P, S)"]
    M --> C["Travail ≠ coût simplifié PT"]
    F["Fraction séquentielle f"] --> A["Loi d’Amdahl"]
    A --> L["Plafond du speedup"]
    L --> SC["Scalabilité : N fixe ou N(P)"]
    R["Règles d’accès PRAM"] --> V["Validité selon le modèle"]
    V --> MAX["Maximum : tournoi CREW / méthodes CRCW"]
    MAX --> OPT["Temps, travail, processeurs et preuves"]
    O["Liens orientés + opération associative"] --> J["Saut de pointeur : portée doublée"]
    J --> S["Agrégats de suffixes et scan par blocs"]
```

# Learning

### Nœud 1 — Le travail $W$

**Pourquoi commencer par là ?** On veut comparer des algorithmes parallèles, mais « combien de calcul a-t-il fallu faire ? » et « combien de temps a-t-il fallu ? » sont deux questions différentes. Si on les confond, on peut attribuer au mauvais indicateur un coût ou une performance.

**Définition :** le travail $W$ est le nombre total d’opérations élémentaires effectuées. Il compte l’ensemble du calcul, sans le réduire au nombre de processeurs ni au nombre de pas parallèles. C’est une définition de mesure dans le cours (`Repères -- modèles et complexité parallèle.md`, « Trois quantités à distinguer »).

**Lien :** cette mesure servira à séparer le calcul total de la durée d’exécution ; pour l’instant, vérifions seulement que $W$ est bien identifié.


> [!question] Quiz
> Un algorithme effectue au total $W$ opérations élémentaires. Que mesure $W$ ?
>
> Vérification du premier nœud. Choisis selon la définition, puis indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Le nombre total d’opérations effectuées
> 2. Le nombre de pas parallèles exécutés
> 3. La longueur du plus long chemin de dépendances


> [!success] Quiz — correct ✓
> Your answer: 1. Le nombre total d’opérations effectuées
> Correct answer: 1
>
> $W$ compte le travail total, c’est-à-dire le nombre d’opérations élémentaires réalisées. Le temps parallèle compte les pas, et le span la longueur du plus long chemin de dépendances. Source du cours : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!abstract] PI

### Nœud 2 — Le span $S$

**Pourquoi $W$ ne suffit-il pas ?** Deux calculs peuvent effectuer autant d’opérations tout en ayant des dépendances très différentes : beaucoup d’opérations peuvent se faire en parallèle, mais une chaîne où chaque opération attend la précédente impose un délai minimal.

**Définition :** le span $S$ est la longueur du plus long chemin de dépendances dans le calcul. Il mesure cette chaîne critique.

**Lien avec $W$ :** $W$ compte tout le calcul ; $S$ repère la partie qui ne peut pas être raccourcie par simple ajout de processeurs. Vérifions cette distinction avant d’utiliser les deux ensemble. Source : `Repères -- modèles et complexité parallèle.md`, « Trois quantités à distinguer ».


> [!question] Quiz
> Dans un calcul parallèle, que mesure le span $S$ ?
>
> Vérification du deuxième nœud. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. La longueur du plus long chemin de dépendances
> 2. Le nombre total d’opérations élémentaires
> 3. Le nombre de processeurs utilisés


> [!success] Quiz — correct ✓
> Your answer: 1. La longueur du plus long chemin de dépendances
> Correct answer: 1
>
> Le span $S$ est la longueur du chemin de dépendances le plus long ; c’est une limite de parallélisme imposée par la structure du calcul. Source : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!abstract] PI

### Nœud 3 — Le temps parallèle $T_P$

**Pourquoi introduire une troisième mesure ?** On a le volume total de calcul ($W$) et le chemin de dépendances ($S$), mais il faut aussi mesurer la durée d’exécution réelle dans un cadre donné.

**Définition dans le modèle du cours :** $T_P$ compte les pas parallèles synchrones exécutés avec $P$ processeurs. C’est la durée que les bornes sur $W$ et $S$ vont contraindre.

**Lien :** les trois notions répondent à trois questions distinctes : combien d’opérations au total, quelle chaîne de dépendances est critique, et combien de pas parallèles ont été nécessaires. Source : `Repères -- modèles et complexité parallèle.md`, « Trois quantités à distinguer ».


> [!question] Quiz
> Dans les repères du cours, que mesure $T_P$ ?
>
> Vérification du troisième nœud avant de relier les mesures. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Le nombre de pas parallèles synchrones avec $P$ processeurs
> 2. Le nombre total d’opérations élémentaires
> 3. Le plus long chemin de dépendances


> [!success] Quiz — correct ✓
> Your answer: 1. Le nombre de pas parallèles synchrones avec $P$ processeurs
> Correct answer: 1
>
> $T_P$ mesure le temps parallèle en pas synchrones avec $P$ processeurs. $W$ mesure les opérations totales et $S$ le plus long chemin de dépendances. Source : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!abstract] PI

### Nœud 4 — La capacité des processeurs impose $T_P\geq W/P$

**Pourquoi une borne sur le temps ?** Même si aucune opération ne dépend d’une autre, $P$ processeurs ne peuvent pas exécuter les $W$ opérations instantanément. En un pas synchrone, chacun peut en prendre en charge au plus une : en $t$ pas, on exécute donc au plus $Pt$ opérations.

Pour terminer les $W$ opérations, il faut $Pt\geq W$, donc :
$$
T_P\geq \frac{W}{P}.
$$

**Lien :** on vient de transformer la définition du travail total en une limite due à la capacité de calcul. Vérifions par un petit calcul.


> [!question] Quiz
> Un calcul comporte $W=120$ opérations et dispose de $P=10$ processeurs. Quelle borne inférieure sur le temps vient de la seule capacité de calcul ?
>
> Vérification de la borne $W/P$. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Au moins $1\,200$ pas
> 2. Au moins $12$ pas
> 3. Au moins $120$ pas


> [!success] Quiz — correct ✓
> Your answer: 2. Au moins $12$ pas
> Correct answer: 2
>
> Par pas, les 10 processeurs peuvent exécuter au plus 10 opérations. Il faut donc au moins $120/10=12$ pas. C’est l’application numérique de la borne $T_P\geq W/P$ ; source générale : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!abstract] PI

### Nœud 5 — Les dépendances imposent $T_P\geq S$

**Pourquoi la borne précédente ne suffit-elle pas ?** Le calcul peut avoir peu d’opérations — donc une petite borne $W/P$ — tout en contenant une longue chaîne où chaque étape attend la précédente. On ne peut pas lancer l’étape suivante avant que son prérequis soit fini : un chemin de longueur $S$ exige donc au moins $S$ pas.

**Lien :** $W/P$ vient de la capacité collective ; $S$ vient de l’ordre imposé par les dépendances. Vérifions la seconde contrainte seule.


> [!question] Quiz
> Un calcul possède un chemin de dépendances de longueur $S=7$. Même avec beaucoup de processeurs, que peut-on conclure de cette seule chaîne ?
>
> Vérification de la borne liée aux dépendances. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Le temps est d’au moins $1$ pas
> 2. Le temps est d’au moins $7$ pas
> 3. Le temps est d’au moins $7P$ pas


> [!success] Quiz — correct ✓
> Your answer: 2. Le temps est d’au moins $7$ pas
> Correct answer: 2
>
> Note: sure
>
> Les opérations d’une chaîne de dépendances doivent se succéder : une chaîne de longueur 7 impose au moins 7 pas, quel que soit le nombre de processeurs. C’est la borne $T_P\geq S$ ; source : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!abstract] PI

### Nœud 6 — Combiner les deux limites : le maximum

**Quelle borne garder ?** Le temps doit satisfaire simultanément la capacité de calcul et le chemin critique : $T_P\geq W/P$ **et** $T_P\geq S$. Il doit donc être au moins aussi grand que la plus forte des deux valeurs :
$$
T_P\geq \max\!\left(\frac{W}{P},S\right).
$$

On prend le **maximum**, pas la somme : ce sont deux contraintes qui pèsent sur le même temps, non deux phases successives. Tu avais déjà retrouvé cette formule au sondage ; testons si elle s’applique maintenant sans deviner. Source : `Repères -- modèles et complexité parallèle.md`, « Trois quantités à distinguer ».


> [!question] Quiz
> Un algorithme vérifie $W/P=12$ et $S=7$. Quelle borne inférieure combinée sur $T_P$ obtient-on ?
>
> Vérification de la combinaison des deux contraintes. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T_P\geq19$
> 2. $T_P\geq12$
> 3. $T_P\geq7$


> [!success] Quiz — correct ✓
> Your answer: 2. $T_P\geq12$
> Correct answer: 2
>
> Le temps doit être au moins $W/P=12$ et au moins $S=7$, donc la borne combinée est leur maximum : $T_P\geq\max(12,7)=12$. Source : `Repères -- modèles et complexité parallèle.md`, section « Trois quantités à distinguer ».


> [!abstract] PI

### Nœud 7 — Travail $W$ et coût simplifié $PT$ ne comptent pas la même chose

**Pourquoi distinguer ces quantités ?** Un algorithme peut faire peu d’opérations tout en réservant beaucoup de processeurs pendant longtemps. Le travail compte les opérations réellement effectuées ; le produit $PT$ compte une allocation de ressources pendant la durée.

Dans le tournoi du maximum, il y a $N-1$ comparaisons, donc $W=\Theta(N)$. Si on alloue $P=N$ processeurs pendant $T=\Theta(\log N)$ pas, alors :
$$
PT=\Theta(N\log N).
$$
Le cours utilise aussi $E=PT$ comme approximation énergétique sous l’hypothèse d’une puissance constante par processeur ; ce n’est pas une loi physique générale.

**Lien :** la confusion précédente venait de prendre le coût $PT$ pour le nombre de comparaisons. Vérifions les deux calculs côte à côte. Sources : `Chapitre 2 -- Compléments et preuves.md`, « Tournoi parallèle » ; `Chapitre 1 -- Introduction.md`, « Énergie (modèle simplifié) ».


> [!question] Quiz
> Au tournoi du maximum, on effectue $N-1$ comparaisons et on alloue $N$ processeurs pendant $\Theta(\log N)$ pas. Quelle paire de mesures est correcte ?
>
> Vérification du nœud travail / coût simplifié, après la confusion observée au sondage. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $W=\Theta(N\log N)$ et $PT=\Theta(N\log N)$
> 2. $W=\Theta(N)$ et $PT=\Theta(N)$
> 3. $W=\Theta(N)$ et $PT=\Theta(N\log N)$


> [!success] Quiz — correct ✓
> Your answer: 3. $W=\Theta(N)$ et $PT=\Theta(N\log N)$
> Correct answer: 3
>
> Le travail compte les comparaisons : $N-1=\Theta(N)$. Le coût simplifié multiplie les processeurs alloués par le temps : $N\cdot\Theta(\log N)=\Theta(N\log N)$. Sources : `Chapitre 2 -- Compléments et preuves.md`, section 2 ; `Chapitre 1 -- Introduction.md`, « Énergie (modèle simplifié) ».


> [!abstract] PI

### Nœud 8 — La part séquentielle ne disparaît pas avec plus de processeurs

**Pourquoi s’occuper d’Amdahl maintenant ?** Les bornes $W/P$ et $S$ décrivent le calcul et ses dépendances, mais on veut aussi savoir pourquoi un programme réel peut plafonner quand on augmente $P$.

**Point de départ du modèle :** si une fraction $f$ du temps séquentiel est intrinsèquement séquentielle, cette partie ne peut pas être partagée entre les processeurs. Elle continue donc à coûter $fT(N,1)$, quel que soit $P$ ; seule la fraction $1-f$ peut être accélérée.

**Lien :** le plafond futur viendra de cette portion qui ne diminue pas. Vérifions d’abord qu’on ne divise pas par $P$ ce qui est supposé séquentiel. Source : `Chapitre 1 -- Introduction.md`, « Loi d’Amdahl ».


> [!question] Quiz
> Si $f=0{,}1$ du temps séquentiel est intrinsèquement séquentiel, quelle part de $T(N,1)$ reste due à cette portion quand on augmente $P$ ?
>
> Vérification du fondement d’Amdahl : seule la partie parallélisable est divisée. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T(N,1)/P$
> 2. $0{,}1\,T(N,1)/P$
> 3. $0{,}1\,T(N,1)$


> [!success] Quiz — correct ✓
> Your answer: 3. $0{,}1\,T(N,1)$
> Correct answer: 3
>
> La fraction séquentielle ne peut pas être distribuée aux processeurs : sa contribution reste $fT(N,1)=0{,}1T(N,1)$, même si $P$ augmente. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

### Nœud 9 — La partie parallélisable est divisée par $P$

**Pourquoi une division par $P$ ?** Sous l’hypothèse idéale d’Amdahl, le reste de la tâche est parfaitement partageable entre les $P$ processeurs. Si cette portion vaut $(1-f)T(N,1)$ en séquentiel, son temps parallèle devient $(1-f)T(N,1)/P$.

Avec $f=0{,}1$ et $P=9$, cette part vaut $0{,}9T(N,1)/9=0{,}1T(N,1)$. C’est un morceau distinct de la part séquentielle qui, elle aussi, vaut $0{,}1T(N,1)$.

**Lien :** nous avons maintenant les deux contributions temporelles — l’une fixe, l’autre divisée — et allons les additionner au nœud suivant. Vérifions le calcul de la partie partageable. Source : `Chapitre 1 -- Introduction.md`, « Loi d’Amdahl ».


> [!question] Quiz
> Avec $f=0{,}1$ et $P=9$, quelle est la contribution temporelle de la partie parallélisable, exprimée en fraction de $T(N,1)$ ?
>
> Vérification de la partie $(1-f)/P$. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $0{,}9\,T(N,1)/9$
> 2. $0{,}9\,T(N,1)$
> 3. $0{,}1\,T(N,1)$


> [!failure] Quiz — incorrect ✗
> Your answer: 1. $0{,}9\,T(N,1)/9$
> Correct answer: 3
>
> La partie parallélisable représente $1-f=0{,}9$ du temps séquentiel ; après partage sur $P=9$ processeurs, elle coûte $0{,}9/9=0{,}1$ fois $T(N,1)$. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

J’ai mal construit les choix : ta réponse $0{,}9T(N,1)/9$ est exactement égale à la bonne valeur $0{,}1T(N,1)$. Ce quiz ne permet donc pas de te déclarer en erreur, et je l’écarte ; je reformule avec des réponses non équivalentes.


> [!question] Quiz
> Avec $f=0{,}1$ et $P=9$, on a $(1-f)/P=0{,}9/9$. Quelle valeur numérique obtient-on ?
>
> Quiz reformulé après l’ambiguïté de l’option précédente. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $0{,}1$
> 2. $0{,}9$
> 3. $0{,}01$


> [!success] Quiz — correct ✓
> Your answer: 1. $0{,}1$
> Correct answer: 1
>
> $0{,}9/9=0{,}1$. La partie parallélisable contribue donc $0{,}1T(N,1)$. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

### Nœud 10 — Additionner les deux contributions donne le temps relatif

**Pourquoi additionner ?** La part séquentielle et la part parallélisable sont deux portions du travail qui s’exécutent l’une après l’autre dans le modèle d’Amdahl. La durée totale est leur somme. En divisant par le temps séquentiel initial $T(N,1)$, on obtient la borne :
$$
\frac{T(N,P)}{T(N,1)}
\geq f+\frac{1-f}{P}.
$$

Pour $f=0{,}1$ et $P=9$, cela donne $0{,}1+0{,}1=0{,}2$. **C’est encore le temps relatif**, pas le speedup. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ». Vérifions cette distinction avant de prendre l’inverse.


> [!question] Quiz
> Avec $f=0{,}1$ et $P=9$, quelle borne sur le temps relatif $T(N,P)/T(N,1)$ obtient-on ?
>
> Attention : on cherche ici le temps relatif, pas encore le speedup. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Au moins $0{,}2$
> 2. Au moins $5$
> 3. Au plus $0{,}2$


> [!success] Quiz — correct ✓
> Your answer: 1. Au moins $0{,}2$
> Correct answer: 1
>
> La contribution séquentielle vaut $0{,}1$ et la partie parallèle répartie sur 9 processeurs vaut $0{,}9/9=0{,}1$. Leur somme donne un temps relatif d’au moins $0{,}2$. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

### Nœud 11 — Passer du temps relatif au speedup

**Pourquoi l’inverse ?** Le speedup compare le temps séquentiel au temps parallèle :
$$
\operatorname{Speedup}_P=\frac{T(N,1)}{T(N,P)}.
$$
Donc, si le temps parallèle relatif est au moins $0{,}2$, le speedup est au plus son inverse, $1/0{,}2=5$. Le sens de l’inégalité s’inverse parce qu’on prend l’inverse de quantités positives.

En général :
$$
\operatorname{Speedup}_P\leq \frac{1}{f+(1-f)/P}.
$$

**Lien :** on a enfin distingué les deux nombres que l’on mélangeait : $0{,}2$ est une borne inférieure sur le temps relatif ; $5$ est une borne supérieure sur le speedup. Vérifions ce résultat fini. Source : `Chapitre 1 -- Introduction.md`, « Loi d’Amdahl ».


> [!question] Quiz
> Pour $f=0{,}1$ et $P=9$, quelle borne supérieure sur le speedup donne Amdahl ?
>
> Vérification directe du calcul fini qui avait été raté au premier sondage. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Au plus $10$
> 2. Au plus $5$
> 3. Au plus $0{,}2$


> [!success] Quiz — correct ✓
> Your answer: 2. Au plus $5$
> Correct answer: 2
>
> Note: sure
>
> Le temps relatif minimal est $0{,}1+0{,}9/9=0{,}2$ ; son inverse vaut $5$, donc le speedup est borné par 5. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

### Nœud 12 — Le plafond quand $P$ devient très grand

**Pourquoi regarder la limite ?** Ajouter des processeurs accélère la partie parallélisable, mais on veut savoir si cela peut faire disparaître entièrement le temps d’exécution. Partons de la formule déjà construite :
$$
\operatorname{Speedup}_P\leq \frac{1}{f+(1-f)/P}.
$$
Quand $P$ augmente sans borne, le terme $(1-f)/P$ tend vers zéro ; la fraction séquentielle, elle, reste présente. **Avant de conclure, prédis la limite pour $f=0{,}1$.** Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!question] Quiz
> Prédiction : avec $f=0{,}1$, vers quelle limite tend la borne de speedup quand $P\to\infty$ ?
>
> Réponds avant de relire le calcul, puis indique ta confiance (sûr / hésitant / au hasard) dans le champ de note. Source du contenu : loi d’Amdahl du cours.
>
> 1. Le speedup croît sans limite
> 2. $100$
> 3. $10$


> [!success] Quiz — correct ✓
> Your answer: 3. $10$
> Correct answer: 3
>
> Quand $P\toty$, le terme $(1-f)/P$ tend vers 0 ; la borne devient $1/f$. Pour $f=0{,}1$, $1/f=10$. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

**Dérivation :** à la limite, la partie parallélisable disparaît du temps relatif, mais la fraction séquentielle laisse un plancher $f$. Le speedup maximal est donc l’inverse de ce plancher, $1/f$. Ce n’est pas « 10 % devient 100 » : $10\,\%=0{,}1$, et $1/0{,}1=10$.

**Lien :** la valeur finie et la limite viennent de la même formule ; la seule différence est que le terme parallélisable n’est pas encore nul quand $P$ est fini. Vérifions la règle sur une autre fraction.


> [!question] Quiz
> Si $20\%$ du temps est séquentiel ($f=0{,}2$), quel est le plafond de speedup quand $P\to\infty$ ?
>
> Quiz-check du nœud : applique $1/f$ à une fraction différente pour confirmer que la règle, et pas seulement l’exemple $0{,}1$, est comprise. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $5$
> 2. $20$
> 3. Le speedup n’est pas borné


> [!failure] Quiz — incorrect ✗
> Your answer: 2. $20$
> Correct answer: 1
>
> Le plafond vaut $1/f=1/0{,}2=5$. Le pourcentage séquentiel doit d’abord être écrit en fraction décimale ; source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

Ici, le quiz-check révèle que la règle n’est pas encore stable : tu as répondu 20 pour $f=0{,}2$, alors qu’il faut appliquer l’inverse $1/f$. Je m’arrête pour distinguer une difficulté de calcul de l’idée elle-même avant de poursuivre.


> [!question] Quiz
> Quel est le résultat de $1/0{,}2$ ?
>
> Diagnostic ciblé : je sépare le calcul du réciproque de son application à Amdahl. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $5$
> 2. $20$
> 3. $0{,}2$


> [!success] Quiz — correct ✓
> Your answer: 1. $5$
> Correct answer: 1
>
> $0{,}2=1/5$, donc son réciproque vaut $5$. L’algèbre $1/f$ est la règle du plafond d’Amdahl ; source : `Chapitre 1 -- Introduction.md`, « Loi d’Amdahl ».


> [!question] Quiz
> Pour utiliser la loi d’Amdahl avec une fraction séquentielle de $20\%$, quelle valeur faut-il substituer à $f$ ?
>
> Le calcul du réciproque est correct ; je vérifie séparément la conversion pourcentage → fraction, qui pourrait expliquer la réponse 20. Indique ta confiance dans le champ de note.
>
> 1. $f=20$
> 2. $f=0{,}2$
> 3. $f=0{,}02$


> [!success] Quiz — correct ✓
> Your answer: 2. $f=0{,}2$
> Correct answer: 2
>
> $20\%=20/100=0{,}2$. Il faut utiliser la fraction entre 0 et 1 dans $1/f$ ; source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!question] Quiz
> Avec $20\%$ de temps séquentiel, quel speedup maximal reste possible même avec un nombre illimité de processeurs ?
>
> Réessaie la chaîne complète : convertir le pourcentage en $f$, puis prendre $1/f$. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $5$
> 2. Sans plafond fini
> 3. $20$


> [!success] Quiz — correct ✓
> Your answer: 1. $5$
> Correct answer: 1
>
> Note: sure
>
> $20\%=0{,}2$, donc le plafond d’Amdahl est $1/f=1/0{,}2=5$. Source : `Chapitre 1 -- Introduction.md`, section « Loi d’Amdahl ».


> [!abstract] PI

### Nœud 13 — Scalabilité forte : garder le problème fixe

**Pourquoi distinguer les expériences ?** Quand on augmente $P$, le temps peut changer parce qu’on a plus de processeurs — ou parce qu’on leur a aussi donné davantage de travail. Pour mesurer l’effet des processeurs sur *le même problème*, on garde la taille d’entrée $N$ fixe.

C’est la **scalabilité forte** : on étudie la baisse de $T(N,P)$ lorsque $P$ augmente, à $N$ fixé.

**Lien :** c’est le type d’expérience le plus directement lié à Amdahl : on accélère un problème donné et la partie séquentielle en limite le gain. Source : `Chapitre 1 -- Introduction.md`, section « Scalabilité ». Vérifions l’identification.


> [!question] Quiz
> On exécute toujours le même problème de taille $N$ et on observe comment le temps change quand on augmente $P$. Quel type de scalabilité étudie-t-on ?
>
> Vérification du nœud « scalabilité forte », qui n’était pas identifié au sondage initial. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. La scalabilité faible
> 2. La scalabilité de travail
> 3. La scalabilité forte


> [!success] Quiz — correct ✓
> Your answer: 3. La scalabilité forte
> Correct answer: 3
>
> Note: sure
>
> La scalabilité forte garde la taille d’entrée fixe et mesure la baisse du temps quand on ajoute des processeurs. Source : `Chapitre 1 -- Introduction.md`, section « Scalabilité ».


> [!abstract] PI

### Nœud 14 — Scalabilité faible : augmenter aussi le problème

**Pourquoi ne pas toujours garder $N$ fixe ?** Dans certaines expériences, on veut savoir si la machine traite un problème plus grand quand on lui donne plus de processeurs — par exemple en cherchant à garder le travail par processeur constant. On fait alors varier $N$ avec $P$.

C’est la **scalabilité faible** : étudier le temps lorsque $P$ augmente et que la taille suit une relation précisée $N=N(P)$. Sans cette relation, l’expérience n’est pas définie suffisamment pour interpréter la limite du temps.

**Lien :** forte et faible ne sont pas deux performances d’un même protocole : elles répondent à des questions différentes parce que $N$ varie différemment. Source : `Repères -- modèles et complexité parallèle.md`, « Scalabilité forte et faible ». Vérifions cette distinction.


> [!question] Quiz
> On augmente $P$ et la taille $N$ suit une relation donnée $N=N(P)$, par exemple pour garder un travail par processeur constant. Quelle scalabilité étudie-t-on ?
>
> Vérification du deuxième type de scalabilité et de l’importance de préciser comment la taille évolue. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. La scalabilité forte
> 2. La scalabilité de span
> 3. La scalabilité faible


> [!success] Quiz — correct ✓
> Your answer: 3. La scalabilité faible
> Correct answer: 3
>
> En scalabilité faible, la taille d’entrée croît avec $P$ selon une loi spécifiée $N=N(P)$ ; le cours cite notamment le cas où l’on vise un travail par processeur constant. Source : `Repères -- modèles et complexité parallèle.md`, section « Scalabilité forte et faible ».


> [!abstract] PI

### Nœud 15 — Pourquoi $PT$ sert d’approximation d’énergie

**D’où vient le produit ?** L’énergie est puissance × durée. Si chaque processeur consomme une puissance constante, $P$ processeurs ont ensemble une puissance proportionnelle à $P$ ; pendant $T$ unités de temps, l’énergie est donc proportionnelle à $PT$. Le cours simplifie cela en $E=PT$.

**Lien :** c’est pourquoi le même produit apparaît comme « coût simplifié » dans les comparaisons de ressources. L’hypothèse de puissance constante est essentielle : cette approximation n’est pas une loi physique générale. Source : `Chapitre 1 -- Introduction.md`, « Énergie (modèle simplifié) ». Vérifions ce que la formule suppose.


> [!question] Quiz
> Dans le modèle simplifié $E=PT$, quelle hypothèse du cours justifie ce produit ?
>
> Vérification de l’hypothèse énergétique, distincte du simple calcul du coût $PT$. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Une puissance qui varie comme $1/P$ pour chaque processeur
> 2. Une puissance constante par processeur
> 3. Une puissance totale constante, quelle que soit la valeur de $P$


> [!success] Quiz — correct ✓
> Your answer: 2. Une puissance constante par processeur
> Correct answer: 2
>
> Si chaque processeur consomme une puissance constante, la puissance totale est proportionnelle à $P$ ; multipliée par le temps $T$, elle donne $E\propto PT$, simplifié en $E=PT$. Source : `Chapitre 1 -- Introduction.md`, section « Énergie (modèle simplifié) ».


> [!abstract] PI

## Chapitre 2 — Modèles PRAM

### Nœud 16 — Pourquoi le modèle d’accès fait partie de l’algorithme

**Pourquoi préciser « PRAM » ?** Un calcul parallèle ne se déroule pas dans le vide : il faut dire comment les processeurs échangent leurs données. Le cours choisit une mémoire partagée et des processeurs synchronisés ; les situations délicates sont plusieurs accès à la même adresse au même pas.

**Définition du cadre :** une PRAM exécute des pas synchrones sur des processeurs qui accèdent à une mémoire partagée. Les variantes diffèrent par les lectures et écritures concurrentes qu’elles autorisent.

**Lien :** une preuve de temps ou un algorithme n’a de sens qu’une fois ces règles fixées. Vérifions la caractéristique qui définit le cadre. Source : `Chapitre 2 -- PRAM.md`, « Idée du modèle ».


> [!question] Quiz
> Quelle description correspond au cadre PRAM présenté dans le cours ?
>
> Vérification du nœud « modèle PRAM ». Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Un seul processeur exécutant plusieurs fils asynchrones
> 2. Processeurs indépendants avec une mémoire locale séparée
> 3. Processeurs synchronisés accédant à une mémoire partagée


> [!success] Quiz — correct ✓
> Your answer: 3. Processeurs synchronisés accédant à une mémoire partagée
> Correct answer: 3
>
> Note: sure
>
> La PRAM abstrait des processeurs synchronisés qui lisent et écrivent dans une mémoire partagée. Le modèle fixe les règles d’accès concurrent. Source : `Chapitre 2 -- PRAM.md`, section « Idée du modèle ».


> [!abstract] PI

### Nœud 17 — Lire en même temps : CREW oui, EREW non

**Pourquoi les sigles importent-ils ?** Deux algorithmes peuvent avoir le même calcul local mais ne pas être valides dans les mêmes variantes PRAM. Il faut examiner les conflits d’accès, pas seulement compter les processeurs.

- **EREW** (*Exclusive Read, Exclusive Write*) : lectures et écritures concurrentes interdites.
- **CREW** (*Concurrent Read, Exclusive Write*) : lectures concurrentes permises ; écritures concurrentes interdites.

**Lien :** dans la question de sondage, une lecture partagée avait d’abord été jugée interdite dans les deux modèles. Le point à rétablir est précis : **CREW autorise la lecture concurrente**, tandis qu’EREW la refuse. Source : `Chapitre 2 -- PRAM.md`, « Définitions et modèles ». Vérifions ce cas concret.


> [!question] Quiz
> Deux processeurs lisent simultanément la même case, puis écrivent chacun dans une case différente. Dans quels modèles ces accès sont-ils permis ?
>
> Quiz-check ciblé sur l’erreur du sondage : la lecture partagée seule suffit-elle à exclure CREW ? Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Permis en EREW, interdit en CREW
> 2. Interdit en EREW, permis en CREW
> 3. Interdit dans les deux modèles


> [!success] Quiz — correct ✓
> Your answer: 2. Interdit en EREW, permis en CREW
> Correct answer: 2
>
> EREW interdit la lecture concurrente ; CREW l’autorise. Les écritures sur des cases différentes ne sont pas concurrentes à une même adresse et sont donc compatibles avec l’exclusivité d’écriture. Source : `Chapitre 2 -- PRAM.md`, section 1, tableau des modèles.


> [!abstract] PI

### Nœud 18 — Les écritures concurrentes en CRCW

**Pourquoi ajouter CRCW ?** CREW autorise plusieurs processeurs à lire la même case, mais pas à l’écrire au même pas. CRCW permet aussi les écritures concurrentes — il faut alors préciser ce qui se passe si elles visent la même adresse.

Dans la variante **CRCW consistante** du cours, toutes les écritures concurrentes vers une même adresse doivent porter la même valeur.

**Lien :** cette règle rendra valide la méthode CRCW du maximum, où plusieurs comparaisons peuvent écrire simultanément le même marqueur. Vérifions la règle avant d’utiliser l’algorithme. Source : `Chapitre 2 -- Compléments et preuves.md`, « Modèles PRAM : fixer la règle de conflit ».


> [!question] Quiz
> En CRCW consistante, trois processeurs écrivent simultanément à la même adresse. Quelle situation est valide ?
>
> Quiz-check sur la règle d’écriture qui sera utilisée pour le maximum. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Les trois écrivent la même valeur
> 2. Deux écrivent $0$ et un écrit $1$
> 3. Un seul processeur écrit, les deux autres lisent


> [!success] Quiz — correct ✓
> Your answer: 1. Les trois écrivent la même valeur
> Correct answer: 1
>
> La variante CRCW consistante autorise les écritures simultanées à une même adresse seulement si toutes écrivent la même valeur. Source : `Chapitre 2 -- Compléments et preuves.md`, section 1, « Modèles PRAM : fixer la règle de conflit ».


> [!abstract] PI

### Nœud 19 — Un résultat PRAM ne se transporte pas automatiquement d’un modèle à l’autre

**Pourquoi préciser le modèle dans l’énoncé d’un algorithme ?** Si une méthode utilise des lectures ou écritures concurrentes, la supprimer en changeant de modèle peut invalider une étape, voire changer le temps obtenu. Le modèle d’accès fait donc partie de la justification de l’algorithme.

**Lien :** nous connaissons maintenant la différence de règles entre CREW et CRCW ; nous pouvons nous en servir pour comprendre pourquoi une méthode rapide du maximum ne s’applique pas sans vérification dans un modèle plus strict. Source : `Chapitre 2 -- PRAM.md`, encadré « Le modèle fait partie de l’algorithme ». Vérifions cette conséquence.


> [!question] Quiz
> Une méthode du maximum prouvée en temps $O(1)$ en CRCW utilise des écritures concurrentes. Peut-on annoncer automatiquement le même temps en CREW ?
>
> Quiz-check sur la conséquence des règles d’accès pour la validité et les bornes de temps. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Oui, CREW autorise les mêmes écritures concurrentes
> 2. Non, il faut vérifier ou adapter les accès concurrents
> 3. Oui, les règles d’accès ne modifient jamais le temps


> [!success] Quiz — correct ✓
> Your answer: 2. Non, il faut vérifier ou adapter les accès concurrents
> Correct answer: 2
>
> CREW interdit les écritures concurrentes, alors que CRCW les autorise selon sa règle de conflit. Un algorithme qui dépend de tels accès, ainsi que sa borne de temps, ne se transporte donc pas automatiquement. Source : `Chapitre 2 -- PRAM.md`, encadré « Le modèle fait partie de l’algorithme ».


> [!abstract] PI

## Maximum en CREW — tournoi

### Nœud 20 — Pourquoi le tournoi prend $\Theta(\log N)$ rondes

**Pourquoi comparer par paires ?** On cherche à éliminer des candidats en parallèle : chaque comparaison dit lequel des deux ne peut pas être le maximum. Si chaque ronde conserve un gagnant par paire, le nombre de candidats est environ divisé par deux à chaque fois.

Après $t$ rondes, il reste au plus environ $N/2^t$ candidats. Pour n’en garder qu’un, il faut $2^t\geq N$, donc $t\geq\lceil\log_2N\rceil$. Le tournoi atteint cette profondeur en ordre logarithmique.

**Lien :** chaque ronde réduit les candidats ; le nombre de rondes vient du nombre de réductions successives par deux. Vérifions le cas $N=16$. Source : `Chapitre 2 -- PRAM.md`, « Calcul du maximum », et `Chapitre 2 -- Compléments et preuves.md`, « Tournoi parallèle ».


> [!question] Quiz
> Dans un tournoi par paires sur $N=16$ valeurs, combien de rondes suffisent pour obtenir le maximum ?
>
> Vérification de la profondeur du tournoi. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $16$ rondes
> 2. $4$ rondes
> 3. $15$ rondes


> [!success] Quiz — correct ✓
> Your answer: 2. $4$ rondes
> Correct answer: 2
>
> Note: sure
>
> Chaque ronde divise par deux le nombre de candidats : $16\to8\to4\to2\to1$. Il faut donc $\log_2 16=4$ rondes, en général $\lceil\log_2N\rceil$. Source : `Chapitre 2 -- PRAM.md`, section 2, tournoi.


> [!abstract] PI

### Nœud 21 — Pourquoi le travail du tournoi est $\Theta(N)$

**Pourquoi le nombre de comparaisons n’est-il pas le nombre de rondes multiplié par $N$ ?** Toutes les paires ne sont pas comparées à chaque ronde : le nombre de candidats diminue. Plus simplement, chaque comparaison élimine un candidat ; on commence avec $N$ candidats et il en reste un. Il faut donc exactement $N-1$ comparaisons dans le tournoi.

**Lien :** les rondes mesurent la profondeur ; les comparaisons cumulées mesurent le travail. Vérifions ce compte sans confondre ces deux axes. Source : `Chapitre 2 -- Compléments et preuves.md`, « Tournoi parallèle ».


> [!question] Quiz
> Un tournoi élimine un candidat à chaque comparaison. Combien de comparaisons faut-il au total pour garder un seul maximum parmi $16$ candidats ?
>
> Vérification ciblée du nombre total d’opérations, distinct du nombre de rondes. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $15$ comparaisons
> 2. $4$ comparaisons
> 3. $64$ comparaisons


> [!success] Quiz — correct ✓
> Your answer: 1. $15$ comparaisons
> Correct answer: 1
>
> Il faut éliminer $16-1=15$ candidats non maximaux, une comparaison par élimination. Ainsi le travail vaut $N-1=\Theta(N)$, tandis que la profondeur vaut $\Theta(\log N)$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, « Tournoi parallèle ».


> [!abstract] PI

### Nœud 22 — Le tournoi est optimal en nombre de rondes dans le modèle de comparaison

**Peut-on faire mieux que $\log N$ rondes avec une idée plus astucieuse ?** Une comparaison met en relation au plus deux candidats. Après un niveau, l’information d’un candidat peut couvrir au plus deux entrées ; après deux niveaux, quatre ; après $t$ niveaux, au plus $2^t$. Pour certifier le maximum, il faut pouvoir tenir compte des $N$ entrées. **Prédiction :** avec $N=32$, combien de niveaux au minimum cette croissance impose-t-elle ? Source : `Chapitre 2 -- Compléments et preuves.md`, « Pourquoi $\Omega(\log N)$ est nécessaire ».


> [!question] Quiz
> Dans le modèle de comparaison, si l’information peut au plus doubler à chaque niveau, combien de niveaux au minimum faut-il pour couvrir les $32$ entrées ?
>
> Prédiction de la borne inférieure avant de la relier à l’optimalité du tournoi. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $5$ niveaux
> 2. $16$ niveaux
> 3. $32$ niveaux


> [!success] Quiz — correct ✓
> Your answer: 1. $5$ niveaux
> Correct answer: 1
>
> Note: sure
>
> Il faut $2^t\geq32$, et $2^5=32$, donc au moins 5 niveaux. En général $2^t\geq N$ implique $t\geq\lceil\log_2N\rceil$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, sous-section « Pourquoi $\Omega(\log N)$ est nécessaire ».


> [!abstract] PI

	Le tournoi utilise $\lceil\log_2N\rceil$ niveaux, et le raisonnement montre qu’aucun algorithme de comparaison dans ce cadre ne peut descendre sous cette borne. Sa profondeur est donc asymptotiquement optimale — **dans le modèle de comparaison considéré**, pas comme affirmation universelle sur tous lesujjjk<rs modèles de calcul.

**Lien :** les rondes du tournoi atteignent la limite nécessaire imposée par le besoin de réunir l’information des $N$ entrées. Vérifions la forme générale de la borne.


> [!question] Quiz
> Dans cette preuve, quelle condition doit vérifier le nombre $t$ de niveaux pour pouvoir couvrir les $N$ entrées ?
>
> Quiz-check du nœud « borne inférieure » : la croissance de l’information mène directement à cette condition. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $t^2\geq N$
> 2. $t\geq N$
> 3. $2^t\geq N$


> [!success] Quiz — correct ✓
> Your answer: 3. $2^t\geq N$
> Correct answer: 3
>
> Note: sure
>
> La portée d’information double au plus à chaque niveau : après $t$ niveaux, elle est au plus $2^t$. Il faut couvrir les $N$ entrées, donc $2^t\geq N$ et $t\geq\lceil\log_2N\rceil$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, preuve de la borne inférieure.


> [!abstract] PI

### Nœud 23 — Le maximum CRCW : éliminer chaque candidat battu

**Pourquoi cette autre méthode ?** Le tournoi CREW prend logarithmiquement beaucoup de rondes. Si on accepte un modèle plus puissant et beaucoup de processeurs, on peut essayer de faire toutes les comparaisons par paires en une seule ronde.

On initialise `gagnant[i]` à 1. Pour chaque paire $(i,j)$, si $x_i<x_j$, le processeur associé écrit 0 dans `gagnant[i]$. Une valeur est donc éliminée dès qu’on trouve une valeur strictement plus grande ; les maxima restent marqués.

**Lien :** les nombreuses comparaisons produisent des écritures simultanées, mais dans une case donnée elles écrivent toutes 0 ; cela respecte CRCW consistante. Vérifions l’effet sur un candidat. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Maximum en CRCW consistante ».


> [!question] Quiz
> Dans l’algorithme CRCW, si $x_i=5$ et qu’un autre candidat vaut $8$, que devient `gagnant[i]` ?
>
> Vérification du principe d’élimination du maximum par comparaisons de paires. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Il est mis à $0$
> 2. Il reste à $1$
> 3. Il est remplacé par $8$


> [!success] Quiz — correct ✓
> Your answer: 1. Il est mis à $0$
> Correct answer: 1
>
> Note: sure
>
> Comme $x_i=5<8$, le processeur de cette paire écrit 0 dans `gagnant[i]`. Tout candidat dominé par une valeur strictement plus grande est ainsi éliminé. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3.


> [!abstract] PI

Petite coquille de mise en forme dans le paragraphe précédent : il fallait lire simplement `gagnant[i]` (sans signe `$` final). Le quiz portait bien sur cette case marqueur.

### Nœud 24 — Le prix de la ronde unique : $\Theta(N^2)$ processeurs

**Pourquoi ne pas remplacer tous les tournois par cette méthode ?** Pour comparer toutes les paires simultanément, il faut un processeur par paire : il y en a $\Theta(N^2)$. Cela donne $O(1)$ temps parallèle dans la ronde de comparaisons, mais le travail total est aussi quadratique.

Avec $P=\Theta(N^2)$ et $T=O(1)$ :
$$
W=\Theta(N^2),\qquad PT=\Theta(N^2).
$$

**Lien :** on gagne en temps en utilisant un modèle d’accès concurrent plus puissant et beaucoup plus de ressources ; le coût ne disparaît pas, il change de forme. Vérifions ce compromis. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3.


> [!question] Quiz
> La comparaison de toutes les paires en CRCW utilise $\Theta(N^2)$ processeurs et une ronde. Quel résumé des mesures est correct ?
>
> Vérification du compromis temps / travail / processeurs du maximum CRCW direct. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T=O(1)$, $W=\Theta(N^2)$, $PT=\Theta(N^2)$
> 2. $T=\Theta(\log N)$, $W=\Theta(N)$, $PT=\Theta(N\log N)$
> 3. $T=O(1)$, $W=\Theta(N)$, $PT=\Theta(N)$


> [!success] Quiz — correct ✓
> Your answer: 1. $T=O(1)$, $W=\Theta(N^2)$, $PT=\Theta(N^2)$
> Correct answer: 1
>
> Il y a $\Theta(N^2)$ comparaisons de paires ; les processeurs les effectuent en une ronde. Le travail total et, avec $P=\Theta(N^2)$, le coût $PT$ sont quadratiques. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Maximum en CRCW consistante ».


> [!abstract] PI

### Nœud 25 — En cas d’égalité, le CRCW peut laisser plusieurs gagnants

**Pourquoi vérifier les ex æquo ?** La méthode écrit 0 seulement lorsqu’un autre candidat est **strictement** plus grand. Deux valeurs maximales égales ne se battent donc pas mutuellement : aucune ne reçoit un zéro à cause de l’autre.

**Lien :** l’algorithme trouve les valeurs maximales, mais pas forcément un unique indice gagnant. Si l’énoncé exige une sortie unique, il faut ajouter une règle de départage. Vérifions ce cas limite. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3.


> [!question] Quiz
> Les entrées sont $[4,9,9,2]$. Après les comparaisons du maximum CRCW, quels indices peuvent rester marqués comme gagnants ?
>
> Vérification du cas limite des maxima ex æquo. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Les deux indices contenant $9$
> 2. Tous les indices restent gagnants
> 3. Un seul des deux indices contenant $9$


> [!success] Quiz — correct ✓
> Your answer: 1. Les deux indices contenant $9$
> Correct answer: 1
>
> Note: sure
>
> Chaque entrée est mise à 0 seulement si une autre est strictement plus grande. Les deux valeurs 9 ne sont battues par aucune entrée, donc elles peuvent toutes deux rester marquées. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, paragraphe sur les ex æquo.


> [!abstract] PI

### Nœud 26 — Réduire les processeurs du tournoi sans perdre l’ordre de temps

**Pourquoi réduire $P$ ?** Le tournoi simple fait seulement $\Theta(N)$ comparaisons, mais si on réserve $N$ processeurs pendant $\Theta(\log N)$ pas, son coût $PT$ devient $\Theta(N\log N)$. Peut-on garder le même ordre de temps avec moins de processeurs ?

On découpe les entrées en blocs de $\Theta(\log N)$ éléments. Chaque processeur calcule séquentiellement le maximum de son bloc en $\Theta(\log N)$ temps ; puis on fait le tournoi sur les $\Theta(N/\log N)$ maxima locaux, ce qui prend aussi $O(\log N)$ temps.

On obtient :
$$
P=\Theta(N/\log N),\quad T=\Theta(\log N),\quad W=\Theta(N),\quad PT=\Theta(N).
$$

**Lien :** le travail reste linéaire, tandis que l’allocation de processeurs devient plus économe. Vérifions le compromis obtenu. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, « Réduire le nombre de processeurs sans perdre l’ordre de temps ».


> [!question] Quiz
> Pour le maximum par blocs de taille $\Theta(\log N)$, quelle paire décrit correctement le nombre de processeurs et le temps ?
>
> Vérification du compromis CREW par blocs. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $P=\Theta(N^2)$ et $T=O(1)$
> 2. $P=\Theta(N)$ et $T=\Theta(N)$
> 3. $P=\Theta(N/\log N)$ et $T=\Theta(\log N)$


> [!success] Quiz — correct ✓
> Your answer: 3. $P=\Theta(N/\log N)$ et $T=\Theta(\log N)$
> Correct answer: 3
>
> Chaque processeur traite séquentiellement un bloc de $\Theta(\log N)$ entrées, donc il y a $\Theta(N/\log N)$ blocs. Le travail local et le tournoi des maxima locaux prennent chacun $O(\log N)$ temps. Source : `Chapitre 2 -- Compléments et preuves.md`, section 2, sous-section « Réduire le nombre de processeurs sans perdre l’ordre de temps ».


> [!abstract] PI

### Nœud 27 — La réduction CRCW par groupes accélère le tournoi

**Pourquoi chercher une troisième méthode ?** Le tournoi CREW prend $\Theta(\log N)$ temps ; comparer toutes les paires en CRCW tombe à $O(1)$ mais demande $\Theta(N^2)$ processeurs. La réduction par groupes cherche un compromis : moins de processeurs, tout en diminuant plus vite que par moitié à chaque ronde.

Supposons les maxima de groupes uniques. S’il reste $m=N/r$ candidats, on les répartit en $k\approx N/r^2$ groupes. Chaque groupe contient alors environ $r$ candidats et demande $O(r^2)$ comparaisons. Le nombre total de processeurs est :
$$
k\,O(r^2)=O(N).
$$
Chaque groupe garde son maximum ; il reste environ $N/r^2$ candidats. Autrement dit, le facteur de réduction passe de $r$ à $r^2$. Les ex æquo se traitent avec un départage, par exemple par indice.

**Lien :** c’est ce carré répété qui réduit le nombre de rondes à $O(\log\log N)$. Vérifions la transition d’une ronde. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Réduction par groupes ».


> [!question] Quiz
> Si le nombre courant de candidats s’écrit $N/r$ avec $r=4$, la réduction décrite les ramène à environ $N/r^2$. Quel est le nouveau facteur de réduction ?
>
> Vérification du mécanisme central de la réduction CRCW par groupes : le facteur est mis au carré à chaque étape. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $16$
> 2. $4$
> 3. $8$


> [!success] Quiz — correct ✓
> Your answer: 1. $16$
> Correct answer: 1
>
> Le nouveau facteur vaut $r^2=4^2=16$, puisque le nombre restant passe de $N/r$ à $N/r^2$. Cette croissance par mise au carré donne $O(\log\log N)$ rondes. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Réduction par groupes ».


> [!abstract] PI

En répétant $r\mapsto r^2$ à partir de $r=2$, on a après $t$ étapes $r\approx 2^{2^t}$. Pour que le nombre de candidats tombe à un, il faut que ce facteur atteigne $N$, donc seulement $O(\log\log N)$ rondes. Avec $O(N)$ processeurs, le coût simplifié devient $O(N\log\log N)$.

**Lien :** cette variante conserve un nombre linéaire de processeurs et améliore le temps par rapport au tournoi, sans payer le coût quadratique de la comparaison de toutes les paires. Vérifions le bilan des métriques. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3.


> [!question] Quiz
> Quel bilan correspond à la réduction CRCW par groupes du cours ?
>
> Quiz-check du compromis final : temps, processeurs et coût simplifié doivent être cohérents. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $P=O(N),\ T=O(\log\log N),\ PT=O(N\log\log N)$
> 2. $P=\Theta(N),\ T=\Theta(\log N),\ PT=\Theta(N\log N)$
> 3. $P=\Theta(N^2),\ T=O(1),\ PT=\Theta(N^2)$


> [!success] Quiz — correct ✓
> Your answer: 1. $P=O(N),\ T=O(\log\log N),\ PT=O(N\log\log N)$
> Correct answer: 1
>
> La réduction par groupes utilise $O(N)$ processeurs et $O(\log\log N)$ rondes ; le produit est donc $O(N\log\log N)$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 3, « Réduction par groupes ».


> [!abstract] PI

## Saut de pointeur et scan

### Nœud 28 — Remplacer le successeur par le successeur du successeur

**Pourquoi sauter des maillons ?** Dans une liste chaînée, avancer élément par élément impose une longue suite d’étapes. Pour que chaque position atteigne rapidement la fin et agrège les valeurs rencontrées, chaque ronde peut doubler la distance visée.

À la ronde $k$, `Nextᵏ[i]` pointe vers le prochain segment à combiner. La mise à jour garde l’agrégat du segment courant, y ajoute celui du segment suivant, puis remplace le pointeur par le pointeur du segment suivant :
$$
A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)],
\qquad
Next^{k+1}(i)=Next^k(Next^k(i)).
$$

**Lien :** deux segments de portée $2^k$ deviennent un segment de portée au plus $2^{k+1}$. Vérifions que la récurrence préserve bien à la fois l’agrégation et le doublement du pointeur. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4.


> [!question] Quiz
> Quelle paire de mises à jour réalise le saut de pointeur en préservant l’ordre des segments ?
>
> Vérification de la récurrence pour l’agrégat et le pointeur. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $A^{k+1}[i]=A^k[Next^k(i)]\otimes A^k[i]$ et $Next^{k+1}(i)=Next^k(i)$
> 2. $A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)]$ et $Next^{k+1}(i)=Next^k(Next^k(i))$
> 3. $A^{k+1}[i]=A^k[i]\otimes A^k[i]$ et $Next^{k+1}(i)=Next^k(i)$


> [!success] Quiz — correct ✓
> Your answer: 2. $A^{k+1}[i]=A^k[i]\otimes A^k[Next^k(i)]$ et $Next^{k+1}(i)=Next^k(Next^k(i))$
> Correct answer: 2
>
> Note: sure
>
> L’agrégat combine le segment courant puis le segment suivant, et le nouveau pointeur saute au-delà des deux segments en suivant deux liens. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, équations du saut de pointeur.


> [!abstract] PI

### Nœud 29 — La portée double à chaque ronde

**Comment savoir combien de rondes il faut ?** Au départ, chaque position connaît son propre élément : la portée est $1=2^0$. Supposons qu’après $k$ rondes un agrégat couvre jusqu’à $2^k$ maillons. La ronde suivante lui ajoute le segment suivant, lui aussi de longueur jusqu’à $2^k$ ; la portée devient donc jusqu’à $2^{k+1}$.

Par récurrence, après $k$ rondes, la portée est jusqu’à $2^k$ maillons. Une liste de taille $N$ est donc couverte en $\Theta(\log N)$ rondes.

**Lien :** le temps logarithmique découle du doublement, il ne faut pas parcourir un maillon par ronde. Vérifions le nombre de rondes pour $N=128$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4.


> [!question] Quiz
> Si chaque ronde double la portée, combien de rondes suffisent pour couvrir $128$ maillons ?
>
> Vérification de la conséquence de la récurrence $2^k$. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $128$ rondes
> 2. $7$ rondes
> 3. $64$ rondes


> [!success] Quiz — correct ✓
> Your answer: 2. $7$ rondes
> Correct answer: 2
>
> Note: sure, we are searching for 2^x = 128
>
> Il faut le plus petit $k$ tel que $2^k\geq128$. Comme $2^7=128$, sept rondes suffisent, ce qui donne $\Theta(\log N)$ rondes en général. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, récurrence du saut de pointeur.


> [!abstract] PI

### Nœud 30 — L’associativité permet de combiner des segments déjà agrégés

**Pourquoi faut-il une propriété sur $\otimes$ ?** À chaque ronde, on ne repart pas des éléments bruts : on combine deux agrégats déjà calculés, chacun résumant un segment. Pour que ce regroupement donne le même agrégat final, l’opération doit être associative :
$$
(a\otimes b)\otimes c=a\otimes(b\otimes c).
$$

L’associativité permet de changer les parenthèses, ce qui autorise les calculs par segments. Elle ne dit pas encore qu’on peut permuter les éléments.

**Lien :** c’est la propriété qui justifie la combinaison des agrégats de deux segments dans la récurrence. Vérifions ce qu’elle autorise exactement. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4.


> [!question] Quiz
> Que permet l’associativité de l’opération $ \otimes $ dans le scan par segments ?
>
> Vérification de la propriété algébrique utilisée par le saut de pointeur. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Permuter les opérandes sans changer le résultat
> 2. Supprimer les éléments neutres du calcul
> 3. Changer le parenthésage sans permuter l’ordre


> [!success] Quiz — correct ✓
> Your answer: 3. Changer le parenthésage sans permuter l’ordre
> Correct answer: 3
>
> Note: sure, definition of "associativité"
>
> L’associativité affirme $(a\otimes b)\otimes c=a\otimes(b\otimes c)$ : elle autorise à regrouper autrement, mais pas à permuter les opérandes. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, discussion du saut de pointeur et du scan.


> [!abstract] PI

### Nœud 31 — L’associativité n’autorise pas à inverser les segments

**Pourquoi préciser l’ordre ?** L’associativité ne garantit pas la commutativité. Par exemple, la concaténation de chaînes est associative, mais `"abc" + "de"` donne `"abcde"`, alors que l’ordre inversé donne `"deabc"`.

Dans la liste, le segment courant précède celui du successeur ; il faut donc calculer :
$$
A^k[i]\otimes A^k[Next^k(i)].
$$
On peut changer les parenthèses entre segments, mais pas échanger leur ordre.

**Lien :** cette règle est déjà visible dans la récurrence, et elle est indispensable dès que $\otimes$ est associative mais non commutative. Vérifions l’ordre avec deux segments concrets. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, « Suffixe ou préfixe ? ».


> [!question] Quiz
> Le segment courant vaut la chaîne `abc` et celui du successeur vaut `de`. Quelle concaténation préserve l’ordre de la liste ?
>
> Vérification de l’ordre des opérandes dans un cas non commutatif. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. `abcde`
> 2. `deabc`
> 3. `abcabc`


> [!success] Quiz — correct ✓
> Your answer: 1. `abcde`
> Correct answer: 1
>
> Le segment courant précède celui du successeur : on combine donc dans l’ordre $A[i]\otimes A[Next(i)]$, soit `abc` puis `de`. Associativité ne signifie pas commutativité. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, note « Suffixe ou préfixe ? ».


> [!abstract] PI

### Nœud 32 — Des pointeurs vers le suivant donnent naturellement des suffixes

**Pourquoi le résultat n’est-il pas un préfixe ?** À chaque ronde, la position $i$ ajoute les valeurs situées *après* elle : d’abord son segment courant, puis le segment pointé. Les liens sont orientés vers l’aval, donc l’agrégat part de $i$ et va jusqu’à la fin.

Dans une liste $a\to b\to c\to d$, la position de $c$ obtient naturellement l’agrégat du suffixe $c\otimes d$, pas le préfixe $a\otimes b\otimes c$.

**Lien :** pour obtenir les préfixes, il faut inverser l’orientation ou adapter le scan ; une formule n’est pas interchangeable sans tenir compte du sens des liens. Vérifions la sortie en position $c$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, « Suffixe ou préfixe ? ».


> [!question] Quiz
> Dans la liste $a\to b\to c\to d$, quel agrégat obtient naturellement la position $c$ avec les liens vers le suivant ?
>
> Vérification du sens du résultat (suffixe ou préfixe). Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $a\otimes b\otimes c\otimes d$
> 2. $a\otimes b\otimes c$
> 3. $c\otimes d$


> [!failure] Quiz — incorrect ✗
> Your answer: 1. $a\otimes b\otimes c\otimes d$
> Correct answer: 3
>
> La position $c$ combine son segment avec celui du successeur $d$, et il n’y a plus rien après. Elle obtient donc le suffixe $c\otimes d$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, note « Suffixe ou préfixe ? ».


> [!abstract] PI

Ta réponse suggère peut-être que chaque position reçoit l’agrégat de toute la liste, plutôt que son suffixe. Je teste une position voisine pour voir si la confusion est générale avant de corriger le raisonnement.


> [!question] Quiz
> Dans la liste $a\to b\to c\to d$, quel agrégat obtient la position $b$ avec le saut de pointeur orienté vers le suivant ?
>
> Sondage autour de la réponse précédente : distingue l’agrégat depuis une position intérieure de celui de toute la liste. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $a\otimes b\otimes c\otimes d$
> 2. $b\otimes c\otimes d$
> 3. $a\otimes b$


> [!success] Quiz — correct ✓
> Your answer: 2. $b\otimes c\otimes d$
> Correct answer: 2
>
> Note: now i m sure, i misunderstood the question
>
> Le processeur en $b$ agrège sa propre valeur puis les éléments successifs jusqu’à la fin : $b\otimes c\otimes d$. Seule la tête agrège toute la liste ; les positions intérieures produisent leurs suffixes. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, note « Suffixe ou préfixe ? ».


> [!abstract] PI

La reformulation indique que tu avais mal lu la question, plutôt qu’une règle erronée stable. La structure des liens donne une vérification simple : de $c$, on peut aller vers $d$, mais pas remonter vers $a$ ou $b$ ; seule la tête couvre toute la liste. Donc $a$ donne le tout, tandis que $c$ donne $c\otimes d$.

**Lien :** le saut suit les pointeurs vers l’avant ; il construit un suffixe à partir de chaque position. Vérifions les deux sorties ensemble.


> [!question] Quiz
> Pour la liste $a\to b\to c\to d$, quelle paire d’agrégats décrit le résultat aux positions $a$ et $c$ ?
>
> Quiz-check après clarification : la tête est un cas particulier, les autres positions donnent leur suffixe. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Depuis $a$ : $a\otimes b\otimes c\otimes d$ ; depuis $c$ : $c\otimes d$
> 2. Depuis $a$ : $a$ ; depuis $c$ : $c$
> 3. Depuis $a$ : $a\otimes b$ ; depuis $c$ : $a\otimes b\otimes c$


> [!success] Quiz — correct ✓
> Your answer: 1. Depuis $a$ : $a\otimes b\otimes c\otimes d$ ; depuis $c$ : $c\otimes d$
> Correct answer: 1
>
> Les pointeurs vont vers le suivant : $a$ atteint toute la liste, tandis que $c$ ne peut agréger que $c$ puis $d$. Les positions obtiennent donc leurs suffixes. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, note « Suffixe ou préfixe ? ».


> [!abstract] PI

### Nœud 33 — Le cas terminal `nil`

**Pourquoi traiter `nil` à part ?** La mise à jour habituelle lit le segment suivant. Au dernier maillon, il n’y en a pas ; suivre ce pointeur reviendrait à lire une case inexistante.

Quand le pointeur est `nil`, on conserve l’agrégat courant et on laisse le pointeur à `nil`. Il n’y a plus rien à ajouter.

**Lien :** ce cas terminal ferme la récurrence proprement et évite qu’un maillon sans successeur soit traité comme s’il en avait un. Vérifions la règle. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, traitement des pointeurs `nil`.


> [!question] Quiz
> Lors d’une ronde de saut de pointeur, si `Next[i]` vaut `nil`, que faut-il faire ?
>
> Vérification de la mise à jour au maillon terminal. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. Remplacer $A[i]$ par l’élément neutre
> 2. Lire l’agrégat du successeur et le combiner
> 3. Conserver $A[i]$ et garder le pointeur à `nil`


> [!success] Quiz — correct ✓
> Your answer: 3. Conserver $A[i]$ et garder le pointeur à `nil`
> Correct answer: 3
>
> Note: very sure. We already view this point
>
> Il n’y a aucun successeur à consulter : le processeur garde son agrégat courant et conserve le pointeur terminal à `nil`. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, cas des pointeurs `nil`.


> [!abstract] PI

### Nœud 34 — Le saut naïf est rapide en temps, mais fait $\Theta(N\log N)$ travail

**Pourquoi recompter le travail ?** On vient de voir qu’il faut $\Theta(\log N)$ rondes. Mais avec $N$ processeurs, chacun met à jour son agrégat et son pointeur à chaque ronde : le temps peut être logarithmique alors que le nombre total d’opérations est plus grand.

On effectue $\Theta(N)$ mises à jour par ronde pendant $\Theta(\log N)$ rondes, donc :
$$
T=\Theta(\log N),\qquad W=\Theta(N\log N).
$$

**Lien :** c’est la même séparation que pour le tournoi : les rondes donnent le temps, les mises à jour cumulées donnent le travail. Vérifions les deux ordres. Source : `Chapitre 2 -- PRAM.md`, section « Saut de pointeur ».


> [!question] Quiz
> Le saut de pointeur naïf met à jour $N$ positions pendant $\Theta(\log N)$ rondes. Quels sont les ordres de grandeur du temps et du travail ?
>
> Vérification du coût total des mises à jour du saut de pointeur. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $T=\Theta(\log N)$ et $W=\Theta(N\log N)$
> 2. $T=\Theta(N\log N)$ et $W=\Theta(N)$
> 3. $T=\Theta(\log N)$ et $W=\Theta(N)$


> [!success] Quiz — correct ✓
> Your answer: 1. $T=\Theta(\log N)$ et $W=\Theta(N\log N)$
> Correct answer: 1
>
> Note: sure
>
> Chaque ronde met à jour $N$ positions, et il y a $\Theta(\log N)$ rondes. Le travail est donc $\Theta(N\log N)$ alors que le temps est $\Theta(\log N)$. Source : `Chapitre 2 -- PRAM.md`, section 3, « Saut de pointeur ».


> [!abstract] PI

### Nœud 35 — Le scan par blocs ramène le travail à $\Theta(N)$

**Pourquoi regrouper les maillons ?** Dans le saut naïf, chaque élément travaille à chacune des $\Theta(\log N)$ rondes. Au lieu de faire sauter $N$ processeurs indépendamment, on peut traiter localement des blocs de $\Theta(\log N)$ éléments, puis ne faire le saut qu’entre les agrégats de blocs.

Le schéma est :
1. calculer localement les agrégats dans chaque bloc ;
2. effectuer le scan/saut de pointeur sur les $\Theta(N/\log N)$ agrégats de blocs ;
3. propager l’agrégat des blocs précédents aux résultats locaux.

Chaque étape prend $O(\log N)$ temps. Le travail local est $\Theta(N)$ ; au niveau des blocs, il est aussi au plus $\Theta((N/\log N)\log N)=\Theta(N)$. On obtient :
$$
P=\Theta(N/\log N),\qquad T=\Theta(\log N),\qquad W=\Theta(N),\qquad PT=\Theta(N).
$$

**Lien :** on échange un peu de parallélisme fin contre un travail linéaire, tout en conservant un temps logarithmique. Vérifions ce bilan. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, « Pour ramener le travail à $O(N)$ ».


> [!question] Quiz
> Quel bilan donne le scan par blocs de taille $\Theta(\log N)$ décrit dans le cours ?
>
> Vérification du gain du découpage local + scan des blocs + propagation. Indique ta confiance (sûr / hésitant / au hasard) dans le champ de note.
>
> 1. $P=\Theta(N/\log N),\ T=\Theta(\log N),\ W=\Theta(N)$
> 2. $P=\Theta(N),\ T=\Theta(\log N),\ W=\Theta(N\log N)$
> 3. $P=\Theta(N/\log N),\ T=\Theta(N),\ W=\Theta(N)$


> [!success] Quiz — correct ✓
> Your answer: 1. $P=\Theta(N/\log N),\ T=\Theta(\log N),\ W=\Theta(N)$
> Correct answer: 1
>
> Le regroupement utilise $N/\Theta(\log N)$ processeurs, garde un temps de $\Theta(\log N)$ et ramène le travail à $\Theta(N)$. Le produit simplifié $PT$ est alors aussi $\Theta(N)$. Source : `Chapitre 2 -- Compléments et preuves.md`, section 4, version à travail optimal par blocs.


> [!abstract] PI

**Acquis :** aucun pour l’instant — selon la règle du skill, il faudra une réponse correcte lors d’une séance ultérieure pour passer un concept à `acquis`.  
**Fragile :** Amdahl et scalabilité, distinction $W/PT$ du maximum, accès CREW/EREW et orientation suffixe du scan.  
**Prochaine étape :** à la prochaine séance, refaire ces points sans notes ; état consigné dans `S7/AlgorithmiqueParallele/etat.md`.


> [!quote] YOU

a
