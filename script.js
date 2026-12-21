let humanScore = 0;
let computerScore = 0;

const roundResultEl = document.querySelector('#round-result');
const scoreEl = document.querySelector('#score');
const winnerEl = document.querySelector('#winner');
const buttons = document.querySelectorAll('#choices button');

function getComputerChoice() {
  const opcoes = ['pedra', 'papel', 'tesoura'];
  const indiceAleatorio = Math.floor(Math.random() * opcoes.length);

  return opcoes[indiceAleatorio];
}

function playRound(humanChoice, computerChoice) {
  if (humanScore >= 5 || computerScore >= 5) return;

  const human = humanChoice.toLowerCase();

  if (human === computerChoice) {
    roundResultEl.textContent = `Empate! Ambos escolheram ${human}.`;
  } else if (
    (human === 'pedra' && computerChoice === 'tesoura') ||
    (human === 'papel' && computerChoice === 'pedra') ||
    (human === 'tesoura' && computerChoice === 'papel')
  ) {
    humanScore++;
    roundResultEl.textContent = `Você ganhou! ${human} vence ${computerChoice}.`;
  } else {
    computerScore++;
    roundResultEl.textContent = `Você perdeu! ${computerChoice} vence ${human}.`;
  }

  scoreEl.textContent = `Você: ${humanScore} | Computador: ${computerScore}`;

  if (humanScore === 5) {
    winnerEl.textContent = 'Parabéns! Você venceu a partida!';
    buttons.forEach((btn) => (btn.disabled = true));
  } else if (computerScore === 5) {
    winnerEl.textContent = 'O computador venceu a partida!';
    buttons.forEach((btn) => (btn.disabled = true));
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const computerSelection = getComputerChoice();
    playRound(button.id, computerSelection);
  });
});