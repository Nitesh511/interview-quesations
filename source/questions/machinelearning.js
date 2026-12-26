// Machine learning questions, basic to hard. Checked with scikit-learn 1.10 and PyTorch 2.16 docs (December 2026).

// ---------- shared style and small drawing helpers of the live pictures ----------
// The plots are inline SVG. Circles are one class, squares the other, so the picture also works without colour.
const S = `
:host{--g:var(--good,#0b6b3b);--r:var(--bad,#b8232b);--b:var(--now,#1857cc);--w:var(--wait,#7d4b00);--bg:var(--live-paper,Canvas);--m:var(--mono,ui-monospace,Consolas,Menlo,monospace);--l:color-mix(in srgb,currentColor 34%,transparent);--f:color-mix(in srgb,currentColor 9%,transparent)}
*,::before,::after{box-sizing:border-box}
.s{container:stage/inline-size;width:100%;font-weight:500;font-size:14px;line-height:1.35;text-align:left}
.s b{font-weight:700}
.gal{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:12px}
.p{border:2px solid var(--t,var(--l));border-radius:10px;padding:8px 10px;min-width:0;transition:opacity .25s}
.p>.k{display:block;font-size:15px;line-height:1.3;color:var(--t,currentColor)}
.s .note{display:block;margin:0;font-size:13.5px;line-height:1.35;color:inherit}
.ok{--t:var(--g)}.no{--t:var(--r)}.nw{--t:var(--b)}.wt{--t:var(--w)}
.duo{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:20px;align-items:center}
.side{display:grid;gap:8px}
.f{border-left:4px solid var(--t,var(--l));padding:2px 0 2px 10px;transition:opacity .25s}.f>b:first-child{display:block;font-size:15px;color:var(--t,currentColor)}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.ch{border:2px solid var(--t,var(--l));background:color-mix(in srgb,var(--t,currentColor) 12%,var(--bg));border-radius:7px;padding:4px 9px;line-height:1.3}
.ch:not(.ok,.no,.nw,.wt){--t:var(--l)}
.ar{font-weight:700}
.pl{display:block;width:100%;height:auto;overflow:visible;margin:4px 0}
.pl text{font-size:14px;font-weight:600;fill:currentColor;stroke:none}
.pl .sm{font-size:12.5px}
.ax{fill:none;stroke:var(--l);stroke-width:2}
.ln{fill:none;stroke:currentColor;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round}
.da{stroke-dasharray:6 6}
.cb{stroke:var(--b)}.cg{stroke:var(--g)}.cr{stroke:var(--r)}.cw{stroke:var(--w)}.cl{stroke:var(--l)}
.pl .tb{fill:var(--b)}.pl .tg{fill:var(--g)}.pl .tr{fill:var(--r)}.pl .tw{fill:var(--w)}
.A{fill:var(--b)}.B{fill:var(--bg);stroke:currentColor;stroke-width:2.5}.N{fill:var(--l)}
.G{fill:var(--g)}.R{fill:var(--r)}.H{fill:var(--bg);stroke:var(--g);stroke-width:3}.J{fill:var(--bg);stroke:var(--r);stroke-width:3}
.ba{fill:color-mix(in srgb,var(--b) 16%,transparent)}.bg{fill:color-mix(in srgb,var(--g) 16%,transparent)}.br{fill:color-mix(in srgb,var(--r) 16%,transparent)}.bn{fill:var(--f)}
.thin{stroke-width:2.5}.wh{fill:var(--bg);stroke-width:2.5}
[class*=z]{transition:opacity .3s}
@container stage (max-width:460px){.gal{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px}.p{padding:7px 8px}.s .note{font-size:13px}.duo{grid-template-columns:minmax(0,1fr);gap:12px}
.gal.one .pl text{font-size:19px}.gal.one .pl .sm{font-size:16px}
.gal.one>.p{display:grid;grid-template-columns:minmax(0,46%) minmax(0,1fr);gap:0 12px;align-content:center}.gal.one>.p>.k{grid-column:2;grid-row:1;align-self:end}.gal.one>.p>.note{grid-column:2;grid-row:2}.gal.one>.p>.pl{grid-column:1;grid-row:1/3;align-self:center}}`;
const num = n => Math.round(n * 10) / 10;
const svg = (w, h, name, inside) => `<svg class="pl" viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${inside}</svg>`;
const axes = (w, h) => `<path class="ax" d="M5 5V${h - 5}H${w - 4}"/>`;
const line = (pts, c = '') => `<path class="ln ${c}" d="M${pts.map(p => p.map(num).join(' ')).join('L')}"/>`;
const curve = (f, a, b, c = '', n = 48) => line(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; }), c);
const dots = (pts, c = 'A', r = 6) => pts.map(([x, y]) => `<circle class="${c}" cx="${num(x)}" cy="${num(y)}" r="${r}"/>`).join('');
const squares = (pts, c = 'B', r = 5.5) => pts.map(([x, y]) => `<rect class="${c}" x="${num(x - r)}" y="${num(y - r)}" width="${2 * r}" height="${2 * r}"/>`).join('');
const box = (x, y, w, h, c) => `<rect class="${c}" x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}"/>`;
const t = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const g = (c, inside) => `<g class="${c}">${inside}</g>`;                          // z2 = this part appears in step 2
const part = ([title, inside, note, tone = '']) => `<section class="p ${tone}"><b class="k">${title}</b>${inside}<span class="note">${note}</span></section>`;
// one = on a narrow screen: one part in each row, with the plot on the left
const gal = (cols, narrow, items, after = '') => `<div class="s"><div class="gal${narrow === 1 ? ' one' : ''}" style="--c:${cols};--n:${narrow}">${items.map(part).join('')}</div>${after}</div>`;
const facts = items => `<div class="side">${items.map(([title, text, tone = ''], i) => `<div class="f ${tone} z${i + 1}"><b>${title}</b>${text}</div>`).join('')}</div>`;
const duo = (plot, items) => `<div class="s"><div class="duo">${plot}${facts(items)}</div></div>`;
const upTo = n => `.p:nth-child(n+${n + 1}){opacity:.18}`;                          // parts 1 to n are shown, the rest is faint
const z = (n, faint = .12) => [1, 2, 3, 4, 5, 6].filter(i => i > n).map(i => '.z' + i).join() + `{opacity:${faint}}`;
const live = (html, css, options) => ({ kind: 'live', html, css: S + css, options: options.map(([name, css, say]) => ({ name, css, say })) });

// ---------- numbers for the plots, worked out here so that every picture is true ----------
const fit = pts => { // the best straight line: smallest sum of squared errors
  const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  const w = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0); return x => my + w * (x - mx);
};
const through = (pts, x) => { // a curve that goes through every point (Lagrange)
  return pts.reduce((s, [a, b], i) => s + b * pts.reduce((m, [c], j) => i === j ? m : m * (x - c) / (a - c), 1), 0);
};
// overfitting: seven training points around a hill, and two new points
const HILL = x => 104 - 82 * Math.sin((x - 10) / 180 * Math.PI) ** 1.15, TRAIN = [16, 40, 70, 100, 130, 160, 184].map((x, i) => [x, HILL(x) + [2, -12, 12, -9, 11, -13, 2][i]]), NEW = [[55, HILL(55)], [172, HILL(172) + 2]];
const three = [fit(TRAIN), HILL, x => through(TRAIN, x)].map((f, i) => svg(200, 124, ['A straight line misses the points', 'A smooth curve follows the points', 'A wild curve hits every training point'][i],
  axes(200, 124) + curve(f, 14, 186, ['cr', 'cg', 'cr'][i]) + dots(TRAIN, 'A', 5.5) + g('z4', NEW.map(([x, y]) => `<path class="ln ${i === 1 ? 'cg' : 'cr'}" style="stroke-width:2.5" d="M${x} ${num(y)}V${num(f(x))}"/>`).join('') + squares(NEW, i === 1 ? 'H' : 'J', 5.5))));
// gradient descent on the curve x * x
const bowl = x => 12 + 100 * x * x, walk = (start, k, n) => Array.from({ length: n }, (_, i) => start * k ** i).map(x => [100 + 88 * x, bowl(x)]);
const descent = (name, pts, c) => svg(200, 128, name, axes(200, 128) + `<g transform="translate(0,124) scale(1,-1)">${curve(x => bowl((x - 100) / 88), 8, 192, 'cl')}${line(pts, c + ' thin')}${dots(pts, c === 'cg' ? 'G' : 'R', 5.5)}</g>`);
const SIG = x => 1 / (1 + Math.exp(-x));
// k-NN: the same new point, 3 neighbours or 7
const KA = [[88, 52], [112, 82], [40, 24], [60, 100], [22, 62]], KB = [[118, 48], [142, 84], [74, 28], [142, 42], [176, 60], [160, 98], [186, 24]], KQ = [100, 64];
const near = k => { const all = [...KA.map(p => [...p, 'A']), ...KB.map(p => [...p, 'B'])].map(p => [...p, Math.hypot(p[0] - KQ[0], p[1] - KQ[1])]).sort((a, b) => a[3] - b[3]).slice(0, k); return { r: all[k - 1][3] + 8, a: all.filter(p => p[2] === 'A').length }; };
const neighbours = k => { const { r } = near(k); return svg(200, 128, `The ${k} nearest neighbours`, `<circle class="ba ln cb da" style="stroke-width:2" cx="${KQ[0]}" cy="${KQ[1]}" r="${num(r)}"/>` + dots(KA) + squares(KB) + `<circle class="B" cx="100" cy="64" r="11"/>` + t(100, 69, '?')); };

// k-means: one round gives each point to the nearest centre, then moves each centre to the middle of its points
const KP = [[34, 36], [58, 26], [66, 52], [32, 68], [58, 84], [126, 34], [146, 56], [168, 30], [136, 88], [164, 94], [178, 64]];
const group = cs => KP.map(p => cs.map(c => Math.hypot(p[0] - c[0], p[1] - c[1])).reduce((m, d, i, a) => d < a[m] ? i : m, 0));
const middle = who => [0, 1].map(i => { const q = KP.filter((_, j) => who[j] === i); return [0, 1].map(d => q.reduce((s, p) => s + p[d], 0) / q.length); });
const START = [[60, 108], [112, 104]], G1 = group(START), C2 = middle(G1); let CE = C2, GE = group(C2); for (let i = 0; i < 9; i++) { CE = middle(GE); GE = group(CE); }
const star = ([x, y], c) => `<path class="ln ${c}" style="stroke-width:5" d="M${num(x - 7)} ${num(y - 7)}l14 14m0 -14l-14 14"/>`;
const kplot = (name, who, cs, old) => svg(200, 122, name, axes(200, 122) + (who ? dots(KP.filter((_, i) => who[i] === 0)) + squares(KP.filter((_, i) => who[i] === 1)) : dots(KP, 'N')) + (old ? cs.map((c, i) => line([old[i], c], 'cw da')).join('') : '') + star(cs[0], 'cb') + star(cs[1], 'cz'));
// gradient boosting with trees of one question; each new tree learns the errors that are left
const GX = Array.from({ length: 12 }, (_, i) => 18 + i * 15), GY = GX.map((x, i) => 62 + 36 * Math.sin(x / 26) + [6, -7, 4, -5, 7, -4, 5, -7, 4, -5, 6, -4][i]);
const boost = rounds => { let f = GX.map(() => 62); const grid = Array.from({ length: 173 }, (_, i) => 13 + i), out = grid.map(() => 62); for (let r = 0; r < rounds; r++) { const e = GY.map((y, i) => y - f[i]); let best; for (let k = 1; k < 12; k++) { const a = e.slice(0, k), b = e.slice(k), m = v => v.reduce((s, x) => s + x, 0) / v.length, l = m(a), q = m(b), sse = a.reduce((s, x) => s + (x - l) ** 2, 0) + b.reduce((s, x) => s + (x - q) ** 2, 0); if (!best || sse < best.sse) best = { sse, at: (GX[k - 1] + GX[k]) / 2, l, q }; } f = f.map((v, i) => v + .5 * (GX[i] < best.at ? best.l : best.q)); grid.forEach((x, i) => out[i] += .5 * (x < best.at ? best.l : best.q)); } return line(grid.map((x, i) => [x, out[i]]), 'cg'); };
// three optimizers on the same long valley: loss = (x * x + 14 * y * y) / 2
const valley = (name, step) => { let x = -1, y = .62; const p = [[x, y]], m = {}; for (let i = 1; i <= 16; i++) { [x, y] = step(x, y, x, 14 * y, m, i); p.push([x, y]); } const at = ([a, b]) => [148 + a * 130, 64 + b * 62];
  return svg(200, 128, name, [1.1, .8, .5, .22].map(k => `<ellipse class="ax" style="stroke-width:1.5" cx="148" cy="64" rx="${num(130 * k)}" ry="${num(130 * k / 2.6)}"/>`).join('') + line(p.map(at), 'cb thin') + dots(p.map(at), 'A', 3.5) + star([148, 64], 'cg')).replace('class="pl"', 'class="pl" style="overflow:hidden"'); };
const PN = [[24, 108], [48, 84], [62, 96], [84, 70], [100, 78], [116, 52], [138, 58], [156, 34], [176, 30]];
// PCA of the points above: the direction with the largest spread
const PC = (() => { const n = PN.length, m = [0, 1].map(d => PN.reduce((s, p) => s + p[d], 0) / n), c = (i, j) => PN.reduce((s, p) => s + (p[i] - m[i]) * (p[j] - m[j]), 0) / n, a = c(0, 0), b = c(0, 1), d = c(1, 1), L = (a + d) / 2 + Math.hypot((a - d) / 2, b), v = [b, L - a], h = Math.hypot(...v), u = [v[0] / h, v[1] / h]; return { m, u, keep: L / (a + d), to: (k, w = u) => [m[0] + w[0] * k, m[1] + w[1] * k], pr: p => (p[0] - m[0]) * u[0] + (p[1] - m[1]) * u[1] }; })();

// mails: S in a square is spam, a circle is a normal mail. The colour says if the model was right
const mail = ([x, y], c, r = 13) => `<rect class="ln ${c} wh" x="${num(x - r)}" y="${num(y - r)}" width="${2 * r}" height="${2 * r}" rx="4"/>` + t(num(x), num(y + 5), 'S', { cg: 'tg', cr: 'tr' }[c] || '');
const okay = ([x, y], c, r = 12) => `<circle class="ln ${c} wh" cx="${num(x)}" cy="${num(y)}" r="${r}"/>`;
const spams = (p, hit) => p.map((q, i) => mail(q, hit[i] ? 'cg' : 'cr', 10)).join(''), okays = (p, hit) => p.map((q, i) => okay(q, hit[i] ? 'cr' : '', 9)).join('');

module.exports = [
  // ---------- 1 basic ----------
  {
    id: 'ml-what-is-ml', level: 1,
    q: 'What is machine learning, and how is it different from normal programming?',
    a: 'In a normal program, I write the rules. In machine learning, I give the computer examples, with the data and the right answers, and it finds the rules itself. The result is a model. The model then gives an answer for new data that it has never seen.',
    pic: live(`<div class="s"><div class="tw"><section class="p z1"><b class="k">Normal program</b><div class="row"><span class="ch">Data</span>+<span class="ch nw">Rules, by you</span><i class="ar">→</i><span class="ch">Answers</span></div><span class="note">if "win money" in mail: spam</span></section><section class="p z2 ok"><b class="k">Machine learning: training</b><div class="row"><span class="ch">Data</span>+<span class="ch">Answers</span><i class="ar">→</i><span class="ch ok"><b>Model</b> = the rules</span></div><span class="note">10,000 mails, each marked spam or not spam</span></section><section class="p z3 ok"><b class="k">Machine learning: prediction</b><div class="row"><span class="ch">New mail</span><i class="ar">→</i><span class="ch ok"><b>Model</b></span><i class="ar">→</i><span class="ch">"spam", 97% sure</span></div></section></div></div>`,
      `.tw{display:grid;gap:10px}.tw .row{margin:6px 0}.ar{font-style:normal}`,
      [['You write rules', z(1), 'A normal program: you write every rule by hand.'], ['It learns rules', z(2), 'Machine learning: give data and right answers, get the rules.'], ['It predicts', z(3), 'The rules are called a model. It answers for new data.']]),
    code: `from sklearn.tree import DecisionTreeClassifier

# hours of study, hours of sleep  ->  passed the exam?
X = [[1, 5], [2, 8], [6, 7], [8, 6]]
y = ["no", "no", "yes", "yes"]

model = DecisionTreeClassifier(random_state=0)
model.fit(X, y)                  # finds the rule
print(model.predict([[7, 7]]))   # ['yes']`, lang: 'python',
    trap: 'Do not say that ML is always better. If a simple rule works, such as "price above 0", write the rule. ML needs good data, and it is never 100% right.',
    points: [['Normal program: a person writes the rules', '(write|writ|code|program|give|defin)\\w*.{0,30}(rule|logic|instruction)|(rule|logic).{0,30}(written|by hand|hard.?coded|explicit)|explicit'], ['ML learns the rules from data', 'finds? the (rule|pattern)|learn\\w*.{0,40}(data|example|pattern|rule|experience)|from (data|example|experience)|pattern'], ['The model works on new data', 'new (data|example|input|case|mail)|never seen|unseen|predict|generali[sz]']],
    src: 'https://developers.google.com/machine-learning/intro-to-ml/what-is-ml',
  },
  {
    id: 'ml-types', level: 1,
    q: 'What are the main types of machine learning?',
    a: 'Supervised learning has the right answers, called labels: for example, mails marked as spam. Unsupervised learning has no labels, and finds groups by itself, for example groups of customers. In reinforcement learning, an agent tries actions and learns from rewards, for example in a game.',
    pic: live(gal(3, 1, [
      ['Supervised', svg(190, 124, 'Two known classes with a border', dots([[30, 32], [52, 62], [70, 28], [34, 92], [84, 58]]) + squares([[116, 74], [142, 40], [158, 88], [126, 108], [172, 56]]) + g('zz', line([[112, 8], [84, 118]], 'cg'))), 'Data <b>with labels</b>. Learns the border. Example: spam or not.'],
      ['Unsupervised', svg(190, 124, 'Points without labels in two groups', dots([[34, 40], [54, 28], [60, 54], [40, 62], [128, 76], [150, 64], [152, 94], [130, 100]], 'N') + `<ellipse class="ln cg da" cx="47" cy="46" rx="34" ry="35"/><ellipse class="ln cg da" cx="140" cy="84" rx="34" ry="35"/>`), '<b>No labels</b>. Finds groups. Example: kinds of customers.'],
      ['Reinforcement', svg(190, 124, 'A path through a field to a reward', [0, 1, 2, 3].map(x => [0, 1, 2].map(y => box(17 + x * 40, 3 + y * 40, 36, 36, x === 1 && y === 1 ? 'br' : x === 3 && y === 0 ? 'bg' : 'bn')).join('')).join('') + t(155, 27, '+1', 'tg') + t(75, 67, '−1', 'tr') + line([[35, 101], [115, 101], [115, 21], [130, 21]], 'cg') + dots([[35, 101]], 'A', 8)), 'Tries actions, gets a <b>reward</b>. Example: a game, a robot.'],
    ]), '', [['Supervised', upTo(1), 'Supervised: every example has the right answer.'], ['Unsupervised', upTo(2), 'Unsupervised: no answers. The model finds groups.'], ['Reinforcement', upTo(3), 'Labels, no labels, or rewards: that is the difference.']]),
    trap: 'Most work in companies is supervised learning. There is also semi-supervised learning (a few labels, much data without labels) and self-supervised learning (the labels come from the data itself).',
    points: [['Supervised: with labels', 'supervised.{0,80}(label|answer|target|output)'], ['Unsupervised: no labels, finds groups', 'unsupervised.{0,90}(no |without|not |unlabel|group|cluster|pattern|structure)'], ['Reinforcement: learns from rewards', 'reward|penalt|trial and error']],
    src: 'https://developers.google.com/machine-learning/intro-to-ml/what-is-ml',
  },
  {
    id: 'ml-classification-regression', level: 1,
    q: 'What is the difference between classification and regression?',
    a: 'Both are supervised learning. Classification predicts a class, such as spam or not spam. Regression predicts a number, such as the price of a house. So I look at the answer that I need: a category means classification, a quantity means regression.',
    pic: live(gal(2, 1, [
      ['Classification: which class?', svg(260, 140, 'A border between two classes', `<path class="ba" d="M6 6H150L104 134H6z"/>` + axes(260, 140) + dots([[34, 40], [64, 74], [88, 34], [42, 108], [104, 66], [76, 112]]) + squares([[164, 92], [190, 48], [216, 106], [150, 118], [232, 66], [178, 118]]) + line([[150, 8], [104, 132]], 'cg')), 'Answer: a <b>category</b>. Spam or not? Cat, dog or bird?', 'nw'],
      ['Regression: how much?', (() => { const p = [[24, 112], [52, 104], [80, 84], [108, 88], [138, 62], [166, 58], [196, 34], [228, 30]], f = fit(p); return svg(260, 140, 'A line through points', axes(260, 140) + dots(p) + curve(f, 14, 246, 'cg', 1) + g('z3', line([[124, 132], [124, f(124)], [9, f(124)]], 'cw da') + t(60, num(f(124)) - 8, 'price?', 'tw'))); })(), 'Answer: a <b>number</b>. What price? How many degrees?', 'nw'],
    ]), '', [['Classification', upTo(1) + z(2, 0), 'Classification draws a border between classes.'], ['Regression', z(2, 0), 'Regression draws a line through the points.'], ['How to choose', '', 'A category is classification. A number is regression.']]),
    trap: 'Logistic regression is used for classification, although its name says regression. It gives a probability, and a threshold makes a class from it.',
    points: [['Classification: a class or category', 'classif\\w*.{0,60}(class|categor|label|discrete|group|spam|yes)'], ['Regression: a number', 'regress\\w*.{0,60}(number|numeric|continuous|quantit|value|price|amount)'], ['Both are supervised', 'supervised|label|(data|examples?) with (correct|known) answers']],
    src: 'https://developers.google.com/machine-learning/intro-to-ml/supervised',
  },
  {
    id: 'ml-train-val-test', level: 1,
    q: 'Why do we split the data into training, validation and test sets?',
    a: 'The model learns from the training set. I use the validation set to compare models and to choose the settings. The test set stays locked until the end, and I use it once, to see how good the model is on data it has never seen. Otherwise the score is too good.',
    pic: live(`<div class="s"><div class="bar"><i class="t1">70%</i><i class="t2 z2">15%</i><i class="t3 z3">15%</i></div><div class="gal one3" style="--c:3;--n:1"><section class="p nw z1"><b class="k">Training</b><span class="note">The model <b>learns</b> here.<br>Like the school book.</span></section><section class="p wt z2"><b class="k">Validation</b><span class="note">You <b>compare and choose</b> here.<br>Like a practice exam.</span></section><section class="p ok z3"><b class="k">Test</b><span class="note">Used <b>once, at the end</b>.<br>Like the real exam.</span></section></div></div>`,
      `.bar{display:flex;gap:4px;margin-bottom:14px}.bar i{display:grid;place-items:center;height:58px;border-radius:7px;font:700 16px/1 inherit;font-style:normal;color:var(--bg);background:var(--b)}.t1{flex:70}.t2{flex:15}.t3{flex:15}.bar .t2{background:var(--w)}.bar .t3{background:var(--g)}`,
      [['Training', z(1), 'Most of the data is for learning.'], ['Validation', z(2), 'You try many models. This set tells which one is best.'], ['Test', z(3), 'Learn, choose, then one honest test on unseen data.']]),
    code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split as split

X, y = load_iris(return_X_y=True)          # 150 flowers
# stratify keeps the same mix of classes in each part
X_rest, X_test, y_rest, y_test = split(
    X, y, test_size=0.15, stratify=y, random_state=0)
X_train, X_val, y_train, y_val = split(
    X_rest, y_rest, test_size=0.18, stratify=y_rest, random_state=0)
print(len(X_train), len(X_val), len(X_test))   # 104 23 23`, lang: 'python',
    trap: '70/15/15 is not a law. And if the data has a time, do not mix it: train on the past and test on the newest part.',
    points: [['Training set: the model learns', 'learn|train(s|ed)? (the model|on)|fit'], ['Validation set: compare and choose settings', 'validat\\w*.{0,90}(compar|choos|tun|select|setting|hyper|best)'], ['Test set: once, on unseen data', 'never seen|unseen|once|at the end|final|not seen|locked'], ],
    src: 'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets',
  },
  {
    id: 'ml-overfitting', level: 1,
    q: 'What are overfitting and underfitting?',
    a: 'Overfitting means that the model learns the training data by heart, with its noise. It is very good on the training data and bad on new data. Underfitting means that the model is too simple, so it is bad on both. A good model is good on both.',
    pic: live(gal(3, 1, [
      ['Underfitting', three[0], 'Too simple.<br>Training: <b>bad</b>. New: <b>bad</b>.', 'no'],
      ['Good', three[1], 'Finds the real shape.<br>Training: good. New: <b>good</b>.', 'ok'],
      ['Overfitting', three[2], 'Learns the noise.<br>Training: perfect. New: <b>bad</b>.', 'no'],
    ], '<div class="z4 key"><svg width="16" height="16"><circle class="A" cx="8" cy="8" r="5.5"/></svg> training data <svg width="16" height="16"><rect class="B" x="2.5" y="2.5" width="11" height="11"/></svg> new data</div>'),
    '.key{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:13.5px}.key svg+*{margin-left:10px}', [['Too simple', upTo(1) + z(3, 0), 'A straight line cannot follow the points: underfitting.'], ['Just right', upTo(2) + z(3, 0), 'A smooth curve finds the real shape.'], ['Too wild', z(3, 0), 'This curve hits every training point: overfitting.'], ['New data', '', 'New points show the truth: only the middle model is right.']]),
    trap: 'A perfect score on the training data is not a success. It is a reason to look at the validation score.',
    points: [['Overfitting: learns the noise, by heart', 'by heart|memori[sz]|nois|too (complex|close|much)|remember'], ['Good on training, bad on new data', '(good|high|great|well|perfect).{0,40}train.{0,60}(bad|poor|low|fail|not|worse).{0,30}(new|test|unseen|valid)|gap'], ['Underfitting: too simple, bad on both', 'too simple|both|simple model|cannot (learn|find|capture)|misses the pattern']],
    src: 'https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html',
  },
  {
    id: 'ml-linear-regression', level: 1,
    q: 'How does linear regression work?',
    a: 'It draws a straight line through the points: the prediction is weight times the feature, plus a bias. Training finds the line with the smallest error. The error is the distance from each point to the line, squared and added up. With more features, each feature gets its own weight.',
    pic: (() => { const p = [[36, 112], [72, 132], [104, 78], [140, 104], [176, 46], [214, 74], [250, 20]], f = fit(p), bad = x => 60 + .12 * x;
      return live(duo(svg(300, 160, 'Points, the best line and its errors', axes(300, 160) + g('old', curve(bad, 14, 286, 'cl da', 1)) + g('z3', p.map(([x, y]) => `<path class="ln cr" style="stroke-width:3" d="M${x} ${y}V${num(f(x))}"/>`).join('')) + g('z2', curve(f, 14, 286, 'cg', 1)) + dots(p) + t(294, 150, 'size →', 'sm', 'end') + t(12, 16, '↑ price', 'sm', 'start')), [
        ['The data', 'Size and price of seven houses.', 'nw'], ['The line', 'price = weight × size + bias', 'ok'], ['The errors (red)', 'Square each one and add them. <b>The best line has the smallest sum.</b>', 'no']]),
      '', [['Data', z(1) + '.old{opacity:0}', 'Each point is a house: its size and its price.'], ['A line', z(2) + '.pl .z2{opacity:0}', 'Many lines are possible. Which one is the best?'], ['Best line', '.old{opacity:0}', 'The best line makes the sum of the squared errors smallest.']]); })(),
    code: `import numpy as np
from sklearn.linear_model import LinearRegression

size = np.array([[50], [80], [100], [120]])   # square metres
price = np.array([5.5, 8.4, 10.6, 12.5])      # million

model = LinearRegression().fit(size, price)
print(model.coef_.round(2), model.intercept_.round(2))
# [0.1] 0.43
print(model.predict([[90]]).round(1))         # [9.5]`, lang: 'python',
    trap: 'A big weight does not mean an important feature when the features have different units. And one very strange point can pull the whole line, because its error is squared.',
    points: [['A line: weight times feature plus bias', '(weight|slope|coefficient|\\bm\\b|\\bw\\b).{0,40}(plus|bias|intercept|\\+)|straight line|y ?=|linear (relation|equation)'], ['The errors are squared and added', 'squar|\\bmse\\b|least'], ['The smallest error wins', 'small|minimi|lowest|least|best']],
    src: 'https://developers.google.com/machine-learning/crash-course/linear-regression',
  },
  {
    id: 'ml-logistic-regression', level: 1,
    q: 'What is logistic regression, and why is it used for classification?',
    a: 'It first adds the features times their weights, like linear regression. Then the sigmoid function presses the result between 0 and 1, so it is a probability. With a threshold, normally 0.5, I turn the probability into a class: yes or no.',
    pic: (() => { const f = x => 134 - 112 * SIG((x - 150) / 21), no = [28, 58, 84, 112, 158], yes = [138, 180, 208, 240, 270];
      return live(duo(svg(300, 160, 'An S-shaped curve between 0 and 1', box(150, 12, 142, 136, 'bg z3') + axes(300, 160) + `<path class="ax" stroke-dasharray="3 5" d="M5 22H296"/>` + g('z2', curve(f, 12, 290, 'cb')) + g('z3', line([[8, 78], [292, 78]], 'cw da') + t(12, 70, 'threshold 0.5', 'tw sm', 'start')) + squares(no.map(x => [x, 134])) + dots(yes.map(x => [x, 22])) + t(14, 18, '1 = passed', 'sm', 'start') + t(290, 150, '0 = not passed', 'sm', 'end')), [
        ['Answers are 0 or 1', 'Did the student pass after x hours of study?'], ['The S curve: sigmoid', 'Any number becomes a probability from 0 to 1.', 'nw'], ['The threshold', 'Above 0.5: "yes". Below: "no". So it <b>classifies</b>.', 'ok']]),
      '', [['Yes or no', z(1) + '.pl .z2,.pl .z3{opacity:0}', 'The answer is 0 or 1. A straight line does not fit.'], ['Sigmoid', z(2) + '.pl .z3{opacity:0}', 'The sigmoid curve gives a probability between 0 and 1.'], ['Threshold', '', 'Probability above 0.5 means yes. That is classification.']]); })(),
    code: `import numpy as np
from sklearn.linear_model import LogisticRegression

hours = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
passed = np.array([0, 0, 0, 1, 0, 1, 1, 1])

model = LogisticRegression().fit(hours, passed)
print(model.predict_proba([[7]])[0, 1].round(1))   # 0.9
print(model.predict([[7]]))                        # [1]`, lang: 'python',
    trap: 'It uses log loss for training, not the squared error. In scikit-learn 1.10 the strength of the regularization is `alpha`; the old name `C` is deprecated, and C was 1 divided by alpha.',
    points: [['The sigmoid gives a value from 0 to 1', 'sigmoid|logistic function|between 0 and 1|0 to 1|s.?(shape|curve)'], ['The result is a probability', 'probab|chance|likel'], ['A threshold makes the class', 'threshold|0\\.5|cut.?off|50 ?%|above|class: ']],
    src: 'https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function',
  },
  {
    id: 'ml-gradient-descent', level: 1,
    q: 'What is gradient descent, and what does the learning rate do?',
    a: 'Gradient descent finds the weights with the smallest loss, step by step. The gradient shows the slope, and each step goes downhill. The learning rate is the size of the step. Too small: training is very slow. Too big: it jumps over the lowest point and the loss can grow.',
    pic: live(gal(3, 1, [
      ['Good rate', descent('Five steps reach the lowest point', walk(-.95, .42, 6), 'cg'), 'A few steps to the lowest loss.', 'ok'],
      ['Too small', descent('Many tiny steps, still far away', walk(-.95, .92, 7), 'cr'), 'Tiny steps. Very slow.', 'no'],
      ['Too big', descent('Steps jump from side to side and go up', walk(.42, -1.17, 6), 'cr'), 'Jumps over the lowest point. The loss grows.', 'no'],
    ], '<div class="fo"><b>new weight = weight − learning rate × gradient</b></div>'), '.fo{margin-top:12px;font:600 14px/1.4 var(--m);text-align:center}',
    [['Downhill', upTo(1), 'Each step goes down the slope of the loss curve.'], ['Too small', upTo(2), 'A small learning rate needs very many steps.'], ['Too big', '', 'The learning rate is the step size. Only the first is right.']]),
    code: `# find the w with the smallest loss: loss = (w - 3) ** 2
def train(rate, steps=20):
    w = 0.0
    for _ in range(steps):
        gradient = 2 * (w - 3)     # the slope at this place
        w = w - rate * gradient    # one step downhill
    return round(w, 2)

print(train(0.1))      # 2.97   close to 3
print(train(0.001))    # 0.12   too slow
print(train(1.1))      # -112.01   it runs away`, lang: 'python',
    trap: 'If the loss is nan or goes up, first make the learning rate smaller. For neural networks, training can stop at a low point that is not the lowest of all, but a good one is enough.',
    points: [['It makes the loss smaller, step by step', '(small|minimi|lower|reduc|decreas)\\w*.{0,40}(loss|error|cost)|(loss|error|cost).{0,40}(small|minimi|lower|reduc|decreas)|step by step|iterat'], ['It follows the slope downhill', 'slope|downhill|gradient (shows|points|tells)|derivative|opposite|steep|negative (of the )?gradient'], ['The learning rate is the step size', '(size|big|large|length|how far).{0,20}step|step.{0,12}(size|length)'], ['Too small is slow, too big jumps over', '(slow|long|many steps).{0,140}(jump|over|diverg|grow|miss|explod|unstable)|(jump|over|diverg|miss).{0,140}(slow|long)']],
    src: 'https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters',
  },
  {
    id: 'ml-knn', level: 1,
    q: 'How does k-nearest neighbours work, and how do you choose k?',
    a: 'k-NN keeps all training data. For a new point it finds the k nearest points and they vote. A small k follows the noise. A big k makes the border smooth, but can hide small groups. I choose k with cross-validation, and I scale the features, because it uses distance.',
    pic: live(gal(2, 1, [
      ['k = 3', neighbours(3), `Neighbours: ${near(3).a} circles, ${3 - near(3).a} square.<br>Answer: <b>circle</b>`, 'nw'],
      ['k = 7', neighbours(7), `Neighbours: ${near(7).a} circles, ${7 - near(7).a} squares.<br>Answer: <b>square</b>`],
    ], '<div class="fo z3"><b>Small k: follows the noise. Big k: smooth, can hide small groups.</b></div>'), '.fo{margin-top:12px;text-align:center}',
    [['3 neighbours', upTo(1) + z(2, 0), 'Look at the 3 nearest points. They vote: circle.'], ['7 neighbours', z(2, 0), 'With 7 neighbours the same point becomes a square.'], ['Choose k', '', 'Neighbours vote. k changes the answer: test some values.']]),
    code: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score
from sklearn.datasets import load_wine

X, y = load_wine(return_X_y=True)
for k in (1, 5, 25):
    knn = KNeighborsClassifier(n_neighbors=k)
    model = make_pipeline(StandardScaler(), knn)
    print(k, cross_val_score(model, X, y).mean().round(3))
# 1 0.95    5 0.949    25 0.961
print(cross_val_score(knn, X, y).mean().round(3))
# 0.708   k = 25 without scaling`, lang: 'python',
    trap: 'Training is almost free, but prediction is slow with much data, because it must search for the neighbours. For two classes take an odd k, so there is no draw.',
    points: [['Find the k nearest points', 'near|clos'], ['They vote (or give the average)', 'vote|majority|average|most common|most of'], ['Small k: noise. Big k: too smooth', '(small|low).{0,60}(nois|overfit|sensitiv)|(big|large|high).{0,60}(smooth|underfit|hide)'], ['Scale the features: it uses distance', 'scal|normali[sz]|standardi[sz]|distance']],
    src: 'https://scikit-learn.org/stable/modules/neighbors.html',
  },
  {
    id: 'ml-decision-tree', level: 1,
    q: 'How does a decision tree work?',
    a: 'It asks yes or no questions about the features, one after the other, until it reaches a leaf with the answer. In training, it takes the question that splits the classes best at each step, measured with Gini or entropy. A deep tree overfits, so I limit the depth.',
    pic: { kind: 'tree', tree: 'Income over 50k?(Job over 2 years?(Big loan,Ask for more papers),Has a debt?(No loan,Small loan))',
      steps: [
        { now: ['Income over 50k?'], say: 'The first question splits the people best.' },
        { now: ['Job over 2 years?', 'Has a debt?'], tag: { 'Job over 2 years?': 'income: yes', 'Has a debt?': 'income: no' }, say: 'Each answer goes to the next question. Yes always comes first.' },
        { now: ['Income over 50k?', 'Job over 2 years?'], good: ['Big loan'], off: ['Has a debt?', 'No loan', 'Small loan', 'Ask for more papers'], tag: { 'Income over 50k?': 'Asha: 60k, yes', 'Job over 2 years?': 'Asha: 3 years, yes' }, say: 'Follow the answers down. The leaf is the prediction.' },
      ] },
    code: `from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text

iris = load_iris()
tree = DecisionTreeClassifier(max_depth=2, random_state=0)
tree.fit(iris.data, iris.target)
print(export_text(tree, feature_names=iris.feature_names))
# |--- petal width (cm) <= 0.80
# |   |--- class: 0
# |--- petal width (cm) >  0.80
# ...`, lang: 'python',
    trap: 'A tree is easy to explain and needs no scaling. But small changes in the data can give a very different tree. That is why people use many trees together.',
    points: [['Questions, one after the other, to a leaf', 'question|if|condition|split|leaf|rule'], ['Takes the best split: Gini or entropy', 'gini|entropy|information gain|impur|best (split|question)|splits.{0,30}best'], ['Limit the depth against overfitting', 'overfit|depth|prun|min.?samples']],
    src: 'https://scikit-learn.org/stable/modules/tree.html',
  },
  {
    id: 'ml-confusion-matrix', level: 1,
    q: 'What is a confusion matrix?',
    a: 'It is a table that compares the real answer with the prediction. It has four fields: true positives, true negatives, false positives, which are false alarms, and false negatives, which are missed cases. It shows not only how many mistakes there are, but which kind.',
    pic: live(`<div class="s"><div class="cm"><span></span><b class="hd">Model says: spam</b><b class="hd">Model says: not spam</b><b class="hd l">Really spam</b><div class="c ok z1"><b>16</b>True positive<small>found</small></div><div class="c no z3"><b>4</b>False negative<small>missed</small></div><b class="hd l">Really not spam</b><div class="c no z2"><b>2</b>False positive<small>false alarm</small></div><div class="c ok z1"><b>78</b>True negative<small>left alone</small></div></div><div class="fo z4"><span>Accuracy = (16 + 78) / 100 = <b>94%</b></span> <span>Precision = 16 / 18 = <b>89%</b></span> <span>Recall = 16 / 20 = <b>80%</b></span></div></div>`,
      `.cm{display:grid;grid-template-columns:5.6em 1fr 1fr;gap:6px;text-align:center}.hd{align-self:center;font-size:14px;line-height:1.25}.c{border:2.5px solid var(--t);background:color-mix(in srgb,var(--t) 13%,var(--bg));border-radius:9px;padding:7px 4px;line-height:1.3;font-weight:600}.c b{display:block;font-size:25px;line-height:1.1;color:var(--t)}.c small{display:block;font-size:13px;font-weight:500}.fo{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;margin-top:12px}`,
      [['Right', z(1), 'Green: the model is right. 100 mails, 94 right.'], ['False alarm', z(2), 'False positive: a normal mail goes to spam.'], ['Missed', z(3), 'False negative: a spam mail comes through.'], ['Read it', '', 'Green is right, red is wrong: false alarms and missed cases.']]),
    code: `from sklearn.metrics import confusion_matrix

real  = [1, 1, 1, 0, 0, 0, 0, 1]
model = [1, 0, 1, 0, 0, 1, 0, 1]

tn, fp, fn, tp = confusion_matrix(real, model).ravel().tolist()
print(tp, fp, fn, tn)     # 3 1 1 3`, lang: 'python',
    trap: 'In scikit-learn the rows are the real classes, the columns are the predictions, and class 0 comes first. So the table starts with true negatives. Other books turn it around: always read the labels.',
    points: [['Real answers against predictions', '(real|actual|true|right).{0,50}(predict|model)|predict.{0,50}(real|actual|true)'], ['False positive: a false alarm', 'false positive|false alarm|\\bfp\\b|type (1|i)\\b'], ['False negative: a missed case', 'false negative|miss|\\bfn\\b|type (2|ii)\\b']],
    src: 'https://developers.google.com/machine-learning/crash-course/classification/thresholding',
  },
  // ---------- 2 medium ----------
  {
    id: 'ml-loss-curves', level: 2,
    q: 'The training loss goes down, but the validation loss goes up. What is happening, and what do you do?',
    a: 'The model is overfitting: it starts to learn the noise of the training data. I stop the training at the lowest validation loss, which is early stopping. I can also get more data, take a simpler model, or add regularization or dropout. If both losses stay high, it is underfitting, and I do the opposite.',
    pic: (() => { const tr = x => 132 - 108 * Math.exp(-(292 - x) / 58) * 0 - 100 * (1 - Math.exp(-(x - 10) / 62)) + 6, tl = x => 26 + (tr(10) - tr(x)), vl = x => 24 + 82 * (1 - Math.exp(-(x - 10) / 42)) - Math.max(0, x - 120) ** 2 * .0024;
      let best = 12; for (let x = 12; x < 290; x++) if (vl(x) > vl(best)) best = x;
      return live(duo(svg(300, 160, 'The training loss falls. The validation loss falls, then rises', box(best, 8, 292 - best, 146, 'br z2') + axes(300, 160) + curve(tl, 12, 290, 'cb') + g('z2', curve(vl, 12, 290, 'cr') + t(286, num(vl(286)) - 12, 'validation', 'tr', 'end')) + t(286, num(tl(286)) - 9, 'training', 'tb', 'end') + g('z3', line([[best, 8], [best, 154]], 'cg da') + dots([[best, vl(best)]], 'G', 7) + t(best - 6, 20, 'stop here', 'tg', 'end')) + t(12, 18, '↑ loss', 'sm', 'start')), [
        ['Both high: underfitting', 'Bigger model, better features, less regularization, longer training.'], ['Gap: overfitting', 'Good on training data, worse on new data.', 'no'], ['What to do', 'Early stopping, more data, simpler model, regularization, dropout.', 'ok']]),
      '', [['Training loss', z(1) + '.pl [class*=z]{opacity:0}', 'The loss on the training data keeps going down.'], ['Validation loss', z(2) + '.pl .z3{opacity:0}', 'The loss on new data rises again: overfitting.'], ['What to do', '', 'Stop at the lowest validation loss, or make overfitting harder.']]); })(),
    trap: 'Do not say "train longer". And do not look at the test set to decide when to stop: use the validation set.',
    points: [['It is overfitting', 'overfit|memori[sz]|by heart|learns? the noise'], ['Stop at the lowest validation loss', 'early stop|stop\\w*.{0,50}(valid|lowest|early)'], ['More data, simpler model or regularization', 'more data|simpler|regulari[sz]|dropout|augment|l1|l2|weight decay|smaller model']],
    src: 'https://developers.google.com/machine-learning/crash-course/overfitting/interpreting-loss-curves',
  },
  {
    id: 'ml-bias-variance', level: 2,
    q: 'What is the bias-variance trade-off?',
    a: 'Bias is the error of a model that is too simple: it misses the real pattern every time. Variance is the error of a model that is too sensitive: with other training data it gives very different answers. A more complex model has less bias but more variance. I look for the point where the total error is lowest.',
    pic: (() => { const ring = [48, 32, 16].map(r => `<circle class="ax" cx="70" cy="56" r="${r}"/>`).join('') + '<circle class="G" cx="70" cy="56" r="4"/>', target = (name, pts, c) => svg(140, 112, name, ring + dots(pts, c, 5));
      return live(gal(4, 2, [
        ['Good model', target('Hits close together in the middle', [[66, 50], [76, 53], [72, 63], [63, 60], [78, 61]], 'A'), 'Low bias, low variance', 'ok'],
        ['High bias', target('Hits close together, far from the middle', [[96, 26], [104, 30], [98, 36], [106, 22], [92, 32]], 'R'), 'Always the same mistake: <b>underfitting</b>', 'no'],
        ['High variance', target('Hits far from each other', [[44, 34], [98, 40], [80, 92], [52, 82], [74, 22]], 'R'), 'Very different each time: <b>overfitting</b>', 'no'],
        ['Both high', target('Hits far apart and far from the middle', [[90, 10], [116, 34], [84, 30], [112, 62], [98, 82]], 'R'), 'The worst of both', 'no'],
      ], `<div class="scale z5"><b>simple model</b><i></i><b>complex model</b><span>bias goes down, variance goes up: take the middle</span></div>`),
      `.scale{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;margin-top:12px;font-size:14px}.scale i{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--r),var(--g) 50%,var(--r))}.scale span{grid-column:1/-1;text-align:center}`,
      [['Good', upTo(1) + z(4), 'Each dot is a model from other training data. All hit.'], ['Bias', upTo(2) + z(4), 'High bias: always the same mistake. Too simple.'], ['Variance', upTo(3) + z(4), 'High variance: very different each time. Too sensitive.'], ['Trade-off', '', 'Simple: high bias. Complex: high variance. Take the middle.']]); })(),
    trap: 'More training data helps against high variance. It does not help against high bias: a straight line stays a straight line.',
    points: [['Bias: too simple, misses the pattern', 'bias.{0,80}(simple|underfit|miss|assum|wrong)'], ['Variance: too sensitive to the training data', 'varian\\w*.{0,90}(sensitiv|overfit|differ|complex|change|nois|fluctuat)'], ['More complex: less bias, more variance', '(complex|flexib|increas|reduc|lower|decreas).{0,60}(less|low|more|high|varian|bias)|trade'], ['Lowest total error, a balance', 'balance|total error|lowest|middle|sweet spot|both low|minimi']],
    src: 'https://scikit-learn.org/stable/auto_examples/ensemble/plot_bias_variance.html',
  },
  {
    id: 'ml-cross-validation', level: 2,
    q: 'What is cross-validation, and when do you use it?',
    a: 'I split the training data into k parts, often 5. The model trains on four parts and is checked on the fifth. This repeats until every part was the check once. The average is a more stable score than one split. It is very useful with little data. The test set stays outside.',
    pic: live(`<div class="s"><div class="cv">${[.81, .84, .79, .83, .83].map((s, i) => `<b class="z${i > 1 ? 2 : i + 1}"><span>Round </span>${i + 1}</b>${[0, 1, 2, 3, 4].map(j => `<i class="${i === j ? 'chk' : ''} z${i > 1 ? 2 : i + 1}">${i === j ? 'check' : 'train'}</i>`).join('')}<em class="z${i > 1 ? 2 : i + 1}">${s.toFixed(2)}</em>`).join('')}</div><div class="end"><span class="ch z3">Test set: locked until the end</span><span class="ch ok z3">Average score: <b>0.82</b></span></div></div>`,
      `.cv{display:grid;grid-template-columns:auto repeat(5,minmax(0,1fr)) auto;gap:6px 7px;align-items:center}.cv i{font-style:normal;text-align:center;padding:5px 0;border-radius:6px;background:var(--f);font-size:13.5px}@container stage (max-width:460px){.cv{gap:5px 4px}.cv b span{display:none}.cv i{font-size:13px}.cv em{padding-left:3px}}.cv .chk{background:var(--b);color:var(--bg);font-weight:700}.cv em{font-style:normal;font-weight:700;padding-left:6px}.end{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-top:12px}`,
      [['Round 1', z(1), 'Train on four parts, check on one part.'], ['5 rounds', z(2), 'Every part is the check one time.'], ['Average', '', 'Five scores, one average: more stable than one split.']]),
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression())
scores = cross_val_score(model, X, y, cv=5)
print(scores.round(2))          # [0.98 0.98 0.97 0.97 0.99]
print(round(scores.mean(), 2))  # 0.98`, lang: 'python',
    trap: 'For data with a time use TimeSeriesSplit, so the model never sees the future. If one person has many rows, use GroupKFold, so that person is in only one part.',
    points: [['Split into k parts', '(k|5|five|10|ten|some|several|equal) ?(parts|folds|pieces|groups)|fold|\\bparts\\b'], ['Each part is the check once', 'once|each (part|fold)|every (part|fold)|repeat|rotate|one time|remaining|rest'], ['The average is a more stable score', 'average|mean|stable|reliable|robust']],
    src: 'https://scikit-learn.org/stable/modules/cross_validation.html',
  },
  {
    id: 'ml-data-leakage', level: 2,
    q: 'What is data leakage, and how do you prevent it?',
    a: 'Leakage means that the model gets information in training that it will not have in real use. The test score is then too good, and the model fails in production. I split first, and fit every step only on the training data, best in a pipeline. I also check each feature: do I know it at prediction time?',
    pic: live(`<div class="s"><div class="tw"><section class="p no z1"><b class="k">Wrong: fit first, then split</b><div class="row"><span class="ch">All data</span><i class="ar">→</i><span class="ch no">Fit the feature selection</span><i class="ar">→</i><span class="ch">Split</span><i class="ar">→</i><span class="ch no">Test score <b>0.76</b></span></div><span class="note">The step has already seen the test rows. The score is a lie.</span></section><section class="p ok z2"><b class="k">Right: split first</b><div class="row"><span class="ch">All data</span><i class="ar">→</i><span class="ch">Split</span><i class="ar">→</i><span class="ch ok">Fit on training rows only</span><i class="ar">→</i><span class="ch ok">Test score <b>0.50</b></span></div><span class="note">Here the labels were random, so 0.50 is the truth.</span></section><section class="p wt z3"><b class="k">Also a leak: a feature from the future</b><span class="note">"Called to cancel" cannot help to predict who will cancel. Ask: do I know this value on the day of the prediction?</span></section></div></div>`,
      `.tw{display:grid;gap:10px}.tw .row{margin:6px 0}.ar{font-style:normal}`,
      [['Wrong', z(1), 'Fit on all data: the model already knows the test rows.'], ['Right', z(2), 'Split first. Fit only on the training rows.'], ['Future data', '', 'Split first, fit on training only, no features from the future.']]),
    code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.datasets import load_breast_cancer

X, y = load_breast_cancer(return_X_y=True)
# in each round, every step is fitted on the training part only
model = make_pipeline(StandardScaler(), SelectKBest(k=10),
                      LogisticRegression())
print(cross_val_score(model, X, y).mean().round(2))   # 0.95`, lang: 'python',
    trap: 'A score that is too good, such as 0.99, is a warning. Look for a feature that contains the answer, and for the same person or row in both training and test data.',
    points: [['Information that is not there in real use', 'not (have|be available|know)|future|test (data|set|rows|information)|real use|production|should not|target|answer'], ['The score is too good', 'too good|optimistic|too high|unreal|fake|great.{0,40}(fail|bad)|inflat|misleading|very good.{0,40}(fail|bad)|too optimistic|looks (very |too )?good'], ['Split first, fit on training data only', 'split.{0,20}(first|before)|only on (the )?train|fit.{0,60}train'], ['Use a pipeline', 'pipeline|time.?based|check (each|every) feature|know it at|prediction time']],
    src: 'https://scikit-learn.org/stable/common_pitfalls.html',
  },
  {
    id: 'ml-feature-engineering', level: 2,
    q: 'What is feature engineering? Give an example.',
    a: 'I change raw data into columns that help the model. From a date I take the hour and the weekend. From price and area I make price per square metre. A city name becomes one column of 0 and 1 for each city, which is one-hot encoding. Good features often help more than a different model.',
    pic: live(`<div class="s"><div class="fe"><b>Raw data</b><span></span><b>Features for the model</b><div class="ch z1">Sat 26 Dec 2026, 18:40</div><i class="z1">→</i><div class="ch ok z1">hour = <b>18</b>, weekend = <b>1</b></div><div class="ch z2">price 900,000 and area 90</div><i class="z2">→</i><div class="ch ok z2">price per m² = <b>10,000</b></div><div class="ch z3">city = "Pokhara"</div><i class="z3">→</i><div class="ch ok z3">is_Pokhara = <b>1</b>, is_Kathmandu = <b>0</b></div><div class="ch z4">income: 20k, 35k, 5,000k</div><i class="z4">→</i><div class="ch ok z4">log10: <b>4.3, 4.5, 6.7</b></div></div></div>`,
      `.fe{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.15fr);gap:10px 10px;align-items:center}.fe i{font-style:normal;font-weight:700}.fe .ch{padding:8px 10px;overflow-wrap:break-word}`,
      [['Date', z(1), 'A date says little. The hour and the weekend say much.'], ['Combine', z(2), 'Two columns together can be one strong feature.'], ['One-hot', z(3), 'Text becomes numbers: one 0-or-1 column for each city.'], ['Log', '', 'Raw data becomes columns from which a model can learn.']]),
    code: `import pandas as pd

df = pd.DataFrame({
    "time": pd.to_datetime(["2026-12-26 18:40", "2026-12-28 09:05"]),
    "price": [900_000, 600_000], "area": [90, 50],
    "city": ["Pokhara", "Kathmandu"],
})
df["hour"] = df["time"].dt.hour
df["weekend"] = (df["time"].dt.day_of_week >= 5).astype(int)
df["per_m2"] = df["price"] / df["area"]
df = pd.get_dummies(df, columns=["city"], dtype=int)
print(df[["hour", "weekend", "per_m2", "city_Pokhara"]])`, lang: 'python',
    trap: 'Do not write city 1, 2, 3 for a linear model: it thinks that 3 is more than 1. And make the same features in production, with the same code.',
    points: [['Raw data becomes useful columns', 'raw|column|input|new feature|transform|creat|useful'], ['One real example', 'date|hour|weekend|price per|city|\\bage\\b|day|ratio|log'], ['Categories become numbers: one-hot', 'one.?hot|encod|0 and 1|dummy|dummies|categor']],
    src: 'https://scikit-learn.org/stable/modules/preprocessing.html',
  },
  {
    id: 'ml-scaling', level: 2,
    q: 'Which models need feature scaling, and which do not?',
    a: 'Models that use distances or gradients need it: k-NN, k-means, SVM, PCA, linear models with regularization, and neural networks. Otherwise an income of 50,000 is stronger than an age of 30. Trees do not need it, because they only ask if a value is above a limit. I fit the scaler on the training data only.',
    pic: { kind: 'compare', heads: ['k-NN, k-means', 'SVM, PCA', 'Linear, neural nets', 'Trees, forests'],
      rows: [['Looks at', 'distance', 'distance, spread', 'weights, gradients', 'one limit each'], ['Without scaling', 'big column wins', 'big column wins', 'slow, unfair weights', 'no problem'], ['Scale first?', 'yes', 'yes', 'yes', 'no need']],
      say: ['Income 50,000 and age 30: very different sizes.', 'Without scaling, the income decides almost everything.', 'Scale for distance and gradients. Trees do not need it.'] },
    code: `import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler

X = np.array([[25, 50_000.0], [35, 60_000], [60, 40_000]])
# mean 0 and standard deviation 1 in each column
print(StandardScaler().fit_transform(X).round(1).tolist())
# [[-1.0, 0.0], [-0.3, 1.2], [1.4, -1.2]]
# between 0 and 1
print(MinMaxScaler().fit_transform(X).round(1).tolist())
# [[0.0, 0.5], [0.3, 1.0], [1.0, 0.0]]`, lang: 'python',
    trap: 'One extreme value spoils min-max scaling: all other values are pressed together. Then use standard scaling or RobustScaler, or take the logarithm.',
    points: [['Needed for distances: k-NN, k-means, SVM', 'distance|k.?nn|k.?means|\\bsvm\\b|neighbou?r'], ['Needed for gradients: linear models, networks', 'gradient|neural|linear|regulari[sz]|converge'], ['Trees do not need it', 'tree.{0,60}(not|no need|without)|(not|no need|except).{0,60}(tree|forest)'], ],
    src: 'https://scikit-learn.org/stable/modules/preprocessing.html',
  },
  {
    id: 'ml-feature-selection', level: 2,
    q: 'How do you choose which features to keep?',
    a: 'First I drop columns that are empty, always the same, or not known at prediction time. Then there are three ways. A filter scores each feature alone with statistics. A wrapper tries groups of features with the model. Embedded methods choose while they train, such as L1 or trees. I do this inside cross-validation.',
    pic: { kind: 'compare', heads: ['Filter', 'Wrapper', 'Embedded'],
      rows: [['How', 'a score per feature', 'tries groups of features', 'inside the training'], ['Example', 'SelectKBest', 'RFE', 'L1, tree importance'], ['Uses the model', 'no', 'yes', 'yes'], ['Speed', 'fast', 'slow', 'medium']],
      say: ['Three ways to choose the useful columns.', 'All three are in scikit-learn.', 'A filter can miss features that only help together.', 'Start with a filter or L1. Use a wrapper for few features.'] },
    code: `from sklearn.datasets import load_diabetes
from sklearn.feature_selection import SelectKBest, f_regression

X, y = load_diabetes(return_X_y=True, as_frame=True)
best = SelectKBest(f_regression, k=3).fit(X, y)
print(list(X.columns[best.get_support()]))   # ['bmi', 'bp', 's5']`, lang: 'python',
    trap: 'If you select features with all the data and split afterwards, you leak the test data. Put the selection inside the pipeline.',
    points: [['Filter: score each feature with statistics', 'filter|statistic|correlat|score|variance|chi'], ['Wrapper: try groups with the model', 'wrapper|recursive|\\brfe\\b|tries? (group|sub)|subset|forward|backward'], ['Embedded: L1 or trees choose in training', 'embedded|\\bl1\\b|lasso|tree|importan']],
    src: 'https://scikit-learn.org/stable/modules/feature_selection.html',
  },
  {
    id: 'ml-loss-functions', level: 2,
    q: 'What is a loss function, and which one do you use when?',
    a: 'The loss is one number that says how wrong the model is. Training makes it small. For numbers I use the squared error, or the absolute error when there are outliers. For classes I use log loss, also called cross-entropy: it punishes a wrong answer most when the model was very sure.',
    pic: live(gal(3, 1, [
      ['Squared error', svg(200, 124, 'A curve that rises faster and faster', axes(200, 124) + curve(x => 114 - (x - 100) ** 2 * .0135, 14, 186, 'cb') + t(100, 20, 'error²', 'tb')), 'Predict a <b>number</b>. Big errors cost very much.', 'nw'],
      ['Absolute error', svg(200, 124, 'A V shape', axes(200, 124) + line([[14, 14], [100, 114], [186, 14]], 'cb') + t(100, 20, '|error|', 'tb')), 'Predict a <b>number</b> with outliers. Calm with big errors.', 'nw'],
      ['Log loss', svg(200, 124, 'The loss grows to infinity when the right class gets a chance near zero', axes(200, 124) + curve(x => 114 + 27 * Math.log((x - 6) / 180), 11, 186, 'cb') + t(112, 40, '−log(p)', 'tb') + t(14, 121, '0', 'sm', 'start') + t(188, 121, '1', 'sm')), 'Predict a <b>class</b>. p is the chance for the right class. Sure and wrong costs most.', 'nw'],
    ]), '.pl .sm{transform:translateY(-10px)}', [['Squared', upTo(1), 'An error of 10 costs 100 times more than an error of 1.'], ['Absolute', upTo(2), 'Here an error of 10 costs only 10 times more.'], ['Log loss', '', 'Numbers: squared or absolute error. Classes: log loss.']]),
    code: `import numpy as np
from sklearn.metrics import log_loss

# the real class is 1 each time; how sure was the model?
for p in (0.9, 0.5, 0.01):
    print(p, round(float(-np.log(p)), 2))
# 0.9 0.11
# 0.5 0.69
# 0.01 4.61    sure and wrong: very expensive
print(round(log_loss([1, 0], [0.9, 0.2]), 2))    # 0.16`, lang: 'python',
    trap: 'The loss and the metric are two things. The model trains on the loss, which must have a slope that training can follow. People read the metric, such as recall. In PyTorch, CrossEntropyLoss takes the raw outputs: do not put softmax before it.',
    points: [['One number: how wrong the model is', 'how (wrong|bad|far)|error|differen|penal'], ['Squared or absolute error for numbers', 'squar|\\bmse\\b|\\bmae\\b|absolute'], ['Log loss (cross-entropy) for classes', 'log.?loss|cross.?entropy']],
    src: 'https://developers.google.com/machine-learning/crash-course/linear-regression/loss',
  },
  {
    id: 'ml-l1-l2', level: 2,
    q: 'What is the difference between L1 and L2 regularization?',
    a: 'Both add a penalty for big weights to the loss, against overfitting. L1, or lasso, adds the absolute values. It can make weights exactly zero, so it also selects features. L2, or ridge, adds the squares. It makes all weights smaller, but almost never zero. Together they are elastic net.',
    pic: (() => { const bars = (w, name) => svg(200, 130, name, `<path class="ax" d="M4 78H196"/>` + w.map((v, i) => { const h = Math.abs(v) * 25, x = 10 + i * 31; return v ? box(x, v > 0 ? 78 - h : 78, 23, h, 'A') : `<circle class="J" cx="${x + 11.5}" cy="78" r="8"/>` + t(x + 11.5, 104, '0', 'tr'); }).join(''));
      return live(gal(3, 1, [
        ['No penalty', bars([2.76, 2.12, -1.96, .69, -.47, .43], 'Six weights, some are large'), 'Large weights. Can overfit.'],
        ['L2 (ridge)', bars([1.79, 1.74, -1.19, .6, -.12, .3], 'All six weights are smaller, none is zero'), 'Adds <b>weight²</b>. All smaller, <b>none is zero</b>.', 'nw'],
        ['L1 (lasso)', bars([2.2, 1.87, -1.41, .2, 0, 0], 'Two of six weights are zero'), 'Adds <b>|weight|</b>. Some are <b>exactly 0</b>: feature removed.', 'nw'],
      ], '<div class="fo z3"><b>loss = error + alpha × penalty</b> &nbsp; big alpha: stronger, simpler model</div>'), '.fo{margin-top:12px;text-align:center}',
      [['No penalty', upTo(1) + z(2, 0), 'Six features, six weights. Some weights are large.'], ['L2', upTo(2) + z(2, 0), 'L2 makes every weight smaller, but keeps all of them.'], ['L1', '', 'L2 shrinks all weights. L1 makes some weights exactly zero.']]); })(),
    code: `from sklearn.datasets import load_diabetes
from sklearn.linear_model import Lasso, Ridge

X, y = load_diabetes(return_X_y=True)     # 10 features
for model in (Ridge(alpha=1), Lasso(alpha=1)):
    model.fit(X, y)
    print(type(model).__name__, (model.coef_ == 0).sum(), "zeros")
# Ridge 0 zeros
# Lasso 7 zeros`, lang: 'python',
    trap: 'Why does L1 make zeros? Its pull has the same strength for a small weight as for a big one, so a weak weight goes all the way to 0. The pull of L2 gets weaker near 0. Scale the features first.',
    points: [['A penalty for big weights, against overfitting', 'penal|overfit|big weights|large weights|shrink|complex'], ['L1 makes some weights exactly zero', '(l1|lasso).{0,140}(zero|\\b0\\b|sparse|remov|select)'], ['L2 makes all weights smaller, not zero', '(l2|ridge).{0,140}(small|shrink|not zero|never zero|close to zero|squar)']],
    src: 'https://scikit-learn.org/stable/modules/linear_model.html',
  },
  {
    id: 'ml-linear-assumptions', level: 2,
    q: 'What must be true so that linear regression works well?',
    a: 'The relation must be a line. The errors must be independent of each other and have the same spread everywhere. For p-values, the errors should also be normally distributed. And the features should not say the same thing twice, because then the weights are not stable. I check it with a plot of the errors.',
    pic: (() => { const X = [16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176], N = [9, -14, 5, 17, -8, -18, 12, 3, -12, 15, -5], W = [3, -4, -7, 8, 11, -14, -17, 15, 23, -27, -10, 32, -38, 42], zero = `<path class="ax" stroke-dasharray="5 5" d="M6 60H194"/>`, res = (name, f, c) => svg(200, 120, name, axes(200, 120) + zero + dots(X.map((x, i) => [x, f(x, i)]), c, 5));
      return live(gal(4, 2, [
        ['Good', res('Errors without a pattern around zero', (x, i) => 60 + N[i] * 1.4, 'G'), 'Errors around 0, no pattern', 'ok'],
        ['Not a line', res('Errors in the shape of a curve', (x, i) => 24 + (x - 96) ** 2 * .0105 + N[i] * .35, 'R'), 'A curve is left: add x² or another model', 'no'],
        ['Spread grows', svg(200, 120, 'Errors in the shape of a funnel', axes(200, 120) + zero + dots(W.map((e, i) => [16 + i * 13, 60 + e]), 'R', 5)), 'Errors get bigger: try log(y)', 'no'],
        ['Twin features', svg(200, 120, 'Two features that lie on one line', axes(200, 120) + dots(X.map(x => [x, 112 - x * .52]), 'R', 5)), 'Area in m² and in feet²: drop one', 'no'],
      ], '<div class="fo z5">Plots 1 to 3: the errors (real value − prediction) against the prediction.<br><b>Also:</b> one error must not depend on the one before.</div>'), '.fo{margin-top:10px;text-align:center;font-size:13.5px}',
      [['Good', upTo(1), 'Draw the errors. No pattern means: the line is right.'], ['Not a line', upTo(2), 'A curve in the errors: the relation is not a line.'], ['Spread', upTo(3), 'A funnel: the errors do not have the same spread.'], ['Twins', '', 'No pattern, no link between the errors, and no twin features.']]); })(),
    trap: 'The features and the target do not have to be normally distributed. Only the errors, and this is mostly important for p-values and intervals, not for the prediction.',
    points: [['The relation is a line', 'linear|(is|be) a line|straight'], ['Errors are independent', 'independen|not (depend|correlat)|autocorrel'], ['Errors have the same spread', 'same (spread|variance)|constant (spread|variance)|homosced|equal variance'], ['Features are not copies of each other', 'same thing|multicollinear|collinear|correlated|duplicate|copies|twice']],
    src: 'https://www.itl.nist.gov/div898/handbook/pmd/section2/pmd2.htm',
  },
  {
    id: 'ml-precision-recall', level: 2,
    q: 'What are precision, recall and F1, and when do you use which?',
    a: 'Precision asks: of all mails that the model calls spam, how many are really spam? Recall asks: of all real spam, how much did the model find? I want high precision when a false alarm is expensive, and high recall when a missed case is expensive, such as an illness. F1 combines both in one number.',
    pic: live(duo(svg(300, 178, 'Five spam mails and five normal mails. The model marks four of them', box(86, 24, 104, 128, 'ba') + `<rect class="ln cb da" style="stroke-width:2.5" x="86" y="24" width="104" height="128" rx="9"/>` + t(138, 17, 'model says spam', 'tb') + [[46, 60], [46, 116]].map(p => mail(p, 'cr')).join('') + [[112, 56], [164, 56], [112, 104]].map(p => mail(p, 'cg')).join('') + okay([164, 104], 'cr') + [[224, 50], [268, 72], [224, 112], [268, 130]].map(p => okay(p, '')).join('') + t(46, 158, 'missed', 'tr') + t(138, 142, '1 false alarm', 'tr sm') + t(246, 170, 'normal mail', 'sm')), [
      ['Precision = 3 / 4 = 75%', 'Look <b>inside the blue box</b>: how many are really spam?', 'nw'], ['Recall = 3 / 5 = 60%', 'Look at <b>all spam (S)</b>: how many are in the box?', 'nw'], ['F1 = 67%', '2 × P × R / (P + R). It is near the lower one.', 'ok']]),
    '', [['Precision', z(1), 'Of 4 marked mails, 3 are really spam: precision 75%.'], ['Recall', z(2), 'Of 5 spam mails, 3 were found: recall 60%.'], ['F1', '', 'Precision: is the alarm right? Recall: did you find all?']]),
    code: `from sklearn.metrics import (precision_score, recall_score,
                             f1_score)

real  = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0]
model = [1, 1, 1, 0, 0, 1, 0, 0, 0, 0]

print(precision_score(real, model))        # 0.75
print(recall_score(real, model))           # 0.6
print(round(f1_score(real, model), 2))     # 0.67`, lang: 'python',
    trap: 'Why is F1 not the normal average? With precision 1.0 and recall 0.02 the average is 0.51, and that looks fine. F1 is 0.04, and that shows the problem.',
    points: [['Precision: how many alarms are right', 'precision.{0,110}(really|correct|actual|true|right|false (alarm|positive))|tp ?/ ?\\(? ?tp ?\\+ ?fp'], ['Recall: how many real cases are found', 'recall.{0,110}(found|find|detect|catch|caught|miss|all (real|actual|the)|false negative)|tp ?/ ?\\(? ?tp ?\\+ ?fn'], ['Choose by the cost of the mistake', 'expensive|cost|matter|important|illness|cancer|fraud|danger|worse'], ['F1 combines both', 'f1.{0,60}(both|combin|harmonic|balance|mean|average)']],
    src: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
  },
  {
    id: 'ml-threshold', level: 2,
    q: 'Your model gives a probability. How do you choose the threshold?',
    a: 'The threshold turns the probability into yes or no. 0.5 is only the default. With a lower threshold I find more cases, so recall goes up, but there are more false alarms. With a higher one precision usually goes up. I choose it on validation data, from what each mistake costs the business.',
    pic: (() => { const OKM = [.05, .13, .21, .34, .58], SP = [.42, .66, .78, .89, .96], X = v => 10 + v * 280, strip = th => svg(300, 62, `Threshold ${th}`, box(X(th), 6, 290 - X(th) + 6, 34, 'ba') + `<path class="ax" d="M8 40H296"/>` + line([[X(th), 2], [X(th), 44]], 'cb') + okays(OKM.map(v => [X(v), 24]), OKM.map(v => v >= th)) + spams(SP.map(v => [X(v), 24]), SP.map(v => v >= th)) + t(10, 56, '0', 'sm') + t(290, 56, '1', 'sm') + t(X(th), 57, th, 'tb')), sc = th => { const tp = SP.filter(v => v >= th).length, fp = OKM.filter(v => v >= th).length; return `Precision <b>${Math.round(tp / (tp + fp) * 100)}%</b><br>Recall <b>${tp * 20}%</b>`; };
      return live(`<div class="s"><div class="rw">${[[.5, 'Normal: 0.5', 'nw'], [.3, 'Low: 0.3', ''], [.7, 'High: 0.7', '']].map(([th, name, c], i) => `<section class="p ${c} z${i + 1}"><b class="k">${name}</b>${strip(th)}<span class="note">${sc(th)}${['', '<br>Illness: do not miss one', '<br>Spam: no false alarm'][i]}</span></section>`).join('')}</div></div>`,
      `.rw{display:grid;gap:9px}.rw .p{display:grid;grid-template-columns:minmax(0,1fr) 11.5em;gap:0 16px;align-items:center}.rw .k{grid-column:2}.rw .pl{grid-column:1;grid-row:1/3}.rw .k{align-self:end}.rw .note{align-self:start}@container stage (max-width:460px){.rw .p{grid-template-columns:auto 1fr;gap:0 12px}.rw .pl{grid-column:1/-1;grid-row:2}.rw .k{grid-column:1;grid-row:1;align-self:start}.rw .note{grid-column:2;grid-row:1;text-align:right}}`,
      [['0.5', z(1), 'Each mail has a score. Right of the line: "spam".'], ['Low', z(2), 'Lower line: all spam found, but more false alarms.'], ['High', '', 'Low threshold: more recall. High threshold: more precision.']]); })(),
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
y = 1 - y                             # now 1 = cancer
X1, X2, y1, y2 = train_test_split(X, y, random_state=1, stratify=y)
model = LogisticRegression(solver="newton-cholesky").fit(X1, y1)
p = model.predict_proba(X2)[:, 1]
for limit in (0.5, 0.2):
    print(limit, round(recall_score(y2, p >= limit), 2))`, lang: 'python',
    trap: 'Do not choose the threshold on the test set. scikit-learn has TunedThresholdClassifierCV, which finds it with cross-validation.',
    points: [['Lower: more recall, more false alarms', '(low|small|reduc|decreas)\\w*.{0,90}(recall|more cases|false (alarm|positive)|catch)'], ['Higher: more precision', '(high|rais|increas)\\w*.{0,90}precision|precision goes up'], ['Choose by the cost of the mistakes', 'cost|expensive|business|consequence|worse'], ['On validation data', 'validation|cross.?validation|\\bcurve\\b']],
    src: 'https://scikit-learn.org/stable/modules/classification_threshold.html',
  },
  {
    id: 'ml-roc-auc', level: 2,
    q: 'What are the ROC curve and AUC? When is a precision-recall curve better?',
    a: 'The ROC curve shows the true positive rate against the false positive rate for all thresholds. AUC is the area under it: 1 is perfect, 0.5 is guessing. It is the chance that a random positive case gets a higher score than a random negative one. When the positive class is very rare, I look at the precision-recall curve.',
    pic: (() => { const X = v => 24 + v * 176, Y = v => 184 - v * 170, c = k => Array.from({ length: 61 }, (_, i) => { const v = (i / 60) ** 3; return [X(v), Y(v ** k)]; });
      return live(duo(svg(224, 204, 'A good model bends to the top left. Guessing is the diagonal', `<path class="bg z3" d="M${c(.2).map(p => p.map(num).join(' ')).join('L')}V184H24z"/>` + `<path class="ax" d="M24 10V184H206"/>` + g('z2', line([[24, 184], [200, 14]], 'cr da') + `<text class="tr" x="118" y="132" transform="rotate(-44 118 132)">guessing: AUC 0.5</text>`) + line(c(.2), 'cg') + dots([[24, 14]], 'G', 7) + t(34, 11, 'perfect: 1.0', 'tg sm', 'start') + t(112, 201, 'false alarms (FPR) →', 'sm') + `<text class="sm" x="14" y="100" transform="rotate(-90 14 100)" text-anchor="middle">found (TPR) →</text>`), [
        ['Each point: one threshold', 'Up: more cases found. Right: more false alarms.', 'nw'], ['The diagonal', 'As good as throwing a coin.', 'no'], ['AUC = 0.83', 'The green area. A random positive gets a higher score than a random negative in <b>83%</b> of cases.', 'ok'], ['Very rare class?', 'Use the <b>precision-recall</b> curve: ROC looks too good.', 'wt']]),
      '.duo{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}@container stage (max-width:460px){.duo{grid-template-columns:minmax(0,1fr)}.duo>.pl{max-width:230px;margin:auto}}', [['The curve', z(1) + '.pl .z2,.pl .z3{opacity:0}', 'Move the threshold: each value gives one point.'], ['Guessing', z(2) + '.pl .z3{opacity:0}', 'The diagonal is guessing. Top left is perfect.'], ['AUC', z(3), 'AUC is the area under the curve. Bigger is better.'], ['Rare class', '', 'AUC: 1 is perfect, 0.5 is guessing. Rare class: precision-recall.']]); })(),
    code: `from sklearn.metrics import (roc_auc_score,
                             average_precision_score)

real  = [0, 0, 0, 0, 1, 0, 1, 1]
score = [.1, .2, .3, .4, .35, .6, .8, .9]     # not 0 or 1!

print(round(roc_auc_score(real, score), 2))              # 0.87
print(round(average_precision_score(real, score), 2))    # 0.87`, lang: 'python',
    trap: 'Give the scores to roc_auc_score, not the finished classes. And AUC does not tell you which threshold to use: you still have to choose one.',
    points: [['True positives against false positives', '(true positive|tpr|recall|sensitiv).{0,60}(false positive|fpr|false alarm)|(false positive|fpr).{0,60}(true positive|tpr|recall)'], ['For all thresholds', 'threshold|cut.?off'], ['1 is perfect, 0.5 is guessing', '0?\\.5|guess|random|coin'], ['Rare class: precision-recall curve', 'precision.?recall|pr.?(auc|curve)|imbalanc|rare']],
    src: 'https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc',
  },
  {
    id: 'ml-regression-metrics', level: 2,
    q: 'What are MAE, RMSE and R2, and which one do you use?',
    a: 'MAE is the average size of the error, in the same unit as the target, so everybody understands it. RMSE squares the errors first, so one big error counts much more. R2 compares the model with always predicting the average: 1 is perfect, 0 is no better than the average. I report MAE or RMSE together with R2.',
    pic: live(`<div class="s"><div class="mt"><section class="p"><b class="k">Four small errors, one big one</b>${svg(260, 132, 'Error bars: 2, 2, 2, 2 and 12', `<path class="ax" d="M4 122H256"/>` + [2, 2, 2, 2, 12].map((v, i) => box(14 + i * 50, 122 - v * 8.6, 30, v * 8.6, v > 5 ? 'R' : 'A') + t(29 + i * 50, 115 - v * 8.6, v)).join(''))}<span class="note">Errors of a house price model, in million</span></section><div class="side"><div class="f nw z1"><b>MAE = 4.0</b>(2 + 2 + 2 + 2 + 12) / 5. The normal average.</div><div class="f no z2"><b>RMSE = 5.7</b>Square, average, square root. The big error counts more.</div><div class="f ok z3"><b>R² = 0.84 (1 is perfect)</b><span class="r2"><i></i></span>0: like always saying the average. Below 0: worse than the average.</div></div></div></div>`,
      `.mt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:18px;align-items:center}.r2{display:block;height:12px;border-radius:6px;margin:5px 0;border:2px solid var(--g);overflow:hidden}.r2 i{display:block;height:100%;width:84%;background:var(--g)}@container stage (max-width:460px){.mt{grid-template-columns:minmax(0,1fr);gap:12px}}`,
      [['MAE', z(1), 'MAE: on average the model is 4 million wrong.'], ['RMSE', z(2), 'RMSE is higher, because the big error is squared.'], ['R²', '', 'MAE: average error. RMSE: punishes big errors. R²: 1 is perfect.']]),
    code: `from sklearn.metrics import (mean_absolute_error, r2_score,
                             root_mean_squared_error)

real  = [10, 20, 30, 40, 50]
model = [12, 18, 32, 38, 62]

print(mean_absolute_error(real, model))                # 4.0
print(round(root_mean_squared_error(real, model), 1))  # 5.7
print(round(r2_score(real, model), 2))                 # 0.84`, lang: 'python',
    trap: 'R2 can be negative on new data: then the model is worse than the average. And more features never lower R2 on the training data, so check it on new data.',
    points: [['MAE: average error, same unit', 'mae.{0,100}(average|mean|absolute|unit|understand)|average size'], ['RMSE: big errors count more', 'rmse.{0,110}(big|large|squar|outlier|more|punish|penal)'], ['R2: compared with the average, 1 is perfect', 'r.?(2|²|squared?).{0,110}(perfect|average|mean|explain|varian|0 (is|to))']],
    src: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
  },
  {
    id: 'ml-imbalanced', level: 2,
    q: 'Your fraud model has 98% accuracy. Is it good? What do you do when one class is very rare?',
    a: 'Maybe it is useless. If only 2% are fraud, a model that always says "no fraud" has 98% accuracy and finds nothing. So I look at precision, recall and the precision-recall curve. Then I give the rare class more weight, or take fewer rows of the big class, and I choose a better threshold.',
    pic: live(duo(svg(240, 204, '100 payments, two of them are fraud, and the model finds none', Array.from({ length: 100 }, (_, i) => { const x = 30 + (i % 10) * 20, y = 12 + Math.floor(i / 10) * 20; return i === 27 || i === 64 ? `<circle class="R" cx="${x}" cy="${y}" r="9"/>` + t(x, y + 5, '!', 'on') : `<circle class="N" cx="${x}" cy="${y}" r="6"/>`; }).join('')), [
      ['Always "no fraud"', '98 of 100 right: accuracy <b>98%</b>. Found: <b>0 of 2</b>.', 'no'], ['Measure it right', 'Precision, recall, precision-recall curve.', 'nw'], ['Help the rare class', '<b>class_weight="balanced"</b>, fewer rows of the big class, or more of the rare one (only in the training part).', 'ok'], ['Move the threshold', 'Lower it, until enough fraud is found.', 'ok']]),
    '.pl .on{fill:var(--bg)}', [['98% accuracy', z(1), 'Always say "no fraud": 98% right, and no fraud found.'], ['Measure', z(2), 'Accuracy hides it. Recall is 0.'], ['Weights', z(3), 'Tell the training that a missed fraud costs more.'], ['Threshold', '', 'Rare class: look at recall, add weight, move the threshold.']]),
    code: `from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score
from sklearn.model_selection import train_test_split

X, y = make_classification(5000, weights=[0.98], class_sep=0.5,
                           random_state=0)
X1, X2, y1, y2 = train_test_split(X, y, stratify=y, random_state=0)
for w in (None, "balanced"):
    model = LogisticRegression(class_weight=w).fit(X1, y1)
    print(w, round(model.score(X2, y2), 2),
          round(recall_score(y2, model.predict(X2)), 2))
# None 0.98 0.16
# balanced 0.82 0.81`, lang: 'python',
    trap: 'Never change the mix of classes in the test set, and never copy rows before the split. Weights and resampling also change the probabilities, so do not read them as real chances without calibration.',
    points: [['Accuracy says nothing here', 'always (say|predict)|useless|mislead|accuracy.{0,60}(not|wrong|bad|hide)|finds nothing|majority|(predicting|saying|calling) (every|all|everything)|already (scores?|gets?)'], ['Use precision, recall or the PR curve', 'recall|precision|\\bf1\\b|pr.?auc'], ['Weights or resampling', 'weight|resampl|undersampl|oversampl|smote|downsampl|fewer rows|upsampl'], ['Choose a better threshold', 'threshold|cut.?off']],
    src: 'https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets',
  },
  {
    id: 'ml-bootstrap', level: 2,
    q: 'What is bootstrapping, or sampling with replacement?',
    a: 'I draw rows at random from my data and put each row back before the next draw. So one row can come twice, and another row never comes. The new sample has the same size as the data. About 37% of the rows are left out, and I can test on them. Random forest does this for each tree.',
    pic: (() => { const row = (n, c) => `<i class="ch ${c}">row ${n}</i>`, S1 = [4, 2, 6, 2, 1, 5];
      return live(`<div class="s"><div class="bo"><b>Your data</b>${[1, 2, 3, 4, 5, 6].map(n => row(n, n === 2 ? 'nw' : n === 3 ? 'no miss' : '')).join('')}<b class="z2">Sample for tree 1</b>${S1.map((n, i) => row(n, (n === 2 ? 'nw' : '') + (i === 0 ? ' z1' : ' z2'))).join('')}</div><div class="bs"><div class="f nw z2"><b>Row 2 came twice</b>Each row goes back before the next draw.</div><div class="f no z3"><b>Row 3 never came: out-of-bag</b>Tree 1 has not seen it, so it is a <b>free test</b> for tree 1.</div><div class="f ok z4"><b>Do it again and again</b>Each tree gets other rows: random forest. Or: how sure is my average?</div></div></div>`,
      `.bo{display:grid;grid-template-columns:auto repeat(6,minmax(0,1fr));gap:12px 6px;align-items:center;text-align:center}.bo>b{text-align:left;font-size:14px;max-width:6em;line-height:1.25}.bo i{font-style:normal;padding:9px 2px;white-space:nowrap}.bo .miss{border-style:dashed}.bs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}@container stage (max-width:460px){.bo{grid-template-columns:repeat(6,minmax(0,1fr));gap:6px 4px}.bo>b{grid-column:1/-1;max-width:none}.bo i{font-size:12.5px;padding:7px 0}.bs{grid-template-columns:minmax(0,1fr);gap:9px;margin-top:12px}}`,
      [['Draw one', z(1) + '.bo .miss{--t:var(--l);border-style:solid}', 'Draw one row at random. Then put it back.'], ['Draw six', z(2) + '.bo .miss{--t:var(--l);border-style:solid}', 'Six draws: row 2 came twice.'], ['Left out', z(3), 'Row 3 never came. It is out-of-bag.'], ['Use it', '', 'Put back after each draw: some rows twice, some never.']]); })(),
    code: `import numpy as np

rng = np.random.default_rng(0)
rows = np.arange(1000)
sample = rng.choice(rows, size=1000, replace=True)
print(len(np.unique(sample)) / 1000)     # 0.622   the rest is out

# how sure is the average?  draw 5,000 samples from 8 prices
prices = np.array([5, 6, 6, 7, 8, 9, 12, 15])
means = [rng.choice(prices, 8).mean() for _ in range(5000)]
print(prices.mean(), np.percentile(means, [2.5, 97.5]).round(1))
# 8.5 [ 6.5 10.9]`, lang: 'python',
    trap: 'Bootstrapping does not make new information. It shows how much a result changes when the data is a little different. In a random forest, oob_score=True gives a score from the rows that each tree did not see.',
    points: [['Draw at random and put each row back', 'with replacement|put\\w* (it|each|every|them|the row|that row)?.{0,20}back|(draw|pick|sampl|choos|select|tak)\\w*.{0,60}(again|more than once|repeat|twice)'], ['A row can come twice, or never', 'twice|two times|more than once|several times|many times|multiple times|repeat|duplicate|never|left out|not (be )?(chosen|picked|selected|drawn)|missing from'], ['Left-out rows are a test: out-of-bag', 'out.?of.?bag|\\boob\\b|left.?out|(did not|do not|not|never|un.?) ?(be )?(used?|chosen|choose|pick(ed)?|select(ed)?|drawn?|seen?)\\b|left behind'], ['Used in random forest, or for uncertainty', 'forest|bagging|each tree|confidence|uncertain|how (sure|certain)|interval|variab']],
    src: 'https://scikit-learn.org/stable/modules/ensemble.html',
  },
  {
    id: 'ml-random-forest', level: 2,
    q: 'What is a random forest, and why is it better than one decision tree?',
    a: 'It is many decision trees that vote. Each tree gets a random sample of the rows, and at each split only some random features. So the trees make different mistakes, and the vote removes many of them. That means less overfitting than one deep tree. But one small tree is easier to explain.',
    pic: { kind: 'tree', tree: 'New customer(Tree 1,Tree 2,Tree 3,Tree 4,Tree 5)',
      steps: [
        { now: ['New customer'], say: 'Will this customer pay the loan back?' },
        { now: ['Tree 1', 'Tree 2', 'Tree 3', 'Tree 4', 'Tree 5'], tag: { 'Tree 1': 'rows A', 'Tree 2': 'rows B', 'Tree 3': 'rows C', 'Tree 4': 'rows D', 'Tree 5': 'rows E' }, say: 'Each tree learned from other random rows and features.' },
        { good: ['Tree 1', 'Tree 3', 'Tree 4', 'Tree 5'], bad: ['Tree 2'], tag: { 'Tree 1': 'yes', 'Tree 2': 'no', 'Tree 3': 'yes', 'Tree 4': 'yes', 'Tree 5': 'yes' }, say: 'Tree 2 is wrong. The other trees are not.' },
        { good: ['New customer', 'Tree 1', 'Tree 3', 'Tree 4', 'Tree 5'], bad: ['Tree 2'], tag: { 'New customer': 'Vote 4 to 1: yes', 'Tree 1': 'yes', 'Tree 2': 'no', 'Tree 3': 'yes', 'Tree 4': 'yes', 'Tree 5': 'yes' }, say: 'Many different trees vote. One mistake does not matter.' },
      ] },
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
tree = DecisionTreeClassifier(random_state=0)
forest = RandomForestClassifier(n_estimators=200, random_state=0)
print(cross_val_score(tree, X, y).mean().round(2))     # 0.92
print(cross_val_score(forest, X, y).mean().round(2))   # 0.96`, lang: 'python',
    trap: 'More trees do not cause overfitting: the score only stops getting better. But the model gets slower and bigger.',
    points: [['Many trees vote', 'vote|average|majority|many (decision )?trees|combin'], ['Random rows and random features', 'random.{0,60}(row|sample|data|subset|feature)|bootstrap|bagging'], ['Less overfitting, less variance', 'overfit|varian|different mistakes|stable|robust']],
    src: 'https://scikit-learn.org/stable/modules/ensemble.html',
  },
  {
    id: 'ml-bagging-boosting', level: 2,
    q: 'What is the difference between bagging, boosting and stacking?',
    a: 'All three join many models. Bagging trains them at the same time on random samples, and then they vote: random forest. It lowers the variance. Boosting trains them one after the other, and each new one corrects the errors that are left: XGBoost. It lowers the bias. Stacking trains different models, and a final model learns how to combine them.',
    pic: { kind: 'time', end: 9, rows: [
      { name: 'Bagging: tree 1', bars: [[0, 3, 'rows A', 'now']] }, { name: 'Bagging: tree 2', bars: [[0, 3, 'rows B', 'now']] }, { name: 'Bagging: tree 3', bars: [[0, 3, 'rows C', 'now']] },
      { name: 'Stacking', bars: [[0, 3, 'tree, SVM', 'now'], [3, 6, 'final model', 'good']] },
      { name: 'Boosting', bars: [[0, 3, 'tree 1', 'now'], [3, 6, 'fix errors', 'now'], [6, 9, 'fix again', 'good']] }],
      marks: [[3, 'Vote', 'good'], [9, 'Sum', 'good']],
      steps: [{ at: 3, say: 'Bagging: the same kind of model on random rows. Then a vote.' }, { at: 6, say: 'Stacking: different models, then a final model combines them.' }, { at: 9, say: 'Bagging votes. Stacking learns to combine. Boosting fixes errors in turn.' }] },
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import (HistGradientBoostingClassifier,
    RandomForestClassifier, StackingClassifier)
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = load_breast_cancer(return_X_y=True)
forest = RandomForestClassifier(random_state=0)           # bagging
boost = HistGradientBoostingClassifier(random_state=0)    # boosting
stack = StackingClassifier([("f", forest), ("b", boost)],
                           final_estimator=LogisticRegression())
for m in (forest, boost, stack):
    print(cross_val_score(m, X, y, cv=3).mean().round(2))    # 0.96`, lang: 'python',
    trap: 'With boosting, too many trees overfit, so use a small learning rate and early stopping. In stacking, the final model must learn from cross-validated predictions, or it trusts the model that overfits most.',
    points: [['Bagging: same time, random samples, vote', 'bagging.{0,140}(parallel|same time|together|separate|independen|random|sample|different (data|rows)|bootstrap|vote|average)|random forest.{0,80}(parallel|same time|independen|vote)'], ['Boosting: one after the other, fixes errors', 'boosting.{0,160}(one after|sequen|previous|error|mistake|wrong|weak|correct|one by one|step by step|in turn)|one after the other'], ['Bagging lowers variance, boosting lowers bias', 'varian|\\bbias\\b|bagging.{0,80}overfit|boosting.{0,80}underfit'], ['Stacking: a final model combines them', 'stack\\w*.{0,140}(final|combin|meta|another model|second model|(one|1) more model|new model|learns?|on top|last model|join|input)']],
    src: 'https://scikit-learn.org/stable/modules/ensemble.html',
  },
  {
    id: 'ml-naive-bayes', level: 2,
    q: 'How does naive Bayes work, and why is it called naive?',
    a: 'It uses the rule of Bayes. For each class it multiplies the chance of the class by the chance of each word of the mail in that class. The biggest result wins. It is naive because it treats the words as independent of each other inside each class, which is not true. Still, it works well for text.',
    pic: live(`<div class="s"><div class="nb"><span></span><b>All mails</b><b>"free"</b><b>"win"</b><b>Result</b><b class="l">Spam</b><i class="ch z1">0.4</i><i class="ch z2">× 0.5</i><i class="ch z2">× 0.3</i><i class="ch ok z3">= <b>0.06</b></i><b class="l">Not spam</b><i class="ch z1">0.6</i><i class="ch z2">× 0.05</i><i class="ch z2">× 0.02</i><i class="ch no z3">= <b>0.0006</b></i></div><div class="nbb z3"><i>spam: 99%</i></div><p class="note z4"><b>Naive:</b> it multiplies, as if "free" and "win" were independent inside each class.</p></div>`,
      `.nb{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr)) minmax(0,1.25fr);gap:8px;align-items:center;text-align:center}.nb i{font-style:normal;padding:9px 2px}.nb .l{text-align:left}@container stage (max-width:460px){.nb{grid-template-columns:auto auto auto auto auto;gap:7px 5px;font-size:13px}.nb .ch{padding:8px 4px;border-width:1.5px;white-space:nowrap}.nb .l{max-width:3em}}.nbb{border:2px solid var(--g);border-radius:8px;margin-top:14px;height:34px;overflow:hidden}.nbb i{display:grid;place-items:center;height:100%;width:99%;background:var(--g);color:var(--bg);font-style:normal;font-weight:700}.s p.note{margin-top:12px;font-size:14px}`,
      [['Before', z(1), 'Without reading: 40% of all mails are spam.'], ['Words', z(2), '"free" is in 50% of spam, but in 5% of normal mails.'], ['Multiply', z(3), 'Multiply each row. The bigger result wins: spam, 99%.'], ['Naive', '', 'Multiply the chances, take the bigger one. Words count as independent.']]),
    code: `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

mails = ["win free money", "free prize win", "lunch at noon",
         "see you at the office", "meeting at noon"]
spam = [1, 1, 0, 0, 0]

model = make_pipeline(CountVectorizer(), MultinomialNB())
model.fit(mails, spam)
print(model.predict(["free money now", "lunch at the office"]))
# [1 0]`, lang: 'python',
    trap: 'A word that was never in the training mails would make the product 0. So the model adds a small count to every word: this is Laplace smoothing, `alpha=1` in scikit-learn. The probabilities themselves are not reliable.',
    points: [['Bayes: chance of the class times the words', 'bayes.{0,200}(chance|probab|multipl)|multipl|posterior|prior'], ['Naive: features count as independent', 'independen'], ['Fast and good for text, such as spam', 'text|spam|fast|simple|word']],
    src: 'https://scikit-learn.org/stable/modules/naive_bayes.html',
  },
  {
    id: 'ml-svm', level: 2,
    q: 'How does a support vector machine work, and what is the kernel trick?',
    a: 'An SVM looks for the border with the widest gap between two classes. The points at the edge of the gap are the support vectors: only they decide where the border is. If no straight border exists, a kernel works as if the data had more dimensions, where a flat border separates it, without calculating these dimensions.',
    pic: live(gal(2, 1, [
      ['The widest gap', svg(260, 150, 'A border with a wide gap. Three points touch the gap', `<path class="bn" d="M76 146L148 4H204L132 146z"/>` + axes(260, 150) + dots([[34, 40], [62, 70], [40, 104], [88, 30], [30, 72]]) + squares([[214, 60], [236, 104], [190, 122], [232, 30], [206, 94]]) + line([[104, 146], [176, 4]], 'cg') + g('z2', line([[76, 146], [148, 4]], 'cl da') + line([[132, 146], [204, 4]], 'cl da') + dots([[112, 75], [92, 114.4]], 'A', 6) + squares([[172, 67.1]]) + `<circle class="ln cw" cx="112" cy="75" r="11"/><circle class="ln cw" cx="92" cy="114.4" r="11"/><circle class="ln cw" cx="172" cy="67.1" r="12"/>`)), '<b>Support vectors</b> (with a ring) touch the gap. The other points do not matter.', 'ok'],
      ['Kernel: a curved border', svg(260, 150, 'One class in the middle, the other around it, with a round border', dots([[126, 60], [142, 76], [118, 84], [136, 94], [150, 58], [130, 74]]) + squares([[74, 40], [88, 118], [178, 28], [196, 92], [128, 14], [60, 82], [168, 128], [126, 138], [206, 54]]) + `<ellipse class="ln cg" cx="134" cy="76" rx="44" ry="42"/>`), 'No straight line works here. The RBF kernel makes a round border.', 'nw'],
    ]), '', [['Border', upTo(1) + z(1, 0), 'Many borders are possible. Take the widest gap.'], ['Support vectors', upTo(1), 'Only the points at the edge hold the border.'], ['Kernel', '', 'Widest gap between classes. A kernel gives curved borders.']]),
    code: `from sklearn.datasets import make_circles
from sklearn.model_selection import cross_val_score
from sklearn.svm import SVC

X, y = make_circles(300, noise=0.1, factor=0.4, random_state=0)
for kernel in ("linear", "rbf"):
    model = SVC(kernel=kernel, C=1.0)
    print(kernel, cross_val_score(model, X, y).mean().round(2))
# linear 0.56
# rbf 1.0`, lang: 'python',
    trap: 'Scale the features first. A big C allows few mistakes and can overfit. Training gets slow with very many rows. For probabilities, `probability=True` is deprecated: use CalibratedClassifierCV.',
    points: [['The widest gap (margin)', 'wid|margin|largest gap|maximum|maximi'], ['Support vectors: the nearest points', 'support vector|edge|closest|nearest'], ['Kernel: more dimensions, curved border', 'kernel.{0,120}(dimension|curve|non.?linear|space|separat)']],
    src: 'https://scikit-learn.org/stable/modules/svm.html',
  },
  {
    id: 'ml-which-classifier', level: 2,
    q: 'Logistic regression, SVM or a decision tree: when do you use which?',
    a: 'Logistic regression comes first: it is fast, gives probabilities, and I can explain the weights. But its border is a straight line. An SVM with a kernel makes curved borders and is good with many features, but slow with many rows. A tree gives clear rules and needs no scaling, but it overfits. I compare them with cross-validation.',
    pic: (() => { const U = [[72, 117], [70, 96], [91, 52], [59, 75], [120, 81], [123, 60], [95, 88], [80, 65], [98, 115], [140, 117], [47, 99], [140, 98], [113, 104], [180, 98], [28, 94], [105, 39], [155, 112]], V = [[167, 53], [33, 63], [56, 39], [174, 28], [17, 31], [38, 47], [146, 45], [59, 19], [100, 19], [74, 30], [186, 77], [16, 67], [126, 22], [148, 19], [187, 47], [34, 28], [167, 70]];
      // the borders that scikit-learn 1.10 found for these 34 points
      const LOG = [[6, 59.4], [196, 69.2]], SVM = [[6, 83], [16, 80.5], [24, 78], [32, 75.5], [40, 72], [48, 67.5], [56, 61], [64, 52.5], [72, 43.5], [80, 37], [88, 32.5], [96, 30], [104, 29], [112, 29.5], [120, 31.5], [128, 37], [136, 55.5], [144, 76.5], [152, 81], [160, 83.5], [168, 85], [176, 86], [184, 86.5], [196, 87.5]], TREE = [[6, 79], [69.5, 79], [69.5, 49.5], [145, 49.5], [145, 79], [196, 79]];
      const plot = (name, b) => svg(200, 124, name, `<path class="ba" d="M${b.map(p => p.join(' ')).join('L')}V119H6z"/>` + axes(200, 124) + line(b, 'cg') + dots(U, 'A', 4.5) + squares(V, 'B', 4));
      return live(gal(3, 1, [
        ['Logistic regression', plot('A straight border. Some points are on the wrong side', LOG), '<b>Straight border.</b> Start here: fast, probabilities, easy to explain.', 'nw'],
        ['SVM with a kernel', plot('A smooth curved border', SVM), '<b>Curved border.</b> Little data, many features. Scale first. Slow with many rows.', 'nw'],
        ['Decision tree', plot('A border made of steps', TREE), '<b>Steps.</b> Clear yes or no rules, no scaling. Overfits: a forest is safer.', 'nw'],
      ], '<div class="fo z4"><b>Same data, three borders. Not sure? Compare them with cross-validation.</b></div>'), '.fo{margin-top:12px;text-align:center}', [['Logistic', upTo(1) + z(3, 0), 'A straight border: simple and fast, but some points are wrong.'], ['SVM', upTo(2) + z(3, 0), 'A kernel bends the border around the points.'], ['Tree', z(3, 0), 'A tree cuts with yes or no questions: steps.'], ['Choose', '', 'Straight and simple, curved, or clear rules: compare all three.']]); })(),
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
for model in (LogisticRegression(), SVC(),
              DecisionTreeClassifier(max_depth=4, random_state=0)):
    model = make_pipeline(StandardScaler(), model)
    print(model[-1], cross_val_score(model, X, y).mean().round(2))
# 0.98, 0.97 and 0.92`, lang: 'python',
    trap: 'Do not say that one of them is always the best. For big tables, a random forest or gradient boosting is usually a better choice than one tree. Say what matters: size of the data, explaining, speed.',
    points: [['Logistic: simple, fast, a straight border', 'logistic.{0,160}(simple|fast|quick|straight|linear|probab|explain|interpret|baseline|first|easy)|(simple|linear|straight|baseline|\\ba line|one line).{0,60}logistic'], ['SVM: curved border, small data', '(svm|support vector).{0,170}(curve|kernel|non.?linear|complex|harder|difficult|shape|takes long|small|little|less data|few|many features|high.?dimension|margin|slow)|(curve|non.?linear|complex|not (be )?(split|separated)).{0,60}(svm|support vector)'], ['Tree: clear rules, no scaling', 'tree.{0,170}(rule|explain|interpret|scal|easy|understand|question|\\bif\\b|mixed|categor|text column|non.?linear|overfit)|(explain|interpret|rules|understand).{0,60}tree'], ['Compare with cross-validation', 'cross.?valid|compare|try (all|them|each|both)|test (all|them|each)|validation|depends|(best|better|highest) (score|result|one)|take the best']],
    src: 'https://scikit-learn.org/stable/machine_learning_map.html',
  },
  {
    id: 'ml-kmeans', level: 2,
    q: 'How does k-means work?',
    a: 'I choose k, the number of groups. The algorithm places k centres. Then it repeats two steps: each point goes to the nearest centre, and each centre moves to the middle of its points. It stops when nothing changes. No labels are needed, so it is unsupervised.',
    pic: live(gal(4, 2, [
      ['1. Place centres', kplot('Two centres at random places', null, START), 'k = 2 centres (✕), points without groups'],
      ['2. Nearest centre', kplot('Each point belongs to the nearest centre', G1, START), 'Each point joins the nearest ✕', 'nw'],
      ['3. Move centres', kplot('The centres move to the middle of their points', G1, C2, START), 'Each ✕ moves to the middle of its points', 'nw'],
      ['4. Repeat 2 and 3', kplot('The two groups are found', GE, CE), 'Until nothing changes', 'ok'],
    ]), '.cz{stroke:var(--w)}', [['Place', upTo(1), 'Choose k. Put k centres somewhere.'], ['Join', upTo(2), 'Each point joins the nearest centre.'], ['Move', upTo(3), 'Each centre moves to the middle of its points.'], ['Repeat', '', 'Join, move, repeat, until nothing changes.']]),
    code: `import numpy as np
from sklearn.cluster import KMeans

# spending per month and visits per month
X = np.array([[20, 2], [25, 3], [22, 1], [90, 12], [95, 10]])
model = KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)
print(model.labels_)            # [0 0 0 1 1]
print(model.cluster_centers_.round(1))
# [[22.3  2. ]
#  [92.5 11. ]]`, lang: 'python',
    trap: 'The result depends on the first centres. So scikit-learn starts with k-means++, which spreads them, and n_init=10 runs it ten times. k-means likes round groups of about the same size; for other shapes try DBSCAN. Scale the features.',
    points: [['Each point goes to the nearest centre', 'near|clos|assign'], ['Each centre moves to the middle (mean)', '(centre|center|centroid).{0,60}(mov|middle|mean|average|updat|recalc)|mean of'], ['Repeat until nothing changes', 'repeat|until|converge|iterat|stops?'], ['k is chosen before, no labels', 'choose k|number of (group|cluster)|no labels|unsupervised']],
    src: 'https://scikit-learn.org/stable/modules/clustering.html',
  },
  {
    id: 'ml-choose-k', level: 2,
    q: 'How do you choose k in k-means, and how do you know the groups are good?',
    a: 'I run k-means for several values of k. In the elbow plot, the distance inside the groups falls fast and then slowly: I take the bend. The silhouette score shows how well each point fits its own group compared with the next one. Higher is better, up to 1. The groups must also make sense for the business.',
    pic: (() => { const I = [15123, 2250, 329, 285, 240, 202, 180], SI = [.78, .82, .66, .52, .34, .34], X = i => 22 + i * 36, Y = v => 116 - v / 15123 * 100, p = I.map((v, i) => [X(i), Y(v)]), ks = (h, a) => a.map((k, i) => t(h(i), 134, k)).join('');
      return live(gal(2, 1, [
        ['Elbow: distance inside groups', svg(260, 138, 'The curve falls until 3 groups and then stays flat', `<path class="ax" d="M8 8V118H254"/>` + line(p, 'cb') + dots(p, 'A', 5) + `<circle class="ln cg" cx="${X(2)}" cy="${num(Y(329))}" r="11"/>` + t(X(2) + 14, Y(329) - 16, 'the bend: k = 3', 'tg', 'start') + ks(X, [1, 2, 3, 4, 5, 6, 7])), 'After k = 3, more groups help very little.', 'nw'],
        ['Silhouette score', svg(260, 138, 'The score is highest at 3 groups', `<path class="ax" d="M8 8V118H254"/>` + SI.map((v, i) => box(20 + i * 39, 118 - v * 108, 27, v * 108, i === 1 ? 'G' : 'N') + t(33.5 + i * 39, 113 - v * 108, String(v).slice(1), 'sm')).join('') + ks(i => 33.5 + i * 39, [2, 3, 4, 5, 6, 7])), 'The highest bar wins: k = 3, score 0.82.', 'ok'],
      ]), '@container stage (max-width:460px){.gal.one>.p{display:block}.gal.one .pl text{font-size:14px}.gal.one .pl .sm{font-size:12.5px}}', [['Elbow', upTo(1), 'Elbow: take the k where the curve bends.'], ['Silhouette', '', 'Both plots say 3: the bend, and the highest silhouette.']]); })(),
    code: `from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score

X, _ = make_blobs(150, centers=3, random_state=8)
for k in range(2, 6):
    model = KMeans(k, n_init=10, random_state=0).fit(X)
    score = silhouette_score(X, model.labels_)
    print(k, round(model.inertia_), round(score, 2))
# 2 2250 0.78
# 3 329 0.82     <- best
# 4 285 0.66`, lang: 'python',
    trap: 'Do not take the k with the smallest distance: with one group for every point it is 0. In real data the bend is often not clear, so use the silhouette and ask people who know the customers.',
    points: [['Elbow: where the curve bends', 'elbow|bend|inertia|within'], ['Silhouette: higher is better', 'silhouette'], ['The groups must make sense', 'sense|business|useful|domain|interpret|meaning']],
    src: 'https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html',
  },
  {
    id: 'ml-pca', level: 2,
    q: 'What is the curse of dimensionality, and how does PCA help?',
    a: 'With many features the space is almost empty. The points are far from each other, distances say little, and a model needs much more data. PCA makes new axes, where the first one has the largest spread of the data. I keep only the first few, for example with 95% of the variance.',
    pic: (() => { const u = PC.u, v = [-u[1], u[0]], arrow = (a, b, c) => line([a, b], c), cells = Array.from({ length: 10 }, (_, i) => box(12 + i * 15.2, 6, 13, 13, 'A')).join(''), used = [3, 17, 24, 38, 42, 55, 61, 76, 80, 99], sq = Array.from({ length: 100 }, (_, i) => box(12 + (i % 10) * 7.4, 34 + Math.floor(i / 10) * 7.4, 6, 6, used.includes(i) ? 'A' : 'bn')).join('');
      return live(gal(3, 1, [
        ['Many features: empty', svg(200, 118, 'Ten points fill a line, but only ten percent of a square and one percent of a cube', cells + sq + t(98, 52, '2 features:', 'sm', 'start') + t(98, 69, '10% full', 'sm', 'start') + t(98, 91, '3 features:', 'sm', 'start') + t(98, 108, '1% full', 'tr sm', 'start')), '10 points. 1 feature: 100% full.', 'no'],
        ['PCA: new axes', svg(200, 118, 'A long axis along the points and a short one across', axes(200, 118) + dots(PN, 'A', 5) + arrow(PC.to(-92), PC.to(90), 'cg') + arrow(PC.to(-20, v), PC.to(20, v), 'cw') + t(150, 84, 'PC2', 'tw') + t(128, 24, 'PC1', 'tg')), 'PC1: the largest spread. PC2: across it.', 'nw'],
        ['Keep PC1', svg(200, 118, 'All points lie on one line', axes(200, 118) + PN.map(p => { const q = PC.to(PC.pr(p)); return `<path class="ax" d="M${p.map(num).join(' ')}L${q.map(num).join(' ')}"/>`; }).join('') + arrow(PC.to(-92), PC.to(90), 'cg') + dots(PN.map(p => PC.to(PC.pr(p))), 'G', 5)), `2 numbers become 1. It keeps <b>${Math.floor(PC.keep * 100)}%</b> of the variance.`, 'ok'],
      ]), '', [['The curse', upTo(1), 'With 10 boxes per feature, each new feature makes the space ten times bigger.'], ['New axes', upTo(2), 'PCA turns the axes to the direction of the largest spread.'], ['Keep few', '', 'Too many features: keep the few directions with the most variance.']]); })(),
    code: `from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_digits(return_X_y=True)     # pictures, 64 pixels
pca = PCA(n_components=0.95)            # keep 95% of the variance
small = pca.fit_transform(X)
print(X.shape[1], "->", small.shape[1])     # 64 -> 29`, lang: 'python',
    trap: 'PCA does not choose features. Each new axis is a mix of all of them, so it is hard to explain. It does not use the labels. Scale the features first, if they have different units.',
    points: [['Many features: empty space, more data needed', 'empty|sparse|far|more data|distance|overfit'], ['New axes with the largest spread', 'variance|spread|direction|component|axes|axis'], ['Keep only the first few', 'few|keep|reduc|fewer|95|less (feature|dimension|column)']],
    src: 'https://scikit-learn.org/stable/modules/decomposition.html',
  },
  {
    id: 'ml-tuning', level: 2,
    q: 'What are hyperparameters, and how do you find good ones?',
    a: 'Parameters, such as weights, are learned from the data. Hyperparameters are settings that I choose before training, such as the learning rate or the depth of a tree. Grid search tries all combinations. Random search tries random ones and is often better for the same time. I compare them with cross-validation, never on the test set.',
    pic: (() => { const hill = x => 34 - 26 * Math.exp(-(((x - 128) / 26) ** 2)), pts = [[32, 96], [58, 58], [74, 128], [94, 82], [112, 112], [131, 64], [150, 98], [168, 138], [182, 74]], grid = [44, 100, 156].flatMap(x => [66, 98, 130].map(y => [x, y])), plot = (name, p) => { const best = p.reduce((a, b) => hill(b[0]) < hill(a[0]) ? b : a); return svg(220, 160, name, `<path class="bg" d="M12 38${Array.from({ length: 49 }, (_, i) => `L${12 + i * 4} ${num(hill(12 + i * 4))}`).join('')}V38z"/>` + curve(hill, 12, 204, 'cg') + `<path class="ax" d="M12 46V148H206V46z"/>` + p.map(([x, y]) => `<path class="ax" style="stroke-width:1.5" stroke-dasharray="2 4" d="M${x} ${y}V${num(hill(x))}"/>`).join('') + dots(p, 'A', 6) + `<circle class="ln cg" cx="${best[0]}" cy="${best[1]}" r="11"/>`); };
      return live(gal(2, 1, [
        ['Grid search', plot('Nine points in a grid test only three learning rates', grid), '9 tries, but only <b>3 different</b> learning rates. The top is missed.'],
        ['Random search', plot('Nine random points test nine learning rates', pts), '9 tries, <b>9 different</b> learning rates. Very near the top.', 'ok'],
      ], '<div class="fo z3">Left to right: learning rate (important). Up and down: a setting that does little. Green hill: how good.<br><b>Compare by cross-validation. The test set stays locked.</b></div>'), '.fo{margin-top:10px;text-align:center;font-size:13.5px}',
      [['Grid', upTo(1) + z(2, 0), 'A grid tries all combinations of a few values.'], ['Random', z(2, 0), 'Random points test more values of the important setting.'], ['Compare', '', 'You choose hyperparameters: try many, compare with cross-validation.']]); })(),
    code: `from scipy.stats import loguniform
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import RandomizedSearchCV

X, y = load_breast_cancer(return_X_y=True)
search = RandomizedSearchCV(
    HistGradientBoostingClassifier(random_state=0),
    {"learning_rate": loguniform(0.01, 0.5),
     "max_leaf_nodes": [7, 15, 31]},
    n_iter=8, cv=3, random_state=0)
search.fit(X, y)
print(search.best_params_, round(search.best_score_, 2))`, lang: 'python',
    trap: 'Tuning gives the last few percent. Better data and better features usually give more. If you tune for a long time on the same validation set, you overfit that set too.',
    points: [['Parameters are learned, hyperparameters are chosen', '(learn|train)\\w*.{0,120}(choose|chosen|set|before|setting)|before (the )?training|not learned'], ['Grid search or random search', 'grid|random|bayes|optuna|halving'], ['Compare with cross-validation', 'cross.?valid|validation']],
    src: 'https://scikit-learn.org/stable/modules/grid_search.html',
  },
  {
    id: 'ml-neural-network', level: 2,
    q: 'What is a neural network, and what does one neuron do?',
    a: 'It is a model made of layers of neurons. One neuron multiplies each input by a weight, adds them and a bias, and sends the sum through an activation function. The result goes to the next layer. Training changes the weights so that the loss gets smaller. With hidden layers, the network can learn curves and not only lines.',
    pic: (() => { const L = [[24, [40, 85, 130]], [112, [18, 63, 107, 152]], [200, [40, 85, 130]], [282, [85]]], w = (i, j, k) => 1 + ((i * 7 + j * 5 + k * 3) % 4) * .7;
      const net = L.slice(1).map(([x, ys], l) => g('z' + (l < 2 ? 2 : 3), L[l][1].flatMap((a, j) => ys.map((b, k) => `<path class="ax" style="stroke-width:${num(w(l, j, k))}" d="M${L[l][0]} ${a}L${x} ${b}"/>`)).join(''))).join('') + L.map(([x, ys], l) => g(l === 0 ? 'z1' : l < 3 ? 'z2' : 'z3', dots(ys.map(y => [x, y]), l === 0 ? 'B' : l < 3 ? 'A' : 'G', 13))).join('');
      return live(`<div class="s"><div class="duo">${svg(306, 186, 'Three inputs, two hidden layers and one output', net + t(24, 184, 'inputs', 'sm') + t(156, 184, 'hidden layers', 'tb sm') + t(282, 184, 'output', 'tg sm'))}<div class="side"><div class="f z1"><b>Inputs</b>The features: size, rooms, age.</div><div class="f nw z2"><b>One neuron</b>1. each input × its weight<br>2. add them, add the bias<br>3. activation, for example ReLU</div><div class="f ok z3"><b>Output</b>The prediction: the price. Lines are weights, and training changes them.</div></div></div></div>`, '',
      [['Inputs', z(1), 'The numbers of one example go in.'], ['Hidden layers', z(2), 'Each neuron: weights times inputs, plus bias, then activation.'], ['Output', '', 'Layer by layer to the prediction. Training changes the weights.']]); })(),
    code: `import numpy as np

def relu(z):
    return np.maximum(0, z)

x = np.array([1.0, 2.0])               # two inputs
W1 = np.array([[0.5, -1.0], [1.0, 1.0]])   # two hidden neurons
b1 = np.array([0.0, -1.0])
w2, b2 = np.array([2.0, 3.0]), 0.5

hidden = relu(W1 @ x + b1)             # [0. 2.]
print(hidden, hidden @ w2 + b2)        # [0. 2.] 6.5`, lang: 'python',
    trap: 'For small tables, gradient boosted trees are often as good or better, and faster to train. Neural networks are strong for images, sound and text.',
    points: [['Layers of neurons', 'layer|connected'], ['Weights times inputs, plus bias', 'weight.{0,60}(input|sum|add|multipl|bias)|(multipl|sum|add).{0,60}weight'], ['Then an activation function', 'activation|relu|sigmoid|non.?linear'], ['Training changes the weights', '(train|learn|adjust|updat|chang).{0,50}weight|backprop']],
    src: 'https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers',
  },
  {
    id: 'ml-activation', level: 2,
    q: 'Why does a neural network need activation functions? Which ones do you know?',
    a: 'Without them, many layers together are still only one straight line. The activation makes the network non-linear, so it can learn curves. In hidden layers I use ReLU: it is fast, and it helps against vanishing gradients. At the end I use sigmoid for yes or no, softmax for many classes, and nothing for a number.',
    pic: (() => { const ax = '<path class="ax" d="M6 60H154M80 6V114"/>', plot = (name, f, c) => svg(160, 120, name, ax + curve(f, 10, 150, c, 70));
      return live(gal(4, 2, [
        ['None', plot('A straight line', x => 100 - (x - 10) * .57, 'cr'), '10 layers = still <b>one line</b>', 'no'],
        ['ReLU', plot('Zero for negative numbers, then a line up', x => x < 80 ? 60 : 60 - (x - 80) * .75, 'cg'), '<b>Hidden layers.</b> Negative: 0. Positive: same.', 'ok'],
        ['Sigmoid', plot('An S curve from 0 to 1', x => 60 - 46 * SIG((x - 80) / 11), 'cb'), '<b>Last layer</b>, yes or no: 0 to 1', 'nw'],
        ['Softmax', `<div class="so"><i style="height:60%"><u>0.7</u></i><i style="height:17.1%"><u>0.2</u></i><i style="height:8.6%"><u>0.1</u></i><b>cat</b><b>dog</b><b>bird</b></div>`, '<b>Last layer</b>, many classes: sum is 1', 'nw'],
      ]), '.so{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr auto;gap:2px 6px;aspect-ratio:160/112;align-items:end;text-align:center;margin:4px 0}.so i{display:block;position:relative;background:var(--b);font-style:normal;border-radius:4px 4px 0 0}.so u{position:absolute;left:0;right:0;bottom:100%;font-weight:700;font-size:13px;text-decoration:none}.so b{font-size:13px}@container stage (max-width:460px){.so{align-self:auto}}',
      [['None', upTo(1), 'Lines of lines are lines. More layers do not help.'], ['ReLU', upTo(2), 'ReLU bends the line. Many bends make any curve.'], ['Sigmoid', upTo(3), 'Sigmoid gives a probability for yes or no.'], ['Softmax', '', 'ReLU inside. At the end: sigmoid or softmax for classes.']]); })(),
    trap: 'A ReLU neuron can die: if its input is always negative, it always gives 0 and learns nothing. A smaller learning rate or LeakyReLU helps. Another one is tanh, from -1 to 1.',
    points: [['Without it: only a straight line', 'straight|only (a |one )?line|linear'], ['ReLU in hidden layers', 'relu'], ['Sigmoid for yes or no, softmax for classes', 'sigmoid|softmax']],
    src: 'https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions',
  },
  {
    id: 'ml-backprop', level: 2,
    q: 'How does backpropagation work?',
    a: 'First the forward pass: the data goes through the network, and I calculate the loss. Then the backward pass: with the chain rule it goes from the loss back to the first layer, and finds for each weight how much it changes the loss. That is the gradient. Then the optimizer moves each weight a little against its gradient.',
    pic: live(`<div class="s"><div class="bp"><b class="hd nw z1">1. Forward →</b><div class="ch">x = <b>2</b></div><i class="z1">×</i><div class="ch nw">w = <b>3</b></div><i class="z1">→</i><div class="ch nw z1">prediction <b>6</b></div><i class="z1">→</i><div class="ch no z1">loss (6 − 10)² = <b>16</b></div><b class="hd no z2">2. Backward ←</b><div class="ch no z2 w3">slope for w:<br>−8 × 2 = <b>−16</b></div><i class="z2">←</i><div class="ch no z2 w3">slope for prediction:<br>2 × (6 − 10) = <b>−8</b></div></div><div class="ch ok z3 up"><b>3. Update:</b> w = 3 − 0.05 × (−16) = <b>3.8</b> &nbsp;→&nbsp; prediction 7.6, loss 16 becomes <b>5.8</b></div></div>`,
      `.bp{display:grid;grid-template-columns:auto auto auto auto minmax(0,1fr) auto minmax(0,1.5fr);gap:9px 8px;align-items:center}.bp i{font-style:normal;font-weight:700;text-align:center}.bp .hd{grid-column:1/-1;color:var(--t);font-size:15px}.bp .ch{padding:8px 10px;text-align:center}.bp .w3{grid-column:span 4}.bp .w3+i+.w3{grid-column:span 2}.up{margin-top:14px;padding:9px 12px}@container stage (max-width:460px){.bp{gap:7px 3px;font-size:12.5px;grid-template-columns:auto auto auto auto auto auto minmax(0,1fr)}.bp .ch{padding:6px 4px}.bp .w3+i+.w3{grid-column:span 2}}`,
      [['Forward', z(1), 'Go forward: prediction 6, but the right answer is 10.'], ['Backward', z(2), 'Go back with the chain rule: multiply the slopes.'], ['Update', '', 'Forward: loss. Backward: slopes. Update: the loss gets smaller.']]),
    trap: 'Backpropagation only calculates the gradients. Gradient descent, or another optimizer, uses them to change the weights. These are two steps.',
    points: [['Forward pass: prediction and loss', 'forward'], ['Backward with the chain rule', 'chain rule|backward|back to|from the (loss|output|end)'], ['Finds the gradient for each weight', 'gradient|slope|derivative|how much'], ['The optimizer updates the weights', 'optimi[sz]er|updat|mov|adjust|against']],
    src: 'https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation',
  },
  {
    id: 'ml-pytorch-loop', level: 2,
    q: 'Write a training loop in PyTorch. What do tensors and autograd do?',
    a: 'A tensor is an array that can live on the GPU. Autograd remembers the operations on tensors and calculates the gradients. In the loop I take a batch, get the prediction, and calculate the loss. Then loss.backward() makes the gradients, optimizer.step() changes the weights, and optimizer.zero_grad() clears the gradients for the next batch.',
    pic: { kind: 'flow', loop: true, boxes: [['Batch', '64 rows: X and y'], ['model(X)', 'prediction'], ['loss_fn(pred, y)', 'one number: how wrong'], ['loss.backward()', 'autograd: gradients'], ['optimizer.step()', 'changes the weights'], ['zero_grad()', 'clears the gradients']],
      steps: [{ at: 0, say: 'Take the next batch of tensors.' }, { at: [1, 2], say: 'Forward: prediction and loss.' }, { at: 3, say: 'Autograd goes back and finds the gradient of each weight.' }, { at: 4, tone: 'good', say: 'The optimizer moves the weights one step.' }, { at: 5, tone: 'good', say: 'Predict, loss, backward, step, clear. Then the next batch.' }] },
    code: `import torch
from torch import nn

model = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

for epoch in range(10):
    model.train()
    for X, y in train_loader:        # a DataLoader
        loss = loss_fn(model(X), y)
        loss.backward()
        optimizer.step()
        optimizer.zero_grad()`, lang: 'python',
    trap: 'Without zero_grad() the gradients of all batches are added together. For validation use model.eval() and torch.no_grad(): then dropout is off and no gradients are kept.',
    points: [['Prediction, then loss', 'predict|forward|loss'], ['backward() calculates the gradients', 'backward|autograd'], ['step() changes the weights', '\\bstep\\b|updates? the weight'], ['zero_grad() clears the gradients', 'zero.?_?grad|clear|reset']],
    src: 'https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html',
  },
  {
    id: 'ml-epoch-batch', level: 2,
    q: 'What are epoch, batch size and iteration?',
    a: 'An epoch is one full pass through all the training data. A batch is a small group of rows that goes through the network together. After each batch the weights change once: that is one iteration. With 1,000 rows and a batch size of 250, one epoch has 4 iterations.',
    pic: { kind: 'time', end: 8, rows: [{ name: 'Epoch 1', bars: [[0, 1, '250', 'now'], [1, 2, '250', 'now'], [2, 3, '250', 'now'], [3, 4, '250', 'now']] }, { name: 'Epoch 2', bars: [[4, 5, '250', 'good'], [5, 6, '250', 'good'], [6, 7, '250', 'good'], [7, 8, '250', 'good']] }],
      marks: [[4, 'All 1,000 seen', 'now'], [8, '8 updates', 'good']],
      steps: [{ at: 1, say: 'One batch: 250 rows, then the weights change once.' }, { at: 4, say: 'Four batches: all 1,000 rows. That is one epoch.' }, { at: 8, say: '1,000 rows, batch 250: 4 updates in each epoch.' }] },
    code: `import math

rows, batch_size, epochs = 1050, 250, 2
updates = math.ceil(rows / batch_size)     # the last batch is small
print(updates, updates * epochs)           # 5 10`, lang: 'python',
    trap: 'A bigger batch needs more memory and gives fewer updates. A small batch is noisier. Mix the rows in each epoch, and stop when the validation loss does not get better.',
    points: [['Epoch: all the data once', '(all|full|whole|entire|complete).{0,40}(data|pass|set)|epoch.{0,50}(once|all|full)'], ['Batch: a small group of rows', 'batch.{0,70}(small|group|part|number|subset|sample|rows|example)'], ['One batch is one update: an iteration', 'iteration|updat|weights change|one step']],
    src: 'https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters',
  },
  {
    id: 'ml-dropout', level: 2,
    q: 'What is dropout, and what happens to it at prediction time?',
    a: 'Dropout is regularization for neural networks. In each training step it switches off random neurons, for example 30%. So the network cannot depend on a few neurons, and overfits less. At prediction time dropout is off: all neurons work. In PyTorch I call model.eval() for that.',
    pic: (() => { const L = [[26, [40, 86, 132]], [100, [18, 63, 108, 153]], [174, [18, 63, 108, 153]], [240, [86]]], net = (name, off) => { const dead = (l, k) => off.some(([a, b]) => a === l && b === k); return svg(264, 172, name, L.slice(1).flatMap(([x, ys], l) => L[l][1].flatMap((a, j) => ys.map((b, k) => dead(l, j) || dead(l + 1, k) ? '' : `<path class="ax" d="M${L[l][0]} ${a}L${x} ${b}"/>`))).join('') + L.map(([x, ys], l) => ys.map((y, k) => dead(l, k) ? `<g opacity=".55"><circle class="J da" cx="${x}" cy="${y}" r="13"/></g>` + star([x, y], 'cr') : dots([[x, y]], l === 0 ? 'B' : l < 3 ? 'A' : 'G', 13)).join('')).join('')); };
      return live(gal(2, 1, [
        ['Training: random neurons off', net('Three neurons are switched off', [[1, 1], [2, 0], [2, 3]]), 'Every step switches off <b>other</b> neurons. No neuron is a star.', 'nw'],
        ['Prediction: all neurons on', net('All neurons are switched on', []), '<code>model.eval()</code> switches dropout off.', 'ok'],
      ]), 'code{font:600 13px var(--m)}.star{}', [['Training', upTo(1), 'In training, random neurons are off in each step.'], ['Prediction', '', 'Off at random in training. All on for prediction.']]); })(),
    code: `import torch
from torch import nn

drop = nn.Dropout(p=0.5)
x = torch.ones(6)

drop.train()
print(drop(x))     # about half are 0, the others are 2
drop.eval()
print(drop(x))     # all are 1`, lang: 'python',
    trap: 'In training, PyTorch makes the values that stay bigger: divided by 1 - p. So the sum stays about the same at prediction time. If you forget model.eval(), the same input gives different answers.',
    points: [['Switches off random neurons in training', '(random|off|drop|ignor|zero).{0,60}(neuron|unit|node|activation)|random'], ['Against overfitting', 'overfit|regulari[sz]|generali[sz]|depend|rely'], ['Off at prediction: all neurons work', 'eval|(predict|inference|test).{0,40}(off|all|not|disabled)|all neurons']],
    src: 'https://docs.pytorch.org/docs/stable/generated/torch.nn.Dropout.html',
  },
  {
    id: 'ml-cnn', level: 2,
    q: 'How does a convolutional neural network (CNN) see an image? What is the output size of a layer?',
    a: 'A small filter slides over the image and looks for one pattern, such as an edge. The result is a map of where the pattern is. The first layers find edges, later layers find shapes and objects. Pooling makes the maps smaller. The output size is: width minus filter plus 2 times padding, divided by stride, plus 1.',
    pic: (() => { const im = [0, 0, 0, 1, 1], F = [-1, 0, 1], out = [0, 1, 2].map(c => F.reduce((s, f, i) => s + f * im[c + i] * 3, 0)), cells = (n, m, f) => Array.from({ length: n * m }, (_, i) => f(i % m, Math.floor(i / m))).join('');
      return live(`<div class="s"><div class="cn"><section class="z1"><b>Image 5 × 5</b><div class="gr" style="--k:5">${cells(5, 5, (x, y) => `<i class="${im[x] ? 'w' : 'd'} ${x > 0 && x < 4 && y < 3 ? 'win' : ''}">${im[x]}</i>`)}</div></section><i class="op z2">×</i><section class="z2"><b>Filter 3 × 3</b><div class="gr" style="--k:3">${cells(3, 3, x => `<i class="fi">${String(F[x]).replace('-', '−')}</i>`)}</div></section><i class="op z3">→</i><section class="z3"><b>Map 3 × 3</b><div class="gr" style="--k:3">${cells(3, 3, x => `<i class="${out[x] ? 'hit' : 'fi'}">${out[x]}</i>`)}</div></section></div><div class="fo z4"><b>(5 − 3 + 2 × 0) / 1 + 1 = 3</b> &nbsp; (width − filter + 2 × padding) / stride + 1</div><div class="row st z4"><span class="ch">Image</span>→<span class="ch nw">Edges</span>→<span class="ch nw">Shapes</span>→<span class="ch nw">Objects</span>→<span class="ch ok">"cat"</span></div></div>`,
      `.cn{display:flex;align-items:center;justify-content:center;gap:14px}.cn section{text-align:center}.cn b{display:block;margin-bottom:5px;font-size:13.5px}.gr{display:grid;grid-template-columns:repeat(var(--k),28px);gap:3px;justify-content:center}.gr i{display:grid;place-items:center;height:28px;font:600 13px/1 var(--m);border-radius:4px;background:var(--f)}.gr .w{background:currentColor;color:var(--live-ink,#111)}.gr .w{color:inherit;background:color-mix(in srgb,currentColor 30%,var(--bg))}.gr .win{outline:2.5px solid var(--b);outline-offset:-2px}.gr .fi{border:1.5px solid var(--l)}.gr .hit{background:var(--g);color:var(--bg);font-weight:700}.op{font-style:normal;font-weight:700;font-size:18px}.fo{margin-top:12px;text-align:center;font-size:13.5px}.st{justify-content:center;margin-top:10px}@container stage (max-width:460px){.cn{gap:6px}.gr{grid-template-columns:repeat(var(--k),19px);gap:2px}.gr i{height:19px;font-size:11.5px}.cn b{font-size:12.5px}.st{gap:5px}.st .ch{padding:3px 6px;font-size:13px}}`,
      [['Image', z(1), 'An image is numbers: one number for each pixel.'], ['Filter', z(2), 'A small filter slides over it, 3 by 3 pixels at once.'], ['Map', z(3), 'Big numbers where the pattern is: here is the edge.'], ['Layers', '', 'Filters slide and find patterns: edges, then shapes, then objects.']]); })(),
    code: `def size(width, kernel, padding=0, stride=1):
    return (width - kernel + 2 * padding) // stride + 1

print(size(5, 3))                # 3
print(size(224, 3, padding=1))   # 224   the size stays the same
print(size(224, 2, stride=2))    # 112   pooling: the half`, lang: 'python',
    trap: 'Why not a normal layer? A filter uses the same few weights everywhere, so a CNN has far fewer weights, and it finds the pattern at any place in the image.',
    points: [['A filter slides and finds a pattern', 'filter|kernel|slid|convol'], ['First edges, later shapes and objects', 'edge|shape|object|simple.{0,30}complex'], ['Pooling makes the maps smaller', 'pool|smaller|downsampl'], ['Output: (W - F + 2P) / S + 1', '(padding|stride).{0,60}(stride|padding|1|one)|\\+ ?2 ?p']],
    src: 'https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html',
  },

  {
    id: 'ml-ann-cnn-rnn', level: 2,
    q: 'What is the difference between ANN, CNN and RNN? When do you use which?',
    a: 'A plain ANN connects every input to every neuron: I use it for tables. A CNN slides small filters over the input and finds patterns at any place: images. An RNN reads step by step and carries a memory: time series and other sequences. For text, transformers have mostly replaced RNNs, because they look at all words at once.',
    pic: (() => { const ds = (pts, c, r = 7) => dots(pts, c, r), I = [22, 48, 74, 100], N = [35, 61, 87];
      const annp = svg(170, 122, 'Every input is connected to every neuron', I.flatMap(a => N.map(b => `<path class="ax" style="stroke-width:1.5" d="M34 ${a}L92 ${b}"/>`)).join('') + N.map(b => `<path class="ax" style="stroke-width:1.5" d="M92 ${b}L142 61"/>`).join('') + ds(I.map(y => [34, y]), 'B') + ds(N.map(y => [92, y]), 'A') + ds([[142, 61]], 'G'));
      const cnnp = svg(170, 122, 'A small window slides over an image', Array.from({ length: 25 }, (_, i) => box(12 + (i % 5) * 18, 17 + Math.floor(i / 5) * 18, 16, 16, i % 5 > 2 ? 'N' : 'bn')).join('') + `<rect class="ln cb" x="28" y="15" width="56" height="56"/>` + line([[90, 43], [112, 52]], 'cb') + Array.from({ length: 9 }, (_, i) => box(116 + (i % 3) * 16, 40 + Math.floor(i / 3) * 16, 14, 14, i % 3 ? 'G' : 'bn')).join('') + `<path class="ln cb da" style="stroke-width:2.5" d="M34 112H76M70 106l7 6-7 6"/>`);
      const rnnp = svg(170, 122, 'One step after the other, with a memory between them', [0, 1, 2].map(i => { const x = 32 + i * 53; return `<path class="ax" d="M${x} 90V72"/>` + (i < 2 ? line([[x + 15, 55], [x + 36, 55]], 'cw') + line([[x + 30, 49], [x + 36, 55], [x + 30, 61]], 'cw') : '') + `<rect class="A" x="${x - 14}" y="41" width="28" height="28" rx="5"/>` + t(x, 107, 'day ' + (i + 1), 'sm'); }).join('') + t(85, 27, 'memory →', 'tw'));
      const W = [22, 64, 106, 148], trp = svg(170, 122, 'All words look at all other words at once', W.flatMap((a, i) => W.slice(i + 1).map(b => `<path class="ln cg" style="stroke-width:2" d="M${a} 78Q${(a + b) / 2} ${78 - (b - a) * .95} ${b} 78"/>`)).join('') + ds(W.map(x => [x, 80]), 'A', 8) + ['the', 'cat', 'sat', 'down'].map((w, i) => t(W[i], 107, w, 'sm')).join(''));
      return live(gal(4, 2, [
        ['ANN', annp, 'All connected.<br><b>Tables:</b> price, risk', 'nw'],
        ['CNN', cnnp, 'A small filter slides.<br><b>Images</b>', 'nw'],
        ['RNN', rnnp, 'Step by step, with a memory.<br><b>Time series</b>', 'nw'],
        ['Transformer', trp, 'All words at once.<br><b>Text:</b> replaced most RNNs', 'ok'],
      ]), '', [['ANN', upTo(1), 'ANN: every input goes to every neuron. For tables.'], ['CNN', upTo(2), 'CNN: a small filter slides over the image.'], ['RNN', upTo(3), 'RNN: one step after the other, with a memory.'], ['Transformer', '', 'Tables: ANN. Images: CNN. Time series: RNN. Text: transformer.']]); })(),
    code: `def dense(inputs, neurons):
    return (inputs + 1) * neurons          # + 1 for the bias

def conv(kernel, channels, filters):
    return (kernel * kernel * channels + 1) * filters

print(dense(28 * 28, 32))    # one image of 28 x 28 pixels
print(conv(3, 1, 32))        # far fewer weights to learn
# 25120
# 320`, lang: 'python',
    trap: 'ANN is also the general name for all neural networks. A CNN and an RNN are ANNs too. Here people mean the plain one, also called MLP or feed-forward network. And for tables, boosted trees are often as good.',
    points: [['ANN: everything connected, for tables', '(\\bann\\b|\\bmlp\\b|plain|feed.?forward|dense|fully.?connected|basic|normal|simple).{0,130}(table|tabular|connect|every|number|general|simple|row|structured|one direction|forward)'], ['CNN: filters, for images', '(cnn|convol).{0,130}(image|picture|photo|filter|pattern|spatial|video|vision)'], ['RNN: memory, for sequences', '(rnn|recurrent).{0,130}(sequen|memory|time|step|text|previous|past|order|speech|remember|loop|before)'], ['Text today: transformers', 'transformer|attention']],
    src: 'https://docs.pytorch.org/tutorials/beginner/introyt/modelsyt_tutorial.html',
  },

  // ---------- 3 hard ----------
  {
    id: 'ml-gradient-boosting', level: 3,
    q: 'How does gradient boosting, such as XGBoost, work? Which settings matter most?',
    a: 'It starts with a simple guess. Then it adds small trees one by one, and each new tree learns the errors that are left. A learning rate makes each tree count only a little. The most important settings are the learning rate, the number of trees and their depth. Early stopping finds the number of trees.',
    pic: (() => { const plot = (n, name) => svg(200, 124, name, axes(200, 124) + dots(GX.map((x, i) => [x, GY[i]]), 'A', 5) + boost(n)); return live(gal(3, 1, [
      ['1 tree', plot(1, 'One step, far from many points'), 'One question. Large errors are left.', 'nw'],
      ['5 trees', plot(5, 'Some steps that follow the points'), 'Each tree learns the <b>errors</b> of the sum before it.', 'nw'],
      ['60 trees', plot(60, 'Steps that go through almost every point'), 'Now it learns the noise: <b>stop earlier</b>.', 'no'],
    ], '<div class="fo z3"><b>prediction = first guess + rate × tree 1 + rate × tree 2 + …</b></div>'), '.fo{margin-top:12px;text-align:center}', [['1 tree', upTo(1) + z(2, 0), 'The first small tree is a weak model.'], ['5 trees', upTo(2) + z(2, 0), 'Each new tree corrects the errors that are left.'], ['Too many', '', 'Add small trees that fix errors. Stop before it learns noise.']]); })(),
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import cross_val_score

X, y = load_breast_cancer(return_X_y=True)
model = HistGradientBoostingClassifier(
    learning_rate=0.05,      # smaller rate needs more trees
    max_iter=500,            # at most 500 trees
    early_stopping=True,     # stop when it does not get better
    random_state=0)
print(cross_val_score(model, X, y).mean().round(2))    # 0.96`, lang: 'python',
    trap: 'What is special in XGBoost? It has regularization in its loss, uses the first and the second derivative, handles missing values by itself, and is fast. Say one of these if they ask "why XGBoost".',
    points: [['Trees are added one by one', 'one by one|sequen|one after|add\\w* (small |new |weak )?tree|step by step'], ['Each new tree learns the errors that are left', 'error|residual|mistake|gradient of'], ['Learning rate, number of trees, depth', 'learning rate|shrinkage|\\beta\\b|depth|number of trees|n_estimators'], ['Early stopping', 'early.?stop|overfit']],
    src: 'https://xgboost.readthedocs.io/en/stable/tutorials/model.html',
  },
  {
    id: 'ml-vanishing-gradient', level: 3,
    q: 'What are vanishing and exploding gradients, and what do you do against them?',
    a: 'In backpropagation the gradient is multiplied in every layer. If the numbers are below 1, it gets almost zero in the first layers, and they stop learning: it vanishes. If they are above 1, it explodes. Against vanishing I use ReLU, good start weights, normalization and skip connections. Against exploding I use gradient clipping.',
    pic: (() => { const bar = (v, c) => `<i class="${c}" style="--v:${Math.max(.6, v * 100)}%"></i>`, vals = [5, 4, 3, 2, 1];
      return live(`<div class="s"><div class="vg"><b>Layer</b><b class="cr2">Sigmoid: slope at most 0.25</b><b class="cg2">ReLU: slope 1 when active</b>${vals.map((l, i) => { const v = .25 ** (i + 1), c = `z${i < 1 ? 1 : i < 4 ? 2 : 3}`; return `<b class="${c}">${l}${l === 5 ? ' (last)' : l === 1 ? ' (first)' : ''}</b><div class="${c}">${bar(v, 'r')}<em>${v.toFixed(3)}</em></div><div class="${c}">${bar(.8, 'g')}<em>1</em></div>`; }).join('')}</div><div class="fo z4"><span class="ch no">Vanishes: the first layers do not learn</span> <span class="ch ok">ReLU, good start weights, normalization, skip connections</span> <span class="ch ok">Explodes: clip the gradient</span></div></div>`,
      `.vg{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:7px 14px;align-items:center}.vg div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center}.vg i{display:block;height:18px;width:var(--v);border-radius:3px;background:var(--r)}.vg .g{background:var(--g)}.vg em{font:600 13px var(--m)}.cr2{color:var(--r)}.cg2{color:var(--g)}.fo{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px;font-size:13.5px}`,
      [['Last layer', z(1), 'Start at the end of the network and go back.'], ['Going back', z(2), 'The sigmoid slope is at most 0.25, so each layer usually shrinks the gradient.'], ['First layer', z(3), 'After 5 layers only 0.001 is left. It learns nothing.'], ['What helps', '', 'Many small factors: it vanishes. ReLU and normalization keep it alive.']]); })(),
    code: `import numpy as np

def slope(z):                      # derivative of the sigmoid
    s = 1 / (1 + np.exp(-z))
    return s * (1 - s)

print(slope(0.0))                  # 0.25   the biggest value
print(slope(0.0) ** 10)            # 9.5367431640625e-07

# PyTorch, against exploding: between backward() and step()
# nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)`, lang: 'python',
    trap: 'How do you see it? Vanishing: the loss stops falling early, and the gradients of the first layers are near zero. Exploding: the loss jumps or becomes nan.',
    points: [['Gradients are multiplied layer by layer', 'multipl|product|chain rule'], ['Too small: the first layers stop learning', '(first|early|lower) layers?|stop learning|almost zero|very small|near zero|not learn'], ['ReLU, normalization, skip connections', 'relu|normali[sz]|skip|residual|initiali[sz]|start weights|lstm'], ['Exploding: gradient clipping', 'clip']],
    src: 'https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation',
  },
  {
    id: 'ml-weights-nan', level: 3,
    q: 'What happens if all weights start with the same value? And what do you check when the loss is NaN?',
    a: 'If all weights are equal, all neurons in a layer calculate the same and get the same gradient. So the layer works like one neuron. Weights must start with small random numbers. If the loss is NaN, I lower the learning rate, check the data for missing values and the code for log of 0, and clip the gradients.',
    pic: (() => { const net = (name, ws, cs) => { const A = [40, 92], Bs = [24, 66, 108]; return svg(200, 132, name, A.flatMap((a, j) => Bs.map((b, k) => `<path class="ln ${cs[(j * 3 + k) % cs.length]}" style="stroke-width:${ws[(j * 3 + k) % ws.length]}" d="M28 ${a}L150 ${b}"/>`)).join('') + dots(A.map(y => [28, y]), 'B', 13) + dots(Bs.map(y => [150, y]), 'A', 15)) + '' };
      const label = (s, v) => s.replace('</svg>', v.map((x, i) => `<text class="on" x="150" y="${29 + i * 42}" text-anchor="middle">${x}</text>`).join('') + '</svg>');
      return live(gal(3, 1, [
        ['All weights equal', label(net('All lines are equal, all neurons give 7', [3], ['cr']), [7, 7, 7]), 'Three neurons, one result. They <b>stay equal</b>.', 'no'],
        ['Small random weights', label(net('All lines are different, all neurons give different numbers', [1.5, 5, 2.5, 4, 1.5, 3], ['cg']), [2, 9, 4]), 'Each neuron learns <b>something else</b>. He for ReLU, Xavier for tanh.', 'ok'],
        ['Loss is NaN?', '<ol class="nl"><li>Learning rate too high</li><li>NaN or infinity in the data</li><li>log(0) or division by 0</li><li>Exploding gradients: clip</li></ol>', 'Check them in this order.', 'wt'],
      ]), '.pl .on{fill:var(--bg)}.nl{margin:8px 0;padding-left:20px;display:grid;gap:7px;line-height:1.3}@container stage (max-width:460px){.gal.one>.p:has(.nl){display:block}}', [['Equal', upTo(1), 'Equal weights: every neuron does the same, for ever.'], ['Random', upTo(2), 'Random weights: every neuron can learn something different.'], ['NaN', '', 'Start random. NaN: rate, data, log of zero, clipping.']]); })(),
    code: `import numpy as np

x = np.array([1.0, 2.0])
same = np.full((3, 2), 0.5)              # 3 neurons, equal weights
print(same @ x)                          # [1.5 1.5 1.5]

rng = np.random.default_rng(0)
he = rng.normal(0, np.sqrt(2 / 2), (3, 2))   # He: sqrt(2 / inputs)
print((he @ x).round(1))                 # three different numbers

print(np.isnan(x).any(), np.isinf(x).any())  # check the data`, lang: 'python',
    trap: 'The biases may start at 0. That is no problem when the weights are random. In PyTorch the layers already start with random weights.',
    points: [['All neurons stay the same', 'same|equal|identical|symmetr|like one neuron'], ['Start with small random numbers', 'random|\\bhe\\b|xavier|glorot|kaiming'], ['NaN: lower the learning rate', 'learning rate'], ['NaN: check data, log of 0, clip', 'missing|clip|log|infinity|data|divi']],
    src: 'https://docs.pytorch.org/docs/stable/nn.init.html',
  },
  {
    id: 'ml-batch-norm', level: 3,
    q: 'What does batch normalization do, and how is layer normalization different?',
    a: 'Normalization brings the values inside the network to mean 0 and standard deviation 1. Then two learned numbers can stretch and move them. Training is faster and more stable. Batch norm does it for each feature over all examples of the batch. Layer norm does it for each example over its features, independent of the batch.',
    pic: (() => { const grid = (f) => `<div class="gd">${Array.from({ length: 20 }, (_, i) => `<i class="${f(i % 5, Math.floor(i / 5)) ? 'x' : ''}"></i>`).join('')}</div>`;
      return live(`<div class="s"><div class="row nz z1"><span class="ch">10</span><span class="ch">20</span><span class="ch">30</span><span class="ch">40</span><i class="ar">− mean, / std →</i><span class="ch ok">−1.3</span><span class="ch ok">−0.4</span><span class="ch ok">0.4</span><span class="ch ok">1.3</span></div><div class="gal" style="--c:2;--n:2"><section class="p nw z2"><b class="k">Batch norm: down</b><div class="ft">features →</div>${grid((x, y) => x === 1)}<span class="note">One <b>feature</b>, all examples. For CNNs, with big batches. At prediction it uses saved averages.</span></section><section class="p ok z3"><b class="k">Layer norm: across</b><div class="ft">features →</div>${grid((x, y) => y === 1)}<span class="note">One <b>example</b>, all features. For text and RNNs. The same in training and prediction.</span></section></div></div>`,
      `.nz{justify-content:center;margin-bottom:14px}@container stage (max-width:460px){.nz{gap:5px}.nz .ch{padding:3px 6px;font-size:13px}.nz .ar{flex-basis:100%;text-align:center}}.ar{font-style:normal;padding:0 4px}.gd{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin:3px 0 7px;border-left:0}.gd i{height:16px;border-radius:3px;background:var(--f)}.gd .x{background:var(--t)}.ft{font-size:12.5px}.gd{position:relative}`,
      [['Normalize', z(1), 'Take away the mean, divide by the standard deviation.'], ['Batch norm', z(2), 'Batch norm: one feature, over all rows of the batch.'], ['Layer norm', '', 'Batch norm goes down the batch. Layer norm goes across one example.']]); })(),
    code: `import numpy as np

batch = np.array([[10., 1.], [20., 3.], [30., 2.], [40., 6.]])
def norm(x, axis):
    mean = x.mean(axis=axis, keepdims=True)
    return (x - mean) / (x.std(axis=axis, keepdims=True) + 1e-5)

print(norm(batch, axis=0)[:, 0].round(1))   # batch norm, feature 1
# [-1.3 -0.4  0.4  1.3]
print(norm(batch, axis=1)[0].round(1))      # layer norm, example 1
# [ 1. -1.]`, lang: 'python',
    trap: 'Batch norm works differently in training and prediction. In PyTorch, if you forget model.eval(), one answer depends on the other rows in the batch. With a very small batch use layer norm.',
    points: [['Values get mean 0 and standard deviation 1', 'mean|standard deviation|variance|\\bstd\\b|normali[sz]e.{0,40}(value|input|activation)'], ['Training is faster and more stable', 'fast|stable|higher learning rate|smooth'], ['Batch norm: each feature over the batch', '(over|across|along).{0,40}batch|feature.{0,60}batch|batch.{0,80}(feature|example)'], ['Layer norm: over the features of one example', 'layer.?norm.{0,120}(example|feature|sample|row|not depend|independen)']],
    src: 'https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm1d.html',
  },
  {
    id: 'ml-optimizers', level: 3,
    q: 'Which optimizers do you know? What is the difference between SGD, momentum and Adam?',
    a: 'SGD takes a step against the gradient of one batch, with the same rate for all weights, so it can zigzag. Momentum adds part of the last step, so it gets speed in the right direction. Adam also gives each weight its own step size. I start with Adam or AdamW, because it needs little tuning.',
    pic: live(gal(3, 1, [
      ['SGD', valley('The path goes up and down and is slow', (x, y, gx, gy) => [x - .13 * gx, y - .13 * gy]), 'The same rate for all weights. Zigzags in a narrow valley.', 'no'],
      ['Momentum', valley('The path swings and gets faster', (x, y, gx, gy, m) => { m.x = .6 * (m.x || 0) + gx; m.y = .6 * (m.y || 0) + gy; return [x - .1 * m.x, y - .1 * m.y]; }), 'Keeps a part of the last step, like a heavy ball.', 'nw'],
      ['Adam', valley('The path goes almost straight to the lowest point', (x, y, gx, gy, m, i) => { const s = (k, v) => { m[k] = .7 * (m[k] || 0) + .3 * v; m[k + 2] = .9 * (m[k + 2] || 0) + .1 * v * v; return .13 * (m[k] / (1 - .7 ** i)) / Math.sqrt(m[k + 2] / (1 - .9 ** i) + 1e-8); }; return [x - s('x', gx), y - s('y', gy)]; }), 'Momentum, and an own step size for each weight. Good first choice.', 'ok'],
    ], '<div class="fo">16 steps from the same start. <b class="gr2">✕</b> is the lowest loss.</div>'), '.fo{margin-top:10px;text-align:center;font-size:13.5px}.gr2{color:var(--g)}', [['SGD', upTo(1), 'SGD goes from side to side and is slow.'], ['Momentum', upTo(2), 'Momentum remembers the direction and gets faster.'], ['Adam', '', 'Adam: momentum plus an own step size for each weight.']]),
    code: `import torch
from torch import nn

model = nn.Linear(10, 1)
p = model.parameters
sgd = torch.optim.SGD(p(), lr=0.01)
momentum = torch.optim.SGD(p(), lr=0.01, momentum=0.9)
adam = torch.optim.Adam(p(), lr=1e-3)
adamw = torch.optim.AdamW(p(), lr=1e-3, weight_decay=0.01)`, lang: 'python',
    trap: 'Adam still needs a good learning rate: 0.001 is only the usual start. AdamW is Adam with weight decay done apart from the gradient. It is the usual choice for large networks.',
    points: [['SGD: one rate for all weights', 'sgd.{0,120}(same|batch|gradient|simple|fixed|one|zigzag|slow)'], ['Momentum: remembers the last steps', 'momentum.{0,110}(last|previous|past|speed|direction|accumulat|velocity|faster|part)'], ['Adam: own step size for each weight', 'adam.{0,120}(each (weight|parameter)|own|adaptive|per.?parameter|step size|learning rate)']],
    src: 'https://docs.pytorch.org/docs/stable/optim.html',
  },
  {
    id: 'ml-rnn-lstm', level: 3,
    q: 'What is an RNN, and what does an LSTM do better?',
    a: 'An RNN reads a sequence one step at a time and carries a hidden state, a small memory, to the next step. In long sequences the gradients vanish, so it forgets the beginning. An LSTM has an extra cell memory and three gates: what to forget, what to add, and what to show. So it remembers for longer.',
    pic: (() => { const seq = (name, keep, lstm) => svg(260, 142, name, [0, 1, 2, 3, 4].map(i => { const x = 10 + i * 50, h = 62 * keep ** i; return `<rect class="ax" x="${x}" y="22" width="34" height="62"/>` + box(x, 84 - h, 34, h, lstm ? 'G' : i > 2 ? 'R' : 'A') + (i < 4 ? line([[x + 37, 53], [x + 46, 53]], 'cl') : '') + (lstm ? [0, 1, 2].map(k => `<rect class="ln cg wh" x="${x + k * 12}" y="92" width="9" height="13"/>`).join('') : '') + t(x + 17, 126, 'day ' + (i + 1), 'sm'); }).join('') + t(10, 14, lstm ? 'memory of day 1: still there' : 'memory of day 1: fades', lstm ? 'tg sm' : 'tr sm', 'start'));
      return live(gal(2, 1, [
        ['RNN: one small memory', seq('The memory of day 1 gets smaller with every day', .5, false), 'It is written again in every step. In long sequences the gradient vanishes, and the start is <b>forgotten</b>.', 'no'],
        ['LSTM: memory with 3 gates', seq('The memory of day 1 stays, and each day has three gates', .95, true), '<b>Forget</b> gate: what goes out. <b>Input</b> gate: what comes in. <b>Output</b> gate: what is shown now.', 'ok'],
      ]), '@container stage (max-width:460px){.gal.one>.p{display:block}.gal.one .pl .sm{font-size:13px}}', [['RNN', upTo(1), 'An RNN goes day by day and forgets the beginning.'], ['LSTM', '', 'Forget, input and output gates protect the memory for longer.']]); })(),
    code: `import torch
from torch import nn

# 8 sequences, 30 days each, 5 numbers per day
x = torch.randn(8, 30, 5)
lstm = nn.LSTM(input_size=5, hidden_size=32, batch_first=True)

out, (h, c) = lstm(x)
print(out.shape)    # [8, 30, 32]   one output for each day
print(h.shape)      # [1, 8, 32]    the last hidden state
print(c.shape)      # [1, 8, 32]    the cell memory`, lang: 'python',
    trap: 'A GRU is a simpler LSTM with two gates. An RNN reads step by step, so it is hard to run in parallel. For long text, transformers have mostly replaced it. For small sensor or time data it is still useful.',
    points: [['RNN: step by step, with a hidden state', 'one (step|word|item)|step by step|sequen|hidden state|memory'], ['RNN forgets the beginning: vanishing gradient', 'forget|vanish|long'], ['LSTM: gates decide what to keep', 'gate'], ]
    , src: 'https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html',
  },
  {
    id: 'ml-transfer-learning', level: 3,
    q: 'What is transfer learning, and when do you use it?',
    a: 'I take a model that was trained on a very large data set, and use it for my own task. I freeze its layers, which already know edges and shapes, and train only a new last layer. With more data, I also train the upper layers with a small learning rate: fine-tuning. It is good with little data.',
    pic: live(`<div class="s"><div class="tl"><section class="p z1"><b class="k">Big model</b><span class="note">1.2 million photos</span><div class="ly"><span class="ch top">1,000 classes</span><span class="ch">objects</span><span class="ch">shapes</span><span class="ch">edges</span></div></section><i class="ar z2">→</i><section class="p nw z2"><b class="k">Freeze it</b><span class="note">500 photos of food</span><div class="ly"><span class="ch ok top"><b>momo or pizza?</b></span><span class="ch lk">objects</span><span class="ch lk">shapes</span><span class="ch lk">edges</span></div><span class="note">Train <b>only the new last layer</b>.</span></section><i class="ar z3">→</i><section class="p ok z3"><b class="k">Fine-tune</b><span class="note">5,000 photos of food</span><div class="ly"><span class="ch ok top"><b>momo or pizza?</b></span><span class="ch ok">objects</span><span class="ch lk">shapes</span><span class="ch lk">edges</span></div><span class="note">Train the <b>upper layers</b> too, with a small rate.</span></section></div><div class="row lg"><span class="ch ok">trained now</span><span class="ch lk">frozen</span></div></div>`,
      `.tl{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center}.tl .p{align-self:stretch}.ar{font-style:normal}.ly{display:grid;gap:5px;margin:8px 0}.ly .ch{text-align:center}.lk{border-style:dashed}.lk::before{content:"";display:inline-block;width:9px;height:8px;margin-right:6px;border-radius:2px;background:currentColor;box-shadow:0 -5px 0 -2px var(--bg),0 -5px 0 -.5px currentColor;vertical-align:-1px}.lg{margin-top:10px;font-size:13px}@container stage (max-width:460px){.tl{gap:4px}.tl .ar{display:none}.tl{grid-template-columns:repeat(3,minmax(0,1fr))}.ly .ch{padding:4px 2px;font-size:12.5px}.tl .p{padding:6px}.lk::before{margin-right:4px}}`,
      [['Big model', z(1), 'Someone trained a big model on a million photos.'], ['Freeze', z(2), 'Keep what it knows. Train only a new last layer.'], ['Fine-tune', '', 'Little data: new last layer only. More data: upper layers too.']]),
    code: `from torch import nn
from torchvision import models

model = models.resnet18(weights="IMAGENET1K_V1")
for p in model.parameters():
    p.requires_grad = False          # freeze all layers

# a new last layer for 2 classes; new layers can learn
model.fc = nn.Linear(model.fc.in_features, 2)`, lang: 'python',
    trap: 'Prepare your images exactly like the big model did: same size and same normalization. In fine-tuning use a small learning rate. A high one destroys what the model already knows.',
    points: [['Use a model trained on much data', 'pre.?trained|already trained|was trained|large data|big model|existing model'], ['Freeze layers, train a new last layer', 'freez|frozen|last layer|new (head|layer)|final layer'], ['Fine-tune with a small learning rate', 'fine.?tun|small learning rate|low learning rate'], ['Good with little data', 'little data|few|small (data|dataset)|less data|limited']],
    src: 'https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html',
  },
  {
    id: 'ml-explain-model', level: 3,
    q: 'How do you explain why a model made a prediction?',
    a: 'For the whole model I use permutation importance: I mix one column and see how much the score falls. A big fall means an important feature. For one prediction I use SHAP values, which show how much each feature pushed it up or down. If explaining is a must, I take a simple model, such as a small tree.',
    pic: (() => { const D = [['blood fat (s5)', .204], ['body mass (bmi)', .176], ['blood pressure (bp)', .088], ['sex', .056]];
      return live(`<div class="s"><div class="gal ex" style="--c:2;--n:1"><section class="p nw z1"><b class="k">Whole model: mix one column</b><div class="im">${D.map(([n, v]) => `<span>${n}</span><i style="--v:${num(v / .204 * 100)}%"></i><b>${v}</b>`).join('')}</div><span class="note">How much the score falls when this column is mixed. <b>Longer: more important.</b></span></section><section class="p ok z2"><b class="k">One person: SHAP</b><div class="sh"><span>average</span><b>150</b><span>blood fat</span><i class="u" style="--x:0%;--y:52%">+40</i><span>body mass</span><i class="u" style="--x:52%;--y:26%">+20</i><span>pressure</span><i class="d" style="--x:58%;--y:20%">−15</i><span>prediction</span><b>195</b></div><span class="note">Each feature pushes the answer <b>up or down</b>. (Example numbers)</span></section></div></div>`,
      `.im{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:9px 8px;align-items:center;margin:10px 0;font-size:13.5px}.im i{display:block;height:17px;width:var(--v);background:var(--b);border-radius:3px}.sh{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 10px;align-items:center;margin:10px 0;font-size:13.5px}.sh i{margin-left:var(--x);width:var(--y);min-width:34px;font-style:normal;font-weight:700;text-align:center;color:var(--bg);border-radius:3px;font-size:13px;line-height:19px}.sh .u{background:var(--b)}.sh .d{background:var(--r)}`,
      [['Whole model', z(1), 'Mix one column. If the score falls much, it is important.'], ['One answer', '', 'Whole model: permutation importance. One answer: SHAP.']]); })(),
    code: `from sklearn.datasets import load_diabetes
from sklearn.inspection import permutation_importance
from sklearn.linear_model import Ridge
from sklearn.model_selection import train_test_split

data = load_diabetes()
X1, X2, y1, y2 = train_test_split(data.data, data.target,
                                  random_state=0)
model = Ridge(alpha=0.01).fit(X1, y1)
r = permutation_importance(model, X2, y2, n_repeats=30,
                           random_state=0)
for i in r.importances_mean.argsort()[::-1][:2]:
    print(data.feature_names[i], r.importances_mean[i].round(2))
# s5 0.2, bmi 0.18`, lang: 'python',
    trap: 'Important for the model does not mean that it is the cause. And if two features are nearly the same, both can look unimportant, because the model uses the other one.',
    points: [['Permutation importance: mix a column', 'permut|shuffl|mix'], ['SHAP for one prediction', 'shap|lime|one prediction|each feature (push|contribut)'], ['Or use a simple model', 'simple model|linear|small tree|interpretable|coefficient|decision tree']],
    src: 'https://scikit-learn.org/stable/modules/permutation_importance.html',
  },
  {
    id: 'ml-deploy-api', level: 3,
    q: 'How do you put a model into production?',
    a: 'I save the whole pipeline, with the preprocessing and the model together. A small API, for example with FastAPI, loads it once at the start, checks the input and returns the prediction. I write down inputs, predictions and the model version. If answers are not needed at once, a batch job at night is simpler and cheaper.',
    pic: { kind: 'flow', boxes: [['App', 'sends JSON'], ['API', 'checks the input'], ['Pipeline', 'same steps as in training'], ['Prediction', '{"risk": 0.83}'], ['Log', 'input, answer, version']],
      steps: [{ at: 0, say: 'The app sends the features of one customer.' }, { at: 1, say: 'Wrong or missing values are stopped here.' }, { at: 2, say: 'One saved pipeline: preprocessing and model, loaded once.' }, { at: 3, tone: 'good', say: 'The answer goes back in some milliseconds.' }, { at: 4, tone: 'good', say: 'API, check, saved pipeline, answer, and a log for monitoring.' }] },
    code: `import joblib
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()
model = joblib.load("pipeline.joblib")     # once, at the start

class Customer(BaseModel):
    age: int
    income: float

@app.post("/predict")
def predict(c: Customer):
    p = model.predict_proba([[c.age, c.income]])[0, 1]
    return {"risk": float(p)}`, lang: 'python',
    trap: 'The model is good in the notebook and bad in production? Often the features are made by other code there. This is training-serving skew. Also use the same library versions, and never load a pickle file from a stranger: it can run code.',
    points: [['Save the preprocessing and the model together', 'pipeline|preprocess|joblib|pickle|onnx|skops|save'], ['An API loads it and answers', '\\bapi\\b|fastapi|endpoint|flask|service'], ['Check the input, log the answers', 'check|validat|\\blog|write down|monitor'], ['A batch job, if there is time', 'batch|night|schedul|offline']],
    src: 'https://scikit-learn.org/stable/model_persistence.html',
  },
  {
    id: 'ml-drift-monitoring', level: 3,
    q: 'Your model was good, but after some months it gets worse. Why, and what do you do?',
    a: 'The world changed. Data drift means the inputs changed, for example younger customers. Concept drift means the same input now has another right answer, for example new tricks in fraud. I monitor the inputs, the predictions and the real results, with an alarm. First I look for broken data. Then I retrain on new data and test before the release.',
    pic: (() => { const p = [[14, 34], [42, 31], [70, 36], [98, 42], [126, 56], [154, 74], [182, 96]], q = [[196, 40], [224, 33], [252, 36], [282, 34]];
      return live(duo(svg(300, 164, 'The recall falls slowly under the alarm line and rises after the new training', axes(300, 158) + line([[8, 84], [292, 84]], 'cw da') + t(12, 100, 'alarm', 'tw', 'start') + line(p, 'cr') + dots(p, 'R', 5) + g('z4', line([[189, 10], [189, 150]], 'cg da') + t(196, 18, 'retrain', 'tg', 'start') + line(q, 'cg') + dots(q, 'G', 5)) + t(290, 146, 'months →', 'sm', 'end') + t(12, 14, '↑ recall', 'sm', 'start')), [
        ['First: is the data broken?', 'An empty column, a new unit, a changed API.', 'wt'], ['Data drift', 'Other <b>inputs</b>: younger customers, new cities.', 'no'], ['Concept drift', 'Same input, other <b>right answer</b>: new fraud tricks.', 'no'], ['Watch, retrain, compare', 'Release the new model only if it beats the old one on fresh data.', 'ok']]),
      '', [['It falls', z(1) + '.pl .z4{opacity:0}', 'The recall falls month by month. First check the data source.'], ['Data drift', z(2) + '.pl .z4{opacity:0}', 'Data drift: the customers are not the same any more.'], ['Concept drift', z(3) + '.pl .z4{opacity:0}', 'Concept drift: the rule itself has changed.'], ['Retrain', '', 'Watch inputs and results. Alarm, retrain, compare, release.']]); })(),
    code: `import numpy as np
from scipy.stats import ks_2samp

rng = np.random.default_rng(0)
train_age = rng.normal(40, 10, 1000)     # ages in training
live_age = rng.normal(33, 10, 1000)      # ages this week

# are the two distributions different?
result = ks_2samp(train_age, live_age)
if result.pvalue < 0.01 and result.statistic > 0.1:
    print("age has changed", round(result.statistic, 2))`, lang: 'python',
    trap: 'The real results often come late: you know only after months who did not pay a loan. Until then you can watch only the inputs and the predictions. With much data, even a tiny change has a small p-value, so look at its size too.',
    points: [['Data drift: the inputs change', 'data drift|input\\w*.{0,40}chang|distribution|chang\\w*.{0,30}input'], ['Concept drift: the right answer changes', 'concept|relation|(another|other|different) right answer|rule.{0,20}chang|behaviou?r'], ['Monitor with an alarm', 'monitor|alarm|alert|watch|track'], ['Retrain and test before the release', 're.?train|new data|fresh data']],
    src: 'https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring',
  },
  {
    id: 'ml-versioning', level: 3,
    q: 'What do you version in a machine learning project, and how do you release a new model safely?',
    a: 'Git is enough for the code, but not for the model. For each model I save the code commit, data version, settings and scores, for example in MLflow. Before the release, the new model runs in the shadow of the old one, then gets a few users. If it is worse, I go back to the old version.',
    pic: { kind: 'tree', tree: 'Model registry(Model v6,Model v7(Code,Data,Settings,Scores))',
      steps: [
        { now: ['Model v6'], tag: { 'Model v6': 'all users' }, say: 'Version 6 is in production.' },
        { now: ['Model v7', 'Code', 'Data', 'Settings', 'Scores'], tag: { Code: 'commit a1f3c', Data: 'June 2026', Settings: 'depth 6, seed 0', Scores: 'recall 0.81' }, say: 'With code, data and settings, you can build v7 again.' },
        { now: ['Model v7'], good: ['Model v6'], tag: { 'Model v6': '95% of users', 'Model v7': '5% of users' }, say: 'First only a few users get the new version.' },
        { good: ['Model registry', 'Model v7', 'Code', 'Data', 'Settings', 'Scores'], off: ['Model v6'], tag: { 'Model v6': 'ready to go back', 'Model v7': 'all users', Code: 'commit a1f3c', Data: 'June 2026', Settings: 'depth 6, seed 0', Scores: 'recall 0.81' }, say: 'Version code, data, settings and scores. Keep the old model ready.' },
      ] },
    code: `import mlflow
import mlflow.sklearn

with mlflow.start_run():
    mlflow.log_params({"max_depth": 6, "data": "2026-06"})
    model.fit(X_train, y_train)
    mlflow.log_metric("recall", recall)
    mlflow.sklearn.log_model(
        model, name="model", registered_model_name="churn")

# version 7 passed the tests, so production loads it by name:
client = mlflow.MlflowClient()
client.set_registered_model_alias("churn", "champion", "7")
model = mlflow.sklearn.load_model("models:/churn@champion")`, lang: 'python',
    trap: 'A fixed random seed alone is not enough. Without the same data and the same library versions, you get another model.',
    points: [['Code, data, settings and scores', 'data version|version.{0,40}data|data.{0,60}(setting|param|score|metric|code)|dataset'], ['A registry, such as MLflow', 'mlflow|registry|\\bdvc\\b|weights (&|and) biases|save'], ['Shadow, or a few users first', 'shadow|canary|few users|a/?b test|small part|gradual|percent'], ['Go back to the old version', 'go back|roll.?back|old version|revert']],
    src: 'https://mlflow.org/docs/latest/ml/model-registry/',
  },
  {
    id: 'ml-case-churn', level: 3,
    q: 'Case: predict which customers will leave next month. How do you build it, from start to end?',
    a: 'First I ask what "leave" means and who uses the list. I use only features from before the prediction day, and I split by time. I fill missing values and check outliers. I start with logistic regression, then boosting. I measure precision in the top 100, if they can call 100. An A/B test shows the profit.',
    pic: live(`<div class="s"><div class="tm"><div class="ch nw z1">January to June<br><b>features</b>: visits, payments, complaints</div><b class="day z1">1 July:<br>predict</b><div class="ch wt z1">July<br><b>label:</b> left?</div></div><div class="wh2 z2"><span class="ch no">A call in July to cancel</span> is <b>not a feature</b>: on 1 July you do not know it.</div><div class="pi z3"><span class="ch">1. Say what "leave" means</span><span class="ch">2. Features from the past</span><span class="ch">3. Split by time</span><span class="ch nw">4. <b>Missing values:</b> median, and a column "was missing"</span><span class="ch nw">5. <b>Outliers:</b> fix mistakes, keep real ones</span></div><div class="pi z4"><span class="ch">6. Simple model first, then boosting</span><span class="ch">7. Precision in the top 100</span></div><div class="pi z5"><span class="ch ok">8. Offer to 100 customers, <b>A/B test</b>: does it bring money?</span><span class="ch ok">9. Watch and retrain</span></div></div>`,
      `.tm{display:grid;grid-template-columns:minmax(0,3fr) auto minmax(0,1fr);gap:8px;align-items:center}.tm .ch{padding:9px 8px;text-align:center}.day{text-align:center;color:var(--b);font-size:13.5px}.wh2{margin:10px 0 12px}.pi{display:flex;flex-wrap:wrap;gap:7px;margin-top:7px}.wh2 .ch{display:inline-block}@container stage (max-width:460px){.tm{grid-template-columns:minmax(0,1.5fr) auto minmax(0,1fr);gap:6px}.pi .ch{padding:3px 7px;font-size:13px}.pi{gap:5px}}`,
      [['Time', z(1), 'Features from before the day. The label from after it.'], ['No future', z(2), 'Never use data from after the prediction day.'], ['Clean', z(3), 'Fill the gaps and check strange values. Learn both from training rows.'], ['Model', z(4), 'Start simple, and measure what the team needs.'], ['Use', '', 'Past features, time split, clean, top 100, A/B test.']]),
    code: `import numpy as np

def precision_at(real, score, n):
    """How many of the n highest scores really leave?"""
    top = np.argsort(score)[::-1][:n]
    return np.mean(np.asarray(real)[top])

left  = [1, 0, 1, 0, 0, 1, 0, 0]
score = [.9, .8, .7, .4, .3, .2, .1, .1]
print(precision_at(left, score, 3).round(2))     # 0.67
print(np.mean(left))    # 0.375   without a model`, lang: 'python',
    trap: 'Do not start with the model. Start with the question: who uses the answer, and what do they do with it? Interviewers listen for this first.',
    points: [['Ask first: what does "leave" mean, who uses it?', 'mean|defin|goal|business|who.{0,8} (use|uses|needs?)\\b|company will|what (is|does)|why|action'], ['Features from before the day, split by time', 'before|past|leak|(not|never).{0,20}future|by time|time.?based|histor|older|previous month|last (few |\\w+ )?months?|earlier'], ['Fill missing values, check outliers', 'missing|outlier|\\bnull|\\bnan\\b|impute|clean|empty (value|cell|field)|strange value|extreme'], ['A metric for the use, then an A/B test', 'top \\d|precision|recall|a/?b.?test|profit|lift']],
    src: 'https://developers.google.com/machine-learning/problem-framing/problem',
  },
  {
    id: 'ml-case-recommendation', level: 3,
    q: 'Case: how does a recommendation system work, for example for films?',
    a: 'There are two ways. Content-based: I recommend films that are similar to the ones you liked. Collaborative filtering: I find people with the same taste, and recommend what they liked. New users have no history, which is the cold start problem, so they get popular films. A large system first picks some hundred candidates and then ranks them.',
    pic: live(`<div class="s"><div class="duo rc"><div class="mx"><span></span><b>Film A</b><b>Film B</b><b>Film C</b><b>Film D</b><b class="z1">Asha</b><i class="y z1">✓</i><i class="n z1">✕</i><i class="y z1">✓</i><i class="q z1">?</i><b class="z2">Bibek</b><i class="y z2">✓</i><i class="n z2">✕</i><i class="y z2">✓</i><i class="y hit z2">✓</i><b class="z1">Chandra</b><i class="n z1">✕</i><i class="y z1">✓</i><i class="e z1"></i><i class="n z1">✕</i><b class="z4">New user</b><i class="e z4"></i><i class="e z4"></i><i class="e z4"></i><i class="e z4"></i></div><div class="side"><div class="f nw z2"><b>Collaborative</b>Bibek has the same taste as Asha, and he likes D. <b>So Asha gets film D.</b></div><div class="f nw z3"><b>Content-based</b>Asha likes A and C, both comedies. So she gets another comedy.</div><div class="f wt z4"><b>Cold start</b>No history: show popular films, or ask for three favourites.</div></div></div></div>`,
      `.mx{display:grid;grid-template-columns:auto repeat(4,minmax(0,1fr));gap:6px;align-items:center;text-align:center}.mx b{font-size:13.5px}.mx>b:nth-child(5n+1){text-align:left}.mx i{display:grid;place-items:center;height:36px;border-radius:7px;font-style:normal;font-weight:700;font-size:17px;border:2px solid var(--l)}.mx .y{border-color:var(--g);color:var(--g);background:color-mix(in srgb,var(--g) 12%,var(--bg))}.mx .n{border-color:var(--r);color:var(--r);background:color-mix(in srgb,var(--r) 10%,var(--bg))}.mx .q{border:3px dashed var(--b);color:var(--b);font-size:20px}.mx .hit{background:var(--g);color:var(--bg)}.mx .e{border-style:dashed}.mx>:nth-child(n+2):nth-child(-n+5){align-self:end}`,
      [['The gap', z(1), 'Asha has not seen film D. Will she like it?'], ['Same taste', z(2), 'Bibek has the same taste and likes D. Recommend D.'], ['Same kind', z(3), 'Or recommend films of the same kind.'], ['New user', '', 'Similar people, similar films, and popular films for new users.']]),
    code: `import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# 1 = likes, -1 = does not like, 0 = not seen   (films A B C D)
R = np.array([[ 1, -1, 1,  0],      # Asha
              [ 1, -1, 1,  1],      # Bibek
              [-1,  1, 0, -1]])     # Chandra
same = cosine_similarity(R)[0]
same[0] = 0                         # not herself
score = same @ R                    # taste of people like Asha
print(same.round(2))                # [ 0.    0.87 -0.67]
print("film D:", score[3].round(2))   # film D: 1.53`, lang: 'python',
    trap: 'A film without a click is not a bad film: maybe the person never saw it. And good numbers on old data are not enough. Only an A/B test shows if people really watch more.',
    points: [['Content-based: similar things', 'content|similar (to|film|item|product)|same (kind|genre)'], ['Collaborative: people with the same taste', 'collaborat|(people|users?).{0,40}(same|similar|like)'], ['Cold start: new users and items', 'cold|new user|no history|popular'], ['Two steps: candidates, then ranking', 'candidate|rank|two.?(stage|step)|a/?b test']],
    src: 'https://developers.google.com/machine-learning/recommendation/collaborative/basics',
  },
  {
    id: 'ml-project-talk', level: 3,
    q: 'Tell me about a machine learning project. How do you defend your model?',
    a: 'I tell it in five steps. The problem: who needs it, and why. The data: how many rows, and what was wrong with them. The baseline: a simple model and its score. The result: my model on unseen data, and why I chose this metric. The end: who uses it, where it fails, and what comes next.',
    pic: { kind: 'flow', boxes: [['Problem', 'who needs it, and why'], ['Data', 'how much, what was wrong'], ['Baseline', 'simple model: recall 0.60'], ['Result', 'my model: recall 0.78'], ['Honest end', 'where it fails, what is next']],
      steps: [{ at: 0, say: 'Start with the problem, not with the algorithm.' }, { at: 1, say: 'Say where the data comes from and what you cleaned.' }, { at: 2, say: 'Without a baseline, no number means anything.' }, { at: 3, tone: 'good', say: 'One number on unseen data, and why this metric.' }, { at: 4, tone: 'good', say: 'Problem, data, baseline, result, and where it fails.' }] },
    code: `from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
simple = DummyClassifier(strategy="most_frequent")
model = make_pipeline(StandardScaler(), LogisticRegression())
for m in (simple, model):
    print(cross_val_score(m, X, y).mean().round(2))    # 0.63, 0.98`, lang: 'python',
    trap: 'Be ready for these: Why this model and not a simpler one? Why this metric? How do you know that there is no leakage? What would you do with ten times more data? What was your own part?',
    points: [['The problem: who needs it, and why', 'problem|goal|who (needs|uses)|business'], ['The data and what was wrong', 'data'], ['A baseline to compare with', 'baseline|simple model|compar|before'], ['A result on unseen data, and the limits', 'unseen|test set|fail|limit|next|improve']],
    src: 'https://developers.google.com/machine-learning/guides/rules-of-ml',
  },
];
