/* A small kit for the drawings. Everything returns an HTML string. Sizes are real pixels. */
const PICS = {};
const pic = (name, height, html, o = {}) => { PICS[name] = { height, html, ...o }; };

const icon = (name, size = 16, style = '') => `<i class="fi-${name}" style="font-size:${size}px;${style}"></i>`;
const el = (cls, style, html = '') => `<div class="${cls}" style="${style}">${html}</div>`;
const fx = (html, style = '') => el('fx', style, html);
const co = (html, gap = 8, style = '') => el('co', `gap:${gap}px;${style}`, html);
const btn = (text, kind = '', ico = '', style = '') => `<span class="btn ${kind} ${ico ? (text ? 'pi' : 'io') : ''}" style="${style}">${ico ? icon(ico) : ''}${text}</span>`;
const keys = (...k) => k.map(x => `<span class="key${x.length === 1 ? ' one' : ''}">${x}</span>`).join(' ');
const mark = (kind = '') => `<span class="mk ${kind}"></span>`;
const sw = on => `<span class="sw ${on ? 'y' : ''}"></span>`;
const seg = (list, on = 0, style = '') => `<span class="seg" style="${style}">${list.map((x, i) => `<span class="${i === on ? 'I' : ''}">${x}</span>`).join('')}</span>`;
const row = (html, end = '', cls = '', style = '') => `<div class="row ${cls}" style="${style}">${html}${end ? `<span class="e">${end}</span>` : ''}</div>`;
const lab = (text, style = '') => `<div class="lab" style="${style}">${text}</div>`;
const under = (html, text, gap = 8) => co(html + lab(text), gap, 'align-items:flex-start');
const grid = (cols, html, gap = 12, style = '') => el('', `display:grid;grid-template-columns:${typeof cols === 'number' ? `repeat(${cols}, auto)` : cols};gap:${gap}px;${style}`, html);
const at = (x, y, html, style = '') => el('ab', `left:${x}px;top:${y}px;width:max-content;${style}`, html);

/* right next to wrong */
const rw = (right, wrong, words = ['Right', 'Wrong']) => grid('1fr 1fr', [right, wrong].map((h, i) => co(fx(`${mark(i ? 'r' : '')}<span class="md">${words[i]}</span>`, 'align-self:flex-start') + el('', 'flex:1;display:grid;place-items:center;width:100%', h), 16, 'padding:24px;min-height:100%')).join(''), 0, 'width:100%;height:100%');

/* square dots that land on whole pixels: a square of s px and a gap of g px */
const dots = (cols, rows, on, s = 6, g = 2, style = '') => {
  let out = '';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const v = on(x, y);
    if (!v) continue;
    out += `<rect x="${x * (s + g)}" y="${y * (s + g)}" width="${s}" height="${s}"${typeof v === 'string' ? ` fill="${v}"` : v < 1 ? ` opacity="${v}"` : ''}/>`;
  }
  const w = cols * (s + g) - g, h = rows * (s + g) - g;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true" style="${style}">${out}</svg>`;
};
const RED = 'var(--accent)', OFF = 0.14;
const squares = (n, of = 10, s = 8, g = 2) => dots(of, 1, x => x < n ? 1 : OFF, s, g);
const LOAD = [18, 22, 20, 31, 44, 39, 52, 47, 35, 30, 41, 58, 72, 66, 49, 38, 33, 45, 62, 70, 54, 43, 36, 42, 50, 61, 57, 40, 28, 34, 46, 53, 68, 75, 60, 48, 37, 29, 25, 33];
const chart = (cols, rows, s = 6, g = 2, from = 0) => dots(cols, rows, (x, y) => (rows - y) / rows <= LOAD[(x + from) % 40] / 78 ? 1 : OFF, s, g);
const wave = (cols, rows, s = 3, g = 1, to = 1, off = 0.35) => dots(cols, rows, (x, y) => { const h = 0.2 + 0.8 * Math.abs(Math.sin(x * 0.55) * Math.cos(x * 0.21 + 1)); return Math.abs(y - (rows - 1) / 2) <= h * rows / 2 ? (x / cols < to ? 1 : off) : 0; }, s, g);
const equal = (cols = 5, rows = 5, s = 3, g = 1) => `<span data-eq="${cols},${rows},${s},${g}" style="display:inline-flex">${dots(cols, rows, (x, y) => rows - y <= [2, 4, 3, 5, 1, 3, 2, 4][x % 8] * rows / 5 ? 1 : OFF, s, g)}</span>`;
const loading = (s = 6, g = 2) => `<span data-load style="display:inline-flex">${dots(3, 3, (x, y) => x === 1 && y === 1 ? 0 : [1, 0.75, 0.5, OFF, OFF, OFF, OFF, OFF][[[0, 1, 2], [7, 0, 3], [6, 5, 4]][y][x]], s, g)}</span>`;
const signal = (n, s = 3, g = 1) => dots(4, 4, (x, y) => 4 - y <= x + 1 ? (x < n ? 1 : OFF) : 0, s, g);
const battery = n => dots(5, 1, x => x < n ? 1 : OFF, 6, 2);

/* a filled icon on a grid of 18 x 18 square dots */
const glyphRows = (() => {
  const seen = {};
  return name => {
    if (seen[name]) return seen[name];
    const S = 8, n = 18, c = document.createElement('canvas');
    c.width = c.height = n * S;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.scale(n * S / 24, n * S / 24);
    x.fill(new Path2D(GLYPHS[name]));
    const d = x.getImageData(0, 0, n * S, n * S).data;
    return seen[name] = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, k) => {
      let a = 0;
      for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) a += d[((r * S + i) * n * S + k * S + j) * 4 + 3];
      return a > S * S * 255 * 0.5 ? 1 : 0;
    }));
  };
})();
const glyph = (name, s = 6, g = 2, style = '') => { const r = glyphRows(name); return dots(18, 18, (x, y) => r[y][x], s, g, style); };

/* someone's pattern of dots, always the same for the same name */
const person = (name, s = 4, g = 1, box = 32) => {
  let h = 2166136261;
  for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const on = (x, y) => { const k = (x > 2 ? 4 - x : x) + y * 3; return (Math.imul(h ^ (k * 2654435761), 1597334677) >>> 28) > 7 ? 1 : 0; };
  return el('C', `width:${box}px;height:${box}px;border-radius:8px;display:grid;place-items:center;flex:none;color:var(--text)`, dots(5, 5, on, s, g));
};

/* a quiet field of characters. clear = part left empty in the middle, follow = reacts to the pointer */
const asciiText = (cols, rows, o = {}) => {
  let s = '';
  const t = o.t || 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let v = Math.sin(c * 0.33 + r * 0.5 + t) + Math.cos(r * 0.9 - c * 0.17 - t * 0.6);
      if (o.x != null) v += Math.max(0, 2.6 - Math.hypot(c - o.x, (r - o.y) * 1.6) * 0.45);
      s += v > 1.6 ? '#' : v > 1.1 ? '+' : v > 0.5 ? ':' : v > -0.1 ? '.' : ' ';
    }
    s += '\n';
  }
  return s;
};
const ascii = (cols, rows, o = {}) => `<div class="asc" ${o.still ? '' : `data-ascii="${cols},${rows}"`} style="${o.style || ''}">${asciiText(cols, rows, o)}</div>`;

/* dials */
const dial = (size, part, inner, o = {}) => {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    if (Math.abs(i - part * 60) < 0.6) return '';
    const long = i % 5 === 0;
    return `<path d="M0 ${-size / 2 + 1}v${long ? size * 0.07 : size * 0.045}" transform="rotate(${i * 6})" stroke="currentColor" stroke-width="1" opacity="${(i / 60 < part) === !o.rest ? 1 : 0.35}"/>`;
  }).join('');
  return `<div style="position:relative;width:${size}px;height:${size}px;display:grid;place-items:center"><svg class="ab" width="${size}" height="${size}" viewBox="${-size / 2} ${-size / 2} ${size} ${size}" style="inset:0">${ticks}<path d="M0 ${-size / 2 + 1}v${size * 0.11}" transform="rotate(${part * 360})" stroke="${RED}" stroke-width="2"/></svg><div style="text-align:center;position:relative">${inner}</div></div>`;
};
const face = (size, h = 21, m = 45, s = 22) => {
  const hand = (a, l, w, c = 'currentColor') => `<path d="M0 0V${-l}" transform="rotate(${a})" stroke="${c}" stroke-width="${w}"/>`;
  const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-size / 2 + 1}v${size * 0.07}" transform="rotate(${i * 30})" stroke="currentColor"/>`).join('');
  return `<svg width="${size}" height="${size}" viewBox="${-size / 2} ${-size / 2} ${size} ${size}">${ticks}${hand((h % 12 + m / 60) * 30, size * 0.25, 4)}${hand(m * 6, size * 0.36, 4)}${hand(s * 6, size * 0.4, 1.5, RED)}</svg>`;
};

/* sliders */
const ruler = (v, w = 241, o = {}) => {
  const n = Math.floor((w - 1) / 6), p = Math.round(v * n * 6) + 0.5;
  return `<svg width="${w}" height="30" viewBox="0 0 ${w} 30" style="overflow:visible">${Array.from({ length: n + 1 }, (_, i) => { const h = i % 10 ? i % 5 ? 8 : 12 : 18; return `<path d="M${i * 6 + 0.5} 24v${-h}" stroke="currentColor" opacity="${i * 6 <= p ? 1 : 0.4}"/>`; }).join('')}<path d="M${p} 30V0" stroke="${RED}" stroke-width="2"/></svg>`;
};
/* a block that fills up. Words change color exactly where the fill passes */
const block = (v, w = 240, ico = '', word = '', o = {}) => {
  const h = o.h || 30, layer = c => `<div class="fx sb ab" style="inset:0;width:${w}px;padding:0 ${ico && !word ? (h - 16) / 2 : 10}px 0 ${ico ? (h - 16) / 2 : 12}px;color:var(--${c})"><span class="fx">${ico ? icon(ico) : ''}</span><span class="md tn">${word}</span></div>`;
  return `<div class="C" style="position:relative;width:${w}px;height:${h}px;border-radius:8px;overflow:hidden;flex:none">${layer('text')}<div class="I" style="position:absolute;left:0;top:0;bottom:0;width:${v * 100}%;overflow:hidden">${layer('on-inverse')}</div></div>`;
};
const tall = (v, w, h, ico, r = 20) => {
  const layer = c => `<div class="ab" style="left:0;bottom:0;width:${w}px;height:${h}px;display:grid;place-items:end center;padding-bottom:${(w - 24) / 2}px;color:var(--${c})">${icon(ico, 24)}<span class="ab tn" style="left:0;right:0;top:18px;text-align:center">${Math.round(v * 100)}%</span></div>`;
  return `<div class="P" style="position:relative;width:${w}px;height:${h}px;border-radius:${r}px;overflow:hidden">${layer('text')}<div class="I" style="position:absolute;left:0;right:0;bottom:0;height:${v * 100}%;overflow:hidden">${layer('on-inverse')}</div></div>`;
};

/* an architect's dimension lines */
const dimH = (w, label, style = '') => `<div class="fx tn" style="width:${w}px;gap:6px;height:18px;position:relative;${style}"><svg class="ab" width="${w}" height="18" style="inset:0"><path d="M.5 4v10M${w - 0.5} 4v10" stroke="currentColor"/></svg><span style="flex:1;border-top:1px solid"></span><span class="sm" style="white-space:nowrap">${label}</span><span style="flex:1;border-top:1px solid"></span></div>`;
const dimV = (h, label, style = '') => `<div class="tn" style="height:${h}px;width:18px;position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;${style}"><svg class="ab" width="18" height="${h}" style="inset:0"><path d="M4 .5h10M4 ${h - 0.5}h10" stroke="currentColor"/></svg><span style="flex:1;border-left:1px solid"></span><span class="sm" style="writing-mode:vertical-rl;rotate:180deg;white-space:nowrap">${label}</span><span style="flex:1;border-left:1px solid"></span></div>`;
/* a size too small to write inside: two ticks and the number beside them */
const dimS = (w, label, side = 'b') => `<div class="sm tn" style="width:${w}px;position:relative;height:${side === 'b' ? 30 : 30}px"><svg class="ab" width="${w + 1}" height="10" style="left:-.5px;top:${side === 'b' ? 0 : 20}px;overflow:visible"><path d="M.5 0v8M${w + 0.5} 0v8M.5 4h${w}" stroke="currentColor"/></svg><span class="ab" style="left:50%;translate:-50%;${side === 'b' ? 'top:10px' : 'top:0'};white-space:nowrap">${label}</span></div>`;

/* a box on a board: value at the top left, name at the bottom left */
const tile = (w, h, o = {}) => `<div class="${o.cls || 'P'}" style="width:${w}px;height:${h}px;border-radius:${o.r ?? 20}px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;position:relative;flex:none;overflow:hidden;${o.style || ''}"><div>${o.v ?? ''}</div><div>${o.mid ? `<div style="margin-bottom:8px">${o.mid}</div>` : ''}<div class="${o.nc ?? 'm'}" style="white-space:nowrap">${o.n ?? ''}</div></div></div>`;
/* a round box: a clock, a timer. 12 px between its edge and what is in it */
const roundTile = (size, inner, cls = 'P') => `<div class="${cls}" style="width:${size}px;height:${size}px;border-radius:50%;display:grid;place-items:center;flex:none">${inner}</div>`;
const val = (x, unit = '', cls = 'v') => `<div class="${cls}">${x}<span class="m">${unit}</span></div>`;

const iconTile = (ico, cls = 'P') => `<div class="${cls}" style="width:72px;height:72px;border-radius:20px;display:grid;place-items:center;flex:none">${icon(ico, 24)}</div>`;

/* outside content */
const APPS = [['firefox', '#e66000'], ['spotify', '#1db954'], ['window-console', '#4b4b52'], ['steam', '#1b4a72'], ['chat', '#3a76f0'], ['discord', '#5865f2']];
const app = (i, size = 24) => `<span class="app" style="width:${size}px;height:${size}px;border-radius:${size > 30 ? 10 : size > 16 ? 6 : 4}px;background:${APPS[i][1]}">${MARKS[APPS[i][0]] ? `<svg width="${size * 0.58}" height="${size * 0.58}" viewBox="0 0 24 24"><path fill="currentColor" d="${MARKS[APPS[i][0]]}"/></svg>` : icon(APPS[i][0], size * 0.62)}</span>`;
const cover = (w, h = w, r = 0) => el('cov', `width:${w}px;height:${h}px;border-radius:${r}px`);

/* text as gray lines, for windows that aren't the subject */
const lines = (n, w = 100, seed = 1, h = 8, gap = 12) => co(Array.from({ length: n }, (_, i) => el('C', `height:${h}px;border-radius:2px;width:${Math.round(w * (0.4 + 0.55 * Math.abs(Math.sin(seed + i * 1.9))))}%`)).join(''), gap, 'width:100%');

/* where a spring is after some seconds. ms = how long it feels, v = the speed it starts with */
const springAt = (ms, d, t, from = 0, to = 1, v = 0) => {
  const w = 2 * Math.PI / (ms / 1273), a = from - to;
  if (d >= 1) return to + (a + (v + w * a) * t) * Math.exp(-w * t);
  const wd = w * Math.sqrt(1 - d * d);
  return to + Math.exp(-d * w * t) * (a * Math.cos(wd * t) + (v + d * w * a) / wd * Math.sin(wd * t));
};
/* the squares that have appeared, k from 0 to 1, starting at (ox, oy). The luck is the same every time */
const squarePath = (w, h, cell, ox, oy, k) => {
  const far = Math.max(...[[0, 0], [w, 0], [0, h], [w, h]].map(([x, y]) => Math.hypot(x - ox, y - oy)));
  let out = '';
  for (let y = 0; y * cell < h; y++) for (let x = 0; x * cell < w; x++) {
    const luck = (Math.imul((x * 374761393) ^ (y * 668265263), 1274126177) >>> 8) % 1000 / 1000;
    if (Math.hypot((x + 0.5) * cell - ox, (y + 0.5) * cell - oy) / far * 0.72 + luck * 0.28 < k) out += `M${x * cell} ${y * cell}h${cell}v${cell}h${-cell}z`;
  }
  return out;
};

/* ---- the shell, at real size ---- */
const red20 = '<span style="width:30px;height:30px;display:grid;place-items:center;flex:none"><span class="R" style="width:20px;height:20px;border-radius:4px"></span></span>';
/* workspaces: a string such as "1w 2c 3-": w has windows, c is current, - is empty */
const spaces = list => `<span class="fx" style="gap:6px">${list.split('').map(k => `<span class="${k === '-' ? 'C2' : 'I'}" style="width:${k === 'c' ? 22 : 8}px;height:8px;border-radius:2px;flex:none"></span>`).join('')}</span>`;
const clock = '<span class="m">Dec 25, Friday</span><span style="font-weight:700">21:45</span>';
const playing = `<span class="fx">${equal()}<span>Weightless</span></span>`;
const running = `<span class="fx tn">${icon('hourglass')}18:40</span>`;
/* note: a line or a block that takes the place of the music. live: anything with a red square */
const barRight = (o = {}) => `${o.timer === false ? '' : `<span style="margin-right:12px">${running}</span>`}${o.live || ''}${icon('wifi-1')}${icon('speaker-2')}${battery(o.bat ?? 4)}<span class="fx" style="margin-left:4px">${clock}</span>`;
const bar = (w, o = {}) => `<div class="G nw" style="width:${w}px;height:38px;padding:0 4px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;${o.style || ''}"><div class="fx">${red20}${spaces(o.ws || 'wcw')}</div><div class="fx">${o.note || (o.music === false ? '' : playing)}</div><div class="fx" style="gap:12px;justify-content:flex-end;padding-right:10px">${o.right ?? barRight(o)}</div></div>`;
const win = (x, y, w, h, inner, o = {}) => el(`P ab ${o.cls || ''}`, `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:4px;overflow:hidden;${o.style || ''}`, inner);
/* a window with only gray text in it */
const winText = (x, y, w, h, o = {}) => win(x, y, w, h, el('', 'padding:24px', lines(Math.floor((h - 40) / (o.lh || 24)), 100, x + y, 10, (o.lh || 24) - 10)), o);
/* a whole 1920 x 1080 screen, made smaller */
const SCREEN = 1920;
const screen = (inner, o = {}) => { const k = (o.w || 760) / SCREEN; return `<div style="width:${o.w || 760}px;height:${Math.round((o.h || 1080) * k)}px;overflow:hidden;position:relative;${o.style || ''}"><div class="wal" style="zoom:${k};width:${SCREEN}px;height:${o.h || 1080}px;position:relative;overflow:hidden">${inner}</div></div>`; };
const wallpaper = (name = 'weather-moon', s = 36, g = 12) => el('ab', 'right:-60px;top:80px;color:var(--wal2)', glyph(name, s, g));
const desk = (o = {}) => winText(2, 2, 1150, 1036, { cls: o.dim ? 'dk' : '' }) + winText(1154, 2, 764, 517, { cls: 'dk' }) + winText(1154, 521, 764, 517, { cls: 'dk' }) + at(0, 1042, bar(1920, o.bar));
