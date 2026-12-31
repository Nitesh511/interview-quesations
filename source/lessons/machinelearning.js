// The lessons of the Machine Learning course. AGENTS.md, section 7b, explains the form.
// The numbers in the pictures are the numbers of the code, run with scikit-learn 1.10.

// ---------- small helpers for the live pictures ----------
// A part with the class z3 appears in step 3 and stays
const upTo = (n, all) => { let s = ''; for (let k = n + 1; k <= all; k++) s += `.z${k}{visibility:hidden}`; return s; };
const steps = list => list.map(([name, say, css = ''], i) => ({ name, css: upTo(i + 1, list.length) + css, say }));
const svg = (w, h, name, inside) => `<svg class="v" viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${inside}</svg>`;
const word = (x, y, text, cls = '', anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}>${text}</text>`;
const dot = (x, y, cls = '', r = 6) => `<circle cx="${x}" cy="${y}" r="${r}"${cls ? ` class="${cls}"` : ''}/>`;
const line = (d, cls = '') => `<path d="${d}" class="ln ${cls}"/>`;
const PLOT = '.v{display:block;width:100%;max-width:430px;margin-inline:auto;overflow:visible}.v text{font-size:15px;font-weight:600;fill:var(--live-ink)}.v .ln{fill:none;stroke:var(--live-ink);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.v circle{fill:var(--live-ink)}'
  + '.v .now{stroke:var(--now)}.v .good{stroke:var(--good)}.v .bad{stroke:var(--bad)}.v .axis{stroke:var(--live-line);stroke-width:2}.v .dash{stroke-dasharray:6 6}.v circle.now,.v text.tnow{fill:var(--now)}.v circle.good,.v text.tgood{fill:var(--good)}.v circle.bad,.v text.tbad{fill:var(--bad)}.v circle.now,.v circle.good,.v circle.bad{stroke:none}'
  + '.key{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-width:480px;margin:12px auto 0}.key div{box-sizing:border-box;padding:7px 9px;border:2.5px solid var(--live-line);border-radius:7px;text-align:center;font-size:15px}.key b{display:block;font-size:18px}.key .g{border-color:var(--good);background:var(--good-wash)}.key .r{border-color:var(--bad);background:var(--bad-wash)}.key .b{border-color:var(--now);background:var(--now-wash)}';

// Lesson 1: boxes with a sign between them
const row3 = (n, title, a, b, c) => `<p class="t z${n}">${title}</p><div class="r"><div class="c ${a[2] || ''} z${n}"><small>${a[0]}</small><b>${a[1]}</b></div><i class="z${n}">+</i><div class="c ${b[2] || ''} z${n}"><small>${b[0]}</small><b>${b[1]}</b></div><i class="z${n + 1}">→</i><div class="c ${c[2] || ''} z${n + 1}"><small>${c[0]}</small><b>${c[1]}</b></div></div>`;

// Lesson 5: rooms 0 to 6, price 0 to 14
const hx = v => 22 + v * 44, hy = v => 172 - v * 12, ROOMS = [[1, 4], [2, 4], [3, 6], [4, 10], [5, 11]];
const errors = (f, cls) => ROOMS.map(([x, y]) => line(`M${hx(x)} ${hy(y)}V${hy(f(x))}`, cls)).join('');
// Lesson 6: w from 0 to 6.4, loss = 14/3 * (w - 3) squared
const loss = w => 14 / 3 * (w - 3) ** 2, wx = w => +(24 + w * 42).toFixed(1), wy = w => +(178 - loss(w) * 3.4).toFixed(1);
const bowl = 'M' + Array.from({ length: 33 }, (_, i) => `${wx(i / 5)} ${wy(i / 5)}`).join('L');
// Lesson 7: hours 0 to 10, chance -0.3 to 1.45. The curve is the one that scikit-learn found
const cx = h => +(28 + h * 26.5).toFixed(1), cy = p => +(150 - p * 100).toFixed(1), chance = h => 1 / (1 + Math.exp(3.90538 - 0.86784 * h));
const curve = 'M' + Array.from({ length: 41 }, (_, i) => `${cx(i / 4)} ${cy(chance(i / 4))}`).join('L');
// Lesson 13: six points, 0 to 10 on both sides
const gx = v => +(10 + v * 13).toFixed(1), gy = v => +(142 - v * 13).toFixed(1), LOW = [[1, 2], [2, 1], [2, 3]], HIGH = [[7, 8], [8, 7], [9, 9]];
const cross = (x, y, cls) => `<path class="ln x ${cls}" d="M${gx(x) - 6} ${gy(y) - 6}l12 12m0 -12l-12 12"/>`;
const onLine = (x, y) => { const t = (x - 29 / 6) * .7217 + (y - 5) * .6922; return [29 / 6 + t * .7217, 5 + t * .6922]; };

module.exports = [
  {
    id: 'learn-ml-rules',
    say: 'In normal code you write the rule: more than 3 links is spam. In machine learning (ML) you give examples with the right answers, and the computer finds the rule. The found rule is called a model. `fit` means: learn from the examples. `predict` means: use the rule on something new. Use ML when you have many examples and the rule is too hard to write. If a simple rule works, write the rule.',
    pic: {
      kind: 'live',
      html: row3(1, 'Normal code', ['Data', '5 links'], ['Your rule', 'links &gt; 3', 'k'], ['Answer', 'spam', 'a'])
        + row3(3, 'ML: learn', ['Data', '0, 1, 2, 5, 6, 8 links'], ['Answers', '3 ok, 3 spam', 'a'], ['Found rule', 'links &gt; 3.5', 'k'])
        + row3(5, 'ML: use it', ['New data', '7 links'], ['Same rule', 'the model', 'k'], ['New answer', 'spam!', 'a']),
      css: '.t{margin:10px 0 5px;font-weight:700}.t:first-child{margin-top:0}.r{display:grid;grid-template-columns:minmax(0,.9fr) 14px minmax(0,1fr) 18px minmax(0,1.1fr);gap:4px;align-items:center;max-width:560px}.r i{font-style:normal;font-size:20px;text-align:center}.c{box-sizing:border-box;align-self:stretch;padding:6px 4px;border:2.5px solid var(--live-line);border-radius:7px;text-align:center;line-height:1.25}.c small{display:block;font-size:14px;color:var(--live-note)}.c b{font-size:15px}.k{border-color:var(--now);background:var(--now-wash)}.a{border-color:var(--good);background:var(--good-wash)}',
      options: [
        ...steps([
          ['Your rule', 'Normal code: you write the rule yourself.'],
          ['Answer', 'Data and your rule go in. An answer comes out.'],
          ['Examples', 'ML: data and the right answers go in.'],
          ['Found rule', 'The rule comes out. Nobody wrote it.'],
          ['New data', 'Now a new mail comes. It has 7 links.'],
          ['Use it', 'Code: rules in, answers out. ML: examples in, rules out.'],
        ]),
      ],
    },
    code: 'from sklearn.tree import DecisionTreeClassifier\n\nlinks = [[0], [1], [2], [5], [6], [8]]\nanswers = ["ok", "ok", "ok", "spam", "spam", "spam"]\n\ndef my_rule(n):                  # normal code\n    return "spam" if n > 3 else "ok"\n\nmodel = DecisionTreeClassifier(random_state=0)\nmodel.fit(links, answers)        # ML: learn from examples\n\nprint("found: links >", model.tree_.threshold[0])\nprint(my_rule(7), model.predict([[7]])[0])',
    lang: 'python',
    prints: 'found: links > 3.5\nspam spam',
    after: '3.5 is the middle between 2 and 5. With other examples, the model finds another number.',
    remember: 'Code: rules in. ML: examples in, rules out.',
    check: [
      { q: 'What do you give a machine learning model so that it can learn?', choices: ['A list of rules', 'Only the data, never the answers', 'Examples, often with the right answers'], answer: 2, why: 'The model finds the rule in the examples. Some kinds of ML also work without answers, but never from rules that you write.' },
      { q: 'A shop gives 10% off for orders above 5,000 rupees. Do you need ML for this?', choices: ['No, one `if` is enough', 'Yes, ML is always more exact', 'Yes, because it is about money'], answer: 0, why: 'The rule is known and simple. ML costs data, time and tests, and it can be wrong. Use it when nobody can write the rule.' },
    ],
    ask: ['ml-what-is-ml', 'ml-types', 'ai-ml-dl-genai'],
    cards: [
      { front: 'What is a model in machine learning?', back: 'The rule that the computer found in the examples.' },
      { front: 'What do `fit` and `predict` do?', back: '`fit` learns from examples. `predict` gives an answer for new data.' },
      { front: 'ML gets data and answers. What comes out?', back: 'A rule, called the model. Here: more than 3.5 links is spam.', hide: ['links &gt; 3.5'] },
    ],
    src: 'https://developers.google.com/machine-learning/intro-to-ml/what-is-ml',
  },
  {
    id: 'learn-ml-numpy-pandas',
    say: 'NumPy gives you the array: many numbers of one type, close together in memory. You write one calculation, and it runs on every number, without a loop in Python. That is fast. pandas puts names on top. A DataFrame is a table with column names, like a sheet in Excel or a table in SQL. One column is a Series. Use NumPy to calculate, and pandas to load, clean and filter tables.',
    pic: {
      kind: 'live',
      html: '<div class="p z1"><p class="t">list <code>* 2</code></p><div class="n"><b>10</b><b>20</b><b>30</b><b class="more">10</b><b class="more">20</b><b class="more">30</b></div></div>'
        + '<div class="p z2"><p class="t">NumPy array <code>* 2</code></p><div class="n arr"><b>20</b><b>40</b><b>60</b></div></div>'
        + '<div class="p z3"><p class="t">pandas DataFrame: names on top</p><table><tr><th></th><th>item</th><th>price</th></tr><tr><td class="ix">0</td><td>tea</td><td>10</td></tr><tr class="hit"><td class="ix">1</td><td>rice</td><td>20</td></tr><tr class="hit"><td class="ix">2</td><td>oil</td><td>30</td></tr></table><p class="t f z4">Filter by name: price &gt; 15</p></div>',
      css: '.p+.p{margin-top:12px}.t{margin:0 0 5px;font-weight:700}.t code{font:inherit}.n{display:grid;grid-template-columns:repeat(6,minmax(0,52px));gap:5px}.n b{box-sizing:border-box;padding:6px 0;border:2.5px solid var(--live-ink);border-radius:6px;text-align:center}.n .more{border-color:var(--wait);background:var(--wait-wash)}.arr b{border-color:var(--good);background:var(--good-wash)}'
        + 'table{border-collapse:collapse}th,td{padding:4px 14px;border:2px solid var(--live-line);text-align:left}th{color:var(--now)}th:first-child,.ix{color:var(--live-note);font-weight:400}.f{margin:7px 0 0;color:var(--good)}',
      options: steps([
        ['List', 'A Python list times 2 repeats the list.'],
        ['Array', 'A NumPy array times 2 changes every number. No loop.'],
        ['DataFrame', 'pandas gives the columns names, like a table.'],
        ['Filter', 'NumPy counts. pandas has names, so you can ask by name.', '.hit td{background:var(--good-wash)}'],
      ]),
    },
    code: 'import numpy as np\nimport pandas as pd\n\nprint([10, 20, 30] * 2)       # a list repeats\nprices = np.array([10, 20, 30])\nprint(prices * 2)             # an array calculates\nprint(prices.mean())\n\ndf = pd.DataFrame({"item": ["tea", "rice", "oil"],\n                   "price": prices})\nprint(df[df["price"] > 15])   # like WHERE in SQL',
    lang: 'python',
    prints: '[10, 20, 30, 10, 20, 30]\n[20 40 60]\n20.0\n   item  price\n1  rice     20\n2   oil     30',
    after: 'The numbers 1 and 2 on the left are the index: the label of each row. Rows keep it after a filter.',
    remember: 'NumPy counts, pandas has names.',
    check: [
      { q: '`a = np.array([1, 2, 3])`. What is `a * 2`?', choices: ['`[1 2 3 1 2 3]`', '`[2 4 6]`', 'An error: you need a loop'], answer: 1, why: 'An array calculates with every number at once. Only a Python list is repeated by `* 2`.' },
      { q: 'You have a CSV file with names, cities and prices. What do you load it into?', choices: ['A pandas DataFrame', 'A NumPy array', 'A Python set'], answer: 0, why: 'A DataFrame has column names, and each column can have its own type. `pd.read_csv` makes one from the file.' },
    ],
    ask: ['ds-numpy-list', 'ds-series-dataframe', 'ds-vectorised', 'ds-loc-iloc'],
    cards: [
      { front: 'Why is a NumPy array faster than a Python list?', back: 'One type, close together in memory, and the loop runs in compiled code, not in Python.' },
      { front: 'What are a DataFrame and a Series?', back: 'A DataFrame is a table with named columns. A Series is one column of it.' },
      { front: 'A NumPy array with 10, 20 and 30, times 2. What do you get?', back: '20, 40, 60. The array calculates with every number.', hide: ['<b>20</b><b>40</b><b>60</b>'] },
    ],
    src: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
  },
  {
    id: 'learn-ml-x-y',
    say: 'Put your examples in a table. The columns you know are called features, or X. The column you want is called the label or target, or y. When you have y, it is supervised learning. If y is a number, it is regression. If y is a class, such as spam or ok, it is classification. When there is no y, it is unsupervised learning: the model looks for groups by itself.',
    pic: {
      kind: 'live',
      html: '<table><tr><th colspan="2" class="hx"><span class="z2">X: you know it</span></th><th class="hy"><span class="z3">y: you want it</span></th></tr><tr><td class="x">size</td><td class="x">rooms</td><td class="y">price</td></tr><tr><td class="x">50</td><td class="x">1</td><td class="y">100</td></tr><tr><td class="x">80</td><td class="x">2</td><td class="y">160</td></tr><tr class="new"><td class="x"><span class="z4">90</span></td><td class="x"><span class="z4">2</span></td><td class="y"><span class="z4">?</span></td></tr></table>'
        + '<div class="k"><div class="z5"><small>y is a number</small><b>Regression</b></div><div class="z6"><small>y is a class</small><b>Classification</b></div><div class="z7"><small>there is no y</small><b>Groups</b></div></div>',
      css: 'table{border-collapse:collapse;width:100%;max-width:440px;margin-inline:auto;table-layout:fixed}th,td{padding:4px 6px;border:2px solid var(--live-line);text-align:center}th{height:22px;font-size:15px;line-height:1.2}tr:nth-child(2) td{font-weight:700}.new td{border-top:3px solid var(--live-ink)}'
        + '.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;max-width:520px;margin:14px auto 0}.k div{box-sizing:border-box;padding:7px 4px;border:2.5px solid var(--live-ink);border-radius:7px;text-align:center;line-height:1.3}.k small{display:block;font-size:14px;color:var(--live-note)}',
      options: (() => { const x = '.x,.hx{background:var(--now-wash)}.hx{color:var(--now)}', y = x + '.y,.hy{background:var(--good-wash)}.hy{color:var(--good)}'; return steps([
        ['Table', 'Each row is one example. Here: one home.'],
        ['X', 'X is what you know: the size and the rooms.', x],
        ['y', 'y is what you want: the price.', y],
        ['New row', 'For a new home you know X. The model predicts y.', y],
        ['Number', 'y is a number, such as a price: regression.', y],
        ['Class', 'y is a class, such as spam or ok: classification.', y],
        ['No y', 'With y: supervised learning. Without y: unsupervised, it finds groups.', y],
      ]); })(),
    },
    code: 'import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\ndf = pd.DataFrame({"size":  [50, 80, 100, 120],\n                   "rooms": [1, 2, 3, 4],\n                   "price": [100, 160, 200, 240]})\nX = df[["size", "rooms"]]     # two brackets: a table\ny = df["price"]               # one bracket: a column\nprint(X.shape, y.shape)\n\nmodel = LinearRegression().fit(X, y)\nnew = pd.DataFrame({"size": [90], "rooms": [2]})\nprint(model.predict(new).round())',
    lang: 'python',
    prints: '(4, 2) (4,)\n[180.]',
    after: '`LinearRegression` is a model that draws a straight line. `(4, 2)` means 4 rows and 2 columns. X always has rows and columns, also when there is only one column.',
    remember: 'X is what you know, y is what you want.',
    check: [
      { q: 'You want to predict if a customer will leave: yes or no. What kind of task is this?', choices: ['Classification', 'Regression', 'Unsupervised learning'], answer: 0, why: 'The answer is one of two classes. Regression predicts a number, such as how much the customer will spend.' },
      { q: 'A shop has customer data and no labels. It wants to find similar customers. What is this?', choices: ['Regression', 'Classification', 'Unsupervised learning'], answer: 2, why: 'There is no y, so nobody tells the model the right group. It looks for groups by itself.' },
    ],
    ask: ['ml-types', 'ml-classification-regression'],
    cards: [
      { front: 'What are X and y?', back: 'X: the features, what you know. y: the label or target, what you want to predict.' },
      { front: 'Regression or classification: what is the difference?', back: 'Regression predicts a number, such as a price. Classification predicts a class, such as spam or ok.' },
      { front: 'y is a class, such as spam or ok. What comes in the box?', back: 'Classification. It is supervised learning, because you have y.', hide: ['<b>Classification</b>'] },
    ],
    src: 'https://developers.google.com/machine-learning/intro-to-ml/supervised',
  },
  {
    id: 'learn-ml-split',
    say: 'A student who knows the exam questions gets a good mark and proves nothing. A model is the same. So you split the rows into three parts. The model learns from the training set. You compare settings on the validation set and choose the best one. The test set stays closed until the end. You use it once, and that score is your honest result. If you choose with the test set, it is no longer honest.',
    pic: {
      kind: 'lanes',
      lanes: ['All data', 'Training', 'Validation', 'Test'],
      steps: [
        { put: [['60 rows', '20 rows', '20 other rows'], [], [], []], say: 'You have 100 examples. Mix them first.' },
        { put: [[], ['60 rows'], ['20 rows'], ['20 other rows']], say: 'Split them into three parts. No row is in two parts.' },
        { put: [[], ['60 rows', '1 question', '2 questions', '20 questions'], ['20 rows'], ['20 other rows']], say: 'Learn: three trees learn from the training rows.' },
        { put: [[], ['60 rows', '2 questions'], ['20 rows', '!1 question: 55%', '+2 questions: 95%', '!20 questions: 90%'], ['20 other rows']], say: 'Tune: compare the trees on the validation rows. Two questions wins.' },
        { put: [[], ['60 rows', 'learn'], ['20 rows', 'tune', '+2 questions: 95%'], ['20 other rows', 'judge', '+honest score: 85%']], say: 'Judge: test the winner once. 85% is the honest score.' },
      ],
    },
    code: 'import numpy as np\nfrom sklearn.model_selection import train_test_split as cut\nfrom sklearn.tree import DecisionTreeClassifier as Tree\nrng = np.random.default_rng(6)\nX = rng.uniform(0, 10, (100, 1))   # yes from 3 to 7, 12% wrong\ny = (X[:, 0] > 3) & (X[:, 0] < 7) ^ (rng.random(100) < 0.12)\nX, X_test, y, y_test = cut(X, y, test_size=20, random_state=0)\nX, X_val, y, y_val = cut(X, y, test_size=20, random_state=0)\ntrees = {}\nfor n in (1, 2, 20):               # questions in a row\n    trees[n] = Tree(max_depth=n, random_state=0).fit(X, y)\n    print(n, trees[n].score(X_val, y_val))\nprint("test:", trees[2].score(X_test, y_test))',
    lang: 'python',
    prints: '1 0.55\n2 0.95\n20 0.9\ntest: 0.85',
    after: 'The validation score is often a little too good, because you chose the winner with it. `random_state` makes the same split each time.',
    remember: 'Learn, tune, judge.',
    check: [
      { q: 'You tried 30 settings and chose the one with the best test score. What is wrong?', choices: ['Nothing, that is what the test set is for', 'The score is now too good to be true', '30 settings are too few'], answer: 1, why: 'You used the test set to choose, so the winner may only fit these rows. Choose with the validation set, and test once.' },
      { q: 'Which data do you use to compare two models before you choose one?', choices: ['The training set', 'The test set', 'The validation set'], answer: 2, why: 'On the training set, the model that learned by heart wins. The test set must stay unused until the end.' },
    ],
    ask: ['ml-train-val-test', 'ml-tuning', 'ml-cross-validation'],
    cards: [
      { front: 'What are the three sets for?', back: 'Training: the model learns. Validation: you tune. Test: you judge, once, at the end.' },
      { front: 'Why may you use the test set only once?', back: 'If you choose with it, the model fits the test set, and the score is no longer honest.' },
      { front: 'Which set gives the honest score?', back: 'The test set. Nobody used it to learn or to choose.', hide: ['Test'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets',
  },
  {
    id: 'learn-ml-linear',
    say: 'Linear regression draws a straight line through the points. Which line is the best one? For each point, measure how far the line is from the real value. This is the error. Square each error, so minus and plus do not cancel out, and big errors count more. Then add them. The best line has the smallest sum. The line has two numbers: the weight, how much y grows when x grows by 1, and the bias, where it starts.',
    pic: {
      kind: 'live',
      html: svg(300, 196, 'Five homes, a flat line and the best line', line('M22 4V172H294', 'axis') + word(290, 191, 'rooms', '', 'end') + word(28, 14, 'price', '', 'start')
        + `<g class="flat z2">${errors(() => 7, 'bad')}${line(`M${hx(.5)} ${hy(7)}H${hx(5.6)}`, 'bad dash')}</g>`
        + `<g class="z3">${errors(x => 2 * x + 1, 'bad')}${line(`M${hx(.3)} ${hy(1.6)}L${hx(6.1)} ${hy(13.2)}`, 'good')}</g>`
        + ROOMS.map(([x, y]) => dot(hx(x), hy(y))).join('') + `<g class="z4">${dot(hx(6), hy(13), 'now', 7)}${word(hx(6) - 12, hy(13) + 1, 'price 13', 'tnow', 'end')}</g>`)
        + '<div class="key"><div class="r z2">Flat line: squared errors<b>44</b></div><div class="g z3">Best line: squared errors<b>4</b></div></div>',
      css: PLOT,
      options: steps([
        ['Points', 'Each point is one home: its rooms and its price.'],
        ['Flat line', 'A bad line. The red errors are long. Squared, they are 44.'],
        ['Best line', 'The best line: every error is small. Squared, they are 4.', '.flat{visibility:hidden}'],
        ['Predict', 'Smallest sum of squared errors wins. 6 rooms: price 13.', '.flat{visibility:hidden}'],
      ]),
    },
    code: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nrooms = np.array([[1], [2], [3], [4], [5]])\nprice = np.array([4, 4, 6, 10, 11])\n\nmodel = LinearRegression().fit(rooms, price)\nw, b = model.coef_[0], model.intercept_\nprint(f"price = {w:.1f} * rooms + {b:.1f}")\n\nerror = model.predict(rooms) - price\nprint("best line:", round((error ** 2).sum(), 1))\nprint("flat line:", ((7 - price) ** 2).sum())\nprint("6 rooms:", model.predict([[6]]).round(1))',
    lang: 'python',
    prints: 'price = 2.0 * rooms + 1.0\nbest line: 4.0\nflat line: 44\n6 rooms: [13.]',
    after: 'The mean of the squared errors is called MSE: here 4 / 5 = 0.8.',
    remember: 'The line with the smallest mistakes.',
    check: [
      { q: 'A model says: price = 2 × rooms + 1. What does the 2 mean?', choices: ['The smallest price is 2', 'One more room adds 2 to the price', 'The model has 2 features'], answer: 1, why: '2 is the weight: how much the price grows for one more room. 1 is the bias, the start of the line.' },
      { q: 'Why does linear regression square the errors?', choices: ['Plus and minus do not cancel out, and big errors count more', 'It makes the numbers smaller', 'Prices can never be below zero'], answer: 0, why: 'An error of +3 and one of −3 would add up to 0. Squared, they are 9 + 9. An error of 4 counts 16 times as much as an error of 1.' },
    ],
    ask: ['ml-linear-regression', 'ml-regression-metrics', 'ml-loss-functions', 'ml-linear-assumptions'],
    cards: [
      { front: 'What are the weight and the bias of a line?', back: 'Weight: how much y grows when x grows by 1. Bias: the value when x is 0.' },
      { front: 'Which line does linear regression choose?', back: 'The one with the smallest sum of squared errors.' },
      { front: 'The best line is 2 × rooms + 1. What is its price for 6 rooms?', back: '13, because 2 × 6 + 1 = 13.', hide: ['price 13'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/linear-regression',
  },
  {
    id: 'learn-ml-gradient',
    say: 'How does a model find good weights? Think of a walk down a hill in fog: you feel the slope and take a step down. The loss is one number for how wrong the model is. The gradient is the slope of the loss. Gradient descent guesses a weight, measures the slope, takes a step against it, and repeats. The learning rate is the size of the step. Too small is slow. Too big jumps over the lowest point.',
    pic: {
      kind: 'live',
      html: svg(300, 208, 'The loss for each weight. Steps go down to the lowest point', line('M24 8V182H296', 'axis') + word(294, 201, 'weight', '', 'end') + word(32, 14, 'loss', '', 'start') + line(bowl)
        + `<g class="tan z2">${line(`M${wx(0) - 9} ${wy(0) - 20.4}L${wx(.75)} ${+(wy(0) + 71.4).toFixed(1)}`, 'now dash')}</g>`
        + `<g class="z5">${line(`M${wx(0) + 8} ${wy(0)}L${wx(6.16) - 8} ${wy(6.16) + 2}`, 'bad dash')}${dot(wx(6.16), wy(6.16), 'bad')}${word(196, 55, 'too big a step', 'tbad')}</g>`
        + `<g class="z3">${line(`M${wx(0)} ${wy(0)}L${wx(1.4)} ${wy(1.4)}`, 'now')}${dot(wx(1.4), wy(1.4), 'now')}${word(98, 132, 'step: 1.4', 'tnow', 'start')}</g>`
        + `<g class="z4">${line(`M${wx(1.4)} ${wy(1.4)}L${wx(2.147)} ${wy(2.147)}L${wx(2.545)} ${wy(2.545)}L${wx(2.757)} ${wy(2.757)}`, 'now')}${dot(wx(2.147), wy(2.147), 'now', 5)}${dot(wx(2.545), wy(2.545), 'now', 5)}${dot(wx(3), wy(3), 'good', 8)}${word(wx(3), 156, 'lowest: 3', 'tgood')}</g>`
        + dot(wx(0), wy(0), 'now', 7) + word(50, 62, 'guess: 0', 'tnow', 'start')),
      css: PLOT,
      options: steps([
        ['Guess', 'Guess: start with weight 0. The loss is high: 42.'],
        ['Measure', 'Measure the slope: down is to the right.'],
        ['Step', 'Take a step down: weight 1.4, loss 12.', '.tan{visibility:hidden}'],
        ['Repeat', 'Repeat. The steps get smaller, and stop near weight 3.', '.tan{visibility:hidden}'],
        ['Too big', 'Guess, measure, step, repeat. Too big a step jumps over.', '.tan{visibility:hidden}'],
      ]),
    },
    code: 'import numpy as np\n\nx = np.array([1, 2, 3])\ny = np.array([3, 6, 9])      # the real rule: y = 3 * x\nw = 0.0                      # guess\nrate = 0.05                  # the learning rate\n\nfor turn in range(6):\n    error = w * x - y        # measure\n    loss = (error ** 2).mean()\n    print(f"w = {w:.2f}   loss = {loss:.2f}")\n    slope = (2 * error * x).mean()\n    w = w - rate * slope     # step, then repeat',
    lang: 'python',
    prints: 'w = 0.00   loss = 42.00\nw = 1.40   loss = 11.95\nw = 2.15   loss = 3.40\nw = 2.54   loss = 0.97\nw = 2.76   loss = 0.27\nw = 2.87   loss = 0.08',
    after: 'Try `rate = 0.22`. The loss goes up at every step.',
    remember: 'Guess, measure, step, repeat.',
    check: [
      { q: 'You train a model, and the loss jumps up and gets bigger and bigger. What do you try first?', choices: ['More training steps', 'A bigger learning rate', 'A smaller learning rate'], answer: 2, why: 'The steps jump over the lowest point. More steps make it worse. A smaller learning rate takes shorter steps.' },
      { q: 'What does the gradient tell you?', choices: ['In which direction the loss goes up, and how steeply', 'How many steps are left', 'The best weight, in one calculation'], answer: 0, why: 'It is the slope at the place where you stand. You step the other way, down, and measure again.' },
    ],
    ask: ['ml-gradient-descent', 'ml-loss-functions', 'ml-optimizers', 'ml-epoch-batch'],
    cards: [
      { front: 'What are the loss and the gradient?', back: 'Loss: how wrong the model is, one number. Gradient: the slope of the loss.' },
      { front: 'What does the learning rate do?', back: 'It is the size of the step. Too small: slow. Too big: it jumps over the lowest point.' },
      { front: 'Where do the steps stop?', back: 'Near the weight with the lowest loss. Here it is 3.', hide: ['lowest: 3'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent',
  },
  {
    id: 'learn-ml-logistic',
    say: 'Will a student pass: yes or no? A straight line gives answers such as 1.4 or −0.2, and these are not chances. Logistic regression bends the line into an S with the sigmoid function. Now the answer is always between 0 and 1: a probability. Then you choose a limit, called the threshold, often 0.5. Above it is yes, below it is no. The name says regression, but you use it for classification.',
    pic: {
      kind: 'live',
      html: svg(300, 216, 'Eight students, a straight line and an S curve', line('M28 8V178H296', 'axis') + word(294, 199, 'hours of study', '', 'end') + word(20, cy(1) + 5, '1', '', 'end') + word(20, cy(0) + 5, '0', '', 'end') + line(`M28 ${cy(1)}H296`, 'axis dash') + line(`M28 ${cy(0)}H296`, 'axis dash')
        + `<g class="str z2">${line(`M${cx(0)} ${cy(-.25)}L${cx(10)} ${cy(1.417)}`, 'bad')}</g>`
        + `<g class="z3">${line(curve, 'now')}</g>`
        + `<g class="z4">${line(`M28 ${cy(.5)}H296`, 'dash')}${word(292, cy(.5) - 6, 'limit 0.5', '', 'end')}${word(36, cy(.5) - 6, 'pass', 'tgood', 'start')}${word(36, cy(.5) + 18, 'fail', 'tbad', 'start')}</g>`
        + [0, 0, 0, 1, 0, 1, 1, 1].map((p, i) => dot(cx(i + 1), cy(p))).join('') + `<g class="z5">${line(`M${cx(7)} ${cy(0)}V${cy(chance(7))}`, 'good dash')}${dot(cx(7), cy(chance(7)), 'good', 8)}${word(cx(7) + 4, cy(1) - 12, '7 hours: 0.9', 'tgood')}</g>`),
      css: PLOT,
      options: steps([
        ['Students', 'Top: passed, 1. Bottom: failed, 0.'],
        ['Straight line', 'A straight line goes above 1 and below 0. No chance is 1.4.'],
        ['S curve', 'The S curve always stays between 0 and 1.', '.str{visibility:hidden}'],
        ['Limit', 'Choose a limit. Above 0.5 is pass, below is fail.', '.str{visibility:hidden}'],
        ['Predict', '7 hours give 0.9. That is above the limit: pass.', '.str{visibility:hidden}'],
      ]),
    },
    code: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\n\nhours = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])\npassed = [0, 0, 0, 1, 0, 1, 1, 1]\nmodel = LogisticRegression().fit(hours, passed)\n\nfor h in (2, 7):\n    chance = model.predict_proba([[h]])[0, 1]\n    print(h, "hours:", round(chance, 2), model.predict([[h]])[0])\n\nchance = model.predict_proba([[5]])[0, 1]\nprint("5 hours:", round(chance, 2), chance > 0.5, chance > 0.8)',
    lang: 'python',
    prints: '2 hours: 0.1 0\n7 hours: 0.9 1\n5 hours: 0.61 True False',
    after: '`predict_proba` gives the chance of each class. `[0, 1]` takes the first row, class 1. 5 hours is a pass with the limit 0.5, but not with 0.8.',
    remember: 'A number from 0 to 1, then a limit.',
    check: [
      { q: 'What does logistic regression give before you use a limit?', choices: ['A class, such as yes or no', 'A number between 0 and 1', 'Any number, such as −3 or 250'], answer: 1, why: 'The sigmoid function pushes every number between 0 and 1. The class comes after the limit.' },
      { q: 'A cancer test must not miss ill people. What do you do with the limit of the model?', choices: ['Lower it, for example to 0.2', 'Raise it, for example to 0.9', 'Always keep it at 0.5'], answer: 0, why: 'With a low limit, more people are marked as ill. You find more of the really ill people, and get more false alarms.' },
    ],
    ask: ['ml-logistic-regression', 'ml-threshold', 'ml-classification-regression', 'ml-which-classifier'],
    cards: [
      { front: 'What does the sigmoid function do?', back: 'It turns any number into a number between 0 and 1.' },
      { front: 'Logistic regression: is it for numbers or for classes?', back: 'For classes. It gives a probability, and a limit turns it into a class.' },
      { front: 'The chance goes from 0 to 1. What is the dashed line in the middle?', back: 'The limit, or threshold. Above 0.5 is pass, below is fail.', hide: ['limit 0.5'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function',
  },
  {
    id: 'learn-ml-overfitting',
    say: 'Overfitting means: the model learned the examples by heart, with all their mistakes. It is great on the training data and bad on new data. Underfitting means: the model is too simple and learned too little. It is bad on both. So always compare two scores: training and validation. Against overfitting: more data, a simpler model, or stop the training earlier. Against underfitting: a stronger model or better features.',
    pic: {
      kind: 'choose',
      asks: [
        ['Good on the training data?', 'no', 'Underfitting', 'Learned too little. Use a stronger model'],
        ['Good on new data too?', 'no', 'Overfitting', 'Learned by heart. More data, simpler model'],
      ],
      last: ['A good fit', 'It learned the real pattern'],
      steps: [
        { way: [], say: 'First look at the score on the training data.' },
        { way: ['no'], tone: 'bad', say: 'Bad already here: the model is too simple. Underfitting.' },
        { way: ['yes'], say: 'Good? Then look at data that the model has never seen.' },
        { way: ['yes', 'no'], tone: 'bad', say: 'Good on old data, bad on new data: overfitting.' },
        { way: ['yes', 'yes'], tone: 'good', say: 'Good on both: this is what you want.' },
        { way: 'all', tone: 'good', say: 'Bad on both: underfitting. Good only on training data: overfitting.' },
      ],
    },
    code: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier as Tree\n\nrng = np.random.default_rng(7)\nX = rng.uniform(0, 10, (100, 1))   # yes from 3 to 7, 12% wrong\ny = (X[:, 0] > 3) & (X[:, 0] < 7) ^ (rng.random(100) < 0.12)\nX_train, X_val, y_train, y_val = train_test_split(\n    X, y, test_size=0.4, random_state=0)\n\nfor depth in (1, 2, 20):           # questions in a row\n    tree = Tree(max_depth=depth, random_state=0).fit(X_train, y_train)\n    old, new = tree.score(X_train, y_train), tree.score(X_val, y_val)\n    print(f"{depth:2}  training {old:.2f}  validation {new:.2f}")',
    lang: 'python',
    prints: ' 1  training 0.65  validation 0.72\n 2  training 0.87  validation 0.88\n20  training 1.00  validation 0.78',
    after: 'Depth 20 knows every training row, also the wrong ones. On new rows, it is worse than depth 2.',
    remember: 'Learned by heart, or learned too little.',
    check: [
      { q: 'A model has 99% on the training data and 70% on the validation data. What is it?', choices: ['Underfitting', 'A good fit', 'Overfitting'], answer: 2, why: 'The big gap shows it. The model knows the old rows by heart and fails on new ones.' },
      { q: 'A model has 58% on the training data and 57% on the validation data. The task is not very hard. What helps?', choices: ['Training on fewer rows', 'A stronger model or better features', 'A simpler model'], answer: 1, why: 'It is bad on both, so it learned too little. A simpler model would learn even less.' },
    ],
    ask: ['ml-overfitting', 'ml-bias-variance', 'ml-loss-curves', 'ml-l1-l2'],
    cards: [
      { front: 'How do you see overfitting?', back: 'The training score is high, and the validation score is much lower.' },
      { front: 'Name three things that help against overfitting.', back: 'More data, a simpler model, or stopping the training earlier.' },
      { front: 'Good on the training data, bad on new data. What is it?', back: 'Overfitting. The model learned the examples by heart.', hide: ['Overfitting', 'Learned by heart. More data, simpler model'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/overfitting/overfitting',
  },
  {
    id: 'learn-ml-precision-recall',
    say: 'Accuracy is the share of right answers. It can lie: if 1 of 100 payments is fraud, a model that always says "ok" has 99%. So ask two questions. Precision: of all that the model picked, how many are really fraud? Recall: of all the real frauds, how many did it find? If a miss is dangerous, look at recall. If a false alarm is expensive, look at precision. F1 joins both in one number.',
    pic: {
      kind: 'live',
      html: '<p class="t">10 payments. F is a real fraud</p><div class="b pick"><p class="z2">The model picked these 5</p><div class="n"><i class="f">F</i><i class="f">F</i><i class="f">F</i><i>ok</i><i>ok</i></div></div><div class="b"><p class="z2">It left these 5</p><div class="n"><i class="f">F</i><i>ok</i><i>ok</i><i>ok</i><i>ok</i></div></div>'
        + '<div class="k"><div class="p z3"><b>Precision 3 / 5</b>3 of the 5 picked are F</div><div class="q z4"><b>Recall 3 / 4</b>3 of the 4 real F are picked</div></div>',
      css: '.t{margin:0 0 8px;font-weight:700;text-align:center}.b{box-sizing:border-box;max-width:400px;margin:0 auto 8px;padding:7px 9px 9px;border:2.5px dashed var(--live-line);border-radius:9px}.b p{margin:0 0 5px;font-size:15px}.n{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.n i{box-sizing:border-box;padding:5px 0;border:2.5px solid var(--live-line);border-radius:6px;font-style:normal;text-align:center}.n .f{border-color:var(--live-ink);font-weight:800}'
        + '.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;max-width:480px;margin:12px auto 0}.k div{box-sizing:border-box;padding:7px 9px;border:2.5px solid;border-radius:7px;font-size:15px}.k b{display:block;font-size:18px}.p{border-color:var(--now)!important;background:var(--now-wash)}.q{border-color:var(--good)!important;background:var(--good-wash)}',
      options: steps([
        ['Payments', 'Ten payments. Four of them are real frauds: F.'],
        ['The model', 'The model picks five payments as fraud.', '.pick{border:3px solid var(--now)}'],
        ['Precision', 'Precision looks inside the picked box: 3 of 5 are right.', '.pick{border:3px solid var(--now);background:var(--now-wash)}'],
        ['Recall', 'Recall looks at every F: 3 of 4 were found.', '.pick{border:3px solid var(--now);background:var(--now-wash)}.f{background:var(--good-wash);border-color:var(--good)!important}'],
      ]),
    },
    code: 'from sklearn.metrics import (accuracy_score, f1_score,\n                             precision_score, recall_score)\n\nreal  = [1, 1, 1, 0, 0, 1, 0, 0, 0, 0]   # 1 is fraud\nmodel = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0]\nprint("precision", precision_score(real, model))\nprint("recall   ", recall_score(real, model))\nprint("f1       ", round(f1_score(real, model), 2))\n\nreal = [1] + [0] * 99                    # 1 fraud in 100\nlazy = [0] * 100                         # always says "ok"\nprint("accuracy ", accuracy_score(real, lazy))\nprint("recall   ", recall_score(real, lazy))',
    lang: 'python',
    prints: 'precision 0.6\nrecall    0.75\nf1        0.67\naccuracy  0.99\nrecall    0.0',
    after: 'The lazy model has 99% accuracy and finds no fraud at all.',
    remember: 'Precision: of what I picked. Recall: of the real ones.',
    check: [
      { q: 'A spam filter must never hide an important mail. Which number is most important?', choices: ['Precision', 'Recall', 'Accuracy'], answer: 0, why: 'A false alarm is the expensive mistake here. High precision means: what goes into the spam folder is really spam.' },
      { q: 'There are 10 real frauds. A model picks 4 payments, and all 4 are frauds. What are precision and recall?', choices: ['Precision 40%, recall 100%', 'Both are 40%', 'Precision 100%, recall 40%'], answer: 2, why: 'All 4 picked are right: 4 of 4. But it found only 4 of the 10 real frauds.' },
    ],
    ask: ['ml-precision-recall', 'ml-confusion-matrix', 'ml-imbalanced', 'ml-threshold'],
    cards: [
      { front: 'What does precision tell you, and what does recall tell you?', back: 'Precision: of what I picked, how much is right. Recall: of the real ones, how many I found.' },
      { front: 'Why can 99% accuracy be a bad result?', back: 'When one class is rare, a model that never finds it still has a high accuracy.' },
      { front: '3 of the 4 real frauds were found. What is this number called?', back: 'Recall: 3 / 4 = 75%.', hide: ['Recall 3 / 4'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
  },
  {
    id: 'learn-ml-leakage',
    say: 'One split can be lucky. Cross-validation tests five times: each part of the data is the test part once, and you take the mean. Data leakage is a different danger: the model sees something that it will not have in real life, for example the test rows. Then the score is too good to be true. It often happens when you prepare all the data before the split. So split first, then fit. A Pipeline does this for you.',
    pic: {
      kind: 'live',
      html: (() => { const score = ['0.33', '0.58', '0.58', '0.50', '0.67']; return `<div class="g">${score.map((s, r) => score.map((_, c) => `<i class="${r === c ? 'e' : 'l'} ${r ? 'z2' : ''}">${r === c ? 'test' : 'train'}</i>`).join('') + `<b class="${r ? 'z2' : ''}">${s}</b>`).join('')}</div>`; })()
        + '<div class="k"><div class="y z3"><b>Mean: 0.53</b>Split first, then fit. True.</div><div class="n z4"><b>Leak: 0.87</b>Fit first, then split. False!</div></div>',
      css: '.g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr)) 48px;gap:5px;max-width:480px;margin-inline:auto;align-items:center}.g i{box-sizing:border-box;padding:4px 0;border:2px solid var(--live-line);border-radius:5px;font-style:normal;font-size:14px;text-align:center}.g .e{border-color:var(--now);background:var(--now);color:var(--live-paper)}.g b{text-align:right}'
        + '.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;max-width:480px;margin:12px auto 0}.k div{box-sizing:border-box;padding:7px 9px;border:2.5px solid;border-radius:7px;font-size:15px}.k b{display:block;font-size:18px}.y{border-color:var(--good)!important;background:var(--good-wash)}.n{border-color:var(--bad)!important;background:var(--bad-wash)}',
      options: steps([
        ['Round 1', 'Round 1: learn from four parts, test on the fifth.'],
        ['5 rounds', 'Each part is the test part once. You get five scores.'],
        ['Mean', 'The mean is 0.53. The answers are random, so this is true.'],
        ['Leak', 'Prepare before the split, and random data gets a false 0.87.'],
      ]),
    },
    code: 'import numpy as np\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\n\nrng = np.random.default_rng(4)\nX = rng.normal(size=(60, 2000))        # random numbers\ny = rng.permutation([0, 1] * 30)       # random answers\n\nX10 = SelectKBest(k=10).fit_transform(X, y)   # sees all rows\nprint(cross_val_score(LogisticRegression(), X10, y).mean().round(2))\npipe = make_pipeline(SelectKBest(k=10), LogisticRegression())\nprint(cross_val_score(pipe, X, y).mean().round(2))',
    lang: 'python',
    prints: '0.87\n0.53',
    after: 'Nobody can predict random answers, so about 0.5 is the truth. `LogisticRegression` is a model for yes or no. `SelectKBest` keeps the 10 columns that fit y best. It must not see the test rows. The pipeline does this step again in each round, only with the training rows.',
    remember: 'Split first, then fit.',
    check: [
      { q: 'You fill empty values with the mean of all rows, and then you split the data. What is the problem?', choices: ['The mean is slow to calculate', 'The test rows helped to make the training data', 'There is no problem'], answer: 1, why: 'The mean contains the test rows. This is data leakage. Split first, and calculate the mean from the training rows only.' },
      { q: 'Your first model has 99.9% on a hard task. What do you do first?', choices: ['Look for data leakage', 'Put it online', 'Train it longer'], answer: 0, why: 'A score that is too good often means that a column holds the answer, or that the test rows were seen in training.' },
    ],
    ask: ['ml-cross-validation', 'ml-data-leakage', 'ds-leakage-prep'],
    cards: [
      { front: 'What is data leakage?', back: 'The model learns from something it will not have in real life, such as the test rows.' },
      { front: 'What does 5-fold cross-validation do?', back: 'It splits the data into 5 parts. Each part is the test part once. You take the mean.' },
      { front: 'Random answers, and preparing before the split. What is the score?', back: '0.87, and it is false. This is data leakage. The true score is near 0.5.', hide: ['Leak: 0.87'] },
    ],
    src: 'https://scikit-learn.org/stable/common_pitfalls.html',
  },
  {
    id: 'learn-ml-prepare',
    say: 'A model needs numbers, and no empty places. So prepare the data in three steps. Fill: put the mean or the median in empty places. Encode: turn words into columns with 0 and 1, called one-hot encoding. Scale: bring all numbers to a similar size, so salary does not beat age. Trees do not need this. Put the steps and the model in one Pipeline. Then new data gets exactly the same steps.',
    pic: {
      kind: 'live',
      html: '<div class="g"><b>Age</b><i>25</i><i class="gap">empty</i><i>35</i>'
        + '<b class="z2">Fill</b><i class="z2">25</i><i class="z2 ch">30</i><i class="z2">35</i>'
        + '<b class="z4">Scale</b><i class="z4 ch">−1.22</i><i class="z4 ch">0</i><i class="z4 ch">1.22</i>'
        + '<b class="top">City</b><i class="top">Pokhara</i><i class="top">Lalitpur</i><i class="top">Pokhara</i>'
        + '<b class="z3">Encode</b><i class="z3 ch">0</i><i class="z3 ch">1</i><i class="z3 ch">0</i><small class="z3">is it Lalitpur?</small>'
        + '<b class="z3"></b><i class="z3 ch">1</i><i class="z3 ch">0</i><i class="z3 ch">1</i><small class="z3">is it Pokhara?</small></div><p class="p z5">One Pipeline: fill, encode, scale, then the model</p>',
      css: '.g{display:grid;grid-template-columns:80px repeat(3,minmax(0,1fr));gap:5px 6px;align-items:center;max-width:480px;margin-inline:auto}.g b{font-size:15px;line-height:1.2}.g i{box-sizing:border-box;padding:4px 0;border:2px solid var(--live-line);border-radius:6px;font-style:normal;font-size:15px;text-align:center}.g .gap{border:2px dashed var(--bad);background:var(--bad-wash);color:var(--bad)}.g .ch{border-color:var(--good);background:var(--good-wash)}.g .top{margin-top:10px}.g small{grid-column:2/5;margin:-3px 0 4px;font-size:14px;color:var(--live-note);text-align:center}'
        + '.p{box-sizing:border-box;max-width:480px;margin:10px auto 0;padding:7px;border:2.5px solid var(--now);border-radius:7px;background:var(--now-wash);text-align:center}',
      options: steps([
        ['Raw data', 'Three people. One age is empty, and the city is a word.'],
        ['Fill', 'Fill: the mean of 25 and 35 is 30.'],
        ['Encode', 'Encode: one column for each city, with 0 or 1.'],
        ['Scale', 'Scale: the mean becomes 0, and the numbers are near 1.'],
        ['Pipeline', 'Fill, encode, scale, in one Pipeline. New data gets the same steps.'],
      ]),
    },
    code: 'import pandas as pd\nfrom sklearn.compose import make_column_transformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\ndf = pd.DataFrame({"age": [25, None, 35],\n                   "city": ["Pokhara", "Lalitpur", "Pokhara"]})\nnumbers = make_pipeline(SimpleImputer(), StandardScaler())\nprepare = make_column_transformer(\n    (numbers, ["age"]), (OneHotEncoder(), ["city"]))\nprint(prepare.fit_transform(df).round(2))       # learn and use\nnew = pd.DataFrame({"age": [40], "city": ["Pokhara"]})\nprint(prepare.transform(new).round(2))          # only use',
    lang: 'python',
    prints: '[[-1.22  0.    1.  ]\n [ 0.    1.    0.  ]\n [ 1.22  0.    1.  ]]\n[[2.45 0.   1.  ]]',
    after: '`fit` learns the mean and the cities. `transform` only uses them. Add a model at the end: `make_pipeline(prepare, LogisticRegression())`.',
    remember: 'Fill, encode, scale, in one Pipeline.',
    check: [
      { q: 'You have training data and test data. Where do you call `fit` on the scaler?', choices: ['Only on the training data', 'On both, one after another', 'Only on the test data'], answer: 0, why: 'The scaler learns the mean and the spread from the training data. The test data only gets `transform`. If not, it is data leakage.' },
      { q: 'You give the cities the numbers 1, 2 and 3 for a linear model. What is the problem?', choices: ['The numbers are too small', 'Python cannot train on whole numbers', 'The model thinks that city 3 is more than city 1'], answer: 2, why: 'Cities have no order. One-hot encoding makes one column with 0 or 1 for each city, so no city is bigger.' },
    ],
    ask: ['ml-scaling', 'ds-encoding', 'ds-missing', 'ml-feature-engineering'],
    cards: [
      { front: 'What does one-hot encoding do?', back: 'It makes one column for each word, with 1 for yes and 0 for no.' },
      { front: 'Why do you put the steps in a Pipeline?', back: 'New data gets the same steps, and the steps learn only from the training data.' },
      { front: 'The ages are 25, empty and 35. What did the first step put in the empty place?', back: '30, the mean of 25 and 35.', hide: ['<i class="z2 ch">30</i>'] },
    ],
    src: 'https://scikit-learn.org/stable/modules/compose.html',
  },
  {
    id: 'learn-ml-trees',
    say: 'A decision tree asks questions, one after another: more than 80 square metres? Near the city? One deep tree easily learns by heart. So use many trees. A random forest trains many trees side by side, each on random rows and columns, and takes the mean or a vote. Boosting trains small trees one after another. Each new tree repairs the mistakes that are left. For data in tables, boosting (try the library XGBoost) is often the first strong choice.',
    pic: {
      kind: 'time',
      end: 12,
      rows: [
        { name: 'Right answer', bars: [[0, 12, '10', 'good']] },
        { name: 'One tree', bars: [[0, 3, '12', 'bad']] },
        { name: 'Forest', bars: [[0, 3, '9', 'now'], [0, 3, '12', 'now'], [0, 3, '9', 'now'], [3, 6, 'mean 10', 'good']] },
        { name: 'Boosting', bars: [[0, 3, '7', 'now'], [3, 6, '+ 2', 'now'], [6, 9, '+ 1', 'now'], [9, 12, '= 10', 'good']] },
      ],
      steps: [
        { at: 3, say: 'The right answer is 10. One tree says 12.' },
        { at: 6, say: 'Forest: three trees at the same time. The mean is 10.' },
        { at: 9, say: 'Boosting: 7 is 3 too low. The next trees repair it.' },
        { at: 12, say: 'Forest: side by side, then the mean. Boosting: one after another.' },
      ],
    },
    code: 'from sklearn.datasets import make_friedman1    # makes test data\nfrom sklearn.ensemble import GradientBoostingRegressor as Boost\nfrom sklearn.ensemble import RandomForestRegressor as Forest\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeRegressor as Tree\n\nX, y = make_friedman1(400, noise=1, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, random_state=0)\n\nfor Model in (Tree, Forest, Boost):\n    model = Model(random_state=0).fit(X_train, y_train)\n    error = abs(model.predict(X_test) - y_test).mean()\n    print(f"{Model.__name__:27}{error:.1f}")',
    lang: 'python',
    prints: 'DecisionTreeRegressor      2.7\nRandomForestRegressor      1.7\nGradientBoostingRegressor  1.4',
    after: 'The number is the mean error: smaller is better. On other data, the forest can win.',
    remember: 'Forest: side by side. Boosting: one after another.',
    check: [
      { q: 'What does each new tree learn in gradient boosting?', choices: ['The same rows again, to be sure', 'The mistakes that the earlier trees left', 'A random part of the data, alone'], answer: 1, why: 'The trees work one after another. Each one repairs what is still wrong. Random parts side by side is a random forest.' },
      { q: 'Why is a random forest usually better than one deep tree?', choices: ['The trees make different mistakes, and the mean removes many of them', 'It needs less memory', 'Each tree repairs the one before'], answer: 0, why: 'One deep tree learns the noise by heart. In the mean of many different trees, much of this noise disappears.' },
    ],
    ask: ['ml-decision-tree', 'ml-random-forest', 'ml-bagging-boosting', 'ml-gradient-boosting'],
    cards: [
      { front: 'How does a random forest work?', back: 'Many trees learn side by side on random rows and columns. Then they vote, or you take the mean.' },
      { front: 'How does boosting work?', back: 'Small trees, one after another. Each one repairs the mistakes that are left.' },
      { front: 'Three trees say 9, 12 and 9. What does the forest say?', back: '10: the mean of 9, 12 and 9.', hide: ['mean 10'] },
    ],
    src: 'https://scikit-learn.org/stable/modules/ensemble.html',
  },
  {
    id: 'learn-ml-groups',
    say: 'Sometimes you have data without answers. K-means makes groups. You choose how many: k. It places k centres, each point joins the nearest centre, and each centre moves to the middle of its points. It repeats this until nothing changes. PCA does another job: it makes the data smaller. It turns many columns into a few new ones and keeps as much of the differences between the points as it can. Scale the data before you use them.',
    pic: {
      kind: 'live',
      html: (() => { const sq = ([x, y]) => `<rect x="${gx(x) - 6}" y="${gy(y) - 6}" width="12" height="12" class="sq"/>`, ci = ([x, y]) => dot(gx(x), gy(y), 'now'), all = [...LOW, ...HIGH], ends = [-7, 7].map(t => `${gx(29 / 6 + t * .7217)} ${gy(5 + t * .6922)}`);
        return '<div class="two"><div><p class="t">K-means: 2 groups</p>' + svg(150, 150, 'Six points in two groups', line('M10 6V142H146', 'axis')
          + `<g class="a">${all.map(p => dot(gx(p[0]), gy(p[1]))).join('')}</g><g class="b">${LOW.slice(0, 2).map(ci).join('')}${[LOW[2], ...HIGH].map(sq).join('')}</g><g class="c">${LOW.map(ci).join('')}${HIGH.map(sq).join('')}</g>`
          + `<g class="k1">${cross(1, 1, 'now')}${cross(3, 3, 'wt')}</g><g class="k2">${cross(1.5, 1.5, 'now')}${cross(6.5, 6.75, 'wt')}</g><g class="k3">${cross(5 / 3, 2, 'now')}${cross(8, 8, 'wt')}</g>`)
          + '<p class="n k3">Two groups, nobody named them</p></div><div class="z6"><p class="t">PCA: from 2 to 1</p>' + svg(150, 150, 'The same points on one line', line('M10 6V142H146', 'axis') + line('M' + ends.join('L'), 'good')
          + all.map(([x, y]) => { const [a, b] = onLine(x, y); return line(`M${gx(x)} ${gy(y)}L${gx(a)} ${gy(b)}`, 'thin') + dot(gx(x), gy(y), 'pale', 4) + dot(gx(a), gy(b), 'good', 5); }).join(''))
          + '<p class="n">The place on the line keeps 98%</p></div></div>'; })(),
      css: PLOT + '.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;max-width:500px;margin-inline:auto}.t{margin:0 0 6px;font-weight:700;font-size:15px;line-height:1.25}.n{margin:6px 0 0;font-size:14px;line-height:1.3}.v .sq{fill:var(--wait)}.v .wt{stroke:var(--wait)}.v .x{stroke-width:4}.v .thin{stroke:var(--live-line);stroke-width:1.5}.v .pale{fill:var(--live-line)}',
      options: (() => { const on = list => ['a', 'b', 'c', 'k1', 'k2', 'k3'].filter(c => !list.includes(c)).map(c => `.${c}`).join() + '{visibility:hidden}'; return steps([
        ['Points', 'Six points. Nobody says which ones belong together.', on(['a'])],
        ['Centres', 'K-means: place two centres (✕) anywhere.', on(['a', 'k1'])],
        ['Join', 'Each point joins the nearest centre.', on(['b', 'k1'])],
        ['Move', 'Each centre moves to the middle of its points.', on(['b', 'k2'])],
        ['Repeat', 'Join and move again, until nothing changes. Two groups.', on(['c', 'k3'])],
        ['PCA', 'K-means groups. PCA makes smaller: two numbers become one.', on(['c', 'k3'])],
      ]); })(),
    },
    code: 'import numpy as np\nfrom sklearn.cluster import KMeans\nfrom sklearn.decomposition import PCA\n\nX = np.array([[1, 2], [2, 1], [2, 3],\n              [7, 8], [8, 7], [9, 9]])\n\nkmeans = KMeans(n_clusters=2, random_state=0).fit(X)\nprint(kmeans.labels_)                  # the group of each point\n\npca = PCA(n_components=1).fit(X)\nprint(pca.transform(X).round(1).ravel())    # one number each\nprint(pca.explained_variance_ratio_.round(2))',
    lang: 'python',
    prints: '[1 1 1 0 0 0]\n[-4.8 -4.8 -3.4  3.6  3.7  5.8]\n[0.98]',
    after: 'The names 0 and 1 of the groups mean nothing. 0.98 says: one number keeps 98% of the variance, the spread of the points.',
    remember: 'K-means groups, PCA makes smaller.',
    check: [
      { q: 'What do you have to tell K-means before it starts?', choices: ['The right group of some points', 'The middle of each group', 'How many groups you want'], answer: 2, why: 'You choose k. To find a good k, you try some values and compare how tight and how separate the groups are.' },
      { q: 'You have 300 columns, and many say nearly the same. You want 20 columns. What do you use?', choices: ['K-means with k = 20', 'PCA', 'Logistic regression'], answer: 1, why: 'PCA makes a few new columns from many. K-means puts rows into groups, it does not make columns fewer.' },
    ],
    ask: ['ml-kmeans', 'ml-choose-k', 'ml-pca', 'ml-types'],
    cards: [
      { front: 'What are the two steps that K-means repeats?', back: 'Each point joins the nearest centre. Each centre moves to the middle of its points.' },
      { front: 'What is PCA for?', back: 'To turn many columns into a few new ones, and keep most of the differences.' },
      { front: 'Which method puts these six points into two groups?', back: 'K-means, with k = 2.', hide: ['K-means: 2 groups'] },
    ],
    src: 'https://scikit-learn.org/stable/modules/clustering.html',
  },
  {
    id: 'learn-ml-networks',
    say: 'A neuron multiplies its inputs by weights, adds them, and gives the result to an activation function. A common one is ReLU: below 0 becomes 0. A neural network is layers of neurons. Training has two moves. Forward: numbers go through the layers and give a guess. Backward: the error goes back, and each weight learns how much it caused. This is backpropagation. Then gradient descent changes every weight a little. Many layers are called deep learning.',
    pic: {
      kind: 'live',
      html: (() => { const cell = (x, y, t, cls, group) => `<g class="${group}"><circle cx="${x}" cy="${y}" r="21" class="cell ${cls}"/>${word(x, y + 5, t)}</g>`, arrow = (a, b, y, cls) => line(`M${a} ${y}H${b}m${b > a ? '-7 -6l7 6l-7 6' : '7 -6l-7 6l7 6'}`, cls);
        return svg(300, 236, 'Two weights. A guess goes forward, the error goes backward', word(36, 14, 'input') + word(150, 14, 'neuron') + word(264, 14, 'guess')
          + cell(36, 45, '2', '', 'z1') + arrow(62, 124, 45) + word(92, 37, '× 0.5') + arrow(176, 238, 45) + word(206, 37, '× 0.5') + cell(150, 45, '1', 'c1', 'z2') + cell(264, 45, '0.5', 'c1', 'z2')
          + `<g class="z3">${word(264, 86, 'too low!', 'tbad')}${word(264, 104, 'right is 3', 'tbad')}</g>`
          + `<g class="z4">${arrow(210, 24, 100, 'bad')}${word(117, 90, 'backward: weights up', 'tbad')}${word(117, 121, '0.5 becomes 0.75', 'tbad')}</g>`
          + `<g class="z5">${cell(36, 158, '2', '', '')}${arrow(62, 124, 158)}${word(92, 150, '× 0.75')}${arrow(176, 238, 158)}${word(206, 150, '× 0.75')}${cell(150, 158, '1.5', 'c1', '')}${cell(264, 158, '1.12', 'c1', '')}</g>`
          + `<g class="z6">${word(150, 206, 'next guesses: 2.13, then 2.93', 'tgood')}${word(150, 228, 'very near 3', 'tgood')}</g>`); })(),
      css: PLOT + '.v .cell{fill:var(--live-paper);stroke:var(--live-ink);stroke-width:2.5}.v .c1{fill:var(--now-wash);stroke:var(--now)}',
      options: steps([
        ['Network', 'The input is 2. Each arrow has a weight: 0.5.'],
        ['Forward', 'Forward: 2 × 0.5 is 1. Then 1 × 0.5 is 0.5.'],
        ['Error', 'The right answer is 3. The guess is too low.'],
        ['Backward', 'Backward: each weight learns its part of the error, and changes.'],
        ['Forward again', 'Forward again, with the new weights: 1.12. Better.'],
        ['Repeat', 'Forward to guess, backward to learn. Again and again.'],
      ]),
    },
    code: 'x, right = 2, 3\nw1, w2 = 0.5, 0.5\nrate = 0.05\n\nfor turn in range(5):\n    neuron = max(0, w1 * x)            # forward, with ReLU\n    guess = w2 * neuron\n    print(f"guess {guess:.2f}   weights {w1:.2f} {w2:.2f}")\n\n    error = guess - right              # backward\n    slope2 = 2 * error * neuron        # the part of w2\n    slope1 = 2 * error * w2 * x        # the part of w1\n    w2 = w2 - rate * slope2            # gradient descent\n    w1 = w1 - rate * slope1',
    lang: 'python',
    prints: 'guess 0.50   weights 0.50 0.50\nguess 1.12   weights 0.75 0.75\nguess 2.13   weights 1.03 1.03\nguess 2.93   weights 1.21 1.21\nguess 3.01   weights 1.23 1.23',
    after: 'A real network does the same with thousands or billions of weights. PyTorch calculates the slopes for you.',
    remember: 'Forward to guess, backward to learn.',
    check: [
      { q: 'What does backpropagation calculate?', choices: ['How much each weight caused the error', 'The guess for a new example', 'The best number of layers'], answer: 0, why: 'It sends the error back through the layers and gives each weight its slope. Gradient descent then changes the weights.' },
      { q: 'What happens if a network has no activation functions between its layers?', choices: ['It learns faster', 'It works only like one straight line', 'The guess is always 0'], answer: 1, why: 'Multiply and add, many times, is still only multiply and add. The activation function bends the line, so the network can learn curves.' },
    ],
    ask: ['ml-neural-network', 'ml-backprop', 'ml-activation', 'ml-pytorch-loop'],
    cards: [
      { front: 'What does one neuron do?', back: 'It multiplies the inputs by weights, adds them, and uses an activation function.' },
      { front: 'What are the two moves of training a network?', back: 'Forward to guess. Backward to give each weight its part of the error.' },
      { front: 'The weights were 0.5 and 0.5. What did the backward move do?', back: 'It raised both weights to 0.75, because the guess was too low.', hide: ['0.5 becomes 0.75'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation',
  },
  {
    id: 'learn-ml-words',
    say: 'A model needs numbers, so how do you give it words? The simple way counts the words of each text. But then "paid leave" and "free holidays" have nothing in common, because no word is the same. An embedding is better: a list of numbers (a vector) for the meaning. Texts with a similar meaning get similar numbers, so they are near each other. RAG, the next course, uses this to find the right text.',
    pic: {
      kind: 'live',
      html: '<div class="two"><div><p class="t z1">Count the words</p><div class="q z1"><i>paid leave</i><i>paid invoice</i><b>0.5</b></div><small class="z1">one same word: “paid”</small><div class="q z2"><i>paid leave</i><i>free holidays</i><b class="no">0</b></div><small class="z2">no same word, but near in meaning!</small></div>'
        + '<div class="z3"><p class="t">Embedding: a map of meaning</p>' + svg(300, 172, 'A map. Paid leave and free holidays are near each other, paid invoice is far away', line('M24 6V146H296', 'axis') + word(294, 166, 'time off', '', 'end') + word(32, 15, 'money', '', 'start')
          + `<g class="z4"><ellipse cx="226" cy="106" rx="30" ry="21" class="ln good"/>${word(226, 62, 'near: 0.99', 'tgood')}</g>`
          + dot(47, 29, 'bad', 7) + word(60, 41, 'paid invoice', '', 'start') + dot(214, 99, 'now', 7) + word(226, 80, 'free holidays') + dot(238, 113, 'now', 7) + word(240, 140, 'paid leave')) + '</div></div>',
      css: PLOT + '.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px 26px;align-items:start}.t{margin:0 0 7px;font-weight:700}.q{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 38px;gap:3px 6px;align-items:center}.q i{box-sizing:border-box;padding:6px 2px;border:2.5px solid var(--live-ink);border-radius:6px;font-style:normal;font-size:15px;line-height:1.2;text-align:center}.q b{text-align:right;font-size:18px}.q .no{color:var(--bad)}.two small{display:block;margin:3px 0 10px;font-size:14px;color:var(--live-note)}',
      options: steps([
        ['Count', 'Count the words. Two texts share “paid”: similar, 0.5.'],
        ['Problem', 'Leave and holidays mean nearly the same. Counting says 0.'],
        ['Embedding', 'An embedding gives each text a place by its meaning.'],
        ['Near', 'Near in meaning, near in space: 0.99, without one same word.'],
      ]),
    },
    code: 'from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ntexts = ["paid leave", "free holidays", "paid invoice"]\n\ncounts = CountVectorizer().fit_transform(texts)\nprint(counts.toarray())       # one column for each word\nprint(cosine_similarity(counts)[0].round(2))\n\n# Made by hand: [time off, money]. A real model has hundreds\nvectors = [[0.9, 0.2], [0.8, 0.3], [0.1, 0.9]]\nprint(cosine_similarity(vectors)[0].round(2))',
    lang: 'python',
    prints: '[[0 0 0 1 1]\n [1 1 0 0 0]\n [0 0 1 0 1]]\n[1.  0.  0.5]\n[1.   0.99 0.32]',
    after: 'The last two lists compare "paid leave" with all three texts. 1 means: the same direction. 0 means: nothing in common. A real embedding model learns its numbers from a lot of text.',
    remember: 'Near in meaning, near in space.',
    check: [
      { q: 'What is an embedding?', choices: ['A list of numbers for the meaning of a text', 'The number of words in a text', 'A text that is packed to save space'], answer: 0, why: 'Texts with a similar meaning get similar numbers. So a computer can compare meanings.' },
      { q: 'A user searches for "holiday". The document says only "paid leave". Which search finds it?', choices: ['Search by counting the same words', 'Both find it in the same way', 'Search with embeddings'], answer: 2, why: 'The two texts share no word, so counting gives 0. Their embeddings are near each other, because the meaning is similar.' },
    ],
    ask: ['ai-embedding', 'ai-embeddings-learned'],
    cards: [
      { front: 'What is an embedding?', back: 'A list of numbers for the meaning. Similar meaning, similar numbers.' },
      { front: 'What is the weak side of counting words?', back: 'It sees only the same words. "Leave" and "holidays" have nothing in common for it.' },
      { front: '“Paid leave” and “free holidays” share no word. How similar are they on the map?', back: 'Very near: 0.99. The embedding sees the meaning, not the words.', hide: ['near: 0.99'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/embeddings',
  },
  {
    id: 'learn-ml-api',
    say: 'A trained model is only a file. To use it in an app, you save it, load it once when the FastAPI server starts, and call `predict` in an endpoint. Save the whole Pipeline, not only the model. Then watch it. The world changes, but the model stays the same. So its answers slowly get worse. This is called drift. Compare new data and real results with the old ones, and train again when they are too different.',
    pic: {
      kind: 'flow',
      boxes: [['Train', 'On the data of today'], ['Save', 'Pipeline and model in one file'], ['Serve', 'FastAPI loads it once: /predict'], ['Watch', 'New data and real results'], ['Drift', 'The world changed, the model did not']],
      loop: true,
      steps: [
        { at: 0, say: 'Train the model and test it.' },
        { at: 1, say: 'Save the whole pipeline in a file, with its version.' },
        { at: 2, say: 'The API loads the file once and answers every request.' },
        { at: 3, say: 'Watch: is new data different? Are the answers still right?' },
        { at: 4, tone: 'bad', say: 'Drift: the answers get worse, and there is no error message.' },
        { at: 0, tone: 'good', say: 'Train again with new data. The circle starts again.' },
      ],
    },
    code: 'from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\nfrom sklearn.linear_model import LinearRegression\n\n# train.py does this once, then joblib.dump(model, "model.joblib")\nmodel = LinearRegression().fit([[50], [80], [100]], [100, 160, 200])\napp = FastAPI()        # main.py: model = joblib.load("model.joblib")\n\n@app.post("/predict")\ndef predict(size: float):\n    return {"price": round(float(model.predict([[size]])[0]))}\n\nprint(TestClient(app).post("/predict?size=90").json())',
    lang: 'python',
    prints: '{\'price\': 180}',
    after: 'Suppose that next year this home really costs 240. The model still says 180. That is drift. Load a joblib file only if you trust it: it can run code. Use the same scikit-learn version for saving and loading.',
    remember: 'The world changes, the model does not.',
    check: [
      { q: 'Where do you load the model in a FastAPI app?', choices: ['In the endpoint, for every request', 'Once, when the server starts', 'In the browser of the user'], answer: 1, why: 'Loading a file takes time. Load it once and keep it in memory. Then each request only calls `predict`.' },
      { q: 'A model was good in January and is bad in December. Nobody changed the code. What is the likely reason?', choices: ['Drift: the new data is different', 'The model file gets old and loses numbers', 'The model learned too much from its users'], answer: 0, why: 'A saved model does not change by itself. The world does, for example prices or customers. Train again with new data.' },
    ],
    ask: ['ml-deploy-api', 'ml-drift-monitoring', 'ml-versioning', 'ml-project-talk'],
    cards: [
      { front: 'What is drift?', back: 'The world changes and the model does not. So its answers slowly get worse.' },
      { front: 'What do you save: the model, or the whole pipeline?', back: 'The whole pipeline. New data must get the same steps as the training data.' },
      { front: 'The API runs. What is the next step, so that you find drift?', back: 'Watch: compare new data and real results with the old ones.', hide: ['Watch', 'New data and real results'] },
    ],
    src: 'https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring',
  },
];
