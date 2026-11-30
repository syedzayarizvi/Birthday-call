let audioCtx;
let ringInterval;
let vibrateInterval;
let balloonInterval;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// Phone ringtone sound generator
function playRingTone() {
  initAudio();
  const now = audioCtx.currentTime;
  for (let i = 0; i < 2; i++) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now + i * 0.25);
    osc.frequency.setValueAtTime(660, now + i * 0.25 + 0.12);

    gain.gain.setValueAtTime(0.15, now + i * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.25 + 0.22);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.25);
    osc.stop(now + i * 0.25 + 0.23);
  }
}

function startRinging() {
  document.getElementById("startOverlay").style.display = "none";
  playRingTone();
  ringInterval = setInterval(playRingTone, 2000);

  if (navigator.vibrate) {
    navigator.vibrate([500, 300, 500]);
    vibrateInterval = setInterval(() => navigator.vibrate([500, 300, 500]), 2000);
  }
}

function stopRinging() {
  clearInterval(ringInterval);
  clearInterval(vibrateInterval);
  if (navigator.vibrate) navigator.vibrate(0);
}

function stopBalloons() {
  clearInterval(balloonInterval);
}

function declineCall() {
  document.getElementById("callStatus").innerText = "Can't decline this one! 😅";
}

// Happy Birthday melody
function playBirthdayTune() {
  initAudio();
  const melody = [
    { f: 261.63, d: 0.28 }, { f: 261.63, d: 0.28 }, { f: 293.66, d: 0.55 },
    { f: 261.63, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 0.95 },

    { f: 261.63, d: 0.28 }, { f: 261.63, d: 0.28 }, { f: 293.66, d: 0.55 },
    { f: 261.63, d: 0.55 }, { f: 392.00, d: 0.55 }, { f: 349.23, d: 0.95 },

    { f: 261.63, d: 0.28 }, { f: 261.63, d: 0.28 }, { f: 523.25, d: 0.55 },
    { f: 440.00, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 0.55 },
    { f: 293.66, d: 0.95 },

    { f: 466.16, d: 0.28 }, { f: 466.16, d: 0.28 }, { f: 440.00, d: 0.55 },
    { f: 349.23, d: 0.55 }, { f: 392.00, d: 0.55 }, { f: 349.23, d: 1.15 }
  ];

  let currentTime = audioCtx.currentTime + 0.05;

  melody.forEach((note) => {
    const leadOsc = audioCtx.createOscillator();
    const leadGain = audioCtx.createGain();
    leadOsc.type = "triangle";
    leadOsc.frequency.setValueAtTime(note.f, currentTime);

    leadGain.gain.setValueAtTime(0.001, currentTime);
    leadGain.gain.linearRampToValueAtTime(0.22, currentTime + 0.02);
    leadGain.gain.exponentialRampToValueAtTime(0.001, currentTime + note.d);

    leadOsc.connect(leadGain);
    leadGain.connect(audioCtx.destination);
    leadOsc.start(currentTime);
    leadOsc.stop(currentTime + note.d + 0.02);

    const subOsc = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(note.f * 0.5, currentTime);

    subGain.gain.setValueAtTime(0.001, currentTime);
    subGain.gain.linearRampToValueAtTime(0.08, currentTime + 0.03);
    subGain.gain.exponentialRampToValueAtTime(0.001, currentTime + note.d);

    subOsc.connect(subGain);
    subGain.connect(audioCtx.destination);
    subOsc.start(currentTime);
    subOsc.stop(currentTime + note.d + 0.02);

    currentTime += note.d * 0.92;
  });
}

function launchConfetti(count = 60) {
  const colors = ["#ff3b30", "#25d366", "#ffcc00", "#00c7be", "#ff2d55", "#af52de"];
  const container = document.getElementById("phoneScreen");
  for (let i = 0; i < count; i++) {
    const conf = document.createElement("div");
    conf.classList.add("confetti");
    conf.style.left = Math.random() * 100 + "%";
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.animationDuration = (Math.random() * 2 + 2) + "s";
    conf.style.animationDelay = (Math.random() * 0.5) + "s";
    container.appendChild(conf);
    setTimeout(() => conf.remove(), 4500);
  }
}

function spawnBalloon() {
  const container = document.getElementById("phoneScreen");
  const balloons = ["🎈", "🎈", "🎉", "✨", "🎊"];
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.innerText = balloons[Math.floor(Math.random() * balloons.length)];
  balloon.style.left = Math.random() * 85 + 5 + "%";
  balloon.style.animationDuration = (Math.random() * 2.5 + 3.5) + "s";
  container.appendChild(balloon);
  setTimeout(() => balloon.remove(), 6500);
}

function startBalloons() {
  stopBalloons();
  for (let i = 0; i < 6; i++) {
    setTimeout(spawnBalloon, i * 300);
  }
  balloonInterval = setInterval(spawnBalloon, 900);
}

// Blow Candles interactive action
function blowCandles() {
  const cake = document.getElementById("cakeEmoji");
  const blowBtn = document.getElementById("blowBtn");
  const title = document.getElementById("wishTitle");
  const secretCard = document.getElementById("secretCard");

  cake.innerText = "🍰";
  cake.style.transform = "scale(1.25)";
  setTimeout(() => {
    cake.style.transform = "scale(1)";
  }, 300);

  title.innerText = "Wish Made! ✨🥳";
  blowBtn.innerText = "Candles Blown! 🎉";
  blowBtn.disabled = true;

  if (secretCard) {
    secretCard.style.display = "block";
  }

  // Extra celebration burst
  launchConfetti(80);
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnBalloon, i * 150);
  }
}

function acceptCall() {
  stopRinging();
  document.getElementById("callView").style.display = "none";
  document.getElementById("wishScreen").style.display = "flex";

  const audio = document.getElementById("birthdayAudio");
  if (audio) {
    audio.currentTime = 0;
    audio.volume = 1.0;
    audio.play().catch(() => {
      playBirthdayTune();
    });
  } else {
    playBirthdayTune();
  }

  launchConfetti(60);
  startBalloons();
}