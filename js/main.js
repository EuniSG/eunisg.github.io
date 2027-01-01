// view switch
function setView(v, user) {
  const list = v === 'list';
  document.body.classList.toggle('list', list);
  (list ? document.body : desk).append(dock);
  $('#vDesk').setAttribute('aria-pressed', !list);
  $('#vList').setAttribute('aria-pressed', list);
  if (list) { if (maxed) restore(); scrollTo(0, 0); markSection(); if (user) setHash('#list'); }
  else { if (!current) openGroup('apps'); else { layout(); mark(current); } if (user) setHash(current === 'apps' ? location.pathname : '#' + current); }
  placeKeys();
  if (user) tone(list ? 440 : 523);
}
$('#vDesk').addEventListener('click', () => setView('desk', true));
$('#vList').addEventListener('click', () => setView('list', true));
$('#skip').addEventListener('click', e => { e.preventDefault(); setView('list', true); $('#filters button').focus(); });

// the focus ring is only for people who move with Tab
addEventListener('keydown', e => { if (e.key === 'Tab') document.body.classList.add('tabbing'); }, true);
addEventListener('pointerdown', () => document.body.classList.remove('tabbing'), true);

// keys
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
  if (e.key === 'Escape') { if (sheet.classList.contains('on')) { closeSheet(); return; } if (maxed) { restore(); return; } }
  if (/^Arrow(Left|Right)$/.test(e.key)) {
    const open = sheet.classList.contains('on') ? sheet : maxed;
    const b = open && open.querySelector(`.pager [data-dir="${e.key === 'ArrowLeft' ? 'prev' : 'next'}"]`);
    if (b) { b.click(); return; }
  }
  if (/^[1-7]$/.test(e.key)) go(GROUPS[+e.key - 1].id);
});

// start
const h = location.hash.slice(1);
if (h === 'list' || h.startsWith('s-')) setView('list');
else { setView('desk'); openGroup(GROUPS.some(g => g.id === h) ? h : 'apps'); }
document.fonts && document.fonts.ready.then(layout);

const accents = ['#FF3D7F', '#E8FF4F', '#6B93FF', '#FF8A00']; let ai = 0;
$('#accentBtn').addEventListener('click', () => {
  ai = (ai + 1) % accents.length;
  document.documentElement.style.setProperty('--accent', accents[ai]);
  tone(440 + ai * 60);
});
addEventListener('load', () => setTimeout(() => {
  try { const n = performance.getEntriesByType('navigation')[0];
    $('#loadms').textContent = Math.round(n ? (n.domContentLoadedEventEnd || n.duration) : performance.now()) + ' ms';
  } catch (e) {}
}, 0));
$('#yr').textContent = new Date().getFullYear();
