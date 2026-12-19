# lichess-analisi — a Claude skill that explains your Lichess games

Paste a Lichess game (PGN with the computer analysis) into Claude, say which player you are, and get back a page with the 5–7 moments that decided the game:

- an explanation of each moment in plain words, from your side of the board;
- an interactive Lichess-style board, with a red arrow for the move played and a green one for the better move;
- clickable lines to step through what happened and what was better;
- a short note on the clock when time trouble mattered, and a few rules to remember.

The texts and the page labels are in the language you write in. Labels are included for English, Italian, Spanish, French and German.

*Una skill per Claude che spiega le tue partite di Lichess: incolli la PGN annotata, dici chi sei, e ottieni una pagina con i momenti chiave spiegati, nella tua lingua, con scacchiere interattive.*

## Install

1. Download this repository (Code → Download ZIP) and unzip it.
2. Zip the `lichess-analisi` folder on its own (or download `lichess-analisi.skill` from the Releases page, if there is one).
3. Upload it to Claude as a skill (where your plan allows custom skills).

## Use

1. On Lichess, open a finished game and tap **Request a computer analysis**.
2. Export the **annotated PGN** (website: Share & export → Annotated PGN; app: analysis board menu → Share PGN).
3. Paste it into Claude and add your username, for example: *"Analyse my game, I'm ratatuia"*.

Without the computer analysis Claude can still comment on the game, but the page needs the engine evaluations.

## How it works

- `scripts/moments.js` reads the PGN, checks that every move is legal and lists the moves Lichess judged as inaccuracies, mistakes and blunders.
- Claude picks the key moments following fixed rules (your mistakes first, the opponent's decisive gifts, at most 7) and writes a `spec.json`.
- `scripts/build_page.js` checks every move of every line again and builds the page from `assets/template.html`.
- `scripts/i18n.js` holds the page labels and piece letters for each language. To add one, copy the `en` block and translate it.

## Credits

Not affiliated with Lichess. The board is drawn with [chessground](https://github.com/lichess-org/chessground) and the cburnett pieces, free software under the GPL, loaded from cdn.jsdelivr.net; when that is unreachable the page draws a simple board of its own. Evaluations come from the Lichess computer analysis included in the PGN.
