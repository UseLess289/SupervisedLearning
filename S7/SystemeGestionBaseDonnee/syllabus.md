---
matiere: SystemeGestionBaseDonnee
sources:
  - sources/cours_conception-2026-2027.pdf
  - sources/cours_relations-26.pdf
  - sources/coursAlgebreRelationelle.pdf
  - sources/cours.pdf
  - sources/complement_sql.pdf
  - sources/ConcurrenceSGBD.pdf
  - sources/optimisationdesBDD.pdf
  - sources/examen25-26.pdf
  - sources/examen25-26-corr.pdf
---

# Syllabus — Introduction et conception des bases de données

Source : `sources/cours_conception-2026-2027.pdf`. Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Rôle et fonctionnalités d’un SGBD, architecture fonctionnelle et niveaux d’abstraction | 7–16 |
| 2 | Modèle conceptuel : entités, associations, attributs, identifiants et cardinalités | 19–25 |
| 3 | Associations plurielles, réflexives et non binaires | 26–30 |
| 4 | Méthodologie de conception d’un modèle conceptuel | 31 |
| 5 | Règles de qualité et de normalisation du modèle conceptuel : entités, noms, identifiants, attributs, associations et cardinalités | 33–47 |
| 6 | Gestion des dates et de l’historique | 49–52 |
| 7 | Héritage entre entités | 53–54 |

# Syllabus — Modèle relationnel, dépendances et normalisation

Source : `sources/cours_relations-26.pdf`. Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Modèle relationnel : tables, lignes, colonnes, contraintes et schéma relationnel | 6–12 |
| 2 | Clés primaires et étrangères : unicité, nullabilité et références | 8–12 |
| 3 | Traduction MCD → MLDR : entités et associations binaires 1:n, n:m et 1:1 | 13–22 |
| 4 | Traduction des associations non binaires et de l’héritage vers le relationnel | 23–25 |
| 5 | Dépendances fonctionnelles : dépendances directes, transitives et multiples | 27–30 |
| 6 | Dépendances fonctionnelles élémentaires et graphe de couverture minimale | 31–32 |
| 7 | Méthodologie de conception et traduction d’un graphe de dépendances en modèle | 33–47 |
| 8 | CIF : dépendances fonctionnelles dans les associations ternaires et traduction en relation | 49–53 |
| 9 | Première forme normale (1NF) : valeurs atomiques des attributs | 55–56 |
| 10 | Deuxième forme normale (2NF) : dépendance à toute la clé composée | 58 |
| 11 | Troisième forme normale (3NF) | 59 |
| 12 | Forme normale de Boyce–Codd (BCNF) et clés candidates | 60–62 |
| 13 | Autres formes normales et dénormalisation | 64 |

# Syllabus — Algèbre relationnelle

Source : `sources/coursAlgebreRelationelle.pdf` (M. Mosbah, S. Lombardy, ENSEIRB-MATMECA, 2026-2027). Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Principe de l'algèbre relationnelle : opérateurs sur relations, résultat = relation (fermeture), type vs contenu d'une relation | 4–5 |
| 2 | Opérateurs ensemblistes : union $\cup$, intersection $\cap$, différence $-$, différence symétrique $\Delta$ (relations de même type) | 6–8 |
| 3 | Sélection $\sigma_{Cond}$ : filtrer les tuples selon une condition ($\wedge$, $\vee$, comparaisons) | 10–11 |
| 4 | Projection $\pi_{A_1,\dots,A_k}$ : restreindre aux colonnes, duplication/permutation, fusion de tuples (ensemble) | 12–13 |
| 5 | Rebaptiser $\rho_{Att \to Att'}$ : renommer un attribut | 14–15 |
| 6 | Produit cartésien $\times$ : concaténation de chaque tuple de $r$ avec chaque tuple de $s$ | 16–17 |
| 7 | Jointure naturelle $\bowtie$ : coïncidence sur les attributs communs, chevauchement | 18–19 |
| 8 | Jointure théta $\bowtie_{Cond} = \sigma_{Cond}(r \times s)$ ; équi-jointure | 20–21 |
| 9 | Semi-jointures gauche $\ltimes$ et droite $\rtimes$ ; auto-jointure | 22–23 |
| 10 | Division $\div$ : « tous les » — quasi-inverse du produit cartésien | 24–25 |
| 11 | Composition d'opérateurs : traduire une requête en expression algébrique | 26–29 |
| 12 | Arbres algébriques : représentation graphique d’une expression | 30–32 |

# Syllabus — SQL

Source : `sources/cours.pdf` (M. Mosbah, S. Lombardy, ENSEIRB-MATMECA, 2026-2027). Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Introduction à SQL et catégories de requêtes | 4–6 |
| 2 | Création et modification du schéma : tables, types, contraintes, clés étrangères et intégrité de domaine (`CHECK`) | 8–19 |
| 3 | Mise à jour des données : `INSERT`, `DELETE` et `UPDATE` | 20–22 |
| 4 | Requêtes simples : `SELECT`, expressions, alias, `DISTINCT`, tri, opérateurs ensemblistes et conditions `WHERE` | 24–35 |
| 5 | Produit cartésien, jointures internes, équi-/thêta-/naturelles, jointures externes, jointures multiples et auto-jointures | 37–46 |
| 6 | Agrégats, `GROUP BY` et filtrage des groupes avec `HAVING` | 48–58 |
| 7 | Sous-requêtes : comparaisons, `ALL`, `SOME`, `EXISTS`, sous-requêtes dans `FROM` et `WITH` | 60–65 |
| 8 | Vues, `WITH LOCAL CHECK OPTION` et création de tables à partir d’une requête | 67–70 |

# Syllabus — Compléments SQL / PL/pgSQL

Source : `sources/complement_sql.pdf`. Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Scripts et structures de contrôle en PL/pgSQL | 2–4 |
| 2 | Procédures stockées et fonctions stockées | 5–6 |
| 3 | Déclencheurs (triggers), événements et accès à `OLD` / `NEW` | 7–9 |

# Syllabus — Concurrence et transactions

Source : `sources/ConcurrenceSGBD.pdf`. Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Transaction, états d’une transaction, commit et rollback | 2–3, 11–15 |
| 2 | Propriétés ACID : atomicité, cohérence, isolation et durabilité | 5–10 |
| 3 | Exécutions concurrentes, ordonnancements en série et entrelacés, sérialisabilité | 16–32 |
| 4 | Conflits, c-sérialisabilité et échanges d’opérations non conflictuelles | 33–39 |
| 5 | Graphe de précédence et test de c-sérialisabilité par acyclicité | 40–48 |
| 6 | Récupérabilité et ordre de validation des transactions dépendantes | 49–53 |
| 7 | Avortements en cascade et ordonnancements sans cascade | 54–56 |
| 8 | Objectifs de l’ordonnancement et compromis entre garanties et efficacité | 57–58 |
| 9 | Verrous partagés et exclusifs, compatibilité, attente et libération | 59–62 |
| 10 | Deadlock (blocage mutuel) et avortement d’une transaction | 63 |
| 11 | Verrouillage à deux phases tel que défini dans le cours : verrous S/X conservés jusqu’au commit, garanties de c-sérialisabilité et de récupérabilité | 64 |
| 12 | Estampilles : règles de lecture/écriture et annulation-relance | 65–83 |
| 13 | Transactions en SQL : début, `COMMIT`, `ROLLBACK` et gestion des deadlocks | 84 |

# Syllabus — Optimisation des BDD

Source : `sources/optimisationdesBDD.pdf` (S. Lombardy, ENSEIRB-MATMECA, 2026-2027). Pages = numéros de page du PDF.

| # | Concept | Pages |
|---|---|---|
| 1 | Modèle de coût en accès pages | 2 |
| 2 | Coût des sélections et index | 3–5, 16 |
| 3 | Arbres B+ et index primaire/secondaire | 6–15 |
| 4 | Algorithmes de jointure et coûts | 17–21 |
| 5 | Plans d’exécution et placement des sélections | 22–25 |
| 6 | Estimation des coûts et EXPLAIN | 26–28 |

## Repères dans le sujet de partiel 2025–2026

Les thèmes ci-dessus sont illustrés par les questions de `sources/examen25-26.pdf` et `sources/examen25-26-corr.pdf` : verrous et récupérabilité (question 1), conception conceptuelle et traduction relationnelle (question 2.1–2.2), algèbre relationnelle (question 2.3), dépendances fonctionnelles et formes normales (question 2.4), SQL (question 3).
