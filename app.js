// app.js - Core application logic, audio synth, and state management

import { 
  classicJokes, 
  farewellJokes, 
  formatJokeText, 
  generateFormulaJoke 
} from './jokes.js';
import { generateGeminiDadJoke } from './gemini.js';

// --- State Variables ---
let currentMode = 'classic';
let isLukasified = true;
let soundEnabled = true;
let currentJoke = null;
let isFlipped = false;

// --- Web Audio Synthesizer ---
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Synthesizes a classic snare-drum + tom + cymbal "Ba-Dum-Tss!" rimshot
function playRimshot() {
  if (!soundEnabled) return;
  initAudio();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;

  // Snare Noise Generator
  function triggerSnareNoise(time, duration, frequency, decay) {
    const bufferSize = audioCtx.sampleRate * duration;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer;

    const filterNode = audioCtx.createBiquadFilter();
    filterNode.type = 'bandpass';
    filterNode.frequency.value = frequency;

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.2, time);
    gainNode.gain.exponentialRampToValueAtTime(0.005, time + decay);

    noiseNode.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    noiseNode.start(time);
  }

  // Tom Drum Synthesizer
  function triggerTom(time, pitch, duration, decay) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, time);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, time + duration);

    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.005, time + decay);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  // Cymbal Crash (Highpass White Noise)
  function triggerCymbal(time, duration, decay) {
    const bufferSize = audioCtx.sampleRate * duration;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buffer;

    const filterNode = audioCtx.createBiquadFilter();
    filterNode.type = 'highpass';
    filterNode.frequency.value = 7000;

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.25, time);
    gainNode.gain.exponentialRampToValueAtTime(0.005, time + decay);

    noiseNode.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    noiseNode.start(time);
  }

  // Timing: Ba (snare/tom) -> Dum (snare/tom) -> Tss (cymbal)
  triggerSnareNoise(now, 0.08, 1000, 0.05);
  triggerTom(now, 140, 0.1, 0.07);

  triggerSnareNoise(now + 0.12, 0.08, 1000, 0.05);
  triggerTom(now + 0.12, 120, 0.1, 0.07);

  triggerCymbal(now + 0.28, 0.6, 0.45);
}

// Synthesizes a sad descending trombone ("wah-wah-wah-wahhhh")
function playSadTrombone() {
  if (!soundEnabled) return;
  initAudio();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;
  const tempo = 0.22;

  function triggerWah(freq, startTime, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);
    // Trombone pitch slide: slide down slightly during the note
    osc.frequency.linearRampToValueAtTime(freq * 0.92, startTime + duration);

    // Wah-wah filter effect: sweep filter frequency up and down
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 1.5, startTime);
    filter.frequency.exponentialRampToValueAtTime(freq * 3, startTime + duration * 0.5);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.2, startTime + duration);
    filter.Q.value = 3.0;

    gain.gain.setValueAtTime(0.01, startTime);
    gain.gain.linearRampToValueAtTime(0.12, startTime + 0.05);
    gain.gain.linearRampToValueAtTime(0.001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  // Wah 1 (A3), Wah 2 (G#3), Wah 3 (G3), Wah 4 (F3 - long drag)
  triggerWah(220.00, now, tempo);
  triggerWah(207.65, now + tempo, tempo);
  triggerWah(196.00, now + tempo * 2, tempo);
  triggerWah(174.61, now + tempo * 3, tempo * 2.2);
}

// --- Emojis and Visual Effects ---
function triggerEmojiExplosion(emoji) {
  const container = document.body;
  const count = 18;
  
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.innerText = emoji;
    span.style.position = 'fixed';
    span.style.left = '50vw';
    span.style.top = '50vh';
    span.style.fontSize = `${Math.random() * 20 + 20}px`;
    span.style.pointerEvents = 'none';
    span.style.zIndex = '999';
    
    // Physics parameters
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 12 + 5;
    const vx = Math.cos(angle) * velocity;
    let vy = Math.sin(angle) * velocity - 5; // bias upwards
    
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rotation = Math.random() * 360;
    const rotSpeed = Math.random() * 10 - 5;
    
    container.appendChild(span);
    
    const update = () => {
      x += vx;
      y += vy;
      vy += 0.4; // gravity
      rotation += rotSpeed;
      
      span.style.transform = `translate(${x - window.innerWidth / 2}px, ${y - window.innerHeight / 2}px) rotate(${rotation}deg)`;
      span.style.opacity = Math.max(0, 1 - (vy + 5) / 20);
      
      if (y < window.innerHeight && span.style.opacity > 0) {
        requestAnimationFrame(update);
      } else {
        span.remove();
      }
    };
    
    requestAnimationFrame(update);
  }
}

// Show a small Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  toastText.innerText = message;
  toast.classList.add('active');
  setTimeout(() => {
    toast.classList.remove('active');
  }, 2500);
}



// --- UI Logic & Handlers ---

// Sets the groan meter status label and handles reactions
function updateGroanMeter(value, playSound = true) {
  const status = document.getElementById('meter-status');
  let label = "Slight eye-roll. 🙄";
  
  if (value <= 20) {
    label = "Tumbleweeds... 🌵";
    status.style.color = 'var(--text-secondary)';
  } else if (value <= 40) {
    label = "Polite chuckle. 😏";
    status.style.color = 'var(--color-cyan)';
  } else if (value <= 60) {
    label = "Slight eye-roll. 🙄";
    status.style.color = 'var(--color-green)';
  } else if (value <= 80) {
    label = "Dreadful pun. 🤦‍♂️";
    status.style.color = 'var(--color-amber)';
  } else if (value <= 99) {
    label = "Physical pain! 🤕";
    status.style.color = 'var(--color-red)';
  } else {
    label = "FACEPALM ALERT! 🔥";
    status.style.color = '#ff3366';
  }
  
  status.innerText = label;
  
  // 100% Groan level reaction
  if (value == 100) {
    document.body.classList.add('shake');
    triggerEmojiExplosion('🤦‍♂️');
    if (playSound) {
      playSadTrombone();
    }
  } else {
    document.body.classList.remove('shake');
  }
}

// Flip/unflip card
function flipCard(flip) {
  const card = document.getElementById('joke-card');
  isFlipped = flip;
  if (flip) {
    card.classList.add('flipped');
    playRimshot();
  } else {
    card.classList.remove('flipped');
  }
}

// Select a random joke from local database
function getLocalJoke(isLukas) {
  const jokesPool = isLukas 
    ? [...classicJokes, ...farewellJokes] 
    : classicJokes;
    
  const joke = jokesPool[Math.floor(Math.random() * jokesPool.length)];
  return formatJokeText(joke, isLukas);
}

// Generates next joke based on current mode
async function nextJoke() {
  // Flip card back to front first if it was flipped
  if (isFlipped) {
    flipCard(false);
    // Wait for the transition to finish
    await new Promise(r => setTimeout(r, 200));
  }

  const setupEl = document.getElementById('joke-setup');
  const punchlineEl = document.getElementById('joke-punchline');
  const genBtnText = document.getElementById('generate-btn-text');
  const genBtn = document.getElementById('btn-generate');

  // Reset groan slider
  const slider = document.getElementById('groan-slider');
  slider.value = 50;
  updateGroanMeter(50, false);

  if (currentMode === 'classic') {
    currentJoke = getLocalJoke(isLukasified);
    setupEl.innerText = currentJoke.setup;
    punchlineEl.innerText = currentJoke.punchline;
    
  } else if (currentMode === 'formula') {
    currentJoke = generateFormulaJoke(isLukasified);
    setupEl.innerText = currentJoke.setup;
    punchlineEl.innerText = currentJoke.punchline;
    
  } else if (currentMode === 'ai') {
    const apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey) {
      showToast("Please set your Gemini API key first!");
      document.getElementById('api-modal').classList.add('active');
      return;
    }

    // Set loading state
    setupEl.innerText = "Consulting the AI joke gods...";
    punchlineEl.innerText = "Compiling puns...";
    genBtnText.innerText = "AI is thinking...";
    genBtn.disabled = true;
    
    try {
      const topic = document.getElementById('joke-topic').value.trim();
      currentJoke = await generateGeminiDadJoke(apiKey, topic, isLukasified);
      setupEl.innerText = currentJoke.setup;
      punchlineEl.innerText = currentJoke.punchline;
    } catch (err) {
      console.error(err);
      // Fallback to local joke on failure
      showToast("Gemini API error. Loading local fallback.");
      currentJoke = getLocalJoke(isLukasified);
      setupEl.innerText = currentJoke.setup;
      punchlineEl.innerText = currentJoke.punchline;
    } finally {
      genBtnText.innerText = "Gimme a Groaner!";
      genBtn.disabled = false;
    }
  }

  // Trigger brief entry animation on text
  setupEl.style.opacity = '0';
  setTimeout(() => {
    setupEl.style.opacity = '1';
    setupEl.style.transition = 'opacity 0.3s ease';
  }, 50);
}

// Set up UI Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const jokeCard = document.getElementById('joke-card');
  const btnGenerate = document.getElementById('btn-generate');
  const soundToggle = document.getElementById('sound-toggle');
  const groanSlider = document.getElementById('groan-slider');
  const lukasifyToggle = document.getElementById('lukasify-toggle');
  const lukasLabel = document.getElementById('lukas-label');
  const topicContainer = document.getElementById('topic-container');
  
  // API Modal Elements
  const openApiModal = document.getElementById('open-api-modal');
  const closeApiModal = document.getElementById('btn-close-modal');
  const saveApiKey = document.getElementById('btn-save-api');
  const apiKeyInput = document.getElementById('api-key-input');
  const apiModal = document.getElementById('api-modal');

  // Load API Key from storage if exists
  const savedKey = localStorage.getItem('gemini_api_key');
  if (savedKey) {
    apiKeyInput.value = savedKey;
  }

  // Sound Toggle
  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.classList.toggle('active', soundEnabled);
    if (soundEnabled) {
      initAudio();
      playRimshot();
    }
  });

  // Card Flip Click
  jokeCard.addEventListener('click', () => {
    flipCard(!isFlipped);
  });

  // Generate Button Click
  btnGenerate.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent card flip from double trigger
    nextJoke();
  });

  // Groan Slider Change
  groanSlider.addEventListener('input', (e) => {
    updateGroanMeter(e.target.value);
  });

  // Lukasify Toggle
  lukasifyToggle.addEventListener('change', (e) => {
    isLukasified = e.target.checked;
    lukasLabel.classList.toggle('active', isLukasified);
    nextJoke();
  });

  // Tab Buttons Mode Change
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentMode = tab.dataset.mode;
      
      // Update UI configurations based on Mode
      if (currentMode === 'ai') {
        topicContainer.classList.add('active');
        const key = localStorage.getItem('gemini_api_key');
        if (!key) {
          apiModal.classList.add('active');
        }
      } else {
        topicContainer.classList.remove('active');
      }

      nextJoke();
    });
  });

  // API Modal controls
  openApiModal.addEventListener('click', (e) => {
    e.stopPropagation();
    apiModal.classList.add('active');
  });

  closeApiModal.addEventListener('click', () => {
    apiModal.classList.remove('active');
    // If they cancel out of AI mode without key, drop back to Classic
    const key = localStorage.getItem('gemini_api_key');
    if (currentMode === 'ai' && !key) {
      document.getElementById('tab-classic').click();
    }
  });

  saveApiKey.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
      localStorage.setItem('gemini_api_key', key);
      showToast("Gemini API Key Saved!");
    } else {
      localStorage.removeItem('gemini_api_key');
      showToast("API Key Removed.");
    }
    apiModal.classList.remove('active');
    nextJoke();
  });


  // Load first joke
  nextJoke();
});
