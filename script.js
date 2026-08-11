// ============================================
// 🎨 PERSONNALISE TON INVITATION ICI
// ============================================
const CONFIG = {
  herName: 'Seynabou',
  hisName: 'Tidiane',
  date: 'Samedi 29 Août',
  time: '15h00',
  location: 'Plage de Ngor, Dakar',
  schedule: [
    { time: '10:00', icon: '☀️', text: 'Arrivée à la plage' },
    { time: '10:30', icon: '🏖️', text: 'Profiter du soleil et de la mer' },
    { time: '12:00', icon: '🛥️', text: 'JET-SKI 🚀🌊' },
    { time: '13:00', icon: '😂', text: 'Fous rires et détente' },
    { time: '14:00', icon: '❤️', text: 'Profiter encore de notre journée' },
  ],
};

// ============================================
// NAVIGATION ENTRE ÉCRANS
// ============================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
  const target = document.getElementById('screen-' + id);
  if (target) target.classList.add('active');
  applySky(id);
  if (id === 'beach') startBeachSequence();
  if (id === 'minigame') startJetSkiGame();
  if (id === 'won') startWinSequence();
  if (id === 'celebration') celebrate('celebration');
  if (id === 'programme') buildTimeline();
  if (id === 'final') startFinalSequence();
  if (id === 'official') celebrate('official');
}

// Le ciel change progressivement au fil de l'histoire
const SKY_BY_SCREEN = {
  intro: 'linear-gradient(180deg, #16224a 0%, #3a3b6e 25%, #b25a7c 55%, #ff8a4c 80%, #ffd27a 100%)',
  envelope: 'linear-gradient(180deg, #1a2a52 0%, #45447a 25%, #c06585 55%, #ff9a5c 80%, #ffd98a 100%)',
  letter: 'linear-gradient(180deg, #223564 0%, #59548c 30%, #cf7090 58%, #ffaa66 82%, #ffe0a0 100%)',
  beach: 'linear-gradient(180deg, #2a4a7a 0%, #6d78a8 30%, #e0839a 55%, #ffb066 80%, #ffe6ac 100%)',
  question: 'linear-gradient(180deg, #241645 0%, #6a3a68 30%, #d85c78 58%, #ff8a52 82%, #ffd27a 100%)',
  minigame: 'linear-gradient(180deg, #1c2f56 0%, #3c5c86 40%, #4f95ad 100%)',
  won: 'linear-gradient(180deg, #241a4a 0%, #7a3c68 35%, #e8607f 65%, #ffab6a 100%)',
  celebration: 'linear-gradient(180deg, #17123a 0%, #582c58 35%, #d9436a 65%, #ff9a5c 100%)',
  programme: 'linear-gradient(180deg, #120e30 0%, #402a56 40%, #86426a 75%, #c96a5c 100%)',
  final: 'linear-gradient(180deg, #0f0b28 0%, #2c1f4a 35%, #6b3559 65%, #a85850 100%)',
  official: 'linear-gradient(180deg, #0a0820 0%, #241238 35%, #4a2044 65%, #7a2f3c 100%)',
};

const SUN_POS_BY_SCREEN = {
  intro: { x: 70, y: 18 },
  envelope: { x: 66, y: 22 },
  letter: { x: 62, y: 26 },
  beach: { x: 58, y: 30 },
  question: { x: 50, y: 38 },
  minigame: { x: 44, y: 44 },
  won: { x: 38, y: 50 },
  celebration: { x: 32, y: 56 },
  programme: { x: 26, y: 62 },
  final: { x: 20, y: 66 },
  official: { x: 16, y: 70 },
};

function applySky(id) {
  const sky = document.getElementById('sky');
  const sun = document.getElementById('sun');
  if (SKY_BY_SCREEN[id]) sky.style.background = SKY_BY_SCREEN[id];
  if (SUN_POS_BY_SCREEN[id]) {
    sun.style.left = SUN_POS_BY_SCREEN[id].x + '%';
    sun.style.top = SUN_POS_BY_SCREEN[id].y + '%';
  }
}

// Tous les boutons avec data-next naviguent automatiquement
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-next]');
  if (btn) showScreen(btn.getAttribute('data-next'));
});

// ============================================
// DÉCOR : étoiles, oiseaux, cœurs, particules
// ============================================
function createStars() {
  const layer = document.getElementById('stars');
  let html = '';
  for (let i = 0; i < 40; i++) {
    const top = Math.random() * 55;
    const left = Math.random() * 100;
    const delay = (Math.random() * 4).toFixed(2);
    const size = (Math.random() * 1.8 + 0.8).toFixed(2);
    html += `<span class="star" style="top:${top}%;left:${left}%;animation-delay:${delay}s;width:${size}px;height:${size}px;"></span>`;
  }
  layer.innerHTML = html;
}

function createBirds() {
  const layer = document.getElementById('birds');
  let html = '';
  for (let i = 0; i < 4; i++) {
    const top = 10 + Math.random() * 20;
    const duration = 18 + Math.random() * 10;
    const delay = Math.random() * 12;
    html += `<span class="bird" style="top:${top}%;animation-duration:${duration}s;animation-delay:${delay}s;">🕊️</span>`;
  }
  layer.innerHTML = html;
}

function createHeart(container) {
  const layer = container || document.getElementById('hearts-layer');
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.textContent = '❤';
  const left = 5 + Math.random() * 90;
  const size = 12 + Math.random() * 16;
  const duration = 5 + Math.random() * 4;
  const drift = (Math.random() - 0.5) * 60;
  heart.style.left = left + '%';
  heart.style.fontSize = size + 'px';
  heart.style.animationDuration = duration + 's';
  heart.style.setProperty('--drift', drift + 'px');
  layer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

function startAmbientHearts() {
  setInterval(() => {
    if (document.hidden) return;
    createHeart();
  }, 1400);
}

function createParticle(x, y, color) {
  const layer = document.getElementById('particles-layer');
  const p = document.createElement('span');
  p.className = 'particle';
  const size = 4 + Math.random() * 5;
  p.style.left = x + 'px';
  p.style.top = y + 'px';
  p.style.width = size + 'px';
  p.style.height = size + 'px';
  p.style.background = color || '#fff';
  p.style.animationDuration = (0.6 + Math.random() * 0.5) + 's';
  layer.appendChild(p);
  setTimeout(() => p.remove(), 1200);
}

// ============================================
// CONFETTIS
// ============================================
function createConfetti(count) {
  const colors = ['#ff5d7d', '#ffd98a', '#ffb15e', '#ffe8c9', '#ffffff', '#2a8bb0'];
  for (let i = 0; i < (count || 60); i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const left = Math.random() * 100;
    const w = 6 + Math.random() * 6;
    const h = w * 0.4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = 2.4 + Math.random() * 1.8;
    const delay = Math.random() * 0.8;
    piece.style.left = left + 'vw';
    piece.style.width = w + 'px';
    piece.style.height = h + 'px';
    piece.style.background = color;
    piece.style.animationDuration = duration + 's';
    piece.style.animationDelay = delay + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), (duration + delay) * 1000 + 200);
  }
}

// ============================================
// ÉCRAN 2 : ENVELOPPE
// ============================================
function initEnvelope() {
  const envelope = document.getElementById('envelope');
  let opened = false;

  function openEnvelope() {
    if (opened) return;
    opened = true;
    envelope.classList.add('open');
    for (let i = 0; i < 12; i++) {
      setTimeout(() => createHeart(), i * 60);
    }
    createConfetti(24);
    setTimeout(() => showScreen('letter'), 1100);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openEnvelope();
  });
}

// ============================================
// ÉCRAN 3 : LETTRE (effet machine à écrire)
// ============================================
function typeMessage(el, text, speed, onDone) {
  el.innerHTML = '';
  let i = 0;
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.textContent = '|';

  const interval = setInterval(() => {
    i++;
    el.textContent = text.slice(0, i);
    el.appendChild(caret);
    if (i >= text.length) {
      clearInterval(interval);
      if (onDone) setTimeout(onDone, 500);
    }
  }, speed || 28);
}

function runLetterSequence() {
  const el = document.getElementById('letter-text');
  const lines = [
    `${CONFIG.herName}… ❤️`,
    "J'ai une petite proposition à te faire.",
    'Alors imagine…',
  ];
  let idx = 0;

  function next() {
    if (idx >= lines.length) {
      setTimeout(() => showScreen('beach'), 900);
      return;
    }
    typeMessage(el, lines[idx], 32, () => {
      idx++;
      setTimeout(next, 900);
    });
  }
  next();
}

// ============================================
// ÉCRAN 4 : PLAGE (révélations progressives)
// ============================================
function startBeachSequence() {
  const linesRoot = document.getElementById('beach-lines');
  const continueBtn = document.getElementById('beach-continue');
  linesRoot.innerHTML = '';
  continueBtn.classList.add('hidden');

  const lines = [
    'Le soleil… ☀️',
    'La plage… 🏖️',
    'La mer… 🌊',
    'Et une petite dose de sensations fortes… 😏',
  ];

  let i = 0;
  function showNext() {
    if (i >= lines.length) {
      setTimeout(() => {
        const title = document.createElement('p');
        title.className = 'beach-line jetski-title step-in';
        title.textContent = '🛥️ JET-SKI';
        linesRoot.appendChild(title);
        setTimeout(() => continueBtn.classList.remove('hidden'), 2600);
      }, 600);
      return;
    }
    const p = document.createElement('p');
    p.className = 'beach-line step-in';
    p.textContent = lines[i];
    linesRoot.appendChild(p);
    i++;
    setTimeout(showNext, 850);
  }
  showNext();
}

// ============================================
// ÉCRAN 5 : QUESTION (bouton NON joueur)
// ============================================
const NO_TEASES = [
  'Hein ? 😳 Tu es sûre ?',
  'Réfléchis encore… 🥺',
  'Même pas un petit tour de jet-ski ? 😭🛥️',
  'Seynabouuu 😭❤️',
  'Tu vas vraiment rater ça ? 👀🌊',
];

function initQuestion() {
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const teaseEl = document.getElementById('tease-text');
  const row = noBtn.parentElement;
  let noClicks = 0;

  function moveNoButton() {
    const rowRect = row.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();

    const maxX = Math.max(0, rowRect.width - btnRect.width);
    const maxY = 60;
    let tries = 0;
    let nx, ny, wouldOverlapYes;

    do {
      nx = Math.random() * maxX - maxX / 2;
      ny = (Math.random() - 0.5) * maxY;
      const projectedLeft = btnRect.left + nx;
      const projectedRight = projectedLeft + btnRect.width;
      wouldOverlapYes = projectedRight > yesRect.left - 8 && projectedLeft < yesRect.right + 8;
      tries++;
    } while (wouldOverlapYes && tries < 12);

    noBtn.style.transform = `translate(${nx}px, ${ny}px)`;
  }

  function handleNoAttempt() {
    noClicks++;
    moveNoButton();
    const teaseIndex = Math.min(noClicks - 1, NO_TEASES.length - 1);
    teaseEl.textContent = NO_TEASES[teaseIndex];

    if (noClicks === 5) {
      setTimeout(() => {
        teaseEl.textContent = 'Bon… tu veux vraiment jouer à ça ? 😏';
      }, 300);
      setTimeout(() => showScreen('minigame'), 1800);
    }
  }

  noBtn.addEventListener('click', handleNoAttempt);
  noBtn.addEventListener('mouseenter', () => {
    if (window.matchMedia('(hover: hover)').matches) moveNoButton();
  });
  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleNoAttempt();
  }, { passive: false });

  yesBtn.addEventListener('click', () => {
    showScreen('celebration');
  });
}

// ============================================
// MINI-JEU : ATTRAPE LE JET-SKI
// ============================================
let gameInterval = null;
let gameScore = 0;

function startJetSkiGame() {
  gameScore = 0;
  const scoreEl = document.getElementById('score-value');
  scoreEl.textContent = '0';

  const area = document.getElementById('game-area');
  const jetski = document.getElementById('game-jetski');

  function moveJetski() {
    const areaRect = area.getBoundingClientRect();
    const maxX = Math.max(0, areaRect.width - 54);
    const maxY = Math.max(0, areaRect.height - 54);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    jetski.style.left = x + 'px';
    jetski.style.top = y + 'px';
  }

  moveJetski();
  clearInterval(gameInterval);
  gameInterval = setInterval(moveJetski, 1100);

  jetski.onclick = () => {
    gameScore += 10;
    scoreEl.textContent = String(gameScore);
    jetski.classList.remove('pop');
    void jetski.offsetWidth; // reset animation
    jetski.classList.add('pop');
    for (let i = 0; i < 6; i++) createHeart();

    const rect = jetski.getBoundingClientRect();
    createParticle(rect.left, rect.top, '#ffd98a');

    moveJetski();

    if (gameScore >= 50) {
      clearInterval(gameInterval);
      jetski.onclick = null;
      setTimeout(() => showScreen('won'), 400);
    }
  };
}

// ============================================
// ÉCRAN GAGNÉ : suspense + cadeau
// ============================================
function startWinSequence() {
  createConfetti(50);
  const reveal = document.getElementById('gift-reveal');
  const acceptBtn = document.getElementById('accept-btn');
  reveal.classList.add('hidden');
  acceptBtn.classList.add('hidden');

  setTimeout(() => {
    reveal.classList.remove('hidden');
    setTimeout(() => acceptBtn.classList.remove('hidden'), 800);
  }, 1600);

  acceptBtn.onclick = () => showScreen('celebration');
}

// ============================================
// CÉLÉBRATION (utilisée pour "celebration" et "official")
// ============================================
function celebrate(kind) {
  createConfetti(70);
  for (let i = 0; i < 20; i++) setTimeout(() => createHeart(), i * 80);

  if (kind === 'celebration') {
    const l2 = document.getElementById('celeb-line2');
    const l3 = document.getElementById('celeb-line3');
    const next = document.getElementById('celebration-next');
    [l2, l3, next].forEach((el) => el.classList.add('hidden'));
    setTimeout(() => l2.classList.remove('hidden'), 900);
    setTimeout(() => l3.classList.remove('hidden'), 1900);
    setTimeout(() => next.classList.remove('hidden'), 2900);
  }

  if (kind === 'official') {
    const l2 = document.getElementById('official-line2');
    const l3 = document.getElementById('official-line3');
    [l2, l3].forEach((el) => el.classList.add('hidden'));
    setTimeout(() => l2.classList.remove('hidden'), 900);
    setTimeout(() => l3.classList.remove('hidden'), 1900);
  }
}

// ============================================
// ÉCRAN PROGRAMME : timeline
// ============================================
function buildTimeline() {
  const root = document.getElementById('timeline');
  root.innerHTML = '';
  CONFIG.schedule.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.style.animationDelay = (i * 0.15) + 's';
    div.innerHTML = `
      <div class="timeline-time">${item.icon} ${item.time}</div>
      <div class="timeline-text">${item.text}</div>
    `;
    root.appendChild(div);
  });
}

// ============================================
// ÉCRAN FINAL
// ============================================
function startFinalSequence() {
  const root = document.getElementById('final-lines');
  const acceptBtn = document.getElementById('final-accept');
  root.innerHTML = '';
  acceptBtn.classList.add('hidden');

  const lines = [
    'Une journée de soleil ☀️',
    'Des vagues 🌊',
    'Du jet-ski 🛥️',
    'Des fous rires 😂',
    'Et surtout… nous deux ❤️',
  ];

  lines.forEach((text, i) => {
    const p = document.createElement('p');
    p.className = 'final-line';
    p.textContent = text;
    p.style.animationDelay = (i * 0.5) + 's';
    root.appendChild(p);
  });

  setTimeout(() => acceptBtn.classList.remove('hidden'), lines.length * 500 + 400);
  acceptBtn.onclick = () => showScreen('official');
}

// ============================================
// MUSIQUE (jamais automatique)
// ============================================
function initMusic() {
  const btn = document.getElementById('music-toggle');
  const audio = document.getElementById('bg-music');
  let playing = false;

  function startMusic() {
    audio.play().then(() => {
      playing = true;
      btn.textContent = '🎵 MUSIQUE : ON';
    }).catch(() => {
      // Pas de fichier music.mp3 ou lecture bloquée : le jeu continue normalement
      playing = false;
      btn.textContent = '🎵 MUSIQUE : OFF';
    });
  }

  function stopMusic() {
    audio.pause();
    playing = false;
    btn.textContent = '🎵 MUSIQUE : OFF';
  }

  btn.addEventListener('click', () => {
    if (playing) stopMusic();
    else startMusic();
  });
}

// ============================================
// INITIALISATION
// ============================================
function init() {
  createStars();
  createBirds();
  startAmbientHearts();
  initEnvelope();
  initQuestion();
  initMusic();
  applySky('intro');

  // Lettre : lancer la séquence d'écriture dès qu'on arrive sur l'écran
  const letterObserver = new MutationObserver(() => {
    const screen = document.getElementById('screen-letter');
    if (screen.classList.contains('active') && !screen.dataset.started) {
      screen.dataset.started = 'true';
      runLetterSequence();
    }
  });
  letterObserver.observe(document.getElementById('screen-letter'), { attributes: true, attributeFilter: ['class'] });
}

document.addEventListener('DOMContentLoaded', init);
