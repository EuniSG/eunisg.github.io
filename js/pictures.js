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
const USAGE = 'M0 58L24 52L48 60L72 38L96 46L120 30L144 36L168 22L192 31L216 14L240 24L264 10L288 17';
const VIBE = {
  academy: `<div class="board">
      <svg class="ink" viewBox="0 0 600 620" aria-hidden="true"><path d="M268 96C292 76 310 74 330 84"/><path d="M150 286C146 296 146 302 148 311M138 301L148 313L158 302"/><path d="M28 27C90 16 220 20 268 34C292 90 286 210 276 272C200 286 80 280 34 268C22 190 20 90 30 24" stroke-dasharray="1 9"/></svg>
      <p class="y n1"><b>challenge</b></p><p class="y n2"><b>who is<br>it for?</b></p><p class="y n3"><b>what<br>already<br>exists?</b></p><p class="p n4"><b>let's<br>try it</b></p>
      <img class="s1" src="assets/stiffnt-nice-stretch.webp" alt="Stiffn't">
      <img class="s2" src="assets/charmz-pile.webp" alt="Charmz">
      <img class="s3" src="assets/rawrndry-river.webp" alt="Rawrndry">
      <p class="b n5"><b>Force Touch<br>trackpad<br>purr</b></p><p class="g n6"><b>blow to<br>dry</b></p><p class="p n7"><b>swap with<br>a friend</b></p>
      <img class="lock" src="assets/academy-binus.webp" alt="BINUS University and Apple Developer Academy">
      <div class="card"><svg viewBox="0 0 180 122" role="img" aria-label="Postcard from Bali"><rect width="180" height="122" fill="#FBF6EA"/><svg x="7" y="7" width="166" height="108" viewBox="0 0 166 108"><rect width="166" height="108" fill="#2E8C96"/><path d="M0 40C24 30 40 46 62 42S104 20 126 28S154 30 166 20V108H0Z" fill="#62B7B4"/><path d="M0 62C22 52 44 68 66 62S108 42 130 50S156 50 166 42V108H0Z" fill="#FBF6EA"/><path d="M0 68C22 58 44 74 66 68S108 48 130 56S156 56 166 48V108H0Z" fill="#E9CB94"/><g transform="translate(128 82)"><ellipse cx="4" cy="5" rx="15" ry="14" fill="#CDAA70"/><circle r="14" fill="#F4F1EA"/><path d="M0 0L0-14A14 14 0 0 1 12.1-7ZM0 0L12.1 7A14 14 0 0 1 0 14ZM0 0L-12.1 7A14 14 0 0 1-12.1-7Z" fill="#E2553D"/><circle r="1.8" fill="#2B2620"/></g><rect x="97" y="86" width="9" height="17" rx="1.5" transform="rotate(-24 101 94)" fill="#3E6FB0"/><g transform="translate(18 104)" fill="#2F6B4F"><path d="M0 0C-12-6-20-16-20-28C-8-24 0-14 0 0ZM0 0C-4-14 0-28 10-36C14-22 10-8 0 0ZM0 0C6-12 18-20 32-20C28-8 14 0 0 0Z"/></g><text x="9" y="36" font-size="38" letter-spacing="1" fill="#FBF6EA">Bali</text></svg></svg></div>
    </div>`,
  oracle: `<svg viewBox="0 0 600 620" aria-hidden="true">
      <defs><linearGradient id="ocloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A5F8C"/><stop offset="1" stop-color="#1B2D52"/></linearGradient>
      <linearGradient id="oline" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E83C4" stop-opacity="0"/><stop offset=".45" stop-color="#8FAADB" stop-opacity=".75"/><stop offset="1" stop-color="#8FAADB" stop-opacity=".25"/></linearGradient></defs>
      <g fill="url(#oline)">${Array.from({ length: 17 }, (_, i) => `<rect x="${250 + Math.max(0, 3 - i) * 26}" y="${150 + i * 50}" width="400" height="2.4"/>`).join('')}</g>
      <path d="M128 960V330M204 960V330M280 960V330" fill="none" stroke="#5E83C4" stroke-width="2" stroke-dasharray="2 7"/>
      <g fill="#FF6B5A">${[128, 204, 280].map((x, i) => `<rect class="up" style="animation-delay:-${i * 1.1}s" x="${x - 5}" width="10" height="10"/>`).join('')}</g>
      <g transform="translate(64 46) scale(1.12)"><path d="${CLOUD}" fill="url(#ocloud)" stroke="#C4D2EC" stroke-width="1.6"/><path d="M98 96C108 64 138 46 170 52" fill="none" stroke="#E6EDF9" stroke-width="2.7" stroke-linecap="round" opacity=".75"/></g>
      <g transform="translate(44 214)"><rect width="336" height="122" rx="12" fill="#0B1730" stroke="#3B5C99" stroke-width="1.6"/><text x="22" y="31">metrics · cloud resource utilization</text>
      <path d="M24 45H312M24 75H312M24 105H312" stroke="#22375F"/><g transform="translate(24 43)"><path d="${USAGE}L288 62H0Z" fill="#FF6B5A" opacity=".14"/><path class="chart" pathLength="100" d="${USAGE}" fill="none" stroke="#FF6B5A" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="288" cy="17" r="4" fill="#FF6B5A"/></g></g></svg>`,
  charmz: `<div class="dots"></div><div class="glow"></div>
    <div class="ph p1"><img src="assets/charmz-bag.webp" alt="Charmz: the bag with charms hanging" loading="lazy"></div>
    <div class="ph p2"><img src="assets/charmz-pile.webp" alt="Charmz: the open bag, charms colliding" loading="lazy"></div>
    <div class="ph p3"><img src="assets/charmz-detail.webp" alt="Charmz: a charm's detail" loading="lazy"></div>
    <a class="tag" href="https://apps.apple.com/app/charmz/id6803786884" target="_blank" rel="noopener"><img class="chain" src="assets/charmz-chain.webp" alt="" width="44" height="63"><span><img src="assets/charmz-qr.webp" alt="Scan to open Charmz on your iPhone" width="99" height="99"></span></a>
`,
  rawrndry: `<div class="paper"></div>
    <span class="leaf" style="left:-18px;top:40%;width:70px;height:40px;transform:rotate(30deg)" aria-hidden="true"></span>
    <span class="leaf" style="right:-14px;top:20px;width:60px;height:34px;transform:rotate(-20deg);background:#A3B97A" aria-hidden="true"></span>
    <div class="shots"><div class="shot s1"><img src="assets/rawrndry-order.webp" alt="Rawrndry: a caveman client orders a wash" loading="lazy"></div>
    <div class="shot s2"><img src="assets/rawrndry-river.webp" alt="Rawrndry: washing clothes by the river" loading="lazy"></div></div>
    <div class="river" aria-hidden="true"><i></i></div>
    <a class="slip" href="https://apps.apple.com/app/rawrndry/id6789051150" target="_blank" rel="noopener"><span><b>order</b><b>scan me</b><img src="assets/rawrndry-qr.webp" alt="QR code to open Rawrndry on your iPhone" width="83" height="83"></span></a>`,
  stiffnt: `<div class="rays" aria-hidden="true"></div>
    <div class="pile"><div class="sw w1"><img src="assets/stiffnt-accessories.webp" alt="Stiffn't: accessories for Steven" loading="lazy"></div>
    <div class="sw w2"><img src="assets/stiffnt-nice-stretch.webp" alt="Stiffn't: Nice Stretch, a coin earned" loading="lazy"></div></div>`
};
