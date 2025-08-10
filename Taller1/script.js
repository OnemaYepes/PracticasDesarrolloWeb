let pos1 = 0;
let pos2 = 0;
const goal = 500;
let is_playing = false;
let name1;
let name2;
let health1 = 100;
let health2 = 100;
const damage = 20;

function setupGame() {
  name1 = prompt("Nombre del Guerrero 1 (tecla A):", "Guerrero 1");
  name2 = prompt("Nombre del Guerrero 2 (tecla P):", "Guerrero 2");

  document.getElementById("player1").innerText = name1;
  document.getElementById("player2").innerText = name2;

  document.getElementById("instructions").innerText = `¡Prepárense para la batalla, ${name1} y ${name2}!
  ¡${name1} presiona la tecla A y ${name2} presiona la tecla P para atacar!`;

  setHealthBars();
  startGame();
}


function setHealthBars() {
  document.getElementById("lifeBar1").style.width = `${health1}%`;
  document.getElementById("lifeBar2").style.width = `${health2}%`;

  document.getElementById("lifeBar1").style.backgroundColor = health1 <= 40 ? "rgba(212, 36, 36, 0.8)" : "rgba(0, 205, 58, 0.8)";
  document.getElementById("lifeBar2").style.backgroundColor = health2 <= 40 ? "rgba(212, 36, 36, 0.8)" : "rgba(0, 205, 58, 0.8)";
}

function startGame() {
  is_playing = false;
  pos1 = 0;
  pos2 = 0;
  document.getElementById("o_player1").style.left = `${pos1}px`;
  document.getElementById("o_player2").style.left = `${pos2}px`;
  document.getElementById("message").innerText = "";
  startCountdown();
}

function startCountdown() {
  let counter = 3;
  const countdown = document.getElementById("countdown");
  countdown.innerText = `Comienza en: ${counter}`;
  const interval = setInterval(() => {
    counter--;
    countdown.innerText = `Comienza en: ${counter}`;
    if (counter === 0) {
      clearInterval(interval);
      countdown.innerText = "¡AHORA!";
      is_playing = true;
      setTimeout(() => {
        countdown.innerText = "";
      }, 500);
    }
  }, 1000);
}

document.addEventListener("keydown", (event) => {
  if (!is_playing) return;

  if (event.key === "a") {
    pos1 += 10;
    document.getElementById("o_player1").style.left = `${pos1}px`;
    if (pos1 >= goal) {
      checkWin(name1);
    }
  } else if (event.key === "p") {
    pos2 += 10;
    document.getElementById("o_player2").style.left = `${pos2}px`;
    if (pos2 >= goal) {
      checkWin(name2);
    }
  }
});

function checkWin(player) {
  is_playing = false;

  if (player === name1) {
    health2 -= damage;
  } else {
    health1 -= damage;
  }
  setHealthBars();

  if (health1 <= 0 || health2 <= 0) {
    showFinalWinner();
  } else {
    setTimeout(() => {
      startGame();
    }, 2000);
  }
}

function showFinalWinner() {
  document.getElementById("finalScreen").style.display = "flex";
  if (health1 <= 0) {
    document.getElementById("winnerText").innerText = `¡${name2} ha ganado!`;
  } else {
    document.getElementById("winnerText").innerText = `¡${name1} ha ganado!`;
  }
}

setupGame();