
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const scoreText = document.getElementById("score");

let currentPlayer = "X";
let gameActive = true;
let xScore = 0;
let oScore = 0;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", () => {

        if (cell.textContent !== "" || !gameActive) {
            return;
        }

        cell.textContent = currentPlayer;

        if (checkWinner()) {
            statusText.textContent =
                "Player " + currentPlayer + " Wins!";

            if (currentPlayer === "X") {
                xScore++;
            } else {
                oScore++;
            }

            updateScore();
            gameActive = false;
            return;
        }

        if ([...cells].every(c => c.textContent !== "")) {
            statusText.textContent = "It's a Draw!";
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        statusText.textContent =
            "Player " + currentPlayer + "'s Turn";
    });
});

function checkWinner() {
    return winPatterns.some(pattern => {
        return pattern.every(index =>
            cells[index].textContent === currentPlayer
        );
    });
}

function updateScore() {
    scoreText.textContent =
        "X: " + xScore + " | O: " + oScore;
}

function restartGame() {
    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X's Turn";
}

resetBtn.addEventListener("click", restartGame);
