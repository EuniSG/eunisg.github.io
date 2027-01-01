let soundOn = false, ctx = null;
const soundBtn = $('#soundBtn');
// browsers suspend or close the context when the tab sleeps
function audio() {
  if (!ctx || ctx.state === 'closed') ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  return ctx;
}
['pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { if (soundOn && ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); }, true));
addEventListener('pageshow', () => { if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); });
function partial(freq, at, attack, decay, level, type, to) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.linearRampToValueAtTime(level, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  o.connect(g); g.connect(to || ctx.destination); o.start(at); o.stop(at + attack + decay + 0.02);
}
function filter(type, freq) {
  const f = ctx.createBiquadFilter();
  f.type = type; f.frequency.value = freq; f.connect(ctx.destination);
  return f;
}
let voice = 'marimba';
const VOICES = {
  marimba(f, at) {
    partial(f / 2, at, 0.004, 0.42, 0.22);
    partial(f * 2, at, 0.002, 0.07, 0.035);
  },
  piano(f, at) {
    const soft = filter('lowpass', 900);
    partial(f / 2, at, 0.014, 1.1, 0.12, 'triangle', soft);
    partial(f / 2 * 1.003, at, 0.014, 1, 0.075, 'triangle', soft);
  },
  taps(f, at) {
    const n = Math.floor(ctx.sampleRate * 0.035), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 5 * 0.35;
    const src = ctx.createBufferSource();
    src.buffer = buf; src.connect(filter('bandpass', 900 + f * 0.8)); src.start(at);
    partial(110 + f / 12, at, 0.002, 0.05, 0.12);
  }
};
function tone(f, delay) {
  if (!soundOn || !f) return;
  try { audio(); VOICES[voice](f, ctx.currentTime + (delay || 0)); } catch (e) {}
}
soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  soundBtn.setAttribute('aria-pressed', soundOn);
  soundBtn.textContent = soundOn ? 'sound on' : 'sound off';
  $('#hintSound').textContent = soundOn ? 'sound is on' : 'turn on sound';
  tone(523);
});
