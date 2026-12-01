---
matiere: SystemeGestionBaseDonnee
---
# État d'apprentissage

| Concept | Statut | Dernière révision | Erreurs de compréhension |
|---|---|---|---|
| Modèle de coût en accès pages | fragile | 2026-10-07 |  |
| Coût des sélections et index | fragile | 2026-11-03 | Réponse correcte au parcours linéaire vs dichotomie, mais devinée. |
| Arbres B+ et index primaire/secondaire | fragile | 2026-10-07 | Initially confused B+ trees with flat arrays and thought secondary indexes store record copies; both distinctions were later answered correctly. |
| Algorithmes de jointure et coûts | non vu |  |  |
| Plans d’exécution et placement des sélections | non vu |  |  |
| Estimation des coûts et EXPLAIN | non vu |  |  |
| Dépendances fonctionnelles : dépendances directes, transitives et multiples | fragile | 2026-12-06 | Clés candidates obtenues par fermetures et minimalité; correct mais hésitant. |
| Première forme normale (1NF) : valeurs atomiques des attributs | fragile | 2026-12-06 | Identifie correctement une liste multivaluée en cellule comme violation de 1NF. |
| Deuxième forme normale (2NF) : dépendance à toute la clé composée | fragile | 2026-11-12 | A d’abord confondu dépendance à toute la clé et dépendance partielle; a corrigé après un exemple réduit. |
| Troisième forme normale (3NF) | fragile | 2026-12-06 | Réussit un cas à clé composée où 2NF tient mais une DF entre attributs non-clés viole 3NF; transfert simple confirmé. |
| Forme normale de Boyce–Codd (BCNF) et clés candidates | fragile | 2026-12-06 | Distingue attribut premier et superclé dans un cas à plusieurs clés candidates; réponse correcte et assurée. |
