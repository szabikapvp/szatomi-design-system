/* Drawings for the chapters about any software. */

const LOGO_AT = (w, style = '') => `<svg width="${w}" height="${w * 288 / 1360}" viewBox="0 0 1360 288" style="${style}"><path fill="currentColor" d="${LOGO}"/></svg>`;
const modes = ['Quiet', 'Balanced', 'Performance'];

/* 1 principles */
pic('principles', 420, () => rw(
  el('P pan', 'width:312px', co(`<div class="t3">Battery</div>${val(84, '%', 'n')}${squares(8)}<div>About 5 hours left</div>${seg(modes, 1)}`, 16)),
  el('P', 'width:312px;border:2px solid var(--text);border-radius:4px;padding:10px 24px 40px 14px', co(`<div class="fx sb"><b class="rt" style="font-size:20px">BATTERY</b><span style="background:#2fa84f;color:#fff;border-radius:99px;padding:2px 10px;font-size:12px">● Good</span></div><div style="font-size:26px;font-weight:700">84%</div><div style="height:10px;border:2px solid;border-radius:99px;overflow:hidden"><div style="width:84%;height:100%;background:linear-gradient(90deg,#7bd389,#2fa84f)"></div></div><div class="m" style="font-size:11px">Time remaining: 5h 02m</div><div class="fx">${btn('Quiet')}${btn('Performance')}</div>`, 12))));

/* 2 the ten states of one box */
const disk = (o = {}) => tile(156, 156, { v: val(412, ' GB'), n: 'Disk', mid: squares(6, 10, 8, 2), ...o });
pic('states', 612, () => grid(4, [
  ['Normal', disk()], ['Pointer over it', disk({ style: 'background:var(--surface-hover)' })],
  ['Pressed', el('', 'width:156px;height:156px;display:grid;place-items:center', el('', `transform:scale(${152 / 156})`, disk({ style: 'background:var(--surface-hover)' })))],
  ['Selected or on', disk({ cls: 'I' })],
  ['Reached with the keyboard', el('kr', 'border-radius:20px', disk())],
  ['Not available', disk({ cls: 'P ft', v: val('–', ''), mid: '', nc: '', n: '<span class="m" style="white-space:normal;display:block">Not connected</span>Disk' })],
  ['Loading', disk({ v: `<div style="height:32px;display:grid;place-items:center start">${loading()}</div>`, mid: '' })],
  ['Empty', disk({ v: '', mid: '', n: `<div style="position:relative;height:88px;margin:-12px -12px 8px">${ascii(12, 5)}</div>No disk yet` })],
  ['Something went wrong', disk({ v: '<div class="rt" style="white-space:normal">Couldn’t read this disk.</div>', mid: btn('Try again', 'g') })],
  ['Text that’s too long', disk({ n: '<span style="display:block;overflow:hidden;text-overflow:ellipsis">Holiday photos and videos</span>' })],
].map(([t, h]) => under(h, t)).join(''), 12, 'row-gap:20px'));

/* 3 an example in four steps */
pic('example', 330, () => fx([
  ['1. Surface and size', `<div style="position:relative">${tile(156, 156)}<div class="ab" style="inset:12px;border:1px dashed var(--border-strong)"></div>${at(0, -26, dimH(156, 156))}</div>`],
  ['2. The value', tile(156, 156, { v: val(412, ' GB') })],
  ['3. Name and squares', disk()],
  ['4. The smallest size', iconTile('hard-drive')],
].map(([t, h]) => el('', '', under(el('', 'height:156px;display:flex;align-items:flex-end', h), t, 12))).join(''), 'gap:24px;align-items:flex-end;margin-top:26px'));

/* 4 color */
const SURF = [['bg', 'Cream', '#efeeea', '#000000'], ['surface', 'White', '#ffffff', '#151514'], ['surface-side', 'Side gray', '#e2e1db', '#1f1f1e'], ['control', 'Control gray', '#e4e3dd', '#262625'], ['float', 'Light gray', '#dfded8', '#232322'], ['inverse', 'Black', '#0a0a0a', '#f3f2ee']];
pic('surfaces', 400, () => ['light', 'dark'].map(t => `<div data-theme="${t}" style="width:100%;padding:24px;background:${t === 'light' ? '#c9c6bb' : '#2a2926'};color:var(--text)"><div class="m" style="margin-bottom:12px">${t === 'light' ? 'Light' : 'Dark'}</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px">${SURF.map(([v, n, l, d]) => `<div><div style="height:72px;border-radius:8px;background:var(--${v})"></div><div class="md" style="margin-top:8px">${n}</div><div class="m sm">${t === 'light' ? l : d}</div></div>`).join('')}</div></div>`).join(''), { style: 'display:grid;grid-template-rows:1fr 1fr' });

pic('red', 340, () => rw(
  co(holdBtn(46) + ruler(0.5, 181) + `<div class="fx tn" style="gap:0">${[23, 24, 25, 26, 27].map(d => `<span style="width:36px;text-align:center" class="${d === 25 ? 'rt md' : ''}">${d}</span>`).join('')}</div>` + dots(16, 6, (x, y) => 6 - y <= [3, 5, 2, 4, 6, 3, 4, 5][x >> 1] ? (x > 13 ? RED : 1) : OFF) + fx(mark('r live') + 'Recording 0:42'), 24, 'align-items:center'),
  co(el('R pan', 'width:260px', '<div class="t3">Backups</div><div>Everything is fine</div>') + el('P pan', 'width:260px', `<div class="t3 rt" style="margin-bottom:12px">Processor</div><div class="fx" style="align-items:flex-end;height:56px;gap:8px">${[20, 34, 28, 46, 56, 40, 30, 22].map(h => el('R', `flex:1;height:${h}px`)).join('')}</div>`), 12)));

/* 5 boxes */
pic('nesting', 400, () => el('', 'position:relative;margin:0 0 0 20px', el('G', 'width:348px;height:264px;border-radius:32px;padding:12px;display:grid;grid-template-columns:repeat(2,156px);grid-template-rows:156px 72px;gap:12px', `${tile(156, 156, { v: val('21:45'), n: 'Time' })}${tile(156, 156, { cls: 'I', v: val(84, '%'), n: 'Battery' })}${tile(324, 72, { v: '', n: 'Weightless' }).replace('flex-direction:column', 'flex-direction:column;grid-column:span 2')}`)
  + at(0, -30, dimH(348, 348)) + at(-34, 0, dimV(264, 264)) + at(336, 200, '') + at(168, 276, dimS(12, 12)) + at(0, 276, dimS(12, 12))
  + at(370, 0, 'Panel 32') + at(370, 22, 'Gap 12', 'color:var(--muted)') + at(370, 44, 'Box 20') + `<svg class="ab" width="60" height="30" style="left:312px;top:-10px;overflow:visible"><path d="M31 14L52 20" stroke="currentColor"/></svg>`), { bg: 'var(--wal)' });

const depth = (n) => n;
pic('depth', 300, () => rw(
  el('P pan', 'width:260px', `<div class="t3" style="margin-bottom:16px">Display</div>${el('S', 'border-radius:10px;padding:12px 16px', '<div>Resolution</div><div class="m">1920 × 1080</div>')}`),
  el('C2', 'width:270px;border-radius:20px;padding:12px', el('P', 'border-radius:8px;padding:12px', `<div class="t3" style="margin-bottom:12px">Display</div>${el('S', 'border-radius:4px;padding:10px', el('P', 'border-radius:4px;padding:10px', el('C', 'border-radius:4px;padding:8px', '1920 × 1080')))}`))));

const ringText = `<div style="columns:2;column-gap:24px">Every panel that opens over a window has a solid ring in the color of the ground. It is six pixels wide and keeps the text of the window away from the panel. Without it, a white panel on a white window has no edge at all, and the two texts run into each other. The ring has no shadow and no line. It is only a little space that belongs to the panel, and it moves with it. Everything that opens over a window has it, except for things that are gray, because they already have an edge.</div>`;
pic('ring', 300, () => el('P', 'position:absolute;inset:24px;border-radius:4px;padding:24px;font-size:16px;line-height:24px', ringText) + el('P pan ring', 'width:260px;position:relative;z-index:1', `<div class="t3">Wi-Fi</div><div class="m" style="margin-bottom:16px">Connected to Home</div>${btn('Disconnect', 'g')}`) , { bg: 'var(--wal)' });

/* 6 space */
pic('padding', 370, () => grid(2, el('P', 'width:290px;border-radius:16px;padding:16px;position:relative', `<div class="ab hatch" style="inset:0;border-radius:16px;overflow:hidden"><div class="P ab" style="inset:16px"></div></div><div style="position:relative"><div class="t3">Storage</div>${val(412, ' GB', 'n')}<div style="margin:16px 0">${squares(6)}</div><div>120 GB are pictures</div></div>${at(0, 0, '<span class="sm tn" style="font-size:11px;line-height:14px">16</span>', 'left:133px;top:1px;background:var(--surface);padding:0 4px')}${at(0, 0, '<span class="sm tn" style="font-size:11px;line-height:14px">16</span>', 'left:1px;top:50%;background:var(--surface);padding:0 1px')}${at(0, 0, '<span class="sm tn" style="font-size:11px;line-height:14px">16</span>', 'left:auto;right:1px;top:50%;background:var(--surface);padding:0 1px')}${at(0, 0, '<span class="sm tn" style="font-size:11px;line-height:14px">16</span>', 'left:133px;top:auto;bottom:1px;background:var(--surface);padding:0 4px')}`)
  + el('P', 'width:310px;border-radius:16px;padding:16px 4px 4px;position:relative', `<div class="t3" style="padding:0 12px 8px">Networks</div>${['Home', 'Studio', 'Café', 'Guest'].map((n, i) => row(n, i === 3 ? 'Saved' : ['Connected', 'Saved', 'Open'][i], i === 3 ? 'I' : '', i === 3 ? 'position:relative;z-index:1' : '')).join('')}<div class="hatch ab" style="inset:auto 0 0;height:34px;border-radius:0 0 16px 16px;z-index:0"></div>`)
  + el('', 'grid-column:1', lab('Text: 16 on every side')) + lab('Rows: 4 around the highlight, 12 beside its text'), 24, 'row-gap:12px;align-items:end'));

const netRows = (s, n = 4) => ['Home', 'Studio', 'Café', 'Guest', 'Neighbor'].slice(0, n).map((x, i) => row(icon('wifi-1') + x, ['Connected', 'Saved', 'Open', 'Saved', 'Locked'][i], (s ? 's ' : '') + (i ? '' : 'I'))).join('');
pic('even', 330, () => {
  const wifi = (size, x) => `<div class="I fx" style="width:156px;height:72px;border-radius:20px;padding-left:12px;gap:12px"><span style="width:${size}px;height:${size}px;border-radius:8px;display:grid;place-items:center;background:var(--inverse-control)">${icon('wifi-1', x)}</span><span><div class="md">Home</div><div class="m">Wi-Fi</div></span></div>`;
  const block = low => low ? tall(0.64, 72, 156, 'speaker-2').replaceAll('padding-bottom:24px', 'padding-bottom:12px') : tall(0.64, 72, 156, 'speaker-2');
  const one = bad => fx(el('', 'position:relative;margin-top:30px', wifi(bad ? 36 : 48, bad ? 18 : 24) + at(0, -34, dimS(12, 12, 't')) + at(-34, 0, dimV(bad ? 18 : 12, '')) + at(-54, bad ? 0 : -3, `<span class="sm tn">${bad ? 18 : 12}</span>`) + at(-34, bad ? 54 : 60, dimV(bad ? 18 : 12, '')) + at(-54, bad ? 54 : 57, `<span class="sm tn">${bad ? 18 : 12}</span>`))
    + el('', 'position:relative', block(bad) + at(0, 162, dimS(24, 24)) + at(82, bad ? 144 : 132, dimV(bad ? 12 : 24, '')) + at(104, bad ? 140 : 134, `<span class="sm tn">${bad ? 12 : 24}</span>`)), 'gap:22px;align-items:center;margin-left:6px');
  return rw(one(), one(1));
}, { bg: 'var(--wal)' });
pic('density', 330, () => rw(el('P', 'width:240px;border-radius:16px;padding:16px 4px 4px', `<div class="t3" style="padding:0 12px 8px">Networks</div>${netRows(0)}`), el('P', 'width:300px;border-radius:20px;padding:24px 8px 8px;font-size:14px;line-height:20px', `<div style="font-size:18px;line-height:24px;padding:0 16px 12px">Networks</div>${netRows(0).replaceAll('style=""', 'style="height:36px;padding:0 16px;gap:10px"')}`)));

pic('skeleton', 290, () => fx([['Value and name', tile(156, 156, { v: val(84, '%'), n: 'Battery' })], ['Something in between', tile(156, 156, { v: val(38, '%'), n: 'Processor', mid: chart(16, 6) })], ['Icon at the top right', tile(156, 156, { v: `<div class="fx sb">${val(7)}${icon('chat')}</div>`, n: 'Messages' })], ['Centered: dial, clock, icon', roundTile(156, face(132))]].map(([t, h]) => under(h, t)).join(''), 'gap:12px'));

pic('board', 420, () => { const c = 84, w = 5, h = 4, W = w * c - 12, H = h * c - 12; let g = ''; for (let i = 0; i <= w; i++) g += `M${i * c - 6 + 0.5} -6V${H + 6}`; for (let i = 0; i <= h; i++) g += `M-6 ${i * c - 6 + 0.5}H${W + 6}`; const p = (x, y, a, b, o) => at(x * c, y * c, tile(a * c - 12, b * c - 12, o)); return el('', `position:relative;width:${W}px;height:${H}px`, `<svg class="ab" width="${W}" height="${H}" style="overflow:visible"><path d="${g}" stroke="var(--border-strong)"/></svg>` + at(0, 0, roundTile(156, face(132))) + at(2 * c, 0, wideTile(156, 'wifi-1', 'Home', 'I', { key: 1, sub: 'Wi-Fi' })) + at(4 * c, 0, iconTile('bluetooth')) + p(0, 2, 2, 1, { v: '', n: 'Notes' }) + p(0, 3, 3, 1, { v: '', n: 'Weightless' }) + p(3, 3, 2, 1, { v: '', n: 'Calendar' }) + at(2 * c, c, el('dash', `width:${2 * c - 12}px;height:${2 * c - 12}px;border-radius:20px`)) + at(2 * c + 118, c + 34, tile(156, 156, { v: val(38, '%'), n: 'Processor', mid: chart(16, 6) }), 'z-index:2') + at(2 * c + 262, c + 178, icon('cursor', 22), 'z-index:3')); });

/* small windows, drawn at half size */
const sideList = (items, on = 0, icons = true) => items.map(([i, n], k) => row((icons ? icon(i) : '') + n, '', k === on ? 'I' : '')).join('');
const FOLD = [['home', 'Home'], ['arrow-download', 'Downloads'], ['image', 'Pictures'], ['music-note-2', 'Music'], ['hard-drive', 'Drives']];
const appWin = (w, h, side, main, o = {}) => el('G', `width:${w}px;height:${h}px;border-radius:4px;padding:12px;display:grid;grid-template-columns:${o.sw || 240}px 1fr;gap:12px;position:relative;${o.style || ''}`, `<div style="padding-top:12px">${side}</div>${main}`);
pic('window', 300, () => fx([['Narrow: icons', 400, 60, 1], ['Normal', 640, 240, 1], ['Wide: more columns', 1140, 240, 2]].map(([t, w, s, c]) => under(el('', 'zoom:.31', appWin(w, 640, FOLD.map(([i, n], k) => row(icon(i) + (s > 60 ? n : ''), '', k ? '' : 'I', s > 60 ? '' : 'padding:0 21px')).join(''), el('P', 'border-radius:16px;padding:16px;display:grid;gap:32px;align-content:start;grid-template-columns:' + (c > 1 ? '1fr 1fr' : '1fr'), Array.from({ length: c }, (_, i) => lines(c > 1 ? 24 : 24, 100, i * 3 + 1, 10, 14)).join('')), { sw: s })), t)).join(''), 'gap:20px;align-items:flex-end'), { bg: 'var(--wal)' });

pic('cut', 250, () => fx(el('P', 'width:300px;height:154px;border-radius:16px;overflow:hidden;padding:24px 8px 0;position:relative', `<div class="t3" style="padding:0 12px 8px">Recent</div>${['Notes', 'Holiday photos', 'Shell plan', 'Invoice'].map((n, i) => row(icon(['note', 'image', 'document-text', 'document-text'][i]) + n, ['just now', '5 min ago', '3 h ago', '03/12'][i])).join('')}`) + el('', 'width:200px;margin-top:120px', '<div>The fourth row is cut in half.</div><div class="m">So there is more below.</div>'), 'gap:24px'));

/* 7 text */
pic('type', 330, () => fx(el('P pan', 'width:290px', `<div class="t3">Battery</div><div style="margin:16px 0 4px">${val(84, '%', 'n')}</div><div>About 5 hours left</div><div class="m sm" style="margin-top:20px">Last charged to 100% at 08:20</div>`) + co([['16 Medium', 'Title'], ['44 Medium', 'One large number'], ['13 Regular', 'Text'], ['12 Regular, gray', 'Label']].map(([a, b], i) => el('', `margin-top:${[0, 20, 22, 18][i]}px`, `<span class="md">${b}</span> <span class="m">${a}</span>`)).join(''), 0), 'gap:32px;align-items:center'));

pic('numbers', 230, () => fx([[val(84, '%', 'n'), 'Percent, no space'], [val('9.2', ' GB', 'n'), 'A space before a unit'], [val('12\u2009480', '', 'n'), 'Groups of three'], [val('18:40', '', 'n'), 'Time']].map(([h, t]) => under(h, t, 12)).join(''), 'gap:44px;align-items:flex-end'));

/* 8 icons and pictures */
pic('icon-on', 200, () => fx([['Wi-Fi', iconTile('wifi-1'), iconTile('wifi-1', 'I')], ['A song you like', ...['heart', 'heart fi-on'].map(i => el('', 'width:72px;height:72px;display:grid;place-items:center', icon(i, 24)))], ['The current page', ...['', 'I'].map(c => el('P', 'width:140px;border-radius:16px;padding:8px', row(icon('folder') + 'Pictures', '', c, 'padding:0 12px')))]].map(([t, off, on]) => under(fx(off + on, 'gap:12px;height:72px'), t, 12)).join(''), 'gap:44px'));
pic('icons', 270, () => rw(
  co(el('fl', 'border-radius:10px;padding:8px 8px 8px 12px;margin-left:36px;align-self:flex-start', `<span class="fx">Screenshot <span>${keys('Super', 'S')}</span></span>`) + el('P fx', 'border-radius:16px;padding:8px;gap:4px', ['crop', 'camera', 'eyedropper', 'clipboard', 'record'].map((n, i) => btn('', i === 1 ? 'g' : 'q', n)).join('')), 8),
  el('P pan', 'width:280px;height:150px', `<div class="t3">Backup</div><div class="fx" style="margin-top:28px;gap:24px">${icon('shapes')}${icon('cube')}${icon('link')}</div>`)));

pic('pictures', 330, () => rw(
  el('P', 'width:300px;height:140px;border-radius:16px;padding:12px;display:flex', cover(116, 116, 8) + el('co sb', 'padding:4px 0 4px 16px;flex:1', `<div><div class="md">Weightless</div><div class="m">Marconi Union</div></div><div class="fx" style="gap:12px">${icon('previous')}${icon('pause', 22)}${icon('next')}</div>`)),
  el('', 'width:300px;height:140px;border-radius:20px;display:flex;overflow:hidden;background:#f3c9b4;color:#5b2411', cover(140) + el('co sb', 'padding:16px;flex:1', `<div><div class="md">Weightless</div><div>Marconi Union</div></div><div class="fx" style="gap:12px">${icon('previous')}${icon('pause', 22)}${icon('next')}</div>`))));

const roundBoard = wrong => el('G', 'zoom:.92;width:348px;border-radius:32px;padding:12px;display:grid;grid-template-columns:repeat(4,72px);gap:12px', [
  [2, 2, roundTile(156, face(132))],
  [2, 1, wrong ? wideTile(156, 'wifi-1', 'Home', 'I', { key: 1, sub: 'Wi-Fi', style: 'border-radius:36px' }).replace('border-radius:8px', 'border-radius:50%') : wideTile(156, 'wifi-1', 'Home', 'I', { key: 1, sub: 'Wi-Fi' })],
  [1, 1, wrong ? roundTile(72, icon('bluetooth', 24), 'I') : iconTile('bluetooth', 'I')], [1, 1, wrong ? roundTile(72, icon('weather-moon', 24)) : iconTile('weather-moon')],
  [2, 2, wrong ? roundTile(156, co(val(38, '%') + '<div class="m">Processor</div>', 4, 'align-items:center')) : tile(156, 156, { v: val(38, '%'), n: 'Processor', mid: chart(16, 6) })],
  [2, 2, roundTile(156, dial(132, 0.38, val('18:40'), { rest: 1 }))],
].map(([w, h, t]) => `<div style="grid-column:span ${w};grid-row:span ${h}">${t}</div>`).join(''));
pic('round-boxes', 420, () => rw(roundBoard(), roundBoard(1)), { bg: 'var(--wal)' });

pic('people', 220, () => fx(['Anna', 'Bence', 'Dóri', 'Máté'].map(n => co(person(n, 12, 4, 96) + `<div class="fx">${person(n)}<span>${n}</span></div>`, 16)).join(''), 'gap:40px'));

pic('logo', 260, () => ['light', 'dark'].map(t => `<div data-theme="${t}" style="flex:1;height:260px;background:var(--bg);color:var(--text);display:grid;place-items:center"><div style="position:relative;padding:22px;border:1px dashed var(--muted)">${LOGO_AT(240)}${t === 'light' ? at(22, 52, dimS(11, ''), 'display:none') : ''}</div></div>`).join(''), { style: 'display:flex' });

/* 9 dots and ascii */
pic('cells', 400, () => grid('1fr 200px', `<div>${[[3, 1, 'Signal, tiny charts'], [6, 2, 'Charts, pictures up to 144'], [8, 2, 'Rows: battery, waiting'], [9, 3, 'Pictures of 216'], [12, 4, 'Large rows, wallpaper']].map(([s, g, t]) => `<div class="fx" style="gap:20px;min-height:64px"><span style="width:124px;display:flex;justify-content:flex-end">${dots(s === 8 ? 10 : 7, s === 8 ? 1 : s > 9 ? 3 : 4, (x, y) => (x * 7 + y * 3) % 5 ? 1 : OFF, s, g)}</span><span><b class="md">${s} + ${g}</b><br><span class="m">${t}</span></span></div>`).join('')}</div>` + co(under(glyph('alert'), '144 px, clear', 12) + under(el('', 'height:36px;display:flex;align-items:flex-end', dots(18, 18, (x, y) => glyphRows('alert')[y][x], 1, 0.33)), `<span class="fx">${mark('r')}24 px, unreadable</span>`, 8), 40), 40, 'align-items:center'));

pic('ascii', 330, () => rw(
  el('P', 'width:300px;height:220px;border-radius:16px;overflow:hidden;position:relative', el('', 'position:absolute;inset:0 0 72px', ascii(25, 8)) + el('ab', 'left:24px;bottom:24px', '<div class="md">No notifications</div>')),
  el('P', 'width:300px;height:220px;border-radius:16px;overflow:hidden;position:relative', ascii(25, 12, { still: 1, style: 'color:var(--muted)' }) + el('ab', 'left:24px;top:40px;width:240px', '<div class="t3">No notifications</div><div>When something needs you, it shows up here and stays until you clear it.</div>'))));

/* 10 controls */
pic('button', 420, () => co(
  el('', 'position:relative;width:366px;height:120px;margin:34px 0 0 0', el('I', 'width:366px;height:120px;border-radius:32px;display:flex;align-items:center;padding:0 0 0 32px;gap:32px', icon('arrow-clockwise', 64, '--icon:var(--icon-off)') + '<span style="font-size:52px;line-height:72px;font-weight:500">Restart</span>') + at(-34, 0, dimV(120, 30)) + at(0, 126, dimS(32, 8)) + at(96, 126, dimS(32, 8)) + at(318, 126, dimS(48, 12)) + at(378, 0, '<span class="nw">Corner 8</span>'))
  + el('', 'display:flex;gap:32px;margin-top:56px;align-items:flex-end', [['Main', btn('Restart', '', 'arrow-clockwise')], ['Normal', btn('Copy', 'g')], ['Quiet', btn('Rename', 'q')], ['Danger', btn('Delete', 'd')], ['Round main button', `<span class="main">${icon('play', 24)}</span>`]].map(([t, h]) => under(h, t, 12)).join('')), 0, 'align-items:center'));

pic('choice', 310, () => fx(under(el('', 'display:grid;gap:12px', seg(modes, 1) + fx(sw(1) + 'Do not disturb') + fx(sw(0) + 'Do not disturb')), 'A few, and on or off', 20)
  + under(el('', 'width:240px;height:190px;position:relative', `<div class="m" style="margin-bottom:8px">Time zone</div><div class="fld sb">Budapest${icon('chevron-down')}</div>` + at(0, 20, el('fl', 'width:240px', row('ber<span class="cur" style="margin-left:-9px"></span>', '', 's') + row('Berlin', 'UTC+1', 's I') + row('Bern', 'UTC+1', 's')))), 'Many: the list covers its field', 12)
  + under(el('P', 'width:170px;border-radius:16px;padding:4px', ['Never', 'When locked', 'Always'].map((x, i) => row(x, '', i === 1 ? 'I' : '')).join('')), 'Long options', 12), 'gap:24px;align-items:flex-end'));

pic('sliders', 330, () => grid('1fr auto', co(under(fx(ruler(0.64, 301) + '<span class="md tn" style="width:44px;text-align:right">64%</span>', 'gap:16px'), 'A ruler: the normal one', 12) + under(el('P', 'padding:12px;border-radius:16px', block(0.64, 300, 'speaker-2', '64%')), 'A block: in a pop-up', 12), 36) + under(el('G', 'padding:12px;border-radius:32px;display:flex;gap:12px', tall(0.64, 72, 156, 'speaker-2') + tall(0.4, 72, 156, 'weather-sunny')), 'A block: in a box', 12), 60, 'align-items:end'), { bg: 'var(--wal)' });

pic('number', 160, () => fx([['Normal', `<span class="fld tn" style="width:132px">38 <span class="m">px</span></span>`], ['Typing', `<span class="fld kr tn" style="width:132px"><span>38/2<span class="cur"></span></span> <span class="m">px</span></span>`], ['Dragging', `<span class="fld tn" style="width:132px;position:relative;background:var(--control-hover)">52 <span class="m">px</span><span class="ab" style="right:12px">${icon('arrow-swap', 18)}</span></span>`]].map(([t, h]) => under(h, t, 12)).join(''), 'gap:44px'));

pic('menu', 330, () => fx(under(fx(btn('Edit', 'g', 'edit') + btn('More', 'g'), ''), 'Before', 12) + under(el('', 'position:relative;width:300px;height:226px', fx(btn('Edit', 'g', 'edit'), '') + at(83, 0, el('fl', 'width:230px', row(icon('copy') + 'Duplicate', 'Ctrl D', 's h') + row(icon('edit') + 'Rename', 'F2', 's') + row(icon('arrow-move') + 'Move', 'Ctrl M', 's') + row(icon('share-android') + '<span class="ft">Share</span>', '<span class="ft">Offline</span>', 's ft') + el('', 'height:1px;background:var(--border-strong);margin:8px 12px') + row(icon('delete') + 'Delete', 'Del', 's').replace('class="row', 'style="color:var(--accent-text-strong)" class="row')))), 'Open: it lies where the button was', 12), 'gap:80px;align-items:flex-start'));

const holdBtn = p => `<div class="C" style="position:relative;width:120px;height:30px;border-radius:8px;overflow:hidden;font-weight:500;text-align:center;line-height:30px;color:var(--accent-text-strong)">Hold to delete<div class="R" ${p === 'live' ? 'data-hold' : ''} style="position:absolute;left:0;top:0;bottom:0;width:${p === 'live' ? 0 : p}%;overflow:hidden"><div style="width:120px;white-space:nowrap">Hold to delete</div></div></div>`;
pic('hold', 160, () => fx([['Before', holdBtn(0)], ['After 400 ms', holdBtn(50)], ['After 800 ms, done', holdBtn(100)], ['In motion', holdBtn('live')]].map(([t, h]) => under(h, t, 12)).join(''), 'gap:28px'));

const songs = ['Weightless', 'An Ending', 'Says', 'Avril 14th'];
pic('drag', 300, () => el('P', 'width:360px;border-radius:16px;padding:16px 4px 4px;position:relative', `<div class="t3" style="padding:0 12px 8px">Evening</div>${row(songs[0], '8:09')}${el('dash', 'height:30px;border-radius:12px')}${row(songs[2], '8:18')}${el('C', 'height:30px;border-radius:12px')}${row(songs[3], '2:05')}` + at(40, 132, row(songs[1], '4:22', 'h', 'width:352px'), 'z-index:2') + at(300, 150, icon('cursor', 22), 'z-index:3')));

/* 11 states */
pic('loading', 200, () => fx(under(el('', 'height:44px;display:flex;align-items:flex-end', loading()), 'Nobody knows how long', 16) + under(co(`<div class="fx sb" style="width:316px"><span>Copying 1 240 files</span><span class="m tn">62%, about 2 min left</span></div><span style="align-self:flex-start">${squares(10, 16, 12, 4)}</span>`, 12), 'With a known end', 16), 'gap:90px;align-items:flex-end'));
pic('error', 260, () => el('P', 'width:460px;border-radius:16px;padding:8px', row(icon('wifi-1') + 'Home', 'Connected', 'I') + el('', 'padding:8px 16px', `<div class="fx" style="gap:10px">${icon('wifi-1')}Studio</div><div class="fx" style="margin:10px 0 6px"><span class="fld" style="flex:1;box-shadow:inset 0 0 0 1px var(--accent)">••••••••</span>${btn('Try again')}</div><div class="fx sb"><span class="rt">That password didn’t work.</span>${btn('Details', 'q')}</div>`) + row(icon('wifi-1') + 'Café', 'Open')));

/* 12 charts */
pic('charts', 330, () => grid('1fr 1fr', el('P pan', '', `<div class="fx sb"><span class="t3">Processor</span>${val(38, '%')}</div><div style="margin:20px 0 10px">${chart(35, 10)}</div><div class="fx sb m sm" style="width:278px"><span>21:15</span><span>Now</span></div>`) + el('P pan', '', `<div class="t3">Memory</div><div style="margin:12px 0 14px">${val('9.2', ' GB', 'n')}</div>${squares(6)}<div class="ln" style="margin-top:12px">${[['Firefox', 4, '3.1 GB'], ['Steam', 2, '1.4 GB'], ['Kitty', 1, '0.2 GB']].map(r => `<div class="fx tn" style="height:36px"><span style="flex:1">${r[0]}</span>${squares(r[1], 10, 6, 2)}<span style="width:60px;text-align:right">${r[2]}</span></div>`).join('')}</div>`), 12, 'align-items:stretch'));
pic('dial', 324, () => fx(roundTile(276, dial(252, 0.62, `<div class="n">18:40</div><div class="m" style="margin-top:4px">left</div>`, { rest: 1 })) + roundTile(276, face(252)), 'gap:12px'));
pic('dimension', 320, () => el('', 'position:relative;margin-top:26px;margin-left:26px', el('P', 'width:480px;height:236px;border-radius:0', el('', 'padding:24px', lines(9, 90, 3))) + at(0, -28, dimH(480, 960)) + at(-28, 0, dimV(236, 472))), { bg: 'var(--wal)' });

/* 13 motion */
const RUNS = [['Small, 120 ms', 120, 1], ['Bounce, 180 ms', 180, 0.72], ['Throw, 300 ms', 300, 0.8]];
pic('springs', 300, () => el('', 'width:640px;position:relative;height:222px', RUNS.map(([name, ms, d], r) => el('ab', `left:0;top:${r * 78}px;width:640px;height:66px`,
  lab(name) + `<div data-run="${ms},${d}" style="position:absolute;left:0;right:0;top:26px;height:36px">${Array.from({ length: 28 }, (_, i) => el('I', `position:absolute;left:${(springAt(ms, d, i / 60) * 560).toFixed(1)}px;top:0;width:36px;height:36px;border-radius:10px;opacity:.1`)).join('')}${el('I', 'position:absolute;left:560px;top:0;width:36px;height:36px;border-radius:10px')}</div>`)).join('') + el('ab', 'left:596px;top:18px;width:0;height:204px;border-left:1px dashed')));
pic('grow', 310, () => fx([[0, '0 ms'], [33, '33 ms'], [67, '67 ms'], [180, '180 ms']].map(([ms, name]) => {
  const W = 168, H = 240, p = ms === 180 ? 1 : springAt(180, 0.72, ms / 1000), mix = (a, b) => a + (b - a) * p;
  /* the box starts as the button of 30 and ends as the menu with its ring of 6 */
  const box = [mix(W - 36, 6), mix(H - 34, 14), mix(30, W - 12), mix(30, H - 58)], ring = Math.min(6, 12 * p);
  return under(el('', `width:${W}px;height:${H}px;position:relative;background:var(--wal);border-radius:10px;overflow:hidden`,
    el('G', 'position:absolute;left:0;right:0;bottom:0;height:38px') + el('', 'position:absolute;right:6px;bottom:4px;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:var(--control)', icon('battery-5'))
    + (p ? el('G', `position:absolute;left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px;border-radius:${mix(8, 22)}px;overflow:hidden`, el('P', `position:absolute;inset:${ring}px;border-radius:${mix(8, 22) - ring}px;overflow:hidden`,
      el('', 'position:absolute;left:50%;bottom:0;width:144px;height:164px;margin-left:-72px;padding:16px', val(84, '%', 'v') + `<div style="margin:12px 0 14px">${squares(8, 10, 8, 3)}</div><div>5 hours left</div><div style="margin-top:12px">${btn('Settings', 'g', '', 'width:100%')}</div>`))) : '')), name);
}).join(''), 'gap:16px'));
const smallBoard = (style = '') => el('G', `width:348px;border-radius:32px;padding:12px;display:grid;grid-template-columns:repeat(4,72px);gap:12px;${style}`,
  `<div class="P fx" style="height:44px;border-radius:20px;padding:0 16px 0 13px;grid-column:1/-1">${icon('search')}<span class="m">Search or ask</span></div><div style="grid-column:span 2;grid-row:span 2">${roundTile(156, face(132))}</div>${iconTile('wifi-1', 'I')}${iconTile('bluetooth', 'I')}${iconTile('weather-moon')}${iconTile('settings')}`);
const dashed = (x, y, w, h, r = 20, style = '') => el('ab', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;border:1px dashed;${style}`);
pic('throw', 428, () => {
  const k = 760 / 1920, w = 348, h = 236, X = [12, 786, 1560], Y = [12, 1080 - 44 - 12 - h], from = [560, 470], v = [3300, -1150];
  const mid = ([x, y]) => [(x + w / 2) * k, (y + h / 2) * k], end = [from[0] + v[0] * 0.2, from[1] + v[1] * 0.2];
  const path = Array.from({ length: 24 }, (_, i) => mid([springAt(300, 0.8, i / 60, from[0], X[2], v[0]), springAt(300, 0.8, i / 60, from[1], Y[0], v[1])]));
  const [a, b] = [mid(from), mid(end)];
  return screen(winText(2, 2, 1150, 1036, { lh: 48 }) + winText(1154, 2, 764, 517, { cls: 'dk', lh: 48 }) + winText(1154, 521, 764, 517, { cls: 'dk', lh: 48 }) + at(0, 1042, bar(1920, { music: false, timer: false })) + at(X[2], Y[0], smallBoard()) + at(from[0], from[1], smallBoard('opacity:.5')))
    + el('ab', 'left:0;top:0;width:760px;height:428px', X.flatMap((x, i) => Y.map((y, j) => i === 2 && j === 0 ? '' : dashed(x * k, y * k, w * k, h * k, 32 * k))).join('')
      + `<svg class="ab" width="760" height="428" style="inset:0"><path d="M${a.map(n => n.toFixed(1)).join(' ')}L${b.map(n => n.toFixed(1)).join(' ')}" stroke="currentColor" fill="none"/><path d="M${(b[0] - 6).toFixed(1)} ${b[1].toFixed(1)}h12M${b[0].toFixed(1)} ${(b[1] - 6).toFixed(1)}v12" stroke="currentColor" stroke-width="2"/>${path.filter(([x, y]) => x < X[2] * k - 4 || y > (Y[0] + h) * k + 4).map(([x, y]) => `<rect x="${(x - 3).toFixed(1)}" y="${(y - 3).toFixed(1)}" width="6" height="6" fill="currentColor"/>`).join('')}</svg>`
      + [[from[0] * k, (from[1] + h) * k + 6, 'You let go here'], [b[0] - 30, b[1] + 14, 'It would end here'], [X[2] * k + 8, (Y[0] + h) * k + 8, 'The nearest place']].map(([x, y, t]) => at(x, y, `<span class="P sm nw" style="padding:4px 8px;border-radius:6px;color:var(--text)">${t}</span>`)).join(''));
}, { bare: 1 });
pic('edge', 330, () => {
  const L = 250, over = 160, size = 348, moved = Math.round(over * size * 0.55 / (size + 0.55 * over)), x = L + 12;
  return el('ab', `left:${L}px;top:0;right:0;bottom:0;overflow:hidden;background:var(--wal)`, at(12 - moved, 40, smallBoard()))
    + el('ab', `left:${x - over}px;top:40px;width:${size}px;height:236px;border-radius:32px;border:1px dashed;clip-path:inset(0 ${size - (L - x + over)}px 0 0)`)
    + at(x - moved, 14, dimH(moved, moved)) + at(x - over, 290, dimH(over, over))
    + at(24, 288, lab('Your hand', 'line-height:22px')) + at(x - moved - 78, 12, lab('The panel', 'line-height:22px')) + el('ab', `left:${x}px;top:8px;border-left:1px dashed;height:310px`);
}, { bare: 1, bg: 'var(--bg)' });
pic('squares', 220, () => fx([[0.3, '170 ms'], [0.6, '350 ms'], [0.85, '490 ms']].map(([k, name]) => {
  const W = 224, H = 126, one = theme => `<div data-theme="${theme}" style="position:absolute;inset:0;color:var(--text)">${screen(winText(2, 2, 1150, 1036, { lh: 44 }) + winText(1154, 2, 764, 517, { cls: 'dk', lh: 44 }) + winText(1154, 521, 764, 517, { cls: 'dk', lh: 44 }) + at(0, 1042, bar(1920, { music: false, timer: false })), { w: W })}</div>`;
  return under(el('', `width:${W}px;height:${H}px;position:relative;overflow:hidden`, one('light') + el('', `position:absolute;inset:0;clip-path:path('${squarePath(W, H, 7, W - 14, H - 3, k)}')`, one('dark'))), name, 10);
}).join(''), 'gap:16px'));

/* 14 sounds: one square for each click, higher ones for higher clicks */
/* file, name, and how loud it is in every 25 ms, from 0 to 3 */
const SOUNDS = [
  ['notification', 'Notification', '32000'], ['urgent', 'Urgent notification', '3110003110'], ['timer', 'Timer ends', '2121111011211111032211111022111111110'],
  ['screenshot', 'Screenshot', '213310'], ['charger', 'Charger in', '310000'], ['low-battery', 'Low battery', '32000001210000'],
  ['connecting', 'Device connected', '210121003100'], ['disconnecting', 'Device disconnected', '31000002100000'], ['locking', 'Lock', '3000100'],
  ['recording-starts', 'Recording starts', '231100003311000'], ['recording-stops', 'Recording stops', '33110000232100'], ['unlocking', 'Unlock', '32000032100'],
  ['startup', 'Startup', '0122333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333323222222222222222222222111111111111000000'],
];
const loudness = levels => `<svg width="${levels.length * 4}" height="27" shape-rendering="crispEdges" fill="currentColor">${[...levels].map((n, x) => Array.from({ length: 2 * n + 1 }, (_, i) => `<rect x="${x * 4}" y="${(3 - n + i) * 4}" width="3" height="3"/>`).join('')).join('')}</svg>`;
pic('sounds', 488, () => grid(3, SOUNDS.map(([id, name, levels]) => `<button type="button" class="P" data-sound="${id}" style="${id === 'startup' ? 'grid-column:1/-1' : 'width:224px'};height:80px;border:0;border-radius:20px;padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;font:inherit;color:inherit;position:relative;cursor:pointer">${name}${loudness(levels)}<span class="ab" style="right:12px;bottom:10px">${icon('speaker-2')}</span></button>`).join(''), 12));

/* 15 keys */
pic('tooltip', 150, () => co(el('fl', 'border-radius:10px;padding:8px 8px 8px 12px', `<span class="fx">Clipboard <span>${keys('Super', 'V')}</span></span>`) + btn('', 'g', 'clipboard'), 8, 'align-items:center'));

/* 16 words */
pic('words', 280, () => rw(
  el('P pan', 'width:300px', `<div class="rt">That password didn’t work.</div><div style="margin:4px 0 20px">Check it and try again.</div><div class="fx" style="justify-content:flex-end">${btn('Details', 'q')}${btn('Try again')}</div>`),
  el('P pan', 'width:300px', `<div class="t3 rt">ERROR</div><div style="margin:4px 0 20px">Error 0x80070: Authentication failure (wpa_supplicant exited with status 1)!</div><div class="fx" style="justify-content:flex-end">${btn('OK')}</div>`)));

/* 17 kinds of software, at half size */
const half = (html, z = 0.6) => el('', `zoom:${z}`, html);
const fileRow = (i, n, s, d, on) => `<div class="row ${on ? 'I' : ''}" style="gap:12px">${icon(i)}<span style="flex:1">${n}</span><span class="${on ? '' : 'm'} tn" style="width:80px;text-align:right">${s}</span><span class="${on ? '' : 'm'} tn" style="width:90px;text-align:right">${d}</span></div>`;
pic('files', 420, () => half(appWin(1160, 620, el('co', 'height:584px;gap:0', sideList([['home', 'Home'], ['arrow-download', 'Downloads'], ['image', 'Pictures'], ['folder', 'Shell'], ['folder', 'Notes']], 3) + `<div style="margin-top:auto;padding:0 12px 8px">${val(412, ' GB')}<div style="margin:8px 0">${squares(6)}</div><div class="m">Free on this disk</div></div>`), el('P', 'border-radius:16px;padding:16px 4px 4px', `<div class="t3" style="padding:0 12px 8px">Shell</div><div class="ln">${[['folder', 'bar', '', '5 min ago'], ['folder', 'control-center', '', '3 h ago'], ['document-text', 'guidebook.md', '48 KB', 'just now', 1], ['image', 'floor-plan-of-the-st…final.png', '2.4 MB', '23/12'], ['document-text', 'notes.txt', '1.2 KB', '21/12'], ['folder-zip', 'fonts.zip', '860 KB', '18/12'], ['music-note-2', 'click.wav', '64 KB', '18/12']].map(r => fileRow(...r)).join('')}</div>`))), { bg: 'var(--wal)' });

pic('dashboard', 470, () => half(el('G', 'width:1200px;padding:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;border-radius:4px', `<div class="I pan" style="grid-column:span 2;height:260px" ><div class="co sb" style="height:100%"><div class="nl">13<span class="m"> of 14</span></div><div><div style="margin-bottom:12px">${dots(14, 1, x => x < 13 ? 1 : 0.25, 12, 4)}</div><span class="m">Services running</span></div></div></div>${[['Processor', 38, '%', chart(28, 9)], ['Memory', '9.2', ' GB', chart(28, 9, 6, 2, 12)]].map(r => `<div class="P pan co sb">${val(r[1], r[2], 'n')}<div><div style="margin-bottom:12px">${r[3]}</div><span class="m">${r[0]}</span></div></div>`).join('')}<div class="P" style="grid-column:span 3;border-radius:16px;padding:16px 4px 4px"><div class="t3" style="padding:0 12px 8px">Services</div><div class="ln">${[['Backup', '<span class="fx rt">' + mark() + 'Failed 5 min ago</span>', '–'], ['Photos', '<span class="fx">' + mark() + 'Running</span>', '12 days'], ['Notes', '<span class="fx">' + mark() + 'Running</span>', '12 days'], ['Music', '<span class="fx">' + mark('h') + 'Waiting for the disk</span>', '3 h']].map(r => `<div class="row"><span style="width:180px">${r[0]}</span><span style="flex:1">${r[1]}</span><span class="m">${r[2]}</span></div>`).join('')}</div></div><div class="P pan co sb">${val('1.4', ' TB', 'n')}<div><div style="margin-bottom:12px">${squares(7, 10, 12, 4)}</div><span class="m">Disk, 3.6 TB in all</span></div></div>`)), { bg: 'var(--wal)' });

const mono = html => `<div class="mono" style="white-space:pre;font-size:13px;line-height:18px">${html}</div>`;
pic('terminal-app', 320, () => el('P', 'width:620px;border-radius:4px;padding:12px', mono(`<span class="m">~/Dev/shell ›</span> szatomi services\n\n<b>Services</b>  <span class="m">13 of 14 running</span>\n\n  photos    running    12 days\n<span class="I" style="display:inline-block;width:100%">  backup    <b>failed</b>     5 min ago</span>\n  notes     running    12 days\n\n<span class="rt">Couldn’t reach the NAS.</span>\n<span class="m">Try:</span> szatomi backup --retry\n\n■■■■■■■■■■<span style="opacity:.3">■■■■■■</span>  62%`)), { bg: 'var(--wal)' });

pic('website', 470, () => half(el('G', 'width:1200px;padding:24px 120px;border-radius:4px', `<div class="P fx sb" style="border-radius:16px;padding:8px 8px 8px 16px;margin-bottom:12px">${LOGO_AT(104)}<span class="fx" style="gap:4px">${['Tools', 'Notes', 'About'].map((x, i) => `<span class="btn ${i ? 'q' : ''}">${x}</span>`).join('')}</span></div><div style="display:grid;grid-template-columns:1.2fr 1fr;gap:12px"><div style="padding:56px 24px 40px 24px"><div style="font-size:50px;font-weight:500;line-height:53px;letter-spacing:-.035em">Tools that do one thing</div><div style="font-size:16px;line-height:24px;margin:16px 0 28px">Small programs for a calm computer. They work without internet and keep your data at home.</div>${btn('See the tools', '', '', 'height:44px;border-radius:10px;padding:0 16px;font-size:16px')}</div><div class="I" style="border-radius:16px;display:grid;place-items:center;min-height:330px">${glyph('music-note-2', 9, 3)}</div></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:12px">${[['Backup', 'Copies what matters, every night.'], ['Notes', 'Plain text, on every device.'], ['Player', 'Your own songs, nothing else.']].map(r => `<div class="P pan"><div class="t3">${r[0]}</div><div class="m">${r[1]}</div></div>`).join('')}</div>`), 0.6), { bg: 'var(--wal)' });

/* 18 smaller parts */
const tag = (word, kind) => `<span class="fx sm" style="height:20px;padding:0 6px;gap:6px;border-radius:5px;background:var(--control);${kind === 'r' ? 'color:var(--accent-text-strong)' : ''}">${kind == null ? '' : mark(kind)}${word}</span>`;
const tabs = list => `<span class="fx" style="gap:4px">${list.map((x, i) => `<span class="fx md ${i ? 'm' : 'I'}" style="height:30px;padding:0 12px;border-radius:8px">${x}</span>`).join('')}</span>`;
pic('small-parts', 230, () => el('P pan', 'width:560px;display:grid;grid-template-columns:110px 1fr;gap:20px 24px;align-items:center', [
  ['Tabs', tabs(['Overview', 'Logs', 'Settings'])],
  ['A path', '<span class="fx"><span class="m">Home</span><span class="m">/</span><span class="m">Pictures</span><span class="m">/</span><span class="md">Vienna</span></span>'],
  ['Tags', fx(tag('photos') + tag('running', '') + tag('waiting', 'h') + tag('failed', 'r'))],
  ['Something new', `<span class="fx">${mark()}Messages <span class="m tn">3</span></span>`],
].map(([a, b]) => `<span class="m">${a}</span>${b}`).join('')));
pic('facts', 280, () => fx(el('P pan', 'width:300px;height:212px', `<div class="t3" style="margin-bottom:16px">Danube at night</div><div style="display:grid;grid-template-columns:auto 1fr;gap:8px 24px;align-items:baseline">${[['Taken', '24/12, 21:45'], ['Size', '4.2 MB'], ['Pixels', '4 032 × 3 024'], ['Folder', 'Vienna']].map(([a, b]) => `<span class="m sm">${a}</span><span class="tn">${b}</span>`).join('')}</div>`)
  + el('P', 'width:360px;height:212px;border-radius:16px;padding:16px 4px 4px', `<div class="t3" style="padding:0 12px 8px">Questions</div>${row(icon('chevron-down') + 'Does it work without internet?', '', '', 'padding-left:10px')}<div style="padding:0 12px 8px 38px">Yes. Everything stays on your computer.</div><div class="ln">${['Can I move my notes?', 'What does it cost?'].map(x => row(icon('chevron-right') + x, '', '', 'padding-left:10px')).join('')}</div>`), 'gap:12px'));
pic('form', 620, () => el('P pan', 'width:408px', `<div class="t3">Write to us</div>${[
  ['Name', '<span class="fld">Anna Kovács</span>'],
  ['Phone, optional', '<span class="fld" style="width:200px"><span class="m">+36 30 123 4567</span></span>'],
  ['Email', '<span class="fld" style="box-shadow:inset 0 0 0 1px var(--accent)">anna@example</span><div class="rt sm" style="margin-top:8px">That address isn’t complete. Is it anna@example.com?</div>'],
  ['Message', '<span class="fld" style="height:96px;align-items:flex-start;padding-top:8px">Do you also repair old radios?</span>'],
].map(([a, b]) => `<div style="margin-top:16px"><div class="m sm" style="margin-bottom:6px">${a}</div>${b}</div>`).join('')}<div style="margin-top:24px">${btn('Send')}</div>`));
