(function() {
  const style = document.createElement('style');
  style.textContent = `
    .extras-dock {
      position: fixed;
      bottom: 78px;
      left: 22px;
      z-index: 95;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 8px;
      max-width: 72vw;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.6s ease;
    }
    body.ui-visible .extras-dock {
      opacity: 1;
      pointer-events: auto;
    }

    .extra-fab {
      padding: 9px 14px;
      border-radius: 99px;
      background: rgba(8, 28, 58, 0.88);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(125, 211, 252, 0.55);
      color: #e0f2fe;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6), 0 0 18px rgba(56, 189, 248, 0.28);
      transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
    }
    .extra-fab:hover {
      transform: translateY(-2px) scale(1.04);
      border-color: #ffffff;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.75), 0 0 26px rgba(56, 189, 248, 0.6);
    }

    .extra-modal {
      position: fixed;
      inset: 0;
      z-index: 380;
      background: rgba(2, 8, 20, 0.94);
      backdrop-filter: blur(24px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .extra-modal.open {
      display: flex;
      animation: exFade 0.35s ease;
    }
    @keyframes exFade { from { opacity: 0; } to { opacity: 1; } }

    .extra-card {
      width: 100%;
      max-width: 480px;
      padding: 26px 22px;
      border-radius: 28px;
      background: linear-gradient(155deg, rgba(14, 46, 88, 0.96), rgba(4, 15, 34, 0.99));
      border: 1.5px solid rgba(125, 211, 252, 0.65);
      box-shadow: 0 28px 85px rgba(0, 0, 0, 0.9), 0 0 55px rgba(56, 189, 248, 0.35);
      text-align: center;
      position: relative;
    }
    .extra-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid rgba(186, 230, 253, 0.35);
      background: rgba(12, 34, 64, 0.85);
      color: #e0f2fe;
      font-size: 16px;
      cursor: pointer;
      z-index: 5;
    }
    .extra-close:hover { background: rgba(56, 189, 248, 0.35); color: #fff; }

    .extra-badge {
      display: inline-block;
      padding: 5px 14px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #7dd3fc;
      background: rgba(56, 189, 248, 0.16);
      border: 1px solid rgba(125, 211, 252, 0.4);
      margin-bottom: 10px;
    }
    .extra-title {
      font-size: 21px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 8px;
    }
    .extra-desc {
      font-size: 14px;
      line-height: 1.55;
      color: #bae6fd;
      margin-bottom: 14px;
    }

    .cap-textarea {
      width: 100%;
      min-height: 92px;
      padding: 14px;
      border-radius: 18px;
      background: rgba(3, 12, 28, 0.85);
      border: 1.5px solid rgba(125, 211, 252, 0.45);
      color: #ffffff;
      font-size: 14.5px;
      font-family: inherit;
      resize: vertical;
      outline: none;
      margin-bottom: 14px;
    }
    .cap-textarea:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
    }

    .extra-btn {
      width: 100%;
      padding: 13px 20px;
      border-radius: 99px;
      border: 1.5px solid rgba(186, 230, 253, 0.7);
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      color: #ffffff;
      font-size: 14.5px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), 0 0 22px rgba(56, 189, 248, 0.45);
      transition: transform 0.2s, filter 0.2s;
    }
    .extra-btn:hover {
      transform: translateY(-2px);
      filter: brightness(1.1);
    }

    .cap-ticket {
      display: none;
      margin-top: 14px;
      padding: 14px;
      border-radius: 20px;
      background: rgba(5, 20, 44, 0.9);
      border: 1px dashed rgba(125, 211, 252, 0.65);
      text-align: left;
    }
    .cap-ticket.show { display: block; animation: exFade 0.4s ease; }
    .cap-ticket-lbl {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #7dd3fc;
      margin-bottom: 5px;
    }
    .cap-ticket-wish {
      font-size: 14.5px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 6px;
    }
    .cap-ticket-meta {
      font-size: 12px;
      color: #bae6fd;
    }

    .compliment-box {
      padding: 18px;
      border-radius: 20px;
      background: rgba(3, 12, 28, 0.85);
      border: 1px solid rgba(125, 211, 252, 0.45);
      color: #ffffff;
      font-size: 15.5px;
      font-weight: 600;
      line-height: 1.55;
      margin-bottom: 16px;
      min-height: 82px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .constellation-wrap, .love-map-wrap {
      position: relative;
      width: 100%;
      height: 270px;
      border-radius: 22px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 45%, #092b59 0%, #020814 100%);
      border: 1px solid rgba(125, 211, 252, 0.45);
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.8);
      margin-bottom: 12px;
    }
    .constellation-wrap { cursor: pointer; }
    #constellationCanvas, #loveMapCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    .star-memory-toast {
      min-height: 44px;
      padding: 10px 14px;
      border-radius: 14px;
      background: rgba(5, 20, 44, 0.88);
      border: 1px solid rgba(125, 211, 252, 0.35);
      color: #e0f2fe;
      font-size: 13.5px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .map-stats-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }
    .map-stat-box {
      padding: 10px 12px;
      border-radius: 16px;
      background: rgba(5, 20, 44, 0.88);
      border: 1px solid rgba(125, 211, 252, 0.35);
      text-align: center;
    }
    .map-stat-num {
      font-size: 17px;
      font-weight: 900;
      color: #38bdf8;
      text-shadow: 0 0 12px rgba(56, 189, 248, 0.6);
    }
    .map-stat-lbl {
      font-size: 11.5px;
      color: #bae6fd;
      margin-top: 2px;
    }
  `;
  document.head.appendChild(style);
  const COMPLIMENTS = [
    "Настя, ты — самое светлое, что случалось со мной за всю жизнь 💙",
    "Каждый раз, когда вижу твоё сообщение, улыбка появляется сама собой ✨",
    "Ты невероятно красивая, нежная и самая родная девушка на свете 💖",
    "С тобой даже обычные вечера превращаются в самые тёплые воспоминания 🌙",
    "Я безумно горжусь тем, что именно ты рядом со мной 👑",
    "Ты моё вдохновение, моё спокойствие и моё главное счастье ❄️💙",
    "Жду наше лето каждую секунду — просто чтобы обнять тебя и не отпускать ☀️"
  ];

  const dock = document.createElement('div');
  dock.className = 'extras-dock';
  dock.innerHTML = `
    <button class="extra-fab" id="openLoveMapBtn" type="button">🗺️ Карта любви</button>
    <button class="extra-fab" id="openCapsuleBtn" type="button">💌 Капсула лета</button>
    <button class="extra-fab" id="openConstellationBtn" type="button">🌌 Созвездие Насти</button>
    <button class="extra-fab" id="openComplimentBtn" type="button">✨ Тёплые слова</button>
  `;
  document.body.appendChild(dock);

  const capModal = document.createElement('div');
  capModal.className = 'extra-modal';
  capModal.innerHTML = `
    <div class="extra-card">
      <button class="extra-close" id="closeCapModal" type="button">✕</button>
      <div class="extra-badge">Капсула времени • Лето 2027</div>
      <div class="extra-title">Загадай желание на нашу встречу</div>
      <div class="extra-desc">Напиши, что мы сделаем первым делом, когда увидимся вживую. Твоё желание сразу прилетит ко мне на почту 💙</div>
      <textarea class="cap-textarea" id="capInput" placeholder="Например: крепко обняться и гулять до самого утра..."></textarea>
      <button class="extra-btn" id="capSeal" type="button">Запечатать и отправить мне 💌</button>
      <div class="cap-ticket" id="capTicket">
        <div class="cap-ticket-lbl">Билет нашей встречи сохранён ✨</div>
        <div class="cap-ticket-wish" id="capTicketWish"></div>
        <div class="cap-ticket-meta" id="capTicketMeta">Статус: Отправляем письмо...</div>
      </div>
    </div>
  `;
  document.body.appendChild(capModal);

  const compModal = document.createElement('div');
  compModal.className = 'extra-modal';
  compModal.innerHTML = `
    <div class="extra-card">
      <button class="extra-close" id="closeCompModal" type="button">✕</button>
      <div class="extra-badge">Для моей Зайки</div>
      <div class="extra-title">Напоминание о том, как я тебя люблю</div>
      <div class="compliment-box" id="compBox">${COMPLIMENTS[0]}</div>
      <button class="extra-btn" id="nextCompBtn" type="button">Ещё одно тёплое слово ✨</button>
    </div>
  `;
  document.body.appendChild(compModal);

  const capInput = document.getElementById('capInput');
  capInput.addEventListener('keydown', e => e.stopPropagation());

  document.getElementById('openCapsuleBtn').onclick = () => {
    capModal.classList.add('open');
    setTimeout(() => capInput.focus(), 100);
  };
  document.getElementById('closeCapModal').onclick = () => capModal.classList.remove('open');
  capModal.onclick = e => { if (e.target === capModal) capModal.classList.remove('open'); };

  document.getElementById('openComplimentBtn').onclick = () => compModal.classList.add('open');
  document.getElementById('closeCompModal').onclick = () => compModal.classList.remove('open');
  compModal.onclick = e => { if (e.target === compModal) compModal.classList.remove('open'); };

  let compIdx = 1;
  document.getElementById('nextCompBtn').onclick = () => {
    document.getElementById('compBox').textContent = COMPLIMENTS[compIdx % COMPLIMENTS.length];
    compIdx++;
  };

  const capTicket = document.getElementById('capTicket');
  const capTicketWish = document.getElementById('capTicketWish');
  const capTicketMeta = document.getElementById('capTicketMeta');

  function downloadWishFile(wishText) {
    const nowStr = new Date().toLocaleString('ru-RU');
    const content =
      "==========================================\n" +
      "   КАПСУЛА ВРЕМЕНИ • НАША ВСТРЕЧА ЛЕТОМ 2027\n" +
      "==========================================\n\n" +
      "От кого: Настя ❤️\n" +
      "Дата и время: " + nowStr + "\n" +
      "Желание на первую встречу:\n«" + wishText + "»\n\n" +
      "Статус: Обязательно исполнится!\n" +
      "==========================================";

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zhelanie_nasti_leto2027.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById('capSeal').onclick = async () => {
    const val = capInput.value.trim() || 'Крепко обняться и больше никогда не расставаться ❤️';
    capTicketWish.textContent = '«' + val + '»';
    capTicketMeta.textContent = 'Статус: Отправляем желание на почту...';
    capTicket.classList.add('show');
    if (typeof window.launchCustomSalvo === 'function') window.launchCustomSalvo();

    downloadWishFile(val);

    const apiEndpoint = ["https://", "api.", "web3forms.com", "/submit"].join("");
    const formData = new FormData();
    formData.append("access_key", "64da065d-0498-49ee-bf96-8a92251aba03");
    formData.append("subject", "💌 Новое желание Насти из Капсулы Лета 2027!");
    formData.append("name", "Настя ❤️");
    formData.append("message", "Желание Насти на первую встречу:\n«" + val + "»\n\nДата отправки: " + new Date().toLocaleString('ru-RU'));

    try {
      const res = await fetch(apiEndpoint, {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        capTicketMeta.textContent = 'Статус: Желание доставлено тебе на почту ❤️';
      } else {
        capTicketMeta.textContent = 'Ошибка: ' + (data.message || 'проверь ключ');
      }
    } catch (e) {
      capTicketMeta.textContent = 'Ошибка сети (открой сайт по ссылке GitHub)';
    }
  };
  const mapModal = document.createElement('div');
  mapModal.className = 'extra-modal';
  mapModal.innerHTML = `
    <div class="extra-card">
      <button class="extra-close" id="closeMapModal" type="button">✕</button>
      <div class="extra-badge">Ставропольский край • Наш маршрут</div>
      <div class="extra-title">Невинномысск ↔ с. Степное</div>
      <div class="extra-desc">Между нами всего 214 км по прямой, которые исчезнут этим летом ❤️</div>
      <div class="love-map-wrap">
        <canvas id="loveMapCanvas"></canvas>
      </div>
      <div class="map-stats-row">
        <div class="map-stat-box">
          <div class="map-stat-num">214 км</div>
          <div class="map-stat-lbl">По прямой между сердцами</div>
        </div>
        <div class="map-stat-box">
          <div class="map-stat-num">~280 км</div>
          <div class="map-stat-lbl">Путь к тебе на встречу</div>
        </div>
      </div>
      <button class="extra-btn" id="launchFlightBtn" type="button">Запустить маршрут к Насте ✈️💙</button>
    </div>
  `;
  document.body.appendChild(mapModal);

  let mapAnimId = null;
  let flightProgress = 0;
  let isFlying = false;

  function startLoveMapCanvas() {
    const canvas = document.getElementById('loveMapCanvas');
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const p1 = { x: canvas.width * 0.22, y: canvas.height * 0.36, name: 'Невинномысск', sub: 'Я здесь (44.63° с.ш.)' };
    const p2 = { x: canvas.width * 0.78, y: canvas.height * 0.64, name: 'с. Степное', sub: 'Настя ❤️ (44.27° с.ш.)' };
    const ctrl = { x: canvas.width * 0.50, y: canvas.height * 0.16 };

    function getBezierPt(t) {
      const x = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * ctrl.x + t * t * p2.x;
      const y = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * ctrl.y + t * t * p2.y;
      return { x, y };
    }

    function drawMap(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 24; x < canvas.width; x += 36) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 24; y < canvas.height; y += 36) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -now * 0.03;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(ctrl.x, ctrl.y, p2.x, p2.y);
      ctx.stroke();
      ctx.restore();

      if (isFlying || flightProgress > 0) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 16;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        for (let step = 0; step <= flightProgress; step += 0.02) {
          const pt = getBezierPt(step);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        const cur = getBezierPt(flightProgress);
        ctx.font = '20px "Segoe UI Emoji", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✈️', cur.x, cur.y);

        if (isFlying) {
          flightProgress += 0.012;
          if (flightProgress >= 1) {
            flightProgress = 1;
            isFlying = false;
            if (typeof window.launchCustomSalvo === 'function') window.launchCustomSalvo();
          }
        }
        ctx.restore();
      }

      const mid = getBezierPt(0.5);
      ctx.save();
      ctx.fillStyle = 'rgba(4, 18, 42, 0.92)';
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(mid.x - 42, mid.y - 14, 84, 26, 12);
      ctx.fill();
      ctx.stroke();
      ctx.font = '800 11.5px "Segoe UI", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText('214 км 💙', mid.x, mid.y + 3);
      ctx.restore();

      [p1, p2].forEach((pt, idx) => {
        const pulse = 10 + Math.sin(now * 0.006 + idx) * 4;
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = idx === 1 ? '#ffffff' : '#38bdf8';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.font = '800 13.5px "Segoe UI", sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(pt.name, pt.x, pt.y + 24);

        ctx.font = '600 11px "Segoe UI", sans-serif';
        ctx.fillStyle = '#7dd3fc';
        ctx.fillText(pt.sub, pt.x, pt.y + 39);
        ctx.restore();
      });

      mapAnimId = requestAnimationFrame(drawMap);
    }

    if (mapAnimId) cancelAnimationFrame(mapAnimId);
    mapAnimId = requestAnimationFrame(drawMap);
  }

  document.getElementById('openLoveMapBtn').onclick = () => {
    mapModal.classList.add('open');
    setTimeout(startLoveMapCanvas, 60);
  };
  document.getElementById('closeMapModal').onclick = () => mapModal.classList.remove('open');
  mapModal.onclick = e => { if (e.target === mapModal) mapModal.classList.remove('open'); };

  document.getElementById('launchFlightBtn').onclick = () => {
    flightProgress = 0;
    isFlying = true;
  };
  const starModal = document.createElement('div');
  starModal.className = 'extra-modal';
  starModal.innerHTML = `
    <div class="extra-card">
      <button class="extra-close" id="closeStarModal" type="button">✕</button>
      <div class="extra-badge">Наша карта неба ✨</div>
      <div class="extra-title">Созвездие «НАСТЯ»</div>
      <div class="extra-desc">Нажимай по очереди на пульсирующие звёзды (1 → 9), чтобы зажечь наше созвездие ❤️</div>
      <div class="constellation-wrap">
        <canvas id="constellationCanvas"></canvas>
      </div>
      <div class="star-memory-toast" id="starMemoryToast">Нажми на 1-ю сияющую звезду сверху ✨</div>
    </div>
  `;
  document.body.appendChild(starModal);

  const STAR_NODES = [
    { rx: 0.50, ry: 0.34, text: "⭐ Звезда 1: Тот самый случайный заход в Evade" },
    { rx: 0.36, ry: 0.22, text: "⭐ Звезда 2: Первые сообщения и искра с первой минуты" },
    { rx: 0.22, ry: 0.34, text: "⭐ Звезда 3: Всего пара дней — и мы уже пара ❤️" },
    { rx: 0.26, ry: 0.55, text: "⭐ Звезда 4: Наши уютные переписки до глубокой ночи" },
    { rx: 0.50, ry: 0.80, text: "⭐ Звезда 5: Твой голос и смех, которые лечат душу" },
    { rx: 0.74, ry: 0.55, text: "⭐ Звезда 6: 214 км от Невинномысска до Степного — пустяк для любви" },
    { rx: 0.78, ry: 0.34, text: "⭐ Звезда 7: Моя самая красивая и родная Зайка ✨" },
    { rx: 0.64, ry: 0.22, text: "⭐ Звезда 8: Билет к тебе и самые крепкие объятия" },
    { rx: 0.50, ry: 0.50, text: "💖 Созвездие зажжено! Наше лето 2027 и бесконечность впереди!" }
  ];

  let unlockedStars = 0;
  let starAnimId = null;

  function startConstellationCanvas() {
    const canvas = document.getElementById('constellationCanvas');
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const bgStars = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      p: Math.random() * Math.PI * 2
    }));

    function draw(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bgStars.forEach(s => {
        s.p += 0.03;
        ctx.fillStyle = `rgba(186, 230, 253, ${0.25 + Math.sin(s.p) * 0.25})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (unlockedStars > 1) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 16;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        const limit = Math.min(unlockedStars, 8);
        for (let i = 0; i < limit; i++) {
          const nx = STAR_NODES[i].rx * canvas.width;
          const ny = STAR_NODES[i].ry * canvas.height;
          if (i === 0) ctx.moveTo(nx, ny);
          else ctx.lineTo(nx, ny);
        }
        if (unlockedStars >= 8) ctx.closePath();
        ctx.stroke();

        if (unlockedStars === 9) {
          const cx = STAR_NODES[8].rx * canvas.width;
          const cy = STAR_NODES[8].ry * canvas.height;
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
          ctx.lineWidth = 1.2;
          for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(STAR_NODES[i].rx * canvas.width, STAR_NODES[i].ry * canvas.height);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      STAR_NODES.forEach((node, idx) => {
        const nx = node.rx * canvas.width;
        const ny = node.ry * canvas.height;
        const isLit = idx < unlockedStars;
        const isNext = idx === unlockedStars;
        const pulse = isNext ? 1 + Math.sin(now * 0.008) * 0.35 : 1;

        ctx.save();
        if (isLit || isNext) {
          const glow = ctx.createRadialGradient(nx, ny, 2, nx, ny, isLit ? 22 : 28 * pulse);
          glow.addColorStop(0, isLit ? 'rgba(255, 255, 255, 0.9)' : 'rgba(56, 189, 248, 0.85)');
          glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(nx, ny, isLit ? 22 : 28 * pulse, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = isLit ? '#ffffff' : (isNext ? '#7dd3fc' : 'rgba(125, 211, 252, 0.35)');
        ctx.beginPath();
        ctx.arc(nx, ny, (isLit ? 5 : (isNext ? 6 * pulse : 3.5)), 0, Math.PI * 2);
        ctx.fill();

        if (!isLit) {
          ctx.font = '700 10px sans-serif';
          ctx.fillStyle = isNext ? '#ffffff' : 'rgba(186, 230, 253, 0.6)';
          ctx.textAlign = 'center';
          ctx.fillText(String(idx + 1), nx, ny - 10);
        }
        ctx.restore();
      });

      starAnimId = requestAnimationFrame(draw);
    }

    if (starAnimId) cancelAnimationFrame(starAnimId);
    starAnimId = requestAnimationFrame(draw);

    canvas.onclick = e => {
      if (unlockedStars >= STAR_NODES.length) return;
      const r = canvas.getBoundingClientRect();
      const clickX = e.clientX - r.left;
      const clickY = e.clientY - r.top;

      const target = STAR_NODES[unlockedStars];
      const tx = target.rx * canvas.width;
      const ty = target.ry * canvas.height;
      const dist = Math.hypot(clickX - tx, clickY - ty);

      if (dist < 42) {
        document.getElementById('starMemoryToast').textContent = target.text;
        unlockedStars++;
        if (unlockedStars === STAR_NODES.length && typeof window.launchCustomSalvo === 'function') {
          window.launchCustomSalvo();
        }
      }
    };
  }

  document.getElementById('openConstellationBtn').onclick = () => {
    starModal.classList.add('open');
    setTimeout(startConstellationCanvas, 60);
  };
  document.getElementById('closeStarModal').onclick = () => starModal.classList.remove('open');
  starModal.onclick = e => { if (e.target === starModal) starModal.classList.remove('open'); };
})();
