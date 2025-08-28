const CHOICES = ["Rock", "Paper", "Scissors"];

/**
 * Returns a random integer between 0 and max, not including max.
 */
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    return CHOICES[getRandomInt(3)];
}

function getHumanChoice() {
    let playerChoice = Number(prompt("Enter a choice!\n1: Rock, 2: Paper, 3: Scissors"));
    if (playerChoice < 1 || playerChoice > 3) {
        throw Error("Invalid Input: Choose between 1-3")
    }
    return CHOICES[playerChoice - 1];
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

function playGame(rounds = 5) {
    if (rounds > 15 || rounds < 1) {
        throw Error("Valid amount of rounds is between 1-15")
    }

    for (let i = rounds - 1; i >= 0; i--) {
        playRound(getHumanChoice(), getComputerChoice());
        console.log(`Human: ${humanScore} points\nComputer: ${computerScore} points\nRounds left: ${i}`);
    }
}

function printEndResult() {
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
printEndResult();

