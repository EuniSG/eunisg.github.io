// list view
$('#groups').innerHTML = SECTIONS.map(s => `
  <section class="group" id="${s.id}" style="--c:${s.c}">
    <div class="ghead"><span class="bar2"></span><h2>${s.title}</h2></div>
    <div class="grid">
      ${s.items.map(k => { const it = ITEMS[k]; return `
        <article class="item${it.flat ? ' flat' : ''}" style="--c:${it.c}" data-tags="${it.nofilter ? '*' : it.tags.join('|')}" data-note="${it.note}">
          <div class="itop" data-id="${k}"><span class="mini">${MOTIF[it.m]}</span>
            <div><h3>${it.full || it.title}</h3><span class="meta">${it.meta}</span></div></div>
          ${it.flat ? bodyHtml(it) + (it.links ? `<div class="links">${it.links.join('')}</div>` : '') : `<p>${it.short}</p>`}
          ${it.wip ? '<span class="wip">update in progress</span>' : ''}
          ${tagsHtml(it.tags)}
          ${it.flat ? '' : `<button class="more" style="--c:${it.c}" aria-label="More about ${esc(it.full || it.title)}">more →</button>`}
        </article>`; }).join('')}
    </div>
    <p class="empty" hidden>Nothing here with this tag.</p>
  </section>`).join('');
document.querySelectorAll('.item').forEach(el => {
  el.addEventListener('pointerenter', () => tone(+el.dataset.note));
  if (!el.classList.contains('flat')) el.addEventListener('click', e => { if (!e.target.closest('a')) openSheet(el.querySelector('.itop').dataset.id, el); });
});

// list detail sheet
const sheet = $('#sheet'), scrim = $('#scrim');
let sheetFrom = null;
function openSheet(id, from) {
  const it = ITEMS[id]; sheetFrom = from;
  sheet.style.setProperty('--c', it.c);
  sheet.innerHTML = `<div class="bar"><button class="light r" aria-label="Close ${esc(it.title)}"></button><span class="light y" aria-hidden="true"></span><span class="light g" aria-hidden="true"></span>
    <span class="t">${it.title}</span>${pagerHtml(canOpen(SECTIONS.find(s => s.items.includes(id)).items), id)}<span class="m">${it.bar}</span></div>${detailHtml(it, 'sheetTitle')}`;
  sheet.classList.add('on'); scrim.classList.add('on'); document.body.style.overflow = 'hidden';
  sheet.querySelector('.light.r').addEventListener('click', closeSheet);
  sheet.querySelectorAll('.pager button').forEach(b => b.addEventListener('click', () => { openSheet(b.dataset.to, from); sheet.querySelector(`[data-dir="${b.dataset.dir}"]`).focus({ preventScroll:true }); }));
  sheet.querySelector('.light.r').focus({ preventScroll:true });
  tone(it.note); tone(it.note * 1.5, 0.08);
}
function closeSheet() {
  if (!sheet.classList.contains('on')) return;
  sheet.classList.remove('on'); scrim.classList.remove('on'); document.body.style.overflow = '';
  if (sheetFrom) sheetFrom.querySelector('.more').focus({ preventScroll:true });
}
scrim.addEventListener('click', closeSheet);

const all = Object.values(ITEMS).filter(it => !it.nofilter);
const counts = {};
all.forEach(it => it.tags.forEach(t => counts[t] = (counts[t] || 0) + 1));
const tags = Object.keys(counts).filter(t => counts[t] > 1).sort((a, b) => counts[b] - counts[a]);
const fEl = $('#filters');
fEl.innerHTML = '<span class="lab">filter</span>' +
  `<button class="chip" aria-pressed="true" data-t="">All<sup>${all.length}</sup></button>` +
  tags.map(t => `<button class="chip" aria-pressed="false" data-t="${t}">${t}<sup>${counts[t]}</sup></button>`).join('');
fEl.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  fEl.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
  const t = b.dataset.t;
  document.querySelectorAll('section.group').forEach(sec => {
    const items = sec.querySelectorAll('.item');
    let shown = 0;
    items.forEach(it => { const tg = it.dataset.tags; const ok = !t || tg === '*' || tg.split('|').includes(t); it.hidden = !ok; if (ok) shown++; });
    sec.hidden = shown === 0;
  });
  tone(330 + 20 * tags.indexOf(t));
});

// the dock in the list: scroll to a section, and mark the one in view
let chosen = null;
const places = GROUPS.map(g => ({ id:g.id, el:document.querySelector(`.itop[data-id="${g.items[0]}"]`).closest('section') }));
const markPlace = el => mark(...places.filter(p => p.el === el).map(p => p.id));
function goToSection(id) {
  const el = places.find(p => p.id === id).el;
  if (!el.offsetHeight) fEl.querySelector('.chip').click();
  chosen = el; markPlace(el); tone(GROUPS.find(g => g.id === id).note);
  scrollTo({ top:scrollY + el.getBoundingClientRect().top - fEl.offsetHeight, behavior:'smooth' });
}
function markSection() {
  if (!document.body.classList.contains('list')) return;
  const line = innerHeight * .5, end = scrollY + innerHeight > document.documentElement.scrollHeight - 40;
  const seen = places.map(p => p.el).filter(el => el.offsetHeight && el.getBoundingClientRect().top < line);
  markPlace(end && chosen || seen.pop() || places[0].el);
}
addEventListener('scroll', () => requestAnimationFrame(markSection), { passive:true });
['wheel', 'touchmove'].forEach(t => addEventListener(t, () => { chosen = null; }, { passive:true }));
