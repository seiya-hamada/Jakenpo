const result = document.querySelector(".result")
const humanScore = document.querySelector("#human-score")
const machineScore = document.querySelector("#machine-score")

let humanScoreNumber = 0
let machineScoreNumber = 0

const MATERIAL_OPTIONS = {
    ROCK: 'rock',
    PAPER: 'paper',
    SCISSORS: 'scissors'
}



const playHuman = (humanChoice) => {
    
    playTheGame(humanChoice, playMachine())


}

const playMachine = () => {
    const choices = ['rock', 'paper','scissors']
    const randomNumber = Math.floor(Math.random() * 3)

    return choices[randomNumber]


}

const playTheGame = (human, machine) => {

    if(human === machine){
        result.innerHTML = "EMPATE"
    } else if( 
        (human === 'paper' && machine === 'rock' ) || 
        (human === 'rock' && machine === 'scissors')|| 
        (human === "scissors" && machine === "paper") 
    ) {
        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        humanScoreNumber
        result.innerHTML = "VITÓRIA"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "DERROTA"
    }

}