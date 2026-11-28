/* Canvas: céu de fundo, pétalas guiadas pela rolagem e explosões */
window.FX = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modest = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 4;
  let quality = modest ? .55 : 1;
  const COL = ['#c9a3e8', '#f2c66d', '#c9758a', '#f7efe8', '#8d4fc4'];
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
  function fit(c) {
    const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, quality < 1 ? 1.25 : 2);
    if (c.width !== Math.round(r.width * d) || c.height !== Math.round(r.height * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
    const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, r.width, r.height];
  }
  function shape(g, kind, x, y, s, rot, color, alpha) {
    g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = Math.max(0, Math.min(1, alpha)); g.fillStyle = color; g.beginPath();
    if (kind === 'heart') { g.moveTo(0, s * .9); g.bezierCurveTo(-s * 1.5, -s * .1, -s * .7, -s * 1.2, 0, -s * .35); g.bezierCurveTo(s * .7, -s * 1.2, s * 1.5, -s * .1, 0, s * .9); }
    else if (kind === 'star') { for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .32 : s * 1.2, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } }
    else if (kind === 'flower') { for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4; g.moveTo(0, 0); g.ellipse(Math.cos(a) * s * .6, Math.sin(a) * s * .6, s * .62, s * .38, a, 0, 7); } }
    else if (kind === 'petal') { g.ellipse(0, 0, s, s * .52 * (.35 + Math.abs(Math.sin(rot * 1.7))), 0, 0, 7); }
    else g.arc(0, 0, s, 0, 7);
    g.fill();
    if (kind === 'flower') { g.fillStyle = '#f2c66d'; g.beginPath(); g.arc(0, 0, s * .25, 0, 7); g.fill(); }
    g.restore();
  }
  const bursts = [];
  function burst(x, y, n = 26, kinds = ['heart', 'star', 'flower'], list = bursts, power = 1) {
    if (reduced) return;
    for (let i = 0; i < n * quality; i++) { const a = rnd(0, 7), v = rnd(40, 240) * power; list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, s: rnd(3, 9), r: rnd(0, 7), vr: rnd(-2, 2), k: pick(kinds), c: pick(COL), t: 0, life: rnd(1.4, 2.8) }); }
  }
  function step(g, list, dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i]; p.t += dt; if (p.t > p.life) { list.splice(i, 1); continue; }
      p.vx *= Math.pow(.2, dt); p.vy = p.vy * Math.pow(.25, dt) + 55 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      shape(g, p.k, p.x, p.y, p.s, p.r, p.c, 1 - (p.t / p.life) ** 2);
    }
  }
  return { reduced, rnd, pick, fit, shape, burst, step, bursts, COL, get quality() { return quality; }, lower() { quality = Math.max(.3, quality * .75); } };
})();
