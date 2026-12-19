---
name: lichess-analisi
description: Analyses a Lichess chess game pasted as PGN (ideally annotated by the computer analysis): finds the key moments, explains them from the player's side in the user's language, and builds a page with interactive Lichess-style boards.
---

# Lichess game analysis

Use this when the user pastes a Lichess game in PGN format (headers like `[Event ...]`, `[White ...]`, then the moves) and wants it analysed, or asks you to analyse one of their games.

The result is a web page with 5–7 key moments. Each moment has an explanation and a Lichess-style board (chessground, brown board, cburnett pieces), with arrows for the move played and the better move, clickable lines, and a button to flip the board.

**Language.** Write everything for the user (chat replies, every text in the spec) in the language the user writes in, and set `"lang"` in the spec to match. The page's fixed labels and the piece letters in the move buttons follow `lang`. Available: `en`, `it`, `es`, `fr`, `de` (see `scripts/i18n.js`). For any other language, use `en` for the labels and still write the texts in the user's language; or add the language to `i18n.js` by copying the `en` block.

## 0. First checks

- **You need the annotated PGN.** If it has no `[%eval ...]`, ask the user to open the game on Lichess, tap "Request a computer analysis", then export the annotated PGN (website: Share & export → Annotated PGN; app: analysis board menu → Share PGN). Meanwhile you can give a general comment, but the page needs the engine evaluations.
- **The player's colour.** If the user gave their Lichess username, use it. Otherwise ask, or infer it from context, e.g. "I won" plus the result.

## 1. Find the candidates

Save the PGN to a file and run:

```
node scripts/moments.js game.pgn USERNAME
```

The script checks that every move is legal and lists every move Lichess judged. For each it prints: the `ply` index, who moved (YOU/OPP), the judgment, the evaluation, the clock, the engine's best line and how the game went on. At the end it shows each player's lowest clock time.

## 2. Pick the moments (fixed rules)

- **The player's errors:** Mistake, Blunder and "Lost forced checkmate sequence".
- **The opponent's gifts:** only if decisive, i.e. they hand over a win or a large advantage. They show what was or wasn't exploited.
- **Inaccuracies:** drop them, unless they set up a later error. Then mention them in that moment's text, or among the `rules`.
- **Errors of the same kind close together** share one theme. If they come in different positions they stay two moments, but the second title says so ("Second chance, same mistake").
- **At most 7 moments, in game order.** If there are more candidates, keep the worst ones: the biggest evaluation swing, or the ones that changed the result.
- **Clock:** if time was decisive (e.g. errors made with under 2–3 minutes while the opponent had much more), write a short paragraph in `time`. Otherwise leave it empty.

## 3. Write the explanations (fixed format)

For each moment:

- `title`: the lesson in a few words ("The king goes where there are pawns to eat").
- `move`: the move with the Lichess symbol, written with the piece letters of the user's language ("27...Rh5??" in English, "27...Th5??" in Italian).
- `eval`: the evaluation change from White's point of view, with the user's decimal separator ("from −2.5 to −0.3", "da −2,5 a −0,3", "from mate in 9 to −5.2").
- `text`: 2–4 simple sentences, no engine jargon. What happened, why it was wrong, what was better. Address the player directly ("you").
- `lines`: the variations, always in **English SAN**, because the script checks them. The page converts them to the user's piece letters by itself. Each line has `m` (the moves), `t` (type) and optionally `k` (label):
  - `"t": "played"`: the move played plus a few moves from the game, or the punishment that could have followed. It must start with the actual move in that position. Red arrow.
  - `"t": "best"`: the engine's best line. Take it from `best line`, usually 4–10 plies. Green arrow.
  - `"t": "alt"` (optional): any other line, e.g. "How White could have drawn". No arrow; `k` is required.
  - If `k` is missing for `played` or `best`, the page uses the standard label of `lang` ("Played"/"Better", "Giocato"/"Meglio"…). Set `k` only to say more ("Played: and then…").
- `ply`: the index from `moments.js`, i.e. the position before the move.

Finally:

- `h1`: a title that sums up the game ("You won, but nearly threw it away three times").
- `sub`: players with ratings, time control, opening, and "Tap a move to see the position." (in the user's language).
- `res`: the result and how it ended ("0–1 · checkmate on move 81").
- `rules`: 1–4 short rules to remember, drawn from the game's errors.
- In the texts, use the piece letters of the user's language (English K Q R B N, Italian R D T A C, Spanish R D T A C, French R D T F C, German K D T L S).

## 4. Build the page

Write `spec.json`:

```json
{
  "lang": "en",
  "color": "black",
  "h1": "...", "sub": "...", "res": "...",
  "moments": [
    {"title": "...", "move": "12...O-O??", "eval": "from +0.4 to +2.7 for White", "ply": 23,
     "text": "...",
     "lines": [{"t": "played", "m": ["O-O", "f4"]},
               {"t": "best", "m": ["Bxe5", "dxe5", "Nfd7"]}]}
  ],
  "time": "...",
  "rules": ["...", "..."]
}
```

Then run:

```
node scripts/build_page.js spec.json game.pgn analysis.html
```

The script stops with a list of errors if a move is illegal, a `ply` is wrong, the played line does not start with the move actually played, or `lang` is unknown. Fix the spec and run it again until it prints `OK`.

## 5. Deliver

- If you can create artifacts or web pages, deliver `analysis.html` that way. Otherwise send it as a file.
- The page loads the Lichess-style graphics from cdn.jsdelivr.net. If that is unreachable, it draws an equivalent simple board by itself.
- In chat, write only 2–3 sentences: the main theme of the game and the most important error. The rest is on the page.

## Notes

- Board graphics: chessground and cburnett pieces, free software under the GPL, credited in the footer. No Lichess logo or name presented as if the page were theirs.
- Older specs without `lang` get English labels, and line labels starting with "Giocato"/"Meglio" (or "Played"/"Better" and the other languages' labels) are still recognised as played/best.
