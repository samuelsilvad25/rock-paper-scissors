
function getHumanChoice() {
    a = prompt("Choose between rock, paper, or scissors.").toLowerCase();
    return a;
}

function getComputerChoice() {
    let a = Math.floor(Math.random() * (3) + 1);

    if (a === 1) return "rock";
    if (a === 2) return "paper";
    return "scissors";
}

function playRound(human, computer) {

    console.log(`You choose ${human}`);
    console.log(`computer choose ${computer}`);

    if ((human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")) {
        humanScore++;
        console.log("You earned 1 point.");
        return;
    }
    if (human === computer) {
        console.log("Draw");
        return;
    }
    if ((human === "rock" && computer === "paper") ||
        (human === "paper" && computer === "scissors") ||
        (human === "scissors" && computer === "rock")) {
        computerScore++;
        console.log("Computer earned 1 point.");
        return;
    }
}

function playGame() {

    for (let i = 0; i <= 4; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);

        console.log(`Your score: ${humanScore}`);
        console.log(`Computer score: ${computerScore}`);

        console.log("\n");
    }

    if (humanScore > computerScore) {
        console.log("Congratulations, you win!");
    }
    if (humanScore < computerScore) {
        console.log("You lost, good luck next time!");
    }
    if (humanScore === computerScore) {
        console.log("It was a draw.");
    }
}

let humanScore = 0;
let computerScore = 0;

playGame();
