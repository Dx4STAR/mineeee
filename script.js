const introText =
  "Lo, gentle heart, a path unfolds, embroidered with our moments, awaiting thy touch…";

const questions = [
  {
    q: "Who does Raj love the most?",
    options: ["A) Vaiga", "B) Vaiga", "C) Vaiga", "D) Vaiga"],
  },
  {
    q: "Who is the most beautiful girl in the whole wide world?",
    options: ["A) Vaiga", "B) Vaiga", "C) Vaiga", "D) Vaiga"],
  },
  {
    q: "Who is Raj's everything?",
    options: ["A) Vaiga", "B) Vaiga", "C) Vaiga", "D) Vaiga"],
  },
];

const screens = {
  intro: document.getElementById("introScreen"),
  quiz: document.getElementById("quizScreen"),
  reward: document.getElementById("rewardScreen"),
};

const introHeading = document.getElementById("introHeading");
const continueBtn = document.getElementById("continueBtn");
const questionCount = document.getElementById("questionCount");
const quizQuestion = document.getElementById("quizQuestion");
const optionsContainer = document.getElementById("optionsContainer");
const floatingBg = document.querySelector(".floating-bg");
const cursorTrail = document.getElementById("cursorTrail");
const muteBtn = document.getElementById("muteBtn");

let qIndex = 0;
let audioCtx;
let gainNode;
let oscillator;
let musicOn = false;

function switchScreen(target) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[target].classList.add("active");
}

function typeWriter(text, speed = 42) {
  let i = 0;
  const timer = setInterval(() => {
    introHeading.textContent += text[i] || "";
    i += 1;
    if (i > text.length) clearInterval(timer);
  }, speed);
}

function spawnFloaty(parent = floatingBg, x = Math.random() * window.innerWidth, y = window.innerHeight + 20) {
  const shapes = ["💖", "✨", "🌸", "💫"];
  const el = document.createElement("span");
  el.className = "floaty";
  el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty("--x-shift", `${(Math.random() - 0.5) * 140}px`);
  el.style.animationDuration = `${4 + Math.random() * 5}s`;
  parent.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}

function burst(x, y) {
  const burstShapes = ["💖", "✨", "🎉", "💞", "🌟"];
  for (let i = 0; i < 22; i += 1) {
    const el = document.createElement("span");
    el.className = "burst";
    el.textContent = burstShapes[Math.floor(Math.random() * burstShapes.length)];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--tx", `${(Math.random() - 0.5) * 180}px`);
    el.style.setProperty("--ty", `${(Math.random() - 0.5) * 180}px`);
    floatingBg.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

function renderQuestion() {
  const current = questions[qIndex];
  questionCount.textContent = `Question ${qIndex + 1} of ${questions.length}`;
  quizQuestion.textContent = current.q;
  optionsContainer.innerHTML = "";

  current.options.forEach((optionText) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.addEventListener("click", (ev) => {
      const rect = ev.currentTarget.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      for (let i = 0; i < 8; i += 1) {
        spawnFloaty(floatingBg, rect.left + Math.random() * rect.width, rect.top + rect.height);
      }

      qIndex += 1;
      if (qIndex < questions.length) {
        setTimeout(renderQuestion, 350);
      } else {
        setTimeout(() => switchScreen("reward"), 450);
      }
    });
    optionsContainer.appendChild(btn);
  });
}

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    oscillator = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 220;
    gainNode.gain.value = 0;
    oscillator.connect(gainNode).connect(audioCtx.destination);
    oscillator.start();
  }
}

function toggleMusic() {
  initAudio();
  musicOn = !musicOn;
  const now = audioCtx.currentTime;
  gainNode.gain.cancelScheduledValues(now);
  gainNode.gain.linearRampToValueAtTime(musicOn ? 0.04 : 0, now + 0.4);
  muteBtn.textContent = musicOn ? "🔊 Music" : "🔇 Muted";
  muteBtn.setAttribute("aria-pressed", String(musicOn));
}

function makeCursorSparkle(x, y) {
  const el = document.createElement("span");
  el.className = "burst";
  el.textContent = Math.random() > 0.5 ? "💗" : "✨";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty("--tx", `${(Math.random() - 0.5) * 44}px`);
  el.style.setProperty("--ty", `${(Math.random() - 0.5) * 44}px`);
  cursorTrail.appendChild(el);
  setTimeout(() => el.remove(), 880);
}

continueBtn.addEventListener("click", () => {
  switchScreen("quiz");
  renderQuestion();
  burst(window.innerWidth / 2, window.innerHeight / 2);
});

muteBtn.addEventListener("click", toggleMusic);

document.addEventListener("mousemove", (e) => {
  if (Math.random() > 0.7) makeCursorSparkle(e.clientX, e.clientY);
});

document.addEventListener("touchstart", (e) => {
  const t = e.touches[0];
  makeCursorSparkle(t.clientX, t.clientY);
});

setInterval(() => spawnFloaty(), 420);
typeWriter(introText);
