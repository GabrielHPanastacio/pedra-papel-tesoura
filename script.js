function getComputerChoice(){    
    const opcoes = ['pedra', 'papel', 'tesoura'];
    const indiceAleatorio = Math.floor(Math.random() * opcoes.length);

    return opcoes[indiceAleatorio];
}

function getHumanChoice(){
    const escolha = prompt("Escolha: pedra, papel ou tesoura:");
    return escolha;
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;


function playRound(humanChoice, computerChoice){
    const human = humanChoice.toLowerCase();

    if (human === computerChoice) {
        console.log(`Empate! Ambos escolheram ${human}.`);
} else if ( (human === 'pedra' && computerChoice === 'tesoura') ||
            (human === 'papel' && computerChoice === 'pedra') ||
            (human === 'tesoura' && computerChoice === 'papel') 
        ) {
            humanScore++;
            console.log(`Você ganhou! ${human} vence ${computerChoice}.`);
    } else {
        computerScore++;
        console.log(`Você perdeu! ${computerChoice} vence ${human}.`);
}
 }

 for (let rodada = 1; rodada <= 5; rodada++) {
    console.log(`---Rodada ${rodada}---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
 }

console.log('===Fim do Jogo===');
console.log(`Placar -> Humano: ${humanScore} | Computador: ${computerScore}`);

if (humanScore > computerScore) {
    console.log("Parabéns! Você venceu a partida!");
  } else if (computerScore > humanScore) {
    console.log("O computador venceu a partida!");
  } else {
    console.log("A partida terminou empatada!");
  }
}

playGame();