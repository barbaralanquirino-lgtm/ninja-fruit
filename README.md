# 🍉 Fruit Ninja — HTML, CSS, JavaScript & Visão Computacional

Jogo estilo **Fruit Ninja** desenvolvido com HTML5 Canvas, CSS3, JavaScript puro e rastreamento de mãos via webcam utilizando **MediaPipe Hands**.

## ✨ Funcionalidades

- **Telas completas**: Tela Inicial (com escolha de modo), Tela de Jogo (HUD com Placar, Recorde, Moedas e Vidas), Lojinha e Tela de Game Over.
- **Mecânica clássica**:
  - Frutas lançadas da base com ângulo e força aleatórios, sempre mantidas dentro da tela.
  - **3 vidas**: deixar uma fruta cair sem cortar desconta 1 vida (com proteção de **2 segundos** entre perdas consecutivas). `0` vidas = Game Over imediato.
  - **Bombas**: nascem separadas das frutas; se cortadas, encerram a partida na hora.
- **Combo & Power-ups**:
  - Cortar **3 ou mais frutas** juntas ativa um **Combo** com pontos bônus e dispara automaticamente um Power-up: **⚡ 2x Pontos** ou **❄️ Câmera Lenta**.
- **Fruta Gigante Boss**:
  - Aparece após atingir **25 pontos** (e depois a cada 25–35 pontos), exigindo **5 cortes** para ser derrotada e garantindo bônus de pontos.
- **Lojinha & Progressão**:
  - Cada ponto marcado gera **1 moeda** acumulada entre partidas (`localStorage`).
  - Compre e equipe **Fundos**, **Sets de Frutas** e **Lâminas** com diferentes cores e brilhos.
  - **Highscore** salvo automaticamente com destaque de **Novo Recorde**.
- **Efeitos Sonoros**: sintetizados diretamente no navegador com a **Web Audio API** (sem arquivos externos).
- **Modo Câmera (Visão Computacional)**:
  - Usa a webcam em tela cheia como fundo e rastreia **as duas mãos simultaneamente**, cada dedo indicador como uma lâmina independente.
  - **☝️ Indicador levantado**: ativa a lâmina e corta.
  - **✊ Mão fechada**: pausa o corte.
  - **👍 Joinha**: inicia ou recomeça a partida.
  - Ajuste de sensibilidade do indicador (`1.0x` a `3.0x`) no menu inicial.

## 🚀 Como Executar

Para usar o modo **Câmera (Visão Computacional)** sem bloqueios de permissão ou CORS do navegador, execute o projeto através de um servidor local:

```bash
make run
```

Ou diretamente com Python:

```bash
python -m http.server 8000
```

Depois, abra no navegador: `http://localhost:8000`

## 📁 Estrutura do Projeto

- `index.html` — Estrutura das telas, HUD, Lojinha e elementos da webcam.
- `style.css` — Estilização das telas, cartões, HUD e vídeo em tela cheia.
- `script.js` — Lógica do jogo, física, áudio, loja e integração com MediaPipe Hands.
- `Makefile` — Comando `make run` para subir o servidor local.
