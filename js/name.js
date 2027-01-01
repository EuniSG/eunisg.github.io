const FACES = [
  { fontFamily:"'Mona Sans'", fontWeight:800, fontStretch:'75%' },
  { fontFamily:"'Tektur'", fontWeight:600, fontStretch:'100%' },
  { fontFamily:"'Archivo'", fontWeight:700, fontStretch:'62%' },
  { fontFamily:"'IBM Plex Mono'", fontWeight:700, fontStretch:'100%' }
];
const BOXES = [C.pink, C.lime, C.blue, C.orange, C.teal];
const nameEl = $('#name');
nameEl.innerHTML = ['Eunice', 'Santos'].map((word, i) =>
  `<span class="row" aria-hidden="true">${[...word].map(c => `<span class="letter">${c}<b><span>${c}</span></b></span>`).join('')}${i ? '<span class="blink">_</span>' : ''}</span>`).join('');
FACES.forEach(f => document.fonts.load(`${f.fontWeight} 60px ${f.fontFamily}`, 'EuniceSatos'));

let lit = null;
const others = (list, last) => (last + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
let face = 0, box = 0;
function swap(el, size, room, color) {
  const b = el.querySelector('b');
  face = others(FACES, face); box = others(BOXES, box);
  Object.assign(b.style, FACES[face], { fontSize: size + 'px' });
  const fit = room / b.firstElementChild.offsetWidth;
  if (fit < 1) b.style.fontSize = size * Math.max(0.62, fit) + 'px';
  el.style.setProperty('--box', color || BOXES[box]);
  clearTimeout(el.timer);
  el.classList.add('on');
}
const swapBack = (el, wait) => { clearTimeout(el.timer); el.timer = setTimeout(() => el.classList.remove('on'), wait); };
const light = letter => swap(letter, parseFloat(getComputedStyle(nameEl).fontSize) * 0.84, letter.offsetWidth);
function unlight(wait) {
  if (lit) swapBack(lit, wait);
  lit = null;
}
function touchName(e) {
  const under = document.elementFromPoint(e.clientX, e.clientY), letter = under && under.closest('.letter');
  if (letter === lit) return;
  unlight(420);
  if (letter) { lit = letter; light(letter); }
}
nameEl.addEventListener('pointerdown', touchName);
nameEl.addEventListener('pointermove', touchName);
nameEl.addEventListener('pointerleave', e => unlight(e.pointerType === 'mouse' ? 420 : 900));
