let humanScore = 0;
let computerScore = 0;

function getComputerChoise() {
    let choise = Math.floor(Math.random()*3)+1;
    if (choise === 1) return "rock";
    if (choise === 2) return "paper"
    return "scissors"
}

function findWinner(humanChoice, computerChoice) {
    if (humanChoice === computerChoice){
        return "Tie"
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return "You lose! Paper beats Rock"
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        return "You win! Rock beats Scissors"
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return "You win! Paper beats Rock"
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "You lose! Scissors beats Paper"
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "You lose! Rock beats Scissors"
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return "You win! Scissors beats Paper"
    } else {
        return "something went wrong, try to write properly! "
    }
}

function playRound(choose) {
    const computerSelection = getComputerChoise();
    const humanSelection = choose;

    let round = document.getElementById("round")
    round.textContent = findWinner(humanSelection, computerSelection)

    let score = document.getElementById("score")
    score.textContent = `Your score: ${humanScore} | Computer's score: ${computerScore}`

    let result = document.getElementById("result")

    if (humanScore >= 5 && computerScore < 5) {
        result.textContent = "You win the game!"
    } else if (humanScore < 5 && computerScore >= 5) {
        result.textContent = "Computer wins, bless great random!"
    } 
}


let btnRock = document.getElementById("btn-rock");
let btnPaper = document.getElementById("btn-paper");
let btnScissors = document.getElementById("btn-scissors");

btnRock.addEventListener("click", function(){
    playRound("rock");
});

btnPaper.addEventListener("click", function() {
    playRound("paper");
});

btnScissors.addEventListener("click", function() {
    playRound("scissors");
});