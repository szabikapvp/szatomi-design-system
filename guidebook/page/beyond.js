/* The pictures of "Beyond software": phones, posters, slides, paper, icons, the mark and a game.
   Each thing is drawn at its real size and made smaller with zoom. */
{
const T = (size, text, style = '') => `<div style="font-size:${size}px;line-height:1.06;letter-spacing:-.04em;${style}">${text}</div>`;
const abs = (l, t, w, h, cls, html = '', style = '') => `<div class="${cls} ab" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px;${style}">${html}</div>`;
const small = (html, z) => el('', `zoom:${z};flex:none`, html);
const day = html => `<div data-theme="light" style="color:var(--text);flex:none">${html}</div>`;
const beside = (html, gap = 20) => el('fx', `gap:${gap}px;align-items:center;justify-content:center`, html);

/* an app for habits: an open first screen, and a form that keeps its box */
const status = '<div class="fx sb md" style="height:44px;padding:0 24px"><span>21:45</span><span class="fx">' + icon('wifi-1', 18) + icon('battery-8', 18) + '</span></div>';
const phone = inner => `<div class="G" style="width:390px;height:780px;border-radius:44px;overflow:hidden;position:relative;font-size:16px;line-height:22px">${status}${inner}</div>`;
const tabIcon = (i, n, on) => `<div class="${on ? 'I' : ''}" style="flex:1;height:48px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:12px;line-height:15px">${icon(i, 20)}${n}</div>`;
const tabs = `<div class="G ab" style="left:0;right:0;bottom:0;padding:8px 12px 24px;display:flex;gap:4px">${tabIcon('task-list-ltr', 'Today', 1)}${tabIcon('history', 'History')}${tabIcon('settings', 'Settings')}</div>`;
const tap = (text, ico = '', style = '') => btn(text, '', ico, `height:44px;border-radius:10px;font-size:16px;padding:0 16px 0 ${ico ? 12 : 16}px;${style}`);
const water = (cols, rows) => dots(cols, rows, (x, y) => { const t = Math.round(rows * 0.42 + 1.3 * Math.sin(x * 0.42) + 0.9 * Math.sin(x * 0.9 + 1)); return y < t ? 0.07 : y === t ? RED : 1; }, 7, 2);
const habit = (name, time, i) => `<div class="fx" style="height:44px;gap:12px;${i ? 'border-top:1px solid var(--border-strong)' : ''}"><span class="${time ? 'I' : 'C2'}" style="width:18px;height:18px;border-radius:6px;display:grid;place-items:center;flex:none">${time ? icon('checkmark', 14) : ''}</span><span style="flex:1">${name}</span><span class="m" style="font-size:13px">${time}</span></div>`;
const today = phone(`<div class="fx sb" style="padding:4px 16px 0 24px">${T(34, 'Today', 'font-weight:500')}${tap('Add', 'add', 'background:none;color:var(--text)')}</div>
  <div class="fx sb" style="padding:16px 24px 0 20px;align-items:flex-end"><div style="font-size:92px;line-height:80px;letter-spacing:-.06em;font-weight:500;white-space:nowrap">1.5<span class="m"> L</span></div>${tap('Drink', 'drink-bottle')}</div>
  <div class="m" style="padding:8px 24px 16px;font-size:13px;line-height:18px">4 more glasses today</div><div style="padding:0 24px 8px">${water(38, 18)}</div>
  <div style="padding:0 24px">${[['Stretch', '07:10'], ['Take vitamins', '07:25'], ['Walk', '12:40'], ['Read', ''], ['Practice guitar', '']].map((h, i) => habit(...h, i)).join('')}</div>${tabs}`);
const big = 'height:44px;border-radius:10px;font-size:16px';
const fields = [['Name', `<span class="fld" style="${big}">Practice guitar</span>`], ['Days', seg(['Every day', 'Weekdays', 'Weekend'], 0, `${big};display:flex`).replaceAll('<span class="I"', '<span class="I" style="line-height:32px;border-radius:7px"').replaceAll('<span class=""', '<span style="line-height:32px"')], ['Time a day', `<span class="fld" style="${big};width:120px">20<span class="m">min</span></span>`]];
const adding = phone(`<div style="padding:0 12px"><span class="fx" style="width:44px;height:44px;justify-content:center">${icon('arrow-left', 20)}</span><div style="padding:0 12px 16px">${T(34, 'Add habit', 'font-weight:500')}</div>
  <div class="P" style="border-radius:16px;padding:16px">${fields.map(([a, b], i) => `<div class="m" style="font-size:13px;line-height:18px;margin:${i ? 16 : 0}px 0 6px">${a}</div>${b}`).join('')}<div class="fx sb" style="height:44px;margin:8px 0"><span>Remind me at 18:00</span>${sw(1)}</div>${tap('Add')}</div></div>`);
pic('phone', 640, () => beside(small(today, 0.76) + small(adding, 0.76), 28), { bg: 'var(--wal)' });

/* posters */
const DRAW = {}, logo = LOGO_AT;
/* Five posters for the same evening. Everything is drawn from square dots and characters. 594 x 840, like A3. */
{
  const PW = 594, PH = 840, RED = '#d71921', INK = '#0a0a0a', CREAM = '#efeeea';
  const rnd = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const sq = (x, y, s) => `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`;
  const svg = (paths, style = '') => `<svg class="ab" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}" style="left:0;top:0;${style}">${paths.map(([d, c, o]) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`).join('')}</svg>`;
  const sheet = (bg, fg, inner) => `<div style="width:${PW}px;height:${PH}px;position:relative;overflow:hidden;background:${bg};color:${fg};font-family:var(--font-sans)">${inner}</div>`;
  const put = (style, html) => `<div class="ab" style="${style}">${html}</div>`;
  const small = 'font-size:17px;line-height:22px;letter-spacing:-.01em;white-space:nowrap';
  /* a word as a field of numbers from 0 to 1 */
  const raster = (w, h, paint) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; paint(x); const d = x.getImageData(0, 0, w, h).data; return (a, b) => a < 0 || b < 0 || a >= w || b >= h ? 0 : d[(b * w + a) * 4 + 3] / 255; };

  const P = {};
  /* 1. a record, larger than the paper, as squares of many sizes */
  P.record = () => {
    const c = 11, cx = 390, cy = 232, R = 424; let ink = '', red = '';
    for (let y = 0; y < PH / c; y++) for (let x = 0; x < PW / c; x++) {
      const px = x * c + c / 2, py = y * c + c / 2, dx = px - cx, dy = py - cy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      if (r > R) continue;
      if (r < 26) continue;
      if (r < 128) { red += sq(px - 5, py - 5, 10); continue; }
      const shine = Math.pow(Math.abs(Math.cos(a * 1 + 0.9)), 7) * 0.72, groove = 0.13 * Math.sin(r * 0.21);
      const s = Math.max(0.12, Math.min(1, 0.98 - shine + groove)) * c;
      ink += sq(px - s / 2, py - s / 2, s);
    }
    return sheet(CREAM, INK, svg([[ink, INK], [red, RED]]) + put('left:28px;bottom:84px;font-size:92px;line-height:80px;letter-spacing:-.06em;white-space:nowrap', 'Listening night') + put('left:32px;bottom:32px', logo(130)) + put(`right:32px;bottom:26px;text-align:right;${small}`, 'Jan 16, Saturday, 20:00<br>Studio 4, Budapest'));
  };
  /* 2. red, and a note that doesn't fit on it */
  P.red = () => {
    const g = glyphRows('music-note-2'), c = 58; let d = '';
    for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) if (g[y][x]) { const px = x * c - 446, py = y * c - 118; d += sq(px, py, c - 9); }
    return sheet(RED, '#fff', svg([[d, INK]]) + put('left:30px;top:296px;font-size:84px;line-height:76px;letter-spacing:-.055em', 'Listening<br>night') + put(`left:32px;bottom:30px;${small}`, 'Jan 16, Saturday, 20:00<br>Studio 4, Budapest') + put('right:32px;bottom:34px', logo(150)));
  };
  /* 3. a loudspeaker made of characters */
  P.ascii = () => {
    const cols = 74, rows = 78, cw = 8.05, ch = 10.8, set = ' .:-=+*#%&#'; let out = '';
    for (let y = 0; y < rows; y++) { for (let x = 0; x < cols; x++) {
      const px = x * cw + cw / 2, py = y * ch, dx = px - 297, dy = py - 390, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      const light = 0.5 + 0.5 * Math.cos(a + 2.3); let v;
      if (r < 70) v = 0.25 + 0.75 * Math.max(0, 1 - Math.hypot(dx + 22, dy + 24) / 88);
      else if (r < 228) v = (r - 70) / 158 * 0.45 + 0.55 * (1 - light) * (0.6 + 0.4 * Math.sin(r * 0.18));
      else if (r < 262) v = 0.35 + 0.65 * light;
      else { const w = Math.sin((r - 262) * 0.085); v = Math.max(0, w) * Math.max(0.12, 1.05 - (r - 262) / 330); }
      const k = Math.max(0, Math.min(set.length - 1, Math.round(v * (set.length - 1)))), ch1 = set[k] === '&' ? '&amp;' : set[k];
      out += r < 70 && k > 0 ? `<b>${ch1}</b>` : ch1;
    } out += '\n'; }
    out = out.replace(/<\/b><b>/g, '').replace(/<b>/g, `<span style="color:${'#ff4a50'}">`).replace(/<\/b>/g, '</span>');
    return sheet(INK, CREAM, `<div class="ab" style="left:0;top:-2px;white-space:pre;font:500 ${ch * 1.12}px/${ch}px var(--font-mono);letter-spacing:${cw - ch * 1.12 * 0.6}px">${out}</div>` + `<div class="ab" style="left:0;right:0;bottom:0;height:104px;background:${INK}"></div>` + put(`left:32px;bottom:26px;font-size:48px;line-height:46px;letter-spacing:-.05em;white-space:nowrap`, 'Listening night') + put(`right:32px;bottom:26px;text-align:right;${small}`, 'Jan 16, 20:00<br>Studio 4, Budapest'));
  };
  /* 4. one word that falls apart into squares */
  P.word = () => {
    const c = 9, w = Math.ceil(PW / c), h = Math.ceil(PH / c);
    const f = raster(w * 4, h * 4, x => { x.scale(4, 4); x.translate(w - 1, 1); x.rotate(Math.PI / 2); x.font = '600 66px Geist, sans-serif'; x.textBaseline = 'alphabetic'; const m = x.measureText('Listen'); x.scale((h - 3) / m.width, 1.12); x.fillText('Listen', 0, 49); });
    let ink = '', red = '';
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (f(x * 4 + 2, y * 4 + 2) < 0.5) continue;
      const t = Math.max(0, (y / h - 0.47) / 0.53), n = rnd(x, y), go = Math.pow(t, 1.7);
      const dx = -Math.pow(n, 2.4) * go * 330, dy = (rnd(y, x) - 0.35) * go * 120, s = c * (1 - go * n * 0.55) - (t > 0.02 ? 1 : 0) + 0.3;
      if (n < 0.035 && t > 0.1) red += sq(x * c + dx, y * c + dy, s * 1.7); else ink += sq(x * c + dx, y * c + dy, s);
    }
    return sheet(CREAM, INK, svg([[ink, INK], [red, RED]]) + put(`left:182px;top:72px;${small}`, 'Listening night<br>Jan 16, Saturday<br>20:00<br>Studio 4, Budapest') + put('right:36px;top:136px', logo(110)));
  };
  /* 5. a mountain range of sound */
  P.waves = () => {
    let out = ''; const c = 6;
    for (let l = 0; l < 30; l++) {
      const base = 262 + l * 15.5; let ink = '', hide = `M0 ${PH}`, red = l === 17;
      const top = [];
      for (let x = 0; x < PW / c; x++) {
        const u = (x * c - PW / 2) / (PW / 2), env = Math.exp(-u * u * 5.5);
        const h = env * (14 + (70 + Math.min(l, 12) * 5) * Math.pow(Math.abs(Math.sin(x * 0.21 + l * 0.9) * Math.sin(x * 0.083 + l * 0.37) + 0.35 * Math.sin(x * 0.47 + l * 1.7)), 1.2)) + rnd(x, l) * 5 * (0.4 + env);
        top.push(Math.round((base - h) / c) * c);
      }
      hide += top.map((t, x) => `L${x * c} ${t}h${c}`).join('') + `L${PW} ${base + 20}L0 ${base + 20}z`;
      top.forEach((t, x) => { const nx = top[x - 1] ?? t; for (let y = Math.min(t, nx); y <= Math.max(t, nx) - (t === nx ? 0 : c); y += c) ink += sq(x * c, y, c - 1.5); if (t !== nx) ink += sq(x * c, t, c - 1.5); });
      out += `<path d="${hide.replace(`M0 ${PH}L0`, 'M0')}" fill="${INK}"/><path d="${ink}" fill="${red ? '#ff2a33' : CREAM}"/>`;
    }
    return sheet(INK, CREAM, `<svg class="ab" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}" style="left:0;top:0">${out}</svg>` + put('left:30px;top:22px;font-size:74px;line-height:70px;letter-spacing:-.055em;white-space:nowrap', 'Listening night') + put(`left:32px;bottom:30px;${small}`, 'Jan 16, Saturday, 20:00<br>Studio 4, Budapest') + put('right:32px;bottom:34px', logo(150)));
  };
  DRAW.poster = P;
}
const posters = names => beside(names.map(n => small(DRAW.poster[n](), 0.37)).join(''), 16);
pic('posters', 700, () => co(posters(['record', 'red', 'ascii']) + posters(['word', 'waves']), 16), { bg: 'var(--wal)' });

/* icons and the mark */
const appIcon = (cls, inner, s = 144) => `<div class="${cls}" style="width:${s}px;height:${s}px;border-radius:${s / 4}px;display:grid;place-items:center;flex:none">${inner}</div>`;
const own = (n, s) => appIcon('I', s > 71 ? glyph(n, 4, 1) : icon(n + ' fi-on', s * 0.56), s);
const three = s => beside(['music-note-2', 'timer', 'folder'].map(n => own(n, s)).join(''), s > 71 ? 20 : 12);
pic('app-icons', 270, () => day(co(three(128) + beside(three(48) + three(24), 32), 24)), { bg: 'var(--bg)' });
const szMark = s => appIcon('I', `<svg width="${s * 0.42 * 377 / 238}" height="${s * 0.42}" viewBox="0 50 374.4 238"><path fill="currentColor" d="${LOGO}"/></svg>`, s);
pic('mark', 200, () => day(beside([128, 48, 32, 16].map(szMark).join(''), 24)), { bg: 'var(--bg)' });

/* slides, 1920 x 1080 */
const slide = (cls, inner) => small(`<div class="${cls}" style="width:1920px;height:1080px;position:relative;overflow:hidden">${inner}</div>`, 0.185);
const said = text => abs(128, 112, 1664, 130, '', T(100, text));
pic('slides', 450, () => grid(2, day(slide('G', abs(128, 104, 1600, 560, '', T(240, 'A calmer computer', 'line-height:.98')) + abs(128, 900, 1664, 60, '', `<div class="fx sb" style="font-size:44px;line-height:56px"><span class="m">Tomi, Dec 2026</span>${LOGO_AT(240)}</div>`)))
  + day(slide('G', said('Waiting got shorter') + abs(128, 440, 800, 330, '', T(300, '38<span class="m">%</span>')) + abs(128, 800, 640, 160, '', '<div class="m" style="font-size:44px;line-height:56px">less waiting than in January</div>') + abs(960, 480, 832, 480, '', chart(26, 14, 25, 7))))
  + day(slide('G', said('Three things made the difference') + abs(128, 620, 1500, 340, '', '<div style="font-size:64px;line-height:100px;letter-spacing:-.02em">Nothing starts by itself<br>One window at a time<br>The backup runs at night</div>')))
  + day(slide('I', abs(128, 104, 1664, 600, '', T(180, 'Nobody misses the old one', 'line-height:1')))), 16), { bg: 'var(--wal)' });

/* paper, A4 at 96 px per inch */
const sheet = inner => small(`<div class="P" style="width:794px;height:1123px;padding:64px;font-size:14.7px;line-height:22px;position:relative">${inner}</div>`, 0.43);
const top = `<div class="fx sb">${LOGO_AT(174)}<span class="m">Dec 26, 2026</span></div>`;
const line = cells => `<div class="fx tn" style="height:44px;gap:0">${cells.map((c, i) => `<span style="${['flex:1', 'width:120px', 'width:120px;text-align:right'][i]}" class="${i === 1 ? 'm' : ''}">${c}</span>`).join('')}</div>`;
const facts = `<div style="display:grid;grid-template-columns:1fr 1fr;margin:32px 0 40px">${[['From', 'szatomi<br>Budapest'], ['To', 'Studio 4<br>Budapest']].map(r => `<div><div class="m" style="font-size:12px">${r[0]}</div>${r[1]}</div>`).join('')}</div>`;
const due = `<div class="I fx sb" style="border-radius:26px;padding:24px;margin-top:40px"><span>Pay by Jan 9</span>${T(43, '1 245 €')}</div>`;
pic('paper', 540, () => beside(day(sheet(top + T(43, 'Invoice 14', 'margin-top:96px') + facts + `<div class="ln">${[['Website design', '3 days', '900.00 €'], ['Icons', '1 day', '300.00 €'], ['Printing', '', '45.00 €']].map(line).join('')}</div>` + due))
  + day(sheet(top + T(43, 'Thank you for the evening', 'margin-top:96px') + '<div style="margin-top:32px;max-width:520px">Hi Anna,<br><br>Forty people came, and everybody stayed until the last record. That is mostly thanks to your speakers.<br><br>We would like to do it again in March. The room is free on the 13th and the 20th. Would one of them work for you?<br><br>Tomi</div>')), 24), { bg: 'var(--wal)' });

/* a game: the sun is made of squares, and each hit sends a wave through the ground */
const HOT = ['#ffe14d', '#ffc93c', '#ffa62e', '#ff7f2a', '#ff5a36', '#ff3d5a', '#e8318a'];
const sundown = () => {
  let out = ''; const c = 16, put = (x, y, s, f, o = 1) => { out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}"${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}/>`; };
  const gone = (x, y) => Math.hypot(x - 35, y - 24) < 3.4 || Math.hypot(x - 29, y - 25) < 2.2, wx = 35 * c, wy = 24 * c;
  for (let y = 0; y < 38; y++) for (let x = 0; x < 60; x++) {
    const r = 11.5, d = Math.hypot(x - 29.5, y - 12.9), k = (y - 1.9) / (2 * r);
    if (d <= r && !(k > 0.52 && k < 0.95 && (y - 13) % 4 === 0) && !gone(x, y)) { put(x * c + 1, y * c + 1, 14, HOT[Math.max(0, Math.min(6, Math.floor(k * 7)))]); continue; }
    const w = 1 - Math.abs(Math.hypot(x * c + 8 - wx, y * c + 8 - wy) - 190) / 46, s = w > 0.1 ? 3 + w * 8 : 3;
    put(x * c + 8 - s / 2, y * c + 8 - s / 2, s, w > 0.1 ? HOT[6] : '#efeeea', w > 0.1 ? w * 0.8 : 0.09);
  }
  [[600, 420, 9], [636, 404, 6], [540, 452, 7], [655, 470, 10], [470, 440, 6], [582, 500, 5]].forEach(([x, y, s], i) => put(x, y, s, HOT[4 + i % 3]));
  for (let i = 1; i < 9; i++) put(676 - i * 9 - 6 + 0, 474 - i * 0 + i * 11, 13 - i * 1.3, '#efeeea', 0.75 - i * 0.08);
  put(670, 462, 14, '#efeeea');
  for (let i = 0; i < 7; i++) put(560 + i * 16, 568, 14, '#efeeea');
  for (let i = 0; i < 3; i++) put(858 + i * 28, 26, 22, '#ff2a33', i < 2 ? 1 : 0.25);
  const n = (t, x, y, s) => `<div class="ab tn" style="left:${x}px;top:${y}px;font-size:${s}px;line-height:${s}px;letter-spacing:-.05em;font-weight:500;white-space:nowrap">${t}</div>`;
  return `<div style="width:960px;height:608px;position:relative;overflow:hidden;background:#0a0a0a;color:#efeeea"><svg width="960" height="608">${out}</svg><div class="ab" style="left:24px;top:22px;color:${HOT[1]}">${glyph('star', 1.6, 0.4)}</div>${n('1 480', 70, 18, 44)}<div class="ab" style="left:27px;top:74px">${glyph('trophy', 1.2, 0.3)}</div>${n('3 250', 70, 76, 22)}${n('×4', 882, 64, 44).replace('style="', `style="color:${HOT[3]};`)}</div>`;
};
pic('game', 482, () => small(sundown(), 0.7917), { bare: 1 });

/* an open view: a month of money */
const DAYS = [15, 2, 4, 0, 3, 7, 1, 2, 0, 5, 2, 3, 5, 0, 3, 3, 1, 5, 3, 0, 6, 10, 5, 11, 0, 1, 0, 0, 0, 0, 0];
const thin = (cells, i, on) => `<div class="fx tn ${on ? 'I' : ''}" style="height:30px;margin:0 -12px;padding:0 12px;border-radius:12px;position:relative">${i && !on ? '<span class="ab" style="left:12px;right:12px;top:0;height:1px;background:var(--border-strong)"></span>' : ''}${cells}</div>`;
pic('open', 520, () => small(el('G', 'width:1200px;height:826px;padding:24px;position:relative', `<div class="fx sb" style="align-items:flex-start"><div style="font-size:88px;line-height:80px;letter-spacing:-.06em;font-weight:500;margin-left:-4px;white-space:nowrap">1 284.60<span class="m"> €</span></div><div style="text-align:right"><div class="t3">December</div><div class="m">515.40 € left until the 31st</div></div></div>
  <div style="margin:32px 0 8px">${dots(64, 15, (x, y) => { const d = Math.floor(x / 2); return d > 30 ? 0.06 : 15 - y <= DAYS[d] ? (d === 25 ? RED : d ? 1 : 0.6) : 0.06; }, 14, 4)}</div>
  <div class="m" style="position:relative;height:18px"><span>Rent</span><span class="ab rt" style="left:900px">Today</span><span class="ab" style="right:0">31/12</span></div>
  <div style="display:grid;grid-template-columns:1fr 420px;gap:48px;margin-top:24px"><div><div class="fx sb" style="height:30px;margin-bottom:8px"><span class="t3">Payments <span class="m" style="font-weight:400">38</span></span><span class="fld" style="width:200px;padding-left:8px">${icon('search')}<span class="m">Bakery, 24/12, rent</span></span></div>${[['cart', 'Corner bakery', 'Groceries', '3 h ago', '6.40'], ['vehicle-subway', 'Metro ticket', 'Transport', '5 h ago', '4.20'], ['cart', 'Lidl', 'Groceries', '24/12', '58.35'], ['food', 'Pizzeria Nonna', 'Eating out', '24/12', '32.50'], ['cart', 'Fish market', 'Groceries', '23/12', '41.80'], ['heart-pulse', 'Pharmacy on the square', 'Health', '22/12', '18.90'], ['food', 'Noodle bar', 'Eating out', '21/12', '14.20'], ['cart', 'Lidl', 'Groceries', '21/12', '36.75']].map((r, i) => thin(`${icon(r[0])}<span style="width:270px">${r[1]}</span><span class="m" style="flex:1">${r[2]}</span><span class="m" style="width:70px;text-align:right">${r[3]}</span><span style="width:80px;text-align:right">${r[4]} €</span>`, i === 4 ? 0 : i, i === 3)).join('')}</div>
  <div><div class="fx sb" style="height:30px;margin-bottom:8px"><span class="t3">Categories</span></div>${[['home', 'Rent', 5, '620.00'], ['cart', 'Groceries', 2, '312.40'], ['food', 'Eating out', 1, '148.20'], ['heart-pulse', 'Health', 1, '108.00']].map((r, i) => thin(`${icon(r[0])}<span style="flex:1">${r[1]}</span>${squares(r[2], 10, 6, 2)}<span style="width:90px;text-align:right">${r[3]} €</span>`, i)).join('')}
  <div class="P" style="border-radius:16px;padding:16px;margin:16px 0 0 -16px"><div class="t3" style="margin-bottom:12px">New payment</div><div class="fx" style="align-items:flex-end">${[['Amount', '12.50', 90], ['Paid to', 'Corner bakery', 154], ['Day', '26/12', 76]].map(r => `<div style="width:${r[2]}px"><div class="m sm" style="margin-bottom:6px">${r[0]}</div><span class="fld">${r[1]}</span></div>`).join('')}${btn('Add')}</div></div></div></div>`), 0.6333), { bare: 1 });
}
