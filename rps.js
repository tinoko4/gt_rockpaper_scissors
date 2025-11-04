let humanScore = 0
let computerScore = 0


function getComputerChoice() {
    const choice = ["Rock", "Paper", "Scissors"];
    const randomOption = Math.floor(Math.random() * choice.length);
    return choice[randomOption];
}

console.log(getComputerChoice());


function getHumanChoice(){
    const choice = ["Rock", "Paper", "Scissors"];
    const randomOption = Math.floor(Math.random() * choice.length);
    const userChoice = (window.prompt("Type your choice below: Rock, Paper or Scissors"));
    return choice[randomOption];
}

console.log(getHumanChoice());