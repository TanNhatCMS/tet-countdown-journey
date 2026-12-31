// Four bursts form the greeting one word at a time above the pavilion.
function showWordFireworks() {
  const canvas = document.createElement('canvas');
  canvas.className = 'word-fireworks';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }
  const words = ['CHÚC', 'MỪNG', 'NĂM', 'MỚI'];
  const sample = document.createElement('canvas');
  sample.width = 480; sample.height = 130;
  const pen = sample.getContext('2d');
  if (!pen) { canvas.remove(); return; }
  document.body.classList.add('showing-word-fireworks');
  const patterns = words.map(word => {
    pen.clearRect(0, 0, sample.width, sample.height);
    pen.fillStyle = '#fff'; pen.textAlign = 'center'; pen.textBaseline = 'middle';
    pen.font = 'bold 84px BeVietnam, sans-serif';
    pen.fillText(word, 240, 70, 450);
    const pixels = pen.getImageData(0, 0, sample.width, sample.height).data;
    const points = [];
    for (let y = 0; y < 130; y += 4) for (let x = 0; x < 480; x += 4) {
      if (pixels[(y * 480 + x) * 4 + 3] > 100) points.push({ x: (x - 240) / 480, y: (y - 65) / 480, phase: Math.random() * 6.28, hue: Math.random() });
    }
    return points;
  });
  let width, height, ratio;
  function resize() {
    width = innerWidth; height = innerHeight; ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  resize(); window.addEventListener('resize', resize);
  const duration = 2.8, delay = 0.8, start = performance.now();
  function frame(now) {
    const elapsed = (now - start) / 1000 - delay;
    const index = Math.floor(elapsed / duration);
    if (index >= words.length) { window.removeEventListener('resize', resize); document.body.classList.remove('showing-word-fireworks'); canvas.remove(); return; }
    ctx.clearRect(0, 0, width, height);
    if (index >= 0) {
      const t = elapsed - index * duration;
      const cx = width * 0.5, cy = height * 0.22, size = Math.min(width * 0.78, height * 0.65, 580);
      ctx.globalCompositeOperation = 'lighter';
      if (t < 0.55) {
        const u = t / 0.55, x = cx + (1-u) * size * 0.15, y = height * 0.58 + (cy - height * 0.58) * u;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 12);
        glow.addColorStop(0, '#fff'); glow.addColorStop(0.2, '#ffd167'); glow.addColorStop(1, '#ff6b1a00');
        ctx.fillStyle = glow; ctx.fillRect(x-12,y-12,24,24);
      } else {
        const age = t - 0.55, fade = Math.min(1, age / 0.25, Math.max(0, (2.25-age) / 0.75));
        const bloom = 1 + 0.06 * Math.exp(-age * 3);
        for (const p of patterns[index]) {
          const flicker = 0.6 + 0.4 * Math.sin(age * 15 + p.phase) ** 2;
          const x = cx + p.x * size * bloom, y = cy + p.y * size * bloom + age * age * 0.8;
          ctx.globalAlpha = fade * flicker; ctx.fillStyle = p.hue > 0.78 ? '#fff9d5' : p.hue > 0.35 ? '#ffd76a' : '#ff7e47';
          ctx.beginPath(); ctx.arc(x, y, Math.max(1.1, size / 280) * flicker, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
