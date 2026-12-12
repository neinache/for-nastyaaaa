(function() {
  // 1. Стили бегущего ледяного блика и каскадного появления текста на карточках
  const style = document.createElement('style');
  style.textContent = `
    .card-glass {
      overflow: hidden;
    }
    .card-glass::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -60%;
      width: 45%;
      height: 200%;
      background: linear-gradient(
        90deg,
        rgba(255, 255, 255, 0) 0%,
        rgba(186, 230, 253, 0.14) 50%,
        rgba(255, 255, 255, 0) 100%
      );
      transform: rotate(24deg);
      pointer-events: none;
      animation: glassSheen 7s ease-in-out infinite;
    }
    @keyframes glassSheen {
      0%, 55% { left: -65%; }
      100% { left: 135%; }
    }

    /* Каскадное проявление элементов внутри активной главы */
    .slide.current.revealed .chapter-badge {
      animation: itemRise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .slide.current.revealed .custom-icon-wrap {
      animation: itemRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both, floatIcon 3.8s ease-in-out 0.75s infinite;
    }
    .slide.current.revealed h1 {
      animation: itemRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both;
    }
    .slide.current.revealed p {
      animation: itemRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both;
    }
    @keyframes itemRise {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

  // 2. Парящие ледяные кристаллы по краям экрана (с параллаксом от мыши)
  const canvas = document.createElement('canvas');
  canvas.id = 'frostCrystalsCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:3;';
  document.body.insertBefore(canvas, document.body.firstChild);

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const crystals = Array.from({ length: 18 }, (_, i) => {
    const isLeft = i % 2 === 0;
    return {
      rx: isLeft ? (0.04 + Math.random() * 0.16) : (0.80 + Math.random() * 0.16),
      ry: Math.random(),
      size: Math.random() * 14 + 8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.008,
      vy: -(Math.random() * 0.00035 + 0.00015),
      depth: Math.random() * 0.8 + 0.4,
      alpha: Math.random() * 0.22 + 0.08
    };
  });

  let targetMouseX = 0, targetMouseY = 0;
  let curMouseX = 0, curMouseY = 0;

  window.addEventListener('mousemove', e => {
    targetMouseX = (e.clientX / w - 0.5) * 40;
    targetMouseY = (e.clientY / h - 0.5) * 40;
  }, { passive: true });

  function drawDiamond(x, y, size, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;

    const grad = ctx.createLinearGradient(-size, -size, size, size);
    grad.addColorStop(0, 'rgba(186, 230, 253, 0.55)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.05)');

    ctx.fillStyle = grad;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.6)';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, -size * 1.3);
    ctx.lineTo(size * 0.75, 0);
    ctx.lineTo(0, size * 1.3);
    ctx.lineTo(-size * 0.75, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Внутренняя грань кристалла
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.3);
    ctx.lineTo(0, size * 1.3);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.stroke();

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, w, h);
    curMouseX += (targetMouseX - curMouseX) * 0.06;
    curMouseY += (targetMouseY - curMouseY) * 0.06;

    crystals.forEach(c => {
      c.ry += c.vy;
      c.rot += c.vRot;
      if (c.ry < -0.05) c.ry = 1.05;

      const px = c.rx * w + curMouseX * c.depth;
      const py = c.ry * h + curMouseY * c.depth;
      drawDiamond(px, py, c.size, c.rot, c.alpha);
    });

    requestAnimationFrame(render);
  }
  render();
})();
