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
      gap: 10px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.6s ease;
    }
    body.ui-visible .extras-dock {
      opacity: 1;
      pointer-events: auto;
    }

    .extra-fab {
      padding: 10px 16px;
      border-radius: 99px;
      background: rgba(8, 28, 58, 0.88);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(125, 211, 252, 0.55);
      color: #e0f2fe;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 7px;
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
      background: rgba(2, 8, 20, 0.92);
      backdrop-filter: blur(22px);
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
      max-width: 460px;
      padding: 28px 24px;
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
      margin-bottom: 12px;
    }
    .extra-title {
      font-size: 22px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 10px;
    }
    .extra-desc {
      font-size: 14.5px;
      line-height: 1.6;
      color: #bae6fd;
      margin-bottom: 16px;
    }

    .cap-textarea {
      width: 100%;
      min-height: 96px;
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
      padding: 14px 20px;
      border-radius: 99px;
      border: 1.5px solid rgba(186, 230, 253, 0.7);
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      color: #ffffff;
      font-size: 15px;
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
      margin-top: 16px;
      padding: 16px;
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
      margin-bottom: 6px;
    }
    .cap-ticket-wish {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 8px;
      line-height: 1.5;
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
    <button class="extra-fab" id="openCapsuleBtn" type="button">💌 Капсула лета</button>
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

  document.getElementById('openCapsuleBtn').onclick = () => capModal.classList.add('open');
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

  const capInput = document.getElementById('capInput');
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
        capTicketMeta.textContent = '';
      } else {
        capTicketMeta.textContent = 'Ошибка: ' + (data.message || 'проверь ключ');
      }
    } catch (e) {
      capTicketMeta.textContent = 'Ошибка сети (проверь интернет или открой сайт по ссылке GitHub)';
    }
  };
})();
