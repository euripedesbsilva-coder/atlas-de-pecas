'use strict';

const CITIES = [
  {
    id: 'rio_de_janeiro',
    name: 'Rio de Janeiro',
    country: 'Brasil',
    image: 'images/rio_de_janeiro.jpg',
    tagline: 'O pôr do sol dourado entre o Pão de Açúcar e a Baía de Guanabara.',
    fact: 'O bondinho do Pão de Açúcar foi inaugurado em 1912 e é o mais antigo em funcionamento no Brasil — o terceiro do mundo.',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'França',
    image: 'images/paris.jpg',
    tagline: 'A Torre Eiffel sobre o Sena e os telhados clássicos de Haussmann.',
    fact: 'A Ponte Alexandre III foi inaugurada para a Exposição Universal de 1900 e atravessa o Sena com um único arco de aço sem pilares na água.',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Grécia',
    image: 'images/santorini.jpg',
    tagline: 'Cúpulas azul-cobalto e buganvílias sobre as falésias do Mar Egeu.',
    fact: 'As casas brancas das Cíclades são pintadas com cal para refletir o sol intenso do verão e manter os ambientes internos naturalmente frescos.',
  },
  {
    id: 'tokyo',
    name: 'Tóquio',
    country: 'Japão',
    image: 'images/tokyo.jpg',
    tagline: 'Cerejeiras em flor, pagode vermelho e o Monte Fuji ao entardecer.',
    fact: 'A temporada das cerejeiras (sakura) inspira o hanami, uma tradição secular japonesa de contemplar as flores durante a primavera.',
  },
  {
    id: 'venice',
    name: 'Veneza',
    country: 'Itália',
    image: 'images/venice.jpg',
    tagline: 'A Ponte de Rialto e gôndolas deslizando no Grande Canal.',
    fact: 'O Grande Canal desenha um grande "S" invertido por quase quatro quilômetros e serve como a principal avenida líquida de Veneza.',
  },
  {
    id: 'new_york',
    name: 'Nova York',
    country: 'EUA',
    image: 'images/new_york.jpg',
    tagline: 'A Ponte do Brooklyn e os arranha-céus refletidos no East River.',
    fact: 'Concluída em 1883, a Ponte do Brooklyn foi a maior ponte pênsil do mundo por vinte anos e a primeira a usar cabos de aço.',
  },
];

const ANIMALS = [
  { id:'leao', name:'Leão', country:'Savana Africana', image:'images/leao.jpg', tagline:'O rei da savana descansando na grama dourada ao entardecer.', fact:'O rugido de um leão pode ser ouvido a até oito quilômetros de distância na savana.' },
  { id:'elefante', name:'Elefante', country:'Savana Africana', image:'images/elefante.jpg', tagline:'O maior animal terrestre caminhando entre as acácias.', fact:'Os elefantes se comunicam por vibrações no solo que sentem com os pés, mesmo a quilômetros de distância.' },
  { id:'girafa', name:'Girafa', country:'Savana Africana', image:'images/girafa.jpg', tagline:'Pescoços longos alcançando as folhas mais altas das árvores.', fact:'Apesar do pescoço enorme, a girafa tem apenas sete vértebras cervicais, o mesmo número que os humanos.' },
  { id:'tigre', name:'Tigre', country:'Florestas da Ásia', image:'images/tigre.jpg', tagline:'Listras laranja e pretas escondidas entre a vegetação.', fact:'Cada tigre tem um padrão de listras único, como uma impressão digital.' },
  { id:'urso', name:'Urso-pardo', country:'Montanhas e Florestas', image:'images/urso.jpg', tagline:'Força e calma nas florestas frias do hemisfério norte.', fact:'Durante a hibernação, o coração do urso-pardo pode bater menos de dez vezes por minuto.' },
  { id:'raposa', name:'Raposa-vermelha', country:'Campos e Florestas', image:'images/raposa.jpg', tagline:'Orelhas atentas e cauda cheia de pelos no campo aberto.', fact:'A raposa-vermelha usa o campo magnético da Terra para caçar presas escondidas sob a neve.' },
];

const BIRDS = [
  { id:'arara_azul', name:'Arara-azul', country:'Pantanal, Brasil', image:'images/arara_azul.jpg', tagline:'Azul intenso sobrevoando as palmeiras do Pantanal.', fact:'A arara-azul é a maior arara do mundo e pode viver mais de cinquenta anos.' },
  { id:'tucano', name:'Tucano', country:'Florestas Tropicais', image:'images/tucano.jpg', tagline:'Bico colorido e olhar curioso entre as folhas verdes.', fact:'O bico do tucano é leve, feito de queratina com estrutura esponjosa por dentro.' },
  { id:'flamingo', name:'Flamingos', country:'Lagoas Salgadas', image:'images/flamingo.jpg', tagline:'Um bando rosa refletido nas águas rasas da lagoa.', fact:'A cor rosa dos flamingos vem dos pigmentos dos pequenos crustáceos e algas que eles comem.' },
  { id:'coruja', name:'Coruja', country:'Florestas', image:'images/coruja.jpg', tagline:'Olhos grandes e voo silencioso na penumbra da mata.', fact:'As penas das asas da coruja abafam o som do voo, permitindo caçar sem ser ouvida.' },
  { id:'pinguim', name:'Pinguins', country:'Antártida', image:'images/pinguim.jpg', tagline:'Fraques pretos e brancos marchando sobre o gelo.', fact:'Os pinguins-imperadores machos equilibram o ovo nos pés durante o inverno antártico.' },
  { id:'beija_flor', name:'Beija-flor', country:'Jardins Tropicais', image:'images/beija_flor.jpg', tagline:'Asas velozes pairando diante da flor em busca de néctar.', fact:'O beija-flor é a única ave que consegue voar para trás.' },
];

const MARINE = [
  { id:'tartaruga_marinha', name:'Tartaruga-marinha', country:'Recifes Tropicais', image:'images/tartaruga_marinha.jpg', tagline:'Nado tranquilo sobre os corais em águas cristalinas.', fact:'As tartarugas-marinhas voltam para desovar na mesma praia onde nasceram, décadas depois.' },
  { id:'golfinho', name:'Golfinhos', country:'Oceanos', image:'images/golfinho.jpg', tagline:'Saltos sincronizados cortando a superfície do mar azul.', fact:'Cada golfinho tem um assobio próprio, como um nome, que os outros reconhecem.' },
  { id:'baleia_jubarte', name:'Baleia-jubarte', country:'Oceanos', image:'images/baleia_jubarte.jpg', tagline:'O salto gigante que levanta toneladas de água e espuma.', fact:'O canto da baleia-jubarte pode durar horas e viajar por milhares de quilômetros no oceano.' },
  { id:'cavalo_marinho', name:'Cavalo-marinho', country:'Recifes e Manguezais', image:'images/cavalo_marinho.jpg', tagline:'Pequeno e delicado, agarrado às algas com a cauda.', fact:'No cavalo-marinho, é o macho que carrega os filhotes numa bolsa até nascerem.' },
  { id:'polvo', name:'Polvo', country:'Fundos Rochosos', image:'images/polvo.jpg', tagline:'Oito braços e camuflagem perfeita entre as pedras.', fact:'O polvo tem três corações e sangue azul.' },
  { id:'recife_de_corais', name:'Recife de Corais', country:'Mar Tropical', image:'images/recife_de_corais.jpg', tagline:'Um jardim submarino cheio de peixes coloridos.', fact:'Os recifes de corais abrigam cerca de um quarto de todas as espécies marinhas.' },
];

const CATEGORIES = [
  { id:'cidades', label:'Cidades', items:CITIES },
  { id:'animais', label:'Animais da Natureza', items:ANIMALS },
  { id:'passaros', label:'Pássaros', items:BIRDS },
  { id:'marinha', label:'Vida Marinha', items:MARINE },
];

function currentCategory() {
  return CATEGORIES.find((c) => c.id === state.categoryId) || CATEGORIES[0];
}

const DIFFICULTY_ORDER = ['easy', 'medium', 'hard', 'master'];

const DIFFICULTIES = {
  easy: { id: 'easy', label: 'Fácil', cols: 4, rows: 3, count: 12 },
  medium: { id: 'medium', label: 'Médio', cols: 6, rows: 4, count: 24 },
  hard: { id: 'hard', label: 'Difícil', cols: 9, rows: 6, count: 54 },
  master: { id: 'master', label: 'Mestre', cols: 12, rows: 8, count: 96 },
};

const STORAGE_RECORDS_KEY = 'atlas_pecas_records_v1';
const STORAGE_SOUND_KEY = 'atlas_pecas_sound_v1';
const BOARD_W = 600;
const BOARD_H = 400;
const HI_RES_W = 1200;
const HI_RES_H = 800;

/* ==================== Persistence ==================== */

const Storage = {
  loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_RECORDS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },
  saveRecord(cityId, diffId, seconds) {
    try {
      const records = this.loadRecords();
      const key = `${cityId}:${diffId}`;
      const prev = records[key];
      if (typeof prev !== 'number' || seconds < prev) {
        records[key] = seconds;
        localStorage.setItem(STORAGE_RECORDS_KEY, JSON.stringify(records));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },
  getRecord(cityId, diffId) {
    const records = this.loadRecords();
    const val = records[`${cityId}:${diffId}`];
    return typeof val === 'number' ? val : null;
  },
  loadSoundEnabled() {
    try {
      const val = localStorage.getItem(STORAGE_SOUND_KEY);
      return val === null ? true : val === '1';
    } catch {
      return true;
    }
  },
  saveSoundEnabled(enabled) {
    try {
      localStorage.setItem(STORAGE_SOUND_KEY, enabled ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  },
};

/* ==================== Audio Synthesizer ==================== */

class SoundEngine {
  constructor() {
    this.enabled = Storage.loadSoundEnabled();
    this.ctx = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(value) {
    this.enabled = value;
    Storage.saveSoundEnabled(value);
  }

  playPickup() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playRotate() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.06);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playSnap(ratio = 0, locked = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const base = (locked ? 340 : 280) + ratio * 220;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(base, now);
    osc1.frequency.exponentialRampToValueAtTime(base * 1.48, now + 0.055);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(base * 2, now);
    osc2.frequency.exponentialRampToValueAtTime(base * 2.5, now + 0.045);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(locked ? 0.14 : 0.11, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.17);
    osc2.stop(now + 0.17);
  }

  playVictory() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      const start = now + i * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.75);
    });
  }
}

/* ==================== Jigsaw Geometry ==================== */

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function makeEdgeParams() {
  return {
    sign: Math.random() < 0.5 ? 1 : -1,
    offset: randomRange(-0.04, 0.04),
    neck: randomRange(0.088, 0.104),
    head: randomRange(0.205, 0.23),
  };
}

function generateEdges(cols, rows) {
  const hEdges = [];
  for (let r = 0; r < rows - 1; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push(makeEdgeParams());
    }
    hEdges.push(row);
  }

  const vEdges = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols - 1; c++) {
      row.push(makeEdgeParams());
    }
    vEdges.push(row);
  }

  return { hEdges, vEdges };
}

/**
 * Generates 4 C1-continuous cubic Bézier segments in canonical edge coords (u in [0,1], v in units of minCell).
 * Reversing order & control points guarantees exact seam fit between neighboring pieces.
 */
function buildEdgeCubics(edge) {
  const cx = 0.5 + edge.offset;
  const s = edge.sign;
  const a = edge.neck;
  const tip = edge.head;
  const b = a * 1.5;

  return [
    [
      [0, 0],
      [cx - a * 1.8, 0],
      [cx - a * 0.55, s * tip * 0.14],
      [cx - a * 0.85, s * tip * 0.36],
    ],
    [
      [cx - a * 0.85, s * tip * 0.36],
      [cx - a * 1.33, s * tip * 0.712],
      [cx - b * 0.58, s * tip],
      [cx, s * tip],
    ],
    [
      [cx, s * tip],
      [cx + b * 0.58, s * tip],
      [cx + a * 1.33, s * tip * 0.712],
      [cx + a * 0.85, s * tip * 0.36],
    ],
    [
      [cx + a * 0.85, s * tip * 0.36],
      [cx + a * 0.55, s * tip * 0.14],
      [cx + a * 1.8, 0],
      [1, 0],
    ],
  ];
}

function appendJigsawEdge(path, startX, startY, ux, uy, vx, vy, edge, reverse) {
  const toX = (u, v) => startX + u * ux + v * vx;
  const toY = (u, v) => startY + u * uy + v * vy;

  if (!edge) {
    if (reverse) {
      path.lineTo(startX, startY);
    } else {
      path.lineTo(startX + ux, startY + uy);
    }
    return;
  }

  const segs = buildEdgeCubics(edge);
  if (!reverse) {
    for (let i = 0; i < segs.length; i++) {
      const [, p1, p2, p3] = segs[i];
      path.bezierCurveTo(
        toX(p1[0], p1[1]), toY(p1[0], p1[1]),
        toX(p2[0], p2[1]), toY(p2[0], p2[1]),
        toX(p3[0], p3[1]), toY(p3[0], p3[1])
      );
    }
  } else {
    for (let i = segs.length - 1; i >= 0; i--) {
      const [p0, p1, p2] = segs[i];
      path.bezierCurveTo(
        toX(p2[0], p2[1]), toY(p2[0], p2[1]),
        toX(p1[0], p1[1]), toY(p1[0], p1[1]),
        toX(p0[0], p0[1]), toY(p0[0], p0[1])
      );
    }
  }
}

/**
 * Local piece Path2D centered at (0, 0), spanning [-cellW/2..cellW/2, -cellH/2..cellH/2].
 */
function createPiecePath2D(cellW, cellH, unit, topEdge, rightEdge, bottomEdge, leftEdge) {
  const hw = cellW / 2;
  const hh = cellH / 2;
  const path = new Path2D();
  path.moveTo(-hw, -hh);

  // Top edge: forward (left -> right), canonical v = +unit (down)
  appendJigsawEdge(path, -hw, -hh, cellW, 0, 0, unit, topEdge, false);
  // Right edge: forward (top -> bottom), canonical v = +unit (right)
  appendJigsawEdge(path, hw, -hh, 0, cellH, unit, 0, rightEdge, false);
  // Bottom edge: reverse (right -> left), canonical v = +unit (down)
  appendJigsawEdge(path, -hw, hh, cellW, 0, 0, unit, bottomEdge, true);
  // Left edge: reverse (bottom -> top), canonical v = +unit (right)
  appendJigsawEdge(path, -hw, -hh, 0, cellH, unit, 0, leftEdge, true);

  path.closePath();
  return path;
}

/* ==================== Helpers ==================== */

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function rotateVector(dx, dy, quarterTurns) {
  const r = ((quarterTurns % 4) + 4) % 4;
  if (r === 1) return [-dy, dx];
  if (r === 2) return [-dx, -dy];
  if (r === 3) return [dy, -dx];
  return [dx, dy];
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/* ==================== Main App State & DOM ==================== */

const dom = {
  galleryView: document.getElementById('gallery-view'),
  gameView: document.getElementById('game-view'),
  citiesGrid: document.getElementById('cities-grid'),
  categoryTabs: Array.from(document.querySelectorAll('.category-tab')),
  diffButtons: Array.from(document.querySelectorAll('.diff-btn')),
  rotationToggle: document.getElementById('rotation-toggle'),
  customPhotoInput: document.getElementById('custom-photo-input'),

  btnBack: document.getElementById('btn-back'),
  activeCityTitle: document.getElementById('active-city-title'),
  activeDifficultyLabel: document.getElementById('active-difficulty-label'),
  progressText: document.getElementById('progress-text'),
  progressBarFill: document.getElementById('progress-bar-fill'),
  timerDisplay: document.getElementById('timer-display'),

  btnRotateInfo: document.getElementById('btn-rotate-info'),
  btnPreview: document.getElementById('btn-preview'),
  btnEdges: document.getElementById('btn-edges'),
  btnOrganize: document.getElementById('btn-organize'),
  btnHint: document.getElementById('btn-hint'),
  btnSound: document.getElementById('btn-sound'),
  btnRestart: document.getElementById('btn-restart'),

  boardStage: document.getElementById('board-stage'),
  canvas: document.getElementById('puzzle-canvas'),
  referenceCard: document.getElementById('reference-card'),
  referenceImg: document.getElementById('reference-img'),
  btnCloseReference: document.getElementById('btn-close-reference'),
  toastBanner: document.getElementById('toast-banner'),

  victoryOverlay: document.getElementById('victory-overlay'),
  victoryCountry: document.getElementById('victory-country'),
  victoryTitle: document.getElementById('victory-title'),
  victoryFact: document.getElementById('victory-fact'),
  statTime: document.getElementById('stat-time'),
  statMoves: document.getElementById('stat-moves'),
  statPieces: document.getElementById('stat-pieces'),
  recordBadge: document.getElementById('record-badge'),
  btnViewPhoto: document.getElementById('btn-view-photo'),
  btnReopenVictory: document.getElementById('btn-reopen-victory'),
  btnNextCity: document.getElementById('btn-next-city'),
  btnNextDifficulty: document.getElementById('btn-next-difficulty'),
  btnPlayAgain: document.getElementById('btn-play-again'),
  btnVictoryGallery: document.getElementById('btn-victory-gallery'),
};

const sound = new SoundEngine();

const state = {
  screen: 'gallery',
  difficultyId: 'medium',
  rotationMode: false,
  categoryId: 'cidades',
  activeCity: CITIES[0],
  isCustomPhoto: false,
  customObjectUrl: null,
  boardImageCanvas: null,

  cols: 6,
  rows: 4,
  cellW: 100,
  cellH: 100,
  unit: 100,
  pieces: [],
  pieceMap: new Map(),
  nextZ: 1,

  showPreview: false,
  edgesOnly: false,
  moves: 0,
  elapsedSeconds: 0,
  timerStartedAt: null,
  timerAccumulated: 0,
  solved: false,
  victoryBlend: 0,
  shimmerProgress: -0.4,

  layout: {
    worldW: 1140,
    worldH: 640,
    boardX: 270,
    boardY: 120,
    boardW: BOARD_W,
    boardH: BOARD_H,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    viewW: 1000,
    viewH: 640,
    isPortrait: false,
  },

  drag: null,
  hoverPieceId: null,
  hint: null,
  snapFlashes: [],
  confetti: [],
  groupGlide: null,
  rafId: null,
  lastFrameAt: 0,
  toastTimer: null,
};

const ctx = dom.canvas.getContext('2d');
const hitCtx = document.createElement('canvas').getContext('2d');

/* ==================== Toast & UI Helpers ==================== */

function showToast(message, durationMs = 2400) {
  dom.toastBanner.textContent = message;
  dom.toastBanner.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    dom.toastBanner.hidden = true;
  }, durationMs);
}

function updateSoundButton() {
  dom.btnSound.setAttribute('aria-pressed', String(sound.enabled));
  dom.btnSound.setAttribute('aria-label', sound.enabled ? 'Som ligado' : 'Som silenciado');
}

function updateToolbarState() {
  dom.btnPreview.classList.toggle('is-active', state.showPreview);
  dom.btnPreview.setAttribute('aria-pressed', String(state.showPreview));
  dom.referenceCard.hidden = !state.showPreview;

  dom.btnEdges.classList.toggle('is-active', state.edgesOnly);
  dom.btnEdges.setAttribute('aria-pressed', String(state.edgesOnly));

  dom.btnRotateInfo.hidden = !state.rotationMode;
}

function updateProgressUI() {
  const total = state.pieces.length || 1;
  const lockedCount = state.pieces.filter((p) => p.locked).length;
  dom.progressText.textContent = `${lockedCount} / ${total}`;
  dom.progressBarFill.style.width = `${Math.round((lockedCount / total) * 100)}%`;
}

function getCurrentSeconds() {
  let secs = state.timerAccumulated;
  if (state.timerStartedAt !== null && !state.solved) {
    secs += (performance.now() - state.timerStartedAt) / 1000;
  }
  return secs;
}

function updateTimerUI() {
  dom.timerDisplay.textContent = formatTime(getCurrentSeconds());
}

function startTimerIfNeeded() {
  if (!state.solved && state.timerStartedAt === null) {
    state.timerStartedAt = performance.now();
  }
}

/* ==================== Gallery Rendering ==================== */

function renderGallery() {
  dom.citiesGrid.innerHTML = '';
  const diff = DIFFICULTIES[state.difficultyId];

  currentCategory().items.forEach((city) => {
    const record = Storage.getRecord(city.id, diff.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'city-card';
    btn.id = `city-card-${city.id}`;
    btn.setAttribute('aria-label', `Montar quebra-cabeça de ${city.name}, ${city.country} (${diff.count} peças)`);

    const recordMarkup =
      record !== null
        ? `<span class="record-chip" title="Melhor tempo nesta dificuldade">★ ${formatTime(record)}</span>`
        : '';

    btn.innerHTML = `
      <div class="city-media">
        <img src="${city.image}" alt="${city.name}, ${city.country}" loading="eager">
        ${recordMarkup}
      </div>
      <div class="city-body">
        <div class="city-top-line">
          <h2 class="city-title">${city.name}</h2>
          <span class="city-country">${city.country}</span>
        </div>
        <p class="city-tagline">${city.tagline}</p>
        <span class="city-cta">Montar ${diff.count} peças →</span>
      </div>
    `;

    btn.addEventListener('click', () => {
      startCityGame(city, false);
    });

    dom.citiesGrid.appendChild(btn);
  });
}

function setDifficulty(diffId) {
  if (!DIFFICULTIES[diffId]) return;
  state.difficultyId = diffId;
  dom.diffButtons.forEach((btn) => {
    const active = btn.dataset.difficulty === diffId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderGallery();
}

function setCategory(categoryId) {
  if (!CATEGORIES.some((c) => c.id === categoryId)) return;
  state.categoryId = categoryId;
  dom.categoryTabs.forEach((btn) => {
    const active = btn.dataset.category === categoryId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  dom.citiesGrid.setAttribute('aria-label', `Escolha um cenário de ${currentCategory().label}`);
  renderGallery();
}

/* ==================== World Layout & Coordinate Mapping ==================== */

function computeWorldLayout() {
  const rect = dom.boardStage.getBoundingClientRect();
  const viewW = Math.max(200, Math.round(rect.width));
  const viewH = Math.max(200, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (dom.canvas.width !== Math.round(viewW * dpr) || dom.canvas.height !== Math.round(viewH * dpr)) {
    dom.canvas.width = Math.round(viewW * dpr);
    dom.canvas.height = Math.round(viewH * dpr);
  }

  const prevBoardX = state.layout.boardX;
  const prevBoardY = state.layout.boardY;
  const hadPieces = state.pieces.length > 0;

  const isPortrait = viewW < viewH * 1.05;
  const worldW = isPortrait ? 780 : 1480;
  const worldH = isPortrait ? 1060 : 720;
  const boardX = Math.round((worldW - BOARD_W) / 2);
  const boardY = isPortrait ? 44 : 58;

  const scale = Math.min(viewW / worldW, viewH / worldH);
  const offsetX = (viewW - worldW * scale) / 2;
  const offsetY = (viewH - worldH * scale) / 2;

  const shiftX = boardX - prevBoardX;
  const shiftY = boardY - prevBoardY;
  const wasPortrait = state.layout.isPortrait;

  state.layout = {
    worldW,
    worldH,
    boardX,
    boardY,
    boardW: BOARD_W,
    boardH: BOARD_H,
    scale,
    offsetX,
    offsetY,
    viewW,
    viewH,
    dpr,
    isPortrait,
  };

  if (hadPieces && (shiftX !== 0 || shiftY !== 0)) {
    const padX = Math.max(34, state.cellW * 0.48);
    const padY = Math.max(34, state.cellH * 0.48);
    for (const piece of state.pieces) {
      piece.targetX += shiftX;
      piece.targetY += shiftY;
      if (piece.locked) {
        piece.cx = piece.targetX;
        piece.cy = piece.targetY;
      } else {
        piece.cx = clamp(piece.cx + shiftX, padX, worldW - padX);
        piece.cy = clamp(piece.cy + shiftY, padY, worldH - padY);
      }
    }
    if (isPortrait !== wasPortrait) {
      organizeLoosePieces(true);
    }
  }
}

function screenToWorld(clientX, clientY) {
  const rect = dom.canvas.getBoundingClientRect();
  const sx = clientX - rect.left;
  const sy = clientY - rect.top;
  return {
    x: (sx - state.layout.offsetX) / state.layout.scale,
    y: (sy - state.layout.offsetY) / state.layout.scale,
  };
}

/* ==================== Image Prep & Offscreen Piece Sprites ==================== */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Falha ao carregar imagem'));
    img.src = src;
  });
}

function buildBoardImageCanvas(img) {
  const off = document.createElement('canvas');
  off.width = HI_RES_W;
  off.height = HI_RES_H;
  const octx = off.getContext('2d');

  const srcRatio = img.naturalWidth / img.naturalHeight;
  const dstRatio = HI_RES_W / HI_RES_H;

  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (srcRatio > dstRatio) {
    sw = img.naturalHeight * dstRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / dstRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(img, sx, sy, sw, sh, 0, 0, HI_RES_W, HI_RES_H);
  return off;
}

function createPieceSprite(boardImageCanvas, piece, cellW, cellH, unit) {
  const spriteScale = 2;
  const pad = Math.ceil(Math.max(cellW, cellH) * 0.34);
  const logicalW = cellW + pad * 2;
  const logicalH = cellH + pad * 2;

  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(logicalW * spriteScale);
  canvas.height = Math.ceil(logicalH * spriteScale);

  const sctx = canvas.getContext('2d');
  sctx.scale(spriteScale, spriteScale);
  sctx.translate(logicalW / 2, logicalH / 2);

  sctx.save();
  sctx.clip(piece.path2D);

  // Source region mapped in board coordinates (HI_RES_W x HI_RES_H = 2 * BOARD_W x BOARD_H)
  const imgScaleX = HI_RES_W / BOARD_W;
  const imgScaleY = HI_RES_H / BOARD_H;
  const boardLeft = piece.col * cellW;
  const boardTop = piece.row * cellH;
  const srcX = (boardLeft - pad) * imgScaleX;
  const srcY = (boardTop - pad) * imgScaleY;
  const srcW = logicalW * imgScaleX;
  const srcH = logicalH * imgScaleY;

  sctx.drawImage(
    boardImageCanvas,
    srcX,
    srcY,
    srcW,
    srcH,
    -logicalW / 2,
    -logicalH / 2,
    logicalW,
    logicalH
  );

  // Inner subtle bevel highlight (top-left) and shadow (bottom-right) inside clip
  sctx.save();
  sctx.translate(1.3, 1.3);
  sctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
  sctx.lineWidth = Math.max(1.5, unit * 0.026);
  sctx.stroke(piece.path2D);
  sctx.restore();

  sctx.save();
  sctx.translate(-1.3, -1.3);
  sctx.strokeStyle = 'rgba(0, 0, 0, 0.30)';
  sctx.lineWidth = Math.max(1.8, unit * 0.032);
  sctx.stroke(piece.path2D);
  sctx.restore();

  sctx.restore();

  // Crisp subtle seam outline
  sctx.strokeStyle = 'rgba(24, 18, 12, 0.34)';
  sctx.lineWidth = 0.9;
  sctx.stroke(piece.path2D);

  return {
    canvas,
    logicalW,
    logicalH,
    pad,
  };
}

/* ==================== Puzzle Generation & Scattering ==================== */

function buildPuzzlePieces() {
  const diff = DIFFICULTIES[state.difficultyId];
  state.cols = diff.cols;
  state.rows = diff.rows;
  state.cellW = BOARD_W / state.cols;
  state.cellH = BOARD_H / state.rows;
  state.unit = Math.min(state.cellW, state.cellH);
  state.nextZ = 1;

  const { hEdges, vEdges } = generateEdges(state.cols, state.rows);
  const { boardX, boardY } = state.layout;

  state.pieces = [];
  state.pieceMap = new Map();

  for (let row = 0; row < state.rows; row++) {
    for (let col = 0; col < state.cols; col++) {
      const topEdge = row > 0 ? hEdges[row - 1][col] : null;
      const rightEdge = col < state.cols - 1 ? vEdges[row][col] : null;
      const bottomEdge = row < state.rows - 1 ? hEdges[row][col] : null;
      const leftEdge = col > 0 ? vEdges[row][col - 1] : null;

      const isEdge = row === 0 || row === state.rows - 1 || col === 0 || col === state.cols - 1;
      const id = row * state.cols + col;
      const path2D = createPiecePath2D(
        state.cellW,
        state.cellH,
        state.unit,
        topEdge,
        rightEdge,
        bottomEdge,
        leftEdge
      );

      const targetX = boardX + col * state.cellW + state.cellW / 2;
      const targetY = boardY + row * state.cellH + state.cellH / 2;

      const piece = {
        id,
        row,
        col,
        isEdge,
        groupId: id,
        locked: false,
        rotation: state.rotationMode ? Math.floor(Math.random() * 4) : 0,
        targetX,
        targetY,
        cx: targetX,
        cy: targetY,
        zIndex: 0,
        path2D,
        sprite: null,
      };

      piece.sprite = createPieceSprite(state.boardImageCanvas, piece, state.cellW, state.cellH, state.unit);
      state.pieces.push(piece);
      state.pieceMap.set(id, piece);
    }
  }

  scatterPiecesAroundBoard();
}

function getTraySlots(count) {
  const { worldW, worldH, boardX, boardY, isPortrait } = state.layout;
  const halfW = state.cellW * 0.5 + state.unit * 0.24;
  const halfH = state.cellH * 0.5 + state.unit * 0.24;
  const frameGap = 14;
  const zones = [];

  if (isPortrait) {
    zones.push({
      x: 16,
      y: boardY + BOARD_H + 22,
      w: worldW - 32,
      h: worldH - (boardY + BOARD_H + 38),
      maxCols: null,
      maxRows: null,
    });
  } else {
    const leftRightEdge = boardX - frameGap;
    const rightLeftEdge = boardX + BOARD_W + frameGap;
    const bottomTopEdge = boardY + BOARD_H + frameGap;

    zones.push({
      x: 6,
      y: 12,
      w: Math.max(100, leftRightEdge - 6),
      h: Math.max(100, boardY + BOARD_H + 8),
      preferredShare: 0.33,
    });
    zones.push({
      x: rightLeftEdge,
      y: 12,
      w: Math.max(100, worldW - rightLeftEdge - 6),
      h: Math.max(100, boardY + BOARD_H + 8),
      preferredShare: 0.33,
    });
    zones.push({
      x: 12,
      y: bottomTopEdge,
      w: worldW - 24,
      h: Math.max(100, worldH - bottomTopEdge - 10),
      preferredShare: 0.34,
    });
  }

  const slots = [];
  let remaining = count;

  zones.forEach((zone, idx) => {
    let n = remaining;
    if (idx < zones.length - 1) {
      const target = Math.max(1, Math.round(count * (zone.preferredShare || 1 / zones.length)));
      n = Math.min(remaining, target);
    }
    remaining -= n;
    if (n <= 0) return;

    // Fit centers inside safe inner box so protruding tabs stay inside the zone
    const padX = Math.min(halfW, zone.w * 0.32);
    const padY = Math.min(halfH, zone.h * 0.32);
    const innerX = zone.x + padX;
    const innerY = zone.y + padY;
    const innerW = Math.max(0, zone.w - padX * 2);
    const innerH = Math.max(0, zone.h - padY * 2);

    let cols;
    let rows;
    if (!isPortrait && idx === 2 && n <= 12) {
      // Single wide horizontal row along the bottom keeps generous vertical clearance
      cols = n;
      rows = 1;
    } else if (!isPortrait && idx < 2 && n <= 6) {
      cols = 2;
      rows = Math.ceil(n / 2);
    } else {
      const aspect = Math.max(0.3, zone.w / Math.max(1, zone.h));
      cols = Math.max(1, Math.ceil(Math.sqrt(n * aspect)));
      rows = Math.max(1, Math.ceil(n / cols));
    }

    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const fx = cols === 1 ? 0.5 : c / (cols - 1);
      const fy = rows === 1 ? 0.5 : r / (rows - 1);
      slots.push({
        x: innerX + fx * innerW,
        y: innerY + fy * innerH,
      });
    }
  });

  while (slots.length < count) {
    slots.push({
      x: clamp(randomRange(halfW, worldW - halfW), halfW, worldW - halfW),
      y: clamp(randomRange(boardY + BOARD_H + halfH, worldH - halfH), halfH, worldH - halfH),
    });
  }

  return slots;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function scatterPiecesAroundBoard() {
  const order = shuffleArray(state.pieces.slice());
  const slots = shuffleArray(getTraySlots(order.length));
  const jitter = Math.min(state.cellW, state.cellH) * 0.05;
  const { worldW, worldH } = state.layout;
  const padX = Math.min(worldW * 0.25, state.cellW * 0.5 + state.unit * 0.22);
  const padY = Math.min(worldH * 0.25, state.cellH * 0.5 + state.unit * 0.22);

  order.forEach((piece, i) => {
    const slot = slots[i];
    piece.cx = clamp(slot.x + randomRange(-jitter, jitter), padX, worldW - padX);
    piece.cy = clamp(slot.y + randomRange(-jitter, jitter), padY, worldH - padY);
    piece.zIndex = state.nextZ++;
  });
}

function organizeLoosePieces(silent = false) {
  if (state.solved) return;
  const unlocked = state.pieces.filter((p) => !p.locked);
  if (unlocked.length === 0) return;

  // Group unlocked pieces so connected groups stay intact!
  const groupsMap = new Map();
  for (const p of unlocked) {
    if (!groupsMap.has(p.groupId)) groupsMap.set(p.groupId, []);
    groupsMap.get(p.groupId).push(p);
  }

  const singletons = [];
  const multiGroups = [];

  for (const list of groupsMap.values()) {
    if (list.length === 1) singletons.push(list[0]);
    else multiGroups.push(list);
  }

  // Keep edge pieces grouped first for a satisfying organizer feel
  singletons.sort((a, b) => Number(b.isEdge) - Number(a.isEdge) || a.id - b.id);

  const slots = getTraySlots(singletons.length);
  singletons.forEach((piece, i) => {
    const slot = slots[i];
    piece.cx = slot.x;
    piece.cy = slot.y;
    piece.zIndex = state.nextZ++;
  });

  // Gently clamp multi-piece groups inside bounds and nudge them off the board center if covering it completely
  const { worldW, worldH, boardX, boardY } = state.layout;
  multiGroups.forEach((group) => {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of group) {
      minX = Math.min(minX, p.cx);
      maxX = Math.max(maxX, p.cx);
      minY = Math.min(minY, p.cy);
      maxY = Math.max(maxY, p.cy);
    }
    let dx = 0;
    let dy = 0;
    const pad = 40;
    if (minX < pad) dx += pad - minX;
    if (maxX + dx > worldW - pad) dx -= maxX + dx - (worldW - pad);
    if (minY < pad) dy += pad - minY;
    if (maxY + dy > worldH - pad) dy -= maxY + dy - (worldH - pad);

    // If group still sits inside the board, push to nearest edge if space allows
    const midX = (minX + maxX) / 2 + dx;
    const midY = (minY + maxY) / 2 + dy;
    const onBoard = midX > boardX && midX < boardX + BOARD_W && midY > boardY && midY < boardY + BOARD_H;
    if (onBoard) {
      if (state.layout.isPortrait) {
        const targetY = Math.min(worldH - 60, boardY + BOARD_H + 90);
        dy += targetY - midY;
      } else if (midX < boardX + BOARD_W / 2) {
        dx += Math.max(60, boardX * 0.48) - midX;
      } else {
        dx += Math.min(worldW - 60, boardX + BOARD_W + (worldW - (boardX + BOARD_W)) * 0.52) - midX;
      }
    }

    for (const p of group) {
      p.cx = clamp(p.cx + dx, 32, worldW - 32);
      p.cy = clamp(p.cy + dy, 32, worldH - 32);
    }
  });

  if (!silent) {
    sound.playPickup();
    showToast('Peças soltas organizadas nas margens.');
  }
}

/* ==================== Game Lifecycle ==================== */

async function startCityGame(city, isCustom = false) {
  state.screen = 'game';
  state.activeCity = city;
  state.isCustomPhoto = isCustom;
  state.solved = false;
  state.victoryBlend = 0;
  state.shimmerProgress = -0.4;
  state.moves = 0;
  state.elapsedSeconds = 0;
  state.timerAccumulated = 0;
  state.timerStartedAt = null;
  state.hint = null;
  state.snapFlashes = [];
  state.confetti = [];
  state.groupGlide = null;
  state.drag = null;
  state.edgesOnly = false;
  state.showPreview = false;

  dom.galleryView.hidden = true;
  dom.gameView.hidden = false;
  dom.victoryOverlay.hidden = true;
  dom.btnReopenVictory.hidden = true;
  document.body.classList.add('in-game');

  const diff = DIFFICULTIES[state.difficultyId];
  dom.activeCityTitle.textContent = city.name;
  dom.activeDifficultyLabel.textContent = `${diff.label} · ${diff.count} peças${state.rotationMode ? ' · Rotação' : ''}`;
  dom.referenceImg.src = city.image;
  updateToolbarState();
  updateSoundButton();
  updateTimerUI();

  computeWorldLayout();

  try {
    const img = await loadImage(city.image);
    state.boardImageCanvas = buildBoardImageCanvas(img);
    buildPuzzlePieces();
    updateProgressUI();
    ensureLoop();
  } catch {
    showToast('Não foi possível carregar a imagem deste cenário.');
  }
}

function returnToGallery() {
  state.screen = 'gallery';
  state.drag = null;
  state.timerStartedAt = null;
  dom.gameView.hidden = true;
  dom.galleryView.hidden = false;
  dom.victoryOverlay.hidden = true;
  dom.btnReopenVictory.hidden = true;
  document.body.classList.remove('in-game');
  renderGallery();
}

function restartCurrentGame() {
  if (!state.boardImageCanvas) return;
  state.solved = false;
  state.victoryBlend = 0;
  state.shimmerProgress = -0.4;
  state.moves = 0;
  state.timerAccumulated = 0;
  state.timerStartedAt = null;
  state.hint = null;
  state.snapFlashes = [];
  state.confetti = [];
  state.groupGlide = null;
  state.drag = null;
  dom.victoryOverlay.hidden = true;
  dom.btnReopenVictory.hidden = true;

  buildPuzzlePieces();
  updateProgressUI();
  updateTimerUI();
  sound.playPickup();
  showToast('Novo embaralhamento pronto!');
}

/* ==================== Group Operations & Magnetic Snapping ==================== */

function getGroupPieces(groupId) {
  return state.pieces.filter((p) => p.groupId === groupId);
}

function bringGroupToFront(groupId) {
  const members = getGroupPieces(groupId);
  for (const p of members) {
    if (!p.locked) {
      p.zIndex = state.nextZ++;
    }
  }
}

function rotateGroupAround(piece, quarterTurns = 1) {
  if (piece.locked || state.solved) return;
  const members = getGroupPieces(piece.groupId);
  const pivotX = piece.cx;
  const pivotY = piece.cy;

  for (const m of members) {
    const [rx, ry] = rotateVector(m.cx - pivotX, m.cy - pivotY, quarterTurns);
    m.cx = clamp(pivotX + rx, 36, state.layout.worldW - 36);
    m.cy = clamp(pivotY + ry, 36, state.layout.worldH - 36);
    m.rotation = (m.rotation + quarterTurns) % 4;
  }

  sound.playRotate();
  startTimerIfNeeded();
  state.moves += 1;
  trySnapGroup(piece.groupId);
}

function addSnapFlash(piecesList, isLock) {
  state.snapFlashes.push({
    pieces: piecesList.slice(),
    startedAt: performance.now(),
    duration: isLock ? 460 : 320,
    isLock,
  });
}

function mergeGroups(activeGroupId, otherGroupId, dx, dy, lockBoth) {
  const activePieces = getGroupPieces(activeGroupId);
  const otherPieces = getGroupPieces(otherGroupId);
  const targetGroupId = lockBoth ? otherGroupId : activeGroupId;

  for (const p of activePieces) {
    p.cx += dx;
    p.cy += dy;
    p.groupId = targetGroupId;
    if (lockBoth) {
      p.cx = p.targetX;
      p.cy = p.targetY;
      p.rotation = 0;
      p.locked = true;
      p.zIndex = 0;
    }
  }

  if (!lockBoth) {
    for (const p of otherPieces) {
      p.groupId = targetGroupId;
      p.zIndex = state.nextZ++;
    }
  }

  return targetGroupId;
}

function trySnapGroup(initialGroupId) {
  let activeGroupId = initialGroupId;
  const snapDist = Math.max(20, Math.min(state.cellW, state.cellH) * 0.28);
  let snappedAny = false;
  let lockedAny = false;

  const neighborOffsets = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 },
  ];

  // Fixed-point loop catches chain snaps (bridge pieces uniting 2+ groups at once)
  let changed = true;
  while (changed) {
    changed = false;
    const members = getGroupPieces(activeGroupId);
    if (members.length === 0 || members[0].locked) break;

    // 1) Snap to board slot if rotation === 0
    if (members[0].rotation === 0) {
      let bestBoardPiece = null;
      let bestDist = snapDist;
      for (const p of members) {
        const d = Math.hypot(p.targetX - p.cx, p.targetY - p.cy);
        if (d < bestDist) {
          bestDist = d;
          bestBoardPiece = p;
        }
      }

      if (bestBoardPiece) {
        for (const p of members) {
          p.cx = p.targetX;
          p.cy = p.targetY;
          p.rotation = 0;
          p.locked = true;
          p.zIndex = 0;
        }
        addSnapFlash(members, true);
        snappedAny = true;
        lockedAny = true;
        break;
      }
    }

    // 2) Snap piece-to-piece with true neighbors of matching rotation
    let foundMatch = null;
    let bestNeighborDist = snapDist;

    for (const a of members) {
      for (const off of neighborOffsets) {
        const nr = a.row + off.dr;
        const nc = a.col + off.dc;
        if (nr < 0 || nr >= state.rows || nc < 0 || nc >= state.cols) continue;

        const b = state.pieceMap.get(nr * state.cols + nc);
        if (!b || b.groupId === activeGroupId) continue;
        if (a.rotation !== b.rotation) continue;

        const baseDx = off.dc * state.cellW;
        const baseDy = off.dr * state.cellH;
        const [expDx, expDy] = rotateVector(baseDx, baseDy, a.rotation);

        const actualDx = b.cx - a.cx;
        const actualDy = b.cy - a.cy;
        const shiftX = actualDx - expDx;
        const shiftY = actualDy - expDy;
        const dist = Math.hypot(shiftX, shiftY);

        if (dist < bestNeighborDist) {
          bestNeighborDist = dist;
          foundMatch = { a, b, shiftX, shiftY };
        }
      }
    }

    if (foundMatch) {
      const { b, shiftX, shiftY } = foundMatch;
      const lockResult = b.locked;
      const merged = mergeGroups(activeGroupId, b.groupId, shiftX, shiftY, lockResult);
      activeGroupId = merged;
      addSnapFlash(getGroupPieces(merged), lockResult);
      snappedAny = true;
      lockedAny = lockedAny || lockResult;
      changed = !lockResult;
    }
  }

  if (snappedAny) {
    if (state.hint) {
      const hintPiece = state.pieceMap.get(state.hint.pieceId);
      if (hintPiece && hintPiece.locked) {
        state.hint = null;
      }
    }
    const lockedCount = state.pieces.filter((p) => p.locked).length;
    sound.playSnap(lockedCount / state.pieces.length, lockedAny);
    updateProgressUI();
    checkVictory();
  }
}

function checkVictory() {
  if (state.solved) return;

  const allLocked = state.pieces.every((p) => p.locked);
  if (allLocked) {
    triggerVictory();
    return;
  }

  // Special case: every piece assembled into one free group at rotation === 0
  const first = state.pieces[0];
  const allOneGroup = state.pieces.every((p) => p.groupId === first.groupId && p.rotation === 0);
  if (allOneGroup) {
    const startPositions = state.pieces.map((p) => ({ piece: p, x: p.cx, y: p.cy }));
    state.groupGlide = {
      items: startPositions,
      startedAt: performance.now(),
      duration: 420,
    };
  }
}

function spawnConfetti() {
  const palette = ['#c4573a', '#e8c794', '#215b63', '#fbf8f3', '#d4a353', '#3d8b96'];
  const count = 90;
  const cx = state.layout.boardX + BOARD_W / 2;
  const cy = state.layout.boardY + BOARD_H / 2;
  state.confetti = [];

  for (let i = 0; i < count; i++) {
    const angle = randomRange(0, Math.PI * 2);
    const speed = randomRange(90, 320);
    state.confetti.push({
      x: cx + randomRange(-80, 80),
      y: cy + randomRange(-60, 60),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 180,
      rot: randomRange(0, Math.PI * 2),
      vrot: randomRange(-8, 8),
      w: randomRange(6, 11),
      h: randomRange(4, 7),
      color: palette[i % palette.length],
      life: 1,
      decay: randomRange(0.28, 0.52),
    });
  }
}

function triggerVictory() {
  state.solved = true;
  state.timerAccumulated = getCurrentSeconds();
  state.timerStartedAt = null;
  state.elapsedSeconds = Math.round(state.timerAccumulated);
  state.hint = null;
  state.shimmerProgress = -0.35;
  state.edgesOnly = false;
  state.showPreview = false;
  updateToolbarState();
  updateTimerUI();
  updateProgressUI();

  spawnConfetti();
  sound.playVictory();

  const isRecord =
    !state.isCustomPhoto &&
    Storage.saveRecord(state.activeCity.id, state.difficultyId, state.elapsedSeconds);

  dom.victoryCountry.textContent = state.activeCity.country;
  dom.victoryTitle.textContent = state.activeCity.name;
  dom.victoryFact.textContent = state.activeCity.fact;
  dom.statTime.textContent = formatTime(state.elapsedSeconds);
  dom.statMoves.textContent = String(state.moves);
  dom.statPieces.textContent = String(state.pieces.length);
  dom.recordBadge.hidden = !isRecord;

  const isMaster = state.difficultyId === 'master';
  dom.btnNextDifficulty.hidden = isMaster;

  setTimeout(() => {
    if (state.solved) {
      dom.victoryOverlay.hidden = false;
      dom.btnReopenVictory.hidden = true;
    }
  }, 680);
}

/* ==================== Hint System ==================== */

function triggerHint() {
  if (state.solved) return;
  const candidates = state.pieces.filter((p) => {
    if (p.locked) return false;
    if (state.edgesOnly && !p.isEdge) return false;
    return true;
  });

  if (candidates.length === 0) {
    showToast('Desative "Bordas" para receber dica das peças internas.');
    return;
  }

  // Prefer a piece whose true neighbor is already locked on the board
  let chosen = candidates.find((p) => {
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    return dirs.some(([dr, dc]) => {
      const nb = state.pieceMap.get((p.row + dr) * state.cols + (p.col + dc));
      return nb && nb.locked;
    });
  });

  if (!chosen) {
    chosen = candidates.find((p) => p.isEdge) || candidates[0];
  }

  state.hint = {
    pieceId: chosen.id,
    startedAt: performance.now(),
    duration: 2800,
  };
  bringGroupToFront(chosen.groupId);
  sound.playRotate();

  if (chosen.rotation !== 0) {
    showToast('Dica: gire esta peça até alinhar a imagem.');
  }
}

/* ==================== Pointer Interaction ==================== */

function hitTestPiece(worldX, worldY) {
  const ordered = state.pieces
    .slice()
    .sort((a, b) => Number(a.locked) - Number(b.locked) || b.zIndex - a.zIndex);

  for (const piece of ordered) {
    if (piece.locked) continue;
    if (state.edgesOnly && !piece.isEdge) continue;

    // Fast bounding check before Path2D hit-test
    const maxR = Math.max(state.cellW, state.cellH) * 0.78;
    if (Math.abs(worldX - piece.cx) > maxR || Math.abs(worldY - piece.cy) > maxR) continue;

    const [lx, ly] = rotateVector(worldX - piece.cx, worldY - piece.cy, -piece.rotation);
    if (hitCtx.isPointInPath(piece.path2D, lx, ly)) {
      return piece;
    }
  }
  return null;
}

function handlePointerDown(e) {
  if (state.solved || (e.pointerType === 'mouse' && e.button !== 0)) return;
  const world = screenToWorld(e.clientX, e.clientY);
  const hit = hitTestPiece(world.x, world.y);
  if (!hit) return;

  e.preventDefault();
  dom.canvas.setPointerCapture(e.pointerId);
  dom.canvas.classList.add('is-dragging');
  startTimerIfNeeded();

  bringGroupToFront(hit.groupId);
  const members = getGroupPieces(hit.groupId);
  state.drag = {
    pointerId: e.pointerId,
    pieceId: hit.id,
    groupId: hit.groupId,
    startScreenX: e.clientX,
    startScreenY: e.clientY,
    startWorldX: world.x,
    startWorldY: world.y,
    moved: false,
    members: members.map((m) => ({ piece: m, startX: m.cx, startY: m.cy })),
  };

  sound.playPickup();
}

function handlePointerMove(e) {
  const world = screenToWorld(e.clientX, e.clientY);

  if (!state.drag) {
    const hover = hitTestPiece(world.x, world.y);
    state.hoverPieceId = hover ? hover.id : null;
    dom.canvas.style.cursor = hover ? 'grab' : 'default';
    return;
  }

  if (e.pointerId !== state.drag.pointerId) return;
  e.preventDefault();

  const screenDist = Math.hypot(e.clientX - state.drag.startScreenX, e.clientY - state.drag.startScreenY);
  if (screenDist >= 6) {
    state.drag.moved = true;
  }

  const dx = world.x - state.drag.startWorldX;
  const dy = world.y - state.drag.startWorldY;
  const margin = 28;
  const { worldW, worldH } = state.layout;

  // Compute safe delta clamping entire group inside world
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const item of state.drag.members) {
    minX = Math.min(minX, item.startX);
    maxX = Math.max(maxX, item.startX);
    minY = Math.min(minY, item.startY);
    maxY = Math.max(maxY, item.startY);
  }

  const clampedDx = clamp(dx, margin - minX, worldW - margin - maxX);
  const clampedDy = clamp(dy, margin - minY, worldH - margin - maxY);

  for (const item of state.drag.members) {
    item.piece.cx = item.startX + clampedDx;
    item.piece.cy = item.startY + clampedDy;
  }
}

function finishDrag(e) {
  if (!state.drag || e.pointerId !== state.drag.pointerId) return;
  const drag = state.drag;
  state.drag = null;
  dom.canvas.classList.remove('is-dragging');
  try {
    dom.canvas.releasePointerCapture(e.pointerId);
  } catch {
    // ignore
  }

  const piece = state.pieceMap.get(drag.pieceId);
  if (!piece) return;

  if (!drag.moved && state.rotationMode) {
    rotateGroupAround(piece, 1);
    return;
  }

  if (drag.moved) {
    state.moves += 1;
    trySnapGroup(drag.groupId);
  }
}

/* ==================== Canvas Rendering Loop ==================== */

function renderFrame(now) {
  const dt = Math.min(0.05, (now - (state.lastFrameAt || now)) / 1000);
  state.lastFrameAt = now;

  // Smooth whole-group glide to board when solved away from board
  if (state.groupGlide) {
    const t = Math.min(1, (now - state.groupGlide.startedAt) / state.groupGlide.duration);
    const ease = 1 - Math.pow(1 - t, 3);
    for (const item of state.groupGlide.items) {
      item.piece.cx = item.x + (item.piece.targetX - item.x) * ease;
      item.piece.cy = item.y + (item.piece.targetY - item.y) * ease;
    }
    if (t >= 1) {
      for (const item of state.groupGlide.items) {
        item.piece.cx = item.piece.targetX;
        item.piece.cy = item.piece.targetY;
        item.piece.locked = true;
        item.piece.zIndex = 0;
      }
      state.groupGlide = null;
      triggerVictory();
    }
  }

  if (state.solved) {
    state.victoryBlend = Math.min(1, state.victoryBlend + dt * 1.9);
    if (state.shimmerProgress < 1.5) {
      state.shimmerProgress += dt * 0.95;
    }
  }

  if (state.timerStartedAt !== null && !state.solved) {
    updateTimerUI();
  }

  const { dpr, viewW, viewH, offsetX, offsetY, scale, boardX, boardY } = state.layout;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, viewW, viewH);

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  // Subtle brass frame and felt board recess
  drawRoundedRect(ctx, boardX - 7, boardY - 7, BOARD_W + 14, BOARD_H + 14, 12);
  ctx.fillStyle = 'rgba(20, 24, 26, 0.72)';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(200, 169, 126, 0.45)';
  ctx.stroke();

  // Board mat interior
  drawRoundedRect(ctx, boardX, boardY, BOARD_W, BOARD_H, 6);
  ctx.fillStyle = 'rgba(18, 22, 24, 0.65)';
  ctx.fill();

  // Very faint grid guides to give visual rhythm without clutter
  ctx.save();
  drawRoundedRect(ctx, boardX, boardY, BOARD_W, BOARD_H, 6);
  ctx.clip();

  if (state.showPreview && state.boardImageCanvas) {
    ctx.globalAlpha = 0.25;
    ctx.drawImage(state.boardImageCanvas, boardX, boardY, BOARD_W, BOARD_H);
    ctx.globalAlpha = 1;
  }

  ctx.strokeStyle = 'rgba(244, 239, 230, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let c = 1; c < state.cols; c++) {
    const x = boardX + c * state.cellW;
    ctx.moveTo(x, boardY);
    ctx.lineTo(x, boardY + BOARD_H);
  }
  for (let r = 1; r < state.rows; r++) {
    const y = boardY + r * state.cellH;
    ctx.moveTo(boardX, y);
    ctx.lineTo(boardX + BOARD_W, y);
  }
  ctx.stroke();
  ctx.restore();

  // Draw pieces in z-order: locked first, then unlocked by ascending zIndex
  const draggingGroupId = state.drag ? state.drag.groupId : null;
  const lockedPieces = state.pieces.filter((p) => p.locked);
  const unlockedPieces = state.pieces
    .filter((p) => !p.locked)
    .sort((a, b) => a.zIndex - b.zIndex);

  for (const p of lockedPieces) {
    drawPiece(p, false);
  }

  // Merge solved image seamlessly with golden shimmer on victory
  if (state.solved && state.boardImageCanvas && state.victoryBlend > 0) {
    ctx.save();
    drawRoundedRect(ctx, boardX, boardY, BOARD_W, BOARD_H, 5);
    ctx.clip();
    ctx.globalAlpha = state.victoryBlend;
    ctx.drawImage(state.boardImageCanvas, boardX, boardY, BOARD_W, BOARD_H);

    if (state.shimmerProgress > -0.3 && state.shimmerProgress < 1.35) {
      const gradX = boardX + state.shimmerProgress * BOARD_W;
      const grad = ctx.createLinearGradient(gradX - 110, boardY, gradX + 110, boardY + BOARD_H);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,244,214,0.34)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.fillRect(boardX, boardY, BOARD_W, BOARD_H);
    }
    ctx.restore();
  }

  for (const p of unlockedPieces) {
    const isLifted = p.groupId === draggingGroupId;
    drawPiece(p, isLifted);
  }

  // Snap flashes
  const aliveFlashes = [];
  for (const flash of state.snapFlashes) {
    const t = (now - flash.startedAt) / flash.duration;
    if (t >= 1) continue;
    aliveFlashes.push(flash);
    const alpha = (1 - t) * (flash.isLock ? 0.85 : 0.65);

    ctx.save();
    for (const p of flash.pieces) {
      ctx.save();
      ctx.translate(p.cx, p.cy);
      if (p.rotation !== 0) ctx.rotate((p.rotation * Math.PI) / 2);
      ctx.strokeStyle = flash.isLock
        ? `rgba(240, 211, 146, ${alpha})`
        : `rgba(255, 250, 238, ${alpha})`;
      ctx.lineWidth = flash.isLock ? 3.2 : 2.2;
      ctx.stroke(p.path2D);
      ctx.restore();
    }
    ctx.restore();
  }
  state.snapFlashes = aliveFlashes;

  // Hint highlight
  if (state.hint) {
    const elapsed = now - state.hint.startedAt;
    if (elapsed >= state.hint.duration) {
      state.hint = null;
    } else {
      const p = state.pieceMap.get(state.hint.pieceId);
      if (p) {
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 0.011);
        const fade = elapsed > state.hint.duration - 500 ? (state.hint.duration - elapsed) / 500 : 1;

        ctx.save();
        // Piece glow
        ctx.save();
        ctx.translate(p.cx, p.cy);
        if (p.rotation !== 0) ctx.rotate((p.rotation * Math.PI) / 2);
        ctx.strokeStyle = `rgba(245, 208, 120, ${(0.55 + pulse * 0.45) * fade})`;
        ctx.lineWidth = 4.2 + pulse * 2.2;
        ctx.stroke(p.path2D);
        ctx.restore();

        // Destination outline on board
        ctx.save();
        ctx.translate(p.targetX, p.targetY);
        ctx.strokeStyle = `rgba(232, 199, 148, ${(0.48 + pulse * 0.45) * fade})`;
        ctx.lineWidth = 2.8;
        ctx.setLineDash([7, 5]);
        ctx.stroke(p.path2D);
        ctx.restore();

        // Subtle curved guide line between piece and destination
        ctx.beginPath();
        ctx.moveTo(p.cx, p.cy);
        ctx.lineTo(p.targetX, p.targetY);
        ctx.strokeStyle = `rgba(232, 199, 148, ${0.28 * fade})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 7]);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Confetti physics
  if (state.confetti.length > 0) {
    const remaining = [];
    for (const c of state.confetti) {
      c.vy += 420 * dt;
      c.vx *= 0.992;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vrot * dt;
      c.life -= c.decay * dt;
      if (c.life <= 0) continue;
      remaining.push(c);

      ctx.save();
      ctx.globalAlpha = Math.max(0, c.life);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }
    state.confetti = remaining;
  }

  ctx.restore();
  state.rafId = requestAnimationFrame(renderFrame);
}

function drawPiece(piece, isLifted) {
  const { sprite } = piece;
  if (!sprite) return;

  const dimmed = !piece.locked && state.edgesOnly && !piece.isEdge;

  ctx.save();
  ctx.translate(piece.cx, piece.cy);
  if (piece.rotation !== 0) {
    ctx.rotate((piece.rotation * Math.PI) / 2);
  }

  if (dimmed) {
    ctx.globalAlpha = 0.16;
  } else if (isLifted) {
    ctx.scale(1.04, 1.04);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 12;
  } else if (!piece.locked) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.36)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
  }

  ctx.drawImage(
    sprite.canvas,
    -sprite.logicalW / 2,
    -sprite.logicalH / 2,
    sprite.logicalW,
    sprite.logicalH
  );

  ctx.restore();
}

function ensureLoop() {
  if (state.rafId !== null) return;
  state.lastFrameAt = performance.now();
  state.rafId = requestAnimationFrame(renderFrame);
}

/* ==================== Event Bindings ==================== */

function bindEvents() {
  dom.diffButtons.forEach((btn) => {
    btn.addEventListener('click', () => setDifficulty(btn.dataset.difficulty));
  });

  dom.categoryTabs.forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category));
  });

  dom.rotationToggle.addEventListener('click', () => {
    state.rotationMode = !state.rotationMode;
    dom.rotationToggle.classList.toggle('is-active', state.rotationMode);
    dom.rotationToggle.setAttribute('aria-pressed', String(state.rotationMode));
  });

  dom.customPhotoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (state.customObjectUrl) {
      URL.revokeObjectURL(state.customObjectUrl);
    }
    const url = URL.createObjectURL(file);
    state.customObjectUrl = url;
    const baseName = file.name.replace(/\.[^.]+$/, '').slice(0, 32) || 'Sua Foto';
    const customCity = {
      id: 'custom_photo',
      name: baseName,
      country: 'Personalizada',
      image: url,
      tagline: 'Sua fotografia transformada em cartão-postal.',
      fact: 'Você concluiu um quebra-cabeça criado com a sua própria imagem!',
    };
    dom.customPhotoInput.value = '';
    startCityGame(customCity, true);
  });

  dom.btnBack.addEventListener('click', returnToGallery);
  dom.btnPreview.addEventListener('click', () => {
    state.showPreview = !state.showPreview;
    updateToolbarState();
  });
  dom.btnCloseReference.addEventListener('click', () => {
    state.showPreview = false;
    updateToolbarState();
  });
  dom.btnEdges.addEventListener('click', () => {
    state.edgesOnly = !state.edgesOnly;
    updateToolbarState();
    showToast(state.edgesOnly ? 'Mostrando apenas peças de borda e canto.' : 'Todas as peças visíveis.');
  });
  dom.btnOrganize.addEventListener('click', () => organizeLoosePieces(false));
  dom.btnHint.addEventListener('click', triggerHint);
  dom.btnSound.addEventListener('click', () => {
    sound.setEnabled(!sound.enabled);
    updateSoundButton();
    if (sound.enabled) sound.playRotate();
  });
  dom.btnRestart.addEventListener('click', restartCurrentGame);

  dom.btnViewPhoto.addEventListener('click', () => {
    dom.victoryOverlay.hidden = true;
    dom.btnReopenVictory.hidden = false;
  });
  dom.btnReopenVictory.addEventListener('click', () => {
    dom.victoryOverlay.hidden = false;
    dom.btnReopenVictory.hidden = true;
  });
  dom.btnPlayAgain.addEventListener('click', restartCurrentGame);
  dom.btnVictoryGallery.addEventListener('click', returnToGallery);

  dom.btnNextCity.addEventListener('click', () => {
    const items = currentCategory().items;
    const idx = items.findIndex((c) => c.id === state.activeCity.id);
    const next = items[(idx + 1) % items.length];
    startCityGame(next, false);
  });
  dom.btnNextDifficulty.addEventListener('click', () => {
    const idx = DIFFICULTY_ORDER.indexOf(state.difficultyId);
    const nextDiff = DIFFICULTY_ORDER[Math.min(DIFFICULTY_ORDER.length - 1, idx + 1)];
    setDifficulty(nextDiff);
    startCityGame(state.activeCity, state.isCustomPhoto);
  });

  dom.canvas.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('pointermove', handlePointerMove, { passive: false });
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);

  window.addEventListener('keydown', (e) => {
    if (dom.gameView.hidden) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const key = e.key.toLowerCase();
    if (key === 'p') {
      state.showPreview = !state.showPreview;
      updateToolbarState();
    } else if (key === 'b') {
      state.edgesOnly = !state.edgesOnly;
      updateToolbarState();
    } else if (key === 'h') {
      triggerHint();
    } else if (key === 'escape') {
      if (state.showPreview) {
        state.showPreview = false;
        updateToolbarState();
      }
    } else if ((key === 'r' || key === ' ') && state.rotationMode && !state.solved) {
      e.preventDefault();
      const targetId = state.drag ? state.drag.pieceId : state.hoverPieceId;
      const targetPiece = targetId !== null ? state.pieceMap.get(targetId) : null;
      if (targetPiece && !targetPiece.locked) {
        rotateGroupAround(targetPiece, 1);
      }
    }
  });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      if (!dom.gameView.hidden) {
        computeWorldLayout();
      }
    });
    ro.observe(dom.boardStage);
  } else {
    window.addEventListener('resize', () => {
      if (!dom.gameView.hidden) {
        computeWorldLayout();
      }
    });
  }
}

/* ==================== Boot ==================== */

updateSoundButton();
renderGallery();
bindEvents();
