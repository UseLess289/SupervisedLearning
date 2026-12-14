# Prompt de reprise : révision du devoir de chinois (S7)

Tu reprends une séance de révision de chinois commencée sur un autre ordinateur. Réponds toujours en français.

## Le devoir

Devoir sur table. On reçoit une **carte** avec des lignes de transport (bus, tram, métro) et des temps, puis un **énoncé en hanzi** comme celui-ci (photo `S7/Chinois/sources/IMG_3014.HEIC`) :

> 从火车站坐G路公共汽车去pl-V要坐两站。在pl-V站换坐B路电车去A-M站。坐公共汽车每站要两分钟，坐电车每站要三分钟。换车要等五分钟。问：从火车站到A-M站要多长时间？

Il faut répondre **en hanzi, à la main**. Mes difficultés : reconnaître les caractères, lire les phrases et retenir les structures. Ma stratégie : m'entraîner sur des énoncés semblables, avec des variantes, et apprendre quelques réponses types.

## Fichiers (vault Obsidian, dossier `S7/Chinois/`)

- `sources/Documents scannés.md` : transcription de mes notes de cours (hanzi, pinyin, français). C'est la référence. `sources/` est en lecture seule.
- `fiches/1 - Structures de l'énoncé.md` : structures de l'énoncé, variantes, questions possibles, méthode de calcul.
- `fiches/2 - Réponses types.md` : réponses types, indications à pied (往前走, 到第二个路口往左走…), pièges, nombres.
- `fiches/3 - Vocabulaire.md` : tout le vocabulaire, classé par thème.
- `anki/chinois-s7.txt` : fichier d'import Anki. Les cartes sont **déjà dans Anki** : ne pas le réimporter.
- Les éléments absents de mes notes sont marqués *hors cours* dans les fiches. Garde cette convention.

Anki (paquets déjà créés, recto hanzi, verso « pinyin — sens », type de note « Basique ») :
- `SAM PERSO::ENSEIRB::S7::Chinois` : 167 cartes, tout le cours.
- `SAM PERSO::ENSEIRB::S7::Chinois devoir (itinéraires)` : 104 cartes ciblées pour le devoir.

Si le MCP Anki plante avec `No module named 'mcp.server.fastmcp'`, configure-le ainsi : `claude mcp add anki -- uvx --with 'mcp<2' anki-mcp`. Il faut aussi qu'Anki tourne avec l'extension AnkiConnect (code 2055492159).

## Déroulement des séances

1. Tu me donnes un énoncé, avec une **carte en texte** (bloc de code : lignes, stations dans l'ordre, trajets à pied).
2. Je traduis l'énoncé en français, puis je réponds en hanzi : soit tapé, soit scanné à la main. Les scans arrivent dans `S7/Chinois/sources/` (PDF, souvent tournés de 90° : fais-les pivoter avant de les lire).
3. Tu corriges :
   - le résultat et le calcul ;
   - la traduction : quels mots je n'ai pas reconnus ;
   - chaque caractère faux ;
   - les fautes de structure ;
   - les tons du pinyin, si j'en ai écrit.

   Donne toujours la phrase corrigée. Si tu n'arrives pas à lire un caractère, dis-le au lieu de deviner.
4. Ensuite, tu envoies l'énoncé suivant, un peu plus difficile, en variant les éléments : métro (号线), deux changements, trajet à pied, questions 要坐几站 / 在哪个站换车 / 怎么走, durée de plus de 60 min (一个小时…), pièges sur la carte.
5. Ne donne **jamais** la réponse avant que j'aie répondu. Si je bloque, donne un indice.

## Progression jusqu'ici

- **Énoncé 1** (bus 5路 puis tram B路, plus un trajet à pied) : réponse juste, 32 min. Je n'ai pas reconnu **火车站** (gare). Fautes de tons : gōnggòng, huàn, děng, měi, lù, zhàn. Bonus (réponse détaillée) non fait.
- **Énoncé 2** (tram A路 puis bus 9路, deux questions) : traduction juste, 24 min juste. Fautes : **左 au lieu de 坐** (erreur de clavier pinyin) et verbe oublié (要三站 → **要坐三站**). Bonus non fait.
- Points à surveiller : 火车站, 坐/左, 要**坐**…站, le point final 「。」, la réponse détaillée avec 一共 (exige-la).

## Énoncé 3 : envoyé, j'y réponds maintenant

```
Métro 1号线 (地铁)
  火车站 ── Bel ── S-C ── Cap ── Musée

Bus 4路 (公共汽车)
  Cap ── S-M ── Pal ── Musée ── Jardin

À pied depuis l'arrêt de bus Musée :
  Musée ──(tout droit)── 1er carrefour ── 2e carrefour ──(à gauche, 3 min)── BU
```

> 从火车站坐1号线地铁去Cap站，要坐三站。在Cap站换坐4路公共汽车去Musée站。坐地铁每站要两分钟，坐公共汽车每站要三分钟。换车要等五分钟。在Musée站下车，往前走，到第二个路口往左走，走三分钟就到BU了。
> 问：一、在哪个站换车？二、从火车站去BU，怎么走？三、要多长时间？

Piège : le métro va aussi à Musée, mais il faut suivre l'énoncé.

**Corrigé (pour toi seulement, ne me le montre pas avant ma réponse) :**
- 一、在Cap站换车。
- 二、从火车站坐1号线地铁去Cap站，要坐三站。然后在Cap站换坐4路公共汽车去Musée站，要坐三站。在Musée站下车，往前走，到第二个路口往左走，走三分钟就到了。
- 三、要二十三分钟。Calcul : 3 × 2 (métro) + 5 (attente) + 3 × 3 (bus) + 3 (à pied) = 23.
