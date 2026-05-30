/* ===== PAROLA ===== */
const PASS = ['30', '05', '2025'].join('.');

const pwInput   = document.getElementById('pw-input');
const pwBtn     = document.getElementById('pw-btn');
const pwError   = document.getElementById('pw-error');
const pwScreen  = document.getElementById('password-screen');
const appEl     = document.getElementById('app');

function tryUnlock() {
  if (pwInput.value === PASS) {
    pwScreen.style.animation = 'fadeOut 0.6s ease forwards';
    setTimeout(() => {
      pwScreen.style.display = 'none';
      appEl.classList.remove('hidden');
      appEl.style.animation = 'fadeUp 0.8s ease';
      initCounter();
      initMusic();
    }, 600);
  } else {
    pwError.textContent = 'Yanlış şifre, tekrar dene 💔';
    pwInput.classList.add('shake');
    setTimeout(() => { pwInput.classList.remove('shake'); }, 400);
  }
}
pwBtn.addEventListener('click', tryUnlock);
pwInput.addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });

/* ===== UÇUŞAN PAPATYALAR ===== */
const petals    = ['🌼', '🌸', '🌺', '🌻', '💐'];
const daisyBox  = document.getElementById('floating-daisies');

function spawnPetal() {
  const el = document.createElement('span');
  el.className = 'petal';
  el.textContent = petals[Math.floor(Math.random() * petals.length)];
  el.style.left   = Math.random() * 100 + 'vw';
  el.style.fontSize = (14 + Math.random() * 22) + 'px';
  const dur = 10 + Math.random() * 14;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay   = Math.random() * 4 + 's';
  daisyBox.appendChild(el);
  setTimeout(() => el.remove(), (dur + 5) * 1000);
}
for (let i = 0; i < 10; i++) spawnPetal();
setInterval(spawnPetal, 900);

/* ===== FOTOĞRAFLAR ===== */
const photoTexts = [
  'Tesadüf diye bir şeye inanmam ama o gün seni karşıma çıkaran ne olursa olsun, ona sonsuza kadar minnetarım. Hayatımın aşkıyla tanıştığımı o an bilmiyordum. Ama şimdi biliyorum.',
  'Her başlangıcın kendine özgü bir sihri vardır. Seninle geçen ilk anlardan biriydi bu ve içimde bir şeyler değişiyordu, farkında bile değildim.',
  'Bir gülüşün bazen her şeyi değiştirmeye yeter. Seninki değiştirdi.',
  'Bu anı hatırladığımda içim ısınıyor. Seninle olmak, evin en güzel köşesinde oturmak gibi; huzurlu ve sıcak.',
  'Yanında olmak her zaman doğal geldi. Sanki hep böyle olması gerekiyormuş gibi.',
  'Bazen seni izlerken düşünüyorum, nasıl bu kadar güzel olabilirsin? Cevabını bulamıyorum hâlâ.',
  'Seninle geçen her an benim için bir hazine. Bu da o hazinelerden biri.',
  'Güldüğünde dünya duruyor sanki. Ve ben sadece seni izlemek istiyorum.',
  'Bu anı çektiğimizde bilmiyorduk ama şimdi ne kadar kıymetli olduğunu görüyorum.',
  'Seninle her yer güzel, her şey anlamlı, her an yeterli.',
  'Seni sevmek dünyanın en kolay şeyi. Her gün biraz daha kolaylaşıyor.',
  'Bu fotoğrafa her baktığımda o anın sıcaklığını hissediyorum.',
  'Seninle geçen zamanı dondurabilseydim, bunu seçerdim.',
  'Yanında olmak, en güzel şarkıyı dinlemek gibi. Hiç bitmesini istemiyorsun.',
  'Her buluşmamız yeni bir an, yeni bir neden seninle olmak için.',
  'Seni gördüğümde dünyanın geri kalanı bulanıklaşıyor.',
  'Bu an geçip gitti ama içimde hâlâ yaşıyor.',
  'Seninle her şey daha renkli, daha anlamlı, daha güzel.',
  'Bir arada olmak bu kadar doğal olabilir miydi, bilmiyordum. Seninle öğrendim.',
  'Bu fotoğrafı gördüğümde yüzümde kendiliğinden bir gülümseme oluşuyor.',
  'Seninle geçen zamanlar, hayatımın en değerli kısımları.',
  'Seni seviyorum, bu kadar basit ve bu kadar derin.',
  'Her anımız bir hikâye, her fotoğrafımız bir sayfa.',
  'Bu anı seninle yaşadığım için ne kadar şanslıyım.',
  'Seninle olmak, sonsuz bir yaz günü gibi. Hiç bitmesini istemiyorsun.',
  'Gözlerin gülünce tüm dünya seninle gülüyor.',
  'Bu an, kalbimde özel bir yerde duruyor.',
  'Seninle geçen her dakika, bir ömre bedel.',
  'Seni sevmek, her sabah güneşin doğmasını beklemek gibi. Heyecanlı ve mutlu.',
  'Bu fotoğrafa bakarken ne kadar şanslı olduğumu bir kez daha anlıyorum.',
  'Yanında olmak en güzel his. Seni çok seviyorum.',
  'Her buluşmamız, bir sonrakini daha çok özlememe neden oluyor.',
  'Seninle geçen her an, kalbimde sonsuza kadar kalacak.',
  'Bu anı yaşadığımda dünyanın en mutlu insanıydım.',
  'Seni seviyorum, dün de sevdim, yarın da seveceğim. Bu hiç değişmeyecek.',
  'Seninle başlayan bu hikâye, en güzel hikâyem. Ve daha nice sayfası var.',
];

const daisyIcons = ['🌼', '🌸', '🌺', '🌻', '💐'];
const grid = document.getElementById('photos-grid');

photoTexts.forEach((text, i) => {
  const num = String(i + 1).padStart(2, '0');
  const card = document.createElement('div');
  card.className = 'photo-card';
  card.style.animationDelay = (i * 0.04) + 's';
  card.innerHTML = `
    <img src="images/timeline/${num}.jpeg" alt="Anı ${i + 1}" loading="lazy">
    <div class="photo-caption">
      <span class="photo-daisy">${daisyIcons[i % daisyIcons.length]}</span>
    </div>
  `;
  card.addEventListener('click', () => openLightbox(`images/timeline/${num}.jpeg`, text));
  grid.appendChild(card);
});

/* ===== LİGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbText   = document.getElementById('lb-text');
const lbClose  = document.getElementById('lb-close');

function openLightbox(src, text) {
  lbImg.src = src;
  lbText.textContent = text;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ===== SAYAÇ ===== */
function initCounter() {
  const start = new Date('2025-05-30T00:00:00');
  function tick() {
    const diff = Date.now() - start.getTime();
    const days = Math.floor(diff / 86400000);
    const hrs  = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    document.getElementById('c-days').textContent = String(days).padStart(3, '0');
    document.getElementById('c-hours').textContent = String(hrs).padStart(2, '0');
    document.getElementById('c-min').textContent = String(mins).padStart(2, '0');
    document.getElementById('c-sec').textContent = String(secs).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}


/* ===== MÜZİK ===== */
function initMusic() {
  const audio      = document.getElementById('audio');
  const playBtn    = document.getElementById('play-btn');
  const vinyl      = document.getElementById('vinyl');
  const progFill   = document.getElementById('progress-fill');
  const progBar    = document.getElementById('progress-bar');
  const tCurr      = document.getElementById('t-current');
  const tTotal     = document.getElementById('t-total');
  const songName   = document.getElementById('song-name');
  const songArtist = document.getElementById('song-artist');
  let playing      = false;

  audio.volume = 1;
  audio.load();

  const fmt = s => {
    const m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const setPlaying = state => {
    playing = state;
    playBtn.textContent  = state ? '⏸' : '▶';
    vinyl.classList.toggle('playing', state);
  };

  audio.addEventListener('loadedmetadata', () => { tTotal.textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    progFill.style.width = (audio.currentTime / audio.duration * 100) + '%';
    tCurr.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener('ended', () => setPlaying(false));
  audio.addEventListener('error', () => {
    songName.textContent   = 'Dosya bulunamadı';
    songArtist.textContent = 'music/sarki.mp3 klasöre eklendi mi?';
  });

  progBar.addEventListener('click', e => {
    if (!audio.duration) return;
    const r = progBar.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });

  playBtn.addEventListener('click', async () => {
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch (err) {
      if (err.name === 'NotAllowedError') {
        songName.textContent   = 'Tarayıcı izin vermedi';
        songArtist.textContent = 'GitHub\'a yükledikten sonra çalışır';
      } else if (err.name === 'NotSupportedError') {
        songName.textContent   = 'Format desteklenmiyor';
        songArtist.textContent = 'MP3 dosyasını kontrol et';
      } else {
        songName.textContent   = 'Çalınamadı';
        songArtist.textContent = err.message;
      }
    }
  });
}

/* ===== MEKTUP / ZARF ===== */
const envWrap    = document.getElementById('envelope-wrap');
const flap       = document.getElementById('flap');
const letterPaper = document.getElementById('letter-paper');
let opened = false;

envWrap.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  flap.classList.add('open');
  setTimeout(() => {
    letterPaper.classList.add('visible');
    letterPaper.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 750);
});

/* ===== TATIŞ OYUNLAR — TAB GEÇİŞİ ===== */
document.querySelectorAll('.gtab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.gtab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.gpanel').forEach(p => p.classList.add('hidden'));
    tab.classList.add('active');
    document.getElementById('g-' + tab.dataset.g).classList.remove('hidden');
    if (tab.dataset.g === 'hearts') stopHearts();
    if (tab.dataset.g === 'car') stopCar();
  });
});

/* ===== PAPATYA FALI ===== */
(function () {
  const container = document.getElementById('daisy-petals');
  const wordEl    = document.getElementById('daisy-word');
  const resetBtn  = document.getElementById('daisy-reset');
  const N = 8;
  let clicked = 0;

  function build() {
    container.innerHTML = '';
    wordEl.textContent  = '—';
    wordEl.className    = 'daisy-word';
    clicked = 0;
    for (let i = 0; i < N; i++) {
      const p = document.createElement('div');
      p.className = 'dpetal';
      const angle = i * (360 / N);
      p.style.transform = `rotate(${angle}deg) translateY(-12px)`;
      p.addEventListener('click', () => pluck(p));
      container.appendChild(p);
    }
  }

  function pluck(p) {
    if (p.classList.contains('gone')) return;
    clicked++;
    const isSever = (clicked % 2 === 0);
    const isLast  = (clicked === N);
    p.classList.add('gone');
    if (isLast) {
      wordEl.textContent = '💕 Sever! 💕';
      wordEl.className   = 'daisy-word daisy-final';
    } else {
      wordEl.textContent = isSever ? 'Sever' : 'Sevmez';
      wordEl.className   = 'daisy-word ' + (isSever ? 'daisy-sever' : 'daisy-sevmez');
    }
  }

  build();
  resetBtn.addEventListener('click', build);
})();

/* ===== NEDEN SENİ SEVİYORUM ===== */
(function () {
  const reasons = [
    'Çünkü merhametlisin 💕',
    'Çünkü hakediyorsun 🌸',
    'Çünkü beni çok mutlu ediyorsun 😊',
    'Çünkü huzurumsun 🕊️',
    'Çünkü neşemsin ☀️',
    'Çünkü mucizemsin ✨',
    'Çünkü gülüşün her şeyi güzelleştiriyor 🌼',
    'Çünkü seninle her yer ev gibi hissettiriyor 🏡',
    'Çünkü varlığın bile yeterli 💗',
    'Çünkü beni olduğum gibi kabul ediyorsun 🤍',
    'Çünkü seninle gülmek dünyanın en güzel şeyi 😄',
    'Çünkü gözlerin kalbi ısıtıyor ✨',
    'Çünkü sen olmadan eksik hissediyorum 🫶',
    'Çünkü seninle zaman uçup gidiyor ⏰',
    'Çünkü küçük şeyleri bile anlamlı yapıyorsun 🌷',
    'Çünkü sen benim en güzel alışkanlığımsın 💫',
    'Çünkü sesini duymak bile günümü güzelleştiriyor 🎵',
    'Çünkü seninle her gün daha güzel oluyor 🌈',
  ];
  let last = -1;
  const textEl = document.getElementById('love-text');
  const btn    = document.getElementById('love-btn');

  btn.addEventListener('click', () => {
    let idx;
    do { idx = Math.floor(Math.random() * reasons.length); } while (idx === last);
    last = idx;
    textEl.style.animation = 'none';
    requestAnimationFrame(() => {
      textEl.style.animation = '';
      textEl.textContent = reasons[idx];
    });
  });
})();

/* ===== KALP AVI ===== */
let heartInterval = null;
let heartActive   = false;

function stopHearts() {
  heartActive = false;
  clearInterval(heartInterval);
}

(function () {
  const arena   = document.getElementById('h-arena');
  const scoreEl = document.getElementById('h-score');
  const msgEl   = document.getElementById('h-msg');
  const startBtn = document.getElementById('h-start');
  const messages = [
    'Aferin! 10 kalp yakaladın 💕',
    'Harika! Seninle her şey güzel 🌼',
    'Dur bir dakika... Seni çok seviyorum! ❤️',
    'Bu el çok hızlı! Tıpkı kalbim gibi 💗',
    '50 kalp! Sen de benim 50 kalbimsin 🌸',
    'Dur artık, nefes al! Ama seni sevmeyi bırakmam 😄',
  ];
  let score = 0;

  function spawnHeart() {
    if (!heartActive) return;
    const el  = document.createElement('div');
    el.className = 'heart-item';
    el.textContent = ['💌','💕','❤️','💗','💖'][Math.floor(Math.random() * 5)];
    el.style.left = (5 + Math.random() * 82) + '%';
    const dur = 2.2 + Math.random() * 1.4;
    el.style.animationDuration = dur + 's';

    const catch_ = (e) => {
      e.preventDefault();
      el.remove();
      score++;
      scoreEl.textContent = score;
      if (score % 10 === 0) {
        const m = messages[Math.min(Math.floor(score / 10) - 1, messages.length - 1)];
        msgEl.textContent = m;
        setTimeout(() => { msgEl.textContent = ''; }, 3000);
      }
    };
    el.addEventListener('click', catch_);
    el.addEventListener('touchstart', catch_, { passive: false });
    arena.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  startBtn.addEventListener('click', () => {
    if (heartActive) {
      stopHearts();
      startBtn.textContent = '▶ Başla';
      return;
    }
    score = 0;
    scoreEl.textContent = '0';
    msgEl.textContent   = '';
    heartActive         = true;
    startBtn.textContent = '■ Durdur';
    heartInterval = setInterval(spawnHeart, 700);
  });
})();

/* ===== SEVGİLİNİ KAÇIR ===== */
let carAnim = null;
let carTimer = null;

function stopCar() {
  cancelAnimationFrame(carAnim);
  clearInterval(carTimer);
}

(function () {
  const canvas   = document.getElementById('car-canvas');
  const ctx      = canvas.getContext('2d');
  const W = 360, H = 520;
  canvas.width = W; canvas.height = H;

  const LANES   = [W / 6, W / 2, W * 5 / 6];
  const CW = 44, CH = 72;
  let state     = 'idle';
  let lane      = 1;
  let playerX   = LANES[1] - CW / 2;
  let targetX   = playerX;
  let enemies   = [];
  let roadY     = 0;
  let timeLeft  = 30;
  let lastSpawn = 0;
  let lastFrame = 0;

  const timeEl  = document.getElementById('car-time');
  const msgEl   = document.getElementById('car-msg');
  const startBtn = document.getElementById('car-start');

  function drawRoad(ts) {
    roadY = (roadY + 4) % 60;
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#16213e';
    ctx.fillRect(40, 0, W - 80, H);
    ctx.fillStyle = '#e94560';
    ctx.fillRect(38, 0, 4, H);
    ctx.fillRect(W - 42, 0, 4, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 3;
    ctx.setLineDash([40, 20]);
    ctx.lineDashOffset = -roadY;
    [W / 3, W * 2 / 3].forEach(x => {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    });
    ctx.setLineDash([]);
  }

  function drawCar(x, y, color, isPlayer) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, CW, CH, 8) : ctx.rect(x, y, CW, CH);
    ctx.fill();
    ctx.fillStyle = isPlayer ? 'rgba(180,230,255,0.85)' : 'rgba(120,120,140,0.7)';
    ctx.fillRect(x + 6, y + 8, CW - 12, 18);
    ctx.fillStyle = '#111';
    [[-6,12],[CW-2,12],[-6,CH-22],[CW-2,CH-22]].forEach(([dx, dy]) => {
      ctx.fillRect(x + dx, y + dy, 8, 14);
    });
    if (isPlayer) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + 5, y + CH - 8, 12, 5);
      ctx.fillRect(x + CW - 17, y + CH - 8, 12, 5);
    }
  }

  function drawScene(ts) {
    drawRoad(ts);
    enemies.forEach(e => drawCar(e.x, e.y, e.color, false));
    playerX += (targetX - playerX) * 0.18;
    drawCar(playerX, H - CH - 16, '#FF9EC4', true);
  }

  function spawnEnemy(ts) {
    if (ts - lastSpawn < Math.max(700, 1800 - (30 - timeLeft) * 40)) return;
    lastSpawn = ts;
    const l = Math.floor(Math.random() * 3);
    const cols = ['#6BCFFF','#7BC67E','#C77DFF','#FFD700','#FF6B6B'];
    enemies.push({ x: LANES[l] - CW / 2, y: -CH, color: cols[Math.floor(Math.random() * cols.length)], spd: 2.4 + (30 - timeLeft) * 0.10 });
  }

  function checkHit() {
    const px = playerX, py = H - CH - 16;
    return enemies.some(e =>
      px < e.x + CW - 8 && px + CW > e.x + 8 &&
      py < e.y + CH - 8 && py + CH > e.y + 8
    );
  }

  function loop(ts) {
    if (state !== 'playing') return;
    const dt = ts - lastFrame; lastFrame = ts;
    spawnEnemy(ts);
    enemies.forEach(e => { e.y += e.spd; });
    enemies = enemies.filter(e => e.y < H + CH);
    if (checkHit()) { endGame(false); return; }
    drawScene(ts);
    carAnim = requestAnimationFrame(loop);
  }

  function moveLeft()  { if (lane > 0) { lane--; targetX = LANES[lane] - CW / 2; } }
  function moveRight() { if (lane < 2) { lane++; targetX = LANES[lane] - CW / 2; } }

  document.getElementById('car-left').addEventListener('click', moveLeft);
  document.getElementById('car-right').addEventListener('click', moveRight);

  function laneFromCanvasX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const canvasX = (clientX - rect.left) * (W / rect.width);
    const idx = Math.floor(canvasX / (W / 3));
    lane = Math.max(0, Math.min(2, idx));
    targetX = LANES[lane] - CW / 2;
  }
  canvas.addEventListener('click', e => {
    if (state !== 'playing') return;
    laneFromCanvasX(e.clientX);
  });
  canvas.addEventListener('touchstart', e => {
    if (state !== 'playing') return;
    e.preventDefault();
    laneFromCanvasX(e.touches[0].clientX);
  }, { passive: false });

  document.addEventListener('keydown', e => {
    if (state !== 'playing') return;
    if (e.key === 'ArrowLeft') moveLeft();
    if (e.key === 'ArrowRight') moveRight();
  });

  const winOverlay = document.getElementById('car-win-overlay');
  const winHeart   = document.getElementById('car-win-heart');
  const winText    = document.getElementById('car-win-text');

  function endGame(won) {
    state = won ? 'won' : 'lost';
    stopCar();
    startBtn.textContent = '↺ Yeniden';
    if (won) {
      winOverlay.classList.remove('hidden');
      winHeart.className   = 'car-win-heart';
      winText.classList.add('hidden');
      setTimeout(() => {
        winHeart.classList.add('burst');
        setTimeout(() => {
          winHeart.classList.add('hidden');
          winText.classList.remove('hidden');
        }, 450);
      }, 1100);
    } else {
      ctx.fillStyle = 'rgba(255,0,0,0.25)';
      ctx.fillRect(0, 0, W, H);
      msgEl.textContent = 'Çarptın! 😅 Sevgilini bu kadar kolay kaçıramazsın...';
      msgEl.className   = 'game-msg car-lost';
    }
  }

  function startGame() {
    state   = 'playing';
    lane    = 1;
    playerX = LANES[1] - CW / 2;
    targetX = playerX;
    enemies = [];
    timeLeft = 30;
    lastSpawn = 0;
    msgEl.textContent   = '';
    msgEl.className     = 'game-msg';
    winOverlay.classList.add('hidden');
    winHeart.classList.remove('hidden', 'burst');
    winText.classList.add('hidden');
    startBtn.textContent = '■ Durdur';
    timeEl.textContent  = '30';
    stopCar();
    carTimer = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) endGame(true);
    }, 1000);
    lastFrame = performance.now();
    carAnim = requestAnimationFrame(loop);
  }

  startBtn.addEventListener('click', () => {
    if (state === 'playing') { endGame(false); return; }
    startGame();
  });

  drawScene(0);
})();

/* ===== HAFIZA OYUNU ===== */
(function () {
  const symbols = ['🌼','🌸','❤️','💕','💌','🌹','🦋','💫'];
  let cards, flipped, matched, moves, canFlip;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function init() {
    cards   = shuffle([...symbols, ...symbols]);
    flipped = [];
    matched = [];
    moves   = 0;
    canFlip = true;
    document.getElementById('mem-moves').textContent = '0';
    document.getElementById('mem-msg').textContent   = '';
    render();
  }

  function render() {
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';
    cards.forEach((sym, i) => {
      const c = document.createElement('div');
      const isOpen = flipped.includes(i) || matched.includes(i);
      c.className = 'mem-card' + (isOpen ? ' flipped' : '') + (matched.includes(i) ? ' matched' : '');
      c.textContent = isOpen ? sym : '';
      c.addEventListener('click', () => flip(i));
      grid.appendChild(c);
    });
  }

  function flip(i) {
    if (!canFlip || flipped.includes(i) || matched.includes(i) || flipped.length >= 2) return;
    flipped.push(i);
    render();
    if (flipped.length === 2) {
      moves++;
      document.getElementById('mem-moves').textContent = moves;
      canFlip = false;
      if (cards[flipped[0]] === cards[flipped[1]]) {
        matched.push(...flipped);
        flipped = [];
        canFlip = true;
        render();
        if (matched.length === cards.length)
          document.getElementById('mem-msg').textContent = `Tebrikler! ${moves} hamlede tamamladın 🌼💕`;
      } else {
        setTimeout(() => { flipped = []; canFlip = true; render(); }, 900);
      }
    }
  }

  init();
  document.getElementById('mem-reset').addEventListener('click', init);
})();

/* ===== KAZI KAZAN ===== */
(function () {
  const messages = [
    '🤍 Aşkım, seni sevmek hayatımda verdiğim en güzel karar.',
    '🤍 Ömrüm, iyi ki kalbim seni seçmiş.',
    '🤍 Papatyam, her baktığım çiçekte biraz seni görüyorum.',
    '🤍 Bir tanem, seninle geçen her gün kalbime mutluluk bırakıyor.',
    '🤍 Prensesim, sen gülünce bütün dünyam güzelleşiyor.',
    '🤍 Yavrum, sesini duymak bile günümün en güzel anı.',
    '🤍 Güzelimmm, gözlerine baktığımda huzurun ne demek olduğunu anlıyorum.',
    '🤍 Aşkım, bir yıl geçti ama sana olan heyecanım hiç eksilmedi.',
    '🤍 Ömrüm, sen benim en güzel duamın kabul olmuş hâlisin.',
    '🤍 Papatyam, kalbimin en güzel köşesinde hep sen varsın.',
    '🤍 Bir tanem, sarıldığımda dünyadaki bütün dertler kayboluyor.',
    '🤍 Prensesim, iyi ki benim hikâyemin başrolü olmuşsun.',
    '🤍 Yavrum, bazen seni ne kadar sevdiğimi anlatmak istiyorum ama kelimeler yetmiyor.',
    '🤍 Güzelimmm, senin yanında zaman çok hızlı geçiyor ama sensiz hiç geçmiyor.',
    '🤍 Aşkım, kalbim her gün yeniden sana âşık oluyor.',
    '🤍 Ömrüm, bir ömür yetmez seni sevmeye.',
    '🤍 Papatyam, sen hayatıma renk oldun.',
    '🤍 Bir tanem, en sevdiğim yer senin yanın.',
    '🤍 Prensesim, gözlerindeki mutluluk benim mutluluğum.',
    '🤍 Yavrum, iyi günlerimin sebebi de zor günlerimin ilacı da sensin.',
    '🤍 Güzelimmm, sen benim en huzurlu yerimsin.',
    '🤍 Aşkım, seninle yaşlanma fikri bile içimi sıcacık yapıyor.',
    '🤍 Ömrüm, kalbimin attığı her yerde biraz sen varsın.',
    '🤍 Papatyam, seni her gün biraz daha çok seviyorum.',
    '🤍 Bir tanem, sen olmadan kurduğum hiçbir hayal tamamlanmıyor.',
    '🤍 Prensesim, Rabbim seni bana nasip ettiği için her gün şükrediyorum.',
    '🤍 Yavrum, dünyaya tekrar gelsem yine seni severdim.',
    '🤍 Güzelimmm, bana aşkın en güzel hâlini sen öğrettin.',
    '🤍 Aşkım, bazen sadece adını görmek bile yüzümü güldürüyor.',
    '🤍 Ömrüm, kalbimin evi sensin.',
    '🤍 Papatyam, seni tanıdığım gün hayatımın dönüm noktası oldu.',
    '🤍 Bir tanem, sen benim şansımsın, mucizemsin.',
    '🤍 Prensesim, sana baktığımda geleceğimi görüyorum.',
    '🤍 Yavrum, iyi ki varsın, iyi ki benim olmuşsun.',
    '🤍 Güzelimmm, seni anlatmaya ömür yetmez.',
    '🤍 Aşkım, bu kazı kazandaki en büyük ödül sensin.',
    '🤍 Ömrüm, kazandığın ödül bir ömür boyu sevgim. ❤️',
    '🤍 Papatyam, kalbimin tek sahibi sensin.',
    '🤍 Bir tanem, seni ilk günkü gibi değil, ilk günden daha çok seviyorum.',
    '🤍 Prensesim, benim en güzel tesadüfüm değil, en güzel kaderimsin.',
  ];

  const canvas = document.getElementById('scratch-canvas');
  const ctx    = canvas.getContext('2d');
  const msgEl  = document.getElementById('scratch-msg');
  const CW = 320, CH = 210;
  let scratching = false;
  let used = [];

  function nextMsg() {
    if (used.length === messages.length) used = [];
    let idx;
    do { idx = Math.floor(Math.random() * messages.length); } while (used.includes(idx));
    used.push(idx);
    return messages[idx];
  }

  function initCard() {
    msgEl.textContent = nextMsg();
    ctx.clearRect(0, 0, CW, CH);
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, CW, CH);
    grad.addColorStop(0, '#7b5ea7');
    grad.addColorStop(1, '#b07ab0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 4; j++) {
        ctx.font = '18px serif';
        ctx.fillText('🪙', 20 + i * 52, 28 + j * 56);
      }
    }
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Kazı Kazı Kazan!', CW / 2, CH / 2 - 8);
    ctx.font = '13px sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillText('Parmağını sürükle ✨', CW / 2, CH / 2 + 16);
  }

  function doScratch(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left) * (CW / rect.width);
    const y = (clientY - rect.top)  * (CH / rect.height);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    const px = ctx.getImageData(0, 0, CW, CH).data;
    let t = 0;
    for (let i = 3; i < px.length; i += 16) { if (px[i] < 128) t++; }
    if (t / (CW * CH / 4) > 0.55) ctx.clearRect(0, 0, CW, CH);
  }

  canvas.addEventListener('mousedown', () => scratching = true);
  document.addEventListener('mouseup',  () => scratching = false);
  canvas.addEventListener('mousemove', e => { if (scratching) doScratch(e.clientX, e.clientY); });
  canvas.addEventListener('touchstart', e => { e.preventDefault(); doScratch(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
  canvas.addEventListener('touchmove',  e => { e.preventDefault(); doScratch(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });

  document.getElementById('scratch-new').addEventListener('click', initCard);
  initCard();
})();

/* ===== BULMACA ===== */
(function () {
  const N   = 3;
  const SZ  = 100;
  const IMG = 'images/galeri/foto.png';
  let board, empty;

  function neighbors(pos) {
    const r = Math.floor(pos / N), c = pos % N, nb = [];
    if (r > 0)   nb.push(pos - N);
    if (r < N-1) nb.push(pos + N);
    if (c > 0)   nb.push(pos - 1);
    if (c < N-1) nb.push(pos + 1);
    return nb;
  }

  function shuffle() {
    for (let i = 0; i < 400; i++) {
      const nb = neighbors(empty);
      const m  = nb[Math.floor(Math.random() * nb.length)];
      board[empty] = board[m];
      board[m] = N * N - 1;
      empty = m;
    }
  }

  function render() {
    const grid = document.getElementById('puzzle-grid');
    grid.innerHTML = '';
    board.forEach((piece, pos) => {
      const t = document.createElement('div');
      t.className = 'puzzle-tile' + (piece === N * N - 1 ? ' empty' : '');
      if (piece !== N * N - 1) {
        const col = piece % N, row = Math.floor(piece / N);
        t.style.backgroundImage    = `url('${IMG}')`;
        t.style.backgroundSize     = `${N * SZ}px ${N * SZ}px`;
        t.style.backgroundPosition = `-${col * SZ}px -${row * SZ}px`;
      }
      t.addEventListener('click', () => move(pos));
      grid.appendChild(t);
    });
  }

  function complete() {
    const grid  = document.getElementById('puzzle-grid');
    const tiles = grid.querySelectorAll('.puzzle-tile');
    const last  = tiles[N * N - 1];
    const col   = (N * N - 1) % N;
    const row   = Math.floor((N * N - 1) / N);
    last.classList.remove('empty');
    last.style.backgroundImage    = `url('${IMG}')`;
    last.style.backgroundSize     = `${N * SZ}px ${N * SZ}px`;
    last.style.backgroundPosition = `-${col * SZ}px -${row * SZ}px`;
    last.style.animation          = 'tileAppear 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards';
    setTimeout(() => {
      const msg = document.getElementById('puzzle-msg');
      msg.innerHTML = '💕 Tebrikler aşkımmm, biziii bulmacadan buldun!<br>Seni çok seviyorum 🤍';
      msg.style.animation = 'fadeUp 0.6s ease forwards';
    }, 650);
  }

  function move(pos) {
    if (!neighbors(empty).includes(pos)) return;
    board[empty] = board[pos];
    board[pos]   = N * N - 1;
    empty = pos;
    render();
    if (board.every((v, i) => v === i)) complete();
  }

  function init() {
    board = [...Array(N * N).keys()];
    empty = N * N - 1;
    document.getElementById('puzzle-msg').textContent = '';
    shuffle();
    render();
  }

  init();
  document.getElementById('puzzle-reset').addEventListener('click', init);
})();

/* ===== NAVBAR ===== */
const toggle  = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

toggle.addEventListener('click', () => navMenu.classList.toggle('open'));
document.querySelectorAll('.nav-menu a').forEach(a => {
  a.addEventListener('click', () => navMenu.classList.remove('open'));
});

const allSections = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-menu a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

allSections.forEach(s => observer.observe(s));
