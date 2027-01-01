const C = {pink:'var(--pink)',lime:'var(--lime)',blue:'var(--blue)',orange:'var(--orange)',teal:'var(--teal)',sand:'var(--sand)',sea:'#4BA6FF',sun:'#FFC808',ink:'var(--ink)',accent:'var(--accent)'};
const MOTIF = {
  charm:'<svg class="swing" width="30" height="46" viewBox="0 0 60 92" aria-hidden="true"><line x1="30" y1="0" x2="30" y2="20" stroke="currentColor" stroke-width="4"/><circle cx="30" cy="25" r="5" fill="none" stroke="currentColor" stroke-width="4"/><g transform="translate(30 58) rotate(-10)"><path d="M-15 -22 h30 v4 h4 v36 h-4 v4 h-30 v-4 h-4 v-36 h4 z" fill="currentColor"/><path d="M-9 -13 h18 v7 h-11 v12 h11 v7 h-18 z" fill="#0E0E0E"/></g></svg>',
  cat:'<svg class="nod" width="36" height="32" viewBox="0 0 40 36" aria-hidden="true"><path d="M7 34 C2 34 2 27 3 21 L5 3 L15 12 C18 11 22 11 25 12 L35 3 L37 21 C38 27 38 34 33 34 Z" fill="currentColor"/><circle cx="14" cy="22" r="3.6" fill="#0E0E0E"/><circle cx="26" cy="22" r="3.6" fill="#0E0E0E"/></svg>',
  wave:'<svg class="chomp" width="46" height="31" viewBox="0 0 60 40" aria-hidden="true"><path d="M3 38 C3 20 10 7 24 7 C32 7 38 11 46 13 L57 17 C59 21 57 24 52 24 L36 24 L34 30 C30 36 22 38 14 38 Z" fill="currentColor"/><circle cx="22" cy="17" r="4.5" fill="#0E0E0E"/><circle cx="23.5" cy="16" r="1.4" fill="currentColor"/><circle cx="52" cy="17" r="1.3" fill="#0E0E0E"/><path d="M40 24 l2.5 5 l2.5 -5 z" fill="currentColor"/></svg>',
  pill:'<svg class="dropbar" width="24" height="24" viewBox="0 0 26 26" aria-hidden="true"><rect x="7" y="2" width="12" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
  learn:'<svg class="nod" width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 9C10.5 7 4 7.6 4 14C4 19 7.4 23.4 10 23.4C11.3 23.4 11.9 22.8 13 22.8S14.7 23.4 16 23.4C18.6 23.4 22 19 22 14C22 7.6 15.5 7 13 9Z"/><path d="M13 9C13 6.4 13.8 4 16 2.8"/></svg>',
  patrones:'<img class="spin" src="assets/patrones-hermosos.svg" alt="" width="34" height="34" draggable="false">',
  trophy:'<svg class="nod" width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M8 3H20V11A6 6 0 0 1 8 11ZM12.5 16H15.5V20H12.5ZM8.5 20H19.5V24.5H8.5Z" fill="currentColor"/><path d="M8 5.5H4V8A4.5 4.5 0 0 0 8.5 12.5M20 5.5H24V8A4.5 4.5 0 0 1 19.5 12.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  medal:'<svg class="swing" width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M6 2H11.5L14 8.5L16.5 2H22L17.5 12H10.5Z" fill="currentColor"/><circle cx="14" cy="18.5" r="6" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="14" cy="18.5" r="2.2" fill="currentColor"/></svg>',
  ribbon:'<svg class="nod" width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M9 15L5.5 25.5L9.8 23.8L12 27L14 20L16 27L18.2 23.8L22.5 25.5L19 15Z" fill="currentColor"/><circle cx="14" cy="10" r="8.5" fill="currentColor"/><circle cx="14" cy="10" r="4.2" fill="#0E0E0E"/></svg>',
  talentsea:'<img class="nod" src="assets/talentsea.svg" alt="" width="27" height="34" draggable="false">',
  aever:'<img class="nod" src="assets/aever.svg" alt="" width="46" height="27" draggable="false">',
  dots:'<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle class="gd" cx="15" cy="15" r="3" fill="currentColor" style="transform:translate(-9px,-9px)"/><circle class="gd" cx="15" cy="15" r="3" fill="currentColor" style="transform:translate(9px,-8px)"/><circle class="gd" cx="15" cy="15" r="3" fill="currentColor" style="transform:translate(-8px,9px)"/><circle class="gd" cx="15" cy="15" r="3" fill="currentColor" style="transform:translate(9px,9px)"/></svg>',
  star:'<svg class="spin" width="24" height="24" viewBox="0 0 110 110" aria-hidden="true"><path d="M55 5 L66 42 L105 42 L73 64 L85 102 L55 79 L25 102 L37 64 L5 42 L44 42 Z" fill="currentColor"/></svg>',
  tree:'<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path class="growp g1" style="--l:12px" d="M15 28 V16"/><path class="growp g2" style="--l:11.4px" d="M15 16 L7 8"/><path class="growp g2" style="--l:11.4px" d="M15 16 L23 8"/><path class="growp g3" style="--l:6.8px" d="M7 8 L4 2"/><path class="growp g3" style="--l:6.8px" d="M7 8 L10 2"/><path class="growp g3" style="--l:6.8px" d="M23 8 L20 2"/><path class="growp g3" style="--l:6.8px" d="M23 8 L26 2"/></g></svg>',
  dot:'<span style="width:12px;height:12px;border-radius:50%;background:currentColor;display:block"></span>',
  me:'<span class="mono" style="font-size:18px;font-weight:700;color:var(--ink)">E<span class="blink">_</span></span>',
  key:'<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="2" y="2" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8.5 17.5H17.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
  mail:'<svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><rect x="2" y="2" width="24" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M3 4 L14 12 L25 4" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
  apps:'<span class="hop" style="width:9px;height:9px;border-radius:3px;background:var(--pink)"></span><span class="hop" style="width:9px;height:9px;border-radius:3px;background:var(--lime)"></span><span class="hop" style="width:9px;height:9px;border-radius:3px;background:var(--blue)"></span>'
};

const CLOUD = 'M70 190 C26 190 4 160 14 126 C24 94 56 82 84 90 C92 48 130 24 172 32 C200 4 262 4 290 44 C330 34 374 62 374 104 C408 114 418 166 386 190 Z';
const VIBE = {
  academy: `<div class="sun"></div><div class="sea"></div>
    <svg class="palm" viewBox="0 0 200 420" aria-hidden="true"><path d="M112 420C122 300 116 200 88 112L98 108C134 200 142 300 136 420Z" fill="#7A5236"/><g fill="#3F6B52"><path d="M94 110C70 66 30 60 2 92C34 84 62 92 94 110Z"/><path d="M94 110C62 100 20 124 16 172C38 140 62 122 94 110Z"/><path d="M94 110C84 62 58 34 20 32C54 50 74 76 94 110Z"/></g><g fill="#5B8A67"><path d="M94 110C106 60 144 36 186 52C150 58 120 78 94 110Z"/><path d="M94 110C136 92 180 112 192 156C162 128 130 114 94 110Z"/><path d="M94 110C124 124 142 156 138 196C122 162 110 136 94 110Z"/></g></svg>
    <div class="apps"><div class="mac"><img src="assets/stiffnt-nice-stretch.webp" alt="Stiffn't on the Mac"></div>
    <div class="ph"><img src="assets/charmz-pile.webp" alt="Charmz on the iPhone"></div>
    <div class="wide"><img src="assets/rawrndry-river.webp" alt="Rawrndry on the iPhone, sideways"></div></div>
    <div class="foot"><span>CBL</span><span>Market</span><span>UX</span><span>UI</span><img src="assets/academy-binus.webp" alt="BINUS University and Apple Developer Academy"></div>`,
  oracle: `<div class="tower" aria-hidden="true">${[60,120,180,240,300,360,420,480,540,600].map(t => `<i style="top:${t}px"></i>`).join('')}<b></b></div>
    <span class="pt" aria-hidden="true"></span><span class="pt" style="animation-delay:1.2s" aria-hidden="true"></span><span class="pt" style="animation-delay:2.4s" aria-hidden="true"></span>
    <svg class="cloud" viewBox="0 0 420 200" aria-hidden="true"><defs><linearGradient id="vcf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".26"/><stop offset="1" stop-color="#9FC4FF" stop-opacity=".06"/></linearGradient></defs><path d="${CLOUD}" fill="url(#vcf)" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/><path d="M98 96 C108 64 138 46 170 52" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".6"/></svg>
    <div class="panel"><span class="k">metrics · cloud resource utilization</span>
      <svg class="spark" viewBox="0 0 300 46" aria-hidden="true"><path d="M0 34 L30 30 L60 36 L90 22 L120 26 L150 14 L180 20 L210 8 L240 16 L270 6 L300 12" fill="none" stroke="#FF6B5A" stroke-width="2.5"/></svg></div>`,
  charmz: `<div class="dots"></div><div class="glow"></div>
    <div class="ph p1"><img src="assets/charmz-bag.webp" alt="Charmz: the bag with charms hanging" loading="lazy"></div>
    <div class="ph p2"><img src="assets/charmz-pile.webp" alt="Charmz: the open bag, charms colliding" loading="lazy"></div>
    <div class="ph p3"><img src="assets/charmz-detail.webp" alt="Charmz: a charm's detail" loading="lazy"></div>
`,
  rawrndry: `<div class="paper"></div>
    <span class="leaf" style="left:-18px;top:40%;width:70px;height:40px;transform:rotate(30deg)" aria-hidden="true"></span>
    <span class="leaf" style="right:-14px;top:20px;width:60px;height:34px;transform:rotate(-20deg);background:#A3B97A" aria-hidden="true"></span>
    <div class="shots"><div class="shot s1"><img src="assets/rawrndry-order.webp" alt="Rawrndry: a caveman client orders a wash" loading="lazy"></div>
    <div class="shot s2"><img src="assets/rawrndry-river.webp" alt="Rawrndry: washing clothes by the river" loading="lazy"></div></div>
    <div class="river" aria-hidden="true"><i></i></div>`,
  stiffnt: `<div class="rays" aria-hidden="true"></div>
    <div class="pile"><div class="sw w1"><img src="assets/stiffnt-accessories.webp" alt="Stiffn't: accessories for Steven" loading="lazy"></div>
    <div class="sw w2"><img src="assets/stiffnt-nice-stretch.webp" alt="Stiffn't: Nice Stretch, a coin earned" loading="lazy"></div></div>`
};
