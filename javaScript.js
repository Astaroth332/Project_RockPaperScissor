function getComputerChoice()
{
    let array = ['rock', 'paper', 'scissor'];
    let randomNum = Math.floor(Math.random() * 3);
    return array[randomNum];
}


function playGame()
{
    const gameResult = document.querySelector(".gameResult");
    let computerScore  = 0;
    let humanScore = 0;

    const roundResult = document.querySelector('.roundResult');

    function playRound(humanChoice, ComputerChoice)
    {
        const caseInsensitiveHumanChoice = humanChoice.toLowerCase();

        if(caseInsensitiveHumanChoice === 'rock' && ComputerChoice === 'scissor' || 
        caseInsensitiveHumanChoice === 'scissor' && ComputerChoice === 'paper' ||
        caseInsensitiveHumanChoice === 'paper' && ComputerChoice === 'rock'
        )
        {
            humanScore++;
            console.log( "human" +humanScore)
            roundResult.textContent = `You win!, ${caseInsensitiveHumanChoice.at(0).toUpperCase() + caseInsensitiveHumanChoice.slice(1)} beats ${ComputerChoice.at(0).toUpperCase() + ComputerChoice.slice(1)}`;
        }
        else if (caseInsensitiveHumanChoice === ComputerChoice)
        {
            roundResult.textContent = "Draw";
        }
        else
        {
            computerScore++;
            console.log("computer" + computerScore)
            roundResult.textContent = `You lose!, ${caseInsensitiveHumanChoice.at(0).toUpperCase() + caseInsensitiveHumanChoice.slice(1)} beats ${ComputerChoice.at(0).toUpperCase() + ComputerChoice.slice(1)}`;
        }
    }

    const choices = document.querySelector(".choices");

    choices.addEventListener('click', (e) => {
    const choiceBtn = e.target;
    let humanChoice = "";
    
        switch(choiceBtn.id)
        {
            case "Rock" :
                humanChoice = "rock";
                
            break;
            case "Paper" :
                humanChoice = "paper";
                
            break;
            case "Scissor" :
                humanChoice = "rock";
                
            break;
        }

        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);    

        let gameOver = false;

        const rockButton = document.querySelector("#Rock");
        const paperButton = document.querySelector("#Paper");
        const scissorButton = document.querySelector("#Scissor");

        if (humanScore >= 5)
        {
            gameResult.textContent = `You win with the score ${humanScore} and computer score ${computerScore}`;
            gameOver = true;
        }
        else if(computerScore >= 5)
        {
            gameResult.textContent = `You lose with the score ${humanScore} and computer score ${computerScore}`;
            gameOver = true;
        }

        if (gameOver)
        {
            rockButton.disabled = true;
            paperButton.disabled = true;
            scissorButton.disabled = true;
            return
        }
    })
}

playGame();

