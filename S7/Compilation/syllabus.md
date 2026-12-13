# Syllabus — Compilation

Concepts repérés dans les notes de cours manuscrites et les feuilles de TD (transcriptions dans `sources/`). Les références renvoient à la page du PDF transcrit (« Page n ») ou à la feuille/l'exercice de TD.

> [!info] Périmètre
> - **Évalué** : le contenu du cours et des TD uniquement. Le syllabus ne liste que ces concepts.
> - Transcription des notes relue contre le PDF le 2026-12-13, abréviations développées.
> - ⚠ = la page contient un encadré `[!warning] Cohérence` qui **corrige une erreur ou une imprécision des notes**. Retenir la version de l'encadré.
> - Les encadrés `[!tip] Hors cours` des sources (théorèmes de Rice, Knaster–Tarski, hiérarchie de Chomsky, Sethi–Ullman…) servent à comprendre le cours ; ils ne sont **pas** au programme.
> - Les notes s'arrêtent au début de l'analyse syntaxique (LR(0)-items) ; les chapitres suivants du cours ne sont pas encore dans `sources/`.

| Concept | Où dans les sources |
|---|---|
| Langages source et cible ; compilateur et interpréteur | [[sources/COMPILATION#Page 1 (numérotée 1)\|COMPILATION, p. 1]] |
| Informations statiques et dynamiques ; indécidabilité de la correction | [[sources/COMPILATION#Page 1 (numérotée 1)\|COMPILATION, p. 1]] |
| Phases du compilateur, couches et passes | [[sources/COMPILATION#Page 2 (non numérotée)\|COMPILATION, p. 2]] (format d'échange entre couches), [[sources/COMPILATION#Page 3 (numérotée 2)\|p. 3]] (phases amont, code intermédiaire), [[sources/COMPILATION#Page 4 (numérotée 3)\|p. 4]] (phases amont/avales, erreurs lexicales/syntaxiques/sémantiques, phase vs passe, complexité ⚠ origine du n²) |
| Analyse lexicale : tokens et expressions régulières | [[sources/COMPILATION#I / Analyse lexicale\|COMPILATION, p. 2, I]] (tokens, plus long token, LEX/FLEX) ; [[sources/COMPILATION#OUTILS POUR L'ANALYSE LEXICALE\|p. 4, outils]] (théorème de Kleene, déterminisation/minimisation) |
| Arbre de syntaxe abstraite et analyses sémantiques | [[sources/COMPILATION#II / Analyse syntaxique\|COMPILATION, p. 2, II]] ; [[sources/COMPILATION#III / Analyses Sémantiques.\|p. 3, III]] (arbre décoré, analyse de types et de noms, table des symboles, portée) ; [[sources/Travaux Dirigés Compilation Feuille 3#Préambule aux exercices de "compilation à la main"\|TD Feuille 1, préambule]] |
| Code 3 adresses | [[sources/COMPILATION#IV - Production de code.\|COMPILATION, p. 3, IV]] ; [[sources/Travaux Dirigés Compilation Feuille 3#1 Un premier langage cible — le code 3 adresses\|TD Feuille 1, §1]] |
| Compilation des expressions arithmétiques en code 3 adresses | [[sources/Travaux Dirigés Compilation Feuille 3#2 Compilation de calculs simples\|TD Feuille 1, §2, ex. 1–2]] |
| Gestion des adresses et pointeurs en code 3 adresses | [[sources/Travaux Dirigés Compilation Feuille 3#2 Compilation de calculs simples\|TD Feuille 1, §2, ex. 3]] |
| Compilation des instructions de contrôle | [[sources/Travaux Dirigés Compilation Feuille 3#3 Compilation des instructions de contrôle\|TD Feuille 1, §3, ex. 4]] |
| Optimisation du nombre de registres | [[sources/Travaux Dirigés Compilation Feuille 3#4 Optimisation du nombre de registres\|TD Feuille 1, §4, ex. 5–6]] |
| Compilation paresseuse des booléens | [[sources/Travaux Dirigés Compilation Feuille 3#5 Compilation "paresseuse" des booléens\|TD Feuille 1, §5, ex. 7–9]] |
| P-code | [[sources/Travaux Dirigés Compilation Feuille 3#6 Autre langage cible — P-code\|TD Feuille 1, §6, ex. 10]] ; [[sources/Travaux Dirigés Compilation Feuille 3#2 Production de code pour expressions arithmétiques\|TD Feuille 3, ex. 3 (4) et ex. 4]] |
| Grammaires hors contexte : définition, dérivations, langage engendré | [[sources/COMPILATION#Page 5 (numérotée 4)\|COMPILATION, p. 5]] (règles de production, terminaux/non-terminaux) ; [[sources/COMPILATION#Page 6 (numérotée 5)\|p. 6]] (définition formelle, dérivation, $L(G)$ ; ⚠ appartenance d'un mot décidable) ; [[sources/Travaux Dirigés Compilation Feuille 3#Feuille 2 — Grammaires\|TD Feuille 2, introduction]] |
| Langage défini comme plus petit point fixe | [[sources/COMPILATION#Page 5 (numérotée 4)\|COMPILATION, p. 5]] (⚠ sens de l'inclusion : E est le plus petit X tel que $F(X) \subseteq X$) |
| Expressivité : grammaires contextuelles, hors contexte et machines de Turing | [[sources/COMPILATION#Page 6 (numérotée 5)\|COMPILATION, p. 6]] (⚠ forme des règles contextuelles ; puissance de Turing = grammaires générales, pas contextuelles) ; [[sources/COMPILATION#Page 7 (numérotée 6)\|p. 7]] (palindromes ⚠ longueur paire seulement) |
| Arbres de dérivation et ambiguïté | [[sources/COMPILATION#Page 7 (numérotée 6)\|COMPILATION, p. 7]] ; [[sources/COMPILATION#ANALYSE SYNTAXIQUE\|p. 11]] (⚠ arbre unique seulement si la grammaire est non ambiguë) ; [[sources/Travaux Dirigés Compilation Feuille 3#2 Un peu plus sur les grammaires\|TD Feuille 2, ex. 4]] |
| Grammaires des expressions arithmétiques (ETF et E'TE') | [[sources/COMPILATION#Page 7 (numérotée 6)\|COMPILATION, p. 7]] (grammaire E/T/F non ambiguë) ; [[sources/Travaux Dirigés Compilation Feuille 3#1 Syntaxe des expressions arithmétiques\|TD Feuille 3, ex. 1–2]] |
| Mots de Dyck | [[sources/Travaux Dirigés Compilation Feuille 3#1 Les mots de Dyck – mots de parenthèses\|TD Feuille 2, ex. 1–3]] |
| Ambiguïté du if-then-else | [[sources/Travaux Dirigés Compilation Feuille 3#3 Syntaxe des conditionnelles\|TD Feuille 2, §3, ex. 5–6]] |
| Propriétés de clôture des langages algébriques | [[sources/COMPILATION#Propriétés des langages algébriques.\|COMPILATION, p. 8]] (∪, ·, fini, \*, ∩ ; ⚠ non-terminaux disjoints, automate non déterministe) ; [[sources/COMPILATION#Page 9 (numérotée 8)\|p. 9]] (∩ avec un langage régulier : construction par triplets ; ⚠ forme des règles supposée) |
| Problèmes indécidables sur les grammaires algébriques | [[sources/COMPILATION#Page 7 (numérotée 6)\|COMPILATION, p. 7]] (ambiguïté) ; [[sources/COMPILATION#Page 9 (numérotée 8)\|p. 9]] (liste) |
| Lemme d'itération pour les langages algébriques | [[sources/COMPILATION#Page 9 (numérotée 8)\|COMPILATION, p. 9]] (énoncé ; ⚠ condition $\lvert xy \rvert > 0$) ; [[sources/COMPILATION#Page 10 (numérotée 9)\|p. 10]] (preuve ⚠ borne N, application à $\{uu\}$) |
| Traduction dirigée par la syntaxe : attributs et actions sémantiques | [[sources/Travaux Dirigés Compilation Feuille 3#2 Production de code pour expressions arithmétiques\|TD Feuille 3, §2, ex. 3–4]] (⚠ coquille du `printf` de l'ex. 3) ; [[sources/COMPILATION#ANALYSE SYNTAXIQUE\|COMPILATION, p. 11]] |
| Analyse syntaxique par LR(0)-items et automate à pile | [[sources/COMPILATION#ANALYSE SYNTAXIQUE\|COMPILATION, p. 11]] |
