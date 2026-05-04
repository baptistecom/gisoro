let board = [];
let currentPlayer = 1;

const boardDiv = document.getElementById("board");
const messageEl = document.getElementById("message");
const turnEl = document.getElementById("turn");

function reset() {
  board = Array(32).fill(0);

  for (let i = 8; i < 16; i++) board[i] = 4;
  for (let i = 24; i < 32; i++) board[i] = 4;

  currentPlayer = 1;
  messageEl.textContent = "Game restarted";

  render();
}

function pitClass(i) {
  return i < 16 ? "bottom" : "top";
}

function isPlayersPit(i) {
  return currentPlayer === 1 ? i < 16 : i >= 16;
}

function isPlayable(i) {
  return isPlayersPit(i) && board[i] > 1;
}

function next(i) {
  return (i + 1) % 32;
}

function move(index) {
  if (!isPlayable(index)) return;

  let seeds = board[index];
  board[index] = 0;
  let i = index;

  // Sowing
  while (seeds > 0) {
    i = next(i);
    if (!isPlayersPit(i)) continue;
    board[i]++;
    seeds--;
  }

  // Relay
  while (board[i] > 1) {
    seeds = board[i];
    board[i] = 0;

    while (seeds > 0) {
      i = next(i);
      if (!isPlayersPit(i)) continue;
      board[i]++;
      seeds--;
    }
  }

  // Capture
  let opp1 = (i + 16) % 32;
  let opp2 = (i + 17) % 32;

  if (board[i] > 1 && board[opp1] > 0 && board[opp2] > 0) {
    let captured = board[opp1] + board[opp2];
    board[opp1] = 0;
    board[opp2] = 0;
    board[i] += captured;
    messageEl.textContent = "🔥 Capture!";
  } else {
    messageEl.textContent = "Move played";
  }

  // Game End
  let pits = board.filter((v, idx) => isPlayersPit(idx));
  if (pits.every(v => v <= 1)) {
    messageEl.textContent = "🏆 Player " + currentPlayer + " Wins!";
    render();
    return;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;

  render();
}

function render() {
  boardDiv.innerHTML = "";

  board.forEach((pit, index) => {
    const div = document.createElement("div");
    div.className = "pit " + pitClass(index);

    if (isPlayable(index)) {
      div.classList.add("active");
    }

    div.textContent = pit;
    div.onclick = () => move(index);

    boardDiv.appendChild(div);
  });

  turnEl.textContent = "Player " + currentPlayer + "'s Turn";
  turnEl.className = currentPlayer === 1 ? "player1" : "player2";
}

// Start game
reset();