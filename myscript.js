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

       
    function playRound(humanSelection)
    {

        
    
        
        let computerSelection = getComputerChoice();
        if(humanSelection === "rock" && computerSelection === "paper"){
            result.textContent = "You lose! Paper beats Rock";
            computerScore++;
        }
        else if(humanSelection === "rock" && computerSelection === "scissors"){
            result.textContent = "You win! Rock beats Scissors";
            humanScore++;
        }
        else if(humanSelection === "rock" && computerSelection === "rock"){
            result.textContent = "Draw";
            humanScore++;
            computerScore++;
        }
        else if(humanSelection === "paper" && computerSelection === "rock"){
            result.textContent = "You win! Paper beats rock!";
            humanScore++;
        }
        else if(humanSelection === "paper" && computerSelection === "scissors"){
            result.textContent =  "You lose! Scissors beats Paper!";
            computerScore++;
        }
        else if(humanSelection === "paper" && computerSelection === "paper"){
            result.textContent = "Draw";
            humanScore++;
            computerScore++;
        }
        else if(humanSelection === "scissors" && computerSelection === "rock"){
            result.textContent =  "You lose! Rock beats scissors";
            computerScore++;
        }
        else if(humanSelection === "scissors" && computerSelection === "paper"){
            result.textContent = "You win! Scissors beats paper" ;
            humanScore++;
        }
        else{
            result.textContent = "Draw";
            humanScore++;
            computerScore++;
        }

        result.textContent = "-- computers score: " + computerScore +  " -- your score: " + humanScore;
 
         if(humanScore == 5){
            result.textContent = "You won"
        }
        else if(computerScore == 5){
            result.textContent = "You lost;"
        }

    }


        // for(let i = 0; i < 5; i++){
        //     playRound();
        // }
        // if (computerScore > humanScore){
        //     console.log("You lost!");
        // }
        // else{
        //     console.log("You won!");
        // }

    
    const rock = document.createElement("button");
    rock.textContent = "Ko";
    const paper = document.createElement("button");
    paper.textContent = "Papir";
    const scissor = document.createElement("button")
    scissor.textContent = "Ollo";


    rock.addEventListener('click', () => {
        playRound("rock");
    })

    paper.addEventListener('click', () => {
        playRound("paper");
    })

    scissor.addEventListener('click', () => {
        playRound("scissors");
    })

    const result = document.createElement("div");
    document.body.appendChild(result);
    document.body.appendChild(rock)
    document.body.appendChild(paper)
    document.body.appendChild(scissor)







}
 playGame();