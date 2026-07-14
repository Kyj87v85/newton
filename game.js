// ============================================================
//  뉴턴의 사과 피하기 - Game Script v2.0
//  제작: UNREVR  |  컨셉: 사과를 피하며 생존 시간 경쟁
// ============================================================

// ============================================================
//  SOUND SYNTHESIZER (Web Audio API)
// ============================================================
class SoundSynth {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // 사과 피격 - 묵직한 타격음
    playAppleHit() {
        if (!this.enabled) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc  = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.18);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 0.22);

        // sub-thud
        const sub  = this.ctx.createOscillator();
        const subG = this.ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(100, now);
        sub.frequency.linearRampToValueAtTime(40, now + 0.28);
        subG.gain.setValueAtTime(0.4, now);
        subG.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
        sub.connect(subG);
        subG.connect(this.ctx.destination);
        sub.start(now); sub.stop(now + 0.28);
    }

    // 파워업 획득 - 긍정적 팝음
    playPowerup() {
        if (!this.enabled) return;
        this.init();
        const now = this.ctx.currentTime;
        [523.25, 783.99, 1046.50].forEach((freq, i) => {
            const osc  = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = now + i * 0.07;
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.13, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t); osc.stop(t + 0.28);
        });
    }

    // 냄비 방어 - 쨍그랑
    playClang() {
        if (!this.enabled) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc  = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(900, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.38);
        gain.gain.setValueAtTime(0.38, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 0.42);
    }

    // 레벨업 팡파르
    playLevelUp() {
        if (!this.enabled) return;
        this.init();
        const now   = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((note, i) => {
            const osc  = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = now + i * 0.08;
            osc.type = 'sine';
            osc.frequency.setValueAtTime(note, t);
            gain.gain.setValueAtTime(0.14, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t); osc.stop(t + 0.42);
        });
    }

    // 게임 오버 - 슬픈 하강
    playGameOver() {
        if (!this.enabled) return;
        this.init();
        const now   = this.ctx.currentTime;
        const notes = [440.00, 392.00, 349.23, 311.13, 261.63, 220.00];
        notes.forEach((note, i) => {
            const osc  = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const t = now + i * 0.15;
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(note, t);
            gain.gain.setValueAtTime(0.2, t);
            gain.gain.exponentialRampToValueAtTime(0.01, t + 0.6);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t); osc.stop(t + 0.65);
        });
    }

    // 위험 경보
    playWarning() {
        if (!this.enabled) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc1.type = 'sawtooth'; osc2.type = 'square';
        osc1.frequency.setValueAtTime(120, now); osc1.frequency.linearRampToValueAtTime(80, now + 0.6);
        osc2.frequency.setValueAtTime(122, now); osc2.frequency.linearRampToValueAtTime(82, now + 0.6);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        osc1.connect(gain); osc2.connect(gain);
        gain.connect(this.ctx.destination);
        osc1.start(now); osc2.start(now);
        osc1.stop(now + 0.65); osc2.stop(now + 0.65);
    }

    // 새똥/바나나 - 실수음
    playHurt() {
        if (!this.enabled) return;
        this.init();
        const now  = this.ctx.currentTime;
        const osc  = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.3);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now); osc.stop(now + 0.35);
    }
}

const synth = new SoundSynth();

// ============================================================
//  CANVAS & CORE STATE
// ============================================================
const canvas = document.getElementById('game-canvas');
const ctx    = canvas.getContext('2d');

// --- Game State ---
let gameState    = 'lobby'; // lobby | playing | paused | gameover | tutorial
let score        = 0;       // 생존 점수 (시간 × 레벨 배율)
let survivalTime = 0;       // 총 생존 시간 (ms)
let level        = 1;       // 현재 레벨 (1~3)
let lives        = 3;       // 남은 체력
let dangerMeter  = 0;       // 0~100 (위험도 게이지: 사과 피격마다 오름)
let nextLevelTime= 20000;   // 다음 레벨까지 남은 생존 시간 기준 (ms)

// --- Bullet Hell Pattern System ---
let currentPattern   = 'normal'; // normal | spiral | aimed | curtain | crossfire
let patternTimer     = 0;        // ms
let patternDuration  = 14000;    // 14초마다 패턴 변경
let patternIntroTimer = 0;       // ms (패턴 이름 안내 표시용)
let patternStep      = 0;

// --- Shield / Fever State (냄비 방어 시 무적 쉴드) ---
let isShieldActive  = false;
let shieldTimer     = 0;    // ms

// --- Gravity Surge (레벨 2+ 이벤트) ---
let isGravitySurge     = false;
let gravitySurgeTimer  = 0;
let gravitySurgeCooldown = 5000;

// --- 3D Projection Constants & Functions ---
const V_X = 400;
const V_Y = 180;
const FOCAL_LENGTH = 300;
let roadPhase = 0;

function project3D(worldX, worldY, worldZ) {
    const scale = FOCAL_LENGTH / (FOCAL_LENGTH + worldZ);
    const screenX = V_X + worldX * scale;
    const screenY = V_Y + worldY * scale;
    return { x: screenX, y: screenY, scale: scale };
}

// --- Wind System ---
let windForce       = 0;
let targetWindForce = 0;
let windTimer       = 0;
let windGusts = Array.from({ length: 5 }, () => ({
    x: Math.random() * 800,
    y: Math.random() * 450,
    length: 80 + Math.random() * 70,
    speed: 3 + Math.random() * 3
}));

// --- Newton ---
const newton = {
    x: 400, y: 460,
    width: 70, height: 90,
    speed: 7,
    vx: 0,
    facing: 'right',
    state: 'idle',    // idle | walk | stunned | eureka
    stateTimer: 0,
    dashCooldown: 0,
    dashActive: false,
    dashTimer: 0,
    dashDirection: 0,
    wigOffset: 0,
    wigDirection: 1,
    // Special states
    hasHelmet: false,
    confusedTimer: 0,
    durianTimer: 0,
    slipTimer: 0,
    slipDir: 0,
    invulnTimer: 0   // 피격 후 무적 시간
};

// --- Scene objects ---
let fallingObjects = [];
let particles      = [];
let clouds = [
    { x: 50,  y: 40, speed: 0.2, size: 60 },
    { x: 300, y: 70, speed: 0.15, size: 80 },
    { x: 600, y: 30, speed: 0.3,  size: 50 }
];
let leaves = [];
let floatingTexts = [];

// --- Input ---
let keys             = {};
let spawnTimer       = 0;
let spawnInterval    = 1100; // ms
let lastTime         = 0;
let screenShake      = 0;

// ============================================================
//  SCREEN MANAGEMENT
// ============================================================
const screens = {
    lobby:       document.getElementById('lobby-screen'),
    leaderboard: document.getElementById('leaderboard-screen'),
    game:        document.getElementById('game-screen'),
    pause:       document.getElementById('pause-screen'),
    gameover:    document.getElementById('gameover-screen'),
    tutorial:    document.getElementById('tutorial-screen')
};

function showScreen(key) {
    gameState = key;
    Object.keys(screens).forEach(k => {
        screens[k].classList.toggle('active', k === key);
    });
    if (key === 'lobby') {
        initPreview();
    } else {
        cancelAnimationFrame(previewReqId);
    }
}

// ============================================================
//  LEADERBOARD  (localStorage)
// ============================================================
let highscores = JSON.parse(localStorage.getItem('newton_dodge_scores')) || [];
const seededScoreNames = new Set(['갈릴레이', '케플러', '라이프니츠']);
if (highscores.some(entry => seededScoreNames.has(entry.name))) {
    highscores = highscores.filter(entry => !seededScoreNames.has(entry.name));
    localStorage.setItem('newton_dodge_scores', JSON.stringify(highscores));
}

function saveHighscores() {
    localStorage.setItem('newton_dodge_scores', JSON.stringify(highscores));
}

function getRank(sc) {
    if (sc >= 3000) return '전설의 연구원';
    if (sc >= 1500) return '수석 연구원';
    if (sc >= 700)  return '책임 연구원';
    if (sc >= 300)  return '정임 연구원';
    return '견습 학자';
}

function renderLeaderboard() {
    const tbody = document.getElementById('highscores-body');
    tbody.innerHTML = '';
    if (highscores.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#888;">기록 없음</td></tr>';
        return;
    }
    highscores.forEach((entry, idx) => {
        const row = document.createElement('tr');
        let nameStyle = '';
        if (idx === 0) nameStyle = `style="color:var(--accent-gold); font-weight:800;"`;
        else if (idx === 1) nameStyle = `style="color:var(--accent-blue);"`;
        else if (idx === 2) nameStyle = `style="color:var(--accent-green);"`;

        const medal = idx === 0 ? '1st' : idx === 1 ? '2nd' : idx === 2 ? '3rd' : `${idx+1}.`;
        row.innerHTML = `
            <td>${medal}</td>
            <td ${nameStyle}>${entry.name}</td>
            <td><strong>${entry.time.toFixed(1)}s (${entry.score}점)</strong></td>
            <td><span class="rank-badge">${entry.rank}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// ============================================================
//  PREVIEW ANIMATION (Lobby)
// ============================================================
const previewCanvas = document.getElementById('preview-canvas');
const previewCtx    = previewCanvas.getContext('2d');
let previewReqId    = null;
let previewAngle    = 0;

function initPreview() {
    previewAngle = 0;
    function previewLoop() {
        previewCtx.clearRect(0, 0, 180, 100);
        previewCtx.fillStyle = '#c9eafb';
        previewCtx.fillRect(0, 0, 180, 100);

        // ground
        previewCtx.fillStyle = '#2ecc71';
        previewCtx.fillRect(0, 95, 180, 10);
        previewCtx.strokeStyle = '#000'; previewCtx.lineWidth = 2;
        previewCtx.beginPath(); previewCtx.moveTo(0,95); previewCtx.lineTo(180,95); previewCtx.stroke();

        previewAngle += 0.05;
        const bob = Math.sin(previewAngle) * 4;

        // draw newton
        drawNewtonSprite(previewCtx, 90, 95 + bob, 'right', 'idle', 0.75);

        // falling apple (danger!)
        const appleY = 10 + Math.sin(previewAngle * 1.8) * 12;
        drawAppleSprite(previewCtx, 90, appleY, 10, false, true);

        previewReqId = requestAnimationFrame(previewLoop);
    }
    previewLoop();
}

// ============================================================
//  SPRITE RENDERERS
// ============================================================

// --- Newton ---
function drawNewtonSprite(cCtx, x, y, facing, state, scale = 1, charObj = newton) {
    // Invulnerability blink
    if (charObj.invulnTimer > 0) {
        if (Math.floor(charObj.invulnTimer / 100) % 2 !== 0) return;
    }

    cCtx.save();
    cCtx.translate(x, y);
    cCtx.scale(scale, scale);

    if (charObj.slipTimer > 0) {
        cCtx.rotate(0.4 * (facing === 'right' ? 1 : -1));
    }
    if (state === 'stunned') {
        cCtx.translate((Math.random() - 0.5) * 4, 0);
    }
    if (charObj.dashActive) {
        cCtx.fillStyle = 'rgba(0,242,254,0.2)';
        cCtx.beginPath();
        cCtx.arc(-20 * (facing === 'right' ? 1 : -1), -40, 25, 0, Math.PI * 2);
        cCtx.fill();
    }

    // Back Coat
    cCtx.fillStyle = '#4a2574';
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 2.5;
    cCtx.beginPath();
    cCtx.moveTo(-25, 0); cCtx.lineTo(-20, -50);
    cCtx.lineTo(20, -50); cCtx.lineTo(25, 0);
    cCtx.closePath(); cCtx.fill(); cCtx.stroke();

    // Collar / back coat seam
    cCtx.strokeStyle = '#2d144d'; cCtx.lineWidth = 2.5;
    cCtx.beginPath();
    cCtx.moveTo(0, -50); cCtx.lineTo(0, -10);
    cCtx.stroke();

    // Arms
    cCtx.strokeStyle = '#4a2574'; cCtx.lineWidth = 8; cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(-20, -40); cCtx.lineTo(-24, -15);
    cCtx.moveTo(20, -40);  cCtx.lineTo(24, -15);
    cCtx.stroke();

    // Wig (covering back of the head)
    cCtx.fillStyle = '#e2e7f3';
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 2.5;
    cCtx.beginPath();
    // Round top
    cCtx.arc(0, -62, 18, 0, Math.PI * 2);
    cCtx.fill(); cCtx.stroke();
    
    // Bottom wig curls (cascading down shoulders)
    cCtx.beginPath();
    cCtx.arc(-16,-55,8,0,Math.PI*2); cCtx.arc(-20,-45,9,0,Math.PI*2);
    cCtx.arc(-18,-35,8,0,Math.PI*2);
    cCtx.arc(16,-55,8,0,Math.PI*2); cCtx.arc(20,-45,9,0,Math.PI*2);
    cCtx.arc(18,-35,8,0,Math.PI*2);
    cCtx.arc(0,-74,13,0,Math.PI*2);
    cCtx.closePath(); cCtx.fill(); cCtx.stroke();

    // Hair curls details
    cCtx.strokeStyle = '#b0b8cc'; cCtx.lineWidth = 1.2;
    cCtx.beginPath();
    cCtx.moveTo(-8, -62); cCtx.quadraticCurveTo(-14, -50, -10, -40);
    cCtx.moveTo(8, -62);  cCtx.quadraticCurveTo(14, -50, 10, -40);
    cCtx.stroke();

    // Helmet pot
    if (charObj.hasHelmet) drawPotSprite(cCtx, 0, -80, 16);

    // Durian smell lines
    if (charObj.durianTimer > 0) {
        cCtx.strokeStyle = 'rgba(46,204,113,0.5)'; cCtx.lineWidth = 2;
        cCtx.beginPath(); cCtx.moveTo(-10,-90); cCtx.quadraticCurveTo(-15,-100,-10,-110); cCtx.stroke();
        cCtx.beginPath(); cCtx.moveTo(10,-90);  cCtx.quadraticCurveTo(5,-100,10,-110);    cCtx.stroke();
    }

    // Confused / stunned indicator
    if (charObj.confusedTimer > 0) {
        cCtx.save();
        cCtx.translate(0,-96);
        const ct = Date.now() * 0.008;
        cCtx.strokeStyle = '#feca57'; cCtx.lineWidth = 2;
        cCtx.beginPath();
        cCtx.arc(Math.cos(ct)*16, Math.sin(ct)*6, 2.5, 0, Math.PI*2);
        cCtx.arc(Math.cos(ct+Math.PI)*16, Math.sin(ct+Math.PI)*6, 2.5, 0, Math.PI*2);
        cCtx.stroke();
        cCtx.restore();
    }

    cCtx.restore();

    // Stun stars (outside save/restore for correct world coords)
    if (state === 'stunned') {
        cCtx.save();
        cCtx.translate(x, y - 90*scale);
        const st = Date.now() * 0.01;
        cCtx.fillStyle = '#ffbe0b';
        for (let i = 0; i < 3; i++) {
            const a  = st + i * Math.PI * 2 / 3;
            const sx = Math.cos(a) * 20, sy = Math.sin(a) * 8;
            cCtx.beginPath(); cCtx.arc(sx,sy,3,0,Math.PI*2); cCtx.fill();
        }
        cCtx.restore();
    }

    // Eureka lightbulb
    if (state === 'eureka') {
        cCtx.save();
        cCtx.translate(x, y - 108*scale);
        cCtx.fillStyle = 'rgba(255,255,255,0.95)';
        cCtx.beginPath(); cCtx.arc(0,-10,16,0,Math.PI*2); cCtx.fill();
        cCtx.beginPath(); cCtx.moveTo(-5,4); cCtx.lineTo(0,12); cCtx.lineTo(5,4); cCtx.fill();
        cCtx.fillStyle = '#ffbe0b';
        cCtx.beginPath(); cCtx.arc(0,-13,7,0,Math.PI*2); cCtx.fill();
        cCtx.fillStyle = '#8c96ac'; cCtx.fillRect(-3,-7,6,4);
        cCtx.strokeStyle = '#ffbe0b'; cCtx.lineWidth = 1.5;
        for (let a = 0; a < Math.PI*2; a += Math.PI/4) {
            const rx1=Math.cos(a)*9, ry1=Math.sin(a)*9-13;
            const rx2=Math.cos(a)*14, ry2=Math.sin(a)*14-13;
            cCtx.beginPath(); cCtx.moveTo(rx1,ry1); cCtx.lineTo(rx2,ry2); cCtx.stroke();
        }
        cCtx.restore();
    }

    // Shield aura
    if (charObj.invulnTimer > 0 && isShieldActive) {
        cCtx.save();
        const pulse = 0.85 + Math.sin(Date.now() * 0.015) * 0.15;
        cCtx.globalAlpha = 0.35 * pulse;
        cCtx.strokeStyle = '#00cec9';
        cCtx.lineWidth = 5;
        cCtx.beginPath();
        cCtx.arc(x, y - 45*scale, 42*scale*pulse, 0, Math.PI*2);
        cCtx.stroke();
        cCtx.restore();
    }
}

// --- Apple (danger = true → 붉은 빛 위험 표시) ---
function drawAppleSprite(cCtx, x, y, radius = 15, isGold = false, isDanger = false) {
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.rotate(-0.08);

    if (isGold) {
        const glowRad = radius * (1.5 + Math.sin(Date.now() * 0.015) * 0.3);
        const grad = cCtx.createRadialGradient(0,0,radius*0.5,0,0,glowRad);
        grad.addColorStop(0,'rgba(255,230,0,0.8)');
        grad.addColorStop(0.5,'rgba(255,190,11,0.3)');
        grad.addColorStop(1,'rgba(255,190,11,0)');
        cCtx.fillStyle = grad;
        cCtx.beginPath(); cCtx.arc(0,0,glowRad,0,Math.PI*2); cCtx.fill();
    } else if (isDanger) {
        // 일반 사과는 위험 표시 - 빨간 글로우
        const glowRad = radius * (1.4 + Math.sin(Date.now() * 0.02) * 0.2);
        const grad = cCtx.createRadialGradient(0,0,radius*0.4,0,0,glowRad);
        grad.addColorStop(0,'rgba(255,80,80,0.5)');
        grad.addColorStop(1,'rgba(255,80,80,0)');
        cCtx.fillStyle = grad;
        cCtx.beginPath(); cCtx.arc(0,0,glowRad,0,Math.PI*2); cCtx.fill();
    }

    const appleFill = cCtx.createRadialGradient(-radius*0.2, -radius*0.45, radius*0.2, 0, 0, radius*1.1);
    if (isGold) {
        appleFill.addColorStop(0, '#fff5b6');
        appleFill.addColorStop(0.45, '#ffcc2f');
        appleFill.addColorStop(1, '#cc8f00');
    } else {
        appleFill.addColorStop(0, '#ff9fa1');
        appleFill.addColorStop(0.42, '#ff5e62');
        appleFill.addColorStop(1, '#b61f3d');
    }
    cCtx.fillStyle = appleFill;
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 2.5;
    cCtx.beginPath();
    cCtx.moveTo(0, -radius*0.92);
    cCtx.bezierCurveTo(radius*0.9, -radius*1.0, radius*1.15, -radius*0.2, radius*0.72, radius*0.66);
    cCtx.bezierCurveTo(radius*0.45, radius*1.05, -radius*0.45, radius*1.05, -radius*0.72, radius*0.66);
    cCtx.bezierCurveTo(-radius*1.15, -radius*0.2, -radius*0.9, -radius*1.0, 0, -radius*0.92);
    cCtx.closePath();
    cCtx.fill();
    cCtx.stroke();

    cCtx.fillStyle = 'rgba(120, 12, 35, 0.18)';
    cCtx.beginPath();
    cCtx.ellipse(radius*0.24, radius*0.04, radius*0.34, radius*0.5, -0.08, 0, Math.PI*2);
    cCtx.fill();

    // Stem
    cCtx.strokeStyle = '#8d5b4c';
    cCtx.lineWidth = Math.max(2,radius*0.15); cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(0,-radius*0.4);
    cCtx.quadraticCurveTo(radius*0.3,-radius*0.9,radius*0.4,-radius*0.9);
    cCtx.stroke();

    // Leaf
    cCtx.fillStyle = isGold ? '#00f5d4' : '#2ecc71';
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 1.5;
    cCtx.beginPath();
    cCtx.ellipse(radius*0.3,-radius*0.7,radius*0.3,radius*0.15,Math.PI/4,0,Math.PI*2);
    cCtx.closePath(); cCtx.fill(); cCtx.stroke();

    // Shine
    cCtx.fillStyle = 'rgba(255,255,255,0.55)';
    cCtx.beginPath();
    cCtx.ellipse(-radius*0.25, -radius*0.42, radius*0.16, radius*0.28, -0.35, 0, Math.PI*2);
    cCtx.fill();

    // 경고 X 표시 (일반 사과 only)
    if (!isGold) {
        cCtx.strokeStyle = 'rgba(255,255,255,0.85)';
        cCtx.lineWidth = Math.max(1.5, radius * 0.2);
        cCtx.lineCap = 'round';
        cCtx.beginPath();
        cCtx.moveTo(-radius*0.32,-radius*0.15); cCtx.lineTo(radius*0.32,radius*0.35);
        cCtx.moveTo(radius*0.32,-radius*0.15);  cCtx.lineTo(-radius*0.32,radius*0.35);
        cCtx.stroke();
    }

    cCtx.strokeStyle = 'rgba(255,255,255,0.18)';
    cCtx.lineWidth = 2;
    cCtx.beginPath();
    cCtx.arc(-radius*0.45, -radius*0.5, radius*0.72, Math.PI*0.1, Math.PI*0.55);
    cCtx.stroke();

    cCtx.restore();
}

// --- Pot ---
function drawPotSprite(cCtx, x, y, radius = 15) {
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.fillStyle = '#feca57';
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 2.5;
    cCtx.beginPath();
    cCtx.arc(0, 0, radius, 0, Math.PI, false);
    cCtx.lineTo(-radius, -radius*0.5);
    cCtx.lineTo(radius, -radius*0.5);
    cCtx.closePath(); cCtx.fill(); cCtx.stroke();
    cCtx.fillRect(-radius-2,-radius*0.5-2,(radius+2)*2,4);
    cCtx.strokeRect(-radius-2,-radius*0.5-2,(radius+2)*2,4);
    cCtx.beginPath(); cCtx.arc(radius+4,-radius*0.2,5,-Math.PI/2,Math.PI/2); cCtx.stroke();
    cCtx.restore();
}

// --- Poop ---
function drawPoopSprite(cCtx, x, y, radius = 12) {
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.fillStyle = '#ffffff';
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 2;
    cCtx.beginPath();
    cCtx.arc(0,0,radius,0,Math.PI*2);
    cCtx.arc(-5,4,radius*0.6,0,Math.PI*2);
    cCtx.arc(5,2,radius*0.7,0,Math.PI*2);
    cCtx.arc(-2,-5,radius*0.5,0,Math.PI*2);
    cCtx.closePath(); cCtx.fill(); cCtx.stroke();
    cCtx.restore();
}

// --- Durian ---
function drawDurianSprite(cCtx, x, y, radius = 16) {
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.rotate(-0.12);

    cCtx.fillStyle = '#6f8f2f';
    cCtx.strokeStyle = '#000';
    cCtx.lineWidth = 2.4;
    cCtx.beginPath();
    cCtx.ellipse(0, 2, radius * 0.9, radius * 1.18, 0, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.stroke();

    cCtx.fillStyle = '#d7c65a';
    cCtx.strokeStyle = '#26320f';
    cCtx.lineWidth = 1.2;
    for (let row = -2; row <= 2; row++) {
        const cols = row % 2 === 0 ? 4 : 3;
        for (let col = 0; col < cols; col++) {
            const px = (col - (cols - 1) / 2) * radius * 0.42;
            const py = row * radius * 0.34 + 2;
            const localW = radius * (0.15 + Math.max(0, 2 - Math.abs(row)) * 0.025);
            cCtx.beginPath();
            cCtx.moveTo(px, py - radius * 0.32);
            cCtx.lineTo(px - localW, py + radius * 0.1);
            cCtx.lineTo(px + localW, py + radius * 0.1);
            cCtx.closePath();
            cCtx.fill();
            cCtx.stroke();
        }
    }

    cCtx.strokeStyle = '#4d6f1d';
    cCtx.lineWidth = 1.4;
    cCtx.beginPath();
    cCtx.moveTo(0, -radius * 0.85);
    cCtx.quadraticCurveTo(radius * 0.28, -radius * 0.55, radius * 0.1, radius * 0.75);
    cCtx.moveTo(-radius * 0.34, -radius * 0.65);
    cCtx.quadraticCurveTo(0, -radius * 0.1, -radius * 0.2, radius * 0.65);
    cCtx.stroke();

    cCtx.strokeStyle = '#6f4a1e';
    cCtx.lineWidth = Math.max(2, radius * 0.16);
    cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(0, -radius * 1.05);
    cCtx.quadraticCurveTo(radius * 0.2, -radius * 1.35, radius * 0.48, -radius * 1.22);
    cCtx.stroke();
    cCtx.restore();
}

// --- Banana ---
function drawBananaSprite(cCtx, x, y, radius = 14) {
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.fillStyle = '#feca57';
    cCtx.strokeStyle = '#000'; cCtx.lineWidth = 2.5;
    cCtx.beginPath();
    cCtx.arc(0,0,radius,0.2*Math.PI,0.8*Math.PI);
    cCtx.quadraticCurveTo(-radius*0.8,radius*0.2,-radius*1.1,-radius*0.5);
    cCtx.quadraticCurveTo(-radius*0.4,-radius*0.1,0,radius*0.2);
    cCtx.quadraticCurveTo(radius*0.4,-radius*0.1,radius*1.1,-radius*0.5);
    cCtx.quadraticCurveTo(radius*0.8,radius*0.2,0,radius*0.8);
    cCtx.closePath(); cCtx.fill(); cCtx.stroke();
    cCtx.fillStyle = '#000';
    cCtx.beginPath(); cCtx.arc(0,radius*0.8,3,0,Math.PI*2); cCtx.fill();
    cCtx.restore();
}

// ============================================================
//  BACKGROUND
// ============================================================
function drawBackground() {
    // Sky
    if (isGravitySurge) {
        ctx.fillStyle = '#2b1c5c'; // Darker purple for surge
    } else {
        ctx.fillStyle = '#aeddf3'; // Sunny sky
    }
    ctx.fillRect(0, 0, 800, 520);

    // Horizon line
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, V_Y);
    ctx.lineTo(800, V_Y);
    ctx.stroke();

    // 3D Checkerboard Road
    const zSteps = [];
    const stepSize = 100;
    // We want the lines to scroll from back to front
    for (let z = roadPhase; z <= 1000 + stepSize; z += stepSize) {
        zSteps.push(z);
    }
    const xSteps = [];
    const xSpacing = 120;
    for (let wx = -600; wx <= 600; wx += xSpacing) {
        xSteps.push(wx);
    }

    for (let i = 0; i < zSteps.length - 1; i++) {
        const zNear = zSteps[i];
        const zFar = zSteps[i + 1];

        for (let j = 0; j < xSteps.length - 1; j++) {
            const xLeft = xSteps[j];
            const xRight = xSteps[j + 1];

            const pTL = project3D(xLeft, 280, zFar);
            const pTR = project3D(xRight, 280, zFar);
            const pBL = project3D(xLeft, 280, zNear);
            const pBR = project3D(xRight, 280, zNear);

            // Check pattern coloring
            const cellIndexX = Math.round(xLeft / xSpacing);
            const cellIndexZ = Math.round((zNear - roadPhase) / stepSize);
            const check = (cellIndexX + cellIndexZ) % 2 === 0;

            if (isGravitySurge) {
                ctx.fillStyle = check ? '#5f27cd' : '#341f97'; // neon purple checkers
            } else {
                ctx.fillStyle = check ? '#2ecc71' : '#27ae60'; // grass checkers
            }

            ctx.beginPath();
            ctx.moveTo(pTL.x, pTL.y);
            ctx.lineTo(pTR.x, pTR.y);
            ctx.lineTo(pBR.x, pBR.y);
            ctx.lineTo(pBL.x, pBL.y);
            ctx.closePath();
            ctx.fill();

            // Overlay thin borders
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    // Roadside scenery with perspective depth.
    for (let z = 80; z <= 980; z += 150) {
        const sway = Math.sin(roadPhase * 0.02 + z * 0.01) * 10;
        drawPerspectiveTree(-470 + sway, 278, z, isGravitySurge);
        drawPerspectiveTree(470 - sway, 278, z + 55, isGravitySurge);
    }
    for (let z = 35; z <= 980; z += 95) {
        drawPerspectiveBush(-350, 286, z, isGravitySurge);
        drawPerspectiveBush(350, 286, z + 45, isGravitySurge);
    }

    // Sky clouds
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
    clouds.forEach(cl => {
        // Keep clouds in the sky (above vanishing line V_Y)
        const cloudY = Math.min(V_Y - 40, cl.y);
        ctx.beginPath();
        ctx.arc(cl.x, cloudY, cl.size*0.4, 0, Math.PI*2);
        ctx.arc(cl.x+cl.size*0.35, cloudY-cl.size*0.1, cl.size*0.3, 0, Math.PI*2);
        ctx.arc(cl.x-cl.size*0.35, cloudY-cl.size*0.1, cl.size*0.25, 0, Math.PI*2);
        ctx.arc(cl.x+cl.size*0.6, cloudY+cl.size*0.08, cl.size*0.25, 0, Math.PI*2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
    });

    // Wind gusts in 3D (coming from perspective)
    if (Math.abs(windForce) > 0.8) {
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 2.0;
        windGusts.forEach(g => {
            ctx.beginPath();
            ctx.moveTo(g.x, g.y * 0.4);
            ctx.lineTo(g.x + windForce * 8, g.y * 0.4 + 4);
            ctx.stroke();
        });
    }
}

function drawPerspectiveTree(worldX, worldY, worldZ, surge = false) {
    const p = project3D(worldX, worldY, worldZ);
    const s = Math.max(0.12, p.scale);
    const trunkH = 95 * s;
    const trunkW = 20 * s;
    const crownR = 42 * s;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = surge ? '#4b2f80' : '#8d5b4c';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = Math.max(1, 2 * s);
    ctx.fillRect(-trunkW * 0.5, -trunkH, trunkW, trunkH);
    ctx.strokeRect(-trunkW * 0.5, -trunkH, trunkW, trunkH);

    ctx.fillStyle = surge ? '#38d9a9' : '#2ecc71';
    ctx.beginPath();
    ctx.arc(-crownR * 0.45, -trunkH - crownR * 0.1, crownR * 0.75, 0, Math.PI * 2);
    ctx.arc(crownR * 0.35, -trunkH - crownR * 0.15, crownR * 0.8, 0, Math.PI * 2);
    ctx.arc(0, -trunkH - crownR * 0.7, crownR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

function drawPerspectiveBush(worldX, worldY, worldZ, surge = false) {
    const p = project3D(worldX, worldY, worldZ);
    const s = Math.max(0.1, p.scale);
    const r = 25 * s;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = surge ? '#20c997' : '#1fa463';
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = Math.max(1, 1.5 * s);
    ctx.beginPath();
    ctx.arc(-r * 0.8, -r * 0.15, r * 0.72, 0, Math.PI * 2);
    ctx.arc(0, -r * 0.45, r, 0, Math.PI * 2);
    ctx.arc(r * 0.8, -r * 0.15, r * 0.72, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

// Wind indicator
function drawWindIndicator() {
    if (Math.abs(windForce) < 0.8) return;
    ctx.save();
    ctx.translate(690, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-82,-16,164,32,8); ctx.fill(); ctx.stroke();

    const dirText = windForce > 0 ? '동풍 →' : '← 서풍';
    const str = Math.abs(windForce);
    let alertColor = '#000', alertMsg = '산들바람';
    if (str > 5.5) { alertColor='#ff6b6b'; alertMsg='⚠️ 폭풍우!'; }
    else if (str > 2.5) { alertColor='#ff9f43'; alertMsg='강풍 주의'; }

    ctx.fillStyle = '#000'; ctx.font = 'bold 12px Jua';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`${dirText}  ${alertMsg}`, 0, 0);

    const ad = Math.sign(windForce);
    ctx.fillStyle = alertColor; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (ad > 0) {
        ctx.moveTo(92,-8); ctx.lineTo(108,0); ctx.lineTo(92,8);
        ctx.lineTo(92,4); ctx.lineTo(80,4); ctx.lineTo(80,-4); ctx.lineTo(92,-4);
    } else {
        ctx.moveTo(-92,-8); ctx.lineTo(-108,0); ctx.lineTo(-92,8);
        ctx.lineTo(-92,4); ctx.lineTo(-80,4); ctx.lineTo(-80,-4); ctx.lineTo(-92,-4);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
}

function drawTrajectory(obj) {
    if (obj.type !== 'apple' && obj.type !== 'bird_poop' && obj.type !== 'banana' && obj.type !== 'durian' && obj.type !== 'pot' && obj.type !== 'gold_apple') return;
    
    const points = [];
    let tempWorldX = obj.worldX ?? obj.x;
    let tempWorldY = obj.worldY ?? obj.y;
    let tempZ = obj.z ?? 0;
    let tempDrift = obj.driftPhase;
    const groundY = 460;
    
    let speedMult = getDynamicSpeedMultiplier();
    if (isGravitySurge) speedMult *= 2.45;
    
    ctx.save();
    
    // Choose colors: Red for hazards, green/yellow for items
    const isHazard = obj.type === 'apple' || obj.type === 'bird_poop' || obj.type === 'banana';
    if (isHazard) {
        ctx.strokeStyle = obj.type === 'apple' ? 'rgba(255, 94, 98, 0.22)' : 'rgba(155, 100, 220, 0.22)';
    } else {
        ctx.strokeStyle = obj.type === 'gold_apple' ? 'rgba(255, 190, 11, 0.25)' : 'rgba(46, 204, 113, 0.25)';
    }
    
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(obj.x, obj.y);
    
    for (let t = 0; t < 70 && tempZ > 0; t++) {
        tempWorldX += obj.vx * speedMult * 2.2;
        tempWorldY += obj.vy * speedMult * 2.2;
        tempZ -= obj.vz * speedMult * 2.2;

        if (Math.abs(windForce) > 0.5 && Math.abs(obj.vy) > 1.0) {
            tempWorldX += windForce * 0.28 * 2.2;
        }
        if (survivalTime >= 30000 && Math.abs(obj.vy) > 1.0) {
            tempDrift += obj.driftSpeed * 2.2;
            tempWorldX += Math.sin(tempDrift) * 1.0 * 2.2;
        }

        const p = project3D(tempWorldX, tempWorldY, Math.max(0, tempZ));
        points.push({ x: p.x, y: p.y });
    }
    
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.stroke();
    
    if (points.length > 0) {
        const lastP = points[points.length - 1];
        if (isHazard) {
            ctx.fillStyle = obj.type === 'apple' ? 'rgba(255, 94, 98, 0.15)' : 'rgba(155, 100, 220, 0.15)';
            ctx.strokeStyle = obj.type === 'apple' ? 'rgba(255, 94, 98, 0.45)' : 'rgba(155, 100, 220, 0.45)';
        } else {
            ctx.fillStyle = obj.type === 'gold_apple' ? 'rgba(255, 190, 11, 0.18)' : 'rgba(46, 204, 113, 0.18)';
            ctx.strokeStyle = obj.type === 'gold_apple' ? 'rgba(255, 190, 11, 0.5)' : 'rgba(46, 204, 113, 0.5)';
        }
        ctx.lineWidth = 1;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.ellipse(lastP.x, Math.min(groundY, lastP.y), obj.baseRadius || obj.radius, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
    ctx.restore();
}

function showDodgeText(x, y) {
    floatingTexts.push({
        x: x,
        y: y - 25,
        vy: 1.5,
        alpha: 1.0,
        decay: 0.02,
        text: '⚡ DODGE!',
        color: '#00cec9'
    });
}

function showGrazeText(x, y) {
    floatingTexts.push({
        x: x,
        y: y - 20,
        vy: 1.2,
        alpha: 1.0,
        decay: 0.035,
        text: '✨ GRAZE +8',
        color: '#ffeaa7'
    });
}

// ============================================================

// ============================================================
//  BACKGROUND & PARTICLES
// ============================================================
function updateBackground(dt) {
    clouds.forEach(cl => {
        cl.x += cl.speed * (dt/16.66);
        if (cl.x - cl.size > 800) cl.x = -cl.size;
    });

    if (leaves.length < 15 && Math.random() < 0.02) {
        leaves.push({
            x: Math.random()*800, y:-10,
            w:8+Math.random()*6, h:4+Math.random()*4,
            speedY: 0.5+Math.random()*1, speedX:-0.5+Math.random()*1,
            angle: Math.random()*Math.PI, rotSpeed:(Math.random()-0.5)*0.05,
            color: Math.random()<0.7?'rgba(46,204,113,0.15)':'rgba(230,126,34,0.15)'
        });
    }
    for (let i = leaves.length-1; i >= 0; i--) {
        const lf = leaves[i];
        lf.y += lf.speedY*(dt/16.66);
        lf.x += lf.speedX*(dt/16.66);
        lf.angle += lf.rotSpeed*(dt/16.66);
        if (lf.y > 500) leaves.splice(i,1);
    }
}

function createSparks(x, y, count=10, color='#ffbe0b') {
    for (let i=0; i<count; i++) {
        const a=Math.random()*Math.PI*2, sp=2+Math.random()*5;
        particles.push({
            x, y,
            vx:Math.cos(a)*sp, vy:Math.sin(a)*sp,
            radius:2+Math.random()*3,
            alpha:1, decay:0.025+Math.random()*0.03,
            color, gravity:0.1
        });
    }
}

function updateParticles(dt) {
    for (let i=particles.length-1; i>=0; i--) {
        const p=particles[i];
        p.x+=p.vx*(dt/16.66); p.y+=p.vy*(dt/16.66);
        p.vy+=p.gravity*(dt/16.66);
        p.alpha-=p.decay*(dt/16.66);
        if (p.alpha<=0) particles.splice(i,1);
    }
}

function drawParticles() {
    particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.radius,0,Math.PI*2); ctx.fill();
        ctx.restore();
    });
}

// ============================================================
//  HUD
// ============================================================
function updateHUD() {
    // 생존 시간
    document.getElementById('time-display').textContent = (survivalTime/1000).toFixed(1) + 's';
    // 점수
    document.getElementById('score-display').textContent = Math.floor(score) + '점';
    // 레벨
    document.getElementById('level-display').textContent = level;
    // 위험도 게이지
    const bar = document.getElementById('danger-bar');
    bar.style.width = `${dangerMeter}%`;
    const gaugeBlock = document.getElementById('danger-gauge-block');
    if (dangerMeter >= 70) gaugeBlock.classList.add('danger-high');
    else gaugeBlock.classList.remove('danger-high');

    // 대시 쿨다운
    const dashBar  = document.getElementById('dash-cooldown-bar');
    const dashMob  = document.getElementById('mobile-dash');
    const ratio    = (1500 - Math.max(0, newton.dashCooldown)) / 1500;
    const pct      = ratio * 100;
    if (dashBar) {
        dashBar.style.width = `${pct}%`;
        dashBar.style.backgroundColor = newton.dashCooldown > 0 ? '#ff7675' : '#0984e3';
    }
    if (dashMob) {
        if (newton.dashCooldown > 0) {
            dashMob.style.opacity = '0.65';
            dashMob.style.background = `linear-gradient(to right,#0984e3 ${pct}%,#b2bec3 ${pct}%)`;
        } else {
            dashMob.style.opacity = '1.0';
            dashMob.style.background = '#0984e3';
        }
    }

    // Hearts
    const hc = document.getElementById('hearts-container');
    hc.innerHTML = '';
    for (let i=0; i<3; i++) {
        const sp = document.createElement('span');
        sp.style.cssText = 'display:inline-block; vertical-align:middle; margin-right:2px;';
        if (i < lives) {
            sp.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="18" style="display:block;">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#ff6b6b" stroke="#000" stroke-width="2"/>
            </svg>`;
        } else {
            sp.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="18" style="display:block;">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#ccc" stroke="#000" stroke-width="2" opacity="0.35"/>
            </svg>`;
        }
        hc.appendChild(sp);
    }

    // Stun indicator
    const stunEl = document.getElementById('stun-indicator');
    if (newton.state === 'stunned') stunEl.classList.remove('hidden');
    else stunEl.classList.add('hidden');
}

// ============================================================
//  SPAWNING
// ============================================================
function spawnObjectAt(x, y = -100, type = null, vx = 0, vy = 0.38, vz = 9.0, z = 1000) {
    if (!type) {
        // 파워업 & 방해 아이템 확률 (레벨별)
        const roll = Math.random();
        if (level === 1) {
            // Lv1: 사과 80% + 냄비 8% + 두리안 6% + 새똥 4% + 바나나 2%
            if      (roll < 0.80) type = 'apple';
            else if (roll < 0.88) type = 'pot';
            else if (roll < 0.94) type = 'durian';
            else if (roll < 0.98) type = 'bird_poop';
            else                   type = 'banana';
        } else if (level === 2) {
            // Lv2: 사과 75% + 냄비 7% + 두리안 6% + 황금사과(무적) 5% + 새똥 5% + 바나나 2%
            if      (roll < 0.75) type = 'apple';
            else if (roll < 0.82) type = 'pot';
            else if (roll < 0.88) type = 'durian';
            else if (roll < 0.93) type = 'gold_apple'; // 황금사과 = 무적 쉴드 파워업
            else if (roll < 0.98) type = 'bird_poop';
            else                   type = 'banana';
        } else {
            // Lv3: 사과 70% + 냄비 6% + 두리안 5% + 황금사과 5% + 새똥 7% + 바나나 7%
            if      (roll < 0.70) type = 'apple';
            else if (roll < 0.76) type = 'pot';
            else if (roll < 0.81) type = 'durian';
            else if (roll < 0.86) type = 'gold_apple';
            else if (roll < 0.93) type = 'bird_poop';
            else                   type = 'banana';
        }
    }

    let radius = 14;
    if (type === 'pot')      radius = 15;
    if (type === 'durian')   radius = 16;
    if (type === 'bird_poop')radius = 11;
    if (type === 'banana')   radius = 13;
    if (type === 'gold_apple')radius = 15;

    const worldY = y === -100 ? 280 : y;
    const projected = project3D(x, worldY, z);

    fallingObjects.push({
        x: projected.x, y: projected.y, z,
        worldX: x, worldY,
        type, radius,
        baseRadius: radius,
        scale: projected.scale,
        vx, vy, vz,
        grazed: false,
        driftPhase: Math.random()*Math.PI*2,
        driftSpeed: 0.02+Math.random()*0.03
    });
}

function spawnObject() {
    const elapsedSec = survivalTime / 1000;
    
    if (currentPattern === 'normal') {
        const doubleSpawnChance = Math.min(0.70, Math.max(0, (elapsedSec - 8) * 0.010));
        const tripleSpawnChance = Math.min(0.38, Math.max(0, (elapsedSec - 22) * 0.006));
        
        let count = 1;
        if (Math.random() < doubleSpawnChance) count++;
        if (Math.random() < tripleSpawnChance) count++;
        
        const spawnedX = [];
        for (let s = 0; s < count; s++) {
            let wx = 0;
            let attempts = 0;
            let valid = false;
            while (!valid && attempts < 25) {
                wx = -320 + Math.random() * 640;
                valid = true;
                for (let otherX of spawnedX) {
                    if (Math.abs(wx - otherX) < 115) {
                        valid = false;
                        break;
                    }
                }
                attempts++;
            }
            spawnedX.push(wx);
            
            const vz = 8.5 + Math.random() * 3.5 + Math.min(3.0, elapsedSec * 0.045);
            spawnObjectAt(wx, -100, null, 0, 0.10, vz, 1150);
        }

        if (elapsedSec > 15) {
            const burstChance = Math.min(0.28, Math.max(0, (elapsedSec - 15) * 0.012));
            if (Math.random() < burstChance) {
                const centerX = -180 + Math.random() * 360;
                const gap = 70 + Math.random() * 45;
                const burstVz = 10.0 + Math.min(3.5, elapsedSec * 0.04);
                spawnObjectAt(centerX - gap, -100, Math.random() < 0.7 ? 'apple' : null, 0.9, 0.08, burstVz + 0.8, 1150);
                spawnObjectAt(centerX + gap, -100, Math.random() < 0.7 ? 'apple' : null, -0.9, 0.08, burstVz, 1150);
            }
        }
    } else if (currentPattern === 'spiral') {
        patternStep++;
        const sweepAngle = Math.sin(patternStep * 0.22) * 0.72; // sweep left and right
        const originX = Math.sin(patternStep * 0.06) * 150; // origin moves left/right
        const vx = Math.sin(sweepAngle) * 4.2;
        const vz = 9.5 + Math.min(3.5, elapsedSec * 0.05);
        const vy = 0.08;
        spawnObjectAt(originX, -100, 'apple', vx, vy, vz, 1150);
        
        if (patternStep % 15 === 0) {
            spawnObjectAt(-300 + Math.random() * 600, -100, null, 0, 0.10, 9.5 + Math.min(3.5, elapsedSec * 0.05), 1150);
        }
    } else if (currentPattern === 'aimed') {
        patternStep++;
        if (patternStep % 3 === 0) {
            const originX = -320 + Math.random() * 640;
            const playerWorldX = newton.x - 400;
            
            // Aim from far down the road toward the player's current lane.
            const dx = playerWorldX - originX;
            const dy = 0;
            const dz = -1000; // 0 - 1000
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            
            const speed = 9.5 + (level * 1.1) + Math.min(3.0, elapsedSec * 0.04);
            const vx = (dx / dist) * speed;
            const vy = (dy / dist) * speed;
            const vz = Math.abs((dz / dist) * speed); // vz is speed magnitude (subtracted in update)
            
            spawnObjectAt(originX, -100, 'apple', vx, vy, vz, 1150);
        }
        if (patternStep % 22 === 0) {
            spawnObjectAt(-300 + Math.random() * 600, -100, null, 0, 0.10, 9.5 + Math.min(3.5, elapsedSec * 0.05), 1150);
        }
    } else if (currentPattern === 'curtain') {
        patternStep++;
        if (patternStep % 6 === 0) {
            const safeCol = Math.floor(Math.random() * 6);
            const colWidth = 100;
            for (let i = 0; i < 6; i++) {
                if (i !== safeCol && i !== (safeCol + 1) % 6) {
                    const wx = -250 + i * colWidth;
                    spawnObjectAt(wx, -100, 'apple', 0, 0.08, 9.8 + Math.min(3.5, elapsedSec * 0.05), 1150);
                }
            }
        }
        if (patternStep % 18 === 0) {
            spawnObjectAt(-300 + Math.random() * 600, -100, null, 0, 0.10, 9.5 + Math.min(3.5, elapsedSec * 0.05), 1150);
        }
    } else if (currentPattern === 'crossfire') {
        patternStep++;
        // Light forward pressure so the player still has to read lanes.
        if (patternStep % 5 === 0) {
            spawnObjectAt(-320 + Math.random() * 640, -100, 'apple', 0, 0.09, 9.4 + Math.min(3.2, elapsedSec * 0.05), 1150);
        }
        // Pincer shots enter diagonally from far left/right lanes and converge near the player.
        if (patternStep % 7 === 0) {
            const playerWorldX = newton.x - 400;
            const side = Math.random() < 0.5 ? -1 : 1;
            const originX = side * (760 + Math.random() * 180);
            const targetX = playerWorldX + (Math.random() - 0.5) * 90;
            const dx = targetX - originX;
            const dz = -950;
            const dist = Math.sqrt(dx*dx + dz*dz);
            const speed = 10.0 + Math.min(3.2, elapsedSec * 0.045);
            const vx = (dx / dist) * speed;
            const vz = Math.abs((dz / dist) * speed);
            const hazardType = Math.random() < 0.65 ? 'apple' : (Math.random() < 0.5 ? 'bird_poop' : 'banana');

            spawnObjectAt(originX, -100, hazardType, vx, 0.07, vz, 950);
        }
    }
}

// ============================================================
//  MAIN GAME LOOP
// ============================================================
function gameLoop(time) {
    if (gameState !== 'playing') { lastTime = 0; return; }
    if (!lastTime) lastTime = time;
    let dt = time - lastTime;
    if (dt > 100) dt = 16.66;
    lastTime = time;

    update(dt);
    render();
    requestAnimationFrame(gameLoop);
}

// ============================================================
//  UPDATE
// ============================================================
function update(dt) {
    // Screen shake decay
    if (screenShake > 0) {
        screenShake -= 0.12*(dt/16.66);
        if (screenShake < 0) screenShake = 0;
    }

    // --- Pattern Cycling ---
    patternTimer += dt;
    if (patternTimer >= patternDuration) {
        patternTimer = 0;
        patternStep = 0;
        const patterns = ['normal', 'spiral', 'aimed', 'curtain', 'crossfire'];
        let nextIdx = patterns.indexOf(currentPattern) + 1;
        if (nextIdx >= patterns.length) nextIdx = 0;
        currentPattern = patterns[nextIdx];
        patternIntroTimer = 2500; // show name for 2.5s
        
        synth.playWarning();
        createSparks(400, 250, 15, '#00f2fe');
    }
    
    if (patternIntroTimer > 0) {
        patternIntroTimer -= dt;
    }

    // --- 생존 시간 & 점수 ---
    survivalTime += dt;
    // 점수: 시간에 레벨 배율 × 초당 점수
    score += (dt/1000) * 15 * level;

    // --- 레벨업 판정 (시간 기준) ---
    //   Lv1→2: 20초, Lv2→3: 20초 더
    if (level < 3 && survivalTime >= nextLevelTime) {
        levelUp();
    }

    // --- Shield timer ---
    if (newton.invulnTimer > 0) {
        newton.invulnTimer -= dt;
        if (newton.invulnTimer < 0) {
            newton.invulnTimer = 0;
            isShieldActive = false;
            document.getElementById('fever-overlay').classList.add('hidden');
        }
    }

    // --- Dash cooldown ---
    if (newton.dashCooldown > 0) newton.dashCooldown -= dt;

    // --- Dash active ---
    if (newton.dashActive) {
        newton.dashTimer -= dt;
        if (newton.dashTimer <= 0) newton.dashActive = false;
    }

    // --- Newton state timer ---
    if (newton.stateTimer > 0) {
        newton.stateTimer -= dt;
        if (newton.stateTimer <= 0) newton.state = 'idle';
    }

    // --- Special status timers ---
    if (newton.confusedTimer > 0) newton.confusedTimer -= dt;
    if (newton.durianTimer > 0)   newton.durianTimer   -= dt;
    if (newton.slipTimer > 0)     newton.slipTimer     -= dt;

    // --- Gravity Surge ---
    const elapsedSeconds = survivalTime / 1000;
    if (survivalTime < 22000) gravitySurgeCooldown = Math.max(gravitySurgeCooldown, 22250 - survivalTime);
    if (newton.invulnTimer <= 0) {
        if (gravitySurgeCooldown > 0) {
            gravitySurgeCooldown -= dt;
        } else if (!isGravitySurge) {
            // 생존 시간에 비례하여 과부하 발생 확률 지수적 증가 (기본 0.22에서 시작하여 시간당 최대 0.7까지 상승)
            const surgeChance = Math.min(0.45, 0.10 + ((elapsedSeconds - 22) * 0.006));
            if (Math.random() < surgeChance) {
                isGravitySurge = true;
                // 지속 시간도 시간에 따라 소폭 증가
                gravitySurgeTimer = 3000 + Math.min(1800, Math.max(0, elapsedSeconds - 22) * 35);
                // 쿨다운은 역으로 짧아짐
                gravitySurgeCooldown = Math.max(7000, 13000 - (elapsedSeconds * 60));
                screenShake = 12;
                synth.playWarning();
            } else {
                gravitySurgeCooldown = Math.max(1500, 2600 - ((elapsedSeconds - 22) * 20));
            }
        }
    }
    if (isGravitySurge) {
        gravitySurgeTimer -= dt;
        if (gravitySurgeTimer <= 0) {
            isGravitySurge = false;
            gravitySurgeCooldown = Math.max(6000, 11000 - (elapsedSeconds * 60));
        }
    }

    // --- Wind ---
    windTimer -= dt;
    if (windTimer <= 0) {
        // 생존 시간에 따라 최대 타겟 풍력 지수/선형 증가 (매 10초마다 1.8씩 상승 한계 없음)
        const maxWind = 1.25 + (elapsedSeconds * 0.07);
        targetWindForce = (Math.random() - 0.5) * maxWind * 2;
        windTimer = Math.max(2600, 5600 + Math.random() * 3600 - (elapsedSeconds * 18));
    }
    windForce += (targetWindForce - windForce) * 0.035 * (dt/16.66);
    windGusts.forEach(g => {
        const ws = windForce*1.4 + Math.sign(windForce||1)*2.0;
        g.x += ws*(dt/16.66);
        if (ws>0 && g.x>850) { g.x=-g.length; g.y=Math.random()*420; }
        else if (ws<0 && g.x<-g.length) { g.x=850; g.y=Math.random()*420; }
    });

    // --- Input & movement ---
    let moveDir = 0;
    if (newton.state !== 'stunned') {
        let leftIn  = keys['ArrowLeft']  || keys['KeyA'] || mobileLeftPressed;
        let rightIn = keys['ArrowRight'] || keys['KeyD'] || mobileRightPressed;

        if (newton.confusedTimer > 0) {
            const tmp = leftIn; leftIn = rightIn; rightIn = tmp;
        }

        if (leftIn)       { moveDir=-1; newton.facing='left';  if(newton.state!=='eureka') newton.state='walk'; }
        else if (rightIn) { moveDir=1;  newton.facing='right'; if(newton.state!=='eureka') newton.state='walk'; }
        else if (newton.state !== 'eureka') newton.state='idle';

        // Dash: 이동 중이거나 이전 방향으로라도 대시 가능
        const dashDir = moveDir !== 0 ? moveDir : (newton.facing==='right' ? 1 : -1);
        if ((keys['Space'] || mobileDashPressed) && newton.dashCooldown <= 0 && newton.slipTimer <= 0) {
            newton.dashActive    = true;
            newton.dashTimer     = 200;
            newton.dashCooldown  = 1500;
            newton.dashDirection = dashDir;
            mobileDashPressed    = false;
            createSparks(newton.x, newton.y-40, 5, 'rgba(0,242,254,0.4)');
        }
    }

    // Apply speed modifiers
    let currentSpeed = newton.speed;
    if (newton.durianTimer > 0) currentSpeed *= 1.8;
    if (isGravitySurge)         currentSpeed *= 0.72;

    // Wind push
    if (Math.abs(windForce) > 0.8 && newton.state !== 'stunned' && newton.slipTimer <= 0) {
        newton.x += windForce * 0.12 * (dt/16.66);
    }

    // Movement
    if (newton.slipTimer > 0) {
        const slideSpeed = newton.speed * 2.2;
        newton.x += newton.slipDir * slideSpeed * (dt/16.66);
    } else if (newton.dashActive) {
        newton.x += newton.dashDirection * currentSpeed * 2.5 * (dt/16.66);
    } else if (newton.state !== 'stunned') {
        newton.x += moveDir * currentSpeed * (dt/16.66);
    }

    // Bounds
    if (newton.x < 35)  newton.x = 35;
    if (newton.x > 765) newton.x = 765;

    updateBackground(dt);
    updateParticles(dt);

    // --- Update floating texts ---
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= ft.vy * (dt / 16.66);
        ft.alpha -= ft.decay * (dt / 16.66);
        if (ft.alpha <= 0) {
            floatingTexts.splice(i, 1);
        }
    }

    // --- Spawn ---
    spawnTimer += dt;
    const currentSpawnInterval = getDynamicSpawnInterval();
    if (spawnTimer >= currentSpawnInterval) {
        spawnObject();
        spawnTimer = 0;
    }

    // --- Update falling objects ---
    for (let i = fallingObjects.length-1; i >= 0; i--) {
        const obj = fallingObjects[i];

        let speedMult = getDynamicSpeedMultiplier();
        if (isGravitySurge) speedMult *= 2.45;
        
        // Move through depth first, then project to screen. This makes bullets feel like
        // they are flying in from far away instead of simply dropping down the canvas.
        obj.worldY += obj.vy * speedMult * (dt/16.66);
        obj.worldX += obj.vx * speedMult * (dt/16.66);
        obj.z -= obj.vz * speedMult * (dt/16.66);

        // Wind effect (only for falling objects, not purely horizontal ones)
        if (Math.abs(windForce) > 0.5 && Math.abs(obj.vy) > 1.0) {
            obj.worldX += windForce * 0.28 * (dt/16.66);
        }

        // Lv3 drift (only for falling objects, not horizontal ones)
        if (survivalTime >= 30000 && Math.abs(obj.vy) > 1.0) {
            obj.driftPhase += obj.driftSpeed * (dt/16.66);
            obj.worldX += Math.sin(obj.driftPhase) * 1.0 * (dt/16.66);
        }

        const projected = project3D(obj.worldX, obj.worldY, Math.max(0, obj.z));
        obj.x = projected.x;
        obj.y = projected.y;
        obj.scale = projected.scale;
        obj.radius = Math.max(4, obj.baseRadius * (0.45 + obj.scale * 1.25));

        // Out of screen bounds check (horizontal and vertical)
        if (obj.z < -80 || obj.y > 580 || obj.y < -120 || obj.x < -120 || obj.x > 920) {
            fallingObjects.splice(i,1);
            continue;
        }

        // Bullet Hell style Head collision & Graze
        const headX = newton.x, headY = newton.y - 60;
        const ddx = obj.x - headX, ddy = obj.y - headY;
        const dist = Math.sqrt(ddx*ddx + ddy*ddy);
        
        if (dist < obj.radius + 12) {
            handleCollision(obj);
            fallingObjects.splice(i,1);
        } else if (dist < obj.radius + 28 && !obj.grazed) {
            const isHazard = obj.type === 'apple' || obj.type === 'bird_poop' || obj.type === 'banana';
            if (isHazard && newton.state !== 'stunned' && gameState === 'playing' && newton.invulnTimer <= 0) {
                obj.grazed = true;
                score += 8;
                showGrazeText(obj.x, obj.y);
                createSparks(obj.x, obj.y, 5, '#ffffff');
            }
        }
    }

    updateHUD();
}

// ============================================================
//  COLLISION
// ============================================================
function handleCollision(obj) {
    // 무적 중 또는 대시 중 → 사과·새똥·바나나 면역 (냄비/두리안은 여전히 획득 가능)
    const isHazard = obj.type === 'apple' || obj.type === 'bird_poop' || obj.type === 'banana';

    if (isHazard) {
        if (newton.invulnTimer > 0) return; // 무적!
        if (newton.dashActive) {
            createSparks(obj.x, obj.y, 12, '#00cec9');
            showDodgeText(obj.x, obj.y);
            return;
        }
    }

    switch (obj.type) {

        // ---- 사과: 주요 위험 ----
        case 'apple': {
            if (newton.state === 'stunned') return;

            // 냄비 헬멧이 있으면 1회 방어
            if (newton.hasHelmet) {
                newton.hasHelmet = false;
                screenShake = 8;
                synth.playClang();
                createSparks(obj.x, obj.y, 12, '#feca57');
                return;
            }

            lives--;
            dangerMeter = Math.min(100, dangerMeter + 25);
            screenShake = 10;
            newton.state = 'stunned';
            newton.stateTimer = 800;
            newton.invulnTimer = 3000; // 피격 후 3초 무적

            synth.playAppleHit();
            createSparks(obj.x, obj.y, 15, '#ff5e62');

            if (lives <= 0) endGame();
            break;
        }

        // ---- 황금 사과: 파워업 - 무적 쉴드 ----
        case 'gold_apple': {
            newton.invulnTimer = 4000;  // 4초 무적 쉴드
            isShieldActive = true;
            dangerMeter = Math.max(0, dangerMeter - 30); // 위험도 감소
            newton.state = 'eureka';
            newton.stateTimer = 800;

            document.getElementById('fever-overlay').classList.remove('hidden');
            document.querySelector('.fever-text').textContent = '무적 쉴드!!';

            synth.playPowerup();
            createSparks(obj.x, obj.y, 22, '#ffbe0b');
            break;
        }

        // ---- 냄비: 파워업 - 헬멧 장착 (사과 1회 방어) ----
        case 'pot': {
            newton.hasHelmet = true;
            newton.state = 'eureka';
            newton.stateTimer = 500;
            synth.playPowerup();
            createSparks(obj.x, obj.y, 10, '#feca57');
            break;
        }

        // ---- 두리안: 파워업 - 스피드업 (but 사과 방어 불가) ----
        case 'durian': {
            newton.durianTimer = 4000;
            newton.state = 'eureka';
            newton.stateTimer = 500;
            synth.playPowerup();
            createSparks(obj.x, obj.y, 12, '#83903a');
            break;
        }

        // ---- 새똥: 방해 - 조작 반전 ----
        case 'bird_poop': {
            if (newton.state === 'stunned') return;
            newton.confusedTimer = 2500;
            newton.state = 'stunned';
            newton.stateTimer = 400;
            newton.invulnTimer = 2000;
            dangerMeter = Math.min(100, dangerMeter + 10);
            synth.playHurt();
            createSparks(obj.x, obj.y, 8, '#ffffff');
            break;
        }

        // ---- 바나나: 방해 - 슬라이딩 ----
        case 'banana': {
            if (newton.state === 'stunned') return;
            newton.slipTimer = 1500;
            newton.slipDir = newton.facing === 'left' ? -1 : 1;
            newton.invulnTimer = 2000;
            dangerMeter = Math.min(100, dangerMeter + 10);
            synth.playHurt();
            createSparks(obj.x, obj.y, 10, '#feca57');
            break;
        }
    }

    updateHUD();
}

// ============================================================
//  LEVEL UP & DIFFICULTY SCALING
// ============================================================
function levelUp() {
    level++;
    nextLevelTime += 20000; // 다음 레벨까지 또 20초 필요 (끝없는 레벨)

    synth.playLevelUp();
    createSparks(400, 250, 40, '#00f2fe');

    // 체력 1 회복 (최대 3)
    if (lives < 3) lives++;

    // 위험도 리셋
    dangerMeter = 0;

    updateHUD();
}

// 생존 시간에 근거한 지수적 난이도 계산 (스폰 주기 계산)
// 패턴 종류에 따라 탄막 밀도를 극대화할 수 있도록 동적으로 밀도를 적용
function getDynamicSpawnInterval() {
    if (gameState === 'tutorial') return 1100;
    if (currentPattern === 'normal') {
        const elapsedSeconds = survivalTime / 1000;
        return Math.max(230, 1050 * Math.pow(0.972, Math.max(0, elapsedSeconds - 5)));
    }
    const ramp = Math.min(1, Math.max(0, (survivalTime / 1000 - 12) / 45));
    if (currentPattern === 'spiral') return 120 - 35 * ramp;
    if (currentPattern === 'aimed') return 260 - 80 * ramp;
    if (currentPattern === 'curtain') return 560 - 140 * ramp;
    if (currentPattern === 'crossfire') return 210 - 65 * ramp;
    return 300;
}

// 생존 시간에 따른 물체 낙하 속도 지수 배율
// 눈으로 보고 반응할 수 있도록 최대 낙하 속도를 2.1배로 제한
function getDynamicSpeedMultiplier() {
    const elapsedSeconds = survivalTime / 1000;
    return Math.min(2.1, 1.0 + (Math.pow(1.02, elapsedSeconds) - 1));
}


// ============================================================
//  END GAME
// ============================================================
function endGame() {
    lives = Math.max(0, lives); // 음수 방지
    gameState = 'gameover';
    synth.playGameOver();
    showScreen('gameover');

    const timeSec = survivalTime / 1000;
    const finalScore = Math.floor(score);
    const rank = getRank(finalScore);

    document.getElementById('final-time').textContent  = timeSec.toFixed(1) + '초';
    document.getElementById('final-score').textContent = finalScore + '점';
    document.getElementById('final-level').textContent = `Lv.${level}`;
    document.getElementById('final-rank').textContent  = rank;

    // 명예의 전당 등록 여부 확인
    const lowestScore = highscores.length < 5 ? 0 : highscores[highscores.length-1].score;
    if (finalScore > lowestScore || highscores.length < 5) {
        document.getElementById('highscore-input-section').classList.remove('hidden');
    } else {
        document.getElementById('highscore-input-section').classList.add('hidden');
    }
}

// ============================================================
//  RENDER
// ============================================================
function render() {
    ctx.save();

    if (screenShake > 0) {
        const sx=(Math.random()-0.5)*screenShake;
        const sy=(Math.random()-0.5)*screenShake;
        ctx.translate(sx,sy);
    }

    ctx.clearRect(0,0,800,520);
    drawBackground();

    // Falling objects trajectories
    fallingObjects.forEach(obj => {
        drawTrajectory(obj);
    });

    // Falling objects
    fallingObjects.forEach(obj => {
        if (obj.type==='apple' || obj.type==='gold_apple') {
            drawAppleSprite(ctx,obj.x,obj.y,obj.radius,obj.type==='gold_apple',obj.type==='apple');
        } else if (obj.type==='pot')      drawPotSprite(ctx,obj.x,obj.y,obj.radius);
        else if (obj.type==='bird_poop')  drawPoopSprite(ctx,obj.x,obj.y,obj.radius);
        else if (obj.type==='durian')     drawDurianSprite(ctx,obj.x,obj.y,obj.radius);
        else if (obj.type==='banana')     drawBananaSprite(ctx,obj.x,obj.y,obj.radius);
    });

    drawParticles();
    drawNewtonSprite(ctx,newton.x,newton.y,newton.facing,newton.state,1,newton);

    // Draw bullet-hell hitbox dot (only in playing state)
    if (gameState === 'playing' && newton.state !== 'stunned') {
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff3838';
        ctx.fillStyle = '#ff3838';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(newton.x, newton.y - 60, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }
    
    // Draw floating texts
    floatingTexts.forEach(ft => {
        ctx.save();
        ctx.globalAlpha = ft.alpha;
        ctx.fillStyle = ft.color;
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.font = 'bold 15px Jua';
        ctx.textAlign = 'center';
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
    });

    drawWindIndicator();

    // Gravity Surge alert
    if (isGravitySurge) {
        ctx.save();
        ctx.translate(112,28);
        ctx.fillStyle='rgba(235,77,75,0.82)';
        ctx.strokeStyle='#000'; ctx.lineWidth=2;
        ctx.beginPath(); ctx.roundRect(-94,-16,188,32,8); ctx.fill(); ctx.stroke();
        ctx.fillStyle='#fff'; ctx.font='bold 12px Jua';
        ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.fillText('⚠️ 중력 과부하! 사과가 쏟아진다!',0,0);
        ctx.restore();
    }

    // Pattern Intro alert overlay
    if (patternIntroTimer > 0 && gameState === 'playing') {
        ctx.save();
        ctx.translate(400, 28);
        ctx.fillStyle = 'rgba(9, 132, 227, 0.82)';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-155, -16, 310, 32, 8);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px Jua';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        let patternName = '일반 스폰 웨이브';
        if (currentPattern === 'spiral') patternName = '회오리 탄막 웨이브!';
        if (currentPattern === 'aimed') patternName = '플레이어 조준 탄막!';
        if (currentPattern === 'curtain') patternName = '장벽 피하기 웨이브!';
        if (currentPattern === 'crossfire') patternName = '좌우 협공 탄막';
        
        ctx.fillText(patternName, 0, 0);
        ctx.restore();
    }

    // Level-up banner (brief)
    ctx.restore();
}

// ============================================================
//  INIT / RESET
// ============================================================
function startNewGame() {
    if (document.activeElement) document.activeElement.blur();

    score        = 0;
    survivalTime = 0;
    level        = 1;
    lives        = 3;
    dangerMeter  = 0;
    nextLevelTime = 20000;
    spawnInterval = 1100;
    spawnTimer    = 0;
    
    currentPattern = 'normal';
    patternTimer   = 0;
    patternStep    = 0;
    patternIntroTimer = 2500; // show 'normal wave' text at the start

    windForce  = 0; targetWindForce = 0; windTimer = 0;
    isGravitySurge = false; gravitySurgeTimer = 0; gravitySurgeCooldown = 22250;

    newton.x            = 400;
    newton.y            = 460;
    newton.state        = 'idle';
    newton.facing       = 'right';
    newton.dashCooldown = 0;
    newton.dashActive   = false;
    newton.hasHelmet    = false;
    newton.confusedTimer= 0;
    newton.durianTimer  = 0;
    newton.slipTimer    = 0;
    newton.slipDir      = 0;
    newton.invulnTimer  = 0;

    isShieldActive = false;
    fallingObjects = [];
    particles      = [];
    floatingTexts  = [];

    document.getElementById('fever-overlay').classList.add('hidden');
    updateHUD();
    showScreen('game');
    gameState = 'playing';

    requestAnimationFrame(t => { lastTime = t; gameLoop(t); });
}

// ============================================================
//  KEYBOARD
// ============================================================
window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code === 'Escape' && gameState === 'playing') {
        gameState = 'paused';
        showScreen('pause');
    }
    // Space bar: prevent page scroll
    if (e.code === 'Space') e.preventDefault();
});

window.addEventListener('keyup', e => { keys[e.code] = false; });

// ============================================================
//  MOBILE INPUT
// ============================================================
let mobileLeftPressed  = false;
let mobileRightPressed = false;
let mobileDashPressed  = false;

document.getElementById('mobile-left').addEventListener('touchstart',  e => { e.preventDefault(); mobileLeftPressed  = true;  });
document.getElementById('mobile-left').addEventListener('touchend',    e => { e.preventDefault(); mobileLeftPressed  = false; });
document.getElementById('mobile-right').addEventListener('touchstart', e => { e.preventDefault(); mobileRightPressed = true;  });
document.getElementById('mobile-right').addEventListener('touchend',   e => { e.preventDefault(); mobileRightPressed = false; });
document.getElementById('mobile-dash').addEventListener('touchstart',  e => { e.preventDefault(); mobileDashPressed  = true;  });

function detectTouch() {
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    document.querySelector('.mobile-controls-container').style.display = isTouch ? 'flex' : 'none';
}

// ============================================================
//  UI EVENT BINDINGS
// ============================================================
document.getElementById('start-btn').addEventListener('click', startNewGame);

document.getElementById('leaderboard-btn').addEventListener('click', () => {
    renderLeaderboard();
    showScreen('leaderboard');
});

document.getElementById('leaderboard-back-btn').addEventListener('click', () => showScreen('lobby'));

document.getElementById('leaderboard-clear-btn').addEventListener('click', () => {
    highscores = [];
    saveHighscores();
    renderLeaderboard();
});

document.getElementById('sound-toggle').addEventListener('change', e => {
    synth.enabled = e.target.checked;
});

document.getElementById('pause-btn').addEventListener('click', () => {
    if (gameState === 'playing') {
        gameState = 'paused';
        showScreen('pause');
    }
});

document.getElementById('resume-btn').addEventListener('click', () => {
    showScreen('game');
    gameState = 'playing';
    requestAnimationFrame(t => { lastTime = t; gameLoop(t); });
});

document.getElementById('quit-btn').addEventListener('click', () => showScreen('lobby'));

document.getElementById('retry-btn').addEventListener('click', startNewGame);
document.getElementById('gameover-home-btn').addEventListener('click', () => showScreen('lobby'));

document.getElementById('submit-score-btn').addEventListener('click', () => {
    const input = document.getElementById('player-name');
    const name  = input.value.trim() || '익명 연구원';
    const sc    = Math.floor(score);
    const rank  = getRank(sc);
    const timeSec = survivalTime/1000;

    highscores.push({ name, score: sc, time: timeSec, rank });
    highscores.sort((a,b) => b.score - a.score);
    highscores = highscores.slice(0,5);
    saveHighscores();

    input.value = '';
    renderLeaderboard();
    showScreen('leaderboard');
});

// ============================================================
//  TUTORIAL ENGINE
// ============================================================
const tCanvas = document.getElementById('tutorial-canvas');
const tCtx    = tCanvas.getContext('2d');

let tNewton = {
    x: 230, y: 260,
    width: 50, height: 65,
    speed: 5.5,
    facing: 'right',
    state: 'idle',
    stateTimer: 0,
    hasHelmet: false,
    confusedTimer: 0,
    durianTimer: 0,
    slipTimer: 0,
    slipDir: 0,
    dashActive: false,
    dashCooldown: 0,
    dashTimer: 0,
    dashDirection: 0,
    invulnTimer: 0
};

let tObjects = [];
let selectedTutorialItem = 'apple';
let tLastTime = 0;
let tLoopId   = null;

const tDescriptions = {
    apple:     { name:'사과', effect:'【위험】 하늘에서 떨어지는 뉴턴의 최대 적! 맞으면 체력(하트)이 1 감소하고 0.8초 기절합니다. 반드시 피해야 합니다! 냄비 헬멧이 있으면 1회 방어 가능합니다.' },
    gold_apple:{ name:'황금 사과', effect:'【파워업】 황금빛으로 빛나는 특별한 사과입니다! 맞으면 4초간 무적 쉴드가 발동되어 사과를 맞아도 데미지를 받지 않고, 위험도 게이지도 30% 줄어듭니다.' },
    pot:       { name:'양은 냄비', effect:'【파워업】 뉴턴의 머리를 지켜줄 헬멧! 먹으면 냄비를 머리에 씁니다. 사과에 맞을 경우 데미지 없이 1회 완전 방어(Clang!)하고 냄비가 파괴됩니다.' },
    durian:    { name:'두리안', effect:'【파워업】 지독한 냄새를 지닌 열대 과일! 먹으면 4초간 이동 속도가 1.8배 빨라집니다. 빠르게 사과를 피해다닐 수 있지만, 냄비 방어는 안 됩니다.' },
    bird_poop: { name:'새똥', effect:'【방해】 새가 지나가다 떨어뜨린 위험물! 맞으면 2.5초간 좌우 조작이 반대로 뒤바뀌는 혼란 상태가 됩니다. 2초 무적이 같이 부여됩니다.' },
    banana:    { name:'바나나 껍질', effect:'【방해】 미끄러운 바나나 껍질! 맞으면 1.5초간 방향 전환 없이 무서운 속도로 미끄러집니다. 2초 무적이 같이 부여됩니다.' }
};

Object.assign(tDescriptions, {
    apple: {
        name: '사과',
        effect: '【위험】 맞으면 하트가 1 줄고 잠깐 기절합니다. 탄막의 기본 위험물입니다. 냄비 헬멧이 있으면 사과 피해를 1번 막습니다.'
    },
    gold_apple: {
        name: '황금 사과',
        effect: '【파워업】 먹으면 4초 동안 완전 무적이 됩니다. 사과, 새똥, 바나나를 맞아도 피해를 받지 않고 위험도도 낮아집니다.'
    },
    pot: {
        name: '냄비 헬멧',
        effect: '【방어 파워업】 먹으면 뉴턴 머리에 냄비가 씌워집니다. 다음 사과 1개를 자동으로 막고, 막은 뒤 냄비는 사라집니다.'
    },
    durian: {
        name: '두리안 냄새',
        effect: '【속도 파워업】 두리안 냄새 때문에 4초 동안 이동속도가 빨라집니다. 탄 사이를 빠르게 빠져나갈 수 있지만, 피해를 막아주지는 않습니다.'
    },
    bird_poop: {
        name: '새똥',
        effect: '【방해】 맞으면 2.5초 동안 좌우 조작이 반대로 바뀝니다. 맞은 직후에는 2초 동안 무적 시간이 생깁니다.'
    },
    banana: {
        name: '바나나 껍질',
        effect: '【방해】 맞으면 1.5초 동안 바라보는 방향으로 미끄러집니다. 맞은 직후에는 2초 동안 무적 시간이 생깁니다.'
    }
});

document.getElementById('tutorial-btn')?.addEventListener('click', startTutorial);
document.getElementById('tutorial-back-btn').addEventListener('click', () => { stopTutorial(); showScreen('lobby'); });
document.getElementById('t-spawn-btn').addEventListener('click', () => spawnTutorialObject(selectedTutorialItem));

const tItemBtns = document.querySelectorAll('.t-item-btn');
tItemBtns.forEach(btn => {
    btn.addEventListener('click', e => {
        tItemBtns.forEach(b => b.classList.remove('active'));
        const tb = e.target.closest('.t-item-btn');
        tb.classList.add('active');
        selectedTutorialItem = tb.getAttribute('data-type');
        const info = tDescriptions[selectedTutorialItem];
        document.getElementById('t-item-name').textContent   = info.name;
        document.getElementById('t-item-effect').textContent = info.effect;
        spawnTutorialObject(selectedTutorialItem);
    });
});

function spawnTutorialObject(type) {
    let radius = 14;
    if (type==='pot')       radius=15;
    if (type==='bird_poop') radius=11;
    if (type==='durian')    radius=16;
    if (type==='banana')    radius=13;
    if (type==='gold_apple')radius=15;

    const x = tNewton.x + (Math.random()-0.5)*50;
    tObjects.push({
        x: Math.max(30, Math.min(430, x)),
        y: -20, type, radius, vy: 3.5
    });
}

function startTutorial() {
    gameState = 'tutorial';
    showScreen('tutorial');

    tNewton.x=230; tNewton.state='idle'; tNewton.facing='right';
    tNewton.hasHelmet=false; tNewton.confusedTimer=0;
    tNewton.durianTimer=0; tNewton.slipTimer=0;
    tNewton.dashActive=false; tNewton.dashTimer=0; tNewton.dashCooldown=0; tNewton.dashDirection=0;
    tNewton.slipDir=0; tNewton.stateTimer=0; tNewton.invulnTimer=0;
    tObjects = [];

    tItemBtns.forEach(b=>b.classList.remove('active'));
    document.querySelector('.t-item-btn[data-type="apple"]').classList.add('active');
    selectedTutorialItem='apple';
    document.getElementById('t-item-name').textContent   = tDescriptions.apple.name;
    document.getElementById('t-item-effect').textContent = tDescriptions.apple.effect;

    tLastTime = performance.now();
    cancelAnimationFrame(tLoopId);
    tLoopId = requestAnimationFrame(tutorialLoop);
}

function stopTutorial() {
    cancelAnimationFrame(tLoopId);
    gameState='lobby';
}

function tutorialLoop(time) {
    if (gameState !== 'tutorial') return;
    let dt = time - tLastTime;
    if (dt>100) dt=16.66;
    tLastTime = time;
    updateTutorial(dt);
    renderTutorial();
    tLoopId = requestAnimationFrame(tutorialLoop);
}

function updateTutorial(dt) {
    if (tNewton.stateTimer>0) {
        tNewton.stateTimer-=dt;
        if (tNewton.stateTimer<=0) tNewton.state='idle';
    }
    if (tNewton.confusedTimer>0) tNewton.confusedTimer-=dt;
    if (tNewton.durianTimer>0)   tNewton.durianTimer-=dt;
    if (tNewton.slipTimer>0)     tNewton.slipTimer-=dt;
    if (tNewton.invulnTimer>0)   tNewton.invulnTimer-=dt;
    if (tNewton.dashCooldown>0)  tNewton.dashCooldown-=dt;
    if (tNewton.dashActive) {
        tNewton.dashTimer-=dt;
        if (tNewton.dashTimer<=0) tNewton.dashActive=false;
    }

    let moveDir=0;
    if (tNewton.state!=='stunned') {
        let lIn=keys['ArrowLeft']||keys['KeyA'];
        let rIn=keys['ArrowRight']||keys['KeyD'];
        if (tNewton.confusedTimer>0) { const t=lIn; lIn=rIn; rIn=t; }
        if (lIn)       { moveDir=-1; tNewton.facing='left';  if(tNewton.state!=='eureka') tNewton.state='walk'; }
        else if (rIn)  { moveDir=1;  tNewton.facing='right'; if(tNewton.state!=='eureka') tNewton.state='walk'; }
        else if (tNewton.state!=='eureka') tNewton.state='idle';

        const dashDir = moveDir !== 0 ? moveDir : (tNewton.facing==='right' ? 1 : -1);
        if (keys['Space'] && tNewton.dashCooldown <= 0 && tNewton.slipTimer <= 0) {
            tNewton.dashActive = true;
            tNewton.dashTimer = 200;
            tNewton.dashCooldown = 1500;
            tNewton.dashDirection = dashDir;
        }
    }

    let spd = tNewton.speed;
    if (tNewton.durianTimer>0) spd*=1.8;

    if (tNewton.slipTimer>0) {
        tNewton.x += tNewton.slipDir * spd * 2.2 * (dt/16.66);
    } else if (tNewton.dashActive) {
        tNewton.x += tNewton.dashDirection * spd * 2.5 * (dt/16.66);
    } else if (tNewton.state!=='stunned') {
        tNewton.x += moveDir * spd * (dt/16.66);
    }
    if (tNewton.x<25)  tNewton.x=25;
    if (tNewton.x>435) tNewton.x=435;

    for (let i=tObjects.length-1; i>=0; i--) {
        const obj=tObjects[i];
        obj.y += obj.vy*(dt/16.66);
        if (obj.y>340) { tObjects.splice(i,1); continue; }

        const headX=tNewton.x, headY=tNewton.y-42;
        const dx=obj.x-headX, dy=obj.y-headY;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if (dist < obj.radius+18) {
            handleTutorialCollision(obj);
            tObjects.splice(i,1);
        }
    }
}

function handleTutorialCollision(obj) {
    // 무적 중 사과·새똥·바나나 면역
    if ((tNewton.invulnTimer>0 || tNewton.dashActive) && (obj.type==='apple'||obj.type==='bird_poop'||obj.type==='banana')) return;

    switch(obj.type) {
        case 'apple':
            if (tNewton.hasHelmet) {
                tNewton.hasHelmet=false; synth.playClang();
                createSparks(obj.x,obj.y,8,'#feca57'); return;
            }
            tNewton.state='stunned'; tNewton.stateTimer=800;
            tNewton.invulnTimer=2500;
            synth.playAppleHit(); createSparks(obj.x,obj.y,10,'#ff5e62'); break;
        case 'gold_apple':
            tNewton.state='eureka'; tNewton.stateTimer=800;
            tNewton.invulnTimer=4000;
            synth.playPowerup(); createSparks(obj.x,obj.y,18,'#ffbe0b'); break;
        case 'pot':
            tNewton.hasHelmet=true; tNewton.state='eureka'; tNewton.stateTimer=500;
            synth.playPowerup(); createSparks(obj.x,obj.y,8,'#feca57'); break;
        case 'durian':
            tNewton.durianTimer=4000; tNewton.state='eureka'; tNewton.stateTimer=500;
            synth.playPowerup(); createSparks(obj.x,obj.y,10,'#83903a'); break;
        case 'bird_poop':
            tNewton.confusedTimer=2500; tNewton.state='stunned'; tNewton.stateTimer=400;
            tNewton.invulnTimer=2000;
            synth.playHurt(); createSparks(obj.x,obj.y,6,'#ffffff'); break;
        case 'banana':
            tNewton.slipTimer=1500; tNewton.slipDir=tNewton.facing==='left'?-1:1;
            tNewton.invulnTimer=2000;
            synth.playHurt(); createSparks(obj.x,obj.y,8,'#feca57'); break;
    }
}

function renderTutorial() {
    tCtx.clearRect(0,0,460,310);

    // Sky
    tCtx.fillStyle='#aeddf3'; tCtx.fillRect(0,0,460,310);

    // Branch
    tCtx.fillStyle='#8d5b4c'; tCtx.strokeStyle='#000'; tCtx.lineWidth=2.5;
    tCtx.beginPath();
    tCtx.moveTo(0,0); tCtx.quadraticCurveTo(150,25,300,10);
    tCtx.quadraticCurveTo(400,-10,460,0); tCtx.lineTo(460,15);
    tCtx.quadraticCurveTo(300,20,150,35); tCtx.lineTo(0,15);
    tCtx.closePath(); tCtx.fill(); tCtx.stroke();

    // Leaves
    tCtx.fillStyle='#2ecc71';
    tCtx.beginPath();
    tCtx.arc(50,10,35,0,Math.PI*2); tCtx.arc(120,15,40,0,Math.PI*2);
    tCtx.arc(220,15,45,0,Math.PI*2); tCtx.arc(320,12,40,0,Math.PI*2);
    tCtx.arc(420,10,35,0,Math.PI*2);
    tCtx.closePath(); tCtx.fill(); tCtx.stroke();

    // Ground
    tCtx.fillStyle='#2ecc71'; tCtx.fillRect(0,277,460,33);
    tCtx.strokeStyle='#000'; tCtx.lineWidth=3;
    tCtx.beginPath(); tCtx.moveTo(0,277); tCtx.lineTo(460,277); tCtx.stroke();

    // Falling items
    tObjects.forEach(obj => {
        if (obj.type==='apple'||obj.type==='gold_apple')
            drawAppleSprite(tCtx,obj.x,obj.y,obj.radius,obj.type==='gold_apple',obj.type==='apple');
        else if (obj.type==='pot')      drawPotSprite(tCtx,obj.x,obj.y,obj.radius);
        else if (obj.type==='bird_poop')drawPoopSprite(tCtx,obj.x,obj.y,obj.radius);
        else if (obj.type==='durian')   drawDurianSprite(tCtx,obj.x,obj.y,obj.radius);
        else if (obj.type==='banana')   drawBananaSprite(tCtx,obj.x,obj.y,obj.radius);
    });

    // Tutorial Newton (particles shared with main canvas - ok for tutorial)
    drawNewtonSprite(tCtx,tNewton.x,tNewton.y,tNewton.facing,tNewton.state,0.65,tNewton);
}

// ============================================================
//  VIEWPORT SCALING
// ============================================================
function resizeGame() {
    const container = document.getElementById('flash-game-container');
    if (!container) return;
    const targetW=850, targetH=630;
    const scale = Math.min(window.innerWidth/targetW, window.innerHeight/targetH, 1.0);
    container.style.transform = `translate(-50%,-50%) scale(${scale})`;
}

window.addEventListener('resize', resizeGame);

// ============================================================
//  BOOT
// ============================================================
window.addEventListener('load', () => {
    detectTouch();
    showScreen('lobby');
    resizeGame();

    // Populate initial tutorial text
    document.getElementById('t-item-name').textContent   = tDescriptions.apple.name;
    document.getElementById('t-item-effect').textContent = tDescriptions.apple.effect;
});
