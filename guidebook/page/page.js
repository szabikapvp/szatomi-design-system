/* Shows one chapter at a time, draws its pictures and keeps the moving ones moving. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const calm = () => reduced.matches || document.documentElement.classList.contains('still');
const CHARS = '#/+=:*<>%&', noise = n => Array.from({ length: n }, () => CHARS[Math.random() * CHARS.length | 0]).join('');

/* ---- pictures ---- */
const draw = fig => {
  const p = PICS[fig.dataset.pic];
  if (!p || fig.firstChild) return;
  fig.innerHTML = `<div class="st" style="height:${p.height}px;${p.bg ? `background:${p.bg};` : ''}${p.style || ''}">${p.html()}</div>`;
  fit(fig);
};
const fit = fig => { const st = fig.firstElementChild; if (st) st.style.zoom = Math.min(1, fig.clientWidth / 760) || 1; };
addEventListener('resize', () => $$('article:not([hidden]) figure').forEach(fit));

/* ---- letters that settle from left to right ---- */
const scramble = node => {
  if (calm() || node.dataset.busy) return;
  const text = node.textContent, from = performance.now(), time = Math.min(450, 160 + text.length * 14);
  node.dataset.busy = 1;
  const box = node.getBoundingClientRect();
  node.style.minWidth = box.width + 'px'; node.style.height = box.height + 'px'; node.style.overflow = 'hidden';
  const step = now => {
    const k = (now - from) / time;
    if (k >= 1) { node.textContent = text; delete node.dataset.busy; node.style.minWidth = node.style.height = node.style.overflow = ''; return; }
    const done = Math.floor(text.length * k);
    node.textContent = text.slice(0, done) + [...text.slice(done)].map(c => /\s/.test(c) ? c : noise(1)).join('');
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

/* ---- one chapter at a time ---- */
const articles = $$('article'), side = $('.side');
const show = () => {
  const [id, part] = decodeURIComponent(location.hash.slice(1)).split('/');
  const next = $('#c-' + CSS.escape(id || 'start')) || $('#c-start'), changed = next.hidden;
  if (changed) {
    articles.forEach(a => { a.hidden = a !== next; });
    $$('#nav a').forEach(a => a.getAttribute('href') === '#' + next.id.slice(2) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('#nav a[aria-current]')?.scrollIntoView({ block: 'nearest' });
    $$('figure', next).forEach(draw);
    document.title = next.id === 'c-start' ? 'The szatomi guidebook' : `${next.dataset.title} · szatomi guidebook`;
    side.classList.remove('open');
    scramble($('h1', next));
  }
  const goal = part && $('#s-' + CSS.escape(part), next);
  if (goal) goal.scrollIntoView(); else if (changed) scrollTo(0, 0);
};
addEventListener('hashchange', show);

/* ---- find a rule: every heading, row and line of every chapter ---- */
const input = $('#find input'), found = $('#found'), nav = $('#nav');
let index, at = 0;
const makeIndex = () => articles.flatMap(a => {
  let head = '', id = '';
  return $$('h2, h3, p, li, tr', $('.text', a)).map(n => {
    if (/^H/.test(n.tagName)) { head = n.textContent; id = n.id.slice(2); }
    return { text: n.textContent.replace(/\s+/g, ' '), head, title: a.dataset.title, href: `#${a.id.slice(2)}${id ? '/' + id : ''}`, weight: /^H/.test(n.tagName) ? 0 : 1 };
  });
});
const find = () => {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  found.hidden = !words.length; nav.hidden = !!words.length;
  if (!words.length) return;
  index ||= makeIndex();
  const seen = new Set();
  /* whole words come first, then headings, then everything else in the same chapter */
  const whole = words.map(w => new RegExp(`(^|[^\\p{L}\\d])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}\\d])`, 'iu'));
  const score = e => {
    if (words.every(w => e.text.toLowerCase().includes(w))) return e.weight + (whole.every(r => r.test(e.text)) ? 0 : 2);
    return words.every(w => `${e.title} ${e.head} ${e.text}`.toLowerCase().includes(w)) ? 4 : 9;
  };
  const hits = index.map(e => ({ e, s: score(e) }))
    .filter(h => h.s < 9).sort((a, b) => a.s - b.s).filter(h => !seen.has(h.e.href) && seen.add(h.e.href)).slice(0, 24);
  at = 0;
  found.replaceChildren(...hits.map(({ e }, i) => { const a = document.createElement('a'), s = document.createElement('span'); a.href = e.href; a.textContent = e.head || e.title; s.textContent = e.title; a.append(s); if (!i) a.className = 'on'; return a; }));
  if (!hits.length) { const p = document.createElement('div'); p.className = 'm'; p.style.padding = '6px 16px'; p.textContent = `Nothing found for “${input.value}”.`; found.append(p); }
};
input.addEventListener('input', find);
input.addEventListener('focus', () => side.classList.add('open'));
input.addEventListener('keydown', e => {
  const hits = $$('a', found);
  if (e.key === 'Escape') { input.value = ''; find(); input.blur(); }
  if (e.key === 'Enter' && hits[at]) location.hash = hits[at].getAttribute('href');
  if (/^Arrow(Up|Down)$/.test(e.key) && hits.length) {
    e.preventDefault(); hits[at].className = '';
    at = Math.max(0, Math.min(hits.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)));
    hits[at].className = 'on'; hits[at].scrollIntoView({ block: 'nearest' });
  }
});
/* typing anywhere starts a search */
addEventListener('keydown', e => { if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) input.focus(); });

/* ---- light and dark ---- */
const root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)');
const theme = () => root.dataset.theme || (dark.matches ? 'dark' : 'light');
const setTheme = t => { root.dataset.theme = t; };
setTheme(theme());
$('#theme').addEventListener('click', () => { root.dataset.chosen = 1; setTheme(theme() === 'dark' ? 'light' : 'dark'); });
dark.addEventListener('change', () => { if (!root.dataset.chosen) setTheme(dark.matches ? 'dark' : 'light'); });

document.addEventListener('click', async e => {
  const copy = e.target.closest('[data-copy]'), sound = e.target.closest('[data-sound]');
  if (copy) {
    const text = $('code', copy.parentElement).textContent;
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren($('code', copy.parentElement)); copy.textContent = 'Press Ctrl C'; }
    setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
  }
  if (sound) play(sound.dataset.sound);
});

/* ---- sounds: a short burst of noise twice, and a knock under it ---- */
let audio;
const click = (when, kind) => {
  const high = kind === 2 ? 1.35 : 1, deep = kind <= 0;
  const burst = (t, freq, gain) => {
    const n = audio.sampleRate * 0.03 | 0, b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 2.2; g.gain.value = gain;
    s.connect(f).connect(g).connect(audio.destination); s.start(t);
  };
  burst(when, 2600 * high * (deep ? 0.5 : 1), deep ? 0.25 : 0.7); burst(when + 0.075, 1700 * high * (deep ? 0.5 : 1), deep ? 0.15 : 0.45);
  const o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = kind === -1 ? 95 : deep ? 130 : 190 * high;
  g.gain.setValueAtTime(deep ? 0.5 : 0.25, when); g.gain.exponentialRampToValueAtTime(0.001, when + (deep ? 0.09 : 0.05));
  o.connect(g).connect(audio.destination); o.start(when); o.stop(when + 0.1);
};
const play = id => { audio ||= new AudioContext(); audio.resume(); SOUNDS.find(s => s[0] === id)[2].forEach(([x, y]) => click(audio.currentTime + 0.03 + x * 0.17, y)); };

/* ---- what moves ---- */
const pointer = { x: -9999, y: -9999 };
addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; });
const visible = n => { const b = n.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
const cells = n => n._cells ||= $$('rect', n);
const field = (n, t) => {
  const b = n.getBoundingClientRect(), fill = n.dataset.ascii === 'fill';
  if (!n._w) { const m = document.createElement('span'); m.textContent = '..........'; m.style.position = 'absolute'; n.append(m); n._w = m.getBoundingClientRect().width / 10 || 12.4; n._k = m.offsetHeight / 19 || 1; m.remove(); }
  const k = fill ? 1 : b.width / n.offsetWidth || 1, w = n._w, h = 19 * (fill ? 1 : k);
  const [cols, rows] = fill ? [Math.ceil(b.width / w), Math.ceil(b.height / h)] : n.dataset.ascii.split(',').map(Number);
  const x = (pointer.x - b.left) / w, y = (pointer.y - b.top) / h, key = `${x | 0},${y | 0},${cols}`;
  if (n._key !== key) { n._key = key; n.textContent = asciiText(cols, rows, { x, y }); }
};
let last = 0, beat = 0;
const frame = now => {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  const here = $('article:not([hidden])'), still = calm();
  $$('[data-ascii]', here).forEach(n => { if (!visible(n)) return; if (still && n._key) return; field(n); });
  if (still) return;
  $$('[data-hold]', here).forEach(n => { const t = now % 2600; n.style.width = Math.min(100, Math.max(0, (t - 500) / 8)) * (t < 2100 ? 1 : 0) + '%'; });
  $$('[data-drain]', here).forEach(n => { n.style.width = 100 - now % 15000 / 150 + '%'; });
  $$('[data-run]', here).forEach(n => { const [ms, d] = n.dataset.run.split(',').map(Number); n.lastElementChild.style.left = springAt(ms, d, now % 2000 / 1000) * 560 + 'px'; });
  if (now - last < 100) return;
  last = now; beat++;
  $$('[data-eq]', here).forEach(n => { const [cols, rows] = n.dataset.eq.split(','); cells(n).forEach((r, i) => { const x = i % cols, y = i / cols | 0, h = Math.max(1, Math.round(rows * Math.abs(Math.sin(x * 1.9 + beat * 0.31) * 0.8 + Math.sin(x * 0.7 - beat * 0.17) * 0.3))); r.setAttribute('opacity', rows - y <= h ? 1 : OFF); }); });
  $$('[data-load]', here).forEach(n => { const order = [0, 1, 2, 4, 7, 6, 5, 3], head = Math.floor(now / 120) % 8; cells(n).forEach((r, i) => { const behind = (head - order.indexOf(i) + 8) % 8; r.setAttribute('opacity', [1, 0.7, 0.4][behind] ?? OFF); }); });
  $$('[data-boot]', here).forEach(n => { const k = Math.floor(now / 160) % 24; cells(n).forEach((r, i) => r.setAttribute('opacity', i < k ? 1 : OFF)); });
  if (beat % 2 === 0) $$('[data-noise]', here).forEach(n => { n.textContent = noise(+n.dataset.noise); });
};
show();
requestAnimationFrame(frame);
})();
