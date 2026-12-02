/* rock: 0, paper: 1, scissors: 2 */

function getComputerChoice() {
    let roll = Math.floor(Math.random() * 3);
    if (roll === 0) {
        return "rock";
    }
    else if (roll === 1) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

function startGame() {
    const container = document.getElementById("buttons");
    const startButton = document.getElementById("start");
    startButton.addEventListener("click", function () {
        container.removeChild(startButton);
        playGame();
    });
}

function endGame() {
    const container = document.getElementById("buttons");
    const restartButton = document.createElement("button");
    restartButton.textContent = "Play Again";
    container.replaceChildren();
    container.appendChild(restartButton);
    restartButton.addEventListener("click", function () {
        window.location.reload();
    });
}

function displayRoundResult(roundResult, humanScore, computerScore) {
    const scores = document.getElementById("scores");
    const roundResultElement = document.getElementById("round-results");
    roundResultElement.textContent = roundResult;
    scores.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        let choice = humanChoice.toLowerCase();
        if (choice === "rock") {
            if (computerChoice === "paper") {
                computerScore += 1
                displayRoundResult("You lose! Paper beats Rock", humanScore, computerScore);
            }
            else if (computerChoice === "scissors") {
                humanScore += 1
                displayRoundResult("You won! Rock beats scissors!", humanScore, computerScore);
            }
            else {
                displayRoundResult("Tie! Rock cannot beat rock!", humanScore, computerScore);
            }
        }
        else if (choice === "paper") {
            if (computerChoice === "rock") {
                humanScore += 1
                displayRoundResult("You won! Paper beats Rock", humanScore, computerScore);
            }
            else if (computerChoice === "scissors") {
                computerScore += 1
                displayRoundResult("You lose! Scissors beats paper!", humanScore, computerScore);
            }
            else {
                displayRoundResult("Tie! Paper cannot beat paper!", humanScore, computerScore);
            }
        }

        else {
            if (computerChoice === "rock") {
                computerScore += 1
                displayRoundResult("You lose! Rock beats scissors!", humanScore, computerScore);
            }
            else if (computerChoice === "paper") {
                humanScore += 1
                displayRoundResult("You won! Scissors beats paper!", humanScore, computerScore);
            }
            else {
                displayRoundResult("Tie! Scissors cannot beat scissors!", humanScore, computerScore);
            }
        }
    }

    function displayWinner(humanScore, computerScore) {
        if (humanScore === 5 || computerScore === 5) {
            if (humanScore > computerScore) {
                displayRoundResult("You won!", humanScore, computerScore);
                endGame();
            }
            else if (humanScore < computerScore) {
                displayRoundResult("Computer won!", humanScore, computerScore);
                endGame();
            }
        }
    }

    const container = document.getElementById("buttons");

    const rockButton = document.createElement("button");
    rockButton.textContent = "Rock";
    const paperButton = document.createElement("button");
    paperButton.textContent = "Paper";
    const scissorsButton = document.createElement("button");
    scissorsButton.textContent = "Scissors";

    container.appendChild(rockButton);
    container.appendChild(paperButton);
    container.appendChild(scissorsButton);

    rockButton.addEventListener("click", function () {
        playRound(this.textContent, getComputerChoice());
        displayWinner(humanScore, computerScore);
    });

    paperButton.addEventListener("click", function () {
        playRound(this.textContent, getComputerChoice());
        displayWinner(humanScore, computerScore);
    });

    scissorsButton.addEventListener("click", function () {
        playRound(this.textContent, getComputerChoice());
        displayWinner(humanScore, computerScore);
    });
}

startGame();