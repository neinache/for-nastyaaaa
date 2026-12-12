(function() {
  const canvas = document.createElement('canvas');
  canvas.id = 'auroraCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2;';
  document.body.insertBefore(canvas, document.body.firstChild);

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  // Звёзды для созвездий на фоне
  const stars = Array.from({ length: 55 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    r: Math.random() * 1.6 + 0.6,
    phase: Math.random() * Math.PI * 2
  }));

  let meteors = [];
  let mouse = { x: -9999, y: -9999 };

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('touchmove', e => {
    if (e.touches[0]) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  // Периодический запуск падающей звезды
  setInterval(() => {
    if (document.hidden) return;
    meteors.push({
      x: Math.random() * w * 0.8 + w * 0.1,
      y: -20,
      vx: -4.5 - Math.random() * 3,
      vy: 4.5 + Math.random() * 3,
      len: 95 + Math.random() * 60,
      alpha: 1
    });
  }, 4200);

  let t = 0;
  function render() {
    t += 0.008;
    ctx.clearRect(0, 0, w, h);

    // 1. Мягкое северное сияние в верхней части неба
    for (let wave = 0; wave < 2; wave++) {
      ctx.save();
      const grad = ctx.createLinearGradient(0, 0, w, h * 0.45);
      if (wave === 0) {
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
        grad.addColorStop(1, 'rgba(14, 165, 233, 0)');
      } else {
        grad.addColorStop(0, 'rgba(125, 211, 252, 0)');
        grad.addColorStop(0.5, 'rgba(125, 211, 252, 0.06)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let x = 0; x <= w; x += 40) {
        const y = h * (0.18 + wave * 0.07) +
          Math.sin(x * 0.003 + t + wave * 2) * 38 +
          Math.cos(x * 0.006 - t * 1.3) * 22;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. Движение звёзд и ледяные линии созвездий
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x += s.vx;
      s.y += s.vy;
      s.phase += 0.03;

      if (s.x < 0) s.x = w;
      if (s.x > w) s.x = 0;
      if (s.y < 0) s.y = h;
      if (s.y > h) s.y = 0;

      const twinkle = 0.45 + Math.sin(s.phase) * 0.35;
      ctx.fillStyle = `rgba(186, 230, 253, ${twinkle})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      // Соединение соседних звёзд
      for (let j = i + 1; j < stars.length; j++) {
        const s2 = stars[j];
        const dx = s.x - s2.x;
        const dy = s.y - s2.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - dist / 135) * 0.16})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s2.x, s2.y);
          ctx.stroke();
        }
      }

      // Притяжение тонких лучей от курсора к ближайшим звёздам
      const mdx = s.x - mouse.x;
      const mdy = s.y - mouse.y;
      const mDist = Math.hypot(mdx, mdy);
      if (mDist < 170) {
        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - mDist / 170) * 0.42})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
    }

    // 3. Падающие звёзды
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx;
      m.y += m.vy;
      m.alpha -= 0.014;

      if (m.alpha <= 0 || m.y > h + 50) {
        meteors.splice(i, 1);
        continue;
      }

      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
      grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
      grad.addColorStop(0.4, `rgba(125, 211, 252, ${m.alpha * 0.6})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
      ctx.stroke();
    }

    requestAnimationFrame(render);
  }
  render();
})();
