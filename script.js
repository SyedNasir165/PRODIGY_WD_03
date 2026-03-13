const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restart");
const newGameBtn = document.getElementById("newGame");
const themeToggle = document.getElementById("themeToggle");
const modeSelect = document.getElementById("mode");

const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});

restartBtn.onclick = restartGame;
newGameBtn.onclick = newGame;

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
};

function handleClick() {

  const index = this.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  move(index, currentPlayer);

  if (checkWinner(currentPlayer)) return;

  if (modeSelect.value === "ai") {
    setTimeout(aiMove, 400);
  } else {
    switchPlayer();
  }
}

function move(index, player) {

  board[index] = player;
  cells[index].textContent = player;

  clickSound.currentTime = 0;
  clickSound.play();
}

function switchPlayer() {

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer} Turn`;
}

function aiMove() {

  const empty = board
    .map((v,i) => v === "" ? i : null)
    .filter(v => v !== null);

  const moveIndex = empty[Math.floor(Math.random() * empty.length)];

  board[moveIndex] = "O";
  cells[moveIndex].textContent = "O";

  clickSound.currentTime = 0;
  clickSound.play();

  if (checkWinner("O")) return;

  currentPlayer = "X";
  statusText.textContent = "Player X Turn";
}

function checkWinner(player) {

  const win = winPatterns.some(pattern =>
    pattern.every(index => board[index] === player)
  );

  if (win) {

    statusText.textContent = `Player ${player} Wins!`;
    gameActive = false;

    winSound.play();

    if (player === "X") {
      scoreX++;
      document.getElementById("scoreX").textContent = scoreX;
    } else {
      scoreO++;
      document.getElementById("scoreO").textContent = scoreO;
    }

    return true;
  }

  if (!board.includes("")) {

    statusText.textContent = "Draw!";
    gameActive = false;

    drawSound.play();
    return true;
  }

  return false;
}

function restartGame() {

  board = ["","","","","","","","",""];
  cells.forEach(cell => cell.textContent = "");

  gameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X Turn";
}

function newGame() {

  restartGame();

  scoreX = 0;
  scoreO = 0;

  document.getElementById("scoreX").textContent = 0;
  document.getElementById("scoreO").textContent = 0;
}