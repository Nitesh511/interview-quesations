// Data Science. The charts are drawn with the small helpers below, so the numbers in a picture are the real numbers.
const NIST = 'https://www.itl.nist.gov/div898/handbook/', PD = 'https://pandas.pydata.org/docs/', PG = 'https://www.postgresql.org/docs/current/', SP = 'https://docs.scipy.org/doc/scipy/reference/generated/', G = 'https://developers.google.com/machine-learning/';

const BASE = `*,::before,::after{box-sizing:border-box}
.s{container:stage/inline-size;width:100%;font-weight:500;font-size:14px;line-height:1.35;text-align:left}
.g{--t:var(--good);--u:var(--good-wash)}.r{--t:var(--bad);--u:var(--bad-wash)}.b{--t:var(--now);--u:var(--now-wash)}.w{--t:var(--wait);--u:var(--wait-wash)}.n{--t:var(--ink-3);--u:transparent}
svg{display:block;width:100%;height:auto;overflow:visible}
.ln{fill:none;stroke:var(--t,var(--ink));stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}
.fl{fill:color-mix(in srgb,var(--t) 26%,transparent)}.so{fill:var(--t)}.ax{fill:none;stroke:var(--ink-3);stroke-width:1.5}.da{stroke-dasharray:5 4}
text{font:600 14px var(--print);fill:var(--t,var(--ink))}.mi{text-anchor:middle}.en{text-anchor:end}
.two,.three,.four,.side,.go{display:grid;gap:14px;align-items:start}.two>*,.three>*,.four>*,.side>*,.go>*{min-width:0}
.two{grid-template-columns:repeat(2,minmax(0,1fr))}.three{grid-template-columns:repeat(3,minmax(0,1fr))}.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.side{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center;gap:20px}
.mx{max-width:430px;margin:0 auto}
.cap{display:block;font-weight:700;font-size:14px;margin:0 0 6px;color:var(--t,var(--ink))}.sub{display:block;font-size:13px;line-height:1.3;margin-top:5px;color:var(--ink-2)}
.keys{display:grid;gap:10px}.key{border-left:4px solid var(--t);padding:1px 0 1px 10px}.key b{display:block;color:var(--t);font-size:15px;font-weight:700}.key span{display:block;font-size:13.5px}
.p{border:2px solid var(--t,var(--line));border-radius:8px;padding:9px 11px;background:var(--u,transparent)}
table{border-collapse:collapse;width:100%;font:500 13.5px/1.3 var(--mono)}th{font-weight:700;text-align:left;border-bottom:2px solid var(--ink);padding:3px 7px;vertical-align:bottom}td{border-bottom:1px solid var(--line);padding:4px 7px;transition:background-color .3s,opacity .3s}
td.g,td.r,td.b,td.w{background:var(--u);color:var(--t);font-weight:700}td.n{color:var(--ink-3)}th.b,th.g,th.r,th.w{color:var(--t)}
code{font:600 13px var(--mono);overflow-wrap:anywhere}
.ar{align-self:center;font:700 22px/1 var(--print);text-align:center}.ar::before{content:"→"}
[data-v]{opacity:0;transition:opacity .35s}
@container stage (max-width:460px){.side,.two.st,.three.st{grid-template-columns:minmax(0,1fr);gap:10px}.four{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.three.hf{grid-template-columns:repeat(2,minmax(0,1fr))}.two,.three{gap:9px}.side .keys.kk{grid-template-columns:repeat(2,minmax(0,1fr))}.key b{font-size:14px}.key span{font-size:13px}.cap{font-size:13px;margin-bottom:4px}.sub{font-size:12.5px}table{font-size:12.5px}th,td{padding:3px 4px}.p{padding:7px 8px}code{font-size:12.5px}.go>.ar.dn::before{content:"↓"}}
`;
// Every step also shows the things of the steps before it: data-v="3" comes in step 3. So the last step has everything.
const live = (html, css, steps) => ({
  kind: 'live', html: `<div class="s">${html}</div>`, css: BASE + css,
  options: steps.map(([name, say, own = ''], i) => ({ name, say, css: (i ? Array.from({ length: i }, (_, k) => `[data-v="${k + 2}"]`).join() + '{opacity:1}' : '') + own })),
});
const n1 = x => +x.toFixed(1), V = v => v ? ` data-v="${v}"` : '';
const svg = (w, h, inside, cls = '') => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"${cls && ` class="${cls}"`}>${inside}</svg>`;
const path = (d, cls, v) => `<path d="${d}" class="${cls}"${V(v)}/>`;
const seg = (x1, y1, x2, y2, cls, v) => path(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`, 'ln ' + cls, v);
const dot = (x, y, r, cls, v) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="so ${cls}"${V(v)}/>`;
const rect = (x, y, w, h, cls, v, rx = 1.5) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${rx}" class="${cls}"${V(v)}/>`;
const txt = (x, y, t, cls = '', v) => `<text x="${n1(x)}" y="${n1(y)}" class="${cls}"${V(v)}>${t}</text>`;
const curve = (f, a, b, X, Y, n = 70) => 'M' + Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return `${n1(X(x))} ${n1(Y(f(x)))}`; }).join('L');
const under = (f, a, b, X, Y, n) => curve(f, a, b, X, Y, n) + `L${n1(X(b))} ${n1(Y(0))}L${n1(X(a))} ${n1(Y(0))}Z`;
const bell = (m = 0, s = 1) => x => Math.exp(-(((x - m) / s) ** 2) / 2);
const key = (tone, title, text, v) => `<div class="key ${tone}"${V(v)}><b>${title}</b>${text ? `<span>${text}</span>` : ''}</div>`;
// A cell is text, or "tone:text", or "v3g:text" (comes in step 3, in green).
const cell = (c, tag) => { const m = /^(?:v(\d))?([grbwn])?:([\s\S]*)$/.exec(c); return m && (m[1] || m[2]) ? `<${tag}${m[2] ? ` class="${m[2]}"` : ''}${V(m[1])}>${m[3]}</${tag}>` : `<${tag}>${c}</${tag}>`; };
const table = (heads, rows) => `<table><thead><tr>${heads.map(c => cell(c, 'th')).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => cell(c, 'td')).join('')}</tr>`).join('')}</tbody></table>`;
const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
const sum = a => a.reduce((x, y) => x + y, 0), mean = a => sum(a) / a.length;

// ---------- the pictures that need some counting ----------
const meanMedian = () => {
  const v = [30, 32, 35, 38, 40, 42, 45, 200], y = x => 172 - x * 0.8;
  return svg(320, 180, v.map((x, i) => rect(8 + i * 38, y(x), 28, x * 0.8, i === 7 ? 'so r' : 'so n', i === 7 ? 2 : 0)).join('') + path('M0 172H320', 'ax') + seg(0, y(39), 320, y(39), 'b', 3) + seg(0, y(mean(v)), 320, y(mean(v)), 'w', 3));
};
const strip = (vals, half) => {
  const X = x => 10 + x * 3; return svg(320, 62, rect(X(50 - half), 6, half * 6, 40, 'fl b', 3, 4) + path('M10 46H310', 'ax') + seg(X(50), 2, X(50), 52, 'w da') + vals.map((x, i) => dot(X(x), vals.indexOf(x) < i ? 24 : 36, 5.5, 'b')).join(''));
};
const gam = x => x <= 0 ? 0 : x * Math.exp(1 - x);
const skewed = (f, a, b, m, md) => { const X = x => 4 + (x - a) / (b - a) * 152, Y = y => 84 - y * 70; return svg(160, 90, path(under(f, a, b, X, Y), 'fl n') + path(curve(f, a, b, X, Y), 'ln') + path('M0 84H160', 'ax') + seg(X(md), 84, X(md), 8, 'b', 2) + seg(X(m), 84, X(m), 8, 'w' + (m === md ? ' da' : ''), 3)); };
const normal = () => {
  const X = x => 160 + x * 46, Y = y => 104 - y * 96, f = bell(), band = (k, t, p, v) => path(under(f, -k, k, X, Y), 'fl ' + t, v) + path(`M${X(-k)} ${100 + (4 - v) * -0 + v * 22 - 26}V${108 + v * 22 - 26}M${X(-k)} ${104 + v * 22 - 26}H${X(-0.62)}M${X(0.62)} ${104 + v * 22 - 26}H${X(k)}M${X(k)} ${100 + v * 22 - 26}V${108 + v * 22 - 26}`, 'ln ' + t, v) + txt(160, 109 + v * 22 - 26, p, 'mi ' + t, v);
  return svg(320, 176, band(3, 'w', '99.7%', 4) + band(2, 'b', '95%', 3) + band(1, 'g', '68%', 2) + path(curve(f, -3.4, 3.4, X, Y), 'ln') + path('M4 104H316', 'ax'));
};
const boxPlot = () => svg(366, 146, seg(40, 74, 90, 74, '', 3) + seg(170, 74, 235, 74, '', 3) + seg(40, 62, 40, 86, '', 3) + seg(235, 62, 235, 86, '', 3)
  + rect(90, 48, 80, 52, 'fl b', 2, 3) + `<rect x="90" y="48" width="80" height="52" rx="3" class="ln b" data-v="2"/>` + seg(124, 48, 124, 100, 'w')
  + txt(124, 16, 'Median', 'mi w') + seg(124, 22, 124, 40, 'w') + txt(90, 40, 'Q1', 'mi b', 2) + txt(170, 40, 'Q3', 'mi b', 2)
  + path('M90 110V116H170V110', 'ln b', 2) + txt(130, 134, 'middle 50% = IQR', 'mi b', 2) + txt(40, 54, 'low', 'mi', 3) + txt(235, 54, 'high', 'mi', 3)
  + dot(330, 74, 6, 'r', 4) + txt(330, 56, 'Outlier', 'mi r', 4) + path('M290 26V122', 'ln r da', 4) + txt(290, 138, 'Q3 + 1.5 × IQR', 'mi r', 4));
const cloud = (kind, seed) => {
  const R = dice(seed), P = Array.from({ length: 34 }, (_, i) => { const x = -1.6 + 3.2 * i / 33, e = gauss(R); return kind === 'curve' ? [x, x * x - 1 + e * 0.1] : [x, kind * x + e * (kind ? 0.5 : 0.8)]; });
  const mx = mean(P.map(p => p[0])), my = mean(P.map(p => p[1])), c = (i, j) => sum(P.map(p => (p[i] - (i ? my : mx)) * (p[j] - (j ? my : mx))));
  const r = c(0, 1) / Math.sqrt(c(0, 0) * c(1, 1)), t = kind === 'curve' ? 'w' : kind > 0 ? 'g' : kind < 0 ? 'r' : 'n';
  return { r, art: svg(140, 100, path('M6 4V94H136', 'ax') + P.map(([x, y]) => dot(72 + x * 36, 48 - Math.max(-2, Math.min(2, y)) * 19, 3.4, t)).join('')) };
};
const corr = () => [[1, 7, 'Up together', 1], [-1, 3, 'One up, one down', 2], [0, 1, 'No link', 3], ['curve', 5, 'A curve: r misses it', 4]].map(([k, s, t, v]) => { const c = cloud(k, s); return `<div${V(v > 1 && v)}><b class="cap">r = ${(Math.abs(c.r) < 0.05 ? '0' : c.r.toFixed(1)).replace('-', '−')}</b>${c.art}<span class="sub">${t}</span></div>`; }).join('');
const crowd = (cols, rows, city, pick, seen) => { let o = ''; for (let i = 0; i < cols * rows; i++) { const c = i % cols, r = Math.floor(i / cols); const isCity = city(c, r), on = pick(c, r); o += `<circle cx="${10 + c * 16}" cy="${10 + r * 16}" r="5.5" class="so ${isCity ? 'w' : 'b'}"${on ? '' : ' style="opacity:.14"'}/>`; } return svg(cols * 16 + 4, rows * 16 + 4, o); };
const means = (n, v) => { const X = x => 6 + x / 3.2 * 148, lg = k => { let s = 0; for (let i = 2; i < k; i++) s += Math.log(i); return s; }, f = x => x <= 0 ? (n === 1 ? 1 : 0) : Math.exp(n * Math.log(n) + (n - 1) * Math.log(x) - n * x - lg(n)), top = n === 1 ? 1 : f((n - 1) / n), Y = y => 84 - y / top * 74; return svg(160, 90, path(under(f, 0, 3.2, X, Y), 'fl ' + v) + path(curve(f, 0, 3.2, X, Y), 'ln ' + v) + path('M0 84H160', 'ax') + seg(X(1), 88, X(1), 4, 'n da')); };
const coin = () => { const P = [1]; for (let k = 1; k <= 100; k++) P[k] = P[k - 1] * (101 - k) / k; const s = 2 ** 100; let o = ''; for (let k = 33; k <= 67; k++) { const h = P[k] / s / 0.0796 * 120, far = k >= 61 || k <= 39; o += rect(4 + (k - 33) * 9, 150 - h, 7, h, 'so n', 0) + (far ? rect(4 + (k - 33) * 9, 150 - Math.max(h, 2.5), 7, Math.max(h, 2.5), 'so r', 3) : ''); } return svg(320, 176, o + path('M0 150H320', 'ax') + txt(160, 168, '50 heads', 'mi') + path('M259.5 92V122M254 115L259.5 123L265 115', 'ln b', 2) + txt(259.5, 84, '61 heads', 'mi b', 2)); };
const intervals = () => {
  for (let seed = 1; ; seed++) { const R = dice(seed), L = Array.from({ length: 20 }, () => { const s = Array.from({ length: 30 }, () => gauss(R)), m = mean(s), sd = Math.sqrt(sum(s.map(x => (x - m) ** 2)) / 29); return [m, 2.045 * sd / Math.sqrt(30)]; }), miss = L.filter(([m, h]) => Math.abs(m) > h).length;
    if (miss !== 1 || Math.abs(L[0][0]) > L[0][1] || Math.abs(L[19][0]) > L[19][1]) continue; const X = x => 160 + x * 180; return svg(320, 176, seg(160, 0, 160, 176, 'w da') + L.map(([m, h], i) => { const t = Math.abs(m) > h ? 'r' : 'g', y = 6 + i * 8.6, v = i ? t === 'r' ? 3 : 2 : 0; return seg(X(m - h), y, X(m + h), y, t, v) + dot(X(m), y, 3, t, v); }).join('')); }
};
const bars = (rows, max, unit = '') => `<div class="bars">${rows.map(([name, v, t, step, label]) => `<div class="br ${t}"${V(step)}><span>${name}</span><i style="width:${n1(Math.max(v / max * 100, 0.6))}%"></i><b>${label || v + unit}</b></div>`).join('')}</div>`;
const BARS = `.bars{display:grid;gap:9px}.br{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;align-items:end}.br span{font-size:14px}.br b{grid-column:2;grid-row:1;color:var(--t);font-size:15px;font-variant-numeric:tabular-nums}.br i{display:block;grid-column:1/-1;grid-row:2;height:14px;border-radius:3px;background:var(--t)}`;
const abChart = () => svg(320, 176, rect(20, 60, 60, 80, 'so n') + rect(110, 48, 60, 92, 'so b') + path('M0 140H190', 'ax') + txt(50, 52, '10.0%', 'mi') + txt(140, 40, '11.5%', 'mi b') + txt(50, 158, 'Page A', 'mi') + txt(140, 158, 'Page B', 'mi b')
  + path('M232 140V20', 'ln n da', 2) + txt(232, 158, 'no change', 'mi', 2) + seg(243.4, 80, 340 - 0, 80, 'g', 3).replace('L340', 'L' + n1(232 + 2.7 * 28)) + seg(232 + 0.3 * 28, 70, 232 + 0.3 * 28, 90, 'g', 3) + seg(232 + 2.7 * 28, 70, 232 + 2.7 * 28, 90, 'g', 3) + dot(232 + 1.5 * 28, 80, 5, 'g', 3) + txt(232 + 1.5 * 28, 60, '+0.3 to +2.7', 'mi g', 3));
const strip2 = (a, b, lo, hi, ticks) => { const X = x => 8 + (x - lo) / (hi - lo) * 304; return svg(320, 52, path('M0 34H320', 'ax') + b.map(x => dot(X(x), 26, 5.5, 'w')).join('') + a.map(x => dot(X(x), 12, 5.5, 'b')).join('') + ticks.map(([x, t, c]) => txt(X(x), 50, t, c)).join('')); };
const zs = a => { const m = mean(a), s = Math.sqrt(mean(a.map(x => (x - m) ** 2))); return a.map(x => (x - m) / s); }, mm = a => a.map(x => (x - Math.min(...a)) / (Math.max(...a) - Math.min(...a)));
const AGE = [20, 30, 40, 60], PAY = [20000, 35000, 60000, 90000];
const hist = (f, t, n = 14, w = 160) => { const h = Array.from({ length: n }, (_, i) => f((i + 0.5) / n)), top = Math.max(...h), s = (w - 6) / n; return svg(w, 90, h.map((y, i) => rect(4 + i * s, 84 - y / top * 76, s - 2, Math.max(y / top * 76, 1), 'so ' + t)).join('') + path(`M0 84H${w}`, 'ax')); };
const logn = u => { const x = u * 12; return Math.exp(-(Math.log(x / 2) ** 2) / (2 * 0.65 ** 2)) / x; }, logd = u => bell(0.5, 0.16)(u);
const overlap = n => { const X = x => 8 + (x - 0.05) / 0.12 * 144, sa = Math.sqrt(0.1 * 0.9 / n), sb = Math.sqrt(0.12 * 0.88 / n), Y = y => 84 - y * 74; return svg(160, 90, path(under(bell(0.1, sa), 0.05, 0.17, X, Y, 140), 'fl n') + path(under(bell(0.12, sb), 0.05, 0.17, X, Y, 140), 'fl b') + path(curve(bell(0.1, sa), 0.05, 0.17, X, Y, 140), 'ln n') + path(curve(bell(0.12, sb), 0.05, 0.17, X, Y, 140), 'ln b') + path('M0 84H160', 'ax')); };
const grid = (rows, cls = '') => `<div class="cells ${cls}" style="--k:${rows[0].length}">${rows.flat().map(c => { const m = /^(?:v(\d))?([grbwn])?:(.*)$/.exec(c); return m ? `<i class="${m[2] || ''}"${V(m[1])}>${m[3]}</i>` : `<i>${c}</i>`; }).join('')}</div>`;
const CELLS = `.cells{display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr));gap:4px}.cells i{font:600 15px/1 var(--mono);text-align:center;padding:9px 0;border:2px solid var(--t,var(--ink-3));border-radius:5px;background:var(--u,transparent);color:var(--t,var(--ink))}.cells i:empty{visibility:hidden}@container stage (max-width:460px){.cells i{font-size:13px;padding:7px 0}.cells{gap:3px}}`;
const mini = { // small charts without words
  line: svg(120, 62, path('M4 2V58H118', 'ax') + path('M8 48L30 38L52 42L74 24L96 26L114 8', 'ln b')),
  bar: svg(120, 62, path('M4 2V58H118', 'ax') + [30, 46, 20, 38].map((h, i) => rect(12 + i * 27, 58 - h, 19, h, 'so b')).join('')),
  hist: svg(120, 62, path('M4 2V58H118', 'ax') + [6, 16, 34, 50, 42, 24, 12, 5].map((h, i) => rect(8 + i * 13.5, 58 - h, 12.5, h, 'so b', 0, 0)).join('')),
  dots: svg(120, 62, path('M4 2V58H118', 'ax') + [[14, 50], [24, 42], [32, 46], [42, 36], [52, 38], [60, 28], [70, 32], [80, 20], [92, 24], [104, 12]].map(([x, y]) => dot(x, y, 3.6, 'b')).join('')),
  box: svg(120, 62, path('M4 2V58H118', 'ax') + [[28, 26, 44, 12, 54, 36], [62, 14, 32, 6, 46, 22], [96, 20, 48, 8, 55, 40]].map(([x, a, b, c, d, m]) => seg(x, c, x, a, 'b') + seg(x, b, x, d, 'b') + `<rect x="${x - 10}" y="${a}" width="20" height="${b - a}" class="ln b"/>` + seg(x - 10, m, x + 10, m, 'w')).join('')),
  part: svg(120, 62, [[20, [30, 16, 12]], [54, [24, 18, 16]], [88, [16, 20, 22]]].map(([x, p]) => { let y = 58; return p.map((h, i) => { y -= h; return rect(x - 12, y, 25, h - 1.5, 'so ' + 'bwn'[i], 0, 0); }).join(''); }).join('') + path('M4 2V58H118', 'ax')),
};
const waitsArt = () => { const v = [80, 85, 90, 95, 98, 100, 104, 108, 112, 118, 122, 128, 134, 142, 150, 165, 185, 220, 700, 900]; return svg(320, 180, v.map((x, i) => rect(4 + i * 15.6, 156 - x / 6, 12, x / 6, 'so ' + (i > 17 ? 'r' : 'n'), 0)).join('') + path('M0 156H320', 'ax') + seg(158, 20, 158, 156, 'b', 2) + txt(158, 14, 'p50', 'mi b', 2) + seg(283, 20, 283, 156, 'w', 3) + txt(274, 14, 'p90', 'en w', 3) + txt(2, 174, 'fast') + txt(318, 174, 'slow', 'en')); };
const phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)); return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); };
const peek = () => { for (let seed = 1; ; seed++) { const R = dice(seed); let z = 0; const p = Array.from({ length: 14 }, (_, i) => { z += gauss(R); return 2 * phi(z / Math.sqrt(i + 1)); }), d = p.findIndex(x => x < 0.05); if (d < 4 || d > 6 || p[d] > 0.03 || p.filter(x => x < 0.05).length > 2 || p[13] < 0.35 || p[13] > 0.7) continue;
  const X = i => 14 + i * 22.4, Y = v => 150 - Math.sqrt(v) * 140, l = (a, b) => 'M' + p.slice(a, b + 1).map((v, i) => `${n1(X(a + i))} ${n1(Y(v))}`).join('L'); return svg(320, 178, rect(0, Y(0.05), 320, 150 - Y(0.05), 'fl g', 0, 0) + path('M0 150H320', 'ax') + path(l(0, d), 'ln') + path(l(d, 13), 'ln', 3) + dot(X(d), Y(p[d]), 6.5, 'r', 2) + dot(X(13), Y(p[13]), 6.5, 'b', 3) + txt(4, 144, 'p below 0.05', 'g') + txt(X(d), 170, 'day ' + (d + 1), 'mi r', 2) + txt(316, 170, 'day 14', 'en b', 3)); } };
const arrow = (x, y, t, v) => { const a = [110 + x * 32, 118 - y * 32], L = Math.hypot(x, y), u = [x / L, -y / L], k = s => `L${n1(a[0] - u[0] * 11 + s * u[1] * 6)} ${n1(a[1] - u[1] * 11 - s * u[0] * 6)}`; return path(`M110 118L${n1(a[0])} ${n1(a[1])}M${n1(a[0])} ${n1(a[1])}${k(1)}M${n1(a[0])} ${n1(a[1])}${k(-1)}`, 'ln ' + t, v); };
const pick = a => u => a[Math.min(a.length - 1, Math.floor(u * a.length))];
const place = (t, art, tone, v) => `<div class="axb ${tone}"${V(v)}><code>${t}</code>${art}</div>`;
const S = (t, art, sub, v) => `<div${V(v)}><b class="cap">${t}</b>${art}${sub ? `<span class="sub">${sub}</span>` : ''}</div>`;

module.exports = [
  // ---------- level 1 ----------
  {
    id: 'ds-what-is', level: 1,
    q: 'What is data science? How is a data scientist different from a data analyst and a data engineer?',
    a: 'Data science uses statistics, code and knowledge of the business to get useful answers from data. The data engineer brings clean data to one place. The data analyst explains what happened. The data scientist also asks why, and predicts what will happen next.',
    pic: {
      kind: 'compare', heads: ['Data engineer', 'Data analyst', 'Data scientist'],
      rows: [['Main question', 'Is the data here?', 'What happened?', 'Why, and what next?'], ['Makes', 'pipelines, tables', 'reports, dashboards', 'tests, models'], ['Main tools', 'SQL, Python, cloud', 'SQL, charts', 'Python, statistics'], ['Example', 'loads orders each night', 'sales fell in May', 'who will stop buying']],
      say: ['Each job answers a different question.', 'So each job makes something different.', 'SQL is for everyone. Statistics is strongest on the right.', 'Bring the data, explain it, then predict with it.'],
    },
    trap: 'In a small company one person does all three jobs. Ask in the interview which part is the biggest.',
    points: [['Useful answers from data', 'answer|insight|useful|decision|knowledge from'], ['Mix of statistics, code and business', 'statistic|math|\\bcode\\b|programming|business|domain'], ['Analyst: what happened', 'what happened|past|report|dashboard|describe'], ['Scientist: why, and what next', 'predict|\\bwhy\\b|next|future|model|forecast']],
    src: 'https://aws.amazon.com/what-is/data-science/',
  },
  {
    id: 'ds-project-steps', level: 1,
    q: 'What are the steps of a data science project?',
    a: 'First I agree on the question with the business. Then I collect the data, clean it, and explore it with charts. After that I test an idea or build a model. At the end I explain the result, and we decide what to do. Often I go back a step.',
    pic: {
      kind: 'flow', loop: true, boxes: [['Question', 'what do we decide?'], ['Get data', 'SQL, files, API'], ['Clean', 'missing, wrong, double'], ['Explore', 'charts, groups'], ['Test or model', 'is it real?'], ['Explain', 'result and next step']],
      steps: [{ at: 0, say: 'Start with the decision, not with the data.' }, { at: [1, 2], say: 'Get the data and clean it. This takes much of the time.' }, { at: 3, say: 'Look at it: shapes, groups, strange values.' }, { at: 4, say: 'Check the idea with a test or a model.' }, { at: 5, tone: 'good', say: 'Explain it, decide, and start again with a new question.' }],
    },
    trap: 'Do not start your answer with the model. Interviewers want to hear the business question first.',
    points: [['First the question or goal', 'question|goal|problem|objective|business|understand'], ['Collect and clean the data', 'clean|collect|prepar|gather'], ['Explore it', 'explor|chart|\\beda\\b|visuali'], ['Explain and use the result', 'explain|present|communicat|decide|deploy|share|report']],
    src: 'https://aws.amazon.com/what-is/data-science/',
  },
  {
    id: 'ds-data-types', level: 1,
    q: 'What types of data do you know?',
    a: 'There are numbers and groups. Numbers are discrete when you count them, such as children, or continuous when you measure them, such as height. Groups are nominal when they have no order, such as cities, or ordinal when they have an order, such as small, medium, large.',
    pic: {
      kind: 'tree', tree: 'Data(Numbers(Discrete,Continuous),Groups(Nominal,Ordinal))',
      steps: [
        { now: ['Data', 'Numbers', 'Groups'], say: 'Can you do maths with it? Then it is a number.' },
        { good: ['Numbers', 'Discrete', 'Continuous'], off: ['Groups', 'Nominal', 'Ordinal'], tag: { Discrete: 'count: 3 children', Continuous: 'measure: 172.5 cm' }, say: 'Numbers: you count them, or you measure them.' },
        { now: ['Groups', 'Nominal', 'Ordinal'], good: ['Numbers', 'Discrete', 'Continuous'], tag: { Discrete: 'count: 3 children', Continuous: 'measure: 172.5 cm', Nominal: 'Pokhara, Butwal', Ordinal: 'S < M < L' }, say: 'Groups: without an order, or with an order.' },
      ],
    },
    trap: 'A phone number or a postal code looks like a number, but it is a name for a group. The mean of postal codes means nothing.',
    points: [['Numbers and groups', 'number|numeric|quantitative|categor|qualitative'], ['Discrete or continuous', 'discrete|continuous|count|measure'], ['Nominal or ordinal', 'nominal|ordinal|(no|with|an|have) order']],
    src: G + 'crash-course/numerical-data',
  },
  {
    id: 'ds-mean-median', level: 1,
    q: 'What is the difference between mean, median and mode? When do you use the median?',
    a: 'The mean is the sum divided by the count. The median is the middle value after sorting. The mode is the most common value. One very big value pulls the mean, but not the median. So for salaries or house prices I use the median.',
    pic: live(`<div class="side"><div>${meanMedian()}<span class="sub">Salaries of 8 people, in thousands</span></div><div class="keys kk">${key('w', 'Mean = 58', 'Pulled up by one person. Seven of eight earn less.', 3)}${key('b', 'Median = 39', 'The middle person. Still a normal salary.', 3)}</div></div>`, '', [
      ['7 people', 'Seven people earn between 30 and 45.'], ['The boss', 'The boss earns 200. One value is very big.'], ['Mean and median', 'The mean runs after the big value. The median stays in the middle.']]),
    code: 'import pandas as pd\n\npay = pd.Series([30, 32, 35, 38, 40, 42, 45, 200])\npay.mean()      # 57.75\npay.median()    # 39.0\n\npd.Series(["tea", "tea", "milk"]).mode()[0]   # \'tea\'', lang: 'python',
    trap: 'The mode is the only one of the three that also works for groups without an order, such as colours.',
    points: [['Mean: sum divided by count', 'sum|divid|average|add'], ['Median: the middle value', 'middle|sorted|half|50th'], ['A big value pulls the mean, not the median', 'pull|outlier|big value|extreme|skew|affected|sensitive|robust']],
    src: NIST + 'eda/section3/eda351.htm',
  },
  {
    id: 'ds-spread', level: 1,
    q: 'What do variance and standard deviation tell you?',
    a: 'They tell how far the values are from the mean. Variance is the average of the squared distances. The standard deviation is its square root, so it has the same unit as the data. Small means the values are close together. Big means they are spread out.',
    pic: live(`<div class="keys" style="gap:14px">${S('Shop A: standard deviation 1.4', strip([48, 49, 50, 50, 51, 52], 1.41), 'Every day is nearly the same.')}${S('Shop B: standard deviation 21', strip([20, 35, 50, 50, 65, 80], 21.2), 'Some days are very good, some very bad.', 2)}</div>`, '.s{max-width:440px;margin:0 auto}', [
      ['Shop A', 'Six days of sales. The mean is 50 (dashed line).'], ['Shop B', 'Shop B also has the mean 50, but the days are very different.'], ['Standard deviation', 'Same mean. The blue band is one standard deviation to each side.']]),
    code: 'import numpy as np\n\na = np.array([48, 49, 50, 50, 51, 52])\nb = np.array([20, 35, 50, 50, 65, 80])\na.mean(), b.mean()                # 50.0 and 50.0\na.std(ddof=1).round(1)            # 1.4\nb.std(ddof=1).round(1)            # 21.2\nb.var(ddof=1)                     # 450.0, in squared units', lang: 'python',
    trap: 'NumPy divides by n, pandas divides by n − 1. So np.std(x) and series.std() give different numbers. Use ddof=1 in NumPy for a sample.',
    points: [['How far the values are from the mean', 'far from|spread|distance|around the mean|from the (mean|average)|dispers|deviat'], ['Variance uses squared distances', 'squar'], ['Standard deviation has the unit of the data', 'square root|same unit|original unit']],
    src: NIST + 'eda/section3/eda356.htm',
  },
  {
    id: 'ds-percentile', level: 1,
    q: 'What is a percentile?',
    a: 'A percentile says how many percent of the values are below a point. For example, if the 90th percentile of the waiting time is 268 milliseconds, 90 percent of the requests are faster. The 50th percentile is the median. I use the 90th or 95th to see the slow cases that a mean hides.',
    pic: live(`<div class="side"><div>${waitsArt()}<span class="sub">20 requests, sorted from fast to slow</span></div><div class="keys kk">${key('b', 'p50 = 120 ms', 'half are faster: the median', 2)}${key('w', 'p90 = 268 ms', '18 of 20 are faster', 3)}</div></div>`, '', [
      ['Sort', 'First sort all values from small to big.'], ['p50', 'Half of the values are below the 50th percentile.'], ['p90', '90% are below p90. The slow ones are above it.']]),
    code: 'import numpy as np\n\nms = np.array([80, 85, 90, 95, 98, 100, 104, 108, 112, 118,\n               122, 128, 134, 142, 150, 165, 185, 220, 700, 900])\nnp.percentile(ms, 50)              # 120.0, the median\nnp.percentile(ms, 90).round()      # 268.0\nms.mean().round()                  # 192.0', lang: 'python',
    trap: 'A percentile is not a percentage of the points. "90th percentile in an exam" means better than 90% of the people. It does not mean 90 of 100 marks.',
    points: [['So many percent of the values are below', 'below|less than|faster|smaller|under|lower'], ['The 50th percentile is the median', '50|median'], ['It shows the extreme cases', 'slow|hides?|extreme|tail|outlier|95|99']],
    src: NIST + 'prc/section2/prc262.htm',
  },
  {
    id: 'ds-skew', level: 1,
    q: 'What is a skewed distribution? Where are the mean and the median in it?',
    a: 'A skewed distribution has a long tail on one side. With a long right tail, such as incomes, the mean is usually bigger than the median. With a long left tail it is usually smaller. In a symmetric shape both are at the same place.',
    pic: live(`<div class="three">${S('Left tail', skewed(x => gam(7 - x), 0, 7, 5, 5.32), 'mean &lt; median')}${S('Symmetric', skewed(bell(3.5, 1.15), 0, 7, 3.5, 3.5), 'mean = median')}${S('Right tail', skewed(gam, 0, 7, 2, 1.68), 'mean &gt; median')}</div><div class="two" style="margin-top:12px">${key('b', 'Median', 'half of the values on each side', 2)}${key('w', 'Mean', 'goes to the side of the tail', 3)}</div>`, '', [
      ['Shapes', 'The name comes from the tail, not from the hill.'], ['Median', 'The median cuts the values into two halves.'], ['Mean', 'The tail pulls the mean to its side.']]),
    trap: '"Skewed to the right" means the long tail is on the right. The hill is then on the left.',
    points: [['A long tail on one side', 'tail|not symmetric|asymmetr|one side'], ['Right tail: the mean is bigger', '(mean|average) is (usually |often )?(bigger|larger|greater|higher|more)|mean ?> ?median|pull(s|ed)? the (mean|average) (above|up)|(mean|average) (goes|is pulled|moves) (up|above)|above the median'], ['Symmetric: both at the same place', 'symmetr|same place|equal']],
    src: NIST + 'eda/section3/eda35b.htm',
  },
  {
    id: 'ds-normal', level: 1,
    q: 'What is the normal distribution, and what is the 68-95-99.7 rule?',
    a: 'It is the bell shape: most values are near the mean, and few are far away. It is symmetric. About 68 percent of the values are within one standard deviation of the mean, 95 percent within two, and 99.7 percent within three.',
    pic: live(`<div class="mx">${normal()}</div><span class="sub" style="text-align:center">1, 2 and 3 standard deviations to each side of the mean</span>`, '', [
      ['The bell', 'Most values are in the middle. Both sides are equal.'], ['1', '68 of 100 values are within one standard deviation.'], ['2', '95 of 100 are within two.'], ['3', '68, 95, 99.7: within one, two and three standard deviations.']]),
    code: 'from scipy.stats import norm\n\nfor k in (1, 2, 3):\n    print(k, round(norm.cdf(k) - norm.cdf(-k), 4))\n# 1 0.6827\n# 2 0.9545\n# 3 0.9973', lang: 'python',
    trap: 'Not all data is normal. Incomes and waiting times have a long tail. Look at a histogram before you use this rule.',
    points: [['Bell shape around the mean', 'bell|around the mean|near the mean|middle|symmetr'], ['68% within one standard deviation', '68'], ['95% within two, 99.7% within three', '95|99']],
    src: NIST + 'pmc/section5/pmc51.htm',
  },
  {
    id: 'ds-box-plot', level: 1,
    q: 'How do you read a box plot, and how does it find outliers?',
    a: 'The line in the box is the median. The box goes from the 25th to the 75th percentile, so it holds the middle half of the data. Its width is the IQR. The lines go to the last normal values. A point more than 1.5 IQR outside the box is an outlier.',
    pic: live(`<div style="max-width:480px;margin:0 auto">${boxPlot()}</div>`, '', [
      ['Median', 'Half of the values are left of this line, half are right.'], ['Box', 'The box holds the middle half of the values.'], ['Lines', 'The lines reach the lowest and highest normal values.'], ['Outlier', 'Further than 1.5 box widths from the box: an outlier.']]),
    code: 'import pandas as pd\n\ns = pd.Series([12, 14, 15, 15, 16, 18, 19, 45])\nq1, q3 = s.quantile([0.25, 0.75])\niqr = q3 - q1\nlow, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\ns[(s < low) | (s > high)].tolist()      # [45]', lang: 'python',
    trap: 'A box plot hides the shape inside the box. Two hills can look like one box. Draw a histogram too.',
    points: [['The line is the median', 'median'], ['The box is the middle 50%', '25|75|quartile|middle (half|50)|iqr|q1'], ['Outlier: more than 1.5 IQR outside', '1\\.5|outlier']],
    src: NIST + 'prc/section1/prc16.htm',
  },
  {
    id: 'ds-correlation', level: 1,
    q: 'What does correlation tell you?',
    a: 'Correlation says how strongly two numbers move together on a straight line. It goes from minus 1 to plus 1. Plus 1 means they go up together, minus 1 means one goes up when the other goes down, and 0 means no straight-line link.',
    pic: live(`<div class="four">${corr()}</div>`, '', [
      ['Near +1', 'Both go up together.'], ['Near −1', 'One goes up, the other goes down.'], ['Near 0', 'No pattern. Knowing one does not help with the other.'], ['Curve', 'From −1 to +1, for straight lines only. A curve can give 0.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"hours": [1, 2, 3, 4], "marks": [40, 55, 60, 80]})\ndf["hours"].corr(df["marks"]).round(2)          # 0.98\ndf["hours"].corr(df["marks"], method="spearman")   # 1.0', lang: 'python',
    trap: 'Pearson, the usual one, sees only straight lines, and one outlier can change it a lot. Spearman uses the ranks, so it works for every line that always goes up or always goes down. Always draw the scatter plot.',
    points: [['How strongly two numbers move together', 'together|relationship|related|link|associat|strength'], ['From −1 to +1', '(minus|-|−) ?(1|one)'], ['0: no straight-line link', '\\b0\\b|zero|straight|linear']],
    src: SP + 'scipy.stats.pearsonr.html',
  },
  {
    id: 'ds-causation', level: 1,
    q: 'Correlation is not causation. Explain it with an example.',
    a: 'Two things can move together, but one does not cause the other. Ice cream sales and drowning go up in the same weeks. The cause is a third thing: hot days. To prove a cause, I need an experiment with random groups, such as an A/B test.',
    pic: live(`<div class="mx">${svg(340, 190, path('M118 48L74 112M74 112L77 101M74 112L84 107', 'ln g', 3) + path('M222 48L266 112M266 112L263 101M266 112L256 107', 'ln g', 3) + `<g data-v="3"><rect x="105" y="8" width="130" height="38" rx="7" class="fl g"/><rect x="105" y="8" width="130" height="38" rx="7" class="ln g"/>${txt(170, 32, 'Hot days', 'mi g')}</g>` + ['Ice cream ↑', 'Drowning ↑'].map((t, i) => `<rect x="${4 + i * 202}" y="116" width="130" height="38" rx="7" class="fl b"/><rect x="${4 + i * 202}" y="116" width="130" height="38" rx="7" class="ln b"/>${txt(69 + i * 202, 140, t, 'mi b')}`).join('') + path('M140 135H200', 'ln r da') + path('M160 125L180 145M180 125L160 145', 'ln r', 2) + txt(170, 178, 'no cause here', 'mi r', 2) + txt(170, 72, 'the real cause', 'mi g', 3))}</div>`, '', [
      ['Together', 'In the same weeks both numbers go up.'], ['A cause?', 'Ice cream does not make people drown.'], ['Third thing', 'Hot days cause both. That is why they move together.']]),
    trap: 'The third thing has a name: a confounder. Say the word, and then say how you check it: compare days with the same heat, or run an experiment.',
    points: [['Together does not mean cause', 'does not cause|not (the )?cause|not (mean|imply|prove)|together|coinciden'], ['A third thing can cause both', 'third|confound|both|hidden|other (thing|factor|variable)'], ['An experiment proves a cause', 'experiment|random|a.?b test|control']],
    src: NIST + 'eda/section3/scatterp.htm',
  },
  {
    id: 'ds-sampling', level: 1,
    q: 'What is the difference between a population and a sample? What is a biased sample?',
    a: 'The population is everyone I want to know about. A sample is the smaller part that I really measure. In a random sample everyone has the same chance, so it looks like the population. A biased sample misses some people, and more data does not repair it.',
    pic: live(`<div class="three">${(() => { const city = (c, r) => c >= 7, rnd = new Set(['0-1', '1-4', '2-0', '3-3', '4-5', '5-2', '6-4', '3-6', '8-1', '7-5', '9-3', '1-6']); return S('Population', crowd(10, 7, city, () => true), 'all people: 70% village, 30% city') + S('<span class="r" style="color:var(--t)">Biased sample</span>', crowd(10, 7, city, (c, r) => c >= 7 && r < 4), 'only the city was asked', 2) + S('<span class="g" style="color:var(--t)">Random sample</span>', crowd(10, 7, city, (c, r) => rnd.has(c + '-' + r)), 'everyone had the same chance', 3); })()}</div><div class="two" style="margin-top:12px">${key('b', 'Village')}${key('w', 'City')}</div>`, '', [
      ['Population', 'Everyone we want to know about.'], ['Biased', 'Only city people were asked. The answer is wrong for villages.'], ['Random', 'Same size, but both groups are there, as in the population.']]),
    code: 'import pandas as pd\n\npeople = pd.DataFrame({"area": ["village"] * 70 + ["city"] * 30})\nsample = people.groupby("area").sample(frac=0.2, random_state=1)\nsample["area"].value_counts().to_dict()\n# {\'village\': 14, \'city\': 6}: a stratified sample', lang: 'python',
    trap: 'A form on Facebook with 100,000 answers can be worse than 500 people chosen by chance. Size does not remove bias.',
    points: [['Population: everyone', 'everyone|whole|entire|all (the )?(people|members|users|items)|complete'], ['Sample: a smaller part', 'part|subset|smaller|some of'], ['Random: everyone has the same chance', 'random|chance|represent'], ['Biased: some people are missing', 'bias|miss|not represent']],
    src: G + 'crash-course/fairness/types-of-bias',
  },
  {
    id: 'ds-missing', level: 1,
    q: 'How do you handle missing values?',
    a: 'First I count them and ask why they are missing. If only a few rows have a gap, I can drop them. If not, I fill the gap: the median for numbers, the most common value for groups. When the gap itself means something, I add a column that marks it.',
    pic: live(table(['Name', 'Age', 'v2r:Drop', 'v3b:Fill', 'v4g:Fill + mark'], [['Ram', '25', 'v2n:25', 'v3n:25', 'v4n:25 · no'], ['Sita', 'w:NaN', 'v2r:row is gone', 'v3b:31', 'v4g:31 · yes'], ['Hari', '31', 'v2n:31', 'v3n:31', 'v4n:31 · no'], ['Gita', '40', 'v2n:40', 'v3n:40', 'v4n:40 · no'], ['v2:<b>Good when</b>', '', 'v2:few gaps', 'v3:many gaps', 'v4:the gap tells something']]), 'td{height:2.2em}', [
      ['Find', 'Count the gaps first. Then ask why.'], ['Drop', 'Drop the row. You also lose the name.'], ['Fill', 'Fill with the median of the others: 31.'], ['Mark', 'Three ways. Fill and mark keeps the most information.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Ram", "Sita", "Hari", "Gita"],\n                   "age": [25, None, 31, 40]})\ndf.isna().sum()                          # age: 1\ndf.dropna(subset=["age"])                # 3 rows are left\ndf["age_missing"] = df["age"].isna()     # mark first\ndf["age"] = df["age"].fillna(df["age"].median())   # 31.0', lang: 'python',
    trap: 'Do not fill with 0 without thinking: age 0 is a baby. And if you train a model, take the median from the training data only.',
    points: [['Count them and ask why', 'count|\\bwhy\\b|reason|how many|understand|percent'], ['Drop when there are few', 'drop|remov|delet'], ['Fill with median or most common value', 'fill|imput|median|replace'], ['Mark that it was missing', 'mark|flag|indicator|extra column|add a column']],
    src: PD + 'user_guide/missing_data.html',
  },
  {
    id: 'ds-duplicates', level: 1,
    q: 'How do you find and remove duplicate rows?',
    a: 'First I decide what a duplicate is: usually the same id, not the same name. In pandas, duplicated() marks the repeated rows and drop_duplicates() removes them. I check why they are there, because a wrong join often makes them.',
    pic: live(table(['order_id', 'name', 'price', 'v2w:duplicated()'], [['101', 'Ram', '500', 'v2n:False'], ['102', 'Sita', '300', 'v2n:False'], ['102', 'Sita', '300', 'v2r:True'], ['103', 'Ram', '500', 'v2n:False'], ['<b>Sum</b>', '', '<b class="old">1600</b><b class="new">1300</b>', '']]) + `<div class="two" style="margin-top:12px">${key('r', '102 is there two times', 'Same id: a real duplicate.', 2)}${key('g', '103 stays', 'Same name and price, but a new order.', 3)}</div>`,
      '.new{display:none;color:var(--good)}tbody tr:nth-child(3) td{transition:opacity .3s}', [
      ['Data', 'The sum is 1600. Is it right?'], ['Mark', 'duplicated() marks the second row with id 102.', 'tbody tr:nth-child(3) td{background:var(--bad-wash);color:var(--bad)}.old{color:var(--bad)}'], ['Remove', 'The double row is out. The right sum is 1300.', 'tbody tr:nth-child(3) td:nth-child(-n+3){text-decoration:line-through;color:var(--bad)}tbody tr:nth-child(4) td{background:var(--good-wash)}.old{display:none}.new{display:inline}']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"order_id": [101, 102, 102, 103],\n                   "name": ["Ram", "Sita", "Sita", "Ram"],\n                   "price": [500, 300, 300, 500]})\ndf.duplicated(subset="order_id").sum()          # 1\nclean = df.drop_duplicates(subset="order_id", keep="first")\nclean["price"].sum()                            # 1300', lang: 'python',
    trap: 'drop_duplicates() without subset compares all columns. One different second in a time column, and the double row stays.',
    points: [['Decide what makes a row the same', 'same id|\\bkey\\b|\\bid\\b|subset|which columns|decide|define'], ['duplicated() finds them', 'duplicated|find|mark|detect'], ['drop_duplicates() removes them', 'drop.?duplicates|remov'], ['Check why they are there', '\\bwhy\\b|join|merge|reason|cause|source|genuine|real (events|repeats)|on purpose|confirm whether|intentional']],
    src: PD + 'reference/api/pandas.DataFrame.drop_duplicates.html',
  },
  {
    id: 'ds-clean', level: 1,
    q: 'You get a messy dataset. How do you clean it?',
    a: 'I look at each column. I remove extra spaces and make capital letters the same. I join different names for the same thing. I turn text into real numbers and dates. Then I handle double rows and missing values. I keep the raw file, and do every step in code, so I can repeat it.',
    pic: live(table(['Problem', 'r:Before', 'g:After'], [['Spaces, capitals', 'r:"&nbsp;&nbsp;RAM "', 'v2g:"Ram"'], ['Two names', 'r:"ktm", "Kathmandu"', 'v2g:"Kathmandu"'], ['Number as text', 'r:"Rs 1,200"', 'v3g:1200'], ['Date as text', 'r:"05/01/2026"', 'v3g:2026-01-05'], ['Same row twice', 'r:id 102, id 102', 'v4g:id 102'], ['Missing', 'r:NaN', 'v4g:fill, drop or mark']]), 'td{padding-block:7px}td:first-child{font:600 14px var(--print)}@container stage (max-width:460px){td:first-child{font-size:12.5px}}', [
      ['Messy', 'Six usual problems.'], ['Text', 'Repair the text, or "ktm" and "Kathmandu" are two cities.'], ['Types', 'Real numbers and real dates, so you can add and sort.'], ['Rows', 'Text, types, double rows, gaps. In code, not by hand.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["  RAM ", "sita"],\n                   "city": ["ktm", "Kathmandu"],\n                   "price": ["Rs 1,200", "Rs 90"]})\ndf["name"] = df["name"].str.strip().str.title()\ndf["city"] = df["city"].replace({"ktm": "Kathmandu"})\ndigits = df["price"].str.replace(r"[^0-9.]", "", regex=True)\ndf["price"] = pd.to_numeric(digits)\ndf["price"].sum()             # 1290\ndf["name"].tolist()           # [\'Ram\', \'Sita\']', lang: 'python',
    trap: 'pd.to_numeric(..., errors="coerce") turns bad text into NaN without a word. Count the new NaN values after it.',
    points: [['Repair the text', 'spaces?|capital|lower|upper|strip|same thing|consisten|standard|text .{0,30}the same|formats? the same|typo|trim'], ['Real numbers and dates', 'types?|real (number|date)|convert|to_numeric|to_datetime'], ['Double rows and missing values', 'missing|double|duplicate|null'], ['Do it in code and keep the raw file', 'raw|in code|repeat|script|original|reproduc']],
    src: PD + 'user_guide/text.html',
  },
  {
    id: 'ds-chart-choice', level: 1,
    q: 'Which chart do you use for what?',
    a: 'It depends on the question. A line for change over time. Bars to compare groups. A histogram for the shape of one number. A scatter plot for two numbers. Box plots to compare the spread of groups. Stacked bars for the parts of a whole.',
    pic: live(`<div class="three hf">${S('Change over time?', mini.line, 'Line')}${S('Which group is bigger?', mini.bar, 'Bars')}${S('Shape of one number?', mini.hist, 'Histogram', 2)}${S('Do two numbers go together?', mini.dots, 'Scatter plot', 2)}${S('Spread in each group?', mini.box, 'Box plot', 3)}${S('Parts of a whole?', mini.part, 'Stacked bars', 3)}</div>`, '.cap{font-weight:500}.sub{font-size:14.5px;font-weight:700;color:var(--now);margin-top:3px}.three>div{display:grid;align-content:end;height:100%}svg{max-width:170px}@container stage (max-width:460px){svg{max-width:112px}}', [
      ['Compare', 'Time: a line. Groups: bars.'], ['Numbers', 'One number: histogram. Two numbers: scatter plot.'], ['Groups', 'Start with the question. The question chooses the chart.']]),
    code: 'import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2, figsize=(9, 3))   # two in one\nleft.plot(["Jan", "Feb", "Mar"], [10, 20, 15])\nleft.set_title("Sales by month")\nright.bar(["Ktm", "Pkr"], [30, 12])\nright.set_ylabel("orders")\nfig.tight_layout()\nfig.savefig("sales.png", dpi=150)', lang: 'python',
    trap: 'Bars must start at 0. If not, a small difference looks very big. A pie with more than a few slices is hard to read: use bars.',
    points: [['Line for time', 'line'], ['Bars for groups', '\\bbars?\\b'], ['Histogram for one number', 'histogram'], ['Scatter for two numbers', 'scatter']],
    src: 'https://matplotlib.org/stable/plot_types/index.html',
  },
  {
    id: 'ds-numpy-list', level: 1,
    q: 'Why is a NumPy array faster than a Python list?',
    a: 'An array holds values of one type in one block of memory, side by side. So a calculation on the whole array runs in one compiled C loop. A list holds only addresses of separate Python objects, and Python must open and check each one.',
    pic: live(`<div class="two st">${S('<span class="r" style="color:var(--t)">Python list</span>', svg(300, 120, [0, 1, 2, 3].map(i => `<rect x="${20 + i * 66}" y="6" width="60" height="26" rx="4" class="ln n"/>` + seg(50 + i * 66, 22, [80, 30, 262, 170][i], [84, 70, 66, 82][i], 'r') + dot(50 + i * 66, 20, 3.5, 'r') + `<rect x="${[56, 6, 236, 146][i]}" y="${[84, 70, 66, 82][i]}" width="50" height="26" rx="13" class="fl r"/>` + txt([81, 31, 261, 171][i], [102, 88, 84, 100][i], ['5', '8', '2', '9'][i], 'mi r')).join('')), 'Addresses. Each value is a separate object, somewhere in memory.')}${S('<span class="g" style="color:var(--t)">NumPy array</span>', svg(300, 120, [0, 1, 2, 3].map(i => `<rect x="${20 + i * 66}" y="40" width="66" height="36" class="fl g"/><rect x="${20 + i * 66}" y="40" width="66" height="36" class="ln g"/>` + txt(53 + i * 66, 63, ['5', '8', '2', '9'][i], 'mi g')).join('') + path('M20 96H280M280 96L270 90M280 96L270 102', 'ln g', 3) + txt(150, 116, 'one fast loop in C', 'mi g', 3)), 'One block, one type. No checking.', 2)}</div>`, '', [
      ['List', 'Python follows every arrow and checks every type.'], ['Array', 'All values are the same type, side by side.'], ['One loop', 'One block and one type, so one fast loop in C.']]),
    code: 'import numpy as np\n\na = np.array([5, 8, 2, 9])\na * 2                    # array([10, 16,  4, 18])\n[5, 8, 2, 9] * 2         # [5, 8, 2, 9, 5, 8, 2, 9]\na.dtype                  # dtype(\'int64\')', lang: 'python',
    trap: 'A Python for loop over an array is not fast. It can be slower than over a list. The speed comes from working on the whole array.',
    points: [['One type', 'one type|same type|homogen|single type|fixed type|\\bdtype|one (data|number) type|same data type'], ['One block of memory', 'block|side by side|contiguous|next to each other'], ['Runs in compiled C code', '\\bc\\b|compiled|vectori']],
    src: 'https://numpy.org/doc/stable/user/whatisnumpy.html',
  },
  {
    id: 'ds-series-dataframe', level: 1,
    q: 'What is the difference between a Series and a DataFrame?',
    a: 'A Series is one column of values with an index, which is a label for each row. A DataFrame is a table: many Series that share the same index. Each column can have its own type. When I take one column from a DataFrame, I get a Series.',
    pic: live(`<div class="side"><div>${table(['w:index', 'name', 'price', 'sold'], [['w:a', 'Tea', '50', '12'], ['w:b', 'Rice', '90', '7'], ['w:c', 'Salt', '25', '20']])}</div><div class="keys kk">${key('b', 'DataFrame', 'the whole table')}${key('w', 'Index', 'a label for each row', 2)}${key('g', "Series: df['price']", 'one column with its index', 3)}</div></div>`, 'th.w,td.w{--u:transparent;color:inherit}td{padding-block:7px}', [
      ['DataFrame', 'A table with rows and columns.', 'td,th{background:var(--now-wash)}'], ['Index', 'The index gives each row a name.', 'th.w,td.w{color:var(--wait);background:var(--wait-wash)}'], ['Series', 'One column and the index: that is a Series.', 'th.w,td.w{color:var(--wait);background:var(--wait-wash)}th:nth-child(3),td:nth-child(3){color:var(--good);background:var(--good-wash);font-weight:700}']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Tea", "Rice", "Salt"],\n                   "price": [50, 90, 25]}, index=["a", "b", "c"])\ntype(df["price"]).__name__       # \'Series\'\ntype(df[["price"]]).__name__     # \'DataFrame\'\ndf["price"]["b"]                 # 90', lang: 'python',
    trap: "df['price'] is a Series. df[['price']] with two brackets is a DataFrame with one column.",
    points: [['Series: one column', 'one column|single column|one.?dimension|1.?d\\b'], ['DataFrame: a table of many columns', 'table|two.?dimension|2.?d\\b|many series|rows and columns'], ['Both have an index', 'index|label']],
    src: PD + 'user_guide/dsintro.html',
  },
  {
    id: 'ds-loc-iloc', level: 1,
    q: 'What is the difference between loc and iloc?',
    a: 'loc uses the labels: the names of the rows and columns. iloc uses the position, counted from 0. The end is also different: a slice with loc includes the last label, and a slice with iloc does not include the last position.',
    pic: live(table(['b:position', 'w:label', 'name', 'v2w:loc a:b', 'v3b:iloc 0:1'], [['b:0', 'w:a', 'Tea', 'v2g:✓', 'v3g:✓'], ['b:1', 'w:b', 'Rice', 'v2g:✓', 'v3r:✗ out'], ['b:2', 'w:c', 'Salt', 'v2n:–', 'v3n:–']]) + `<div class="two" style="margin-top:14px">${key('w', "df.loc['b']", 'by label')}${key('b', 'df.iloc[1]', 'by position: the same row')}</div>`, 'td{padding-block:7px}', [
      ['Label, position', 'Each row has a label and a position.'], ['loc slice', 'loc takes a and b. The end label is included.'], ['iloc slice', 'loc: labels, end included. iloc: positions, end not included.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Tea", "Rice", "Salt"],\n                   "price": [50, 90, 25]}, index=["a", "b", "c"])\ndf.loc["b", "price"]           # 90\ndf.iloc[1, 1]                  # 90\nlen(df.loc["a":"b"])           # 2\nlen(df.iloc[0:1])              # 1\ndf.loc[df["price"] > 40, "name"].tolist()   # [\'Tea\', \'Rice\']', lang: 'python',
    trap: 'When the index is 0, 1, 2 both look the same. After sorting or filtering they are not: loc[0] is the row with label 0, iloc[0] is the first row.',
    points: [['loc: by label', 'label|\\bnames?\\b'], ['iloc: by position from 0', 'position|integer|number of the row'], ['loc includes the end, iloc does not', 'includ|inclusive|exclusive']],
    src: PD + 'user_guide/indexing.html',
  },
  {
    id: 'ds-groupby', level: 1,
    q: 'How does groupby work in pandas?',
    a: 'It has three steps: split, apply, combine. It splits the rows into groups with the same key, runs a function on each group, such as sum or mean, and combines the results into one table with one row for each group.',
    pic: live(`<div class="go">${S('Data', table(['city', 'sales'], [['b:Ktm', 'b:10'], ['w:Pkr', 'w:5'], ['b:Ktm', 'b:20'], ['w:Pkr', 'w:7']]))}<span class="ar" data-v="2"></span>${S('1 Split', table(['city', 'sales'], [['b:Ktm', 'b:10'], ['b:Ktm', 'b:20'], ['w:Pkr', 'w:5'], ['w:Pkr', 'w:7']]), '', 2)}<span class="ar" data-v="3"></span>${S('2 Sum, 3 combine', table(['city', 'sales'], [['b:Ktm', 'b:30'], ['w:Pkr', 'w:12']]), '10 + 20 and 5 + 7', 3)}</div>`, '.go{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr)}@container stage (max-width:460px){.go{gap:4px}.ar{font-size:14px}th,td{padding-inline:2px}}', [
      ['Data', 'Four rows, two cities.'], ['Split', 'Rows with the same city go together.'], ['Apply, combine', 'Sum each group: one row for each city.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"city": ["Ktm", "Pkr", "Ktm", "Pkr"],\n                   "sales": [10, 5, 20, 7]})\ndf.groupby("city")["sales"].sum()        # Ktm 30, Pkr 12\ndf.groupby("city").agg(total=("sales", "sum"),\n                       orders=("sales", "count"))\n# keeps all 4 rows, so you can add it as a column:\ndf["city_total"] = df.groupby("city")["sales"].transform("sum")', lang: 'python',
    trap: 'groupby leaves out rows where the key is missing. Use dropna=False to keep them. And know the pair: agg gives one row for each group, transform keeps all rows.',
    points: [['Split into groups', 'split|into groups'], ['Apply a function to each group', 'apply|appli|function|\\bsum\\b|mean|aggregat'], ['Combine into one result', 'combin|one row|one table']],
    src: PD + 'user_guide/groupby.html',
  },

  {
    id: 'ds-load-to-chart', level: 1,
    q: 'You get a data set. Load it, process it and show it in charts. How do you do it?',
    a: 'I load the file with pandas and look at the rows, the types and the gaps. I clean it: one name for each city, and no rows without a sale. Then I group by city and add up the sales. I draw one bar chart, and I say in one sentence what it means.',
    pic: live(`<div class="three hf">${S('1 Load', table(['city', 'sales'], [['Ktm', '90'], ['ktm', '110'], ['Pkr', '80'], ['Pkr', ''], ['Brt', '60']]), '<code>read_csv()</code>')}${S('2 Look', table(['city', 'sales'], [['Ktm', '90'], ['r:ktm', '110'], ['Pkr', '80'], ['Pkr', 'r:NaN'], ['Brt', '60']]), '<code>info()</code> 2 problems', 2)}${S('3 Clean', table(['city', 'sales'], [['Ktm', '90'], ['g:Ktm', '110'], ['Pkr', '80'], ['Brt', '60']]), 'one name, no gap', 3)}${S('4 Group', table(['city', 'sales'], [['b:Ktm', 'b:200'], ['b:Pkr', 'b:80'], ['b:Brt', 'b:60']]), '<code>groupby().sum()</code>', 4)}${S('5 Chart', svg(160, 96, [['Ktm', 200], ['Pkr', 80], ['Brt', 60]].map(([t, v], i) => rect(12 + i * 50, 78 - v * 0.31, 36, v * 0.31, 'so ' + (i ? 'n' : 'b'), 0) + txt(30 + i * 50, 93, t, 'mi') + txt(30 + i * 50, 73 - v * 0.31, v, 'mi')).join('') + path('M4 78H158', 'ax')), '<code>plot.bar()</code>', 5)}${S('6 Say it', '<p class="p g">Kathmandu sells more than the other two together.</p>', 'one sentence', 6)}</div>`, 'th,td{padding:1px 6px}td{height:1.5em}svg{max-width:170px}p.p{margin:0;font-weight:700;font-size:15px;color:var(--good)}.sub code{font-size:12.5px}.three{gap:10px 16px}@container stage (max-width:460px){th,td{padding:0 4px}table{line-height:1.2}td{height:1.25em}.three{gap:6px 14px}p.p{font-size:14px}.sub{margin-top:2px}svg{max-width:118px}}', [
      ['Load', 'Read the file. One row is one order.'], ['Look', 'Two problems: "ktm" and "Ktm", and one missing sale.'], ['Clean', 'Repair the name. Take out the row without a sale.'], ['Group', 'Add up the sales of each city.'], ['Chart', 'Three groups to compare, so use bars, the biggest first.'], ['Say it', 'Load, look, clean, group, chart, and say what it means.']]),
    code: 'import io\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\ntext = "city,sales\\nKtm,90\\nktm,110\\nPkr,80\\nPkr,\\nBrt,60"\ndf = pd.read_csv(io.StringIO(text))                # 1 load\ndf.info()                                          # 2 look\ndf["city"] = df["city"].replace({"ktm": "Ktm"})    # 3 clean\ndf = df.dropna(subset=["sales"])\ntotal = df.groupby("city")["sales"].sum()          # 4 group\ntotal = total.sort_values(ascending=False)         # 200, 80, 60\ntotal.plot.bar(ylabel="Sales",                     # 5 chart\n               title="Ktm sells more than the other two")\nplt.savefig("sales.png", bbox_inches="tight")', lang: 'python',
    trap: 'Do not go from the file straight to the chart. Then "ktm" and "Ktm" are two bars. Say also what you took out: "one order had no amount".',
    points: [['Load it and look at it', 'load|read|open|import|look at|check|explor|inspect'], ['Clean it', 'clean|missing|\\bgaps?\\b|null|empty|duplicate|\\bfix|repair|wrong'], ['Group and add up', 'group|add up|total|\\bsum|count|average|aggregat|summar'], ['Draw a chart and say what it means', 'chart|plot|graph|draw|visuali|\\bbars?\\b']],
    src: PD + 'user_guide/visualization.html',
  },
  {
    id: 'ds-power-bi', level: 1,
    q: 'What is Power BI? When do you use Power BI, Excel or Python?',
    a: 'Power BI is a Microsoft tool for reports. In Power BI Desktop I connect to data, clean it, join tables and build charts. In the Power BI service I share the report. I use Excel for a quick look at a small table, Power BI for a report that many people use, and Python for hard cleaning and models.',
    pic: live(`<b class="cap b">Power BI</b><div class="pipe"><span class="p n">Data<small>Excel, SQL, cloud</small></span><i>→</i><span class="p b">Desktop<small>clean, join, draw</small></span><i>→</i><span class="p g">Service<small>share in the browser</small></span></div><div class="three" style="margin-top:16px"><div class="p w" data-v="2"><b>Excel</b><span>a quick look, a small table</span><small>budget of one team</small></div><div class="p b" data-v="3"><b>Power BI</b><span>one report for many people</span><small>sales of all shops, with filters</small></div><div class="p g" data-v="4"><b>Python</b><span>hard cleaning, statistics, models</span><small>join 50 files, predict</small></div></div>`, '.pipe{display:flex;align-items:stretch;gap:9px}.pipe .p{flex:1 1 0;min-width:0;font-weight:700;font-size:15px;color:var(--t)}.pipe .n{color:var(--ink)}.pipe i{align-self:center;font:700 20px/1 var(--print)}small{display:block;font-size:13px;font-weight:500;color:var(--ink-2)}.three .p b{display:block;font-size:17px;color:var(--t)}.three .p span{display:block;font-size:14px;margin-bottom:5px}.three{align-items:stretch}@container stage (max-width:460px){.pipe{gap:3px}.pipe .p{padding:6px;font-size:13px}.pipe i{font-size:14px}small{font-size:12.5px}.three{gap:6px}.three .p{padding:6px}.three .p b{font-size:14px}.three .p span{font-size:12.5px}}', [
      ['Power BI', 'Build the report in Desktop. Share it in the service.'], ['Excel', 'Excel: a small table, a quick answer.'], ['Power BI: when', 'Power BI: many people open the same report and filter it.'], ['Python', 'Quick look: Excel. Shared report: Power BI. Hard work: Python.']]),
    trap: 'The next question is about two words. Power Query gets and cleans the data. DAX is the formula language for calculations, such as total sales of this year.',
    points: [['A tool for reports and dashboards', 'report|dashboard|visuali|business intelligence|\\bbi tool'], ['Connect, clean, build, then share', 'connect|share|publish|\\bservice\\b|join tables|interactive|build'], ['Excel: small and quick', 'excel.*(small|quick|simple|fast|easy)|(small|quick|simple|fast|easy)[^.]*excel'], ['Python: hard cleaning and models', 'python.*(clean|model|machine|statistic|automat|big|large|complex|hard|predict)|(clean|model|machine|statistic|automat|big|large|complex|hard|predict)[^.]*python']],
    src: 'https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview',
  },
  {
    id: 'ds-excel', level: 1,
    q: 'You know Excel. What do VLOOKUP, HLOOKUP, XLOOKUP and pivot tables do, and how do they look in pandas and SQL?',
    a: 'VLOOKUP finds a value in the first column of a table. HLOOKUP does this in the top row. The newer XLOOKUP looks in any direction. In pandas this is merge, in SQL a JOIN. A pivot table gives totals for groups: groupby or pivot_table in pandas, GROUP BY in SQL. For steps that repeat, I use code.',
    pic: {
      kind: 'compare', heads: ['Excel', 'pandas', 'SQL'],
      rows: [['Look down a column', 'VLOOKUP', "merge(how='left')", 'LEFT JOIN'], ['Look along the top row', 'HLOOKUP', 'df.T, then merge', 'not usual'], ['Any direction, newer', 'XLOOKUP', "merge(how='left')", 'LEFT JOIN'], ['Totals for groups', 'pivot table', 'groupby, pivot_table', 'GROUP BY'], ['Only some rows', 'filter', 'df[df.x > 5]', 'WHERE'], ['If and else', 'IF', 'np.where', 'CASE WHEN']],
      say: ['V is vertical: find the item in the first column.', 'H is horizontal: find the month in the top row.', 'XLOOKUP does both, and the answer can also be on the left.', 'One total for each city.', 'Keep the rows that you need.', 'The ideas are the same. Only the words change.'],
    },
    trap: 'Write FALSE at the end of VLOOKUP and HLOOKUP. Without it they take a near match. And they give only the first match, but merge and JOIN give all matches, so you can get more rows.',
    points: [['VLOOKUP: first column. HLOOKUP: top row', 'column|vertical|top row|horizontal|first row|\\brows?\\b'], ['A lookup is a merge or a JOIN', 'merg|join'], ['A pivot table is groupby or pivot_table', 'group.?by|pivot_table'], ['Code for steps that repeat', 'repeat|automat|big (data|file)|every (day|week|month)|again|power bi|script']],
    src: PD + 'getting_started/comparison/comparison_with_spreadsheets.html',
  },

  // ---------- level 2 ----------
  {
    id: 'ds-eda', level: 2,
    q: 'You get a new dataset. What do you do first?',
    a: 'I explore it. I look at some rows, the size and the types. I count missing and double values. I check the minimum and maximum for impossible numbers. Then I draw the shape of each important column, and compare columns and groups. I write down what looks strange, and ask.',
    pic: {
      kind: 'lanes', lanes: ['You do', 'You learn'],
      steps: [
        { put: [['head(), info()'], ['+what is one row?']], say: 'What is one row? A person, an order, a day?' },
        { put: [['head(), info()', 'isna(), duplicated()'], ['+what is one row?', '+what is missing, double']], say: 'How much is missing, and what is there two times?' },
        { put: [['head(), info()', 'isna(), duplicated()', 'describe()'], ['+what is one row?', '+what is missing, double', '!age 240? price −5?']], say: 'Minimum and maximum show impossible numbers.' },
        { put: [['head(), info()', 'isna(), duplicated()', 'describe()', 'histograms'], ['+what is one row?', '+what is missing, double', '!age 240? price −5?', '+shape and outliers']], say: 'One chart for each important column.' },
        { put: [['head(), info()', 'isna(), duplicated()', 'describe()', 'histograms', 'scatter, groupby'], ['+what is one row?', '+what is missing, double', '!age 240? price −5?', '+shape and outliers', '+what goes together']], say: 'Rows, gaps, limits, shapes, links. Then ask about strange things.' },
      ],
    },
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"age": [25, 31, 240],\n                   "city": ["Ktm", None, "Pkr"]})\ndf.shape                       # (3, 2)\ndf.dtypes                      # age int64, city str\ndf.isna().mean()               # city: 0.33 is missing\ndf["age"].describe()           # max 240: a mistake\ndf["city"].value_counts(dropna=False)', lang: 'python',
    trap: 'Do not say only "I run describe()". Say what you look for, and what you do when you find it.',
    points: [['Look at rows, size and types', 'rows|size|shape|types|\\bhead\\b|\\binfo\\b|structure'], ['Missing and double values', 'missing|duplicate|double|null'], ['Impossible numbers', 'impossible|minimum|maximum|outlier|describe|range|strange'], ['Shapes and links between columns', 'draw|chart|plot|distribut|histogram|compare|correlat']],
    src: NIST + 'eda/section1/eda11.htm',
  },
  {
    id: 'ds-distributions', level: 2,
    q: 'Which distributions do you know? Give an example for each.',
    a: 'Normal: the height of people. Uniform: every result has the same chance, as with a die. Binomial: the number of heads in ten coin throws. Poisson: how many calls come in one hour. Exponential: the time until the next call. Many incomes are log-normal, with a long right tail.',
    pic: live(`<div class="three hf">${S('Normal', hist(bell(0.5, 0.17), 'b', 15), 'height of people')}${S('Uniform', hist(() => 1, 'b', 6), 'one die: 1 to 6')}${S('Binomial', hist(pick([1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1]), 'g', 11), 'heads in 10 throws', 2)}${S('Poisson', hist(pick([0.05, 0.149, 0.224, 0.224, 0.168, 0.101, 0.05, 0.022, 0.008, 0.003]), 'g', 10), 'calls in one hour', 2)}${S('Exponential', hist(u => Math.exp(-4.5 * u), 'w', 15), 'time to the next call', 3)}${S('Log-normal', hist(logn, 'w', 15), 'incomes', 3)}</div>`, 'svg{max-width:170px}@container stage (max-width:460px){svg{max-width:128px}}', [
      ['Bell, flat', 'Normal: the middle is common. Uniform: all are equal.'], ['Counts', 'You count: yes answers in 10 tries, or events in one hour.'], ['Long tail', 'Six shapes. Remember one example for each.']]),
    code: 'import numpy as np\n\nrng = np.random.default_rng(0)\nn = 100_000\nrng.normal(165, 8, n).mean().round()        # 165.0\nrng.integers(1, 7, n).mean().round(1)       # 3.5, a die\nrng.binomial(10, 0.5, n).mean().round(1)    # 5.0 heads\nrng.poisson(3, n).mean().round(1)           # 3.0 calls\nrng.exponential(20, n).mean().round()       # 20.0 minutes', lang: 'python',
    trap: 'Do not only give names. Say what each one describes: a measurement, a count, or a waiting time. Then choose by the kind of data you have.',
    points: [['Normal, with an example', 'normal|gauss|bell'], ['Uniform: all the same chance', 'uniform|same chance|equal'], ['Binomial or Poisson for counts', 'binomial|poisson'], ['Exponential or a long tail', 'exponential|log.?normal|tail']],
    src: NIST + 'eda/section3/eda366.htm',
  },
  {
    id: 'ds-subplots', level: 2,
    q: 'How do you put several Matplotlib charts in one picture?',
    a: 'I use plt.subplots with the number of rows and columns. It gives me the figure, which is the whole picture, and axes, which is a grid of charts. I choose one chart with axes[row, col], counted from 0, and draw in it. Then I save the figure one time.',
    pic: live(`<div class="fig"><b class="ft">fig <small>the whole picture</small></b><span></span><b class="hd">col 0</b><b class="hd">col 1</b><b class="hd">row 0</b>${place('axes[0, 0]', mini.line, 'b', 2)}${place('axes[0, 1]', mini.bar, 'b', 3)}<b class="hd">row 1</b>${place('axes[1, 0]', mini.hist, 'b', 4)}${place('axes[1, 1]', mini.dots, 'b', 4)}</div>`, '.fig{max-width:430px;margin:0 auto;border:2.5px solid var(--ink);border-radius:8px;padding:7px 14px 12px;display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:7px 12px;align-items:center}.ft{grid-column:1/-1;font-size:15px}.ft small{font-weight:500;font-size:13px;color:var(--ink-2);margin-left:6px}.hd{font:700 13.5px var(--mono);color:var(--wait);text-align:center}.axb{border:2px solid var(--line);border-radius:6px;padding:5px 9px 7px}.axb code{color:var(--now);font-size:14px;display:block;margin-bottom:3px}.axb svg{max-width:112px;margin:0 auto}@container stage (max-width:460px){.fig{padding:6px 8px 9px;gap:6px}.axb{padding:4px 5px 6px}.axb code,.hd{font-size:12.5px}}', [
      ['The grid', 'plt.subplots(2, 2) makes one figure with four places.'], ['axes[0, 0]', 'Row 0, column 0: the chart at the top left.'], ['axes[0, 1]', 'Row 0, column 1: one step to the right.'], ['All four', 'First the row, then the column. Both start at 0.']]),
    code: 'import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(2, 2, figsize=(8, 6), layout="constrained")\naxes[0, 0].plot(["Jan", "Feb", "Mar"], [10, 14, 20])\naxes[0, 0].set_title("Sales by month")\naxes[0, 1].bar(["Ktm", "Pkr"], [30, 12])\naxes[1, 0].hist([21, 25, 25, 28, 31, 40], bins=4)\naxes[1, 1].scatter([1, 2, 3], [40, 55, 80])\nfig.suptitle("Shop report")\nfig.savefig("report.png")\n\naxes.shape             # (2, 2)', lang: 'python',
    trap: 'With only one row, plt.subplots(1, 3) gives a simple list of charts. Write axes[0], not axes[0, 0]. And use layout="constrained", or titles can lie on top of other charts.',
    points: [['plt.subplots with rows and columns', 'sub.?plots?'], ['The figure is the whole picture', '\\bfig(ure)?\\b|whole (picture|image)|canvas'], ['Choose a chart with axes[row, col]', '\\bax(es|is|s)?\\b|\\[ ?\\d|by (its |the )?(index|position|number)'], ['Row first, then column, from 0', 'rows?\\b|columns?\\b|grid|\\[ ?\\d ?, ?\\d']],
    src: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplots.html',
  },
  {
    id: 'ds-clt', level: 2,
    q: 'What is the central limit theorem, and why is it useful?',
    a: 'If I take many samples and write down the mean of each one, these means form a bell shape around the true mean. This is true even when the data itself is not normal, if the sample is large enough. So I can use the normal curve for tests and confidence intervals.',
    pic: live(`<div class="three">${S('The data', means(1, 'r'), 'one person at a time: a long tail')}${S('Means of 5', means(5, 'w'), 'already a hill', 2)}${S('Means of 30', means(30, 'g'), 'a narrow bell', 3)}</div><span class="sub" style="text-align:center;margin-top:12px">Dashed line: the true mean. It is the same in all three.</span>`, '', [
      ['The data', 'Waiting times: many short, a few very long. No bell.'], ['Means of 5', 'Take 5 people, write down the mean. Do this many times.'], ['Means of 30', 'The means form a bell, even when the data does not.']]),
    code: 'import numpy as np\n\nrng = np.random.default_rng(0)\nwaits = rng.exponential(10, size=(20_000, 30))   # not normal\nmeans = waits.mean(axis=1)                       # 20,000 means\nmeans.mean().round(1)      # 10.0: the true mean\nmeans.std().round(1)       # 1.8: about 10 / sqrt(30)', lang: 'python',
    trap: 'The data does not become normal when you collect more of it. Only the means do. "30 is enough" is a rule of thumb: a very long tail needs more.',
    points: [['It is about the means of samples', '(distribution|spread) of (the )?(sample )?(mean|average)|means? of (each|the|many|samples|every)|sample means?|mean of each|averages?'], ['They form a bell', 'bell|normal'], ['Also when the data is not normal', 'not normal|any (shape|distribution)|even (if|when)|regardless|whatever'], ['Useful for tests and intervals', 'test|interval|inference']],
    src: NIST + 'eda/section3/eda3661.htm',
  },
  {
    id: 'ds-p-value', level: 2,
    q: 'What is a p-value? Explain it to someone who does not know statistics.',
    a: 'I first assume that nothing special is happening. The p-value is the chance to see a result as extreme as mine, or more extreme, just by luck. A small p-value, such as below 0.05, means luck alone is a poor explanation.',
    pic: live(`<div class="side"><div>${coin()}</div><div class="keys">${key('n', 'If the coin is fair', '100 throws usually give about 50 heads.')}${key('b', 'You saw 61 heads', 'Is that only luck?', 2)}${key('r', 'p = 0.035', 'A fair coin is this far off, or more, in 3.5% of tries.', 3)}</div></div>`, '', [
      ['Only luck', 'Assume the coin is fair. These results are normal.'], ['Your result', 'You threw it 100 times and got 61 heads.'], ['p-value', 'p is the red part: this far away or further, by luck.']]),
    code: 'from scipy.stats import binomtest\n\nbinomtest(61, n=100, p=0.5).pvalue     # 0.0352\nbinomtest(55, n=100, p=0.5).pvalue     # 0.3682: could be luck', lang: 'python',
    trap: 'A p-value of 0.03 does not mean "3% chance that the coin is fair". It also does not say that the effect is big. With very many people, a tiny effect gets a small p.',
    points: [['Assume nothing special happens', 'assum|null|nothing (special|changed|happen)|no effect|no difference|if .* (fair|true)'], ['Chance of a result this extreme or more', 'extreme|as (big|large|far)|at least|or more'], ['Small p: luck is a poor explanation', 'small|below|less than|0\\.05|luck|by chance']],
    src: SP + 'scipy.stats.binomtest.html',
  },
  {
    id: 'ds-hypothesis-test', level: 2,
    q: 'How do you do a hypothesis test, step by step?',
    a: 'I write the null hypothesis: there is no difference. The other hypothesis says there is one. Before I look at the data I choose the limit, usually 0.05. Then I collect data, choose the right test and get the p-value. Below the limit I reject the null hypothesis. If not, I cannot say.',
    pic: {
      kind: 'flow', boxes: [['H0: no difference', 'new page = old page'], ['Limit: 0.05', 'choose it before'], ['Collect data', 'random groups'], ['Test', 'gives p'], ['p below the limit?', 'yes: reject H0. no: not proved']],
      steps: [{ at: 0, say: 'Start with the boring idea: the new page changes nothing.' }, { at: 1, say: 'Choose the limit now, not after you see the result.' }, { at: 2, tone: 'wait', say: 'Collect enough data, with groups made by chance.' }, { at: 3, say: 'The test says how strange the data is under H0.' }, { at: 4, tone: 'good', say: 'Small p: reject "no difference". Big p: you do not know.' }],
    },
    code: 'import numpy as np\nfrom scipy.stats import ttest_ind\n\nrng = np.random.default_rng(1)\nold = rng.normal(50, 10, 200)      # minutes on the old page\nnew = rng.normal(54, 10, 200)      # minutes on the new page\nresult = ttest_ind(new, old, equal_var=False)   # Welch\nresult.pvalue < 0.05               # True: reject H0', lang: 'python',
    trap: 'Never say "I accept H0". A big p-value does not prove that there is no difference. Maybe the sample was too small.',
    points: [['Null hypothesis: no difference', 'null|no difference|no effect|\\bh0\\b'], ['Choose the limit before', 'limit|0\\.05|alpha|significance level|before|threshold'], ['Test gives a p-value', 'p.?value|test statistic'], ['Below the limit: reject', 'reject']],
    src: NIST + 'prc/section1/prc13.htm',
  },
  {
    id: 'ds-type-errors', level: 2,
    q: 'What are type 1 and type 2 errors?',
    a: 'A type 1 error is a false alarm: I say there is an effect, but there is none. A type 2 error is a miss: there is an effect, but I do not see it. The limit of 0.05 sets how often false alarms happen. More data makes misses rarer.',
    pic: live(`<div class="m"><span></span><b>Truth: no effect</b><b>Truth: real effect</b><b>You say: effect!</b><div class="p r" data-v="2"><b>Type 1</b><span>False alarm</span></div><div class="p g"><b>Right</b><span>You found it (power)</span></div><b>You say: nothing</b><div class="p g"><b>Right</b><span>Nothing there</span></div><div class="p w" data-v="3"><b>Type 2</b><span>You missed it</span></div></div>`,
      '.m{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1fr) minmax(0,1fr);gap:9px;align-items:center;max-width:540px;margin:0 auto}.m>b{font-size:14px}.m .p b{display:block;font-size:18px;color:var(--t)}.m .p{padding:12px}.m .p span{font-size:14px}@container stage (max-width:460px){.m{gap:6px}.m .p{padding:9px 8px}.m .p b{font-size:16px}.m>b,.m .p span{font-size:13px}}', [
      ['Right', 'Two of the four cases are right.'], ['Type 1', 'You shout, but nothing is there: a false alarm.'], ['Type 2', 'Type 1: false alarm. Type 2: a real effect that you missed.']]),
    trap: 'Which one is worse depends on the case. A cancer test must not miss an ill person (type 2). A spam filter must not hide a real mail (type 1). Interviewers ask for an example.',
    points: [['Type 1: false alarm', 'false (alarm|positive)|(but|when) there is (none|no|nothing)|reject.*true'], ['Type 2: a miss', '\\bmiss|false negative|do not see|not (see|find|detect)|fail'], ['The limit controls type 1, more data helps type 2', '0\\.05|alpha|more data|sample size|power|limit|significance level|5 ?(%|percent)|larger sample']],
    src: NIST + 'prc/section1/prc13.htm',
  },
  {
    id: 'ds-ab-test', level: 2,
    q: 'How do you run an A/B test and read the result?',
    a: 'I choose one main number, such as orders per visitor, and work out how many people I need. I split visitors by chance: half see A, half see B, at the same time. At the end I look at the difference, its confidence interval and the p-value, and then I decide.',
    pic: live(`<div class="side"><div>${abChart()}</div><div class="keys kk">${key('n', '5,000 people each', 'split by chance, same days')}${key('b', 'B is 1.5 points higher', 'but it could be luck', 2)}${key('g', '+0.3 to +2.7 points', '0 is outside. Hard to explain by luck alone: p = 0.015', 3)}</div></div>`, '', [
      ['Split', 'Chance decides who sees A and who sees B.'], ['Difference', 'B has more orders. Is it more than luck?'], ['Interval', 'The green range does not touch "no change". Luck alone hardly explains it.']]),
    code: 'import numpy as np\nfrom scipy.stats import chi2_contingency\n\norders, people = np.array([500, 575]), 5000\ntable = [orders, people - orders]\nchi2_contingency(table, correction=False).pvalue   # 0.0155\n\na, b = orders / people                             # 0.1, 0.115\nse = np.sqrt((a * (1 - a) + b * (1 - b)) / people)\nlow, high = b - a - 1.96 * se, b - a + 1.96 * se   # 0.003, 0.027', lang: 'python',
    trap: 'Do not stop the test on the first day that p is below 0.05. Looking every day gives many more false alarms. Decide the number of people before you start.',
    points: [['Split by chance, at the same time', 'random|by chance|half'], ['One main number, chosen before', 'one (main )?(number|metric)|main (number|metric)|choose|metric'], ['Enough people', 'how many|sample size|enough'], ['Read difference, interval and p-value', 'difference|interval|p.?value|significan']],
    src: NIST + 'prc/section3/prc33.htm',
  },
  {
    id: 'ds-peeking', level: 2,
    q: 'Your A/B test is significant after 5 days, but you planned 14. Do you stop?',
    a: 'No. The p-value goes up and down while the data comes in. If I look every day and stop at the first p below 0.05, I get many more false alarms than 5 percent. I wait for the planned number of people. To stop early, I need a method made for it, such as sequential testing.',
    pic: live(`<div class="side"><div>${peek()}<span class="sub">The p-value each day. In truth A and B are the same.</span></div><div class="keys kk">${key('r', 'Stop here?', 'You say "B wins". It is a false alarm.', 2)}${key('b', 'Wait until day 14', 'No winner found. This is right.', 3)}</div></div>`, '', [
      ['It moves', 'Every day the p-value changes.'], ['Tempting', 'One day it falls below 0.05, only by luck.'], ['Wait', 'Early stop: false alarm. The planned end: the right answer.']]),
    code: 'import numpy as np\n\nrng = np.random.default_rng(0)\nday = np.arange(1, 15)\n# 20,000 tests where A and B are the same\nz = rng.normal(size=(20_000, 14)).cumsum(axis=1) / np.sqrt(day)\nwrong = np.abs(z) > 1.96\nwrong[:, -1].mean().round(2)          # look one time: 0.05\nwrong.any(axis=1).mean().round(2)     # look every day: 0.22', lang: 'python',
    trap: 'There is one good reason to stop early: B is broken or hurts people. Watch for errors and lost orders every day, but do not call a winner.',
    points: [['No, wait for the planned end', '\\bno\\b|wait|planned|do not stop|full'], ['Looking often gives more false alarms', 'false (alarm|positive)|type 1|by (luck|chance)|peek'], ['The p-value moves', 'up and down|moves|changes|fluctuat|var(y|ies)|unstable|noisy|jump|peek|cross|many times|every day|repeated(ly)? (check|look|test)|by chance'], ['Special methods for an early stop', 'sequential|method|bayes|correct|adjust']],
    src: 'https://arxiv.org/abs/1512.04922',
  },
  {
    id: 'ds-which-test', level: 2,
    q: 'Which statistical test do you use when?',
    a: 'It depends on the data. To compare the mean of two groups I use a t-test. For three or more groups I use ANOVA. For two category columns I use the chi-square test. For small samples with a strange shape, Mann-Whitney compares two groups by rank.',
    pic: {
      kind: 'compare', heads: ['Test', 'Example'],
      rows: [['Mean of 2 groups', 't-test', 'salary: Ktm or Pkr'], ['Mean of 3 or more', 'ANOVA', 'marks in 4 schools'], ['2 category columns', 'chi-square', 'city and paid or not'], ['Same people, 2 times', 'paired t-test', 'weight before, after'], ['2 groups, strange shape', 'Mann-Whitney', 'small sample, long tail']],
      say: ['A number in two groups: t-test.', 'Three or more groups: ANOVA, not many t-tests.', 'Counts of groups against groups: chi-square.', 'The same people measured twice: the paired test.', 'What do you compare? That chooses the test.'],
    },
    code: 'from scipy import stats\n\na, b, c = [12, 15, 14, 16], [18, 21, 19, 22], [30, 28, 33, 31]\nstats.ttest_ind(a, b, equal_var=False).pvalue   # 2 groups\nstats.f_oneway(a, b, c).pvalue                  # 3 groups\nstats.chi2_contingency([[30, 70], [45, 55]]).pvalue   # counts\nstats.ttest_rel(a, b).pvalue                    # same people\nstats.mannwhitneyu(a, b).pvalue                 # by rank', lang: 'python',
    trap: 'ANOVA says only that at least one group is different. It does not say which one. For that you need a second test, such as Tukey.',
    points: [['Two groups: t-test', 't.?test'], ['Three or more: ANOVA', 'anova'], ['Categories: chi-square', 'chi']],
    src: 'https://docs.scipy.org/doc/scipy/reference/stats.html',
  },
  {
    id: 'ds-outliers', level: 2,
    q: 'You find outliers. Do you remove them?',
    a: 'Not at once. First I ask why the value is there. If it is a mistake, I fix it or remove it. If it is a code for "unknown", I make it missing. If it is real, I keep it and use the median or a log scale. I write down what I did.',
    pic: live(`${table(['Value', 'Why is it there?', 'What to do'], [['r:age = 240', 'v2:a typing mistake', 'v2r:fix or remove'], ['w:income = 999999', 'v3:a code for "unknown"', 'v3w:make it missing'], ['g:order = Rs 900,000', 'v4:a real big customer', 'v4g:keep, use the median']])}<span class="sub" data-v="4" style="margin-top:12px">The big customer can be the most important row in the file.</span>`, 'td{padding-block:11px;font-family:var(--print);font-size:14.5px}th{font-family:var(--print)}@container stage (max-width:460px){td{font-size:13px;padding-block:8px}}', [
      ['Three outliers', 'All three are far away. Do not delete yet.'], ['Mistake', 'Nobody is 240 years old. Fix it or remove it.'], ['Code', 'Some systems write 999999 when they do not know.'], ['Real', 'Ask why first. Only mistakes go out.']]),
    code: 'import pandas as pd\n\ns = pd.Series([20, 25, 22, 30, 999999, 240])\ns = s.mask(s == 999999)               # a code: make it missing\ns = s.mask(s > 120)                   # an impossible age\ns.tolist()          # [20.0, 25.0, 22.0, 30.0, nan, nan]\ns.median()          # 23.5\n\npay = pd.Series([20, 25, 30, 900])\npay.clip(upper=pay.quantile(0.95))    # cut off, not removed', lang: 'python',
    trap: 'Removing real values because they look ugly changes the answer. In fraud work the outliers are the thing you look for.',
    points: [['First ask why', '\\bwhy\\b|reason|investigat|understand|cause|(check|see|find out|ask) (if|whether)|is an error|real or'], ['A mistake: fix or remove', 'mistake|error|wrong|\\bfix|incorrect'], ['Real: keep it', 'keep|\\breal\\b|genuine'], ['Use median, log or limits', 'median|\\blog\\b|clip|cap|robust|transform']],
    src: NIST + 'prc/section1/prc16.htm',
  },
  {
    id: 'ds-scaling', level: 2,
    q: 'Why do you scale numbers, and what is the difference between min-max and standard scaling?',
    a: 'Age goes to 60 and salary to 90,000, so for methods that use distance, salary decides everything. Scaling makes them equal. Min-max puts all values between 0 and 1. Standard scaling gives mean 0 and standard deviation 1. One outlier hurts min-max more.',
    pic: live(`<div class="keys" style="gap:12px">${S('Raw: age is a small heap at the left', strip2(AGE, PAY, 0, 92000, [[0, '0', ''], [90000, '90,000', 'en']]))}${S('Min-max: from 0 to 1', strip2(mm(AGE), mm(PAY), -0.02, 1.02, [[0, '0', ''], [1, '1', 'en']]), '', 2)}${S('Standard: around 0, spread 1', strip2(zs(AGE), zs(PAY), -2, 2, [[-1, '−1', 'mi'], [0, '0', 'mi'], [1, '1', 'mi']]), '', 3)}<div class="two">${key('b', 'Age: 20 to 60')}${key('w', 'Salary: 20,000 to 90,000')}</div></div>`, '.s{max-width:440px;margin:0 auto}.key b{font-size:14px}', [
      ['Raw', 'On one line, age is nothing next to salary.'], ['Min-max', 'Lowest is 0, highest is 1. Now both count the same.'], ['Standard', 'Mean 0, standard deviation 1. Both columns are equal in size.']]),
    code: 'import numpy as np\nfrom sklearn.preprocessing import MinMaxScaler, StandardScaler\n\nX = np.array([[20, 20000], [30, 35000], [40, 60000], [60, 90000]])\nMinMaxScaler().fit_transform(X)[:, 0]        # 0, 0.25, 0.5, 1\nZ = StandardScaler().fit_transform(X)\nZ.mean(axis=0).round(2), Z.std(axis=0)       # 0 and 1', lang: 'python',
    trap: 'Decision trees and random forests do not need scaling. Distance methods such as k-nearest neighbours and k-means do. Learn the scale from the training data only.',
    points: [['Without it the big numbers win', 'distance|decide|dominat|bigger|different (size|scale|range|unit)|equal'], ['Min-max: 0 to 1', '0 (and|to) 1|between 0|zero (and|to) one'], ['Standard: mean 0, standard deviation 1', 'mean (is |of )?(0|zero)|standard deviation|z.?score']],
    src: 'https://scikit-learn.org/stable/modules/preprocessing.html',
  },
  {
    id: 'ds-encoding', level: 2,
    q: 'How do you turn text categories into numbers?',
    a: 'If the groups have no order, such as cities, I use one-hot encoding: one new column for each city, with 0 or 1. If they have an order, such as small, medium, large, I use ordinal encoding: 0, 1, 2. With hundreds of cities, I first join the rare ones into "other".',
    pic: live(`<div class="two st">${S('No order: one-hot', table(['city', 'v2b:Ktm', 'v2b:Pkr', 'v2b:Brt'], [['Ktm', 'v2g:1', 'v2n:0', 'v2n:0'], ['Pkr', 'v2n:0', 'v2g:1', 'v2n:0'], ['Brt', 'v2n:0', 'v2n:0', 'v2g:1']]), 'No city is bigger than another.')}${S('With order: ordinal', table(['size', 'v3b:number'], [['Small', 'v3w:0'], ['Medium', 'v3w:1'], ['Large', 'v3w:2']]), 'Large really is more than small.')}</div>`, 'td{padding-block:7px}@container stage (max-width:460px){td{padding-block:4px}}', [
      ['Text', 'Most models cannot read text. They need numbers.'], ['One-hot', 'One column for each city. Exactly one of them is 1.'], ['Ordinal', 'No order: one-hot. A real order: 0, 1, 2.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"city": ["Ktm", "Pkr", "Brt"],\n                   "size": ["Small", "Large", "Medium"]})\npd.get_dummies(df["city"], dtype=int).columns.tolist()\n# [\'Brt\', \'Ktm\', \'Pkr\']\ndf["size"].map({"Small": 0, "Medium": 1, "Large": 2}).tolist()\n# [0, 2, 1]', lang: 'python',
    trap: 'Cities as 1, 2, 3 tell a linear model that city 3 is three times city 1. For new data use OneHotEncoder(handle_unknown="ignore"), because get_dummies does not remember the columns.',
    points: [['No order: one-hot', 'one.?hot|dummy|dummies'], ['One column for each group, 0 or 1', 'column (for|per)|0 or 1|binary'], ['With order: ordinal numbers', 'ordinal|0, 1, 2|order']],
    src: 'https://scikit-learn.org/stable/modules/preprocessing.html',
  },
  {
    id: 'ds-log', level: 2,
    q: 'Your data has a long right tail. What can you do?',
    a: 'I can take the logarithm. It makes big gaps between large values small, so the long tail becomes short and the shape is often close to a bell. It works for incomes, prices and counts. With zeros I use log1p, which is the log of 1 plus x.',
    pic: live(`<div class="two">${S('Income', hist(logn, 'r', 16), 'Most are small, a few are very big.')}${S('log(income)', hist(logd, 'g', 16), 'The same people. Now you can see them all.', 2)}</div><div data-v="3" style="margin-top:14px">${grid([['10', '100', '1,000', '10,000'], ['g:1', 'g:2', 'g:3', 'g:4']])}<span class="sub">log10: ten times more is always one step more</span></div>`, CELLS + '.cells i{padding:7px 0}svg{max-width:250px}', [
      ['Long tail', 'Nearly everyone is in the first bars.'], ['After log', 'The tail is short now. The shape is close to a bell.'], ['Why', 'Log makes "times 10" into "plus 1".']]),
    code: 'import numpy as np\nimport pandas as pd\n\nrng = np.random.default_rng(0)\npay = pd.Series(rng.lognormal(3, 0.8, 10_000))\npay.skew() > 2                     # True: a long tail\nabs(np.log(pay).skew()) < 0.1      # True: symmetric now\nnp.log1p(0)                        # 0.0, works with zero\nnp.expm1(np.log1p(500)).round()    # 500.0, the way back', lang: 'python',
    trap: 'log(0) is minus infinity, and log of a negative number is not a number. After the work, change the result back with exp before you show it.',
    points: [['Take the log', '\\blog'], ['The big values come closer', 'gap|small(er)?|closer|short|compress|reduce|shrink|pull'], ['For incomes, prices, counts', 'income|price|salar|count|revenue'], ['log1p when there are zeros', 'log1p|zero|1 plus']],
    src: G + 'crash-course/numerical-data/normalization',
  },
  {
    id: 'ds-broadcasting', level: 2,
    q: 'What is broadcasting in NumPy?',
    a: 'NumPy can calculate with two arrays of different shapes. It compares the shapes from the right. Two sizes fit when they are equal, or when one of them is 1. The side with size 1 is stretched to fit, without copying it in memory. If nothing fits, I get an error.',
    pic: live(`<div class="bc"><div><b class="cap">(3, 1)</b>${grid([['w:0', 'v2n:0', 'v2n:0'], ['w:10', 'v2n:10', 'v2n:10'], ['w:20', 'v2n:20', 'v2n:20']])}</div><b class="op">+</b><div><b class="cap">(3,)</b>${grid([['b:1', 'b:2', 'b:3'], ['v2n:1', 'v2n:2', 'v2n:3'], ['v2n:1', 'v2n:2', 'v2n:3']])}</div><b class="op">=</b><div data-v="3"><b class="cap">(3, 3)</b>${grid([['g:1', 'g:2', 'g:3'], ['g:11', 'g:12', 'g:13'], ['g:21', 'g:22', 'g:23']])}</div></div><span class="sub" style="margin-top:12px" data-v="2">Dashed cells are not real. NumPy only acts as if they were there.</span>`, CELLS + '.bc{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:center}.op{font-size:22px;padding-top:22px}.cells .n{border-style:dashed}@container stage (max-width:460px){.bc{gap:4px}.op{font-size:17px}}', [
      ['Shapes', 'A column with 3 rows, and a row with 3 numbers.'], ['Stretch', 'Size 1 is stretched: the column to the right, the row down.'], ['Result', 'Now both are 3 by 3. Each cell adds one from each side.']]),
    code: 'import numpy as np\n\ncol = np.array([[0], [10], [20]])     # shape (3, 1)\nrow = np.array([1, 2, 3])             # shape (3,)\n(col + row).shape                     # (3, 3)\n\nX = np.array([[1.0, 10], [3, 30]])\nX - X.mean(axis=0)      # (2, 2) - (2,): each column minus its mean\n# np.ones((3, 2)) + np.ones(3)  ->  ValueError: 2 and 3 do not fit', lang: 'python',
    trap: 'Broadcasting can hide a mistake. (3,) plus (3, 1) gives a 3 by 3 table, not 3 numbers. Print the shape when you are not sure.',
    points: [['Arrays with different shapes', 'different (shape|size)'], ['Compare from the right', 'right|trailing|last dimension'], ['Equal, or one of them is 1', 'equal|same|\\b(is|are|be) (1|one)\\b'], ['Stretched without a copy', 'stretch|without cop|expand|repeat|virtual']],
    src: 'https://numpy.org/doc/stable/user/basics.broadcasting.html',
  },
  {
    id: 'ds-vectorised', level: 2,
    q: 'Why should you avoid loops and apply in pandas?',
    a: 'A loop with iterrows, or apply on each row, calls slow Python code for every row. A vectorised line, such as price times quantity, works on whole columns in compiled code. It is often hundreds of times faster and shorter. I use apply only when no built-in way exists.',
    pic: live(bars([['<code>for _, r in df.iterrows()</code>', 14.5, 'r', 0, '14.5 s'], ["<code>df.apply(lambda r: …, axis=1)</code>", 5.4, 'w', 2, '5.4 s'], ["<code>df['price'] * df['qty']</code>", 0.002, 'g', 3, '0.002 s']], 14.5) + '<span class="sub" style="margin-top:14px">Price times quantity for 1 million rows, tried on one laptop. Your numbers will be different, the order will not.</span>', BARS + '.bars{gap:16px}.br b{font-size:18px}.br i{height:20px}', [
      ['Loop', 'Python makes a new Series for every row. Very slow.'], ['apply', 'apply is shorter to write, but it is still a loop.'], ['Whole columns', 'Work on whole columns. The green bar is nearly nothing.']]),
    code: 'import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({"price": [50, 90, 25], "qty": [2, 1, 4]})\ndf["total"] = df["price"] * df["qty"]              # not apply\ndf["kind"] = np.where(df["total"] >= 100, "big", "small")\ndf["kind"].tolist()            # [\'big\', \'small\', \'big\']\ndf["kind"].str.upper().iloc[0] # \'BIG\': text has it too', lang: 'python',
    trap: 'For if and else, do not go back to apply. Use np.where for two cases and np.select or case_when for more.',
    points: [['Loops and apply run Python for each row', 'each row|every row|row by row|slow'], ['Vectorised: whole columns at once', 'whole column|vectori|at once|entire column'], ['It runs in compiled code', 'compiled|\\bc code|\\bc\\b|optimi[sz]ed|faster'], ['apply only when nothing else works', 'only when|last|no built|cannot|only if|keep(ing)? apply for|custom|avoid apply|last resort|rarely']],
    src: PD + 'user_guide/enhancingperf.html',
  },
  {
    id: 'ds-merge', level: 2,
    q: 'How do merge, join and concat work in pandas, and what can go wrong?',
    a: 'merge joins two tables on a key, like a SQL join. Inner keeps keys that are in both, left keeps all rows of the left table, and outer keeps everything. The common problem is a key that comes more than once: then rows multiply. To put tables under each other, I use concat.',
    pic: live(table(['id', 'people', 'orders', 'v2g:inner', 'v3b:left', 'v4w:outer'], [['1', 'Ram', 'n:–', 'v2n:–', 'v3b:✓ + NaN', 'v4w:✓ + NaN'], ['2', 'Sita', 'Tea', 'v2g:✓', 'v3b:✓', 'v4w:✓'], ['3', 'Hari', 'Rice', 'v2g:✓', 'v3b:✓', 'v4w:✓'], ['4', 'n:–', 'Salt', 'v2n:–', 'v3n:–', 'v4w:✓ + NaN'], ['', '', 'v2:<b>rows</b>', 'v2:<b>2</b>', 'v3:<b>3</b>', 'v4:<b>4</b>']]), 'td{padding-block:7px}', [
      ['Two tables', 'Id 1 has no order. Order 4 has no person.'], ['inner', 'inner: only ids that are in both tables.'], ['left', 'left: all people. No order becomes NaN.'], ['outer', 'inner: both. left: all of the left. outer: everything.']]),
    code: 'import pandas as pd\n\npeople = pd.DataFrame({"id": [1, 2, 3], "name": ["A", "B", "C"]})\norders = pd.DataFrame({"id": [2, 3, 4], "item": ["x", "y", "z"]})\n\nlen(people.merge(orders, on="id"))                  # 2, inner\nlen(people.merge(orders, on="id", how="left"))      # 3\nout = people.merge(orders, on="id", how="outer", indicator=True,\n                   validate="one_to_one")           # error if double\nout["_merge"].tolist()\n# [\'left_only\', \'both\', \'both\', \'right_only\']', lang: 'python',
    trap: 'join() is merge on the index. In pandas an empty key matches another empty key. In SQL, NULL never matches NULL. Remove empty keys first.',
    points: [['Joins two tables on a key', '\\bkey\\b|join|common column'], ['Inner: in both', 'inner|in both|only (the )?(matching|common) (rows|keys)|\\binner\\b'], ['Left keeps all of the left', 'left'], ['Double keys multiply rows', 'multipl|more than once|duplicate|double|row count|validate']],
    src: PD + 'user_guide/merging.html',
  },
  {
    id: 'ds-pivot', level: 2,
    q: 'What is the difference between long and wide data? What do pivot_table and melt do?',
    a: 'Long data has one row for each measurement. Wide data has one column for each group. pivot_table makes long data wide, and it combines double values, with the mean unless I choose another function. melt goes back from wide to long. Charts often want long, people like to read wide.',
    pic: live(`<div class="go">${S('Long', table(['day', 'shop', 'sales'], [['Sun', 'b:A', 'b:5'], ['Sun', 'w:B', 'w:3'], ['Mon', 'b:A', 'b:7'], ['Mon', 'w:B', 'w:4']]), 'good for code and charts')}<div class="mid"><div data-v="2"><b>pivot_table</b><i>→</i></div><div data-v="3"><i>←</i><b>melt</b></div></div>${S('Wide', table(['day', 'b:A', 'w:B'], [['Sun', 'b:5', 'w:3'], ['Mon', 'b:7', 'w:4']]), 'good for people to read', 2)}</div>`, '.go{grid-template-columns:minmax(0,1fr) auto minmax(0,.85fr);gap:14px}.mid{align-self:center;text-align:center;display:grid;gap:14px;font-size:14px}.mid i{display:block;font:700 24px/1 var(--print)}.mid b{color:var(--now)}@container stage (max-width:460px){.go{gap:5px}.mid{font-size:12px}.mid i{font-size:18px}th,td{padding-inline:2px}}', [
      ['Long', 'One row for each measurement.'], ['pivot_table', 'The shops become columns: wide.'], ['melt', 'pivot_table makes it wide. melt makes it long again.']]),
    code: 'import pandas as pd\n\nlong = pd.DataFrame({"day": ["Sun", "Sun", "Mon", "Mon"],\n                     "shop": ["A", "B", "A", "B"],\n                     "sales": [5, 3, 7, 4]})\nwide = long.pivot_table(index="day", columns="shop",\n                        values="sales", aggfunc="sum")\nwide.loc["Mon", "A"]                                  # 7\nwide.reset_index().melt(id_vars="day", value_name="sales").shape\n# (4, 3): long again', lang: 'python',
    trap: 'pivot() gives an error when the same day and shop come two times. pivot_table() takes the mean and says nothing. Choose aggfunc yourself.',
    points: [['Long: one row for each measurement', 'one row|long'], ['Wide: one column for each group', 'one column|wide'], ['pivot_table makes it wide', 'pivot'], ['melt makes it long', 'melt']],
    src: PD + 'user_guide/reshaping.html',
  },
  {
    id: 'ds-top-group', level: 2,
    q: 'How do you get the top 2 rows, or the second highest value, of each group in pandas?',
    a: 'I sort by the value from high to low, and take the first two rows of each group with groupby and head(2). For the second highest value I use rank with method dense inside each group, and keep rank 2. Then equal values share one place.',
    pic: live(`<div class="two st">${S('1 Sorted by sales', table(['shop', 'item', 'sales'], [['b:A', 'Tea', '90'], ['w:B', 'Rice', '80'], ['b:A', 'Salt', '70'], ['b:A', 'Milk', '40'], ['w:B', 'Egg', '30'], ['w:B', 'Oil', '10']]))}${S('2 First two of each shop', table(['shop', 'item', 'sales', 'v3:rank'], [['b:A', 'b:Tea', 'b:90', 'v3b:1'], ['b:A', 'b:Salt', 'b:70', 'v3b:2'], ['n:A', 'n:Milk', 'n:40', 'v3n:3'], ['w:B', 'w:Rice', 'w:80', 'v3w:1'], ['w:B', 'w:Egg', 'w:30', 'v3w:2'], ['n:B', 'n:Oil', 'n:10', 'v3n:3']]), '', 2)}</div>`, 'td.n{text-decoration:line-through}@container stage (max-width:460px){td{padding-block:1.5px}}', [
      ['Sort', 'The highest sales come first.'], ['head(2)', 'Take the first two of each shop. The rest goes out.'], ['rank', 'Top 2: ranks 1 and 2. Second highest: only rank 2.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "shop": ["A", "B", "A", "A", "B", "B"],\n    "item": ["Tea", "Rice", "Salt", "Milk", "Egg", "Oil"],\n    "sales": [90, 80, 70, 40, 30, 10]})\ntop = df.sort_values("sales", ascending=False).groupby("shop").head(2)\ntop["item"].tolist()        # [\'Tea\', \'Rice\', \'Salt\', \'Egg\']\n\nplace = df.groupby("shop")["sales"].rank(method="dense",\n                                         ascending=False)\ndf.loc[place == 2, "sales"].tolist()      # [70, 30]', lang: 'python',
    trap: 'Ask what to do when two rows are equal. head(2) takes two rows, also when a third one has the same sales. rank keeps all of them.',
    points: [['Sort from high to low', 'sort|high to low|descend|nlargest'], ['groupby and head', 'group'], ['rank for the second highest', 'rank|nth'], ['Think about equal values', 'equal|\\bties?\\b|same value|share|dense']],
    src: PD + 'user_guide/groupby.html',
  },
  {
    id: 'ds-dates', level: 2,
    q: 'How do you work with dates in pandas?',
    a: 'I turn the text into real dates with to_datetime, and I give the format. Then I can sort, subtract, and take parts such as month or weekday with .dt. For totals by week or month I use resample, which is a groupby for time.',
    pic: live(`<div class="three st">${S('1 to_datetime', table(['text', 'v2b:weekday'], [['05/01/2026', 'v2b:Monday'], ['06/01/2026', 'v2b:Tuesday'], ['07/01/2026', 'v2b:Wednesday']]), 'day_name() reads it from the date')}${S('2 One bar for each day', hist(u => [5, 7, 4, 6, 8, 3, 2, 6, 9, 7, 8, 10, 4, 5][Math.floor(u * 14)], 'n'), '14 days', 2)}${S("3 resample('W').sum()", hist(u => [35, 49][Math.floor(u * 2)], 'g', 2), '35 and 49: one bar for each week', 3)}</div>`, '@container stage (max-width:460px){svg{max-width:190px;max-height:70px}}', [
      ['Text', '05/01: is it 5 January or 1 May? The text cannot say.'], ['Real dates', 'With a real date you get the weekday and can sort.'], ['resample', 'resample puts days together into weeks or months.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"day": ["04/01/2026", "05/01/2026", "12/01/2026"],\n                   "sales": [5, 7, 9]})\ndf["day"] = pd.to_datetime(df["day"], format="%d/%m/%Y")\ndf["day"].dt.day_name().tolist()   # [\'Sunday\', \'Monday\', \'Monday\']\n(df["day"].max() - df["day"].min()).days                  # 8\ndf.resample("ME", on="day")["sales"].sum().tolist()       # [21]', lang: 'python',
    trap: 'The old letter "M" for month end is gone in pandas 3. Write "ME". And be clear about the time zone: a sale at midnight can be on another day.',
    points: [['Text to real dates with to_datetime', 'to_datetime|real date|convert|parse'], ['Give the format', 'format|day first|dayfirst'], ['Parts with .dt', '\\.dt|month|weekday|part'], ['resample for week or month', 'resample|group']],
    src: PD + 'user_guide/timeseries.html',
  },
  {
    id: 'ds-window', level: 2,
    q: 'What is a window function in SQL? How is it different from GROUP BY?',
    a: 'Both calculate over many rows. GROUP BY makes one row for each group, so the single rows are gone. A window function, written with OVER, keeps every row and adds the result as a new column. PARTITION BY says which rows belong together.',
    pic: live(`<div class="two st"><div><b class="cap r">GROUP BY dept</b>${table(['dept', 'avg'], [['b:IT', 'b:60'], ['w:HR', 'w:50']])}<span class="sub">2 rows. Who earns what? Lost.</span></div><div data-v="2"><b class="cap g">AVG(pay) OVER (PARTITION BY dept)</b>${table(['name', 'dept', 'pay', 'v3g:avg'], [['Ram', 'b:IT', '50', 'v3b:60'], ['Sita', 'b:IT', '70', 'v3b:60'], ['Hari', 'w:HR', '40', 'v3w:50'], ['Gita', 'w:HR', '60', 'v3w:50']])}<span class="sub">4 rows, and the average next to each one.</span></div></div>`, '.cap{overflow-wrap:anywhere}.two:not(.x){grid-template-columns:minmax(0,.7fr) minmax(0,1fr)}@container stage (max-width:460px){.two.st:not(.x){grid-template-columns:minmax(0,1fr)}}', [
      ['GROUP BY', 'Four people become two rows.'], ['Window', 'The window function keeps all four people.'], ['New column', 'GROUP BY: fewer rows. OVER: same rows, one more column.']]),
    code: "SELECT name, dept, pay,\n       AVG(pay) OVER (PARTITION BY dept) AS dept_avg,\n       pay - AVG(pay) OVER (PARTITION BY dept) AS diff\nFROM staff;\n\n-- one row for each department:\nSELECT dept, AVG(pay) FROM staff GROUP BY dept;", lang: 'sql',
    trap: 'You cannot use a window function in WHERE. The windows are calculated later. Put the query in a WITH part, and filter outside.',
    points: [['It keeps every row', 'keeps? (every|all|each)|all rows|(not|without|no) (reduc|collaps|group|merg|los)|same rows|every row|row stays|rows? remain'], ['GROUP BY gives one row for each group', 'group by|one row'], ['OVER and PARTITION BY', 'over|partition']],
    src: PG + 'tutorial-window.html',
  },
  {
    id: 'ds-etl', level: 2,
    q: 'What is ETL, and how is ELT different?',
    a: 'ETL means extract, transform, load. I take data from many sources, clean it, and put it into the data warehouse. In ELT the raw data is loaded first and cleaned inside the warehouse with SQL. This is common in the cloud, and the raw data stays for later.',
    pic: live(`<div class="keys" style="gap:18px"><div><b class="cap">ETL: clean before you load</b><div class="pipe"><span class="p n">Sources<small>app, files, API</small></span><i>→</i><span class="p w">Clean<small>own server</small></span><i>→</i><span class="p g">Warehouse<small>clean tables</small></span></div></div><div data-v="2"><b class="cap">ELT: load first, clean inside</b><div class="pipe"><span class="p n">Sources<small>app, files, API</small></span><i>→</i><span class="p g wide"><em>Warehouse</em><span class="p b">Raw data<small>stays</small></span><i>→</i><span class="p w">Clean<small>with SQL</small></span></span></div></div></div>`, '.pipe{display:flex;align-items:stretch;gap:9px}.pipe .p{flex:1 1 0;min-width:0;font-weight:700;color:var(--t);font-size:15px}.pipe .n{color:var(--ink)}.pipe small{display:block;font-size:13px;font-weight:500;color:var(--ink-2)}.pipe i{align-self:center;font:700 20px/1 var(--print)}.wide.p{flex:2.35 1 0;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:6px 8px;color:var(--good)}.wide em{grid-column:1/-1;font-style:normal}.wide .p{background:var(--live-paper)}@container stage (max-width:460px){.pipe{gap:4px}.pipe .p{padding:6px;font-size:13px}.pipe small{font-size:12.5px}.pipe i{font-size:15px}.wide.p{gap:4px}}', [
      ['ETL', 'Extract, transform, load: cleaning happens on the way.'], ['ELT', 'ELT changes the order: load first, clean in the warehouse.'], ['Both', 'Same work, other order. ELT keeps the raw data.', '.w{outline:3px solid var(--wait)}']]),
    trap: 'The next question is "what if the job runs two times?" Say: it must give the same result, so I replace the rows of that day. I do not add them again.',
    points: [['Extract, transform, load', 'extract'], ['From many sources to a warehouse', 'warehouse|sources?|one place'], ['ELT: load first, clean later', '(load(ed)? (it |them )?first|raw|inside the warehouse|after loading)']],
    src: 'https://aws.amazon.com/what-is/etl/',
  },
  {
    id: 'ds-dashboard', level: 2,
    q: 'What makes a good dashboard?',
    a: 'It answers one question for one kind of reader. The most important numbers are at the top left, each with a comparison, such as last month. Below are a few simple charts that explain them. Everything that does not help a decision goes out.',
    pic: live((() => { const pie = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="so b"/><path d="M20 20L20 3A17 17 0 0 1 36 26Z" class="so w"/><path d="M20 20L36 26A17 17 0 0 1 12 35Z" class="so r"/><path d="M20 20L12 35A17 17 0 0 1 3 20Z" class="so g"/></svg>`; const mb = svg(60, 40, [20, 34, 12, 28, 8].map((h, i) => rect(3 + i * 11, 40 - h, 8, h, 'so ' + 'rwbgn'[i])).join('')); return `<div class="two"><div class="p r"><b class="cap">Too much</b><div class="bad">${[pie, mb, pie, mb, pie, mb, pie, mb, pie].join('')}</div><span class="sub">What should I look at?</span></div><div class="p g" data-v="2"><b class="cap">Clear</b><div class="kp"><span><b>Rs 4.2M</b><small class="r">▼ 20% on last month</small></span><span><b>1,310</b><small class="n">orders</small></span></div><div data-v="3" style="margin-top:8px">${svg(200, 56, path('M2 54H198', 'ax') + path('M6 18L38 14L70 20L102 12L134 16L166 30L192 42', 'ln b') + dot(192, 42, 5, 'r'))}<span class="sub">Sales each week</span></div></div></div>`; })(), '.bad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:center;justify-items:center}.bad svg{max-width:46px}.kp{display:grid;grid-template-columns:1.5fr 1fr;gap:8px}.kp b{display:block;font-size:22px;line-height:1.15}.kp small{font-size:13px;color:var(--t)}.p{background:none}.cap{color:var(--t)}@container stage (max-width:460px){.kp{grid-template-columns:1fr;gap:4px}.kp b{font-size:18px}.kp small{font-size:12.5px}.bad{gap:6px}}', [
      ['Too much', 'Nine charts and many colours. Nothing is important.'], ['Main numbers', 'The main number first, with a comparison.'], ['One chart', 'Main number, comparison, then one chart that explains it.']]),
    trap: 'A number alone says nothing. "Sales: 4.2 million" is good or bad only next to last month or the plan.',
    points: [['One question, one kind of reader', 'one question|reader|audience|who (uses|reads)|user|purpose'], ['Important numbers first', 'top left|important|key (number|metric)|\\bkpis?\\b|main (number|metric)|at the top'], ['With a comparison', 'compar|last month|target|plan|before'], ['Few and simple', 'few|simple|goes out|clutter|remove|clean']],
    src: 'https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips',
  },
  {
    id: 'ds-explain-manager', level: 2,
    q: 'How do you explain a result to a manager who does not know statistics?',
    a: 'I start with the answer in one sentence, in their words: money, customers or time. Then one simple chart. Then I say how sure I am, without technical words. At the end I say what I would do next. The method comes only if they ask.',
    pic: live(`<div class="two st"><div class="p r"><b class="cap">Not like this</b><p>"The chi-square test was significant, p = 0.0155, so we reject H0."</p><span class="sub">True, but what should I do now?</span></div><div class="p g"><b class="cap">Like this</b><ol><li data-v="2"><b>Answer:</b> the new page brings 150 more orders for every 10,000 visitors.</li><li data-v="3"><b>How sure:</b> luck alone hardly explains it. The range is 30 to 270.</li><li data-v="4"><b>Next:</b> show it to everyone from Monday.</li></ol></div></div>`, '.p{background:none}.cap{color:var(--t)}p{margin:0;font-size:15.5px}ol{margin:0;padding:0;list-style:none;display:grid;gap:9px;font-size:15px}.p.g li b{color:var(--good)}@container stage (max-width:460px){p,ol{font-size:14px}ol{gap:6px}}', [
      ['Statistics', 'The manager cannot decide with this sentence.'], ['Answer', 'First the answer, in orders or money.'], ['How sure', 'Then how sure you are, as a simple range.'], ['Next step', 'Answer, how sure, next step. The method only when asked.']]),
    trap: 'Do not hide the weak points. Say in one sentence what could be wrong, such as "we tested only in the festival week".',
    points: [['Start with the answer', '(start|begin|first).*(answer|result|conclusion)|answer first|bottom line|(lead|open|start) with|main (point|message)|recommendation|headline'], ['In their words: money, customers', 'money|customer|business|their words|simple words|plain|impact'], ['How sure', 'how sure|certain|confiden|range|risk'], ['What to do next', 'next|recommend|what (i would|to) do|action']],
    src: G + 'guides/good-data-analysis',
  },

  // ---------- level 3 ----------
  {
    id: 'ds-confidence-interval', level: 3,
    q: 'What does a 95% confidence interval mean?',
    a: 'It is a range for the true value, made from one sample. If I repeated the study many times, about 95 of 100 such ranges would contain the true value. A narrow range means I know the value well. More data makes it narrower.',
    pic: live(`<div class="side"><div>${intervals()}</div><div class="keys kk">${key('w', 'Dashed: the true value', 'In real life you do not see it.')}${key('g', '19 ranges have it', 'each line is one new sample', 2)}${key('r', '1 range misses it', '1 of 20 is 5%', 3)}</div></div>`, '', [
      ['One study', 'One sample gives one range.'], ['Again and again', 'Do the same study again: every time a new range.'], ['95%', '95% of such ranges contain the true value. 5% do not.']]),
    code: 'import numpy as np\nfrom scipy import stats\n\nx = np.array([52, 48, 55, 60, 45, 50, 58, 49, 51, 57])\nse = stats.sem(x)                 # std / sqrt(n)\nlow, high = stats.t.interval(0.95, df=len(x) - 1,\n                             loc=x.mean(), scale=se)\nround(low, 1), round(high, 1)     # 49.0 and 56.0', lang: 'python',
    trap: 'Strictly, "there is a 95% chance that the true value is in this range" is wrong. The true value does not move. The ranges move. The 95% is about the method.',
    points: [['A range for the true value', 'range|interval'], ['Repeat it: 95 of 100 ranges have it', 'repeat|many times|95 (of|out|percent|%)|again'], ['More data makes it narrower', 'narrow|more data|larger sample|bigger sample|precis']],
    src: NIST + 'prc/section1/prc14.htm',
  },
  {
    id: 'ds-many-tests', level: 3,
    q: 'You test 20 things and one has a p-value below 0.05. Is it a real result?',
    a: 'Maybe not. With a limit of 0.05, each test has a 5 percent chance of a false alarm. With 20 tests, the chance of at least one false alarm is 64 percent. I choose one main number before the test, correct the limit, for example with Bonferroni, or repeat the winner.',
    pic: live(`<div class="side"><div class="sq">${Array.from({ length: 20 }, (_, i) => i === 12 ? '<i class="r" data-t="p=0.03"></i>' : '<i></i>').join('')}</div><div class="keys kk">${key('n', '20 tests', 'In truth nothing works. All is luck.')}${key('r', 'One "winner"', '1 − 0.95²⁰ = 64% chance of one or more', 2)}${key('g', 'What to do', 'limit 0.05 / 20 = 0.0025, or test the winner again', 3)}</div></div>`, '.sq{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.sq i{height:40px;border:2px solid var(--ink-3);border-radius:5px;font:700 13px/1.15 var(--print);display:grid;place-items:center;text-align:center;white-space:nowrap;transition:background-color .3s}@container stage (max-width:460px){.sq i{height:26px;font-size:12.5px}.sq{gap:4px}}', [
      ['20 tests', 'Twenty tests of things that do nothing.'], ['A winner', 'One is below 0.05, only by luck.', '.sq .r{background:var(--bad);border-color:var(--bad);color:var(--bad-on)}.sq .r::after{content:attr(data-t)}'], ['The repair', 'Many tests make winners by luck. Use a stricter limit.', '.sq .r{background:var(--bad-wash);border-color:var(--bad);color:var(--bad)}.sq .r::after{content:attr(data-t)}']]),
    code: 'from scipy.stats import false_discovery_control\n\n1 - 0.95 ** 20                    # 0.64: one or more by luck\n0.05 / 20                         # 0.0025: Bonferroni limit\n\np = [0.001, 0.008, 0.03, 0.4]\nfalse_discovery_control(p).round(3).tolist()\n# [0.004, 0.016, 0.04, 0.4]: compare these with 0.05', lang: 'python',
    trap: 'Looking at the same A/B test every day is also many tests. So is trying ten customer groups until one is significant. That is called p-hacking.',
    points: [['It can be luck', 'luck|chance|false (alarm|positive)|not (necessarily|sure)|maybe not'], ['More tests, more false alarms', '64|more tests|many tests|each test|multiple|at least one'], ['Correct the limit', 'bonferroni|correct|stricter|\\bfdr\\b|adjust|lower'], ['Choose before, or repeat it', 'before|repeat|again|one main|replicat|fresh|new (test|experiment|data)|confirm|pre.?regist|in advance']],
    src: SP + 'scipy.stats.false_discovery_control.html',
  },
  {
    id: 'ds-bayes', level: 3,
    q: '1% are ill. A test finds 90% of them, but also 9% of healthy people. You test positive. How likely are you ill?',
    a: 'Only about 9 percent. Take 1000 people. 10 are ill, and 9 of them test positive. 990 are healthy, and about 89 of them also test positive. So 98 people are positive, and only 9 are ill. This is Bayes: start with how rare the illness is, then add the new evidence.',
    pic: {
      kind: 'tree', tree: '1000 people(10 ill(9 positive,1 negative),990 healthy(89 positive,901 negative))',
      steps: [
        { now: ['1000 people'], say: 'Do not use formulas. Think of 1000 people.' },
        { now: ['10 ill', '990 healthy'], tag: { '10 ill': '1%', '990 healthy': '99%' }, say: 'The illness is rare: only 10 are ill.' },
        { good: ['9 positive'], wait: ['89 positive'], off: ['1 negative', '901 negative'], tag: { '9 positive': '90% of 10', '89 positive': '9% of 990' }, say: 'Most positive tests come from healthy people.' },
        { good: ['10 ill', '9 positive'], bad: ['990 healthy', '89 positive'], off: ['1 negative', '901 negative'], tag: { '9 positive': 'really ill', '89 positive': 'false alarm', '1000 people': '9 of 98 = 9%' }, say: '98 are positive, only 9 are ill: 9 of 98 is 9%.' },
      ],
    },
    code: 'ill = 0.01\nfinds = 0.90          # positive when ill\nfalse_alarm = 0.09    # positive when healthy\n\npositive = finds * ill + false_alarm * (1 - ill)    # 0.0981\nround(finds * ill / positive, 3)                    # 0.092', lang: 'python',
    trap: 'Most people say 90%. They forget how rare the illness is. This is called the base rate. A second, separate test that is also positive makes it about 50%.',
    points: [['About 9 percent', '\\b9 ?(percent|%|of 98)|9\\.2|nine percent|about (9|ten|10)|0\\.09'], ['Most positives are healthy people', '89|healthy|false (alarm|positive)'], ['It starts with how rare the illness is', 'rare|base rate|prior|1 ?(percent|%)|only 10|10 are ill']],
    src: NIST + 'apr/section1/apr1a.htm',
  },
  {
    id: 'ds-simpson', level: 3,
    q: "What is Simpson's paradox?",
    a: 'A result that is true in every group can turn around when you put the groups together. Page A sells better on phones and better on laptops, but worse in total, because A got mostly phone visitors, who buy less. So I compare inside the groups before I believe a total.',
    pic: live((() => { const g = (t, a, b, v, na, nb) => `<div${V(v)}><b class="cap">${t}</b><div class="pair"><span class="b" style="--h:${a}">${a}%</span><span class="w" style="--h:${b}">${b}%</span></div><span class="sub">${na}<br>${nb}</span></div>`; return `<div class="three">${g('Phones', 20, 15, 0, 'A: 800 people', 'B: 200 people')}${g('Laptops', 60, 50, 2, 'A: 200 people', 'B: 800 people')}${g('Total', 28, 43, 3, 'A: 1000 people', 'B: 1000 people')}</div><div class="two" style="margin-top:12px">${key('b', 'Page A', 'wins in both groups')}${key('w', 'Page B', 'wins only in the total', 3)}</div>`; })(), '.pair{display:flex;align-items:flex-end;gap:6px;height:100px;border-bottom:2px solid var(--ink-3)}.pair span{flex:1;height:calc(var(--h)*1.35px);min-height:22px;background:var(--t);color:var(--live-paper);border-radius:4px 4px 0 0;font-weight:700;font-size:14px;text-align:center;padding-top:2px}.key b{font-size:14px}', [
      ['Phones', 'On phones, page A sells better: 20% and 15%.'], ['Laptops', 'On laptops, page A sells better too.'], ['Total', 'In total B looks better: B got most of the laptop visitors.']]),
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "page": ["A", "A", "B", "B"],\n    "device": ["phone", "laptop", "phone", "laptop"],\n    "people": [800, 200, 200, 800], "orders": [160, 120, 30, 400]})\ndf["rate"] = df["orders"] / df["people"]   # A wins in both\nt = df.groupby("page")[["people", "orders"]].sum()\n(t["orders"] / t["people"]).tolist()       # [0.28, 0.43]: B wins', lang: 'python',
    trap: 'Do not say "the groups are always right". Ask why the groups have different sizes. In a good A/B test, chance makes the mix the same on both sides.',
    points: [['Groups say one thing, the total another', 'turn around|revers|opposite|disappear|every group|each group'], ['Because the groups have different sizes', 'mostly|size|mix|unequal|proportion|weight|got|confound|mainly|severe cases|third (factor|variable)|hidden (factor|variable)|imbalanc|uneven'], ['Compare inside the groups', 'inside|within|segment|by group|split|break']],
    src: G + 'guides/good-data-analysis',
  },
  {
    id: 'ds-sample-size', level: 3,
    q: 'How do you decide how many people an A/B test needs?',
    a: 'I need four things: the rate today, the smallest change that matters to us, the limit for false alarms, usually 5 percent, and the power, usually 80 percent. Power is the chance to find a real change. Half the change needs about four times more people.',
    pic: live(`<div class="two">${S('400 people each', overlap(400), 'A and B lie on top of each other. You cannot tell.')}${S('3,840 people each', overlap(3840), 'Two clear hills. Now you can see it.', 2)}</div><div style="margin-top:14px" data-v="3">${table(['Change to find', 'People in each group'], [['10% → 15%', 'g:about 700'], ['10% → 12%', 'w:about 3,800'], ['10% → 11%', 'r:about 14,700']])}<span class="sub">Rate today 10%, false alarms 5%, power 80%</span></div>`, 'svg{max-width:250px}', [
      ['Too few', 'Orders: A 10%, B 12%. With 400 people luck is too big.'], ['Enough', 'The change is the same. More people make the hills narrow.'], ['Rule', 'Four things decide: rate today, smallest change, 5% limit, 80% power.']]),
    code: 'from scipy.stats import norm\n\ndef people_needed(a, b, alpha=0.05, power=0.80):\n    z = norm.ppf(1 - alpha / 2) + norm.ppf(power)     # 1.96 + 0.84\n    return z**2 * (a * (1 - a) + b * (1 - b)) / (a - b)**2\n\nround(people_needed(0.10, 0.15))     # 683\nround(people_needed(0.10, 0.12))     # 3838\nround(people_needed(0.10, 0.11))     # 14748', lang: 'python',
    trap: 'Also run the test for whole weeks, even when you have enough people after two days. Monday visitors are different from Saturday visitors.',
    points: [['The smallest change that matters', 'smallest|minimum|\\bmde\\b|effect size|change'], ['The rate today', 'rate today|baseline|current rate|today|current|existing rate|conversion rate'], ['Limit for false alarms, 5%', '5 ?(percent|%)|0\\.05|alpha|significance|false alarm'], ['Power, 80%', 'power|80']],
    src: NIST + 'prc/section2/prc222.htm',
  },
  {
    id: 'ds-leakage-prep', level: 3,
    q: 'How can cleaning the data cause data leakage?',
    a: 'Leakage means that the training data knows something about the test data. It happens when I calculate a mean or a scale from all rows, and split later. So I split first, learn the numbers from the training part only, and use them on both parts. A pipeline does this for me.',
    pic: live(`<div class="keys" style="gap:16px"><div class="r"><b class="cap">Wrong: mean first, split later</b><div class="lk"><span>10</span><span>12</span><span>14</span><span>12</span><span class="te">50</span></div><div class="br5"><u style="grid-column:1/6"></u></div><b class="res">mean = 19.6</b><span class="sub">The test value 50 is already inside.</span></div><div class="g" data-v="2"><b class="cap">Right: split first</b><div class="lk"><span>10</span><span>12</span><span>14</span><span>12</span><span class="te">50</span></div><div class="br5"><u style="grid-column:1/5"></u></div><b class="res">mean = 12</b><span class="sub">Only the training part. Use 12 for the test part too.</span></div><div class="two" data-v="3">${key('n', 'Solid: training')}${key('w', 'Dashed: test, must stay unknown')}</div></div>`, '.s{max-width:470px;margin:0 auto}.lk,.br5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.lk span{border:2px solid var(--ink-3);border-radius:5px;text-align:center;font:700 15px/1 var(--mono);padding:8px 0}.lk .te{border:2px dashed var(--wait);color:var(--wait);margin-left:6px}.br5 u{height:8px;border:solid var(--t);border-width:0 2.5px 2.5px;margin-top:4px}.res{color:var(--t);font-size:16px}.res+.sub{display:inline;margin-left:10px}', [
      ['Wrong', 'The mean of all five rows has seen the test value.'], ['Right', 'Split first. The mean comes from the training part only.'], ['Rule', 'Split first. Learn from training only, then use it on both.']]),
    code: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\nX = np.arange(20.0).reshape(-1, 1)\ntrain, test = train_test_split(X, test_size=0.2, random_state=0)\nscaler = StandardScaler().fit(train)     # learns from train only\ntrain2 = scaler.transform(train)\ntest2 = scaler.transform(test)           # never fit on test', lang: 'python',
    trap: 'For data with a time, do not split by chance. Train on the past and test on the later part. A random split shows the model the future.',
    points: [['Training knows something about the test data', 'knows|information|seen|leaks?|test (data|set)'], ['Mean or scale from all rows is the mistake', 'all (rows|data|the data)|whole|mean|scale|before (the )?split'], ['Split first', 'split first|first split|split (the data )?before|split'], ['Learn from the training part only', 'training (part|data|set) only|only.*training|pipeline']],
    src: 'https://scikit-learn.org/stable/common_pitfalls.html',
  },
  {
    id: 'ds-eigen', level: 3,
    q: 'What are eigenvectors and eigenvalues? Where are they used in data science?',
    a: 'A matrix moves vectors: it can turn and stretch them. An eigenvector is a special direction that does not turn. It only gets longer or shorter, or flips, when the eigenvalue is negative. The eigenvalue says how much. In PCA, the eigenvectors of the covariance matrix are the directions where the data is most spread out.',
    pic: live(`<div class="side"><div>${svg(240, 180, path('M6 118H234M110 176V4', 'ax') + arrow(1, 0, 'n da') + arrow(2, 1, 'r', 2) + arrow(3, 3, 'g', 3) + arrow(1, 1, 'n', 3) + arrow(1, -1, 'b', 4) + txt(178, 82, 'turns', 'r', 2) + txt(198, 20, '× 3', 'en g', 3) + txt(148, 158, '× 1', 'b', 4))}</div><div class="keys kk">${key('r', 'Other vector', '(1, 0) becomes (2, 1): it turns', 2)}${key('g', 'Eigenvector (1, 1)', 'becomes (3, 3). Eigenvalue 3', 3)}${key('b', 'Eigenvector (1, −1)', 'stays (1, −1). Eigenvalue 1', 4)}</div></div>`, 'svg{max-width:330px;margin:0 auto}', [
      ['A vector', 'Multiply this vector by the matrix [[2, 1], [1, 2]].'], ['Turned', 'The new vector has another direction. Not special.'], ['× 3', 'This one keeps its direction and is 3 times longer.'], ['× 1', 'Eigenvectors keep their direction. The eigenvalue is the stretch.']]),
    code: 'import numpy as np\n\nA = np.array([[2, 1], [1, 2]])\nA @ np.array([1, 0])            # [2, 1]: turned\nA @ np.array([1, 1])            # [3, 3]: 3 times longer\n\nvalues, vectors = np.linalg.eigh(A)      # for symmetric matrices\nvalues.round(2).tolist()        # [1.0, 3.0]\nvectors[:, 1].round(2)          # one column is one eigenvector', lang: 'python',
    trap: 'In NumPy each column of the result is one eigenvector, not each row. And for PCA, the biggest eigenvalue belongs to the most important direction.',
    points: [['A direction that does not turn', 'not (turn|change|rotate)|same direction|direction (stays|does)|keeps'], ['The eigenvalue is how much it stretches', 'longer|stretch|scale|how much|factor'], ['Used in PCA', '\\bpca\\b|principal|spread out|variance|pagerank']],
    src: 'https://numpy.org/doc/stable/reference/generated/numpy.linalg.eig.html',
  },
  {
    id: 'ds-copy', level: 3,
    q: 'What is copy-on-write in pandas 3, and what happened to SettingWithCopyWarning?',
    a: 'In pandas 3, everything you take from a DataFrame behaves like a copy. If you change it, the old DataFrame does not change. The real copy is made only when you write, so it is still fast. Chained assignment never works now. Use one step with loc. The old warning is gone.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'What changes', 'df: price'], code: "p = df['price']\np[0] = 0\ndf['price'][0] = 0\ndf.loc[0, 'price'] = 0",
      steps: [
        { line: 1, put: [['p = one column'], ['nothing yet'], ['50, 90, 25']], say: 'p and df share the memory. No copy yet.' },
        { line: 2, put: [['p = one column', 'p[0] = 0'], ['p gets its own copy'], ['50, 90, 25']], say: 'Now you write, so p gets its own copy. df is safe.' },
        { line: 3, put: [['p = one column', 'p[0] = 0', '!df[ ][ ] = 0'], ['p gets its own copy', '!a copy, then lost'], ['50, 90, 25']], say: 'Two steps: you change a copy. df stays the same.' },
        { line: 4, put: [['p = one column', 'p[0] = 0', '!df[ ][ ] = 0', '+df.loc[ , ] = 0'], ['p gets its own copy', '!a copy, then lost', '+df itself'], ['+0, 90, 25']], say: 'One step with loc: this is the way to change df.' },
      ],
    },
    code: 'import pandas as pd\n\ndf = pd.DataFrame({"price": [50, 90, 25]})\np = df["price"]\np[0] = 0\ndf["price"].tolist()          # [50, 90, 25]: df is safe\n\ndf.loc[0, "price"] = 0\ndf["price"].tolist()          # [0, 90, 25]\ndf.loc[df["price"] > 80, "price"] = 80     # with a condition', lang: 'python',
    trap: 'For df["price"][0] = 0, pandas 3 shows a new warning, ChainedAssignmentError, and df stays the same. Older code often has .copy() only to stop the old warning. In pandas 3 you do not need it.',
    points: [['Everything you take behaves like a copy', 'like a copy|as a copy|is a copy|behaves|not change'], ['The real copy is made when you write', 'when (you|i|we) (write|change|modify)|lazy|only when'], ['Chained assignment does not work', 'chain|two steps'], ['Use loc in one step', '\\bloc\\b']],
    src: PD + 'user_guide/copy_on_write.html',
  },
  {
    id: 'ds-big-file', level: 3,
    q: 'A CSV file is bigger than your memory. What do you do?',
    a: 'I read only the columns I need, and use smaller types, such as category for text that repeats. If it is still too big, I read it in chunks, and keep only the sum of each chunk. For regular work I save it as Parquet, or let a database do the grouping.',
    pic: live(bars([['Read everything', 154, 'r', 0, '154 MB'], ['Only 3 columns: <code>usecols</code>', 74, 'w', 2, '74 MB'], ['Small types: <code>dtype</code>', 6, 'b', 3, '6 MB'], ['One of 10 parts: <code>chunksize</code>', 0.6, 'g', 4, '0.6 MB']], 154) + '<span class="sub" style="margin-top:12px">Memory for one test file with 1 million rows and 5 columns.</span>', BARS + '.br b{font-size:17px}.br i{height:16px}', [
      ['Everything', 'All columns with normal types: 154 MB.'], ['usecols', 'Leave out the columns you do not need.'], ['dtype', 'City names as category, small whole numbers as int8.'], ['chunksize', 'Fewer columns, smaller types, then one part at a time.']]),
    code: 'import io\nimport pandas as pd\n\nfile = io.StringIO("city,sales,note\\nKtm,10,a\\nPkr,5,b\\nKtm,20,c")\nparts = pd.read_csv(file, usecols=["city", "sales"],\n                    dtype={"sales": "int32"}, chunksize=2)\ntotal = pd.Series(dtype="int64")\nfor part in parts:\n    s = part.groupby("city")["sales"].sum()\n    total = total.add(s, fill_value=0)\ntotal.astype(int).to_dict()       # {\'Ktm\': 30, \'Pkr\': 5}', lang: 'python',
    trap: 'You can add sums and counts of chunks. You cannot take the mean of the means, and you cannot get the median this way. Keep the sum and the count, and divide at the end.',
    points: [['Only the columns you need', 'only the columns|usecols|columns (i|you) need|fewer columns'], ['Smaller types', 'smaller types?|category|dtype|int8|float32|data types'], ['Read in chunks', 'chunk|part(s)? by part|batch|piece'], ['Parquet or a database', 'parquet|database|\\bsql\\b|dask|polars|duckdb|spark']],
    src: PD + 'user_guide/scale.html',
  },
  {
    id: 'ds-warehouse', level: 3,
    q: 'What is a data warehouse? Why not use the normal database for reports?',
    a: 'The normal database is made for many small reads and writes, such as one order. A warehouse is made for big questions over years of data from many systems. If I run big reports on the live database, the app gets slow. Tables often form a star: one table of events, with tables around it.',
    pic: {
      kind: 'compare', heads: ['App database', 'Data warehouse'],
      rows: [['Made for', 'one order, now', 'questions over years'], ['One query reads', 'a few rows', 'millions of rows'], ['Data from', 'one app', 'many systems'], ['Storage is often', 'by row', 'by column'], ['Tables', 'many, no repeats', 'star: facts and details'], ['Example', 'save order 501', 'sales by city, 5 years']],
      say: ['One serves the app. The other serves the questions.', 'A report reads very many rows. That would slow the app.', 'The warehouse puts shop, payment and support data together.', 'Reading one column of a million rows is then fast.', 'A star: sales in the middle, date, shop and product around it.', 'App: small and quick. Warehouse: big questions.'],
    },
    code: "-- a star: one fact table, details around it\nSELECT d.year, s.city, SUM(f.amount) AS sales\nFROM fact_sales f\nJOIN dim_date d ON d.date_id = f.date_id\nJOIN dim_shop s ON s.shop_id = f.shop_id\nGROUP BY d.year, s.city\nORDER BY d.year, sales DESC;", lang: 'sql',
    trap: 'A data lake is different: it keeps raw files of every kind, also pictures and logs. A warehouse keeps clean tables.',
    points: [['Made for big questions and reports', 'report|big question|analy|years|history'], ['From many systems', 'many (systems|sources)|different (systems|sources)|one place'], ['Reports would slow the app', 'slow|load on|performance|separate'], ['Star: facts and details', 'star|fact|dimension|modell?ed for|snowflake|columnar|\\bschema']],
    src: 'https://learn.microsoft.com/en-us/power-bi/guidance/star-schema',
  },
  {
    id: 'ds-sales-fell', level: 3,
    q: 'Sales fell 20% last month. How do you find out why?',
    a: 'First I check that it is real: complete data, and the same month last year. Then I split sales into parts: visitors, times the share that buys, times the money per order. I find the part that fell, and split it again by device, city or product. Last, I look for a cause.',
    pic: {
      kind: 'tree', tree: 'Sales(Visitors,Share that buys(Android,iPhone,Laptop),Money per order)',
      steps: [
        { bad: ['Sales'], tag: { Sales: '−20%' }, say: 'Is it real? Check for missing data and the season.' },
        { bad: ['Sales'], now: ['Visitors', 'Share that buys', 'Money per order'], tag: { Sales: '−20%' }, say: 'Sales = visitors × share that buys × money per order.' },
        { bad: ['Sales', 'Share that buys'], off: ['Visitors', 'Money per order'], tag: { Sales: '−20%', Visitors: '0%', 'Share that buys': '−20%', 'Money per order': '0%' }, say: 'Only one part fell. Follow that part.' },
        { bad: ['Sales', 'Share that buys', 'Android'], off: ['Visitors', 'Money per order', 'iPhone', 'Laptop'], tag: { Sales: '−20%', Visitors: '0%', 'Share that buys': '−20%', 'Money per order': '0%', Android: '−40%', iPhone: '0%', Laptop: '0%' }, say: 'Follow the red path: Android. The last app update broke the payment.' },
      ],
    },
    code: "SELECT month, device,\n       COUNT(DISTINCT visitor_id) AS visitors,\n       COUNT(order_id) AS orders,\n       ROUND(100.0 * COUNT(order_id)\n             / COUNT(DISTINCT visitor_id), 1) AS buy_percent\nFROM visits\nLEFT JOIN orders USING (visit_id)\nWHERE month IN ('2026-10', '2026-11')\nGROUP BY month, device\nORDER BY device, month;", lang: 'sql',
    trap: 'Do not start with guesses such as "maybe a competitor". Ask first: compared with what, since which day, everywhere or in one place?',
    points: [['Check that it is real', '\\breal\\b|complete|data (error|problem|quality|issue)|correct|season|last year|verify'], ['Split into parts', 'split|break|parts|visitors|traffic|conversion|funnel|decompos'], ['By device, city, product', 'device|city|region|product|segment|channel'], ['Then look for the cause', 'cause|reason|\\bwhy\\b|what changed|update|hypothes|(changes?|problems?) like|root|price|stock|website|competitor|campaign']],
    src: G + 'guides/good-data-analysis',
  },
];
