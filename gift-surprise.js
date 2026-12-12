(function() {
  const style = document.createElement('style');
  style.textContent = `
    .final-gift-teaser {
      margin-top: 20px;
      padding: 15px 26px;
      border-radius: 24px;
      background: linear-gradient(135deg, rgba(14, 52, 98, 0.9), rgba(4, 16, 36, 0.96));
      border: 1.5px solid rgba(125, 211, 252, 0.65);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.7), 0 0 30px rgba(56, 189, 248, 0.4);
      display: inline-flex;
      align-items: center;
      gap: 15px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s, border-color 0.3s;
    }
    .final-gift-teaser::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 60%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(224, 242, 254, 0.28), transparent);
      transform: skewX(-22deg);
      animation: teaserSweep 3.2s infinite;
    }
    @keyframes teaserSweep {
      0%, 40% { left: -100%; }
      100% { left: 165%; }
    }
    .final-gift-teaser:hover {
      transform: translateY(-3px) scale(1.04);
      border-color: #ffffff;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85), 0 0 45px rgba(56, 189, 248, 0.8);
    }

    .teaser-badge-icon {
      width: 46px;
      height: 46px;
      border-radius: 15px;
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.75);
      animation: badgeFloat 2.4s ease-in-out infinite;
      flex-shrink: 0;
    }
    @keyframes badgeFloat {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      30% { transform: translateY(-4px) rotate(-5deg); }
      60% { transform: translateY(0) rotate(5deg); }
    }

    .teaser-info { text-align: left; }
    .teaser-heading { font-size: 15.5px; font-weight: 800; color: #ffffff; }
    .teaser-caption { font-size: 12px; font-weight: 600; color: #7dd3fc; margin-top: 2px; }

    /* Полноэкранный оверлей 3D-подарка */
    .full-gift-overlay {
      position: fixed;
      inset: 0;
      z-index: 400;
      background: radial-gradient(circle at 50% 45%, rgba(12, 42, 86, 0.97) 0%, rgba(2, 7, 18, 0.99) 85%);
      backdrop-filter: blur(28px);
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      overflow: hidden;
      perspective: 1100px;
    }
    .full-gift-overlay.open {
      display: flex;
      animation: overlayFade 0.45s ease;
    }
    @keyframes overlayFade { from { opacity: 0; } to { opacity: 1; } }

    #giftParticleCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 5;
    }

    .full-gift-close {
      position: fixed;
      top: 22px;
      right: 26px;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid rgba(186, 230, 253, 0.4);
      background: rgba(12, 34, 64, 0.88);
      color: #e0f2fe;
      font-size: 18px;
      cursor: pointer;
      z-index: 30;
      transition: all 0.2s;
    }
    .full-gift-close:hover { background: rgba(56, 189, 248, 0.35); color: #fff; }

    .gift-stage {
      position: relative;
      z-index: 12;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 520px;
    }

    /* Настоящий 3D-куб подарочной коробки */
    .cube-scene {
      width: 180px;
      height: 180px;
      perspective: 900px;
      cursor: pointer;
      margin-bottom: 24px;
      transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease, height 0.7s ease, margin 0.7s ease;
    }
    .cube-scene.vanish {
      opacity: 0;
      transform: scale(0.5) translateY(-50px);
      height: 0;
      margin-bottom: 0;
      pointer-events: none;
    }

    .gift-cube {
      width: 100%;
      height: 100%;
      position: relative;
      transform-style: preserve-3d;
      transform: rotateX(-20deg) rotateY(-32deg);
      animation: cubeIdleSpin 7s ease-in-out infinite;
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes cubeIdleSpin {
      0%, 100% { transform: rotateX(-20deg) rotateY(-34deg) translateY(0); }
      50% { transform: rotateX(-16deg) rotateY(34deg) translateY(-10px); }
    }
    .cube-scene:hover .gift-cube {
      animation-play-state: paused;
      transform: rotateX(-22deg) rotateY(0deg) scale(1.06);
    }

    .cube-face {
      position: absolute;
      width: 160px;
      height: 150px;
      left: 10px;
      top: 25px;
      background: linear-gradient(145deg, #0c4180, #041836);
      border: 1.5px solid rgba(125, 211, 252, 0.7);
      box-shadow: inset 0 0 25px rgba(56, 189, 248, 0.25);
      backface-visibility: visible;
    }
    .cube-face::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 24px;
      transform: translateX(-50%);
      background: linear-gradient(180deg, #e0f2fe, #38bdf8, #0284c7);
      box-shadow: 0 0 12px rgba(56, 189, 248, 0.6);
    }
    .face-front  { transform: translateZ(80px); }
    .face-back   { transform: rotateY(180deg) translateZ(80px); }
    .face-right  { transform: rotateY(90deg) translateZ(80px); }
    .face-left   { transform: rotateY(-90deg) translateZ(80px); }
    .face-bottom {
      height: 160px;
      transform: rotateX(-90deg) translateZ(70px);
      background: #020c1f;
      box-shadow: 0 0 50px rgba(56, 189, 248, 0.55);
    }
    /* 3D-крышка коробки, которая плавно поднимается при открытии */
    .cube-lid-group {
      position: absolute;
      width: 174px;
      height: 174px;
      left: 3px;
      top: 12px;
      transform-style: preserve-3d;
      transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease;
    }
    .cube-scene.opening .cube-lid-group {
      transform: translateY(-140px) rotateX(28deg) rotateZ(-14deg);
      opacity: 0;
    }

    .lid-top {
      position: absolute;
      width: 174px;
      height: 174px;
      background: linear-gradient(135deg, #38bdf8, #0284c7);
      border: 1.5px solid #ffffff;
      transform: rotateX(90deg) translateZ(87px);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .lid-top::before, .lid-top::after {
      content: '';
      position: absolute;
      background: #ffffff;
      box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
    }
    .lid-top::before { width: 26px; height: 100%; }
    .lid-top::after  { height: 26px; width: 100%; }

    .lid-side {
      position: absolute;
      width: 174px;
      height: 30px;
      background: linear-gradient(180deg, #0ea5e9, #0369a1);
      border: 1px solid #bae6fd;
    }
    .lid-front { transform: translateZ(87px); }
    .lid-back  { transform: rotateY(180deg) translateZ(87px); }
    .lid-right { transform: rotateY(90deg) translateZ(87px); }
    .lid-left  { transform: rotateY(-90deg) translateZ(87px); }

    .bow-knot {
      position: absolute;
      top: -18px;
      left: 50%;
      transform: translateX(-50%) translateZ(0px);
      font-size: 38px;
      filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.9));
    }

    .stage-prompt {
      font-size: 16px;
      font-weight: 700;
      color: #e0f2fe;
      text-align: center;
      text-shadow: 0 0 16px rgba(56, 189, 248, 0.7);
      transition: opacity 0.4s;
    }

    /* Стеклянный VIP-сертификат */
    .full-gift-card {
      display: none;
      padding: 34px 28px;
      border-radius: 32px;
      width: 100%;
      text-align: center;
      position: relative;
      overflow: hidden;
      background: linear-gradient(155deg, rgba(15, 48, 92, 0.96), rgba(4, 14, 32, 0.99));
      border: 1.5px solid rgba(186, 230, 253, 0.75);
      box-shadow: 0 32px 95px rgba(0, 0, 0, 0.94), 0 0 65px rgba(56, 189, 248, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.4);
    }
    .full-gift-card::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -60%;
      width: 45%;
      height: 200%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.14), transparent);
      transform: rotate(25deg);
      pointer-events: none;
      animation: certGlint 5s ease-in-out infinite;
    }
    @keyframes certGlint {
      0%, 45% { left: -65%; }
      100% { left: 135%; }
    }
    .full-gift-card.show {
      display: block;
      animation: cardFlipIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes cardFlipIn {
      0% { opacity: 0; transform: rotateX(22deg) scale(0.84) translateY(30px); }
      100% { opacity: 1; transform: rotateX(0deg) scale(1) translateY(0); }
    }

    .cert-crown {
      font-size: 38px;
      margin-bottom: 6px;
      filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.85));
    }
    .cert-pill {
      display: inline-block;
      padding: 6px 16px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #7dd3fc;
      background: rgba(56, 189, 248, 0.18);
      border: 1px solid rgba(125, 211, 252, 0.45);
      margin-bottom: 14px;
    }
    .cert-title {
      font-size: 25px;
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 12px;
      line-height: 1.25;
      text-shadow: 0 0 20px rgba(56, 189, 248, 0.45);
    }
    .cert-desc {
      font-size: 15.5px;
      line-height: 1.68;
      color: #e0f2fe;
      margin-bottom: 18px;
    }

    .secret-word-box {
      padding: 18px 22px;
      border-radius: 22px;
      background: linear-gradient(135deg, rgba(8, 30, 64, 0.92), rgba(2, 10, 24, 0.96));
      border: 1.5px solid rgba(125, 211, 252, 0.65);
      box-shadow: 0 0 30px rgba(56, 189, 248, 0.3), inset 0 0 18px rgba(56, 189, 248, 0.15);
      margin-bottom: 18px;
    }
    .secret-word-hint {
      font-size: 13.5px;
      font-weight: 600;
      color: #bae6fd;
      margin-bottom: 8px;
    }
    .secret-word-value {
      font-size: 32px;
      font-weight: 900;
      letter-spacing: 0.22em;
      color: #ffffff;
      text-shadow: 0 0 14px #38bdf8, 0 0 28px #0284c7;
    }

    .cert-footer {
      padding-top: 14px;
      border-top: 1px solid rgba(125, 211, 252, 0.25);
      font-size: 13.5px;
      font-weight: 700;
      color: #7dd3fc;
    }
  `;
  document.head.appendChild(style);
  setTimeout(() => {
    const finalGroup = document.querySelector('.final-group');
    if (!finalGroup) return;

    const teaser = document.createElement('div');
    teaser.className = 'final-gift-teaser';
    teaser.innerHTML = `
      <div class="teaser-badge-icon">🎁</div>
      <div class="teaser-info">
        <div class="teaser-heading">Открыть секретный подарок</div>
        <div class="teaser-caption">Специально для тебя в финале ✨</div>
      </div>
    `;
    finalGroup.insertAdjacentElement('afterend', teaser);

    const overlay = document.createElement('div');
    overlay.className = 'full-gift-overlay';
    overlay.innerHTML = `
      <canvas id="giftParticleCanvas"></canvas>
      <button class="full-gift-close" id="fgClose" type="button">✕</button>

      <div class="gift-stage">
        <div class="cube-scene" id="cubeScene">
          <div class="gift-cube">
            <div class="cube-face face-front"></div>
            <div class="cube-face face-back"></div>
            <div class="cube-face face-right"></div>
            <div class="cube-face face-left"></div>
            <div class="cube-face face-bottom"></div>

            <div class="cube-lid-group">
              <div class="lid-top"><div class="bow-knot">🎀</div></div>
              <div class="lid-side lid-front"></div>
              <div class="lid-side lid-back"></div>
              <div class="lid-side lid-right"></div>
              <div class="lid-side lid-left"></div>
            </div>
          </div>
        </div>

        <div class="stage-prompt" id="stagePrompt">Нажми на 3D-коробку, чтобы открыть подарок ✨</div>

        <div class="full-gift-card" id="fullGiftCard">
          <div class="cert-crown">👑</div>
          <div class="cert-pill">ЛИЧНО ДЛЯ ЗАЙКИ • SPECIAL GIFT</div>
          <div class="cert-title">Ожидай свой подарок всё ради тебя 💙</div>
          <div class="cert-desc">
            Совсем скоро тебя ждёт приятный сюрприз от меня — просто так, без всякого повода, потому что я хочу радовать тебя и видеть твою улыбку ✨
          </div>

          <div class="secret-word-box">
            <div class="secret-word-hint">Скажи своему самому любимому секретное слово:</div>
            <div class="secret-word-value">МАЛЫШ</div>
          </div>

          <div class="cert-footer">С любовью от того, кто безумно тебя любит и ценит 💙</div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const pCanvas = document.getElementById('giftParticleCanvas');
    const pCtx = pCanvas.getContext('2d');
    let floaters = [];

    function spawnSoftHeartsAndSparks() {
      pCanvas.width = window.innerWidth;
      pCanvas.height = window.innerHeight;
      const cx = pCanvas.width / 2;
      const cy = pCanvas.height * 0.45;

      for (let i = 0; i < 85; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 2.5 + Math.random() * 6.5;
        floaters.push({
          x: cx + (Math.random() - 0.5) * 50,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 14 + 10,
          alpha: 1,
          isHeart: i % 3 === 0,
          emoji: Math.random() > 0.5 ? '💙' : '✨'
        });
      }
    }

    function animFloaters() {
      if (floaters.length > 0) {
        pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        for (let i = floaters.length - 1; i >= 0; i--) {
          const f = floaters[i];
          f.x += f.vx;
          f.y += f.vy;
          f.vy += 0.06;
          f.vx *= 0.99;
          f.alpha -= 0.011;

          if (f.alpha <= 0) {
            floaters.splice(i, 1);
            continue;
          }

          pCtx.save();
          pCtx.globalAlpha = f.alpha;
          if (f.isHeart) {
            pCtx.font = `${f.size}px "Segoe UI Emoji", sans-serif`;
            pCtx.textAlign = 'center';
            pCtx.fillText(f.emoji, f.x, f.y);
          } else {
            pCtx.fillStyle = '#7dd3fc';
            pCtx.shadowColor = '#38bdf8';
            pCtx.shadowBlur = 10;
            pCtx.beginPath();
            pCtx.arc(f.x, f.y, f.size * 0.22, 0, Math.PI * 2);
            pCtx.fill();
          }
          pCtx.restore();
        }
      }
      requestAnimationFrame(animFloaters);
    }
    animFloaters();

    const cubeScene = document.getElementById('cubeScene');
    const promptEl = document.getElementById('stagePrompt');
    const certCard = document.getElementById('fullGiftCard');
    let opened = false;

    teaser.onclick = () => overlay.classList.add('open');
    document.getElementById('fgClose').onclick = () => overlay.classList.remove('open');
    overlay.onclick = e => { if (e.target === overlay) overlay.classList.remove('open'); };

    cubeScene.onclick = () => {
      if (opened) return;
      opened = true;

      cubeScene.classList.add('opening');
      promptEl.style.opacity = '0';
      spawnSoftHeartsAndSparks();

      if (typeof window.launchCustomSalvo === 'function') {
        window.launchCustomSalvo();
      }

      setTimeout(() => {
        cubeScene.classList.add('vanish');
        promptEl.style.display = 'none';
        certCard.classList.add('show');
      }, 650);
    };
  }, 450);
})();
