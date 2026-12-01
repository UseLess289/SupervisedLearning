# Syllabus — Algorithmique parallèle

## Chapitres 1 et 2

| Concept | Source(s) | À maîtriser |
|---|---|---|
| Travail, temps, span et loi d'Amdahl | [[sources/Chapitre 1 -- Introduction#1 — Notations et limites]] ; [[sources/Repères -- modèles et complexité parallèle#Trois quantités à distinguer]] ; [[sources/Repères -- modèles et complexité parallèle#Loi d'Amdahl]] ; [[sources/Repères -- modèles et complexité parallèle#Scalabilité forte et faible]] | Distinguer temps, travail, span et coût énergétique simplifié ; expliquer le plafond de gain dû à la partie séquentielle ; différencier scalabilité forte et faible et préciser les hypothèses de l'expérience. |
| Modèles PRAM (EREW, CREW, CRCW) | [[sources/Chapitre 2 -- PRAM#1 — Définitions et modèles]] ; [[sources/Chapitre 2 -- Compléments et preuves#1. Modèles PRAM : fixer la règle de conflit]] | Déduire les accès concurrents autorisés à partir des sigles ; préciser la règle des écritures concurrentes et pourquoi le modèle fait partie de l'algorithme. |
| Maximum parallèle et bornes inférieures | [[sources/Chapitre 2 -- PRAM#2 — Calcul du maximum]] ; [[sources/Chapitre 2 -- Compléments et preuves#2. Maximum en CREW : tournoi et borne inférieure]] ; [[sources/Chapitre 2 -- Compléments et preuves#3. Maximum en CRCW consistante]] | Expliquer tournoi, profondeur et travail ; justifier la borne logarithmique en comparaison ; comparer les solutions CREW et CRCW selon temps, processeurs et travail/coût simplifié. |
| Saut de pointeur et scan | [[sources/Chapitre 2 -- PRAM#3 — Saut de pointeur]] ; [[sources/Chapitre 2 -- Compléments et preuves#4. Saut de pointeur et scan d'une liste]] | Expliquer par récurrence le doublement de la distance ; relier associativité, ordre des opérandes et agrégats de suffixes ; comparer la version naïve et la version par blocs. |

## Chapitres 3 et 4

| Concept | Source(s) | À maîtriser |
|---|---|---|
| Tri randomisé et concentration de Chernoff | [[sources/Chapitre 3 -- Tri randomisé#II — Partition parallèle d'un sous-tableau]] ; [[sources/Chapitre 3 -- Tri randomisé#III — Profondeur de récursion avec pivots aléatoires]] ; [[sources/Chapitre 3 -- Preuve de la profondeur du tri#3. Concentration et union sur les éléments]] | Expliquer la partition par scans, la notion de pivot bon, la concentration du nombre de bons pivots et l'union sur les éléments ; en déduire profondeur, temps parallèle et travail avec haute probabilité. |
| Ordonnancement et graphe de dépendances | [[sources/Chapitre 4 -- Ordonnancement#I — Construire les dépendances : exemple de Cholesky par blocs]] ; [[sources/Chapitre 4 -- Ordonnancement#II — Ordonnancement avec un nombre infini de processeurs]] ; [[sources/Chapitre 4 -- Ordonnancement#III — Nombre fini de processeurs : bornes et difficulté]] ; [[sources/Chapitre 4 -- Réduction PARTITION et ordonnancement]] | Construire le DAG à partir des accès, distinguer RAW/WAR/WAW de RAR, calculer span et bornes avec $P$ processeurs, puis expliquer la réduction de PARTITION et la NP-complétude décisionnelle sur deux processeurs. |
