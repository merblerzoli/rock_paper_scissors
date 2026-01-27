function getComputerChoice(){
    let randomChoice = Math.floor(Math.random() * 3) + 1;

    if(randomChoice === 1){
        return "rock";
    }
    else if(randomChoice === 2){
        return "paper";
    }
    else{
        return "scissors";
    }

}


function getHumanChoice(){
    let choice = prompt("Rock, Paper or Scissors?: ").toLowerCase();
    return choice;

}

 function playGame()
 {
 
    

    let humanScore = 0;
    let computerScore = 0;

    function playRound()
    {

        
    
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        if(humanSelection === "rock" && computerSelection === "paper"){
            console.log("You lose! Paper beats Rock")
            computerScore++;
        }
        else if(humanSelection === "rock" && computerSelection === "scissors"){
            console.log("You win! Rock beats Scissors");
            humanScore++;
        }
        else if(humanSelection === "rock" && computerSelection === "rock"){
            console.log("Draw");
            humanScore++;
            computerScore++;
        }
        else if(humanSelection === "paper" && computerSelection === "rock"){
            console.log("You win! Paper beats rock!")
            humanScore++;
        }
        else if(humanSelection === "paper" && computerSelection === "scissors"){
            console.log("You lose! Scissors beats Paper!")
            computerScore++;
        }
        else if(humanSelection === "paper" && computerSelection === "paper"){
            console.log("Draw");
            humanScore++;
            computerScore++;
        }
        else if(humanSelection === "scissors" && computerSelection === "rock"){
            console.log("You lose! Rock beats scissors");
            computerScore++;
        }
        else if(humanSelection === "scissors" && computerSelection === "paper"){
            console.log("You win! Scissors beats paper");
            humanScore++;
        }
        else{
            console.log("Draw");
            humanScore++;
            computerScore++;
        }

        console.log("computers score: " + computerScore);
        console.log("your score: " + humanScore);  
    }

        

        for(let i = 0; i < 5; i++){
            playRound();
        }
        if (computerScore > humanScore){
            console.log("You lost!");
        }
        else{
            console.log("You won!");
        }

}
 playGame();