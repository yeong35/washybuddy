const chooseCycle = document.querySelector(".choose-cycle");
const quickWashBtn = document.querySelector("#quick-wash");
const standardBtn = document.querySelector("#standard-cycle");
const heavyDutyBtn = document.querySelector("#heavy-duty");

const runningPage = document.querySelector(".running");
const donePage = document.querySelector(".done");
const timer = document.querySelector("#timer");
const washingMachine = document.querySelector("#washing-machine-img");

const pauseBtn = document.querySelector("#pause");
const restartBtn = document.querySelector("#restart");

const askingText = document.querySelector("#asking");

const audio = new Audio('./assets/rochick-8-bit-logo-291104.mp3');

const asking = [
  "Heavy load today, huh? <br> Let's pick a cycle.",
  "We'll clean this together. <br> Let's pick a cycle.",
  "One cycle at a time. <br> Let's pick a cycle.",
  "Messy mind? Let's fix it. <br> Let's pick a cycle."
]

const finishMsg = [
  "All clean. <br> Another load?",
  "Fresh and ready. <br> Another load?",
  "Mind refreshed. <br> Another load?",
  "That was a good cycle. <br> Another load?",
  "You did well. <br> Another load?"
]

const stoppedMsg = [
  "Oh! Wait",
  "Forgot something?",
  "Wanna pause and think?",
]
// timer elements
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// state
let intervalId = null;
let remainingSeconds = 0;
let isPaused = false;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function renderTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  minutesEl.textContent = pad2(m);
  secondsEl.textContent = pad2(s);
}

function showRunning() {
  washingMachine.src = './assets/spin_scale6.gif';

  chooseCycle.style.display = "none";
  runningPage.style.display = "block";
  donePage.style.display = "none";
}

function showChoose() {
  runningPage.style.display = "none";
  chooseCycle.style.display = "flex";
  donePage.style.display = "none";
}

function finished() {
  washingMachine.src = './assets/done.gif';

  chooseCycle.style.display = "none";
  runningPage.style.display = "none";
  donePage.style.display = "block";
}

function playAudio() {
  audio.play();
}

function stopTimer() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function startCountdown(durationSeconds) {
  stopTimer();
  remainingSeconds = durationSeconds;

  renderTime(remainingSeconds);

  intervalId = setInterval(() => {
    remainingSeconds -= 1;

    if (remainingSeconds <= 0) {
      stopTimer();
      remainingSeconds = 0;
      renderTime(0);

      finished();
      playAudio();
      return;
    }

    renderTime(remainingSeconds);
  }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  askingText.innerHTML = asking[Math.floor(Math.random() * asking.length)];
});

// ----- connect buttons -----
quickWashBtn.addEventListener("click", () => {
  showRunning();
  startCountdown(25 * 60); // Quick Wash: 25min
});

standardBtn.addEventListener("click", () => {
  showRunning();
  startCountdown(50 * 60);
});

heavyDutyBtn.addEventListener("click", () => {
  showRunning();
  startCountdown(75 * 60); // Heavy Duty: 50min
});

pauseBtn.addEventListener("click", () => {
  if (!isPaused) {
    stopTimer();
    washingMachine.src = "./assets/pause.gif";
    pauseBtn.textContent = "Ready to go?";
  } else {
    startCountdown(remainingSeconds);
    washingMachine.src = "./assets/spin_scale6.gif";
    pauseBtn.innerHTML = stoppedMsg[Math.floor(Math.random() * stoppedMsg.length)];
  }

  isPaused = !isPaused;
});

restartBtn.addEventListener("click", () => {
  showChoose();
  washingMachine.src = "./assets/done0.png";
  restartBtn.innerHTML = finishMsg[Math.floor(Math.random() * finishMsg.length)];
});


renderTime(0);