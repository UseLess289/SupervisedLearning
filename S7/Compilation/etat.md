---
matiere: Compilation
---
# État d'apprentissage

| Concept | Statut | Dernière révision | Erreurs de compréhension | Quiz antérieurs |
|---|---|---|---|---|
| Langages source et cible ; compilateur et interpréteur | fragile | 2026-12-13 | Source/cible et modèle compilateur/interpréteur correctement associés ; à consolider en application. |  [[sessions/first.md#^quiz-068c0f66d6e60b0b529a9825620fad66bff98c8b5784c520290183a54c202be2\|Quiz]] [[sessions/first.md#^quiz-29afc0f82990cedadcfc7cccd8b1dda66cd690a63d9e1819a206c55e5006c4f1\|Quiz]] [[sessions/first.md#^quiz-02dc935105c01c07d329589fdbfd78b1c86787721886d58fac5eb4ee5c9bc2e7\|Quiz]]  |
| Informations statiques et dynamiques ; indécidabilité de la correction | non vu | — |  |  |
| Phases du compilateur, couches et passes | fragile | 2026-12-13 | Classification lexicale/syntaxique/sémantique correcte au quiz ; phase ≠ passe à consolider. |  [[sessions/first.md#^quiz-195fb09d26c161ce924f0a9a89d526b35e370856c08657b5dd335cac38dbe6c2\|Quiz]] [[sessions/first.md#^quiz-ca8a021b891c97cf370982e39756eb7d4dfe4f66d3644b5bfeb78bbf7882efea\|Quiz]] [[sessions/first.md#^quiz-2529d678d17915b3edcca71b3b1a634bac6e2d4e2fca496247e85c77999a8c21\|Quiz]]  |
| Analyse lexicale : tokens et expressions régulières | fragile | 2026-12-13 | Découpage chars → tokens et lien regex→catégorie confirmés en réactivation FSRS ; à consolider en séance ultérieure. |  [[sessions/first.md#^quiz-c285b373d8589bebf709ab007ea6efc76e9cd368be9721c4f814c8b984793fc4\|Quiz]] [[sessions/first.md#^quiz-e6a0974f2a4920f14dcd3417f89b9cbe0caa58d2aa0b3889378093f7a5a015c9\|Quiz]] [[sessions/first.md#^quiz-0fa8561592a877dfac67168dc832556f739041030d554fca19bb59dfcb6e4424\|Quiz]] [[sessions/first.md#^quiz-ea558e8680eed74a5e851449778aeb8248ef8fcc79ef97b7648fa67b3e313521\|Quiz]] [[sessions/first.md#^quiz-2a2bffc240277ef75fde5989fe50ae41596dc9dcf336cf50778c6bb9c918f842\|Quiz]]  |
| Arbre de syntaxe abstraite et analyses sémantiques | fragile | 2026-12-13 | Rôles d’abord inversés ; prédiction de l’arbre et recherche de déclaration/type ensuite correctes, à consolider ultérieurement. |  [[sessions/first.md#^quiz-3f3a8489863e46eda811381ad69eb9aaba8e37896bcc8990d709cb425cfc8221\|Quiz]] [[sessions/first.md#^quiz-19cf00df701191cec20f79bd981ccd25e457a41cd6600e2e3620862b35b2a9bc\|Quiz]] [[sessions/first.md#^quiz-9e43d550a69e882518a8946f41b7ee089b3144123bd5be726b93c5d9898a3291\|Quiz]]  |
| Code 3 adresses | fragile | 2026-12-14 | Définition et traduction élémentaire avec lecture, calcul entre registres et écriture correctement reconnues. |  [[sessions/second.md#^quiz-3ba3dc65c295f9ea31578b3011b9f450d4fce49a34f8729aac93ff6621a54250\|Quiz]] [[sessions/second.md#^quiz-a6f75c42fc74f7e801a3eeb4af4e09d6d9c3535ca0c5ee46881cb7afe37e8d6e\|Quiz]] |
| Compilation des expressions arithmétiques en code 3 adresses | acquis | 2026-12-13 | Traduction postfixe et ordre des opérandes correctement retrouvés en réactivation FSRS dans une séance ultérieure. |  [[sessions/second.md#^quiz-18f6fe62fb83ef80cfa3fc219d6d9f42b0204bee090b94eb25fb810262044ea9\|Quiz]] [[sessions/second.md#^quiz-ac93fa859d5931fc7be85a255cc59c7b4497d8b0a68d5d9d2ff6176b658e2c38\|Quiz]] [[sessions/second.md#^quiz-fab111083a1f03d286ec9d272e5653d80b17be60e1aa1a23136fb9ee55de6aee\|Quiz]] [[sessions/third.md#^quiz-956bf0a76c2b012636affadc124ef40727cd3bf3c8ebf7fe2d551e0060932590\|Quiz]] |
| Gestion des adresses et pointeurs en code 3 adresses | non vu | — |  |  |
| Compilation des instructions de contrôle | fragile | 2026-12-13 | Schémas de contrôle et composition complète avec une conjonction paresseuse réussis ; à revalider en séance ultérieure. |  [[sessions/third.md#^quiz-4069865a28d91131bec34fd1438f52b8d35b288e3f40510607d3011f2b3c5dc7\|Quiz]] [[sessions/third.md#^quiz-1e9fdcb111b10a24b117318a5e2f6715c7862802b6733c6a80d24935ba1d0f5c\|Quiz]] [[sessions/third.md#^quiz-b2c5dbf2767eea44f86d8d55b6607ceedf6710cd185a6f1081afecc55a3c04ed\|Quiz]] [[sessions/third.md#^quiz-1d9b8ebc0751c9cfb9080d7568b73cd66d0a54c8059f6706e0eef7079cfa616d\|Quiz]] [[sessions/third.md#^quiz-9ff8205cb501f80ed08a9d98908cbaf17ba90b33629ec7884f6eff1b34c8d58c\|Quiz]]  |
| Optimisation du nombre de registres | non vu | — |  |  |
| Compilation paresseuse des booléens | fragile | 2026-12-13 | Trois réactivations FSRS réussies : court-circuit avec `⊥`, conjonction dans `if`, composition avec négation. À revalider ultérieurement. |  [[sessions/third.md#^quiz-d1b9e865e8f25d66047a792e7660c6ef41bf4d1d0f49cc41d8522aeccc637c3c\|Quiz]] [[sessions/third.md#^quiz-392acf5cba376aaa66ca823744b7bbc6fd5e95f68d8b3dd0f29b670e769dd79d\|Quiz]] [[sessions/third.md#^quiz-359bbf6c54073ed648038bc7f4e7614f2df9453e0fdf517d4896330752f8539e\|Quiz]] [[sessions/third.md#^quiz-4a4548e86ed527758c1ec32326553d968cc77fa88a23da568b70a59f2837f7f7\|Quiz]] [[sessions/third.md#^quiz-e1e2a0b51e3bcd65b9650a4c7b354adbb5c1646b6556d654a22f6c49009afc36\|Quiz]]  |
| P-code | non vu | — |  |  |
| Grammaires hors contexte : définition, dérivations, langage engendré | non vu | — |  |  |
| Langage défini comme plus petit point fixe | non vu | — |  |  |
| Expressivité : grammaires contextuelles, hors contexte et machines de Turing | non vu | — |  |  |
| Arbres de dérivation et ambiguïté | non vu | — |  |  |
| Grammaires des expressions arithmétiques (ETF et E'TE') | non vu | — |  |  |
| Mots de Dyck | non vu | — |  |  |
| Ambiguïté du if-then-else | non vu | — |  |  |
| Propriétés de clôture des langages algébriques | non vu | — |  |  |
| Problèmes indécidables sur les grammaires algébriques | non vu | — |  |  |
| Lemme d'itération pour les langages algébriques | non vu | — |  |  |
| Traduction dirigée par la syntaxe : attributs et actions sémantiques | non vu | — |  |  |
| Analyse syntaxique par LR(0)-items et automate à pile | non vu | — |  |  |
