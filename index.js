/**
 * Returns a random integer between 0 and max, not including max.
 */
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    switch (getRandomInt(3)) {
        case 0:
            return "Rock";
        case 1:
            return "Paper";
        default:
            return "Scissor";
    }
}

function getHumanChoice() {
    let playerChoice = Number(prompt("Enter a choice!\n1: Rock, 2: Paper, 3: Scissors"));
    switch (playerChoice - 1) {
        case 0:
            return "Rock";
        case 1:
            return "Paper";
        default:
            return "Scissor";
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`${humanChoice} (you) vs ${computerChoice}. Draw!`);
    } else if ((humanChoice === "Rock" && computerChoice === "Scissor") ||
                (humanChoice === "Scissor" && computerChoice === "Paper") ||
                (humanChoice === "Paper" && computerChoice === "Rock")) {
        humanScore++;
        console.log(`${humanChoice} (you) vs ${computerChoice}. Human won round!`)
    } else {
        computerScore++;
        console.log(`${humanChoice} (you) vs ${computerChoice}. Computer won round!`)
    }
}

function playGame(rounds) {
    if (rounds > 15 || rounds < 1) {
        console.log("Valid # rounds is between 1-15")
        return;
    }

    for (let i = 0; i < rounds; i++) {
        playRound(getHumanChoice(), getComputerChoice());
        console.log(`Human: ${humanScore} points\nComputer: ${computerScore} points`);
    }
}

function printEndResults() {
    if (humanScore > computerScore) {
        console.log("Human won the match!!!!")
    } else if (humanScore < computerScore) {
        console.log("Computer won the match!!!!!!!!");
    } else {
        console.log("The game was a draw!!")
    }
}

let humanScore = 0;
let computerScore = 0;

const nbrOfRounds = Number(prompt("Enter how many rounds to play (1-15):"))
playGame(nbrOfRounds);

