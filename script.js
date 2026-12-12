const CUSTOM_ICONS = {
  snowflake: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 6v52M6 32h52M13.6 13.6l36.8 36.8M50.4 13.6L13.6 50.4" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/><path d="M26 12l6 6 6-6M26 52l6-6 6 6M12 26l6 6-6 6M52 26l-6 6 6 6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  game: `<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="18" width="48" height="28" rx="14" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/><path d="M22 27v10M17 32h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="29" r="2.5" fill="#fff"/><circle cx="47" cy="34" r="2.5" fill="#7dd3fc"/></svg>`,
  spark: `<svg viewBox="0 0 64 64" fill="none"><path d="M35 6L14 36h16l-3 22 23-30H34l1-22z" fill="#7dd3fc" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  night: `<svg viewBox="0 0 64 64" fill="none"><path d="M44 42A18 18 0 0 1 22 20a18 18 0 1 0 22 22z" fill="#bae6fd"/><path d="M44 14l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4z" fill="#fff"/></svg>`,
  voice: `<svg viewBox="0 0 64 64" fill="none"><rect x="24" y="10" width="16" height="28" rx="8" fill="#38bdf8" stroke="#fff" stroke-width="2"/><path d="M16 30a16 16 0 0 0 32 0M32 46v8M24 54h16" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/></svg>`,
  smile: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" fill="#0369a1" stroke="#7dd3fc" stroke-width="2.5"/><path d="M22 36c2.5 5 6.5 7 10 7s7.5-2 10-7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="25" r="2.5" fill="#fff"/><circle cx="40" cy="25" r="2.5" fill="#fff"/></svg>`,
  globe: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" fill="#0369a1" stroke="#bae6fd" stroke-width="2"/><ellipse cx="32" cy="32" rx="9" ry="20" stroke="#bae6fd" stroke-width="1.8"/><path d="M13 32h38" stroke="#bae6fd" stroke-width="1.8"/><circle cx="24" cy="25" r="3" fill="#fff"/><circle cx="41" cy="38" r="3" fill="#7dd3fc"/></svg>`,
  shield: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 8L12 16v15c0 13.5 8.5 25.5 20 29 11.5-3.5 20-15.5 20-29V16L32 8z" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/><path d="M32 41s-8-5.5-8-10.8a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.3-8 10.8-8 10.8z" fill="#e0f2fe"/></svg>`,
  star: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 8l7.2 14.6 16.1 2.3-11.6 11.3 2.7 16L32 44.7 17.6 52.2l2.7-16L8.7 24.9l16.1-2.3L32 8z" fill="#7dd3fc" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`,
  thought: `<svg viewBox="0 0 64 64" fill="none"><path d="M20 42h24a10 10 0 0 0 2-19.8A13 13 0 0 0 21 19a11 11 0 0 0-1 23z" fill="#7dd3fc"/><path d="M32 35s-6-4.2-6-8.2a3.5 3.5 0 0 1 6-2.3 3.5 3.5 0 0 1 6 2.3c0 4-6 8.2-6 8.2z" fill="#fff"/></svg>`,
  summer: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="13" fill="#38bdf8"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M49 15l-4 4M19 45l-4 4" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/></svg>`,
  plane: `<svg viewBox="0 0 64 64" fill="none"><path d="M54 14L10 31l16 6 6 16 22-39z" fill="#38bdf8" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M26 37l28-23" stroke="#fff" stroke-width="2"/></svg>`,
  hug: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 50C32 50 12 37 12 23a11 11 0 0 1 20-6.3A11 11 0 0 1 52 23c0 14-20 27-20 27z" fill="#38bdf8"/><path d="M22 28c3 4 7 6 10 6s7-2 10-6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  gift: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="26" width="40" height="28" rx="6" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/><rect x="8" y="18" width="48" height="10" rx="4" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/><path d="M32 18v36" stroke="#e0f2fe" stroke-width="4"/></svg>`,
  letter: `<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="16" width="44" height="32" rx="6" fill="#0369a1" stroke="#bae6fd" stroke-width="2"/><path d="M12 20l20 15 20-15" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  crown: `<svg viewBox="0 0 64 64" fill="none"><path d="M12 44l4-22 16 11 16-11 4 22H12z" fill="#7dd3fc" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="17" r="3" fill="#e0f2fe"/></svg>`,
  pulse: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 52C32 52 10 38 10 23a12 12 0 0 1 22-6.8A12 12 0 0 1 54 23c0 15-22 29-22 29z" fill="#0284c7"/><path d="M17 31h7l4-8 6 16 4-8h9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  finalHeart: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 54C32 54 9 39 9 22.5A12.5 12.5 0 0 1 32 15a12.5 12.5 0 0 1 23 7.5C55 39 32 54 32 54z" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/></svg>`
};

const LOVE_REASONS = [
  "За твой невероятно тёплый смех, от которого сразу становится светло на душе.",
  "За то, что с тобой можно быть самим собой без масок и лишних слов.",
  "За твою искренность, доброту и то, как ты умеешь поддерживать.",
  "За наши ночные переписки, после которых засыпаешь с улыбкой.",
  "За то, что даже за сотни километров ты ближе всех на свете.",
  "За твою нежность и заботу, которые чувствуются в каждом твоём слове.",
  "За то, что рядом с тобой хочется становиться лучше каждый день.",
  "За то, что ты просто есть в моей жизни — самая родная и любимая."
];

const SLIDES = [
  { tag: "Глава 01 • Вступление", icon: CUSTOM_ICONS.snowflake, title: "Настя, я сохранил здесь всё, что чувствую к тебе", text: "Я создал эту страницу специально для тебя. Здесь <b>26 глав</b> о том, как ты стала моим миром. Не торопись — читай медленно и <b>листай вниз</b>.", caption: "Самая особенная история начинается прямо сейчас ✨ #настя" },
  { tag: "Глава 02 • Наша встреча", icon: CUSTOM_ICONS.game, title: "Обычный заход в Evade...", text: "Никто не знал, что обычная игра в <b>Roblox</b> перевернёт всё. Среди десятков людей я встретил именно тебя — и этот момент стал самой счастливой случайностью в моей жизни.", caption: "Та самая игра, после которой всё изменилось навсегда 🎮❤️" },
  { tag: "Глава 03 • Искра", icon: CUSTOM_ICONS.spark, title: "Всего пара дней — и мы вместе", text: "Нам не понадобились месяцы, чтобы понять друг друга. Буквально <b>спустя пару дней</b> после знакомства мы уже начали встречаться — настолько сильно нас потянуло друг к другу.", caption: "Когда сердца узнают друг друга с первой минуты ⚡🤍" },
  { tag: "Глава 04 • Твоя аура", icon: CUSTOM_ICONS.star, title: "Ты не похожа ни на кого", text: "В тебе есть удивительная лёгкость и свет, который притягивает с первой секунды. Рядом с тобой даже самый пасмурный день становится тёплым и спокойным.", caption: "Ты — моё главное чудо в этом мире ✨💖" },
  { tag: "Глава 05 • Наши вечера", icon: CUSTOM_ICONS.night, title: "Переписки до самой ночи", text: "Обожаю наши разговоры обо всём на свете. С тобой время летит незаметно: кажется, только написали «привет», а за окном уже глубокая ночь.", caption: "Самые уютные вечера — когда на экране твоё имя 🌃💬" },
  { tag: "Глава 06 • Твой голос", icon: CUSTOM_ICONS.voice, title: "Самый родной звук", text: "Каждое твоё голосовое или звонок — как глоток свежего воздуха. Твой голос мгновенно успокаивает и делает любой день по-настоящему светлым.", caption: "Готов слушать тебя бесконечно 🎧✨" },
  { tag: "Глава 07 • Твоя улыбка", icon: CUSTOM_ICONS.smile, title: "То, ради чего хочется стараться", text: "Когда я знаю, что ты улыбаешься, у меня внутри всё расцветает. Мне хочется радовать тебя снова и снова — просто так, без всякого повода.", caption: "Твоя улыбка — моё главное вдохновение 😊✨" },
  { tag: "Глава 08 • Почему я люблю тебя", icon: CUSTOM_ICONS.star, title: "Нажми, чтобы открыть причину", text: "У меня есть миллион причин любить тебя. Нажимай на кнопку ниже — я собрал для тебя 8 самых главных.", interactive: "reasons", caption: "И это только малая часть того, за что я тебя обожаю 💫❤️" },
  { tag: "Глава 09 • Маленькие детали", icon: CUSTOM_ICONS.snowflake, title: "Я замечаю в тебе всё", text: "Твои привычки, то, как ты шутишь, как переживаешь и как радуешься мелочам. Именно из этих деталей складывается человек, которого я люблю больше жизни.", caption: "Влюблён в каждую черточку твоего характера ❄️🤍" },
  { tag: "Глава 10 • Сильнее километров", icon: CUSTOM_ICONS.globe, title: "Расстояние — это всего лишь цифры", text: "Мы ещё ни разу не виделись вживую, но ты для меня ближе и дороже всех вокруг. Километры могут разделять города, но они бессильны перед тем, что между нами.", caption: "Любовь не измеряется километрами 🌍❤️" },
  { tag: "Глава 11 • Верность и доверие", icon: CUSTOM_ICONS.shield, title: "Я всегда на твоей стороне", text: "Что бы ни случилось, знай: у тебя есть человек, который всегда выслушает, поддержит и защитит. Я очень дорожу твоим доверием и берегу тебя в своём сердце.", caption: "Всегда рядом, даже когда далеко 🛡️🤍" },
  { tag: "Глава 12 • Когда я скучаю", icon: CUSTOM_ICONS.thought, title: "Ты в моих мыслях каждую минуту", text: "Чем бы я ни был занят днём, я всё равно возвращаюсь мыслями к тебе. Мне так не хватает тебя рядом — просто взять за руку и никуда не отпускать.", caption: "Скучаю по тебе сильнее, чем можно описать словами ☁️💓" },

  { tag: "Глава 13 • Маленький зимний интерактив", icon: CUSTOM_ICONS.gift, title: "Поймай 5 волшебных сердец", text: "Пока мы ждём нашей встречи, поймай 5 сияющих сердечек — каждое из них хранит моё тепло для тебя.", interactive: "game", caption: "Собери все частички моей любви ❄️💖" },
  { tag: "Глава 14 • Моя гордость", icon: CUSTOM_ICONS.crown, title: "Ты самая лучшая", text: "Я искренне горжусь тем, что именно ты моя девушка. В тебе сочетаются красота, ум и невероятно доброе сердце — ты настоящая редкость.", caption: "Моя королева и моё главное счастье 👑✨" },
  { tag: "Глава 15 • Тайное письмо", icon: CUSTOM_ICONS.letter, title: "Открой конверт внутри меня", text: "Я оставил здесь пару строчек, которые написал от всего сердца. Нажми на кнопку, чтобы прочитать:", interactive: "letter", caption: "Слова, написанные только для твоих глаз 💌✨" },
  { tag: "Глава 16 • Наши мечты", icon: CUSTOM_ICONS.spark, title: "Сколько всего у нас впереди", text: "Наши первые прогулки, совместные фото, смех до слёз и вечера рядом без всяких экранов. Я уже живу предвкушением всего, что мы создадим вместе.", caption: "Наши лучшие воспоминания ещё впереди 🌟❤️" },
  { tag: "Глава 17 • Обратный отсчёт", icon: CUSTOM_ICONS.summer, title: "До нашего лета остаётся...", text: "Каждый день приближает нас к моменту, когда расстояние исчезнет навсегда. Смотри, как тикает время до лета:", interactive: "countdown", caption: "Считаю каждую секунду до нашей встречи ⏳☀️" },
  { tag: "Глава 18 • Билет к тебе", icon: CUSTOM_ICONS.plane, title: "Когда я приеду к тебе летом", text: "Я представляю этот миг каждый день: больше никаких километров. Я просто подойду к тебе, посмотрю в твои глаза и крепко-крепко обниму.", caption: "Самый долгожданный день в моей жизни ✈️❤️‍🔥" },
  { tag: "Глава 19 • Первые объятия", icon: CUSTOM_ICONS.hug, title: "Миг, когда мир остановится", text: "В ту секунду, когда я впервые обниму тебя по-настоящему, все месяцы ожидания сразу окупятся. Я не захочу отпускать тебя ни на минуту.", caption: "Самые крепкие объятия ждут тебя летом ❤️✨" },
  { tag: "Глава 20 • Ты меня изменила", icon: CUSTOM_ICONS.star, title: "С тобой я стал другим", text: "Ты научила меня любить по-настоящему, ждать, ценить каждое мгновение и верить в лучшее. Рядом с тобой я чувствую себя по-настоящему живым.", caption: "Спасибо, что делаешь меня счастливым каждый день 🌅🤍" },
  { tag: "Глава 21 • Моя тихая гавань", icon: CUSTOM_ICONS.shield, title: "С тобой спокойно душе", text: "В этом шумном и сложном мире именно ты стала моим домом. Местом, куда всегда хочется возвращаться и где тебя всегда ждут.", caption: "Мой дом там, где ты 🏡❤️" },
  { tag: "Глава 22 • Навсегда рядом", icon: CUSTOM_ICONS.globe, title: "Никаких сомнений", text: "Я хочу пройти с тобой через все времена года — от этой зимы до нашего тёплого лета и ещё много-много лет вперёд.", caption: "Выбираю тебя сегодня, завтра и всегда ♾️✨" },
  { tag: "Глава 23 • Наши моменты", icon: CUSTOM_ICONS.spark, title: "Каждое сообщение на вес золота", text: "Я перечитываю наши переписки и каждый раз улыбаюсь, как в первый день. Даже самые обычные слова от тебя согревают сильнее всего на свете.", caption: "Храню в сердце каждый наш разговор ✨💙 #нашимоменты #настя" },
  { tag: "Глава 24 • Перед главным", icon: CUSTOM_ICONS.pulse, title: "Сделай глубокий вдох...", text: "Мы прошли 24 главы нашей истории, но впереди тебя ждёт секретная вкладка и самое главное признание. Листай дальше...", caption: "Осталось всего два шага... 👇💓" },
  { tag: "Глава 25 • Секретный альбом", icon: CUSTOM_ICONS.star, title: "Самая красивая девушка в мире", text: "Я не мог не добавить сюда ту, ради кого создано всё это. Нажми на секретную вкладку ниже, чтобы открыть фото и видео:", interactive: "gallery", caption: "Каждое твоё фото и видео — моё любимое ❤️✨" },
  { tag: "Финал • Навсегда твоё", icon: CUSTOM_ICONS.finalHeart, title: "НАСТЯ, Я ТЕБЯ ЛЮБЛЮ!", text: "Всем сердцем, искренне и по-настоящему. Я обязательно приеду к тебе этим летом и сделаю тебя самой счастливой. Обещаю.", caption: "Твой любимый парень ❤️ #люблютебя #настя #лето2027", final: true }
];

const startScreen = document.getElementById('startScreen');
const holoScreen = document.getElementById('holoScreen');
const holoStep = document.getElementById('holoStep');
const holoCaption = document.getElementById('holoCaption');
const btnOpen = document.getElementById('btnOpen');
const viewport = document.getElementById('viewport');
const track = document.getElementById('track');
const progressBar = document.getElementById('progressBar');
const chapterDots = document.getElementById('chapterDots');
const slideCounter = document.getElementById('slideCounter');

let currentIndex = 0;
let isAnimating = false;
let canScroll = false;
let reasonIdx = 0;
let caughtCount = 0;

SLIDES.forEach((s, i) => {
  const bar = document.createElement('div');
  bar.className = 'prog-item' + (i === 0 ? ' active' : '');
  bar.innerHTML = '<div class="prog-fill"></div>';
  bar.onclick = () => moveToSlide(i);
  progressBar.appendChild(bar);

  const dot = document.createElement('div');
  dot.className = 'dot-btn' + (i === 0 ? ' active' : '');
  dot.onclick = () => moveToSlide(i);
  chapterDots.appendChild(dot);

  const slide = document.createElement('div');
  slide.className = `slide bg-${i}` + (i === 0 ? ' current' : '');

  let extraBlock = '';
  if (s.interactive === 'reasons') {
    extraBlock = `<button class="reason-pill-btn" id="btnReason" type="button">Открыть причину ✨</button><div class="reason-output" id="reasonOutput"></div>`;
  } else if (s.interactive === 'letter') {
    extraBlock = `<button class="reason-pill-btn" id="btnLetter" type="button">Распечатать письмо 💌</button><div class="letter-box" id="letterBox">«Настя, спасибо тебе за то, что однажды зашла в ту самую игру и осталась в моём сердце навсегда. Я очень дорожу тобой, скучаю каждую минуту и сделаю всё, чтобы этим летом увидеть твою счастливую улыбку вживую.»</div>`;
  } else if (s.interactive === 'game') {
    extraBlock = `
      <div class="interactive-box">
        <div class="game-status" id="gameStatus">Поймано: 0 / 5 ❤️ (нажимай на сияющее сердце)</div>
        <div class="mini-game-area" id="miniGameArea">
          <div class="catch-target" id="catchTarget" style="left: 44%; top: 38%;">
            <svg viewBox="0 0 64 64" fill="none"><path d="M32 54C32 54 9 39 9 22.5A12.5 12.5 0 0 1 32 15a12.5 12.5 0 0 1 23 7.5C55 39 32 54 32 54z" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/></svg>
          </div>
        </div>
      </div>`;
  } else if (s.interactive === 'countdown') {
    extraBlock = `
      <div class="interactive-box">
        <div class="countdown-grid">
          <div class="cd-item"><span class="cd-num" id="cdDays">00</span><span class="cd-lbl">Дней</span></div>
          <div class="cd-item"><span class="cd-num" id="cdHours">00</span><span class="cd-lbl">Часов</span></div>
          <div class="cd-item"><span class="cd-num" id="cdMins">00</span><span class="cd-lbl">Минут</span></div>
          <div class="cd-item"><span class="cd-num" id="cdSecs">00</span><span class="cd-lbl">Секунд</span></div>
        </div>
      </div>`;
  } else if (s.interactive === 'gallery') {
    extraBlock = `
      <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:12px;">
        <button class="gallery-trigger-btn" id="btnOpenGallery" type="button" style="margin-top:0;">Открыть секретные фото 📸✨</button>
        <button class="gallery-trigger-btn" id="btnOpenSecretVideo" type="button" style="margin-top:0; background:linear-gradient(135deg,#0284c7,#38bdf8); border-color:#ffffff; color:#ffffff; box-shadow:0 0 24px rgba(56,189,248,0.55);">🎬 Секретное видео</button>
      </div>
      <div class="polaroid-grid" id="polaroidGrid">
        <div class="polaroid-card" data-src="foto.png" data-cap="Самая нежная ❤️"><img src="foto.png" alt="Настя 1" /><div class="polaroid-label">Моё чудо ❤️</div></div>
        <div class="polaroid-card" data-src="foto1.jpg" data-cap="Твоя улыбка сводит с ума ✨"><img src="foto1.jpg" alt="Настя 2" /><div class="polaroid-label">Невероятная ✨</div></div>
        <div class="polaroid-card" data-src="foto2.png" data-cap="Самая красивая на свете 💖"><img src="foto2.png" alt="Настя 3" /><div class="polaroid-label">Любимая 💖</div></div>
        <div class="polaroid-card" data-src="foto3.jpg" data-cap="Девушка, которая украла моё сердце навсегда ❤️"><img src="foto3.jpg" alt="Настя 4" /><div class="polaroid-label">В моём сердце ❤️</div></div>
      </div>`;
  } else if (s.final) {
    extraBlock = `
      <div class="final-group">
        <button class="btn-firework" id="btnFirework" type="button">Запустить салют любви ❤️</button>
        <button class="btn-promise" id="btnPromise" type="button">Жду тебя летом 🤝❤️</button>
      </div>`;
  }

  slide.innerHTML = `
    <div class="card-glass">
      <div class="chapter-badge">${s.tag}</div>
      <div class="custom-icon-wrap">${s.icon}</div>
      <h1 class="${s.final ? 'final-h1' : ''}">${s.title}</h1>
      <p>${s.text}</p>
      ${extraBlock}
    </div>
    <div class="bottom-info">
      <div class="author-row">@от_любимого_парня <span class="verified-dot">✓</span></div>
      <div class="caption-row">${s.caption}</div>
    </div>`;
  track.appendChild(slide);
});

const allSlides = document.querySelectorAll('.slide');
const allBars = document.querySelectorAll('.prog-item');
const allDots = document.querySelectorAll('.dot-btn');

const btnReason = document.getElementById('btnReason');
const reasonOutput = document.getElementById('reasonOutput');
if (btnReason) {
  btnReason.onclick = () => {
    reasonOutput.textContent = LOVE_REASONS[reasonIdx % LOVE_REASONS.length];
    reasonIdx++;
    btnReason.textContent = `Следующая причина (${Math.min(reasonIdx, LOVE_REASONS.length)}/${LOVE_REASONS.length}) ✨`;
  };
}

const btnLetter = document.getElementById('btnLetter');
const letterBox = document.getElementById('letterBox');
if (btnLetter) {
  btnLetter.onclick = () => {
    letterBox.classList.toggle('open');
    btnLetter.textContent = letterBox.classList.contains('open') ? 'Свернуть письмо 💌' : 'Распечатать письмо 💌';
  };
}

const btnOpenGallery = document.getElementById('btnOpenGallery');
const polaroidGrid = document.getElementById('polaroidGrid');
const photoModal = document.getElementById('photoModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const closePhotoModal = document.getElementById('closePhotoModal');

if (btnOpenGallery && polaroidGrid) {
  btnOpenGallery.onclick = () => {
    polaroidGrid.classList.toggle('open');
    const isOpen = polaroidGrid.classList.contains('open');
    btnOpenGallery.textContent = isOpen ? 'Свернуть фото (нажми на фото, чтобы увеличить) 🔍' : 'Открыть секретные фото 📸✨';
    if (isOpen) triggerFireworks();
  };
}

document.querySelectorAll('.polaroid-card').forEach(card => {
  card.onclick = () => {
    modalImg.src = card.dataset.src;
    modalCaption.textContent = card.dataset.cap;
    photoModal.classList.add('show');
  };
});

if (closePhotoModal) closePhotoModal.onclick = () => photoModal.classList.remove('show');
if (photoModal) photoModal.onclick = e => { if (e.target === photoModal) photoModal.classList.remove('show'); };

const btnOpenSecretVideo = document.getElementById('btnOpenSecretVideo');
if (btnOpenSecretVideo) {
  const videoModal = document.createElement('div');
  videoModal.id = 'secretVideoModal';
  videoModal.style.cssText = 'position:fixed;inset:0;z-index:450;background:rgba(2,8,20,0.94);backdrop-filter:blur(22px);display:none;flex-direction:column;align-items:center;justify-content:center;padding:20px;';
  videoModal.innerHTML = `
    <button id="closeVideoModal" type="button" style="position:fixed;top:22px;right:26px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(186,230,253,0.4);background:rgba(12,34,64,0.9);color:#fff;font-size:18px;cursor:pointer;z-index:10;">✕</button>
    <div style="font-size:12px;font-weight:800;letter-spacing:0.15em;text-transform:uppercase;color:#7dd3fc;margin-bottom:12px;">СЕКРЕТНОЕ ВИДЕО ДЛЯ ТЕБЯ 💙</div>
    <video id="secretVideoPlayer" src="video.mp4" controls playsinline style="max-width:92vw;max-height:74vh;border-radius:22px;border:1.5px solid rgba(125,211,252,0.65);box-shadow:0 25px 80px rgba(0,0,0,0.9),0 0 45px rgba(56,189,248,0.4);background:#000;"></video>
  `;
  document.body.appendChild(videoModal);

  const vPlayer = document.getElementById('secretVideoPlayer');
  let wasMusicPlaying = false;

  const stopBgMusicForVideo = () => {
    if (customAudio && !customAudio.paused) customAudio.pause();
    if (mTimer) {
      clearInterval(mTimer);
      mTimer = null;
    }
    if (actx && actx.state === 'running') actx.suspend().catch(() => {});
    btnSound.textContent = '🔇';
  };

  const resumeBgMusicAfterVideo = () => {
    if (!wasMusicPlaying) return;
    musicOn = true;
    btnSound.textContent = '🔊';
    if (hasCustomFile && customAudio) {
      customAudio.play().catch(() => {});
    } else if (actx) {
      actx.resume().catch(() => {});
      if (!mTimer) {
        stepTrack();
        mTimer = setInterval(stepTrack, 500);
      }
    }
  };

  const closeVideo = () => {
    vPlayer.pause();
    videoModal.style.display = 'none';
    resumeBgMusicAfterVideo();
  };

  btnOpenSecretVideo.onclick = () => {
    wasMusicPlaying = musicOn;
    stopBgMusicForVideo();
    videoModal.style.display = 'flex';
    vPlayer.currentTime = 0;
    vPlayer.play().catch(() => {});
  };

  vPlayer.addEventListener('play', stopBgMusicForVideo);
  document.getElementById('closeVideoModal').onclick = closeVideo;
  videoModal.onclick = e => { if (e.target === videoModal) closeVideo(); };
}

const catchTarget = document.getElementById('catchTarget');
const gameStatus = document.getElementById('gameStatus');
if (catchTarget) {
  catchTarget.onclick = e => {
    spawnPop(e.clientX, e.clientY);
    caughtCount++;
    if (caughtCount >= 5) {
      catchTarget.style.display = 'none';
      gameStatus.innerHTML = 'Ты собрала все 5 сердец! Моё сердце полностью твоё ❤️✨';
      triggerFireworks();
    } else {
      gameStatus.textContent = `Поймано: ${caughtCount} / 5 ❤️ (лови ещё!)`;
      catchTarget.style.left = (10 + Math.random() * 75) + '%';
      catchTarget.style.top = (12 + Math.random() * 64) + '%';
    }
  };
}

function updateSummerCountdown() {
  const target = new Date('2027-06-01T00:00:00');
  const diff = Math.max(0, target - new Date());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const elD = document.getElementById('cdDays');
  if (elD) {
    elD.textContent = String(d).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
  }
}
setInterval(updateSummerCountdown, 1000);
updateSummerCountdown();

function moveToSlide(next) {
  if (!canScroll || next < 0 || next >= SLIDES.length || isAnimating) return;
  isAnimating = true;
  currentIndex = next;
  track.style.transform = `translateY(-${currentIndex * 100}vh)`;

  allSlides.forEach((el, i) => {
    el.classList.toggle('current', i === currentIndex);
    if (i === currentIndex) el.classList.add('revealed');
  });
  allBars.forEach((el, i) => el.classList.toggle('active', i <= currentIndex));
  allDots.forEach((el, i) => el.classList.toggle('active', i === currentIndex));

  slideCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(SLIDES.length).padStart(2, '0')}`;

  if (SLIDES[currentIndex].final) setTimeout(triggerFireworks, 350);
  setTimeout(() => { isAnimating = false; }, 600);
}

document.getElementById('btnPrev').onclick = () => moveToSlide(currentIndex - 1);
document.getElementById('btnNext').onclick = () => moveToSlide(currentIndex + 1);

btnOpen.onclick = function() {
  const elem = document.documentElement;
  if (elem.requestFullscreen) elem.requestFullscreen().catch(() => {});
  else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();

  startScreen.classList.add('hide');
  holoScreen.classList.add('show');
  playBackgroundMusic();
  startWinterHologramShow();
};

function startWinterHologramShow() {
  const canvas = document.getElementById('holoCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const minDim = Math.min(canvas.width, canvas.height);

  const snowLayers = [
    { count: 95, rMin: 0.8, rMax: 1.6, vyMin: 0.6, vyMax: 1.2, alpha: 0.35, blur: 0 },
    { count: 70, rMin: 1.8, rMax: 3.0, vyMin: 1.3, vyMax: 2.2, alpha: 0.65, blur: 4 },
    { count: 35, rMin: 3.2, rMax: 5.2, vyMin: 2.2, vyMax: 3.5, alpha: 0.9, blur: 10 }
  ];

  const allSnow = [];
  snowLayers.forEach((layer, lIdx) => {
    for (let i = 0; i < layer.count; i++) {
      allSnow.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: layer.rMin + Math.random() * (layer.rMax - layer.rMin),
        vy: layer.vyMin + Math.random() * (layer.vyMax - layer.vyMin),
        swayAmp: 0.5 + Math.random() * 1.2,
        swayFreq: 0.015 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
        alpha: layer.alpha,
        blur: layer.blur,
        isDetailed: lIdx === 2 && i % 2 === 0,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.02
      });
    }
  });

  const heartSparks = Array.from({ length: 40 }, () => ({
    angle: Math.random() * Math.PI * 2,
    dist: minDim * 0.12 + Math.random() * minDim * 0.18,
    speed: 0.004 + Math.random() * 0.006,
    r: Math.random() * 2.2 + 0.8,
    alpha: Math.random() * 0.8 + 0.2
  }));

  function drawSnowflakeCrystal(x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(-r * 1.4, 0);
      ctx.lineTo(r * 1.4, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGlowingIceHeart(dt, alpha, scaleMult) {
    const beat = 1 + Math.sin(dt * 0.0065) * 0.045;
    const scale = (minDim / 44) * beat * scaleMult;

    ctx.save();
    ctx.translate(cx, cy - 28);
    ctx.globalAlpha = alpha;

    const halo = ctx.createRadialGradient(0, 0, 5, 0, 0, scale * 18);
    halo.addColorStop(0, 'rgba(56, 189, 248, 0.38)');
    halo.addColorStop(0.6, 'rgba(14, 165, 233, 0.12)');
    halo.addColorStop(1, 'rgba(2, 10, 26, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, scale * 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 28;
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const t = (i / 180) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3) * scale;
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scale;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    const fillGrad = ctx.createLinearGradient(0, -scale * 14, 0, scale * 14);
    fillGrad.addColorStop(0, 'rgba(186, 230, 253, 0.22)');
    fillGrad.addColorStop(1, 'rgba(2, 132, 199, 0.08)');
    ctx.fillStyle = fillGrad;
    ctx.fill();

    ctx.shadowBlur = 10;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  let startTime = null;
  let transitionStarted = false;
  const SHOW_DURATION = 11500;

  holoScreen.style.transition = 'opacity 1.35s ease, transform 1.35s cubic-bezier(0.22, 1, 0.36, 1)';

  function render(now) {
    if (!startTime) startTime = now;
    const dt = now - startTime;

    const sky = ctx.createRadialGradient(cx, cy * 0.75, 20, cx, cy, Math.max(canvas.width, canvas.height) * 0.9);
    sky.addColorStop(0, '#0d3b75');
    sky.addColorStop(0.5, '#061c3d');
    sky.addColorStop(1, '#020814');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    const aurora = ctx.createLinearGradient(0, 0, canvas.width, canvas.height * 0.45);
    aurora.addColorStop(0, 'rgba(56, 189, 248, 0)');
    aurora.addColorStop(0.5, 'rgba(125, 211, 252, 0.13)');
    aurora.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = aurora;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= canvas.width; x += 50) {
      const y = canvas.height * 0.25 + Math.sin(x * 0.0025 + dt * 0.001) * 45;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(canvas.width, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const wind = Math.sin(dt * 0.0005) * 0.6;
    allSnow.forEach(f => {
      f.phase += f.swayFreq;
      f.rot += f.vRot;
      f.y += f.vy;
      f.x += Math.sin(f.phase) * f.swayAmp + wind;

      if (f.y > canvas.height + 10) {
        f.y = -10;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 10) f.x = -10;
      if (f.x < -10) f.x = canvas.width + 10;

      if (f.isDetailed) {
        drawSnowflakeCrystal(f.x, f.y, f.r, f.rot, f.alpha);
      } else {
        ctx.save();
        ctx.fillStyle = `rgba(224, 242, 254, ${f.alpha})`;
        if (f.blur > 0) {
          ctx.shadowColor = '#7dd3fc';
          ctx.shadowBlur = f.blur;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    if (dt < 6200) {
      holoStep.textContent = 'Зимняя история любви';
      holoCaption.textContent = 'Среди миллионов звёзд и снегопадов я нашёл тебя...';

      const fadeIn = Math.min(1, dt / 1400);
      const fadeOut = dt > 5200 ? Math.max(0, 1 - (dt - 5200) / 1000) : 1;
      const alpha = fadeIn * fadeOut;

      drawGlowingIceHeart(dt, alpha, 0.9 + fadeIn * 0.1);

      ctx.save();
      ctx.globalAlpha = alpha;
      heartSparks.forEach(s => {
        s.angle += s.speed;
        const sx = cx + Math.cos(s.angle) * s.dist;
        const sy = (cy - 28) + Math.sin(s.angle) * (s.dist * 0.85);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    } else {
      holoStep.textContent = 'Для самой родной';
      holoCaption.textContent = '26 глав моей любви к тебе — открываю наш мир 💙';

      const local = dt - 6200;
      const alpha = Math.min(1, local / 1300);
      const scalePop = 0.92 + Math.min(0.08, (local / 1300) * 0.08);

      ctx.save();
      ctx.translate(cx, cy - 22);
      ctx.scale(scalePop, scalePop);
      ctx.globalAlpha = alpha;

      const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, minDim * 0.42);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, minDim * 0.42, 0, Math.PI * 2);
      ctx.fill();

      const fontSize = Math.min(84, Math.floor(canvas.width / 7.2));
      ctx.font = `900 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 30;
      ctx.fillStyle = '#ffffff';
      ctx.fillText('МОЯ ЗАЙКА', 0, -12);

      const subSize = Math.min(20, Math.floor(canvas.width / 24));
      ctx.shadowBlur = 14;
      ctx.font = `600 ${subSize}px "Segoe UI", system-ui, sans-serif`;
      ctx.fillStyle = '#bae6fd';
      ctx.fillText('Настя, этот мир создан только для тебя ✨', 0, fontSize * 0.72);
      ctx.restore();
    }

    if (dt >= SHOW_DURATION && !transitionStarted) {
      transitionStarted = true;
      document.body.classList.add('ui-visible');
      allSlides[0].classList.add('revealed');
      canScroll = true;
      enterMainMusicMode();

      holoScreen.style.opacity = '0';
      holoScreen.style.transform = 'scale(1.08)';
      triggerFireworks();

      setTimeout(() => {
        holoScreen.style.display = 'none';
      }, 1400);
    }

    if (!transitionStarted || dt < SHOW_DURATION + 1400) {
      requestAnimationFrame(render);
    }
  }
  requestAnimationFrame(render);
}

window.addEventListener('wheel', e => {
  if (!canScroll || Math.abs(e.deltaY) < 12) return;
  moveToSlide(e.deltaY > 0 ? currentIndex + 1 : currentIndex - 1);
}, { passive: true });

let dragY = 0;
viewport.addEventListener('mousedown', e => { dragY = e.clientY; });
viewport.addEventListener('mouseup', e => {
  const diff = dragY - e.clientY;
  if (Math.abs(diff) > 45) moveToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
});

let touchY = 0;
viewport.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
viewport.addEventListener('touchend', e => {
  const diff = touchY - e.changedTouches[0].clientY;
  if (Math.abs(diff) > 45) moveToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
});

window.addEventListener('keydown', e => {
  if (!canScroll) return;
  const tag = document.activeElement ? document.activeElement.tagName : '';
  if (tag === 'TEXTAREA' || tag === 'INPUT') return;
  if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); moveToSlide(currentIndex + 1); }
  if (e.key === 'ArrowUp') { e.preventDefault(); moveToSlide(currentIndex - 1); }
});

const btnFs = document.getElementById('btnFs');
function switchFs() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else document.documentElement.requestFullscreen().catch(() => {});
}
document.addEventListener('fullscreenchange', () => {
  btnFs.textContent = document.fullscreenElement ? '⛶ Выйти из полного экрана' : '⛶ На весь экран';
});
btnFs.onclick = switchFs;

viewport.addEventListener('dblclick', e => spawnPop(e.clientX, e.clientY));

function spawnPop(x, y) {
  const list = ['❄️', '💙', '✨'];
  const el = document.createElement('div');
  el.className = 'pop-emoji';
  el.textContent = list[Math.floor(Math.random() * list.length)];
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

function triggerFireworks() {
  if (typeof window.launchCustomSalvo === 'function') {
    window.launchCustomSalvo();
  }
}

const btnFirework = document.getElementById('btnFirework');
if (btnFirework) btnFirework.onclick = triggerFireworks;

const btnPromise = document.getElementById('btnPromise');
if (btnPromise) {
  btnPromise.onclick = () => {
    btnPromise.classList.add('accepted');
    btnPromise.textContent = 'Обещание принято! До встречи летом ❤️✨';
    triggerFireworks();
  };
}

const snowCanvas = document.getElementById('snowCanvas');
const snowCtx = snowCanvas.getContext('2d');
let flakes = [];

function initSnow() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  flakes = Array.from({ length: 140 }, () => ({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: Math.random() * 2.8 + 0.8,
    vy: Math.random() * 1.1 + 0.4,
    vx: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.6 + 0.2
  }));
}

function animSnow() {
  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  flakes.forEach(f => {
    f.y += f.vy;
    f.x += f.vx;
    if (f.y > snowCanvas.height) {
      f.y = -10;
      f.x = Math.random() * snowCanvas.width;
    }
    snowCtx.fillStyle = `rgba(224, 242, 254, ${f.alpha})`;
    snowCtx.beginPath();
    snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    snowCtx.fill();
  });
  requestAnimationFrame(animSnow);
}

window.addEventListener('resize', initSnow);
initSnow();
animSnow();

let actx = null;
let masterGain = null;
let echoNode = null;
let musicOn = false;
let mTimer = null;
let stepIdx = 0;
let isIntroPhase = true;
let userVolume = 0.35;

const btnSound = document.getElementById('btnSound');
const volTrack = document.getElementById('volTrack');
const volFill = document.getElementById('volFill');
const volThumb = document.getElementById('volThumb');
const volPct = document.getElementById('volPct');

const TRACK_STEPS = [
  { bass: 92.50, chord: [185.00, 220.00, 277.18, 329.63], lead: 440.00, kick: true },
  { lead: 493.88 }, { lead: 440.00 }, { lead: 369.99, snare: true },
  { bass: 73.42, chord: [146.83, 220.00, 277.18, 329.63], lead: 329.63, kick: true },
  { lead: 369.99 }, { lead: 440.00 }, { lead: 329.63, snare: true },
  { bass: 110.00, chord: [220.00, 277.18, 329.63, 415.30], lead: 554.37, kick: true },
  { lead: 493.88 }, { lead: 440.00 }, { lead: 369.99, snare: true },
  { bass: 82.41, chord: [164.81, 207.65, 246.94, 329.63], lead: 415.30, kick: true },
  { lead: 369.99 }, { lead: 329.63 }, { lead: 277.18, snare: true }
];

function initAudioEngine() {
  actx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = actx.createGain();
  masterGain.gain.value = userVolume * 0.25;
  const warmFilter = actx.createBiquadFilter();
  warmFilter.type = 'lowpass';
  warmFilter.frequency.value = 1500;
  const delay = actx.createDelay();
  delay.delayTime.value = 0.34;
  const feedback = actx.createGain();
  feedback.gain.value = 0.32;
  delay.connect(warmFilter);
  warmFilter.connect(feedback);
  feedback.connect(delay);
  warmFilter.connect(masterGain);
  masterGain.connect(actx.destination);
  return delay;
}

function enterMainMusicMode() {
  isIntroPhase = false;
  if (customAudio && hasCustomFile) customAudio.volume = userVolume * 0.6;
  if (actx && masterGain) masterGain.gain.linearRampToValueAtTime(userVolume * 0.7, actx.currentTime + 2.0);
}

function playTone(freq, type, peak, dur, useEcho) {
  if (!actx) return;
  const now = actx.currentTime;
  const osc = actx.createOscillator();
  const gain = actx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(masterGain);
  if (useEcho && echoNode) gain.connect(echoNode);
  osc.start(now);
  osc.stop(now + dur + 0.05);
}

function stepTrack() {
  const s = TRACK_STEPS[stepIdx++ % TRACK_STEPS.length];
  if (s.lead) playTone(s.lead, 'sine', 0.032, 1.2, true);
  if (s.chord) s.chord.forEach(f => playTone(f, 'sine', 0.016, 2.3, true));
  if (!isIntroPhase) {
    if (s.bass) playTone(s.bass, 'sine', 0.075, 2.1, false);
    if (s.kick) playTone(75, 'sine', 0.08, 0.22, false);
    if (s.snare) playTone(260, 'triangle', 0.025, 0.08, false);
  }
}

let customAudio = new Audio('music.mp3');
customAudio.loop = true;
let hasCustomFile = false;
customAudio.addEventListener('canplaythrough', () => { hasCustomFile = true; });

function playBackgroundMusic() {
  if (musicOn) return;
  musicOn = true;
  btnSound.textContent = '🔊';
  if (hasCustomFile) {
    customAudio.volume = isIntroPhase ? userVolume * 0.25 : userVolume * 0.6;
    customAudio.play().catch(() => {});
    return;
  }
  if (!actx) echoNode = initAudioEngine();
  if (actx.state === 'suspended') actx.resume();
  stepTrack();
  mTimer = setInterval(stepTrack, 500);
}

function updateVolumeUI(val) {
  const clamped = Math.max(0, Math.min(100, Math.round(val)));
  userVolume = clamped / 100;
  volFill.style.width = clamped + '%';
  volThumb.style.left = clamped + '%';
  volPct.textContent = clamped + '%';
  const factor = isIntroPhase ? 0.25 : 0.7;
  if (masterGain && actx) masterGain.gain.setValueAtTime(userVolume * factor, actx.currentTime);
  if (customAudio && hasCustomFile) customAudio.volume = userVolume * factor;
  btnSound.textContent = clamped === 0 ? '🔇' : '🔊';
}

document.getElementById('volDown').onclick = () => updateVolumeUI(userVolume * 100 - 10);
document.getElementById('volUp').onclick = () => updateVolumeUI(userVolume * 100 + 10);

let draggingVol = false;
function handleVolDrag(e) {
  const rect = volTrack.getBoundingClientRect();
  updateVolumeUI(((e.clientX - rect.left) / rect.width) * 100);
}

volTrack.addEventListener('mousedown', e => {
  draggingVol = true;
  handleVolDrag(e);
});
window.addEventListener('mousemove', e => {
  if (draggingVol) handleVolDrag(e);
});
window.addEventListener('mouseup', () => { draggingVol = false; });

btnSound.onclick = () => {
  if (!musicOn) playBackgroundMusic();
  else {
    musicOn = false;
    btnSound.textContent = '🔇';
    if (hasCustomFile) customAudio.pause();
    else clearInterval(mTimer);
  }
};

