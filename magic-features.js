(function() {
  const style = document.createElement('style');
  style.textContent = `
    .card-glass {
      transform-style: preserve-3d;
      will-change: transform;
    }
    .holo-glare {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
      background: radial-gradient(circle at 50% 50%, rgba(186, 230, 253, 0.22), transparent 65%);
      opacity: 0; transition: opacity 0.3s ease; z-index: 2;
    }
    .pulse-vignette {
      position: fixed; inset: 0; pointer-events: none; z-index: 44;
      box-shadow: inset 0 0 120px rgba(56, 189, 248, 0), inset 0 0 60px rgba(244, 63, 94, 0);
      transition: box-shadow 0.25s ease;
    }
    .pulse-vignette.beat {
      box-shadow: inset 0 0 160px rgba(56, 189, 248, 0.52), inset 0 0 80px rgba(14, 165, 233, 0.35);
    }
    #customFxCanvas {
      position: fixed; inset: 0; pointer-events: none; z-index: 46;
    }
    .fate-fab {
      position: fixed; right: 24px; bottom: 74px; z-index: 90;
      padding: 10px 18px; border-radius: 99px;
      background: linear-gradient(135deg, rgba(12, 36, 68, 0.85), rgba(6, 20, 42, 0.92));
      border: 1px solid rgba(125, 211, 252, 0.45);
      color: #e0f2fe; font-size: 13px; font-weight: 700; cursor: pointer;
      backdrop-filter: blur(16px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56, 189, 248, 0.2);
      opacity: 0; pointer-events: none; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s, opacity 0.8s;
    }
    body.ui-visible .fate-fab { opacity: 1; pointer-events: auto; }
    .fate-fab:hover {
      transform: translateY(-2px) scale(1.04);
      border-color: #38bdf8;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.65), 0 0 26px rgba(56, 189, 248, 0.55);
    }
    .pulse-fab {
      position: fixed; right: 24px; bottom: 122px; z-index: 90;
      padding: 10px 18px; border-radius: 99px;
      background: linear-gradient(135deg, rgba(12, 36, 68, 0.85), rgba(6, 20, 42, 0.92));
      border: 1px solid rgba(125, 211, 252, 0.45);
      color: #bae6fd; font-size: 13px; font-weight: 700; cursor: pointer;
      backdrop-filter: blur(16px); transition: all 0.2s;
      opacity: 0; pointer-events: none;
    }
    body.ui-visible .pulse-fab { opacity: 1; pointer-events: auto; }
    .pulse-fab:hover { border-color: #38bdf8; }
    .pulse-fab.beating {
      transform: scale(1.07);
      background: linear-gradient(135deg, #0369a1, #0284c7, #38bdf8);
      border-color: #e0f2fe;
      color: #ffffff;
      box-shadow: 0 0 35px rgba(56, 189, 248, 0.9);
    }
    .fate-overlay {
      position: fixed; inset: 0; z-index: 360;
      background: rgba(2, 8, 19, 0.88); backdrop-filter: blur(22px);
      display: none; align-items: center; justify-content: center; padding: 20px;
    }
    .fate-overlay.open { display: flex; animation: fateFade 0.35s ease; }
    @keyframes fateFade { from { opacity: 0; } to { opacity: 1; } }
    .fate-card-wrap { perspective: 1100px; width: 100%; max-width: 370px; }
    .fate-card {
      position: relative; width: 100%; min-height: 440px; border-radius: 32px;
      padding: 32px 26px; text-align: center;
      background: linear-gradient(160deg, rgba(14, 38, 72, 0.95), rgba(4, 13, 30, 0.98));
      border: 1.5px solid rgba(125, 211, 252, 0.5);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.88), 0 0 55px rgba(56, 189, 248, 0.28), inset 0 0 24px rgba(56, 189, 248, 0.12);
      display: flex; flex-direction: column; align-items: center; justify-content: space-between;
      animation: cardFlipIn 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .fate-card::before {
      content: ''; position: absolute; inset: 10px; border-radius: 22px;
      border: 1px solid rgba(186, 230, 253, 0.22); pointer-events: none;
    }
    @keyframes cardFlipIn {
      0% { transform: rotateY(90deg) scale(0.85); opacity: 0; }
      100% { transform: rotateY(0deg) scale(1); opacity: 1; }
    }
    .fate-arcana {
      font-size: 11px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase;
      color: #7dd3fc; background: rgba(56, 189, 248, 0.14); padding: 5px 14px; border-radius: 99px;
      border: 1px solid rgba(125, 211, 252, 0.3);
    }
    .fate-symbol-ring {
      width: 88px; height: 88px; border-radius: 50%; margin: 12px 0;
      background: radial-gradient(circle, rgba(56, 189, 248, 0.25), transparent 70%);
      border: 1px solid rgba(186, 230, 253, 0.4);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 0 28px rgba(56, 189, 248, 0.35);
    }
    .fate-symbol { font-size: 46px; }
    .fate-title { font-size: 23px; font-weight: 800; color: #ffffff; margin-bottom: 10px; }
    .fate-desc { font-size: 15px; line-height: 1.65; color: #bae6fd; padding: 0 6px; }
    .fate-btns { display: flex; gap: 10px; width: 100%; margin-top: 22px; position: relative; z-index: 2; }
    .fate-next-btn {
      flex: 1; padding: 13px; border-radius: 99px; border: 1px solid rgba(186, 230, 253, 0.4);
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      color: #fff; font-size: 14px; font-weight: 700; cursor: pointer;
      box-shadow: 0 6px 20px rgba(56, 189, 248, 0.4);
    }
    .fate-close-btn {
      padding: 13px 18px; border-radius: 99px; border: 1px solid rgba(186, 230, 253, 0.3);
      background: rgba(15, 35, 65, 0.7); color: #e0f2fe; font-size: 14px; font-weight: 600; cursor: pointer;
    }
    @media (max-width: 720px) {
      .fate-fab { bottom: 68px; right: 14px; padding: 8px 14px; font-size: 12px; }
      .pulse-fab { bottom: 110px; right: 14px; padding: 8px 14px; font-size: 12px; }
      .capsule-fab { bottom: 26px; right: 14px; padding: 8px 14px; font-size: 12px; }
    }
  `;
  document.head.appendChild(style);
  const FATE_CARDS = [
    { num: "I • РАССВЕТ", icon: "🌅", title: "Карта Нашего Утра", text: "Этим летом мы встретим самый красивый рассвет вдвоём — без экранов, звонков и расстояний." },
    { num: "II • ТЕПЛО", icon: "🫂", title: "Карта Бесконечных Объятий", text: "Первые 10 минут нашей встречи мы будем просто стоять и обниматься, забыв обо всём мире." },
    { num: "III • СУДЬБА", icon: "❄️", title: "Карта Главного Чуда", text: "Из миллионов людей судьба свела нас в одной игре — и это лучшее, что могло случиться." },
    { num: "IV • ПАМЯТЬ", icon: "📸", title: "Карта Первого Снимка", text: "У нас появится наше первое настоящее совместное фото, которое станет моим любимым навсегда." },
    { num: "V • СЕРДЦЕ", icon: "💙", title: "Карта Вечного Пульса", text: "Где бы ты ни находилась, моё сердце всегда бьётся в унисон с твоим. Я всегда рядом." },
    { num: "VI • ЗВЕЗДА", icon: "✨", title: "Карта Моей Королевы", text: "Ты — самая невероятная, нежная и красивая девушка на свете. И я безумно счастлив, что ты моя." }
  ];

  const vignette = document.createElement('div');
  vignette.className = 'pulse-vignette';
  document.body.appendChild(vignette);

  const cCanvas = document.createElement('canvas');
  cCanvas.id = 'customFxCanvas';
  document.body.appendChild(cCanvas);
  const cCtx = cCanvas.getContext('2d');

  function resizeCustomCanvas() {
    cCanvas.width = window.innerWidth;
    cCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCustomCanvas);
  resizeCustomCanvas();

  let rockets = [];
  let sparks = [];
  let shockwaves = [];

  const FW_PALETTES = [
    ['#38bdf8', '#7dd3fc', '#ffffff'],
    ['#f43f5e', '#fda4af', '#ffe4e6'],
    ['#fbbf24', '#fde68a', '#ffffff'],
    ['#818cf8', '#c4b5fd', '#7dd3fc']
  ];

  function explodeFirework(x, y, palette) {
    shockwaves.push({ x: x, y: y, r: 8, alpha: 0.75, color: palette[0] });

    for (let i = 0; i < 64; i++) {
      const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.08;
      const speed = Math.random() * 4.5 + 3.5;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        trail: [],
        size: Math.random() * 2.4 + 1.4,
        color: palette[i % palette.length],
        alpha: 1,
        decay: Math.random() * 0.012 + 0.012,
        gravity: 0.055,
        twinkle: Math.random() > 0.4
      });
    }

    for (let j = 0; j < 28; j++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.6 + 0.8;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        trail: [],
        size: Math.random() * 1.8 + 1,
        color: '#ffffff',
        alpha: 1,
        decay: 0.018,
        gravity: 0.03,
        twinkle: true
      });
    }
  }

  function launchRocket(targetX, targetY) {
    const startX = targetX + (Math.random() - 0.5) * 140;
    const startY = cCanvas.height + 10;
    const palette = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
    rockets.push({
      x: startX,
      y: startY,
      vx: (targetX - startX) / 36,
      vy: (targetY - startY) / 36,
      life: 36,
      trail: [],
      palette: palette
    });
  }

  function launchSalvoShow() {
    const w = cCanvas.width;
    const h = cCanvas.height;
    const spots = [
      { x: w * 0.18, y: h * 0.24 },
      { x: w * 0.82, y: h * 0.24 },
      { x: w * 0.50, y: h * 0.14 },
      { x: w * 0.22, y: h * 0.52 },
      { x: w * 0.78, y: h * 0.52 },
      { x: w * 0.34, y: h * 0.18 },
      { x: w * 0.66, y: h * 0.18 }
    ];

    spots.forEach((pt, idx) => {
      setTimeout(() => launchRocket(pt.x, pt.y), idx * 220);
    });
  }

  function renderCustomFx() {
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 10) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.life--;

      cCtx.save();
      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        cCtx.fillStyle = r.palette[0];
        cCtx.globalAlpha = (t / r.trail.length) * 0.75;
        cCtx.beginPath();
        cCtx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
        cCtx.fill();
      }
      cCtx.globalAlpha = 1;
      cCtx.fillStyle = '#ffffff';
      cCtx.shadowColor = r.palette[0];
      cCtx.shadowBlur = 16;
      cCtx.beginPath();
      cCtx.arc(r.x, r.y, 3, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.restore();

      if (r.life <= 0) {
        explodeFirework(r.x, r.y, r.palette);
        rockets.splice(i, 1);
      }
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const w = shockwaves[i];
      w.r += 9;
      w.alpha -= 0.025;
      if (w.alpha <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      cCtx.save();
      cCtx.strokeStyle = w.color;
      cCtx.globalAlpha = w.alpha;
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      cCtx.stroke();
      cCtx.restore();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.trail.push({ x: s.x, y: s.y });
      if (s.trail.length > 7) s.trail.shift();

      s.vx *= 0.965;
      s.vy = s.vy * 0.965 + s.gravity;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = s.twinkle ? (0.65 + Math.random() * 0.35) : 1;
      cCtx.save();
      cCtx.globalAlpha = Math.max(0, s.alpha * flicker);

      if (s.trail.length > 1) {
        cCtx.strokeStyle = s.color;
        cCtx.lineWidth = s.size * 0.85;
        cCtx.lineCap = 'round';
        cCtx.beginPath();
        cCtx.moveTo(s.trail[0].x, s.trail[0].y);
        for (let k = 1; k < s.trail.length; k++) {
          cCtx.lineTo(s.trail[k].x, s.trail[k].y);
        }
        cCtx.stroke();
      }

      cCtx.fillStyle = '#ffffff';
      cCtx.shadowColor = s.color;
      cCtx.shadowBlur = 12;
      cCtx.beginPath();
      cCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.restore();
    }

    requestAnimationFrame(renderCustomFx);
  }
  renderCustomFx();
  window.launchCustomSalvo = launchSalvoShow;
  window.triggerFireworks = launchSalvoShow;

  setTimeout(() => {
    const fwBtn = document.getElementById('btnFirework');
    if (fwBtn) fwBtn.onclick = launchSalvoShow;
    const prBtn = document.getElementById('btnPromise');
    if (prBtn) {
      prBtn.onclick = () => {
        prBtn.classList.add('accepted');
        prBtn.textContent = 'Обещание принято! До встречи летом ❤️✨';
        launchSalvoShow();
      };
    }
  }, 500);

  function playHeartbeatSound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      [0, 0.16].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 68 : 54, now + offset);
        osc.frequency.exponentialRampToValueAtTime(32, now + offset + 0.14);
        gain.gain.setValueAtTime(0.18, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.16);
      });
    } catch (e) {}
  }

  document.addEventListener('mousemove', e => {
    const activeCard = document.querySelector('.slide.current .card-glass');
    if (!activeCard) return;

    let glare = activeCard.querySelector('.holo-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'holo-glare';
      activeCard.appendChild(glare);
    }

    const rect = activeCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
      const rotateX = ((y / rect.height) - 0.5) * -9;
      const rotateY = ((x / rect.width) - 0.5) * 9;
      activeCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
      glare.style.opacity = '1';
      glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(186, 230, 253, 0.22), transparent 65%)`;
    } else {
      activeCard.style.transform = '';
      glare.style.opacity = '0';
    }
  }, { passive: true });

  const fateBtn = document.createElement('button');
  fateBtn.className = 'fate-fab';
  fateBtn.type = 'button';
  fateBtn.textContent = '🔮 Карта судьбы';
  document.body.appendChild(fateBtn);

  const fateOverlay = document.createElement('div');
  fateOverlay.className = 'fate-overlay';
  fateOverlay.innerHTML = `
    <div class="fate-card-wrap">
      <div class="fate-card" id="fateCardBox">
        <div class="fate-arcana" id="fateNum">I • РАССВЕТ</div>
        <div class="fate-symbol-ring">
          <div class="fate-symbol" id="fateIcon">🌅</div>
        </div>
        <div>
          <div class="fate-title" id="fateTitle">Карта Нашего Утра</div>
          <div class="fate-desc" id="fateDesc"></div>
        </div>
        <div class="fate-btns">
          <button class="fate-next-btn" id="fateNext" type="button">Вытянуть ещё ✨</button>
          <button class="fate-close-btn" id="fateClose" type="button">Закрыть</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(fateOverlay);

  let fateIdx = 0;
  function showFateCard() {
    const item = FATE_CARDS[fateIdx % FATE_CARDS.length];
    fateIdx++;
    const box = document.getElementById('fateCardBox');
    box.style.animation = 'none';
    box.offsetHeight;
    box.style.animation = 'cardFlipIn 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
    document.getElementById('fateNum').textContent = item.num;
    document.getElementById('fateIcon').textContent = item.icon;
    document.getElementById('fateTitle').textContent = item.title;
    document.getElementById('fateDesc').textContent = item.text;
  }

  fateBtn.onclick = () => { showFateCard(); fateOverlay.classList.add('open'); };
  document.getElementById('fateNext').onclick = showFateCard;
  document.getElementById('fateClose').onclick = () => fateOverlay.classList.remove('open');
  fateOverlay.onclick = e => { if (e.target === fateOverlay) fateOverlay.classList.remove('open'); };

  const pulseBtn = document.createElement('button');
  pulseBtn.className = 'pulse-fab';
  pulseBtn.type = 'button';
  pulseBtn.textContent = '💙 Зажми пульс';
  document.body.appendChild(pulseBtn);

  let pulseTimer = null;
  function triggerSingleBeat() {
    const rect = pulseBtn.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;
    shockwaves.push({ x: ox, y: oy, r: 14, alpha: 0.9, color: '#38bdf8' });
    explodeFirework(ox - 60, oy - 90, ['#38bdf8', '#7dd3fc', '#ffffff']);
    playHeartbeatSound();
    vignette.classList.add('beat');
    const card = document.querySelector('.slide.current .card-glass');
    if (card) card.style.transform = 'scale(1.03)';
    setTimeout(() => {
      vignette.classList.remove('beat');
      if (card) card.style.transform = '';
    }, 280);
  }

  function startPulse() {
    pulseBtn.classList.add('beating');
    pulseBtn.textContent = '💓 Сердце бьётся для тебя...';
    triggerSingleBeat();
    pulseTimer = setInterval(triggerSingleBeat, 850);
  }
  function stopPulse() {
    pulseBtn.classList.remove('beating');
    pulseBtn.textContent = '💙 Зажми пульс';
    clearInterval(pulseTimer);
  }

  pulseBtn.addEventListener('mousedown', startPulse);
  pulseBtn.addEventListener('touchstart', e => { e.preventDefault(); startPulse(); });
  window.addEventListener('mouseup', stopPulse);
  window.addEventListener('touchend', stopPulse);
})();
