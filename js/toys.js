// Steven: hover and he asks, press to carry him. A click keeps him in your hand until the next one
let inHand = null;
const say = (b, text) => { const t = b.querySelector('.bubble'); t.textContent = text; t.classList.add('on'); };
const hush = b => b.querySelector('.bubble').classList.remove('on');
function squish(b) { b.classList.remove('sq'); void b.offsetWidth; b.classList.add('sq'); tone(392); tone(587, 0.08); }
document.addEventListener('pointerover', e => {
  const b = e.target.closest('.vsteven');
  if (!b || inHand || isPhone() || b.contains(e.relatedTarget)) return;
  squish(b); say(b, 'carry me');
});
document.addEventListener('pointerout', e => {
  const b = e.target.closest('.vsteven');
  if (b && !inHand && !isPhone() && !b.contains(e.relatedTarget)) hush(b);
});
function pickUp(b, e) {
  const box = b.parentElement, img = b.querySelector('img'), txt = box.querySelector('.dtext');
  const r = box.getBoundingClientRect(), minX = txt ? txt.getBoundingClientRect().left - r.left : 0;
  const bx = b.offsetLeft, by = b.offsetTop, x0 = e.clientX, y0 = e.clientY;
  let tx = 0, ty = 0, raf = 0, dragged = false;
  Object.assign(b.style, { left:bx + 'px', top:by + 'px', right:'auto', bottom:'auto' });
  b.classList.remove('sq'); b.classList.add('held'); img.src = 'assets/steven-carried.png'; hush(b); tone(330);
  const move = ev => {
    if (!box.offsetWidth) return drop();
    if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) dragged = true;
    const w = b.offsetWidth, h = b.offsetHeight;
    tx = Math.max(minX, Math.min(r.width - w - 8, ev.clientX - r.left - w / 2)) - bx;
    ty = Math.max(8, Math.min(r.height - h - 8, ev.clientY - r.top - 12)) - by;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; b.style.transform = `translate3d(${tx}px,${ty}px,0)`; });
  };
  const up = () => { if (dragged) drop(); else say(b, 'click to drop me'); };
  const drop = () => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
    cancelAnimationFrame(raf); inHand = null; hush(b);
    b.style.left = bx + tx + 'px'; b.style.top = by + ty + 'px'; b.style.transform = '';
    b.classList.remove('held'); img.src = 'assets/steven-stretch.webp'; tone(392);
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
  inHand = drop; move(e);
}
document.addEventListener('pointerdown', e => {
  if (inHand) {
    const shown = document.querySelector('.vsteven.held').offsetWidth;
    inHand(); if (shown) { e.preventDefault(); e.stopPropagation(); }
    return;
  }
  const b = e.target.closest('.vsteven'); if (!b) return;
  if (isPhone()) return carrySideways(b, e);
  e.preventDefault(); pickUp(b, e);
}, true);

// on a phone only sideways, so the page can still scroll
function carrySideways(b, e) {
  const img = b.querySelector('img'), x0 = e.clientX, from = +b.dataset.x || 0;
  const room = b.offsetLeft - 12;
  const move = ev => {
    const dx = ev.clientX - x0;
    if (!b.classList.contains('held')) {
      if (Math.abs(dx) < 6) return;
      b.setPointerCapture(ev.pointerId);
      b.classList.add('held'); img.src = 'assets/steven-carried.png'; hush(b); tone(330);
    }
    b.dataset.x = Math.round(Math.max(-room, Math.min(0, from + dx)));
    b.style.transform = `translateX(${b.dataset.x}px)`;
  };
  const up = () => {
    b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up);
    if (!b.classList.contains('held')) return;
    b.classList.remove('held'); img.src = 'assets/steven-stretch.webp'; tone(392);
    b.dataset.moved = 1; setTimeout(() => delete b.dataset.moved, 60);
  };
  b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
}
document.addEventListener('click', e => {
  const b = e.target.closest('.vsteven'); if (!b) return;
  e.stopPropagation();
  if (!isPhone() || b.dataset.moved) return;
  const img = b.querySelector('img');
  squish(b); say(b, 'carry me'); img.src = 'assets/steven-carried.png';
  clearTimeout(b.timer);
  b.timer = setTimeout(() => { hush(b); if (!b.classList.contains('held')) img.src = 'assets/steven-stretch.webp'; }, 1500);
});

// hanging charms
const swings = new Map(); let swRaf = 0, swAt = 0, lastMx = null, lastMy = null;
function swStep(now) {
  const steps = Math.min(4, Math.max(1, Math.round((now - swAt) / 16.7))); swAt = now; swRaf = 0;
  for (const [el, s] of swings) {
    for (let i = 0; i < steps; i++) { s.v = (s.v - Math.sin(s.a * Math.PI / 180) * 0.95) * 0.978; s.a += s.v; }
    if (Math.abs(s.a) < 0.15 && Math.abs(s.v) < 0.05) { el.style.transform = ''; swings.delete(el); continue; }
    el.style.transform = `rotate(${s.a.toFixed(2)}deg)`;
  }
  if (swings.size) swRaf = requestAnimationFrame(swStep);
}
function kick(el, imp) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let s = swings.get(el);
  if (!s) { s = { a: 0, v: 0 }; swings.set(el, s); }
  s.v = Math.max(-5, Math.min(5, s.v + imp)); if (!swRaf) swRaf = requestAnimationFrame(swStep);
}
document.addEventListener('pointermove', e => {
  const mvx = lastMx === null ? 0 : e.clientX - lastMx, mvy = lastMy === null ? 0 : e.clientY - lastMy;
  lastMx = e.clientX; lastMy = e.clientY;
  if (Math.hypot(mvx, mvy) < 1 || Math.hypot(mvx, mvy) > 200) return;
  document.querySelectorAll('.hang').forEach(el => {
    const r = el.getBoundingClientRect(); if (!r.width) return;
    const cx = r.left + r.width / 2, dx = cx - e.clientX;
    const inY = e.clientY > r.top - 10 && e.clientY < r.bottom + 10, near = Math.abs(dx) < r.width / 2 + 34;
    if (!inY || !near) return;
    const f = 1 - Math.abs(dx) / (r.width / 2 + 34);
    kick(el, Math.max(-.7, Math.min(.7, -mvx * 0.05)) * f);
  });
}, { passive: true });
let swDir = 1;
document.addEventListener('pointerdown', e => { if (e.target.closest('.hang, .wdino')) e.stopPropagation(); }, true);
document.addEventListener('click', e => {
  const c = e.target.closest('.hang'); if (!c) return;
  e.stopPropagation(); e.preventDefault();
  swDir = -swDir; kick(c, swDir * 3.2); tone(523); tone(659, 0.07);
  nudgeMore(c);
}, true);
function nudgeMore(el) {
  const w = el.closest('.win'); if (!w || w.classList.contains('max')) return;
  const m = w.querySelector('.more'); if (!m) return;
  m.classList.remove('nudge'); void m.offsetWidth; m.classList.add('nudge');
}
// dino and bubbles
document.addEventListener('click', e => {
  const d = e.target.closest('.wdino'); if (!d) return;
  e.stopPropagation(); e.preventDefault();
  d.classList.remove('puff'); void d.offsetWidth; d.classList.add('puff');
  const b = document.createElement('span'); b.className = 'wbub';
  b.style.setProperty('--dx', -(30 + Math.random() * 40) + 'px');
  d.parentElement.appendChild(b);
  b.addEventListener('animationend', () => b.remove());
  tone(440); tone(660, 0.1); setTimeout(() => popSound(), 1500);
  nudgeMore(d);
}, true);

let bubbleRaf = 0;
const bubbles = [];
const cursor = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0 };
function popSound() {
  if (!soundOn) return;
  try {
    const c = audio(), t = c.currentTime;
    const n = c.createBuffer(1, c.sampleRate * 0.06, c.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const src = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    src.buffer = n; bp.type = 'bandpass'; bp.frequency.value = 1800 + Math.random() * 1400; bp.Q.value = 1.2;
    g.gain.value = 0.5; src.connect(bp); bp.connect(g); g.connect(c.destination); src.start(t);
    const o = c.createOscillator(), og = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(900 + Math.random() * 500, t); o.frequency.exponentialRampToValueAtTime(220, t + 0.09);
    og.gain.setValueAtTime(0.18, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(og); og.connect(c.destination); o.start(t); o.stop(t + 0.11);
  } catch (e) {}
}
function popBubble(bb) {
  if (bb.popped) return;
  bb.popped = true; popSound();
  const el = bb.el, box = el.parentElement, cx = bb.x + bb.s / 2, cy = bb.y + bb.s / 2;
  el.classList.add('pop');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + Math.random() * .4, dist = bb.s * (.55 + Math.random() * .35);
    const dr = document.createElement('span'); dr.className = 'vdrop';
    dr.style.left = cx + 'px'; dr.style.top = cy + 'px';
    dr.style.setProperty('--x', Math.cos(a) * dist + 'px'); dr.style.setProperty('--y', Math.sin(a) * dist + 'px');
    box.appendChild(dr); setTimeout(() => dr.remove(), 420);
  }
  setTimeout(() => { el.remove(); const i = bubbles.indexOf(bb); if (i >= 0) bubbles.splice(i, 1); }, 260);
}
function stepBubbles() {
  bubbleRaf = 0;
  const now = performance.now();
  for (const bb of bubbles.slice()) {
    if (bb.popped) continue;
    const box = bb.el.parentElement;
    if (!box || !box.closest('.max, .sheet.on')) { bb.el.remove(); bubbles.splice(bubbles.indexOf(bb), 1); continue; }
    const r = box.getBoundingClientRect(), cx = bb.x + bb.s / 2, cy = bb.y + bb.s / 2;
    const mx = cursor.x - r.left, my = cursor.y - r.top + box.scrollTop, dx = cx - mx, dy = cy - my, dist = Math.hypot(dx, dy), reach = bb.s * .5 + 70;
    if (dist < bb.s * .5 + 6 && Math.hypot(cursor.vx, cursor.vy) < 6) { bb.vx *= 0.8; bb.vy *= 0.8; }
    bb.vx += Math.sin(now / 900 + bb.phase) * 0.012;
    bb.vy += (-0.32 - bb.vy) * 0.02;
    bb.vx *= 0.96; bb.vy *= 0.97;
    bb.x += bb.vx; bb.y += bb.vy;
    if (bb.x < 0) { bb.x = 0; bb.vx = Math.abs(bb.vx) * .6; }
    if (bb.x > box.clientWidth - bb.s) { bb.x = box.clientWidth - bb.s; bb.vx = -Math.abs(bb.vx) * .6; }
    if (bb.y < box.scrollTop - bb.s) { bb.el.remove(); bubbles.splice(bubbles.indexOf(bb), 1); continue; }
    bb.el.style.transform = `translate3d(${bb.x}px,${bb.y}px,0)`;
  }
  if (bubbles.length) bubbleRaf = requestAnimationFrame(stepBubbles);
}
// pointerdown, because a floating bubble rarely gets a full click
document.addEventListener('pointerdown', e => {
  if (e.target.closest('.max .detail:has(.vdino), .sheet.on .detail:has(.vdino)') && !e.target.closest('a, button:not(.vbub)')) sweeping = true;
  const p = e.target.closest('.vbub'); if (!p) return;
  e.stopPropagation(); e.preventDefault();
  const bb = bubbles.find(x => x.el === p); if (bb) popBubble(bb);
}, true);
let sweeping = false;
document.addEventListener('pointerup', () => { sweeping = false; });
document.addEventListener('pointermove', e => {
  if (sweeping) for (const bb of bubbles) {
    if (bb.popped || !bb.el.parentElement) continue;
    const r = bb.el.getBoundingClientRect();
    if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < r.width / 2 + 6) popBubble(bb);
  }
}, { passive: true });
document.addEventListener('pointermove', e => {
  cursor.vx = e.clientX - cursor.x; cursor.vy = e.clientY - cursor.y;
  if (Math.abs(cursor.vx) > 300 || Math.abs(cursor.vy) > 300) cursor.vx = cursor.vy = 0;
  cursor.x = e.clientX; cursor.y = e.clientY;
  const speed = Math.hypot(cursor.vx, cursor.vy);
  if (speed < 8) return;
  for (const bb of bubbles) {
    if (bb.popped || !bb.el.parentElement) continue;
    const r = bb.el.parentElement.getBoundingClientRect();
    const ex = cursor.x - r.left, ey = cursor.y - r.top + bb.el.parentElement.scrollTop, k = Math.max(0, Math.min(1,
      ((bb.x + bb.s / 2 - ex + cursor.vx) * cursor.vx + (bb.y + bb.s / 2 - ey + cursor.vy) * cursor.vy) / (speed * speed)));
    const px = ex - cursor.vx + cursor.vx * k, py = ey - cursor.vy + cursor.vy * k;
    const d = Math.hypot(bb.x + bb.s / 2 - px, bb.y + bb.s / 2 - py), reach = bb.s * .5 + 50;
    if (d < reach) { const f = (1 - d / reach) * Math.min(speed, 60) * 0.2; bb.vx += cursor.vx / speed * f; bb.vy += cursor.vy / speed * f; }
  }
}, { passive: true });
document.addEventListener('click', e => {
  if (e.target.closest('.vbub')) { e.stopPropagation(); return; }
  const d = e.target.closest('.vdino'); if (!d) return;
  e.stopPropagation();
  d.classList.remove('puff'); void d.offsetWidth; d.classList.add('puff'); tone(330 + Math.random() * 120);
  const box = d.parentElement;
  const blow = () => {
    if (bubbles.filter(x => !x.popped).length >= 25) return;
    const s = 38 + Math.random() * 46, el = document.createElement('button');
    el.className = 'vbub'; el.setAttribute('aria-label', 'Pop the bubble'); el.style.width = s + 'px';
    el.innerHTML = '<img src="assets/bubble.webp" alt="">';
    const from = d.getBoundingClientRect(), r = box.getBoundingClientRect();
    const bb = { el, s, x: from.left - r.left - Math.random() * 40, y: from.top - r.top + box.scrollTop + from.height * .3 + Math.random() * 20,
                 vx: -(0.4 + Math.random() * 0.6), vy: -(0.2 + Math.random() * 0.3), phase: Math.random() * 6 };
    el.style.transform = `translate3d(${bb.x}px,${bb.y}px,0)`;
    box.appendChild(el); bubbles.push(bb);
    if (!bubbleRaf) bubbleRaf = requestAnimationFrame(stepBubbles);
  };
  blow();
});
$('#hintSound').addEventListener('click', () => soundBtn.click());
