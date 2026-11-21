# 🪨📄✂️ Pedra, Papel e Tesoura (JavaScript)

Uma implementação clássica do jogo **Pedra, Papel e Tesoura** desenvolvida em JavaScript puro (Vanilla JS) para ser executada diretamente no console do navegador. Projeto construído como parte dos estudos de lógica de programação e fundamentos de desenvolvimento web (inspirado no currículo _The Odin Project_).

## 🎯 Funcionalidades

- **Jogada aleatória do computador:** Utiliza `Math.random()` e `Math.floor()` para sortear entre `pedra`, `papel` e `tesoura` com probabilidades iguais.
- **Interação com o usuário:** Captura a escolha do jogador humano via `prompt()` e normaliza o texto com `.toLowerCase()` para aceitar variações de maiúsculas e minúsculas.
- **Partida completa de 5 rodadas:** Executa automaticamente 5 rodadas consecutivas, contabilizando a pontuação de cada jogador e anunciando o vencedor ao final.
- **Reinício rápido:** Permite iniciar uma nova partida a qualquer momento chamando `playGame()` no console, sem necessidade de recarregar a página.

## 🛠️ Tecnologias Utilizadas

- **HTML5** (estrutura base para execução no navegador)
- **JavaScript (ES6+)** (lógica do jogo, manipulação de strings, arrays, condicionais, laços `for` e escopo de funções)

## 🚀 Como Executar o Projeto

Como o jogo utiliza a API `prompt()` do navegador, ele deve ser executado em um browser externo (Google Chrome, Firefox, Edge, etc.):

1. Clone este repositório:
   ```bash
   git clone [https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git](https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git)
   ```
