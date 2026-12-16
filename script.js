// Elementos das telas e HUD
const startScreen = document.getElementById('start-screen');
const shopScreen = document.getElementById('shop-screen');
const gameScreen = document.getElementById('game-screen');
const gameOverScreen = document.getElementById('game-over-screen');

const playBtn = document.getElementById('play-btn');
const shopBtn = document.getElementById('shop-btn');
const shopBackBtn = document.getElementById('shop-back-btn');
const gameoverShopBtn = document.getElementById('gameover-shop-btn');
const restartBtn = document.getElementById('restart-btn');
const menuBtn = document.getElementById('menu-btn');

const scoreEl = document.getElementById('score-value');
const hudHighscoreEl = document.getElementById('hud-highscore');
const hudCoinsEl = document.getElementById('hud-coins');
const livesEl = document.getElementById('lives-value');
const powerupsBarEl = document.getElementById('powerups-bar');
const finalScoreEl = document.getElementById('final-score');
const startHighscoreEl = document.getElementById('start-highscore');
const startCoinsEl = document.getElementById('start-coins');
const shopCoinsEl = document.getElementById('shop-coins');
const gameoverHighscoreEl = document.getElementById('gameover-highscore');
const gameoverCoinsEl = document.getElementById('gameover-coins');
const newRecordTagEl = document.getElementById('new-record-tag');
const shopItemsEl = document.getElementById('shop-items');
const shopTabBtns = document.querySelectorAll('.shop-tab');
const modeMouseBtn = document.getElementById('mode-mouse-btn');
const modeCameraBtn = document.getElementById('mode-camera-btn');
const cameraSettingsEl = document.getElementById('camera-settings');
const sensitivitySliderEl = document.getElementById('sensitivity-slider');
const sensitivityValueEl = document.getElementById('sensitivity-value');
const cameraStatusEl = document.getElementById('camera-status');
const webcamVideoEl = document.getElementById('webcam-video');
const webcamHudEl = document.getElementById('webcam-hud');
const webcamPreviewEl = document.getElementById('webcam-preview');
const webcamPreviewCtx = webcamPreviewEl.getContext('2d');
const gestureBadgeEl = document.getElementById('gesture-badge');

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const HIGHSCORE_KEY = 'fruit_ninja_highscore';
const COINS_KEY = 'fruit_ninja_coins';
const SHOP_KEY = 'fruit_ninja_shop';

// Catálogo da Lojinha
const SHOP_CATALOG = {
    backgrounds: [
        { id: 'dojo', name: 'Dojo Clássico', price: 0, css: 'radial-gradient(circle at center, #5c3a21 0%, #2c1810 100%)', preview: '🪵' },
        { id: 'night', name: 'Noite Estrelada', price: 25, css: 'radial-gradient(circle at center, #1e293b 0%, #090d16 100%)', preview: '🌙' },
        { id: 'zen', name: 'Floresta Zen', price: 50, css: 'radial-gradient(circle at center, #1b4332 0%, #081c15 100%)', preview: '🎋' },
        { id: 'volcano', name: 'Dojo Vulcão', price: 80, css: 'radial-gradient(circle at center, #7f1d1d 0%, #2a0808 100%)', preview: '🌋' }
    ],
    fruits: [
        {
            id: 'classic',
            name: 'Set Clássico',
            price: 0,
            preview: '🍉',
            previewBg: 'linear-gradient(135deg, #2a9d8f, #e63946)',
            types: [
                { name: 'Melancia', color: '#2a9d8f', innerColor: '#e63946', radius: 60 },
                { name: 'Laranja', color: '#f77f00', innerColor: '#fcbf49', radius: 53 },
                { name: 'Maçã', color: '#d62828', innerColor: '#fff1d0', radius: 50 },
                { name: 'Limão', color: '#8ac926', innerColor: '#d9ed92', radius: 47 },
                { name: 'Uva', color: '#7209b7', innerColor: '#b5179e', radius: 46 }
            ]
        },
        {
            id: 'tropical',
            name: 'Set Tropical',
            price: 30,
            preview: '🍍',
            previewBg: 'linear-gradient(135deg, #fbbf24, #ec4899)',
            types: [
                { name: 'Abacaxi', color: '#eab308', innerColor: '#fef08a', radius: 60 },
                { name: 'Pitaia', color: '#db2777', innerColor: '#fbcfe8', radius: 53 },
                { name: 'Manga', color: '#f97316', innerColor: '#fed7aa', radius: 50 },
                { name: 'Kiwi', color: '#65a30d', innerColor: '#bef264', radius: 47 },
                { name: 'Coco', color: '#78350f', innerColor: '#f8fafc', radius: 48 }
            ]
        },
        {
            id: 'neon',
            name: 'Set Neon',
            price: 60,
            preview: '⚡',
            previewBg: 'linear-gradient(135deg, #06b6d4, #a855f7)',
            types: [
                { name: 'Ciano', color: '#06b6d4', innerColor: '#a5f3fc', radius: 58 },
                { name: 'Magenta', color: '#d946ef', innerColor: '#f5d0fe', radius: 52 },
                { name: 'Lima', color: '#84cc16', innerColor: '#ecfccb', radius: 50 },
                { name: 'Violeta', color: '#8b5cf6', innerColor: '#ddd6fe', radius: 47 },
                { name: 'Rosa', color: '#f43f5e', innerColor: '#fecdd3', radius: 46 }
            ]
        },
        {
            id: 'ice',
            name: 'Set Gelado',
            price: 90,
            preview: '❄️',
            previewBg: 'linear-gradient(135deg, #38bdf8, #e0f2fe)',
            types: [
                { name: 'Glacial', color: '#0284c7', innerColor: '#bae6fd', radius: 58 },
                { name: 'Menta', color: '#0d9488', innerColor: '#99f6e4', radius: 52 },
                { name: 'Safira', color: '#2563eb', innerColor: '#bfdbfe', radius: 50 },
                { name: 'Cristal', color: '#6366f1', innerColor: '#e0e7ff', radius: 47 },
                { name: 'Neve', color: '#64748b', innerColor: '#f1f5f9', radius: 46 }
            ]
        }
    ],
    blades: [
        { id: 'white', name: 'Katana Branca', price: 0, color: '255, 255, 255', glowBlur: 6, width: 10, preview: '⚔️', previewBg: '#cbd5e1' },
        { id: 'fire', name: 'Lâmina de Fogo', price: 25, color: '255, 115, 29', glowBlur: 24, width: 14, preview: '🔥', previewBg: '#f97316' },
        { id: 'electric', name: 'Lâmina Elétrica', price: 45, color: '56, 189, 248', glowBlur: 28, width: 14, preview: '⚡', previewBg: '#38bdf8' },
        { id: 'gold', name: 'Lâmina Dourada', price: 75, color: '250, 204, 21', glowBlur: 36, width: 16, preview: '✨', previewBg: '#facc15' }
    ]
};

// Sistema de efeitos sonoros com Web Audio API
const SoundFX = (() => {
    let audioCtx = null;

    function getContext() {
        if (!audioCtx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                audioCtx = new AudioCtx();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function playTone(startFreq, endFreq, duration, type = 'sine', volume = 0.2) {
        const ctxAudio = getContext();
        if (!ctxAudio) return;

        const now = ctxAudio.currentTime;
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);

        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(ctxAudio.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    function playNoise(duration, volume = 0.25) {
        const ctxAudio = getContext();
        if (!ctxAudio) return;

        const bufferSize = Math.floor(ctxAudio.sampleRate * duration);
        const buffer = ctxAudio.createBuffer(1, bufferSize, ctxAudio.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = ctxAudio.createBufferSource();
        noise.buffer = buffer;

        const filter = ctxAudio.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, ctxAudio.currentTime);

        const gain = ctxAudio.createGain();
        gain.gain.setValueAtTime(volume, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctxAudio.destination);

        noise.start();
    }

    return {
        start() {
            playTone(440, 660, 0.14, 'triangle', 0.16);
        },
        slice() {
            playTone(680, 1250, 0.09, 'triangle', 0.18);
            playNoise(0.06, 0.08);
        },
        miss() {
            playTone(280, 140, 0.22, 'sawtooth', 0.14);
        },
        bomb() {
            playNoise(0.45, 0.35);
            playTone(150, 35, 0.45, 'sawtooth', 0.3);
        },
        gameOver() {
            playTone(320, 110, 0.35, 'triangle', 0.2);
        },
        combo() {
            playTone(520, 780, 0.12, 'triangle', 0.2);
            setTimeout(() => playTone(780, 1040, 0.16, 'triangle', 0.2), 70);
        },
        powerUp() {
            playTone(480, 960, 0.22, 'sine', 0.22);
        }
    };
})();

// Estado da Lojinha
function loadShopState() {
    const defaults = {
        owned: { backgrounds: ['dojo'], fruits: ['classic'], blades: ['white'] },
        equipped: { backgrounds: 'dojo', fruits: 'classic', blades: 'white' }
    };
    try {
        const saved = JSON.parse(localStorage.getItem(SHOP_KEY));
        if (!saved || !saved.owned || !saved.equipped) return defaults;
        return saved;
    } catch {
        return defaults;
    }
}

let shopState = loadShopState();
let currentShopCategory = 'backgrounds';
let shopReturnScreen = 'start';

function saveShopState() {
    localStorage.setItem(SHOP_KEY, JSON.stringify(shopState));
}

function getEquippedItem(category) {
    const id = shopState.equipped[category];
    return SHOP_CATALOG[category].find(item => item.id === id) || SHOP_CATALOG[category][0];
}

function applyEquippedBackground() {
    const bg = getEquippedItem('backgrounds');
    document.body.style.background = bg.css;
}

// Estado do jogo
let score = 0;
let highScore = Number(localStorage.getItem(HIGHSCORE_KEY)) || 0;
let coins = Number(localStorage.getItem(COINS_KEY)) || 0;
let beatRecordInRun = false;
let lives = 3;
let isRunning = false;
let animationFrameId = null;
let lastTime = 0;
let spawnTimer = 0;
let nextSpawnDelay = 1.6;
let elapsedTime = 0;
let speedMultiplier = 1;

let fruits = [];
let slicedHalves = [];
let particles = [];
let floatingTexts = [];
let sliceTrail = [];
let isPointerDown = false;
let prevPointer = null;

// Combos e Power-ups
let comboCount = 0;
let comboTimer = 0;
let lastComboPos = { x: 0, y: 0 };
let doublePointsTimer = 0;
let slowMoTimer = 0;
let lifeLossCooldown = 0;
let nextBossScore = 16;
let shakeTimer = 0;
let damageFlashAlpha = 0;

let currentScreen = 'start';
let controlMode = localStorage.getItem('fruit_ninja_mode') || 'mouse';
let handSensitivity = Number(localStorage.getItem('fruit_ninja_sensitivity')) || 1.0;

// Estado da Visão Computacional (Webcam + MediaPipe Hands)
let handsInstance = null;
let webcamStream = null;
let cameraLoopId = null;
let isSendingFrame = false;
let handBlades = {};
let thumbsUpFrames = 0;
let gestureActionCooldown = 0;
let lastVisionTime = 0;

const VISION_INTERVAL_MS = 45; // Intervalo após cada inferência para não travar a tela
const CAMERA_FRUIT_SCALE = 1.32;

// Canvas pequeno offscreen para acelerar a leitura do MediaPipe
const visionCanvas = document.createElement('canvas');
visionCanvas.width = 256;
visionCanvas.height = 192;
const visionCtx = visionCanvas.getContext('2d', { willReadFrequently: false });

// Gravidade reduzida para deixar o movimento inicial mais lento
const GRAVITY = 620;
const MAX_SPEED_MULTIPLIER = 2.2;
const BOMB_CHANCE = 0.2;
const BOSS_START_SCORE = 25;
const BOSS_MAX_HP = 5;
const LIFE_LOSS_COOLDOWN = 2.0;
const COMBO_WINDOW = 0.32;
const DOUBLE_POINTS_DURATION = 7;
const SLOWMO_DURATION = 6;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function showScreen(screen) {
    currentScreen = screen;
    startScreen.classList.remove('active');
    shopScreen.classList.remove('active');
    gameScreen.classList.remove('active');
    gameOverScreen.classList.remove('active');

    if (screen === 'start') {
        startScreen.classList.add('active');
    } else if (screen === 'shop') {
        shopScreen.classList.add('active');
    } else if (screen === 'game') {
        gameScreen.classList.add('active');
    } else if (screen === 'gameover') {
        gameScreen.classList.add('active');
        gameOverScreen.classList.add('active');
    }

    // No modo câmera, o vídeo em tela cheia só aparece durante o jogo/derrota (menu inicial fica limpo)
    const showFullscreenCam = controlMode === 'camera' && Boolean(webcamStream) && (screen === 'game' || screen === 'gameover');
    webcamVideoEl.classList.toggle('hidden', !showFullscreenCam);
    webcamPreviewEl.style.display = screen === 'game' ? 'none' : 'block';
}

function updateHighScoreAndCoinsUI() {
    startHighscoreEl.textContent = highScore;
    hudHighscoreEl.textContent = highScore;
    gameoverHighscoreEl.textContent = highScore;

    startCoinsEl.textContent = coins;
    shopCoinsEl.textContent = coins;
    hudCoinsEl.textContent = `🪙 ${coins}`;
    gameoverCoinsEl.textContent = coins;
}

function renderShop() {
    shopCoinsEl.textContent = coins;
    const items = SHOP_CATALOG[currentShopCategory];

    shopItemsEl.innerHTML = items.map(item => {
        const isOwned = shopState.owned[currentShopCategory].includes(item.id);
        const isEquipped = shopState.equipped[currentShopCategory] === item.id;
        const previewStyle = item.css
            ? `background: ${item.css};`
            : `background: ${item.previewBg};`;

        let btnHtml;
        if (isEquipped) {
            btnHtml = `<button class="shop-item-btn equipped" disabled>Equipado</button>`;
        } else if (isOwned) {
            btnHtml = `<button class="shop-item-btn equip" data-id="${item.id}">Equipar</button>`;
        } else {
            const disabled = coins < item.price ? 'disabled' : '';
            btnHtml = `<button class="shop-item-btn buy" data-id="${item.id}" ${disabled}>🪙 ${item.price}</button>`;
        }

        return `
            <div class="shop-item ${isEquipped ? 'equipped' : ''}">
                <div class="shop-preview" style="${previewStyle}">${item.preview}</div>
                <div class="shop-item-name">${item.name}</div>
                ${btnHtml}
            </div>
        `;
    }).join('');
}

function updatePowerUpsUI() {
    const pills = [];
    if (doublePointsTimer > 0) {
        pills.push(`<div class="powerup-pill double">⚡ 2x Pontos (${Math.ceil(doublePointsTimer)}s)</div>`);
    }
    if (slowMoTimer > 0) {
        pills.push(`<div class="powerup-pill slowmo">❄️ Câmera Lenta (${Math.ceil(slowMoTimer)}s)</div>`);
    }
    powerupsBarEl.innerHTML = pills.join('');
}

function updateHUD() {
    scoreEl.textContent = score;
    hudHighscoreEl.textContent = highScore;
    hudCoinsEl.textContent = `🪙 ${coins}`;
    const hearts = '❤️'.repeat(Math.max(0, lives));
    const lost = '🖤'.repeat(Math.max(0, 3 - lives));
    livesEl.textContent = hearts + lost;
    updatePowerUpsUI();
}

applyEquippedBackground();
updateHighScoreAndCoinsUI();

async function startGame() {
    if (controlMode === 'camera' && !webcamStream) {
        await startCameraMode();
        if (controlMode !== 'camera') return;
    }

    score = 0;
    beatRecordInRun = false;
    lives = 3;
    fruits = [];
    slicedHalves = [];
    particles = [];
    floatingTexts = [];
    sliceTrail = [];
    isPointerDown = false;
    prevPointer = null;
    comboCount = 0;
    comboTimer = 0;
    doublePointsTimer = 0;
    slowMoTimer = 0;
    lifeLossCooldown = 0;
    nextBossScore = BOSS_START_SCORE;
    shakeTimer = 0;
    damageFlashAlpha = 0;
    spawnTimer = 0;
    nextSpawnDelay = 1.2;
    elapsedTime = 0;
    speedMultiplier = 1;

    newRecordTagEl.classList.add('hidden');
    gestureActionCooldown = 1.5;
    thumbsUpFrames = 0;
    for (const bladeState of Object.values(handBlades)) {
        bladeState.prevPoint = null;
        bladeState.trail = [];
    }
    resizeCanvas();
    updateHUD();
    showScreen('game');
    SoundFX.start();

    // Lança uma leva inicial ao clicar em Jogar
    launchFruitWave();

    isRunning = true;
    lastTime = performance.now();
    cancelAnimationFrame(animationFrameId);
    animationFrameId = requestAnimationFrame(gameLoop);
}

function triggerGameOver(fromBomb = false) {
    isRunning = false;
    cancelAnimationFrame(animationFrameId);
    if (!fromBomb) {
        SoundFX.gameOver();
    }
    finalScoreEl.textContent = score;
    gestureActionCooldown = 1.2;
    thumbsUpFrames = 0;
    updateHighScoreAndCoinsUI();
    newRecordTagEl.classList.toggle('hidden', !beatRecordInRun);
    showScreen('gameover');
}

function randomRange(min, max) {
    return Math.random() * (max - min) + min;
}

function addScore(points) {
    score += points;
    coins += points;
    localStorage.setItem(COINS_KEY, String(coins));

    if (score > highScore) {
        highScore = score;
        beatRecordInRun = true;
        localStorage.setItem(HIGHSCORE_KEY, String(highScore));
    }
    updateHUD();
}

function addFloatingText(text, x, y, color = '#ffd166') {
    floatingTexts.push({
        text,
        x,
        y,
        color,
        alpha: 1,
        vy: -70
    });
}

function activateComboPowerUp(x, y) {
    // Ativa um dos dois power-ups diretamente pelo combo (sem esferas próprias)
    let chosen;
    if (doublePointsTimer > 0 && slowMoTimer <= 0) {
        chosen = 'slowmo';
    } else if (slowMoTimer > 0 && doublePointsTimer <= 0) {
        chosen = 'double';
    } else {
        chosen = Math.random() < 0.5 ? 'double' : 'slowmo';
    }

    if (chosen === 'double') {
        doublePointsTimer = DOUBLE_POINTS_DURATION;
        addFloatingText('⚡ 2x PONTOS!', x, y - 60, '#fde047');
    } else {
        slowMoTimer = SLOWMO_DURATION;
        addFloatingText('❄️ CÂMERA LENTA!', x, y - 60, '#7dd3fc');
    }
    updatePowerUpsUI();
}

function finalizeCombo() {
    if (comboCount >= 3) {
        const multiplier = doublePointsTimer > 0 ? 2 : 1;
        const bonus = comboCount * multiplier;
        addScore(bonus);
        addFloatingText(`COMBO x${comboCount}! +${bonus}`, lastComboPos.x, lastComboPos.y - 25, '#ffd166');
        activateComboPowerUp(lastComboPos.x, lastComboPos.y);
        SoundFX.combo();
        SoundFX.powerUp();
    }
    comboCount = 0;
    comboTimer = 0;
}

function spawnItem(kind = 'fruit') {
    const activeFruitSet = getEquippedItem('fruits').types;
    let baseType;
    if (kind === 'bomb') {
        baseType = { name: 'Bomba', color: '#1f2421', innerColor: '#ff4d4d', radius: 36 };
    } else if (kind === 'boss') {
        baseType = { name: 'Fruta Boss', color: '#991b1b', innerColor: '#fbbf24', radius: 95 };
    } else {
        baseType = activeFruitSet[Math.floor(Math.random() * activeFruitSet.length)];
    }

    // Frutas maiores no modo câmera para facilitar o corte com a mão
    const radiusScale = controlMode === 'camera' && kind !== 'bomb' ? CAMERA_FRUIT_SCALE : 1;
    const type = { ...baseType, radius: Math.round(baseType.radius * radiusScale) };

    const margin = Math.max(type.radius + 20, canvas.width * 0.16);
    const x = randomRange(margin, Math.max(margin + 1, canvas.width - margin));
    const y = canvas.height + type.radius * 0.5;

    // Força vertical para alcançar entre 58% e 84% da altura da tela (Boss vai um pouco mais alto)
    const minRatio = kind === 'boss' ? 0.70 : 0.58;
    const maxRatio = kind === 'boss' ? 0.86 : 0.84;
    const minVy = Math.sqrt(2 * GRAVITY * canvas.height * minRatio);
    const maxVy = Math.sqrt(2 * GRAVITY * canvas.height * maxRatio);
    const verticalSpeed = randomRange(minVy, maxVy);
    const vy = -verticalSpeed;

    // Tempo estimado de voo até retornar à base, usado para manter a fruta dentro da tela
    const flightTime = (2 * verticalSpeed) / GRAVITY;
    const maxLeftVx = -((x - type.radius - 12) / flightTime);
    const maxRightVx = (canvas.width - type.radius - 12 - x) / flightTime;

    // Tende levemente para o centro, sem ultrapassar as bordas laterais
    const preferredCenterBias = x < canvas.width / 2 ? randomRange(20, 140) : randomRange(-140, -20);
    const vx = Math.max(maxLeftVx, Math.min(maxRightVx, preferredCenterBias + randomRange(-60, 60)));

    fruits.push({
        x,
        y,
        vx,
        vy,
        radius: type.radius,
        color: type.color,
        innerColor: type.innerColor,
        rotation: randomRange(0, Math.PI * 2),
        rotationSpeed: kind === 'boss' ? randomRange(-1.2, 1.2) : randomRange(-2.2, 2.2),
        isBomb: kind === 'bomb',
        isBoss: kind === 'boss',
        hp: kind === 'boss' ? BOSS_MAX_HP : 1,
        maxHp: kind === 'boss' ? BOSS_MAX_HP : 1,
        hitCooldown: 0,
        sliced: false
    });
}

function launchFruitWave() {
    // Boss aparece somente após 25 pontos, e depois com intervalos maiores (25 a 35 pontos)
    const hasActiveBoss = fruits.some(f => f.isBoss && !f.sliced);
    if (!hasActiveBoss && score >= nextBossScore) {
        nextBossScore = score + Math.floor(randomRange(25, 36));
        spawnItem('boss');
        return;
    }

    // Bomba nasce sozinha, nunca junto com frutas
    if (Math.random() < BOMB_CHANCE) {
        spawnItem('bomb');
        return;
    }

    // Maior probabilidade de lançar 3 frutas ao mesmo tempo (42%)
    const roll = Math.random();
    const count = roll < 0.25 ? 1 : (roll < 0.58 ? 2 : 3);
    for (let i = 0; i < count; i++) {
        spawnItem('fruit');
    }
}

function spawnJuiceParticles(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
        const angle = randomRange(0, Math.PI * 2);
        const speed = randomRange(80, 280);
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: randomRange(3, 7),
            color,
            alpha: 1
        });
    }
}

function sliceFruit(fruit) {
    // Cortar uma bomba encerra o jogo na hora
    if (fruit.isBomb) {
        fruit.sliced = true;
        SoundFX.bomb();
        triggerGameOver(true);
        return;
    }

    // Fruta gigante Boss precisa de vários golpes para ser cortada
    if (fruit.isBoss) {
        if (fruit.hitCooldown > 0) return;

        fruit.hp -= 1;
        fruit.hitCooldown = 0.16;
        SoundFX.slice();
        spawnJuiceParticles(fruit.x, fruit.y, fruit.innerColor, 8);

        const hitPoints = doublePointsTimer > 0 ? 2 : 1;
        addScore(hitPoints);

        if (fruit.hp > 0) {
            // Pequeno impulso para cima ao acertar, mantendo o Boss no ar
            fruit.vy = Math.min(fruit.vy, -240);
            addFloatingText(`👑 ${fruit.hp}/${fruit.maxHp}`, fruit.x, fruit.y - fruit.radius * 0.6, '#fbbf24');
            return;
        }

        // Boss derrotado!
        fruit.sliced = true;
        shakeTimer = 0.28;
        const bossBonus = 5 * (doublePointsTimer > 0 ? 2 : 1);
        addScore(bossBonus);
        addFloatingText(`👑 BOSS CORTADO! +${bossBonus}`, fruit.x, fruit.y - 20, '#fde047');
        SoundFX.combo();
    } else {
        fruit.sliced = true;
        SoundFX.slice();
        const gained = doublePointsTimer > 0 ? 2 : 1;
        addScore(gained);
        if (gained > 1) {
            addFloatingText(`+${gained}`, fruit.x, fruit.y - 10, '#fde047');
        }

        // Registra para o combo
        comboCount += 1;
        comboTimer = COMBO_WINDOW;
        lastComboPos = { x: fruit.x, y: fruit.y };
    }

    // Cria duas metades caindo para lados opostos
    const splitSpeed = 120;
    for (const side of [-1, 1]) {
        slicedHalves.push({
            x: fruit.x,
            y: fruit.y,
            vx: fruit.vx + side * splitSpeed,
            vy: fruit.vy - 40,
            radius: fruit.radius,
            color: fruit.color,
            innerColor: fruit.innerColor,
            rotation: fruit.rotation,
            rotationSpeed: side * randomRange(2, 5),
            side
        });
    }

    spawnJuiceParticles(fruit.x, fruit.y, fruit.innerColor, fruit.isBoss ? 24 : 12);
}

// Verifica se o segmento de reta (p1 -> p2) intersecta o círculo da fruta
function segmentIntersectsCircle(p1, p2, cx, cy, r) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const lenSq = dx * dx + dy * dy;

    if (lenSq === 0) {
        return Math.hypot(cx - p1.x, cy - p1.y) <= r;
    }

    let t = ((cx - p1.x) * dx + (cy - p1.y) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));

    const closestX = p1.x + t * dx;
    const closestY = p1.y + t * dy;

    return Math.hypot(cx - closestX, cy - closestY) <= r;
}

function checkSlice(p1, p2) {
    if (!isRunning || !p1 || !p2) return;

    const cameraBladePadding = controlMode === 'camera' ? 24 : 0;

    for (const fruit of fruits) {
        const hitRadius = fruit.isBomb ? fruit.radius : fruit.radius + cameraBladePadding;
        if (!fruit.sliced && segmentIntersectsCircle(p1, p2, fruit.x, fruit.y, hitRadius)) {
            sliceFruit(fruit);
        }
    }
}

function update(dt) {
    // Temporizadores de combo e power-ups usam tempo real (dt)
    if (comboTimer > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) {
            finalizeCombo();
        }
    }

    if (lifeLossCooldown > 0) {
        lifeLossCooldown = Math.max(0, lifeLossCooldown - dt);
    }
    if (shakeTimer > 0) {
        shakeTimer = Math.max(0, shakeTimer - dt);
    }
    if (damageFlashAlpha > 0) {
        damageFlashAlpha = Math.max(0, damageFlashAlpha - dt * 1.6);
    }

    let powerUpChanged = false;
    if (doublePointsTimer > 0) {
        doublePointsTimer = Math.max(0, doublePointsTimer - dt);
        powerUpChanged = true;
    }
    if (slowMoTimer > 0) {
        slowMoTimer = Math.max(0, slowMoTimer - dt);
        powerUpChanged = true;
    }
    if (powerUpChanged) {
        updatePowerUpsUI();
    }

    // Aumenta a velocidade gradativamente ao longo do jogo (reduzida se Câmera Lenta estiver ativa)
    elapsedTime += dt;
    speedMultiplier = Math.min(MAX_SPEED_MULTIPLIER, 1 + elapsedTime * 0.02);
    const slowMoFactor = slowMoTimer > 0 ? 0.45 : 1;
    const simDt = dt * speedMultiplier * slowMoFactor;

    // Controle de lançamento de novas frutas (intervalo maior no início)
    spawnTimer += simDt;
    if (spawnTimer >= nextSpawnDelay) {
        spawnTimer = 0;
        nextSpawnDelay = randomRange(1.4, 2.3);
        launchFruitWave();
    }

    // Atualiza frutas, bombas e power-ups
    for (let i = fruits.length - 1; i >= 0; i--) {
        const fruit = fruits[i];
        if (fruit.sliced) {
            fruits.splice(i, 1);
            continue;
        }

        if (fruit.hitCooldown > 0) {
            fruit.hitCooldown = Math.max(0, fruit.hitCooldown - dt);
        }

        fruit.x += fruit.vx * simDt;
        fruit.y += fruit.vy * simDt;
        fruit.vy += GRAVITY * simDt;
        fruit.rotation += fruit.rotationSpeed * simDt;

        // Mantém a fruta sempre dentro das bordas laterais da tela
        if (fruit.x < fruit.radius) {
            fruit.x = fruit.radius;
            fruit.vx = Math.abs(fruit.vx);
        } else if (fruit.x > canvas.width - fruit.radius) {
            fruit.x = canvas.width - fruit.radius;
            fruit.vx = -Math.abs(fruit.vx);
        }

        // Se caiu abaixo da tela sem ser cortada
        if (fruit.vy > 0 && fruit.y - fruit.radius > canvas.height) {
            fruits.splice(i, 1);

            // Bombas que caem não tiram vida; delay de 2s evita perder várias vidas juntas
            if (!fruit.isBomb && lifeLossCooldown <= 0) {
                lives -= 1;
                lifeLossCooldown = LIFE_LOSS_COOLDOWN;
                damageFlashAlpha = 0.45;
                updateHUD();

                if (lives <= 0) {
                    triggerGameOver();
                    return;
                }
                SoundFX.miss();
                addFloatingText('💔 -1 Vida (Proteção 2s)', canvas.width / 2, canvas.height - 60, '#ff6b6b');
            }
        }
    }

    // Atualiza metades cortadas
    for (let i = slicedHalves.length - 1; i >= 0; i--) {
        const half = slicedHalves[i];
        half.x += half.vx * simDt;
        half.y += half.vy * simDt;
        half.vy += GRAVITY * simDt;
        half.rotation += half.rotationSpeed * simDt;

        if (half.y - half.radius > canvas.height + 50) {
            slicedHalves.splice(i, 1);
        }
    }

    // Atualiza partículas de suco
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * simDt;
        p.y += p.vy * simDt;
        p.vy += GRAVITY * 0.5 * simDt;
        p.alpha -= dt * 1.8;

        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    // Atualiza textos flutuantes (combos e power-ups)
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.alpha -= dt * 0.9;
        if (ft.alpha <= 0) {
            floatingTexts.splice(i, 1);
        }
    }

    // Atualiza rastro da lâmina (mouse e cada mão)
    const now = performance.now();
    sliceTrail = sliceTrail.filter(point => now - point.time < 140);
    for (const bladeState of Object.values(handBlades)) {
        bladeState.trail = bladeState.trail.filter(point => now - point.time < 140);
    }
}

function drawBomb(bomb) {
    ctx.save();
    ctx.translate(bomb.x, bomb.y);
    ctx.rotate(bomb.rotation);

    // Corpo da bomba
    ctx.beginPath();
    ctx.arc(0, 0, bomb.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#1d1f21';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ff4d4d';
    ctx.stroke();

    // Topo metálico e pavio
    ctx.fillStyle = '#6c757d';
    ctx.fillRect(-8, -bomb.radius - 6, 16, 8);

    ctx.beginPath();
    ctx.moveTo(0, -bomb.radius - 6);
    ctx.quadraticCurveTo(10, -bomb.radius - 18, 18, -bomb.radius - 14);
    ctx.strokeStyle = '#d4a373';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Faísca no pavio
    ctx.beginPath();
    ctx.arc(18, -bomb.radius - 14, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffbe0b';
    ctx.fill();

    // X vermelho de perigo no centro
    ctx.strokeStyle = '#ff4d4d';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(12, 12);
    ctx.moveTo(12, -12);
    ctx.lineTo(-12, 12);
    ctx.stroke();

    ctx.restore();
}

function drawFruit(fruit) {
    if (fruit.isBomb) {
        drawBomb(fruit);
        return;
    }

    ctx.save();
    ctx.translate(fruit.x, fruit.y);
    ctx.rotate(fruit.rotation);

    // Sombra suave da fruta
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;

    // Casca
    ctx.beginPath();
    ctx.arc(0, 0, fruit.radius, 0, Math.PI * 2);
    ctx.fillStyle = fruit.color;
    ctx.fill();

    ctx.shadowColor = 'transparent';

    if (fruit.isBoss) {
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#fbbf24';
        ctx.stroke();
    } else {
        // Folha estilizada no topo da fruta
        ctx.beginPath();
        ctx.ellipse(8, -fruit.radius + 2, 10, 5, -0.5, 0, Math.PI * 2);
        ctx.fillStyle = '#4ade80';
        ctx.fill();
    }

    // Polpa / detalhe interno
    ctx.beginPath();
    ctx.arc(0, 0, fruit.radius * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = fruit.innerColor;
    ctx.fill();

    // Brilho
    ctx.beginPath();
    ctx.arc(-fruit.radius * 0.3, -fruit.radius * 0.3, fruit.radius * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fill();

    ctx.restore();

    // Barra de vida do Boss (sem rotação)
    if (fruit.isBoss) {
        const barWidth = 100;
        const barHeight = 12;
        const barX = fruit.x - barWidth / 2;
        const barY = fruit.y - fruit.radius - 24;

        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(barX - 2, barY - 2, barWidth + 4, barHeight + 4);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(barX, barY, barWidth * (fruit.hp / fruit.maxHp), barHeight);
        ctx.font = 'bold 16px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        ctx.fillText(`👑 BOSS (${fruit.hp}/${fruit.maxHp})`, fruit.x, barY - 8);
        ctx.restore();
    }
}

function drawSlicedHalf(half) {
    ctx.save();
    ctx.translate(half.x, half.y);
    ctx.rotate(half.rotation);

    const startAngle = half.side === -1 ? Math.PI / 2 : -Math.PI / 2;
    const endAngle = half.side === -1 ? (Math.PI * 3) / 2 : Math.PI / 2;

    ctx.beginPath();
    ctx.arc(0, 0, half.radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = half.color;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, half.radius * 0.78, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = half.innerColor;
    ctx.fill();

    ctx.restore();
}

function drawSliceTrail(trail = sliceTrail) {
    if (trail.length < 2) return;

    const blade = getEquippedItem('blades');
    const modeScale = controlMode === 'camera' ? 1.65 : 1;
    const baseWidth = (blade.width || 10) * modeScale;
    const glowBlur = (blade.glowBlur || 8) * modeScale;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = `rgb(${blade.color})`;
    ctx.shadowBlur = glowBlur;

    for (let i = 1; i < trail.length; i++) {
        const p1 = trail[i - 1];
        const p2 = trail[i];
        const progress = i / trail.length;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${blade.color}, ${progress})`;
        ctx.lineWidth = progress * baseWidth;
        ctx.stroke();

        // Núcleo branco fino para efeito de corte afiado
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${progress * 0.85})`;
        ctx.lineWidth = Math.max(1.5, progress * baseWidth * 0.32);
        ctx.stroke();
    }

    ctx.restore();
}

function getWebcamCoverMetrics() {
    const vw = webcamVideoEl.videoWidth || 640;
    const vh = webcamVideoEl.videoHeight || 480;
    const scale = Math.max(canvas.width / vw, canvas.height / vh);
    const drawW = vw * scale;
    const drawH = vh * scale;
    return {
        drawW,
        drawH,
        offsetX: (canvas.width - drawW) / 2,
        offsetY: (canvas.height - drawH) / 2
    };
}

function drawDojoBackdropEffects() {
    ctx.save();

    // No modo câmera, o vídeo <video class="webcam-bg"> já fica no fundo por hardware (sem lag no canvas)
    if (controlMode !== 'camera' || webcamVideoEl.readyState < 2) {
        // Linhas sutis de madeira no fundo do Dojo
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)';
        ctx.lineWidth = 2;
        const plankStep = 110;
        for (let y = plankStep; y < canvas.height; y += plankStep) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }

    // Aura nas bordas quando algum Power-up estiver ativo
    if (slowMoTimer > 0) {
        const grad = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, canvas.width * 0.25,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.75
        );
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0.22)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (doublePointsTimer > 0) {
        const grad = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, canvas.width * 0.25,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.75
        );
        grad.addColorStop(0, 'rgba(250, 204, 21, 0)');
        grad.addColorStop(1, 'rgba(250, 204, 21, 0.18)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Flash vermelho ao perder vida
    if (damageFlashAlpha > 0) {
        ctx.fillStyle = `rgba(239, 68, 68, ${damageFlashAlpha})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.restore();
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    if (shakeTimer > 0) {
        const intensity = 8 * (shakeTimer / 0.28);
        ctx.translate(randomRange(-intensity, intensity), randomRange(-intensity, intensity));
    }

    drawDojoBackdropEffects();

    // Partículas de suco
    for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
    }

    // Metades cortadas
    for (const half of slicedHalves) {
        drawSlicedHalf(half);
    }

    // Frutas inteiras, bombas e power-ups
    for (const fruit of fruits) {
        drawFruit(fruit);
    }

    // Textos flutuantes (Combo / Power-ups)
    for (const ft of floatingTexts) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.alpha);
        ctx.font = '800 26px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.lineWidth = 5;
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
    }

    // Rastro do corte (mouse + cada mão separada)
    drawSliceTrail(sliceTrail);

    if (controlMode === 'camera') {
        const blade = getEquippedItem('blades');
        for (const bladeState of Object.values(handBlades)) {
            drawSliceTrail(bladeState.trail);
            if (bladeState.cursor) {
                ctx.save();
                ctx.beginPath();
                ctx.arc(bladeState.cursor.x, bladeState.cursor.y, bladeState.isSlicing ? 18 : 13, 0, Math.PI * 2);
                ctx.fillStyle = bladeState.isSlicing ? `rgba(${blade.color}, 0.85)` : 'rgba(148, 163, 184, 0.55)';
                ctx.fill();
                ctx.lineWidth = 3;
                ctx.strokeStyle = bladeState.isSlicing ? '#ffffff' : '#64748b';
                ctx.stroke();
                ctx.restore();
            }
        }
    }

    ctx.restore();
}

function gameLoop(timestamp) {
    if (!isRunning) return;

    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    update(dt);
    if (isRunning) {
        render();
        animationFrameId = requestAnimationFrame(gameLoop);
    }
}

// Eventos de mouse e toque (Pointer Events)
function getCanvasPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        time: performance.now()
    };
}

canvas.addEventListener('pointerdown', (e) => {
    if (!isRunning) return;
    isPointerDown = true;
    const point = getCanvasPoint(e);
    prevPointer = point;
    sliceTrail.push(point);
});

canvas.addEventListener('pointermove', (e) => {
    if (!isRunning || !isPointerDown) return;
    const point = getCanvasPoint(e);
    sliceTrail.push(point);
    checkSlice(prevPointer, point);
    prevPointer = point;
});

function stopSlicing() {
    isPointerDown = false;
    prevPointer = null;
    finalizeCombo();
}

canvas.addEventListener('pointerup', stopSlicing);
canvas.addEventListener('pointercancel', stopSlicing);
canvas.addEventListener('pointerleave', stopSlicing);

// Botões das telas
playBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
menuBtn.addEventListener('click', () => {
    isRunning = false;
    cancelAnimationFrame(animationFrameId);
    updateHighScoreAndCoinsUI();
    showScreen('start');
});

function openShop(fromScreen) {
    shopReturnScreen = fromScreen;
    renderShop();
    showScreen('shop');
}

shopBtn.addEventListener('click', () => openShop('start'));
gameoverShopBtn.addEventListener('click', () => openShop('gameover'));
shopBackBtn.addEventListener('click', () => {
    updateHighScoreAndCoinsUI();
    showScreen(shopReturnScreen);
});

shopTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        shopTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentShopCategory = btn.dataset.category;
        renderShop();
    });
});

shopItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.shop-item-btn');
    if (!btn || btn.disabled) return;

    const itemId = btn.dataset.id;
    const item = SHOP_CATALOG[currentShopCategory].find(entry => entry.id === itemId);
    if (!item) return;

    const ownedList = shopState.owned[currentShopCategory];
    if (!ownedList.includes(itemId)) {
        if (coins < item.price) return;
        coins -= item.price;
        localStorage.setItem(COINS_KEY, String(coins));
        ownedList.push(itemId);
        SoundFX.powerUp();
    }

    shopState.equipped[currentShopCategory] = itemId;
    saveShopState();
    if (currentShopCategory === 'backgrounds') {
        applyEquippedBackground();
    }
    updateHighScoreAndCoinsUI();
    renderShop();
});

// ========================
// Visão Computacional (Webcam + MediaPipe Hands)
// ========================
function setControlMode(mode, autoStartCamera = true) {
    controlMode = mode;
    localStorage.setItem('fruit_ninja_mode', mode);
    modeMouseBtn.classList.toggle('active', mode === 'mouse');
    modeCameraBtn.classList.toggle('active', mode === 'camera');
    cameraSettingsEl.classList.toggle('hidden', mode !== 'camera');

    if (mode === 'camera') {
        if (autoStartCamera) {
            startCameraMode();
        }
    } else {
        stopCameraMode();
    }
}

function updateSensitivityUI() {
    sensitivitySliderEl.value = String(handSensitivity);
    sensitivityValueEl.textContent = `${handSensitivity.toFixed(1)}x`;
}

sensitivitySliderEl.addEventListener('input', () => {
    handSensitivity = Number(sensitivitySliderEl.value);
    localStorage.setItem('fruit_ninja_sensitivity', String(handSensitivity));
    updateSensitivityUI();
});

updateSensitivityUI();

function stopCameraMode() {
    cancelAnimationFrame(cameraLoopId);
    cameraLoopId = null;
    handBlades = {};
    webcamVideoEl.classList.add('hidden');
    webcamHudEl.classList.add('hidden');
    cameraStatusEl.classList.add('hidden');

    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamStream = null;
    }
}

async function startCameraMode() {
    if (typeof Hands === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        cameraStatusEl.textContent = '❌ Navegador sem suporte à webcam ou MediaPipe não carregado.';
        cameraStatusEl.classList.remove('hidden');
        return;
    }

    if (webcamStream) {
        webcamHudEl.classList.remove('hidden');
        return;
    }

    cameraStatusEl.textContent = '⏳ Ativando câmera e modelo de mão...';
    cameraStatusEl.classList.remove('hidden');

    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'user',
                width: { ideal: 480 },
                height: { ideal: 360 },
                frameRate: { ideal: 30, max: 30 }
            }
        });
        webcamVideoEl.srcObject = webcamStream;
        await webcamVideoEl.play();

        if (!handsInstance) {
            handsInstance = new Hands({
                locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
            });
            handsInstance.setOptions({
                maxNumHands: 2,
                modelComplexity: 0,
                minDetectionConfidence: 0.6,
                minTrackingConfidence: 0.55
            });
            handsInstance.onResults(onHandResults);
        }

        cameraStatusEl.textContent = '✅ Câmera ativa! Faça 👍 Joinha para começar.';
        const showFullscreenCam = currentScreen === 'game' || currentScreen === 'gameover';
        webcamVideoEl.classList.toggle('hidden', !showFullscreenCam);
        webcamHudEl.classList.remove('hidden');
        processWebcamFrame();
    } catch (err) {
        cameraStatusEl.textContent = '❌ Não foi possível acessar a webcam. Verifique a permissão.';
        setControlMode('mouse');
    }
}

async function processWebcamFrame() {
    if (controlMode !== 'camera' || !webcamStream) return;

    if (webcamVideoEl.readyState >= 2) {
        // Só desenha o mini preview fora da tela de jogo
        if (currentScreen !== 'game') {
            webcamPreviewCtx.save();
            webcamPreviewCtx.scale(-1, 1);
            webcamPreviewCtx.drawImage(webcamVideoEl, -webcamPreviewEl.width, 0, webcamPreviewEl.width, webcamPreviewEl.height);
            webcamPreviewCtx.restore();
        }

        const now = performance.now();
        if (!isSendingFrame && handsInstance && now - lastVisionTime >= VISION_INTERVAL_MS) {
            isSendingFrame = true;
            try {
                // Envia quadro reduzido (256x192) para o MediaPipe processar rápido sem travar
                visionCtx.drawImage(webcamVideoEl, 0, 0, visionCanvas.width, visionCanvas.height);
                await handsInstance.send({ image: visionCanvas });
            } finally {
                lastVisionTime = performance.now();
                isSendingFrame = false;
            }
        }
    }

    cameraLoopId = requestAnimationFrame(processWebcamFrame);
}

function detectHandGestures(lm) {
    const indexUp = lm[8].y < lm[6].y - 0.02;
    const middleUp = lm[12].y < lm[10].y - 0.02;
    const ringUp = lm[16].y < lm[14].y - 0.02;
    const pinkyUp = lm[20].y < lm[18].y - 0.02;

    const allFourClosed = !indexUp && !middleUp && !ringUp && !pinkyUp;
    const thumbUp = lm[4].y < lm[3].y - 0.02 && lm[4].y < lm[6].y - 0.04;

    const isThumbsUp = thumbUp && allFourClosed;
    const isClosedFist = allFourClosed && !isThumbsUp;

    return { indexUp, isClosedFist, isThumbsUp };
}

function onHandResults(results) {
    if (controlMode !== 'camera') return;

    if (gestureActionCooldown > 0) {
        gestureActionCooldown = Math.max(0, gestureActionCooldown - 0.033);
    }

    const detectedHands = results.multiHandLandmarks || [];
    if (detectedHands.length === 0) {
        for (const bladeState of Object.values(handBlades)) {
            bladeState.cursor = null;
            bladeState.prevPoint = null;
            bladeState.isSlicing = false;
        }
        thumbsUpFrames = 0;
        gestureBadgeEl.textContent = '🔍 Procurando mão...';
        return;
    }

    const { drawW, drawH, offsetX, offsetY } = getWebcamCoverMetrics();
    const activeKeys = new Set();
    let slicingCount = 0;
    let closedCount = 0;
    let anyThumbsUp = false;

    for (let i = 0; i < detectedHands.length; i++) {
        const landmarks = detectedHands[i];
        const handKey = results.multiHandedness?.[i]?.label || `hand-${i}`;
        activeKeys.add(handKey);

        if (!handBlades[handKey]) {
            handBlades[handKey] = { cursor: null, prevPoint: null, isSlicing: false, trail: [] };
        }
        const bladeState = handBlades[handKey];

        // Mapeia exatamente para a ponta do dedo indicador na projeção cover da tela
        const indexTip = landmarks[8];
        let screenX = offsetX + (1 - indexTip.x) * drawW;
        let screenY = offsetY + indexTip.y * drawH;

        if (handSensitivity !== 1) {
            screenX = canvas.width / 2 + (screenX - canvas.width / 2) * handSensitivity;
            screenY = canvas.height / 2 + (screenY - canvas.height / 2) * handSensitivity;
        }

        const point = {
            x: Math.max(0, Math.min(canvas.width, screenX)),
            y: Math.max(0, Math.min(canvas.height, screenY)),
            time: performance.now()
        };
        bladeState.cursor = point;

        // Marca a ponta do indicador no preview quando visível
        if (currentScreen !== 'game') {
            webcamPreviewCtx.beginPath();
            webcamPreviewCtx.arc((1 - indexTip.x) * webcamPreviewEl.width, indexTip.y * webcamPreviewEl.height, 6, 0, Math.PI * 2);
            webcamPreviewCtx.fillStyle = '#ffd166';
            webcamPreviewCtx.fill();
        }

        const { indexUp, isClosedFist, isThumbsUp } = detectHandGestures(landmarks);

        if (isThumbsUp) {
            anyThumbsUp = true;
            bladeState.isSlicing = false;
            bladeState.prevPoint = null;
            continue;
        }

        if (isClosedFist || !indexUp) {
            bladeState.isSlicing = false;
            bladeState.prevPoint = null;
            if (isClosedFist) closedCount += 1;
            continue;
        }

        // Dedo indicador levantado: esta mão corta como lâmina independente
        bladeState.isSlicing = true;
        slicingCount += 1;

        if (isRunning) {
            bladeState.trail.push(point);
            if (bladeState.prevPoint) {
                checkSlice(bladeState.prevPoint, point);
            }
            bladeState.prevPoint = point;
        }
    }

    // Limpa estado das mãos que saíram da câmera
    for (const key of Object.keys(handBlades)) {
        if (!activeKeys.has(key)) {
            handBlades[key].cursor = null;
            handBlades[key].prevPoint = null;
            handBlades[key].isSlicing = false;
        }
    }

    if (anyThumbsUp) {
        thumbsUpFrames += 1;
        gestureBadgeEl.textContent = '👍 Joinha!';
        if ((currentScreen === 'start' || currentScreen === 'gameover') && gestureActionCooldown <= 0 && thumbsUpFrames >= 5) {
            thumbsUpFrames = 0;
            startGame();
        }
        return;
    }

    thumbsUpFrames = 0;

    if (slicingCount > 0) {
        gestureBadgeEl.textContent = slicingCount === 2 ? '✌️ 2 Lâminas Cortando!' : '☝️ Cortando!';
    } else if (closedCount > 0) {
        gestureBadgeEl.textContent = '✊ Mão Fechada (Pausado)';
    } else {
        gestureBadgeEl.textContent = '✋ Levante o indicador';
    }
}

modeMouseBtn.addEventListener('click', () => setControlMode('mouse'));
modeCameraBtn.addEventListener('click', () => setControlMode('camera'));
// Mostra o menu inicial primeiro sem abrir a câmera automaticamente ao carregar
setControlMode(controlMode, false);
