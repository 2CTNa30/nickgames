const cta = document.getElementById('ctaStart');
const startBtn = document.getElementById('btnStart');
const gameState = document.getElementById('gameState');
const bestTime = document.getElementById('bestTime');
const lastTime = document.getElementById('lastTime');

let waiting = false;
let readyAt = 0;
let timerId = null;
let best = null;

cta.addEventListener('click', () => {
  document.getElementById('jogo').scrollIntoView({ behavior: 'smooth' });
  startBtn.focus();
});

function setState(txt) {
  gameState.textContent = txt;
}

function randomDelay(min = 1000, max = 3000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function startRound() {
  if (waiting) return;
  setState("Aquecendo... aguarde o TURBO!");
  startBtn.disabled = true;
  startBtn.textContent = "Preparando...";

  timerId = setTimeout(() => {
    waiting = true;
    readyAt = performance.now();
    setState("TURBO! Clique já!");
    startBtn.textContent = "Clique!";
    startBtn.disabled = false;
  }, randomDelay());
}

function resetButton() {
  startBtn.textContent = "Iniciar Turbo";
  startBtn.disabled = false;
}

startBtn.addEventListener('click', () => {
  if (!waiting && timerId) {
    clearTimeout(timerId);
    timerId = null;
    setState("Muito cedo! Aguarde o TURBO.");
    resetButton();
    return;
  }

  if (waiting) {
    const delta = performance.now() - readyAt;
    lastTime.textContent = $;{delta.toFixed(0)} ms;
    if (best === null || delta < best) {
      best = delta;
      bestTime.textContent = $;{delta.toFixed(0)} ms;
      localStorage.setItem('recordeTurbo', best);
    }
    setState("Pronto");
    waiting = false;
    resetButton();
    return;
  }

  startRound();
});

// carregar recorde salvo
const saved = localStorage.getItem('recordeTurbo');
if (saved) {
  best = parseFloat(saved);
  bestTime.textContent = $;{best.toFixed(0)} ms;
}