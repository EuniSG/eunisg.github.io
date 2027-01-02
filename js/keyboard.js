const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ROW_START = [10, 5, 0];
const SCALE = [0, 2, 4, 7, 9];
const pitch = i => 262 * 2 ** (Math.floor(i / 5) + SCALE[i % 5] / 12);
const VOICE_ICON = {
  marimba:'<path d="M4 13V24M10 14V23M16 15V22M22 16V21" stroke-width="3"/><path d="M23 2L14 6"/><circle cx="12" cy="6.8" r="2" fill="currentColor"/>',
  piano:'<rect x="3" y="4" width="20" height="18" rx="2"/><path d="M9.7 22V14M16.3 22V14"/><path d="M9.7 4V13M16.3 4V13" stroke-width="4"/>',
  taps:'<circle cx="13" cy="13" r="2.6" fill="currentColor"/><path d="M8 8a7 7 0 0 0 0 10M18 8a7 7 0 0 1 0 10M4.5 4.5a12 12 0 0 0 0 17M21.5 4.5a12 12 0 0 1 0 17"/>'
};

const keysEl = document.createElement('div');
keysEl.className = 'keys';
keysEl.innerHTML = `<div class="kbar">
    <p class="khint"><svg viewBox="0 0 30 20" aria-hidden="true"><rect x="1" y="1" width="28" height="18" rx="3"/><path d="M6 7H6.1M11 7H11.1M16 7H16.1M21 7H21.1M25 7H25.1M9 13.5H21"/></svg>${matchMedia('(hover: hover)').matches ? 'play it with your keyboard' : 'tap the keys'}</p>
    <div class="voices" role="group" aria-label="Instrument"><span class="vname">${voice}</span>${Object.keys(VOICES).map(v =>
      `<button data-voice="${v}" aria-label="${v}" title="${v}" aria-pressed="${v === voice}"><svg viewBox="0 0 26 26" aria-hidden="true">${VOICE_ICON[v]}</svg></button>`).join('')}</div>
  </div>` + ROWS.map((row, r) => `<div class="krow">${[...row].map((c, i) =>
    `<div class="key" data-key="${c}" data-note="${pitch(ROW_START[r] + i)}" aria-hidden="true">${c}<b><span>${c}</span></b></div>`).join('')}</div>`).join('') +
  '<p class="credit">inspired by <br>Lullatone and <br>Jono Brandel</p>';

const keyFor = c => /^[a-z]$/i.test(c) && keysEl.querySelector(`[data-key="${c.toUpperCase()}"]`);
function press(key, color) {
  swap(key, key.offsetWidth * 0.62, key.offsetWidth * 0.8, color);
  tone(+key.dataset.note);
}

// a held key keeps playing and changing, faster and faster up to a limit
const holds = new Map();
function hold(key) {
  release(key);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let wait = 240;
  const again = () => {
    if (!keysVisible()) return release(key);
    press(key); holds.set(key, setTimeout(again, wait = Math.max(90, wait * .94)));
  };
  holds.set(key, setTimeout(again, 380));
}
function release(key) { clearTimeout(holds.get(key)); holds.delete(key); }
function releaseAll() { [...holds.keys()].forEach(key => { release(key); swapBack(key, 160); }); }

let held = null;
function letGo(wait) { if (held) { release(held); swapBack(held, wait > 0 ? wait : 260); } held = null; }
function overKeys(e) {
  const el = document.elementFromPoint(e.clientX, e.clientY), key = el && el.closest('.key');
  if (key === held) return;
  letGo();
  if (key) { held = key; press(key); if (e.buttons) hold(key); }
}
keysEl.addEventListener('pointerdown', e => {
  const before = held;
  overKeys(e);
  if (held && held === before) { press(held); hold(held); }
});
keysEl.addEventListener('pointermove', overKeys);
keysEl.addEventListener('pointerleave', letGo);
keysEl.addEventListener('pointercancel', letGo);
keysEl.addEventListener('pointerup', e => { if (e.pointerType === 'mouse') { if (held) release(held); } else letGo(420); });

// no instrument looks chosen while the sound is off
function markVoice() {
  keysEl.querySelectorAll('[data-voice]').forEach(x => x.setAttribute('aria-pressed', soundOn && x.dataset.voice === voice));
  keysEl.querySelector('.vname').textContent = soundOn ? voice : '';
}
markVoice();
keysEl.addEventListener('click', e => {
  const b = e.target.closest('[data-voice]'); if (!b) return;
  voice = b.dataset.voice;
  if (soundOn) markVoice(); else soundBtn.click();
  [5, 7, 9].forEach((n, i) => tone(pitch(n), 0.2 + i * 0.12));
});

function keysVisible() {
  const r = keysEl.getBoundingClientRect();
  return r.width > 0 && r.top < innerHeight && r.bottom > 0 && !sheet.classList.contains('on');
}
addEventListener('keydown', e => {
  if (e.metaKey) releaseAll();
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || !keysVisible()) return;
  const key = keyFor(e.key); if (!key) return;
  keysEl.classList.add('played'); press(key); hold(key);
});
addEventListener('keyup', e => { const key = keyFor(e.key); if (key) { release(key); swapBack(key, 160); } });
addEventListener('blur', releaseAll);

let typing = 0;
function typeWord(btn) {
  const run = ++typing, letters = [...btn.dataset.word].map(keyFor).filter(Boolean), step = 95;
  const color = btn.parentElement.style.getPropertyValue('--t');
  letters.forEach((key, i) => setTimeout(() => { if (run === typing) { press(key, color); swapBack(key, 300); } }, i * step));
}
document.addEventListener('pointerover', e => {
  const w = e.target.closest('.word');
  if (w && e.pointerType === 'mouse' && !w.contains(e.relatedTarget)) typeWord(w);
});
document.addEventListener('click', e => {
  const w = e.target.closest('.word'); if (!w) return;
  const fact = w.parentElement, open = fact.classList.toggle('open');
  fact.parentElement.classList.toggle('reading', open);
  w.setAttribute('aria-expanded', open);
  if (!matchMedia('(hover: hover)').matches) typeWord(w);
});

function placeKeys() {
  const list = document.body.classList.contains('list');
  if (list) $('main').append(keysEl); else desk.insertBefore(keysEl, dock);
  keysEl.hidden = !list && current !== 'about';
  keysEl.removeAttribute('style');
  desk.classList.toggle('playing', !list && !keysEl.hidden);
  if (list || keysEl.hidden || isPhone() || maxed) return;

  const ws = [...winsEl.querySelectorAll('.win')], beside = desk.clientWidth >= 1280;
  const left = beside ? 440 : 28, x1 = desk.clientWidth - 36, top = beside ? 48 : 122, gap = 16;
  const wide = Math.min(300, (x1 - left - gap * (ws.length - 1)) / ws.length);
  const x0 = Math.round(left + Math.max(0, x1 - left - ws.length * (wide + gap) + gap) / 2);
  winsEl.classList.add('measuring');
  ws.forEach((w, i) => Object.assign(w.style, { width:wide + 'px', height:'auto', left:x0 + i * (wide + gap) + 'px', top:top + 'px' }));
  const facts = winsEl.querySelector('.facts'), texts = [...facts.querySelectorAll('p')];
  facts.style.height = Math.max(150, 40 + Math.max(...texts.map(p => p.offsetHeight))) + 'px';
  const tall = Math.max(...ws.map(w => w.offsetHeight));
  ws.forEach(w => w.style.height = tall + 'px');
  void winsEl.offsetWidth; winsEl.classList.remove('measuring');

  const y = top + tall + 24, free = dock.offsetTop - 18 - y - 44 - 24;
  const size = Math.max(34, Math.min((ws.length * (wide + gap) - gap - 72) / 10, free / 3));
  const spare = Math.max(0, free - 3 * size), down = Math.min(44, spare * .4), apart = Math.min(22, spare * .25);
  ws.forEach(w => w.style.top = top + down + 'px');
  keysEl.style.cssText = `left:${x0}px;top:${y + down + apart}px;--k:${size.toFixed(1)}px`;
}
