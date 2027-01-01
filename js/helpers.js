const $ = s => document.querySelector(s);
const esc = s => s.replace(/"/g, '&quot;');
const isPhone = () => matchMedia('(max-width:820px)').matches;
const setHash = h => { try { history.replaceState(null, '', h); } catch (e) {} };
const tagsHtml = (t, max) => t.length ? `<ul class="tags">${t.slice(0, max || 99).map(x => `<li>${x}</li>`).join('')}</ul>` : '';
const factsHtml = facts => `<ul class="facts">${facts.map(f => `
  <li class="fact" style="--t:${f.c};--x:${f.at[0]}%;--y:${f.at[1]}%">
    <button class="word" data-word="${f.word}" aria-expanded="false">${f.word}<i aria-hidden="true"></i></button>
    <p>${f.text}</p>
  </li>`).join('')}</ul>`;
document.addEventListener('click', async e => {
  const b = e.target.closest('.copy'); if (!b) return;
  e.stopPropagation();
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch (err) { return; }
  b.classList.add('done'); b.setAttribute('aria-label', 'Copied');
  clearTimeout(b.timer);
  b.timer = setTimeout(() => { b.classList.remove('done'); b.setAttribute('aria-label', 'Copy email'); }, 1800);
});
const bodyHtml = it => [
  it.text ? `<p>${it.text}</p>` : '',
  it.paras ? it.paras.map(p => `<p>${p}</p>`).join('') : '',
  it.groups ? it.groups.map(g => `<h3>${g.title}${g.note ? `<small>${g.note}</small>` : ''}</h3><ul class="pts">${g.pts.map(p => `<li>${p}</li>`).join('')}</ul>`).join('') : '',
  it.points ? `<div class="points">${it.points.map((p, i) => `<details${i ? '' : ' open'}><summary>${p[0]}<i aria-hidden="true"></i></summary><p>${p[1]}</p></details>`).join('')}</div>` : '',
  it.role ? `<p class="role">${it.role}</p>` : '',
  it.facts ? factsHtml(it.facts) : ''
].join('');
const pagerHtml = (ids, id) => {
  if (ids.length < 2) return '';
  const i = ids.indexOf(id), prev = ITEMS[ids.at(i - 1)], next = ITEMS[ids[(i + 1) % ids.length]];
  return `<span class="pager"><button data-to="${prev.id}" data-dir="prev" aria-label="Previous: ${esc(prev.title)}">←<span>${ids.length > 2 ? prev.title : ''}</span></button><button data-to="${next.id}" data-dir="next" aria-label="Next: ${esc(next.title)}"><span>${next.title}</span>→</button></span>`;
};
const canOpen = ids => ids.filter(k => !ITEMS[k].flat);
const detailHtml = (it, titleId) => `
    <div class="detail">
      ${VIBE[it.id] ? `<div class="stage vibe v-${it.id}">${VIBE[it.id]}</div>` : `<div class="stage"><span class="mot">${MOTIF[it.m]}</span></div>`}
      <div class="dtext">
        <h2${titleId ? ` id="${titleId}"` : ''}>${it.full || it.title}</h2>
        <span class="meta">${it.meta}</span>
        ${it.chips ? `<div class="chips">${it.chips.map(c => chip(...c)).join('')}</div>` : ''}
        ${bodyHtml(it)}
        ${tagsHtml(it.tags)}
        ${it.links ? `<div class="links">${it.links.join('')}</div>` : ''}
        ${it.logo ? `<img class="lockup" src="${it.logo.src}" alt="${it.logo.alt}" width="${it.logo.w}" height="${it.logo.h}">` : ''}
      </div>
      ${it.id === 'stiffnt' ? '<button class="vsteven" aria-label="Steven. Drag him around, or poke him."><img src="assets/steven-stretch.webp" alt="" draggable="false"></button>' : ''}
      ${it.id === 'rawrndry' ? '<button class="vdino" aria-label="The dinosaur. Each click blows a bubble."><img src="assets/rawrndry-dino.webp" alt="" draggable="false"></button>' : ''}
      ${it.id === 'charmz' ? '<img class="vcharm hang" src="assets/charmz-c.webp" alt="Charmz logo. Click it to swing it." width="84" height="111" draggable="false">' : ''}
    </div>`;
