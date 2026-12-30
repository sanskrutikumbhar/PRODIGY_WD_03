let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function play(index) {
    if (board[index] !== "" || gameOver) {
        return;
    }

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    if (checkWinner()) {
        message.textContent = "Player " + currentPlayer + " wins!";
        gameOver = true;
    } else if (!board.includes("")) {
        message.textContent = "It's a draw!";
        gameOver = true;
    } else {
        if (currentPlayer === "X") {
            currentPlayer = "O";
        } else {
            currentPlayer = "X";
        }

        message.textContent = "Player " + currentPlayer + "'s turn";
    }
}

function checkWinner() {
    for (let pattern of winningPatterns) {
        let a = pattern[0];
        let b = pattern[1];
        let c = pattern[2];

        if (board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]) {
            return true;
        }
    }

    return false;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    cells.forEach(function(cell) {
        cell.textContent = "";
    });

    message.textContent = "Player X's turn";
}
