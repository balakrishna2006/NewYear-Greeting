const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* sky: stars, drifting particles, fireworks, hearts */
const cv = $('#sky'), c = cv.getContext('2d');
let W, H, stars = [], sparks = [], rockets = [], mx = 0, my = 0;
function size() {
  const d = Math.min(devicePixelRatio, 2);
  W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
  stars = Array.from({ length: Math.min(220, W / 5) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .2, p: Math.random() * 7 }));
}
addEventListener('resize', size); size();
addEventListener('pointermove', e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; });
const colors = ['#ff6fbd', '#c9b6ff', '#f1d59a', '#ffffff', '#8be9ff'];
const pick = () => colors[Math.random() * colors.length | 0];
function burst(x, y, n = 70) {
  if (calm) n = 12;
  const col = pick();
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 7, v = Math.sqrt(Math.random()) * 5;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, col: Math.random() < .8 ? col : '#fff' });
  }
}
const launch = () => rockets.push({ x: W * (.1 + Math.random() * .8), y: H, to: H * (.1 + Math.random() * .35) });
function draw(t) {
  c.clearRect(0, 0, W, H);
  for (const s of stars) {
    s.y -= s.r * .05; if (s.y < 0) s.y = H;
    c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t / 900 + s.p)); c.fillStyle = '#fff';
    c.beginPath(); c.arc(s.x + mx * s.r * 16, s.y + my * s.r * 16, s.r, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  rockets = rockets.filter(r => { r.y -= 8; c.fillStyle = '#f1d59a'; c.fillRect(r.x, r.y, 2, 12); if (r.y > r.to) return true; burst(r.x, r.y); });
  sparks = sparks.filter(p => {
    p.x += p.vx; p.y += p.vy; p.vy += p.ch ? 0 : .04; if (!p.ch) { p.vx *= .98; p.vy *= .98; } p.life -= p.ch ? .004 : .014;
    if (p.life <= 0) return false;
    c.globalAlpha = p.life; c.fillStyle = c.strokeStyle = p.col;
    if (p.ch) { c.font = '22px serif'; c.fillText(p.ch, p.x, p.y); }
    else { c.lineWidth = 2; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); c.stroke(); }
    return true;
  });
  c.globalAlpha = 1; requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
setInterval(() => { if (!calm && !document.hidden && /^(#home|#final)?$/.test(location.hash)) launch(); }, 1500);
addEventListener('click', e => { if (e.target.closest('button,.btn')) burst(e.clientX || W / 2, e.clientY || H / 2, 30); });

/* pages */
function route() {
  const id = $$('.page').some(p => '#' + p.id === location.hash) ? location.hash.slice(1) : 'home';
  $$('.page').forEach(p => p.classList.toggle('on', p.id === id));
  $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + id));
  scrollTo(0, 0);
}
addEventListener('hashchange', route); route();

/* letter */
const letter = `Dear Charrita,

As 2027 begins, I hope life surprises you in the loveliest ways.

I hope your days are full of laughter, dreams that feel closer, and little moments that remind you how beautiful life can be.

When things get difficult, remember how strong you are. When good things happen, celebrate every bit of them.

Thank you for being you. May this year bring you kind people, unforgettable memories, new adventures, and happiness that stays long after the fireworks fade.

Keep glowing, Charrita. The world needs your kind of sparkle.

Happy New Year 2027 ❤️`;
$('#open').onclick = () => {
  $('#open').hidden = true; $('#env').classList.add('open');
  setTimeout(() => {
    const paper = $('#paper'), chars = Array.from(letter); let i = 0;
    $('#env').hidden = true; paper.hidden = false;
    const timer = setInterval(() => { paper.textContent = chars.slice(0, ++i).join(''); if (i >= chars.length) clearInterval(timer); }, calm ? 1 : 28);
    paper.onclick = () => { i = chars.length - 1; };
  }, 1100);
};

/* pact */
const name = $('[data-key=me]');
try { name.textContent = localStorage.getItem('myName') || 'Your Name'; } catch { }
name.oninput = () => { try { localStorage.setItem('myName', name.textContent); } catch { } };
$('#trophy').onclick = () => {
  for (let i = 0; i < 4; i++) setTimeout(launch, i * 200);
  $('#cheer').textContent = 'Go, both of you! Loser of the race still gets to admire the iPhone. 😄';
};

/* wishes */
const months = 'January February March April May June July August September October November December'.split(' ');
const wishes = ['A beautiful new beginning.', 'Endless happiness.', 'New opportunities.', 'Confidence and courage.', 'Success in everything you do.', 'Beautiful memories.', 'Peace and positivity.', 'Dreams coming closer.', 'Unexpected happiness.', 'Strength and growth.', 'Reasons to smile.', 'A year worth remembering.'];
months.forEach((m, i) => {
  const b = document.createElement('button');
  b.className = 'flip'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', m);
  b.innerHTML = `<span><i>${m}</i><em>${wishes[i]}</em></span>`;
  b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? `${m}: ${wishes[i]}` : m); };
  $('#cards').append(b);
});

/* finale */
$('#wish').onclick = () => {
  $('#reveal').hidden = false; $('#wish').textContent = 'WISH AGAIN ✨';
  for (let i = 0; i < 14; i++) setTimeout(launch, i * 180);
  for (let i = 0; i < 40; i++) sparks.push({ x: Math.random() * W, y: H + Math.random() * 200, vx: Math.random() - .5, vy: -1.5 - Math.random() * 2, life: 1, col: pick(), ch: Math.random() < .5 ? '♥' : '★' });
  $('#reveal').scrollIntoView({ behavior: 'smooth' });
};

/* music: original pentatonic music-box loop, off until tapped */
let audio, loop, step = 0;
const tune = [523, 659, 784, 880, 784, 659, 587, 440, 523, 587, 784, 659];
function note() {
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.frequency.value = tune[step++ % tune.length];
  g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.6);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 1.7);
}
$('#music').onclick = e => {
  const on = !loop;
  if (on) { audio ||= new AudioContext(); audio.resume(); note(); loop = setInterval(note, 550); }
  else { clearInterval(loop); loop = null; }
  e.target.textContent = on ? '♪ Music on' : '♪ Music off'; e.target.setAttribute('aria-pressed', on);
};

/* our chats: replace with real messages. who: 'me' or 'her' */
const chats = [
  ['me', 'Emm curry mi intlo'],
  ['her', 'Nik Endhuk'],
  ['me', 'Chepp'],
  ['her','😒'],
  ['her', 'Pork'],
  ['me', 'Okay👍 tinu'],
  ['her', '😒']
];
chats.forEach(([who, text]) => {
  const d = document.createElement('div');
  d.className = 'bubble ' + who; d.textContent = text;
  $('#chat').append(d);
});
