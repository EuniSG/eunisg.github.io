// a dragged window leaves its name behind for a moment
const trailCanvas = document.createElement('canvas'), pen = trailCanvas.getContext('2d');
trailCanvas.id = 'trail'; trailCanvas.setAttribute('aria-hidden', 'true');
desk.prepend(trailCanvas);
const CW = 9, CH = 15, marks = new Map();
let trailRaf = 0, was = null, quiet = [], ink = '', word = '';
const grain = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const inDesk = r => { const d = desk.getBoundingClientRect(); return [r.left - d.left, r.top - d.top, r.right - d.left, r.bottom - d.top]; };

// the letters thin out near these texts instead of stopping at an edge
// how far that reaches, in px: up, sides, down
const QUIET = { '.hello .row':[34, 170, 60], '.hello p':[34, 150, 60], '.hint':[34, 150, 90], '.khint':[18, 80, 18], '.voices':[18, 80, 18], '.credit':[20, 40, 20] };
function quietPlaces() {
  const found = [];
  for (const sel in QUIET) desk.querySelectorAll(sel).forEach(el => {
    if (!el.offsetWidth) return;
    const range = document.createRange(), edge = inDesk(el.getBoundingClientRect()); range.selectNodeContents(el);
    for (const r of range.getClientRects()) if (r.width > 2) {
      const b = inDesk(r);
      found.push([b[0], Math.max(b[1], edge[1]), b[2], Math.min(b[3], edge[3]), ...QUIET[sel]]);
    }
  });
  return found;
}
function space(x, y) {
  let d = 1e9;
  for (const [l, t, r, b, up, side, down] of quiet) {
    const dx = Math.max(l - x, 0, x - r), dy = Math.max(t - y, 0, y - b);
    if (dx < 7 && dy < 10) return 0;
    d = Math.min(d, Math.hypot(dx / side, dy / (y < t ? up : down)));
  }
  const t = Math.max(0, Math.min(1, (d - .1 - .35 * grain(y, x)) / .8));
  return t * t * (3 - 2 * t);
}
function startTrail(win) {
  const w = desk.clientWidth, h = desk.clientHeight, d = Math.min(2, devicePixelRatio || 1);
  trailCanvas.width = w * d; trailCanvas.height = h * d;
  trailCanvas.style.width = w + 'px'; trailCanvas.style.height = h + 'px';
  pen.setTransform(d, 0, 0, d, 0, 0); pen.font = '13px "IBM Plex Mono", monospace'; pen.textBaseline = 'top';
  marks.clear(); quiet = quietPlaces(); was = inDesk(win.getBoundingClientRect());
  const probe = getComputedStyle(win).getPropertyValue('--c').trim();
  ink = probe.startsWith('var') ? getComputedStyle(document.documentElement).getPropertyValue(probe.slice(4, -1)).trim() : probe;
  word = ITEMS[win.dataset.id].title.toUpperCase() + ' ';
  if (!trailRaf) trailRaf = requestAnimationFrame(drawTrail);
}
const touches = (r, x, y) => x + CW > r[0] && x < r[2] && y + CH > r[1] && y < r[3];
function leave(from, to, now) {
  const far = Math.max(Math.abs(to[0] - from[0]), Math.abs(to[1] - from[1])), steps = Math.max(1, Math.ceil(far / 60));
  for (let s = 0; s < steps; s++) {
    const r = from.map((v, i) => v + (to[i] - v) * s / steps);
    for (let y = Math.max(0, Math.floor(r[1] / CH)); y * CH < r[3]; y++) for (let x = Math.max(0, Math.floor(r[0] / CW)); x * CW < r[2]; x++) {
      const px = x * CW, py = y * CH;
      if (!touches(r, px, py) || touches(to, px, py)) continue;
      const k = space(px + CW / 2, py + CH / 2);
      if (k > .03) marks.set(y * 1000 + x, { px, py, k, at: now, n: grain(x, y), ch: word[(x + y * 3) % word.length] });
    }
  }
}
function drawTrail(now) {
  trailRaf = 0;
  const win = winsEl.querySelector('.win.dragging');
  if (win) { const r = inDesk(win.getBoundingClientRect()); leave(was, r, now); was = r; }
  pen.clearRect(0, 0, desk.clientWidth, desk.clientHeight); pen.fillStyle = ink;
  for (const [id, m] of marks) {
    const t = (now - m.at) / 1000;
    if (t >= 1) { marks.delete(id); continue; }
    if (m.n < t * 1.15 - .15 || m.n > m.k * 1.4) continue;
    pen.globalAlpha = (1 - t) * .62 * m.k; pen.fillText(m.ch, m.px, m.py);
  }
  pen.globalAlpha = 1;
  if (win || marks.size) trailRaf = requestAnimationFrame(drawTrail);
}
desk.addEventListener('pointerdown', e => {
  const win = e.target.closest('.bar') && winsEl.querySelector('.win.dragging');
  if (win && !matchMedia('(prefers-reduced-motion: reduce)').matches) startTrail(win);
});
