// Interface labels and piece letters for the analysis page, one entry per language.
// To add a language, copy the "en" block, translate every value and set the piece letters
// (K Q R B N in that language). Keys used in the spec: "lang": "it" | "en" | "es" | "fr" | "de".
module.exports = {
  en: {
    pieces: {K: 'K', Q: 'Q', R: 'R', B: 'B', N: 'N'},
    played: 'Played', best: 'Better',
    title: 'Analysis', board: 'Chessboard',
    prev: 'Previous move', next: 'Next move', start: 'Start', flip: '⇅ Flip', flipAria: 'Flip board',
    before: 'Position before', arrows: 'red arrow: played, green: better', after: 'after',
    clock: 'The clock', rules: 'Remember',
    sideW: 'White', sideB: 'Black',
    footer: 'Evaluations and lines from the Lichess computer analysis. Numbers are from White’s point of view: positive favours White, negative favours Black. Board shown from {SIDE}’s side (you can flip it), drawn with chessground and the cburnett pieces (free software, GPL licence).',
    search: 'Annotated analysis of a chess game played on Lichess. Key moments with an interactive Lichess-style board: tap the move played or the engine’s better moves to see the position, with red and green arrows. Comments in English.'
  },
  it: {
    pieces: {K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C'},
    played: 'Giocato', best: 'Meglio',
    title: 'Analisi', board: 'Scacchiera',
    prev: 'Mossa precedente', next: 'Mossa successiva', start: 'Inizio', flip: '⇅ Ruota', flipAria: 'Ruota scacchiera',
    before: 'Posizione prima di', arrows: 'freccia rossa: giocato, verde: meglio', after: 'dopo',
    clock: 'L’orologio', rules: 'Da ricordare',
    sideW: 'chi ha il Bianco', sideB: 'chi ha il Nero',
    footer: 'Valutazioni e varianti dall’analisi del computer di Lichess. I numeri sono dal punto di vista del Bianco: positivo, meglio il Bianco; negativo, meglio il Nero. Scacchiera vista dal lato di {SIDE} (si può ruotare), disegnata con chessground e i pezzi cburnett (software libero, licenza GPL).',
    search: 'Analisi commentata di una partita di scacchi giocata su Lichess. Momenti chiave con scacchiera interattiva in stile Lichess: si toccano la mossa giocata o le mosse migliori del motore per vedere la posizione, con frecce rossa e verde. Commenti in italiano.'
  },
  es: {
    pieces: {K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C'},
    played: 'Jugado', best: 'Mejor',
    title: 'Análisis', board: 'Tablero',
    prev: 'Jugada anterior', next: 'Jugada siguiente', start: 'Inicio', flip: '⇅ Girar', flipAria: 'Girar tablero',
    before: 'Posición antes de', arrows: 'flecha roja: jugado, verde: mejor', after: 'tras',
    clock: 'El reloj', rules: 'Para recordar',
    sideW: 'las blancas', sideB: 'las negras',
    footer: 'Evaluaciones y variantes del análisis por ordenador de Lichess. Los números son desde el punto de vista de las blancas: positivo, mejor las blancas; negativo, mejor las negras. Tablero visto desde el lado de {SIDE} (se puede girar), dibujado con chessground y las piezas cburnett (software libre, licencia GPL).',
    search: 'Análisis comentado de una partida de ajedrez jugada en Lichess. Momentos clave con tablero interactivo al estilo Lichess: se toca la jugada hecha o las mejores del motor para ver la posición, con flechas roja y verde. Comentarios en español.'
  },
  fr: {
    pieces: {K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C'},
    played: 'Joué', best: 'Mieux',
    title: 'Analyse', board: 'Échiquier',
    prev: 'Coup précédent', next: 'Coup suivant', start: 'Début', flip: '⇅ Tourner', flipAria: 'Tourner l’échiquier',
    before: 'Position avant', arrows: 'flèche rouge : joué, verte : mieux', after: 'après',
    clock: 'La pendule', rules: 'À retenir',
    sideW: 'les Blancs', sideB: 'les Noirs',
    footer: 'Évaluations et variantes issues de l’analyse par ordinateur de Lichess. Les chiffres sont du point de vue des Blancs : positif, avantage aux Blancs ; négatif, avantage aux Noirs. Échiquier vu du côté des {SIDE} (on peut le tourner), dessiné avec chessground et les pièces cburnett (logiciel libre, licence GPL).',
    search: 'Analyse commentée d’une partie d’échecs jouée sur Lichess. Moments clés avec un échiquier interactif façon Lichess : on touche le coup joué ou les meilleurs coups du moteur pour voir la position, avec flèches rouge et verte. Commentaires en français.'
  },
  de: {
    pieces: {K: 'K', Q: 'D', R: 'T', B: 'L', N: 'S'},
    played: 'Gespielt', best: 'Besser',
    title: 'Analyse', board: 'Schachbrett',
    prev: 'Vorheriger Zug', next: 'Nächster Zug', start: 'Anfang', flip: '⇅ Drehen', flipAria: 'Brett drehen',
    before: 'Stellung vor', arrows: 'roter Pfeil: gespielt, grün: besser', after: 'nach',
    clock: 'Die Uhr', rules: 'Merken',
    sideW: 'Weiß', sideB: 'Schwarz',
    footer: 'Bewertungen und Varianten aus der Computeranalyse von Lichess. Die Zahlen gelten aus Sicht von Weiß: positiv besser für Weiß, negativ besser für Schwarz. Brett aus Sicht von {SIDE} (drehbar), gezeichnet mit chessground und den cburnett-Figuren (freie Software, GPL-Lizenz).',
    search: 'Kommentierte Analyse einer auf Lichess gespielten Schachpartie. Schlüsselmomente mit interaktivem Brett im Lichess-Stil: Antippen des gespielten Zuges oder der besseren Engine-Züge zeigt die Stellung, mit rotem und grünem Pfeil. Kommentare auf Deutsch.'
  }
};
