// Finds mistakes in the question files. Use: node source/check.js [file ...]
const fs = require('fs'), path = require('path'), { execFile } = require('child_process');
const here = __dirname, Q = path.join(here, 'questions');
const extra = ['print.js', 'print-python.js', 'tasks-js.js', 'tasks-react.js', 'tasks-python.js', 'print-data.js', 'tasks-data.js', 'print-sql.js', 'tasks-sql.js', 'asked.js', 'lessons/python.js', 'lessons/fastapi.js', 'lessons/machinelearning.js', 'lessons/rag.js', 'lessons/sql.js', 'lessons/aiengineer.js', 'lessons/aws.js', 'lessons/aitools.js'].map(f => path.join(here, f));
const WAY = Object.fromEntries(require('./lessons/courses.js').map(c => [c.id, c.lessons.map(l => l[0])])), QUESTIONS = new Set(fs.readdirSync(Q).filter(f => f.endsWith('.js')).flatMap(f => { try { return require(path.join(Q, f)).map(q => q.id); } catch { return []; } })), inLessons = f => path.basename(path.dirname(f)) === 'lessons';
const all = [...fs.readdirSync(Q).filter(f => f.endsWith('.js')).map(f => path.join(Q, f)), ...extra].filter(f => fs.existsSync(f));
const chosen = process.argv.slice(2).map(f => path.resolve(f)); const files = chosen.length ? chosen : all;
const TONES = ['now', 'good', 'bad', 'wait', 'off'], KINDS = ['flow', 'choose', 'compare', 'tree', 'nest', 'lanes', 'time', 'live', 'widget'], WIDGETS = ['flex', 'grid', 'box-model', 'debounce', 'rerender'];
const problems = [], ids = new Map(), widgets = new Map(), count = {}; let where = '';
const bad = m => problems.push(`${where}: ${m}`);
const words = s => String(s).trim().split(/\s+/).length;
const text = (v, name, max) => { if (typeof v !== 'string' || !v.trim()) bad(`${name} is missing`); else if (max && words(v) > max) bad(`${name} has ${words(v)} words, the limit is ${max}`); };
const tone = t => { if (t !== undefined && !TONES.includes(t)) bad(`unknown tone "${t}"`); };

function parseTree(s) { // 'A(B,C(D))' -> { name, kids }
  let i = 0; const node = () => { let n = ''; while (i < s.length && !'(),'.includes(s[i])) n += s[i++]; const o = { name: n.trim(), kids: [] };
    if (s[i] === '(') { do { i++; o.kids.push(node()); } while (s[i] === ','); if (s[i] !== ')') throw new Error('a bracket is missing'); i++; } return o; };
  const t = node(); if (i !== s.length) throw new Error('text after the end of the tree'); return t;
}
const flat = t => [t, ...t.kids.flatMap(flat)], deep = t => 1 + Math.max(0, ...t.kids.map(deep));

function pic(p) {
  if (!p || !KINDS.includes(p.kind)) return bad('the picture is missing or its kind is unknown');
  count[p.kind] = (count[p.kind] || 0) + 1;
  if (p.kind === 'widget') { if (!WIDGETS.includes(p.name)) bad(`unknown widget "${p.name}"`); else if (widgets.has(p.name)) bad(`widget ${p.name} is also used in ${widgets.get(p.name)}`); else widgets.set(p.name, where); return; }
  if (p.kind === 'compare') {
    if (!(p.heads?.length >= 2 && p.heads.length <= 4)) bad('compare needs 2 to 4 heads');
    if (!(p.rows?.length >= 2 && p.rows.length <= 6)) bad('compare needs 2 to 6 rows');
    for (const r of p.rows || []) { if (r.length !== p.heads.length + 1) bad(`row "${r[0]}" has ${r.length - 1} cells for ${p.heads.length} heads`); for (const c of r.slice(1)) if (words(c) > 5) bad(`cell "${c}" is too long`); }
    if (p.say?.length !== p.rows?.length) bad('compare needs one say line for each row'); (p.say || []).forEach(s => text(s, 'say', 14)); return;
  }
  const steps = p.kind === 'live' ? p.options : p.steps;
  if (!(steps?.length >= 2 && steps.length <= 8)) return bad('a picture needs 3 to 7 steps (2 and 8 are the hard limits)');
  steps.forEach(s => text(s.say, 'say', 14));
  if (p.kind === 'flow') { if (!(p.boxes?.length >= 2 && p.boxes.length <= 6)) bad('flow needs 3 to 6 boxes'); for (const s of steps) { tone(s.tone); for (const a of [].concat(s.at)) if (!p.boxes[a]) bad(`flow has no box ${a}`); } for (const b of p.boxes) { if (!Array.isArray(b)) bad('each box is a list: [title, small text]'); else { if (b[0].length > 24) bad(`box title "${b[0]}" is too long`); if (b[1] && b[1].length > 48) bad(`box text "${b[1]}" is too long`); } } }
  if (p.kind === 'choose') {
    if (!(p.asks?.length >= 1 && p.asks.length <= 4)) return bad('choose needs 1 to 4 questions'); if (!p.last?.[0]) bad('choose needs a last result');
    for (const a of p.asks) { if (!['yes', 'no'].includes(a[1])) bad(`"${a[0]}": the way out must be yes or no`); text(a[0], 'question', 8); text(a[2], 'result', 5); if (a[3]) text(a[3], 'small text', 8); }
    for (const s of steps) { tone(s.tone); if (s.way === 'all') continue; if (!Array.isArray(s.way)) { bad('a step needs a way'); continue; } s.way.forEach((x, k) => { if (!['yes', 'no'].includes(x)) bad(`the answer "${x}" is not yes or no`); else if (!p.asks[k]) bad('a way is longer than the chart'); else if (x === p.asks[k][1] && k < s.way.length - 1) bad('a way goes on after its result'); }); }
    if (steps.at(-1).way !== 'all') bad("the last step of choose must be way: 'all'");
  }
  if (p.kind === 'tree' || p.kind === 'nest') {
    let t; try { t = parseTree(p.tree); } catch (e) { return bad('tree: ' + e.message); }
    const n = flat(t).map(x => x.name); if (new Set(n).size !== n.length) bad('two parts of the tree have the same name'); if (n.length > 10) bad(`the tree has ${n.length} names, the limit is 9`);
    if (p.kind === 'nest' && deep(t) > 5) bad('nest is too deep'); n.forEach(x => { if (x.length > 22) bad(`name "${x}" is too long`); });
    for (const s of steps) for (const k of Object.keys(s)) { if (TONES.includes(k)) s[k].forEach(x => { if (!n.includes(x)) bad(`the tree has no "${x}"`); }); else if (k === 'tag') Object.entries(s.tag).forEach(([x, v]) => { if (!n.includes(x)) bad(`tag: the tree has no "${x}"`); if (v.length > 24) bad(`tag "${v}" is too long`); }); else if (k !== 'say') bad(`unknown word "${k}" in a tree step`); }
  }
  if (p.kind === 'lanes') {
    if (!(p.lanes?.length >= 2 && p.lanes.length <= 4)) bad('lanes needs 2 to 4 columns'); const lines = (p.code || '').split('\n').length;
    if (p.code && lines > 12) bad('the code in the picture has more than 12 lines');
    for (const s of steps) { if (s.put?.length !== p.lanes.length) bad(`a step fills ${s.put?.length} of ${p.lanes.length} columns`); if (s.line !== undefined && !(p.code && [].concat(s.line).every(l => l >= 1 && l <= lines))) bad(`line ${s.line} is not in the code`); const seen = new Set(); for (const c of s.put || []) { if (c.length > 6) bad('more than 5 things in a column'); for (const x of c) { if (x.length > 26) bad(`"${x}" is too long for a column`); if (seen.has(x)) bad(`"${x}" is in the picture two times in one step`); seen.add(x); } } }
  }
  if (p.kind === 'time') { if (!(p.end > 0)) bad('time needs an end'); if (!(p.rows?.length >= 1 && p.rows.length <= 5)) bad('time needs 1 to 5 rows'); for (const r of p.rows || []) for (const [a, b, , t] of r.bars) { if (!(a >= 0 && b > a && b <= p.end)) bad(`bar ${a} to ${b} does not fit`); tone(t); } for (const m of p.marks || []) { if (!(m[0] >= 0 && m[0] <= p.end)) bad('a mark is outside the time'); tone(m[2]); } let last = -1; for (const s of steps) { if (!(s.at > last && s.at <= p.end)) bad('the times of the steps must go up'); last = s.at; } if (last !== p.end) bad('the last step must be at the end'); }
  if (p.kind === 'live') { text(p.html, 'html'); steps.forEach(o => { text(o.name, 'option name'); if (typeof o.css !== 'string') bad(`option ${o.name} needs css`); }); if (/<script|\son\w+=|https?:/i.test(p.html + p.css + steps.map(o => o.css).join())) bad('live must not have scripts or outside links'); }
}
function newId(x, lesson) { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.id || '')) bad('the id is missing or not in lower case with dashes'); if (ids.has(x.id)) bad(`the same id is in ${ids.get(x.id)}`); ids.set(x.id, where); if (!lesson && ![1, 2, 3].includes(x.level)) bad('level must be 1, 2 or 3'); }
function code(c, max = 14) { const l = c.split('\n'); if (l.length > max) bad(`code has ${l.length} lines, the limit is ${max}`); const w = l.find(x => x.length > 70); if (w) bad(`a code line is too long: ${w.slice(0, 40)}…`); }

// numpy, pandas and scikit-learn live in their own Python: DATA_PYTHON=/path/to/python node source/check.js
const DATA_PY = process.env.DATA_PYTHON || 'python3', hasData = (() => { try { require('child_process').execFileSync(DATA_PY, ['-I', '-c', 'import numpy, pandas, sklearn'], { stdio: 'ignore', timeout: 30000 }); return true; } catch { return false; } })();
// The code of a lesson may write a file, so it runs in an empty folder and not in the project
const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'interview-board-check-')); process.on('exit', () => fs.rmSync(TMP, { recursive: true, force: true })); let runs = 0;
// Only a few programs at the same time. Their time limit begins when they start, not when they wait
const FREE = { n: Math.max(2, Math.min(8, require('os').cpus().length - 2)), wait: [] };
async function exec(exe, args, options) {
  if (FREE.n) FREE.n--; else await new Promise(r => FREE.wait.push(r)); const t = Date.now();
  const out = await new Promise(r => execFile(exe, args, options, (e, out, err) => r({ e, out, err, ms: Date.now() - t })));
  const next = FREE.wait.shift(); if (next) next(); else FREE.n++; return out;
}
const py = (src, ms = 8000, exe = 'python3') => exec(exe, ['-I', '-c', src], { timeout: ms, cwd: fs.mkdtempSync(path.join(TMP, `${++runs}-`)) });
const node = (src, ms = 5000) => exec(process.execPath, ['--input-type=commonjs', '-e', src], { timeout: ms });
// A lesson in SQL runs on SQLite. `setup` makes the tables. Each row of a result is one line, its values joined by ", "
const SQL_LESSON = (setup, run) => 'import sqlite3,json\ndb=sqlite3.connect(":memory:",isolation_level=None)\nd=json.loads(' + JSON.stringify(JSON.stringify({ setup, run })) + ')\ndb.executescript(d["setup"])\nb=""\nfor c in d["run"]+";":\n    b+=c\n    if c==";" and sqlite3.complete_statement(b):\n        r=db.execute(b) if b.strip(" ;\\n") else None\n        b=""\n        if r is not None and r.description:\n            for v in r.fetchall(): print(", ".join("NULL" if x is None else str(x) for x in v))';
let skipped = 0;
(async () => {
  const jobs = [];
  for (const f of files) {
    const name = inLessons(f) ? 'lessons/' + path.basename(f) : path.basename(f); where = name; let list;
    try { list = require(f); } catch (e) { bad('the file does not load: ' + e.message.split('\n')[0]); continue; }
    if (!Array.isArray(list) || !list.length) { bad('the file has no list'); continue; }
    for (const k of Object.keys(count)) delete count[k];
    if (name === 'asked.js') { list.forEach((x, i) => { where = `asked.js ${i + 1}`; text(x.q, 'q', 30); if (!['html', 'css', 'javascript', 'typescript', 'react', 'nextjs', 'python', 'fastapi', 'datascience', 'machinelearning', 'ai', 'databases', 'general', 'aws'].includes(x.topic)) bad('unknown topic'); if (!['nepal', 'abroad'].includes(x.where)) bad('where must be nepal or abroad'); if (/^https:\/\/([\w-]+\.)*(linkedin\.com|dev\.to|gist\.github\.com|hashnode\.dev)\/|^https:\/\/(medium\.com\/@|(?!www\.)[\w-]+\.medium\.com)/.test(x.src || '')) bad('this address holds the name of a private person: write only the website, such as linkedin.com'); else if (!/^https:\/\/|^(linkedin\.com|medium\.com|github\.com|dev\.to|hashnode\.dev|personal blog)$/.test(x.src || '')) bad('the source is missing'); }); const known = new Set(all.filter(g => !g.endsWith('asked.js')).flatMap(g => { try { return require(g).map(y => y.id); } catch { return []; } })); list.forEach((x, i) => { where = `asked.js ${i + 1}`; if (x.answer && !known.has(x.answer)) bad(`the answer "${x.answer}" does not exist`); }); where = name; console.log(`asked.js: ${list.length} items, ${list.filter(x => x.where === 'nepal').length} from Nepal, ${list.filter(x => x.answer).length} with an answer`); continue; }
    for (const x of list) {
      where = `${name} ${x.id}`; newId(x, inLessons(f));
      if (inLessons(f)) { const w = where, course = path.basename(f, '.js');
        if (!WAY[course].includes(x.id)) bad('this id is not in courses.js'); text(x.say, 'say', 80); pic(x.pic); code(x.code); text(x.remember, 'remember', 12); if (!/^https:\/\//.test(x.src || '')) bad('src is missing');
        if (!x.prints && !x.result) bad('prints is missing: say what the code really prints'); if (x.letters && x.letters.split(', ').map(l => l[0]).join('') !== x.remember.replace(/[^A-Za-z ]/g, '').split(' ').map(l => l[0]).join('')) bad('the letters do not fit the line to remember');
        if (x.check?.length !== 2) bad('a lesson needs 2 questions'); for (const q of x.check || []) { text(q.q, 'question', 24); text(q.why, 'why', 40); if (!(q.choices?.length >= 2 && q.choices.length <= 4) || !q.choices[q.answer]) bad(`"${q.q}": 2 to 4 choices, and one is the answer`); if (new Set(q.choices).size !== q.choices.length) bad('two choices are the same'); }
        if (x.check?.length === 2 && x.check[0].answer === x.check[1].answer) bad('both right answers are in the same place'); if (!(x.ask?.length >= 1 && x.ask.length <= 4)) bad('1 to 4 interview questions are needed'); for (const id of x.ask || []) if (!QUESTIONS.has(id)) bad(`there is no question ${id}`);
        if (x.cards?.length !== 3) bad('a lesson needs 3 cards'); if (!x.cards?.some(c => c.hide)) bad('one card needs a picture with an empty place (hide)'); for (const c of x.cards || []) { text(c.front, 'card front', 20); text(c.back, 'card back', 24); for (const t of c.hide || []) { const n = JSON.stringify(x.pic, (k, v) => ['css', 'say', 'steps'].includes(k) ? undefined : v).split(JSON.stringify(t).slice(1, -1)).length - 1; if (n !== 1) bad(`the card hides "${t}", and the picture has it ${n} times`); } }
        const more = course === 'machinelearning' || /^\s*(import|from) (numpy|pandas|sklearn|fastapi|pydantic|sqlalchemy|sqlmodel|httpx|jwt|pytest|boto3|moto|rank_bm25|langchain_core|langgraph|langfuse|mcp)/m.test(x.code), run = x.lang === 'sql' ? s => py(SQL_LESSON(x.setup || '', s)) : x.lang === 'python' ? more ? hasData ? s => py(s, 40000, DATA_PY) : (skipped++, null) : py : null; if (x.prints && !run && x.lang !== 'python') bad('check.js cannot run this language: use result, not prints'); if (x.prints && run) jobs.push(run(x.code).then(({ out, err }) => { if (out.trimEnd() !== x.prints) problems.push(`${w}: it prints ${JSON.stringify(out || err.slice(-200))}, not ${JSON.stringify(x.prints)}`); }));
        continue; }
      if (name === 'print.js' || name === 'print-python.js' || name === 'print-data.js') { const run = name === 'print.js' ? node : name === 'print-python.js' ? py : hasData ? src => py(src, 40000, DATA_PY) : null;
        code(x.code, 18); text(x.why, 'why', 60); if (x.pic) pic(x.pic); if (!x.choices?.[x.answer]) bad('the answer is not one of the choices'); if (new Set(x.choices).size !== x.choices?.length) bad('two choices are the same');
        const w = where; if (run) jobs.push(run(x.code).then(({ out, e }) => { const got = out.trim().split('\n').join(' '); if (e) problems.push(`${w}: the code fails: ${e.message.split('\n')[1]}`); else if (got !== x.choices[x.answer]) problems.push(`${w}: it prints "${got}", the answer says "${x.choices[x.answer]}"`); }));
      } else if (name === 'print-sql.js' || name === 'tasks-sql.js') { const task = name === 'tasks-sql.js', w = where;
        if (task) { text(x.title, 'title', 12); text(x.ask, 'ask', 90); text(x.solution, 'solution'); text(x.hint, 'hint', 40); text(x.why, 'why', 60); if (typeof x.start !== 'string') bad('start is missing'); } else { code(x.code, 14); text(x.why, 'why', 60); if (x.pic) pic(x.pic); if (!x.choices?.[x.answer]) bad('the answer is not one of the choices'); if (new Set(x.choices).size !== x.choices?.length) bad('two choices are the same'); }
        if (x.topic !== 'databases') bad('topic must be databases'); if (!/create table/i.test(x.setup || '')) { bad('setup needs create table'); continue; }
        // The result is compared as text: values of a row joined by ", ", rows by " / ", nothing found is "no rows", an empty value is NULL.
        const sql = 'import sqlite3,json,sys\ndb=sqlite3.connect(":memory:")\nd=json.loads(sys.argv[1]) if len(sys.argv)>1 else D\n'.replace('d=json.loads(sys.argv[1]) if len(sys.argv)>1 else D', 'd=json.loads(' + JSON.stringify(JSON.stringify({ setup: x.setup, run: task ? x.solution : x.code, look: x.look || '' })) + ')') + 'db.executescript(d["setup"])\nrows=[]\nfor s in (d["run"],d["look"]):\n    if s.strip():\n        parts=[]\n        b=""\n        for c in s:\n            b+=c\n            if c==";" and sqlite3.complete_statement(b): parts.append(b); b=""\n        if b.strip(): parts.append(b)\n        for p in parts:\n            c=db.execute(p)\n            if c.description: rows=c.fetchall()\nprint(" / ".join(", ".join("NULL" if v is None else str(v) for v in r) for r in rows) or "no rows")';
        jobs.push(py(sql).then(({ out, err, e }) => { const got = out.trim(), want = task ? x.result : x.choices?.[x.answer]; if (e) problems.push(`${w}: the SQL fails: ${err.trim().split('\n').pop()}`); else if (got !== want) problems.push(`${w}: it returns "${got}", the ${task ? 'result' : 'answer'} says "${want}"`); }));
      } else if (name === 'tasks-js.js') {
        text(x.title, 'title', 12); text(x.ask, 'ask', 90); text(x.solution, 'solution'); text(x.hint, 'hint', 40); if (!(x.tests?.length >= 2)) bad('at least 2 tests are needed'); const w = where;
        const run = src => node(`${src}\n;(async()=>{const T=${JSON.stringify(x.tests)};const A=Object.getPrototypeOf(async()=>{}).constructor;for(const [n,b] of T){let ok=true,ran=false;const check=v=>{ran=true;if(!v)ok=false};try{await eval('(async()=>{'+b+'})()')}catch(e){ok=false}console.log((ok&&ran?'PASS ':'FAIL ')+n)}})()`);
        jobs.push(run(x.solution).then(({ out, e, ms }) => { for (const l of out.split('\n')) if (l.startsWith('FAIL')) problems.push(`${w}: the solution fails: ${l.slice(5)}`); if (e || out.split('\n').filter(l => /^(PASS|FAIL)/.test(l)).length !== x.tests.length) problems.push(`${w}: not all tests ran`); if (ms > 4500) problems.push(`${w}: the tests are slow`); }));
        jobs.push(run(x.start).then(({ out }) => { if (!out.includes('FAIL')) problems.push(`${w}: the empty start code already passes`); }));
      } else if (name === 'tasks-python.js' || name === 'tasks-data.js') {
        text(x.title, 'title', 12); text(x.ask, 'ask', 90); text(x.solution, 'solution'); text(x.hint, 'hint', 40); if (!(x.tests?.length >= 2)) bad('at least 2 tests are needed'); const w = where;
        const src = c => c + '\n' + (x.tests || []).map(([n, b]) => `try:\n${b.split('\n').map(l => '    ' + l).join('\n')}\n    print('PASS')\nexcept Exception as e:\n    print('FAIL', ${JSON.stringify(n)}, repr(e))`).join('\n');
        if (name === 'tasks-python.js' || hasData) jobs.push((name === 'tasks-python.js' ? py(src(x.solution)) : py(src(x.solution), 40000, DATA_PY)).then(({ out, err }) => { for (const l of out.split('\n')) if (l.startsWith('FAIL')) problems.push(`${w}: the solution fails: ${l.slice(5)}`); if (out.split('\n').filter(l => /^(PASS|FAIL)/.test(l)).length !== x.tests.length) problems.push(`${w}: not all tests ran: ${err.trim().split('\n').pop()}`); }));
      } else if (name === 'tasks-react.js') {
        text(x.title, 'title', 12); text(x.ask, 'ask', 90); text(x.solution, 'solution'); text(x.hint, 'hint', 40); if (!(x.must?.length >= 2)) bad('must needs at least 2 lines'); if (x.pic) pic(x.pic);
      } else {
        text(x.q, 'q', 24); text(x.a, 'a', 60); pic(x.pic); if (x.code) { code(x.code); if (!['js', 'jsx', 'ts', 'tsx', 'html', 'css', 'bash', 'json', 'python', 'sql'].includes(x.lang)) bad('code needs a lang'); } if (x.trap) text(x.trap, 'trap', 45);
        if (!(x.points?.length >= 2 && x.points.length <= 4)) bad('2 to 4 points are needed'); for (const [t, r] of x.points || []) { text(t, 'point', 12); try { if (!new RegExp(r, 'i').test(x.a)) bad(`the answer does not match the point "${t}" (${r})`); if (new RegExp(r, 'i').test('')) bad(`point "${t}" matches an empty answer`); } catch { bad(`point "${t}" has a broken expression`); } }
        if (!/^https:\/\/(developer\.mozilla\.org|react\.dev|nextjs\.org|www\.typescriptlang\.org|web\.dev|html\.spec\.whatwg\.org|www\.w3\.org|nodejs\.org|v8\.dev|developer\.chrome\.com|legacy\.reactjs\.org|github\.com|tc39\.es|redux\.js\.org|tanstack\.com|testing-library\.com|docs\.python\.org|xlinux\.nist\.gov|peps\.python\.org|fastapi\.tiangolo\.com|sqlmodel\.tiangolo\.com|docs\.pydantic\.dev|www\.starlette\.dev|www\.starlette\.io|docs\.sqlalchemy\.org|alembic\.sqlalchemy\.org|docs\.pytest\.org|docs\.langchain\.com|langfuse\.com|www\.postgresql\.org|git-scm\.com|docs\.github\.com|datatracker\.ietf\.org|www\.rfc-editor\.org|owasp\.org|cheatsheetseries\.owasp\.org|jwt\.io|www\.jwt\.io|docs\.docker\.com|redis\.io|(www\.)?sqlite\.org|dev\.mysql\.com|mariadb\.(com|org)|www\.mongodb\.com|cassandra\.apache\.org|neo4j\.com|docs\.aws\.amazon\.com|use-the-index-luke\.com|numpy\.org|pandas\.pydata\.org|matplotlib\.org|seaborn\.pydata\.org|docs\.scipy\.org|scikit-learn\.org|(docs\.)?pytorch\.org|www\.tensorflow\.org|keras\.io|huggingface\.co|developers\.google\.com|xgboost\.readthedocs\.io|imbalanced-learn\.org|www\.itl\.nist\.gov|arxiv\.org|mlflow\.org|jupyter\.org|docs\.jupyter\.org|platform\.openai\.com|developers\.openai\.com|platform\.claude\.com|docs\.claude\.com|www\.anthropic\.com|modelcontextprotocol\.io|aws\.amazon\.com|kubernetes\.io|developer\.hashicorp\.com|learn\.microsoft\.com|www\.uvicorn\.org|www\.uvicorn\.dev|vercel\.com|www\.patterns\.dev)\//.test(x.src || '')) bad('src must be an official page');
      }
    }
    where = name; const n = list.length, simple = (count.flow || 0) + (count.compare || 0);
    if (path.dirname(f) === Q && simple > n * 0.55) bad(`${simple} of ${n} pictures are flow or compare, the limit is half`);
    console.log(`${name}: ${n} items, levels ${[1, 2, 3].map(l => list.filter(x => x.level === l).length).join('/')}, pictures ${JSON.stringify(count)}`);
  }
  if (!chosen.length) { const p = require('./ai-engineer.js'), way = Object.values(WAY).flat(), used = new Set(); where = 'ai-engineer.js, the whole picture'; pic(p.whole); // the full-time plan: every lesson is there, and only one time
    p.weeks.forEach((w, i) => { where = 'ai-engineer.js, week ' + (i + 1); pic(w.pic); if (w.days.length !== 6) bad('a week needs 6 days'); for (const [ids, build] of w.days) { text(build, 'build', 45); for (const x of ids.split(' ').filter(Boolean)) { const id = 'learn-' + x; if (!way.includes(id)) bad('there is no lesson ' + id); if (used.has(id)) bad(id + ' is in the plan two times'); used.add(id); } } });
    where = 'ai-engineer.js'; for (const c of require('./lessons/courses.js')) for (const [id, , short] of c.lessons) if ((short || c.id === 'aitools') && !used.has(id)) bad(id + ' is not in the plan'); }
  await Promise.all(jobs); if (!hasData && files.some(f => /-data\.js$/.test(f))) console.log('Not run: the code in print-data.js and tasks-data.js (numpy, pandas or scikit-learn is missing; set DATA_PYTHON).');
  if (skipped) console.log(`Not run: the code of ${skipped} lessons (their Python packages are missing; set DATA_PYTHON).`);
  console.log(problems.length ? `\n${problems.length} problems:\n` + problems.join('\n') : '\nNo mistakes found.'); process.exit(problems.length ? 1 : 0);
})();
