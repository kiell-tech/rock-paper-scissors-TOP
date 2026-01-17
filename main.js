function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    // Logic to get the computer choice
    function getComputerChoice() {
        let randomNum = Math.floor(Math.random() * 3);
        let choice;

        if (randomNum === 0) {
            choice = "rock";
        } else if (randomNum === 1) {
            choice = "paper";
        } else if (randomNum === 2) {
            choice = "scissors";
        }

        return choice;
    }

    //  Logic to get the human choice
    function getHumanChoice() {
        let choice = prompt("Rock, Paper, or Scissors?");

        if (choice === null) {
            return null;
        }

        return choice.toLowerCase();
    }

    // function for playing a round - FIXED PARAMETER NAMES
    function playRound(humanChoice, computerChoice) {

        // For tie results
        if (computerChoice === humanChoice) {
            console.log(`It's a tie! Both players chose ${humanChoice}`);
            return;
        }

        if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
        } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
        }

        console.log(`Score - You: ${humanScore}, Computer: ${computerScore}`);
    }

    for (let i = 1; i <= 5; i++) {
        console.log(`\n--- Round ${i} ---`);

        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);
    }

    // Display final results
    console.log("\n=== GAME OVER ===");
    console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    
    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer won the game!");
    } else {
        console.log("It's a tie game!");
    }
}

playGame();