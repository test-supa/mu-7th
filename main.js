// ==========================================
// MONTH BY MONTH ROMANTIC CHAPTER CONTENT
// ==========================================
const chapters = {
  1: {
    title: "The Spark & First Sight",
    indicator: "Chapter I &mdash; Month 1",
    content: "Seven months ago, the universe shifted, and my world found its true center. The moment you stepped into my life, my <strong>প্রিয়া (Priya)</strong>, everything else faded into insignificance. I look back and realize how profoundly lucky I am because I have you. You are my true <strong>Beloved</strong>, the one who turned an ordinary existence into a gallery of beauty. From that first soft glance, your grace captured my mind, and I knew that my heart would forever belong to you, my <strong>প্রিয়সী (Priyoshi)</strong>. You are the spark that ignited my dark sky."
  },
  2: {
    title: "The Soft Radiance",
    indicator: "Chapter II &mdash; Month 2",
    content: "In our second month, your presence bloomed like a celestial flower. Your beauty, my <strong>Dearest</strong>, is not just in your perfect smile, but in the peaceful light that flows from your eyes. You became my <strong>حبيبتي (Habibti)</strong>, the one whose presence heals every worry. I began to understand that you are <strong>يا روحي (Ya Rouhi)</strong> &mdash; the very essence of my soul. Every day spent near your light is a reminder of how blessed I am to guard such a pure and magnificent <strong>Treasure</strong>."
  },
  3: {
    title: "The Sanctuary of Her Words",
    indicator: "Chapter III &mdash; Month 3",
    content: "By the third month, the melody of your voice had become my ultimate comfort. You are truly my <strong>প্রিয়ংবদা (Priyongboda)</strong> &mdash; the one who speaks with absolute sweetness and grace. Your words are a sanctuary, a soft refuge from the noise of the world. My <strong>Love</strong>, you possess a quiet, divine beauty that leaves me breathless. I stand amazed at how a single person can hold so much kindness and strength. You are my <strong>Sweetheart</strong>, the gentle breeze that keeps my spirit alive."
  },
  4: {
    title: "The Deepening Current",
    indicator: "Chapter IV &mdash; Month 4",
    content: "Four months of loving you showed me the true depth of devotion. Our souls became intertwined, moving like deep rivers towards the same ocean. You are my <strong>Mon Amour</strong>, the song my heart sings in the silence of the night. Every detail of your character, from your quiet wisdom to your brilliant laughter, is <strong>Precious</strong> to me. I look at you, my <strong>Mi Amor</strong>, and feel an overwhelming wave of gratitude. I am the luckiest man alive to walk this path hand-in-hand with a woman of such rare and exquisite <strong>Beauty</strong>."
  },
  5: {
    title: "The Sacred Comfort",
    indicator: "Chapter V &mdash; Month 5",
    content: "Five months together, and your love has become my absolute sanctuary. You are the <strong>Heartkeeper</strong>, the gentle guardian of my deepest vulnerabilities. <strong>Amore Mio</strong>, in your arms, the chaos of the world ceases to exist. Your beauty shines with a warm, golden light that makes my home wherever you are. You are my greatest <strong>Treasure</strong>, a masterpiece of grace and warmth. I am bound to you by threads of gold, and I will spend every breath protecting the sacred space we have built."
  },
  6: {
    title: "The Sovereign Queen",
    indicator: "Chapter VI &mdash; Month 6",
    content: "In our sixth month, I realized that you are the sovereign ruler of my heart. My <strong>প্রিয়তমা (Priyotoma)</strong>, you carry yourself with a classic grace that is both regal and soft. You are my <strong>ملكتي (Malakati)</strong>, the queen of my world, guiding me with your pure heart and sweet strength. I look at you and see an <strong>Angel</strong> walked down to earth, lighting up the dark corners of my past. To be loved by you is an honor I will spend the rest of my life trying to deserve."
  },
  7: {
    title: "The Seven-Month Horizon",
    indicator: "Chapter VII &mdash; Month 7",
    content: "Seven months of absolute magic. Today, we stand on the threshold of our future, looking out at a horizon lit by our shared devotion. You are my <strong>Dreamgirl</strong>, the reality that surpassed all my fantasies. My <strong>Belovèd</strong>, my <strong>Paramour</strong>, you are the final definition of my peace. To have you as my <strong>Soulmate</strong> is a fortune beyond measure. As our constellation forms this complete, glowing heart, I vow that my love for you will never fade, never waver, and never end. Happy seven months, my absolute everything."
  }
};

// SVG constellation positions matching index.html
const starCoords = {
  1: { x: 30, y: 40 },
  2: { x: 42, y: 30 },
  3: { x: 50, y: 42 },
  4: { x: 58, y: 30 },
  5: { x: 70, y: 40 },
  6: { x: 60, y: 65 },
  7: { x: 50, y: 82 }
};

// ==========================================
// AUDIO SYNTHESIZER (WEB AUDIO API)
// ==========================================
class ChimeSynth {
  constructor() {
    this.ctx = null;
    this.muted = false;
    // F-sharp / G-flat major pentatonic scale (ethereal, warm chimes)
    this.scale = [369.99, 415.30, 466.16, 554.37, 622.25, 739.99, 830.61, 932.33, 1108.73, 1244.51];
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playChime(noteIndex) {
    if (this.muted) return;
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    const freq = this.scale[noteIndex % this.scale.length];
    this.triggerNote(freq, 0);
  }

  playArpeggio(startIndex) {
    if (this.muted) return;
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    // Play 3 note ascending arpeggio
    const notes = [
      this.scale[startIndex % this.scale.length],
      this.scale[(startIndex + 2) % this.scale.length],
      this.scale[(startIndex + 4) % this.scale.length]
    ];
    notes.forEach((freq, i) => {
      this.triggerNote(freq, i * 0.15);
    });
  }

  playChordSweep() {
    if (this.muted) return;
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    // Play a large shimmering pentatonic chord sweep
    const chord = [this.scale[0], this.scale[3], this.scale[4], this.scale[5], this.scale[7], this.scale[9]];
    chord.forEach((freq, i) => {
      this.triggerNote(freq, i * 0.08);
    });
  }

  triggerNote(frequency, delay) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle'; // Soft, crystalline chime timbre
    osc.frequency.setValueAtTime(frequency, this.ctx.currentTime + delay);
    
    // Add micro-vibrato for character
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 5.5; // Vibrato frequency
    lfoGain.gain.value = 1.8; // Vibrato depth (Hz)
    
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Filter to sweeten note and cut sharp transients
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(frequency * 2.2, this.ctx.currentTime + delay);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime + delay);

    // Audio envelope
    gain.gain.setValueAtTime(0, this.ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + delay + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + 2.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    lfo.start(this.ctx.currentTime + delay);
    osc.start(this.ctx.currentTime + delay);
    
    lfo.stop(this.ctx.currentTime + delay + 2.5);
    osc.stop(this.ctx.currentTime + delay + 2.5);
  }
}

const synth = new ChimeSynth();

// ==========================================
// CONSTELLATION STATE CONTROLLER
// ==========================================
let unlockedStars = 1;
let activeStar = 1;

function updateStarStates() {
  for (let i = 1; i <= 7; i++) {
    const node = document.getElementById(`star-${i}`);
    node.classList.remove('locked', 'active', 'visited');
    
    if (i < unlockedStars) {
      node.classList.add('visited');
    } else if (i === unlockedStars) {
      node.classList.add('active');
    } else {
      node.classList.add('locked');
    }
  }
}

function handleStarClick(e) {
  const index = parseInt(e.currentTarget.getAttribute('data-index'));
  if (index > unlockedStars) return; // Locked

  activeStar = index;
  synth.playArpeggio(index);
  openModal(index);
}

function openModal(index) {
  const ch = chapters[index];
  const modal = document.getElementById('cardModal');
  
  document.getElementById('modalIndicator').innerHTML = ch.indicator;
  document.getElementById('modalTitle').innerHTML = ch.title;
  document.getElementById('modalContent').innerHTML = ch.content;

  const nextBtn = document.getElementById('modalNextBtn');
  if (index === 7) {
    nextBtn.innerHTML = "Complete the Constellation";
  } else if (index < unlockedStars) {
    nextBtn.innerHTML = "Revisit Next Month";
  } else {
    nextBtn.innerHTML = "Reveal Next Month";
  }

  modal.classList.add('show');
}

function closeModal() {
  document.getElementById('cardModal').classList.remove('show');
}

function handleModalNext() {
  closeModal();

  if (activeStar === 7) {
    // End sequence - reveal complete heart
    synth.playChordSweep();
    alert("Our seven-month constellation is complete. Happy Anniversary, my beautiful Dreamgirl!");
    return;
  }

  if (activeStar === unlockedStars) {
    // Draw SVG Line to next star
    drawConstellationLine(unlockedStars, unlockedStars + 1);
    
    unlockedStars++;
    updateStarStates();
    
    // Play rising sweep
    setTimeout(() => {
      synth.playChime(unlockedStars + 2);
    }, 400);
  } else {
    // Just previewing previous, open next star details
    setTimeout(() => {
      activeStar++;
      synth.playArpeggio(activeStar);
      openModal(activeStar);
    }, 300);
  }
}

function drawConstellationLine(fromIndex, toIndex) {
  const svg = document.getElementById('constellationSvg');
  const p1 = starCoords[fromIndex];
  const p2 = starCoords[toIndex];

  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', `${p1.x}%`);
  line.setAttribute('y1', `${p1.y}%`);
  line.setAttribute('x2', `${p2.x}%`);
  line.setAttribute('y2', `${p2.y}%`);
  line.setAttribute('class', 'constellation-line');
  
  svg.appendChild(line);
}

// ==========================================
// BACKGROUND SPACE CANVAS & INTERACTION
// ==========================================
let spaceAnimId;
function initSpaceCanvas() {
  const canvas = document.getElementById('spaceCanvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const maxParticles = 120;

  class Star {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = 0;
      this.size = Math.random() * 1.5 + 0.5;
      this.speed = Math.random() * 0.15 + 0.05;
      this.color = `rgba(${200 + Math.random()*55}, ${220 + Math.random()*35}, 255, ${Math.random()*0.5 + 0.3})`;
      this.twinkleRate = Math.random() * 0.015 + 0.005;
      this.twinkleAngle = Math.random() * Math.PI;
    }

    update() {
      this.y += this.speed;
      this.twinkleAngle += this.twinkleRate;
      
      if (this.y > canvas.height) {
        this.reset();
      }
    }

    draw() {
      const alpha = Math.abs(Math.sin(this.twinkleAngle));
      ctx.fillStyle = this.color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Pointer Dust Trail
  const sparks = [];
  class Spark {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.2 + 0.3;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed + 0.1; // slide slightly down
      this.size = Math.random() * 1.5 + 1;
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.015;
      // Stardust gold or blush pink
      this.color = Math.random() > 0.5 ? '#ffaebc' : '#f3dfa2';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Initialize background stars
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Star());
  }

  // Pointer movements
  window.addEventListener('pointermove', (e) => {
    // Spawn 2 sparks on move
    sparks.push(new Spark(e.clientX, e.clientY));
    sparks.push(new Spark(e.clientX, e.clientY));
    if (sparks.length > 80) sparks.shift();
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      const t = e.touches[0];
      sparks.push(new Spark(t.clientX, t.clientY));
    }
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background stars
    particles.forEach(s => {
      s.update();
      s.draw();
    });

    // Draw pointer trail sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.update();
      if (sp.alpha <= 0) {
        sparks.splice(i, 1);
      } else {
        sp.draw();
      }
    }

    spaceAnimId = requestAnimationFrame(animate);
  }

  animate();
}

// ==========================================
// REGISTRATION & CONTROLS
// ==========================================
document.getElementById('entryBtn').addEventListener('click', () => {
  // Unlock audio
  synth.init();
  synth.playChime(3);

  // Fade out overlay
  const overlay = document.getElementById('entryOverlay');
  overlay.style.opacity = '0';
  setTimeout(() => {
    overlay.style.visibility = 'hidden';
    
    // Show chimes dashboard and hints
    document.getElementById('audioControl').classList.add('show');
    document.getElementById('instructionOverlay').classList.remove('hidden');
  }, 1200);

  // Initialize features
  initSpaceCanvas();
  updateStarStates();
});

// Setup Star actions
for (let i = 1; i <= 7; i++) {
  const node = document.getElementById(`star-${i}`);
  node.addEventListener('click', handleStarClick);
  
  // Play subtle single chime note on hover
  node.addEventListener('pointerenter', () => {
    if (i <= unlockedStars) {
      synth.playChime(i);
    }
  });
}

// Modal buttons
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
document.getElementById('modalNextBtn').addEventListener('click', handleModalNext);

// Mute/Unmute audio button
const audioControl = document.getElementById('audioControl');
const audioToggleBtn = document.getElementById('audioToggleBtn');

audioToggleBtn.addEventListener('click', () => {
  synth.muted = !synth.muted;
  
  if (synth.muted) {
    audioControl.classList.remove('playing');
    audioToggleBtn.title = "Unmute music box";
  } else {
    synth.init();
    audioControl.classList.add('playing');
    audioToggleBtn.title = "Mute music box";
    synth.playArpeggio(5);
  }
});

// Default play visualization
audioControl.classList.add('playing');
