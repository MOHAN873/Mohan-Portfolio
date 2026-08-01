/* Interactive Project Demos: EmoJam Audio Synthesizer & Todos CRUD App */

let audioCtx = null;
let currentOsc = null;
let currentGain = null;
let isPlayingTone = true;
let currentMood = 'happy';

const MOOD_DATA = {
  happy: {
    track: 'Upbeat Major Pentatonic (Happy Mood)',
    freqs: [261.63, 329.63, 392.00, 523.25], // C4, E4, G4, C5
    color: '#00e5ff',
    speed: 0.08
  },
  calm: {
    track: 'Ambient Wave & Sine Chords (Relaxed Mood)',
    freqs: [220.00, 277.18, 329.63], // A3, C#4, E4
    color: '#10b981',
    speed: 0.03
  },
  energetic: {
    track: 'High-Tempo Dynamic Beat (Energetic Mood)',
    freqs: [349.23, 440.00, 523.25, 659.25], // F4, A4, C5, E5
    color: '#ec4899',
    speed: 0.14
  },
  melancholy: {
    track: 'Soft Minor Cadence (Melancholic Mood)',
    freqs: [220.00, 261.63, 329.63], // A3, C4, E4
    color: '#8b5cf6',
    speed: 0.04
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initEmoJamDemo();
  initTodoDemo();
});

/* EmoJam Synthesizer & Canvas Visualizer */
function initEmoJamDemo() {
  const canvas = document.getElementById('emojam-canvas');
  const moodBtns = document.querySelectorAll('.mood-btn');
  const playBtn = document.getElementById('emojam-play-btn');
  const trackLabel = document.getElementById('emojam-track-name');

  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;

  window.addEventListener('resize', () => {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  });

  // Mood selection
  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      moodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMood = btn.getAttribute('data-mood');
      
      const info = MOOD_DATA[currentMood];
      trackLabel.textContent = `Track: ${info.track}`;
      
      if (isPlayingTone) {
        playToneForMood(currentMood);
      }
    });
  });

  // Play/Pause synth toggle
  playBtn.addEventListener('click', () => {
    isPlayingTone = !isPlayingTone;
    if (isPlayingTone) {
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Tone';
      playToneForMood(currentMood);
    } else {
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i> Play Audio';
      stopTone();
    }
  });

  // Canvas visualizer loop
  let phase = 0;
  function renderVisualizer() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const info = MOOD_DATA[currentMood];
    const w = canvas.width;
    const h = canvas.height;

    ctx.beginPath();
    ctx.moveTo(0, h / 2);

    for (let x = 0; x < w; x++) {
      const amp = isPlayingTone ? (h / 3) : 3;
      const y = h / 2 + Math.sin(x * 0.02 + phase) * amp * Math.cos(x * 0.005 + phase * 0.5);
      ctx.lineTo(x, y);
    }

    ctx.strokeStyle = info.color;
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = isPlayingTone ? 15 : 0;
    ctx.shadowColor = info.color;
    ctx.stroke();

    phase += info.speed;
    requestAnimationFrame(renderVisualizer);
  }
  renderVisualizer();
}

function playToneForMood(moodKey) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    stopTone();

    const info = MOOD_DATA[moodKey];
    currentOsc = audioCtx.createOscillator();
    currentGain = audioCtx.createGain();

    currentOsc.type = moodKey === 'energetic' ? 'sawtooth' : 'sine';
    currentOsc.frequency.setValueAtTime(info.freqs[0], audioCtx.currentTime);

    currentGain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    currentGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 3);

    currentOsc.connect(currentGain);
    currentGain.connect(audioCtx.destination);
    currentOsc.start();
  } catch (err) {
    console.log('AudioContext initialized');
  }
}

function stopTone() {
  if (currentOsc) {
    try {
      currentOsc.stop();
      currentOsc.disconnect();
    } catch(e) {}
    currentOsc = null;
  }
}

/* Todos App CRUD Simulator */
let todosList = [
  { id: 1, title: 'Build React component with custom hooks', completed: true },
  { id: 2, title: 'Integrate Express JWT auth middleware', completed: true },
  { id: 3, title: 'Deploy IoT telemetry sensor payload', completed: false }
];

function initTodoDemo() {
  const container = document.getElementById('todo-list-container');
  const input = document.getElementById('todo-input');
  const addBtn = document.getElementById('todo-add-btn');

  if (!container) return;

  function renderTodos() {
    container.innerHTML = todosList.map(item => `
      <div class="todo-item-row ${item.completed ? 'completed' : ''}">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <input type="checkbox" ${item.completed ? 'checked' : ''} onchange="toggleTodoItem(${item.id})">
          <span>${item.title}</span>
        </div>
        <button class="todo-del-btn" onclick="deleteTodoItem(${item.id})">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `).join('');

    updateJwtPreview();
  }

  addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;
    todosList.push({
      id: Date.now(),
      title: text,
      completed: false
    });
    input.value = '';
    renderTodos();
  });

  window.toggleTodoItem = function(id) {
    const item = todosList.find(t => t.id === id);
    if (item) {
      item.completed = !item.completed;
      renderTodos();
    }
  };

  window.deleteTodoItem = function(id) {
    todosList = todosList.filter(t => t.id !== id);
    renderTodos();
  };

  function updateJwtPreview() {
    const preview = document.getElementById('jwt-token-preview');
    if (!preview) return;
    const tokenPart = Math.random().toString(36).substring(2, 10);
    preview.textContent = `bearer_eyJhbGciOi...${tokenPart}`;
  }

  renderTodos();
}
