# PRODIGY_WD_03 — Neon Tic Tac Toe

**Task 3** of my Web Development internship at **Prodigy InfoTech** (March 2026).

A neon-themed Tic Tac Toe game with an AI opponent, local two-player mode, score tracking, and sound effects — built with vanilla HTML, CSS, and JavaScript.

## The task

Build a Tic Tac Toe web application that:

- lets users click cells to place their marks
- tracks game state and player turns
- detects wins and draws
- optionally supports playing against an AI

## What I built

**⚡ Neon Tic Tac Toe** — a 3×3 grid game with two modes and a neon visual style.

Features:

- **Player vs AI** — play against a computer opponent
- **Player vs Player** — local two-player mode
- **Scoreboard** — cumulative wins tracked for X and O across rounds
- **Status display** — shows whose turn it is, or the result
- **Sound effects** — audio feedback on click, win, and draw
- **Theme toggle** — switch the visual theme
- **Restart / New Game** — reset the current round, or clear scores entirely

## Tech stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (neon effects, grid layout) |
| Logic | Vanilla JavaScript |
| Audio | Web Audio / HTML5 audio |

No frameworks or libraries.

## Project structure

```
├── index.html    # Board grid, scoreboard, mode selector, controls
├── style.css     # Neon styling, grid layout, themes
└── script.js     # Game state, win detection, AI opponent, scoring, audio
```

## Running it

```bash
git clone https://github.com/SyedNasir165/PRODIGY_WD_03.git
cd PRODIGY_WD_03
```

Open `index.html` in your browser, or serve it locally:

```bash
python -m http.server 8000
```

## What I practised

- Modelling game state in an array and keeping the DOM in sync with it
- Win detection across all eight winning lines, plus draw detection
- Writing a computer opponent — deciding its move from the current board rather than at random
- Separating "restart round" from "reset scores", two operations users expect to behave differently
- Event delegation and guarding against clicks on already-filled cells

## Author

**Syed Nasir** — [GitHub](https://github.com/SyedNasir165) · [LinkedIn](https://www.linkedin.com/in/syednasir21/)
