// Lightweight fallback when WebGL is unavailable. Uses the same sampled outlines.
export function createFaqSculpture2D(canvas, shapes, initiallyPaused, initialScene) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setActiveIndex() {}, setPaused() {}, destroy() {} };
  let active = initialScene, current = shapes[active].map(p => [...p]), paused = initiallyPaused, visible = true, destroyed = false, width = 1, height = 1, time = 0, last = 0, raf = 0;
  function draw(delta = 0) {
    ctx.clearRect(0, 0, width, height);
    const scale = Math.min(width * .00365, height * .0035), yaw = Math.sin(time * .46) * .33;
    const project = (x, y, z) => [width * .5 + (x * Math.cos(yaw) + z * Math.sin(yaw)) * scale, height * .46 + y * scale];
    current = current.map((p, i) => p.map((v, j) => j === 3 ? shapes[active][i][j] : v + (shapes[active][i][j] - v) * Math.min(1, delta * 5)));
    for (let layer = 0; layer < 12; layer++) {
      ctx.beginPath(); let previous;
      current.forEach((p, i) => {
        const offset = (layer - 5.5) * .9 + Math.sin(i * .036 + time * 1.1 + layer * .58) * 3.8;
        const point = project(p[0] - Math.sin(p[2]) * offset, p[1] + Math.cos(p[2]) * offset, (layer - 5.5) * 4.7);
        if (previous && p[3] === current[i - 1][3] && Math.hypot(p[0] - current[i - 1][0], p[1] - current[i - 1][1]) < 25) ctx.lineTo(...point); else ctx.moveTo(...point);
        previous = point;
      });
      ctx.strokeStyle = `rgba(${65 + layer * 8},${156 + layer * 6},${230 - layer * 5},${.2 + layer * .015})`; ctx.lineWidth = .7; ctx.stroke();
    }
    for (let ring = 0; ring < 5; ring++) { ctx.beginPath(); ctx.ellipse(width * .5, height * .46 + 72 * scale, (119 + ring * 5) * scale, (42 + ring * 2) * scale, 0, 0, Math.PI * 2); ctx.strokeStyle = '#6eb9dc20'; ctx.stroke(); }
  }
  function size() { const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5); width = Math.max(1, r.width); height = Math.max(1, r.height); canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); }
  function tick(now) { raf = 0; if (paused || !visible || destroyed || document.hidden) return; if (!last || now - last >= 1000 / 30 - .5) { const delta = last ? Math.min(.08, (now - last) / 1000) : 0; last = now; time += delta; draw(delta); } raf = requestAnimationFrame(tick); }
  function sync() { cancelAnimationFrame(raf); last = 0; if (!paused && visible && !destroyed && !document.hidden) raf = requestAnimationFrame(tick); }
  const resize = new ResizeObserver(size); resize.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }); intersection.observe(canvas);
  document.addEventListener('visibilitychange', sync); size(); sync();
  return {
    setActiveIndex(index) { active = index; if (paused) { current = shapes[active].map(p => [...p]); draw(); } },
    setPaused(value) { paused = value; if (paused) { current = shapes[active].map(p => [...p]); draw(); } sync(); },
    destroy() { destroyed = true; cancelAnimationFrame(raf); resize.disconnect(); intersection.disconnect(); document.removeEventListener('visibilitychange', sync); }
  };
}
