(function() {
  const WEB3FORMS_KEY = "64da065d-0498-49ee-bf96-8a92251aba03";

  const style = document.createElement('style');
  style.textContent = `
    .cursor-spark {
      position: fixed; pointer-events: none; z-index: 9999;
      border-radius: 50%; transform: translate(-50%, -50%);
      animation: sparkFade 0.75s ease-out forwards;
    }
    @keyframes sparkFade {
      0% { opacity: 0.95; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.1); }
    }
    .click-ripple {
      position: fixed; pointer-events: none; z-index: 9998;
      width: 14px; height: 14px; border-radius: 50%;
      border: 2px solid rgba(125, 211, 252, 0.85);
      box-shadow: 0 0 18px rgba(56, 189, 248, 0.7);
      transform: translate(-50%, -50%);
      animation: rippleOut 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes rippleOut {
      0% { width: 12px; height: 12px; opacity: 0.9; }
      100% { width: 140px; height: 140px; opacity: 0; }
    }

    /* Кнопка капсулы в едином ледяном стиле */
    .capsule-fab {
      position: fixed; right: 24px; bottom: 24px; z-index: 90;
      padding: 11px 20px; border-radius: 99px;
      background: linear-gradient(135deg, rgba(12, 36, 68, 0.85), rgba(6, 20, 42, 0.92));
      border: 1px solid rgba(125, 211, 252, 0.48);
      color: #e0f2fe; font-size: 13px; font-weight: 700; letter-spacing: 0.02em; cursor: pointer;
      backdrop-filter: blur(16px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(56, 189, 248, 0.25);
      transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s, opacity 0.8s;
      opacity: 0; pointer-events: none;
    }
    body.ui-visible .capsule-fab { opacity: 1; pointer-events: auto; }
    .capsule-fab:hover {
      transform: translateY(-2px) scale(1.04);
      border-color: #38bdf8;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.7), 0 0 30px rgba(56, 189, 248, 0.6);
    }

    .capsule-overlay {
      position: fixed; inset: 0; z-index: 350;
      background: rgba(2, 8, 19, 0.88); backdrop-filter: blur(22px);
      display: none; align-items: center; justify-content: center; padding: 20px;
    }
    .capsule-overlay.open { display: flex; animation: capIn 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
    @keyframes capIn { from { opacity: 0; transform: translateY(16px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }

    .capsule-card {
      position: relative; max-width: 490px; width: 100%; padding: 36px 30px;
      border-radius: 30px; text-align: center;
      background: linear-gradient(160deg, rgba(11, 29, 56, 0.92), rgba(4, 12, 28, 0.96));
      border: 1px solid rgba(125, 211, 252, 0.38);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.85), 0 0 50px rgba(56, 189, 248, 0.18), inset 0 1px 1px rgba(255, 255, 255, 0.2);
    }
    .capsule-badge {
      display: inline-block; padding: 5px 14px; border-radius: 99px; font-size: 11px;
      font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #7dd3fc;
      background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(125, 211, 252, 0.3); margin-bottom: 12px;
    }
    .capsule-close {
      position: absolute; top: 18px; right: 18px; width: 34px; height: 34px;
      border-radius: 50%; border: 1px solid rgba(186, 230, 253, 0.28);
      background: rgba(15, 35, 65, 0.7); color: #bae6fd; font-size: 15px; cursor: pointer;
      transition: all 0.2s;
    }
    .capsule-close:hover { background: rgba(56, 189, 248, 0.3); color: #fff; }
    .capsule-card h3 { font-size: 25px; font-weight: 800; color: #ffffff; margin-bottom: 8px; }
    .capsule-card p { font-size: 14px; color: #bae6fd; line-height: 1.6; margin-bottom: 18px; }

    .wish-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 16px; }
    .wish-chip {
      padding: 8px 14px; border-radius: 99px; font-size: 12.5px; font-weight: 600; cursor: pointer;
      background: rgba(14, 38, 72, 0.75); border: 1px solid rgba(125, 211, 252, 0.28);
      color: #e0f2fe; transition: all 0.2s;
    }
    .wish-chip:hover { border-color: #38bdf8; background: rgba(56, 189, 248, 0.22); }
    .wish-chip.active {
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      border-color: #ffffff; color: #fff; box-shadow: 0 0 18px rgba(56, 189, 248, 0.55);
    }

    .capsule-input {
      width: 100%; padding: 13px 16px; border-radius: 16px;
      background: rgba(3, 10, 24, 0.85); border: 1px solid rgba(125, 211, 252, 0.35);
      color: #fff; font-size: 14px; outline: none; margin-bottom: 16px; user-select: text;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .capsule-input:focus { border-color: #38bdf8; box-shadow: 0 0 16px rgba(56, 189, 248, 0.3); }

    .capsule-seal-btn {
      width: 100%; padding: 14px; border-radius: 99px; border: 1px solid rgba(186, 230, 253, 0.4);
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      color: #fff; font-size: 15px; font-weight: 700; cursor: pointer;
      box-shadow: 0 8px 28px rgba(56, 189, 248, 0.45); transition: transform 0.2s, box-shadow 0.2s;
    }
    .capsule-seal-btn:hover { transform: translateY(-1px); box-shadow: 0 12px 35px rgba(56, 189, 248, 0.7); }

    /* Стильный посадочный талон на лето */
    .ticket-result {
      display: none; margin-top: 18px; padding: 18px; border-radius: 20px;
      background: linear-gradient(145deg, rgba(14, 42, 78, 0.75), rgba(6, 18, 38, 0.9));
      border: 1px solid rgba(125, 211, 252, 0.45); text-align: left; position: relative;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
    }
    .ticket-result.show { display: block; animation: capIn 0.4s ease; }
    .ticket-top-row {
      display: flex; justify-content: space-between; align-items: center;
      padding-bottom: 10px; margin-bottom: 10px; border-bottom: 1px dashed rgba(125, 211, 252, 0.35);
    }
    .ticket-title { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; color: #7dd3fc; }
    .ticket-code { font-size: 11px; font-weight: 700; color: #bae6fd; background: rgba(56, 189, 248, 0.16); padding: 3px 8px; border-radius: 6px; }
    .ticket-wish { font-size: 15.5px; font-weight: 700; color: #ffffff; margin-bottom: 8px; line-height: 1.45; }
    .ticket-meta { font-size: 12px; color: #7dd3fc; }
  `;
  document.head.appendChild(style);
  let lastSparkTime = 0;
  function spawnCursorSpark(x, y) {
    const now = performance.now();
    if (now - lastSparkTime < 28) return;
    lastSparkTime = now;

    const spark = document.createElement('div');
    spark.className = 'cursor-spark';
    const size = Math.random() * 5 + 3;
    const colors = ['#7dd3fc', '#bae6fd', '#38bdf8', '#ffffff'];
    spark.style.width = size + 'px';
    spark.style.height = size + 'px';
    spark.style.left = x + 'px';
    spark.style.top = y + 'px';
    spark.style.background = colors[Math.floor(Math.random() * colors.length)];
    spark.style.boxShadow = '0 0 10px #38bdf8';
    spark.style.setProperty('--dx', (Math.random() * 34 - 17) + 'px');
    spark.style.setProperty('--dy', (Math.random() * 34 - 10) + 'px');
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 750);
  }

  window.addEventListener('mousemove', e => spawnCursorSpark(e.clientX, e.clientY), { passive: true });
  window.addEventListener('touchmove', e => {
    if (e.touches[0]) spawnCursorSpark(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  window.addEventListener('click', e => {
    if (e.target.closest('button, input, .polaroid-card, .panel-btn')) return;
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  });

  const fab = document.createElement('button');
  fab.className = 'capsule-fab';
  fab.type = 'button';
  fab.textContent = '❄️ Капсула лета 2027';
  document.body.appendChild(fab);

  const overlay = document.createElement('div');
  overlay.className = 'capsule-overlay';
  overlay.innerHTML = `
    <div class="capsule-card">
      <button class="capsule-close" id="capClose" type="button">✕</button>
      <div class="capsule-badge">TIME CAPSULE • SUMMER 2027</div>
      <h3>Капсула нашей встречи ✨</h3>
      <p>Выбери или напиши то, что мы обязательно сделаем первым делом, когда я приеду к тебе этим летом:</p>
      <div class="wish-chips">
        <span class="wish-chip">Крепко обняться на 10 минут ❤️</span>
        <span class="wish-chip">Гулять до самого рассвета 🌅</span>
        <span class="wish-chip">Сделать наше первое фото 📸</span>
        <span class="wish-chip">Держаться за руки весь день 🤝</span>
      </div>
      <input class="capsule-input" id="capInput" type="text" placeholder="Или напиши своё желание на лето..." />
      <button class="capsule-seal-btn" id="capSeal" type="button">Запечатать желание в сердце 💙</button>
      <div class="ticket-result" id="capTicket">
        <div class="ticket-top-row">
          <span class="ticket-title">BOARDING PASS • ЛЕТО 2027</span>
          <span class="ticket-code">NASTYA • VIP</span>
        </div>
        <div class="ticket-wish" id="capTicketWish"></div>
        <div class="ticket-meta" id="capTicketMeta">Статус: Запечатано и отправлено ❤️</div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const capInput = document.getElementById('capInput');
  const capTicket = document.getElementById('capTicket');
  const capTicketWish = document.getElementById('capTicketWish');
  const capTicketMeta = document.getElementById('capTicketMeta');

  fab.onclick = () => overlay.classList.add('open');
  document.getElementById('capClose').onclick = () => overlay.classList.remove('open');
  overlay.onclick = e => { if (e.target === overlay) overlay.classList.remove('open'); };

  overlay.querySelectorAll('.wish-chip').forEach(chip => {
    chip.onclick = () => {
      overlay.querySelectorAll('.wish-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      capInput.value = chip.textContent;
    };
  });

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
    capTicket.classList.add('show');
    if (typeof triggerFireworks === 'function') triggerFireworks();

    downloadWishFile(val);

    const BOT_TOKEN = "8769387686:AAGIGcllvAEGyVHxQEBKr15JaCG0ug5Cnyw";
    const CHAT_ID = "9068073906";
    const text = "💌 Настя открыла Капсулу Лета 2027!\n\nЕё желание на первую встречу:\n«" + val + "» ❤️";

    try {
      const tgUrl = "https://telegram.org" + BOT_TOKEN + "/sendMessage?chat_id=" + CHAT_ID + "&text=" + encodeURIComponent(text);
      const res = await fetch(tgUrl);
      const data = await res.json();
      if (data.ok) {
        capTicketMeta.textContent = 'Статус: Желание доставлено тебе в Telegram ❤️';
      }
    } catch (e) {}

    try {
      await fetch('https://web3forms.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Ответ Насти из Капсулы Лета 2027 ❤️',
          from_name: 'Сайт для Насти',
          message: text
        })
      });
    } catch (e) {}
  };
})();
