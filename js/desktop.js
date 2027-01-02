// dock
const dock = $('#dock');
dock.innerHTML = DOCK.map((d, i) => d.sep ? '<span class="sep" aria-hidden="true"></span>' :
  `<a href="#${d.id}" data-g="${d.id}" aria-label="${d.label}" style="--c:${d.c}"><span class="icon">${MOTIF[d.icon]}</span><span class="lbl">${d.label}</span><span class="run" aria-hidden="true"></span></a>`).join('');
dock.addEventListener('click', e => {
  const a = e.target.closest('a[data-g]'); if (!a) return;
  e.preventDefault(); go(a.dataset.g);
});
dock.querySelectorAll('a[data-g]').forEach(a => a.addEventListener('pointerenter', () => tone(GROUPS.find(g => g.id === a.dataset.g).note)));

const mark = (...ids) => dock.querySelectorAll('a[data-g]').forEach(a => a.setAttribute('aria-current', ids.includes(a.dataset.g)));
const go = id => document.body.classList.contains('list') ? goToSection(id) : openGroup(id, true);

// windows
const desk = $('#desk'), winsEl = $('#wins');
let current = null, z = 10, maxed = null, pageAt = 0;

function winHtml(it, mode, ids) {
  return `<article class="win ${mode} enter${it.flat ? ' flat' : ''}" data-id="${it.id}" style="--c:${it.c}" aria-labelledby="t-${it.id}">
    <div class="bar">
      <button class="light r" aria-label="Close ${esc(it.title)} details"></button>
      <span class="light y" aria-hidden="true"></span>
      ${it.flat ? '<button class="light g" disabled aria-label="Nothing more to open"></button>' : `<button class="light g" aria-label="Open ${esc(it.title)}" aria-expanded="false"></button>`}
      <span class="t" id="t-${it.id}">${it.title}</span>${it.flat ? '' : pagerHtml(ids, it.id)}<span class="m">${it.bar}</span>
    </div>
    <div class="wbody">
      <div class="stage"><span class="mot">${MOTIF[it.m]}</span></div>
      ${it.flat ? `<div class="flatbody">${bodyHtml(it)}${it.links ? `<div class="links">${it.links.join('')}</div>` : ''}</div>` : `<p class="wline">${it.short}</p>`}
      ${it.wip ? '<span class="wip">update in progress</span>' : ''}
      ${tagsHtml(it.tags, mode === 'compact' ? 3 : 4)}
      ${it.flat ? '' : '<button class="more">more →</button>'}
    </div>
    ${it.flat ? '' : detailHtml(it)}
    ${it.id === 'charmz' ? '<span class="charm wcharm"><i></i><img class="hang" src="assets/charmz-c.webp" alt="Charmz logo. Click it to swing it." width="289" height="461" draggable="false"></span>' : ''}
    ${it.id === 'rawrndry' ? '<button class="wdino" aria-label="Poke the dino"><img src="assets/rawrndry-dino.webp" alt="" width="48" height="60" draggable="false"></button>' : ''}
    ${it.id === 'stiffnt' ? `<button class="steven" aria-label="Poke Steven the cat">
      <img class="stv" src="assets/steven-carried.png" alt="" width="40" height="57" draggable="false">
      <span class="bubble" aria-live="polite"></span></button>` : ''}
  </article>`;
}

function layout() {
  const ws = [...winsEl.querySelectorAll('.win')], hello = $('.hello');
  winsEl.classList.remove('snug', 'tight'); hello.classList.remove('above');
  if (isPhone() || maxed || !ws.length) return placeKeys();
  const W = desk.clientWidth, H = desk.clientHeight, n = ws.length;
  const cols = n > 6 ? 4 : Math.min(n, 3), rows = Math.ceil(n / cols);
  const besideName = W >= (n > 6 ? 1400 : 1280);
  const side = besideName || n <= 6 ? 24 : Math.max(24, (W - 1180) / 2);
  const x0 = besideName ? (n > 6 ? 410 : Math.max(440, W * 0.3)) : side, x1 = W - side;
  const colW = (x1 - x0) / cols;
  const ww = n === 1 ? Math.min(460, colW - 24) : n > 3 ? Math.min(270, colW - 18) : Math.min(300, colW - 24);
  const stagger = rows === 1 ? [0, 64, 24] : [0, 22, 8, 16];
  hello.classList.toggle('above', !besideName);
  const top = !besideName ? 122 : n === 1 ? 60 : 48, free = H - top - 124;

  winsEl.classList.add('measuring');
  ws.forEach(w => w.style.width = ww + 'px');
  const heights = () => Array.from({ length: rows }, (_, r) => Math.max(...ws.slice(r * cols, (r + 1) * cols).map((w, c) => w.offsetHeight + stagger[c])));
  const total = hs => hs.reduce((a, b) => a + b, 0) + 14 * (rows - 1);
  let hs = heights();
  for (const less of ['snug', 'tight']) {
    if (total(hs) <= free) break;
    winsEl.classList.remove('snug'); winsEl.classList.add(less); hs = heights();
  }
  const gap = 14 + Math.max(0, Math.min(34, (free - total(hs)) / rows));
  void winsEl.offsetWidth; winsEl.classList.remove('measuring');

  let y = top + (n === 1 ? Math.max(0, free - total(hs)) * .42 : 0);
  hs.forEach((h, r) => {
    const row = ws.slice(r * cols, (r + 1) * cols), inset = (cols - row.length) * colW / 2;
    row.forEach((w, c) => {
      w.style.left = Math.round(x0 + inset + c * colW + (colW - ww) / 2) + 'px';
      w.style.top = Math.round(y + stagger[c]) + 'px';
    });
    y += h + gap;
  });
  placeKeys();
}

function front(w) {
  winsEl.querySelectorAll('.win').forEach(x => x.classList.remove('top'));
  w.classList.add('top'); w.style.zIndex = ++z;
}

function openGroup(id, user) {
  const g = GROUPS.find(x => x.id === id) || GROUPS[0];
  const alone = g.items.length === 1 && !ITEMS[g.items[0]].flat;
  if (alone && current === g.id) { maximize(winsEl.querySelector('.win')); return; }
  if (maxed) restore();
  if (current === g.id) { winsEl.querySelectorAll('.win').forEach(w => flash(w)); tone(g.note); return; }
  current = g.id;
  const mode = g.items.length === 1 ? 'solo' : g.items.length > 3 ? 'compact' : '';
  winsEl.innerHTML = g.items.map(k => winHtml(ITEMS[k], mode, canOpen(g.items))).join('');
  const ws = [...winsEl.querySelectorAll('.win')];
  ws.forEach((w, i) => { w.style.animationDelay = (i * 60) + 'ms'; w.addEventListener('animationend', () => { w.classList.remove('enter'); if (w.classList.contains('flat')) flash(w); }, { once:true }); wire(w); });
  layout();
  front(ws[Math.min(1, ws.length - 1)]);
  if (alone) maximize(ws[0], false);
  mark(g.id);
  if (user) {
    g.items.forEach((k, i) => tone(ITEMS[k].note, i * 0.07));
    setHash(g.id === 'apps' ? location.pathname : '#' + g.id);
  }
}

function maximize(w, loud = true) {
  if (maxed === w) return;
  if (maxed) restore();
  if (isPhone()) pageAt = scrollY;
  maxed = w; front(w);
  w.classList.add('max'); desk.classList.add('has-max');
  w.querySelector('.light.g').setAttribute('aria-expanded', 'true');
  const hanging = w.querySelector('.detail .hang'); if (hanging) kick(hanging, 1.6);
  if (!loud) return;
  tone(ITEMS[w.dataset.id].note); tone(ITEMS[w.dataset.id].note * 1.5, 0.08);
  setTimeout(() => w.querySelector('.light.r').focus({ preventScroll:true }), 50);
}
function restore() {
  if (!maxed) return;
  const w = maxed; maxed = null;
  w.classList.remove('max'); desk.classList.remove('has-max');
  layout();
  w.querySelector('.light.g').setAttribute('aria-expanded', 'false');
  if (isPhone()) scrollTo(0, pageAt);
  w.querySelector('.light.g').focus({ preventScroll:true });
}
function goTo(id, dir) {
  const w = winsEl.querySelector(`[data-id="${id}"]`);
  maximize(w, false);
  winsEl.classList.add('measuring'); void w.offsetWidth; winsEl.classList.remove('measuring');
  tone(ITEMS[id].note);
  w.querySelector(`[data-dir="${dir}"]`).focus({ preventScroll:true });
}
function flash(el) { el.classList.remove('play'); void el.offsetWidth; el.classList.add('play'); setTimeout(() => el.classList.remove('play'), 2200); }
function nope(w) { w.classList.remove('nope'); void w.offsetWidth; w.classList.add('nope'); tone(147); }

function wire(w) {
  const it = ITEMS[w.dataset.id];
  w.addEventListener('pointerdown', () => front(w));
  w.addEventListener('pointerenter', () => { if (!maxed) tone(it.note); });
  w.querySelector('.light.g').addEventListener('click', e => { e.stopPropagation(); if (it.flat) { nope(w); return; } maxed === w ? restore() : maximize(w); });
  w.querySelector('.light.r').addEventListener('click', e => { e.stopPropagation(); maxed === w ? restore() : nope(w); });
  w.querySelectorAll('.pager button').forEach(b => b.addEventListener('click', () => goTo(b.dataset.to, b.dataset.dir)));
  w.querySelector('.wbody').addEventListener('click', e => { if (!it.flat && !e.target.closest('a')) maximize(w); });
  const bar = w.querySelector('.bar');
  bar.addEventListener('dblclick', e => { if (it.flat || e.target.closest('button')) return; maxed === w ? restore() : maximize(w); });
  bar.addEventListener('pointerdown', e => {
    if (isPhone() || maxed || e.target.closest('button')) return;
    e.preventDefault(); bar.setPointerCapture(e.pointerId); w.classList.add('dragging');
    w.dispatchEvent(new CustomEvent('stevenpose', { detail:'carried' }));
    const dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
    const move = ev => {
      w.style.left = Math.max(-w.offsetWidth + 80, Math.min(desk.clientWidth - 80, ev.clientX - dx)) + 'px';
      w.style.top = Math.max(8, Math.min(desk.clientHeight - 60, ev.clientY - dy)) + 'px';
    };
    const up = () => { w.classList.remove('dragging'); w.dispatchEvent(new CustomEvent('stevenpose', { detail:'carried' })); bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); };
    bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up);
  });
  const st = w.querySelector('.steven');
  if (st) {
    const bubble = st.querySelector('.bubble'), says = ['stretch your neck', 'nice stretch!', 'stretch your hands', 'purrr'];
    let pokes = 0, bt, pt;
    const img = st.querySelector('.stv');
    const pose = n => { img.src = 'assets/steven-' + n + '.png'; const big = n === 'carried' ? [40, 57] : [52, 62]; img.width = big[0]; img.height = big[1]; };
    w.addEventListener('stevenpose', e => pose(e.detail));
    st.addEventListener('pointerdown', e => e.stopPropagation());
    st.addEventListener('click', e => {
      e.stopPropagation();
      bubble.textContent = says[pokes++ % says.length]; bubble.classList.add('on');
      st.classList.remove('poked'); void st.offsetWidth; st.classList.add('poked');
      nudgeMore(st);
      pose('stretch'); clearTimeout(pt); pt = setTimeout(() => pose('carried'), 1400);
      tone([392, 440, 494, 349][(pokes - 1) % 4]);
      clearTimeout(bt); bt = setTimeout(() => bubble.classList.remove('on'), 1600);
    });
  }
}
addEventListener('resize', layout);
