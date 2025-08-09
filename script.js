const board = document.getElementById("game-board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset-btn");

let cells = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;
let vsAI = true; // Change to false for 2-player mode

// Winning combinations
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
];

// Create board cells
function createBoard() {
    board.innerHTML = "";
    cells = Array(9).fill(null);
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.addEventListener("click", handleClick);
        board.appendChild(cell);
    }
    statusText.textContent = `Player ${currentPlayer}'s turn`;
    gameActive = true;
}

function handleClick(e) {
    const index = e.target.dataset.index;

    if (cells[index] || !gameActive) return;

    cells[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add("taken");

    if (checkWin(currentPlayer)) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    if (!cells.includes(null)) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;

    // AI Move
    if (vsAI && currentPlayer === "O" && gameActive) {
        setTimeout(aiMove, 500);
    }
}

function aiMove() {
    const availableCells = cells.map((val, idx) => val ? null : idx).filter(v => v !== null);
    const randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
    const aiCell = document.querySelector(`[data-index='${randomIndex}']`);
    aiCell.click();
}

function checkWin(player) {
    return winPatterns.some(pattern => pattern.every(index => cells[index] === player));
}

resetBtn.addEventListener("click", createBoard);

createBoard();
