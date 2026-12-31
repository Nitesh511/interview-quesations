// Makes the whole site from the files in source/. Use: node source/build.js
// For a test with other questions: node source/build.js --from folder --to folder
const fs = require('fs'), path = require('path');
const { colour, lines, esc } = require('./colour.js');
const arg = (name, other) => { const i = process.argv.indexOf(name); return i > 0 ? path.resolve(process.argv[i + 1]) : other; };
const FROM = arg('--from', __dirname), TO = arg('--to', path.join(__dirname, '..')), HOME = path.join(__dirname, '..');
const notes = [];
// A file that does not exist, or is still empty, is left out with a note. A broken file stops the build before any page changes.
const load = f => {
  const p = path.join(FROM, f); if (!fs.existsSync(p)) { notes.push(`${f} is not there. Left out.`); return []; }
  let all; try { all = require(p); } catch (e) { const line = (String(e.stack).match(/\.js:(\d+)/) || [])[1]; throw new Error(`${f} does not load${line ? `, line ${line}` : ''}: ${e.message}`); }
  if (!Array.isArray(all) || !all.length) { notes.push(`${f} has no items yet. Left out.`); return []; } return all;
};
const inside = (file, x, make) => { try { return make(); } catch (e) { throw new Error(`${file}, ${x.id || 'an item without id'}: ${e.message}`); } }; // says which item is broken

main().catch(e => { console.error('The build stopped, and no file was changed.\n' + e.message); process.exit(1); });
async function main() {

const SITE = 'Interview Board';
// id, name, group, the short text on the home page, the usual language of its code
const ALL = [
  ['html', 'HTML', 'Front end', 'Tags, forms, accessibility, loading', 'html'],
  ['css', 'CSS', 'Front end', 'Box model, flex and grid, position, cascade', 'css'],
  ['javascript', 'JavaScript', 'Front end', 'Closures, this, promises, event loop', 'js'],
  ['typescript', 'TypeScript', 'Front end', 'Types, generics, narrowing', 'ts'],
  ['react', 'React', 'Front end', 'Rendering, hooks, state, performance', 'jsx'],
  ['nextjs', 'Next.js', 'Front end', 'Server Components, caching, routing', 'tsx'],
  ['python', 'Python', 'Back end', 'Data types, functions, classes, async', 'python'],
  ['fastapi', 'FastAPI', 'Back end', 'Routes, validation, dependencies, tests', 'python'],
  ['aws', 'AWS and cloud', 'Back end', 'AWS, Docker, going live, safety, cost', 'python'],
  ['databases', 'Databases', 'Data and AI', 'SQL, SQLite, MySQL, PostgreSQL, NoSQL', 'sql'],
  ['datascience', 'Data Science', 'Data and AI', 'NumPy, pandas, statistics, charts', 'python'],
  ['machinelearning', 'Machine Learning', 'Data and AI', 'Models, training, testing, overfitting', 'python'],
  ['ai', 'AI', 'Data and AI', 'Language models, agents, voice assistants', 'python'],
  ['general', 'General', 'Every interview', 'HTTP, Git, system design, security, how to talk about your work', 'js'],
].map(([id, name, group, text, lang]) => ({ id, name, group, text, lang })), TOPICS = ALL.map(t => ({ ...t, list: load(`questions/${t.id}.js`) })).filter(t => t.list.length);
const topicOf = Object.fromEntries(TOPICS.map(t => [t.id, t])), nameOf = id => (ALL.find(t => t.id === id) || { name: id }).name;
const topicGroups = [...new Set(TOPICS.map(t => t.group))].map(g => [g, TOPICS.filter(t => t.group === g)]);
const LEVEL = ['', 'Basic', 'Medium', 'Hard'];

const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'), plain = s => String(s).replace(/`/g, ''); // `code` inside a text
const json = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const pre = (code, lang) => `<pre class="code" tabindex="0"><code>${colour(code, lang)}</code></pre>`;
const guess = (code, lang) => /^\s*(select|insert|update|create table|delete from|begin)\b/i.test(code) ? 'sql' : /^\s*(\$ )?(git|npm|npx|curl|docker|cd|uvicorn|pip)\b/.test(code) ? 'bash' : lang;
const picture = (p, lang) => p && (p.kind === 'lanes' && p.code ? { ...p, lines: lines(p.code, guess(p.code, lang)) } : p); // the code in a picture gets its colours here
const says = p => p.kind === 'widget' ? [] : p.kind === 'compare' ? p.say : (p.options || p.steps).map(s => (p.options && !s.say.startsWith(s.name + ':') ? s.name + ': ' : '') + s.say);
// Without JavaScript the picture is a list of its steps. board.js draws the real picture in its place.
const figure = (id, p) => `<figure class="board" data-pic="${esc(id)}"><ol style="padding:28px 28px 28px 48px;list-style:decimal">${says(p).map(s => `<li>${rich(s)}</li>`).join('') || '<li style="list-style:none">Turn on JavaScript to play with this picture.</li>'}</ol></figure>`;
const MAKER = { name: 'Nitesh Karki', website: 'https://nitesh-karki.com.np/', github: 'https://github.com/Nitesh511' };   // the owner asked for this line in the footer
const site = u => new URL(u).hostname.replace(/^www\./, '');

// ---------- code exercises and reported questions: the lists ----------
const PRINT = load('print.js'), PRINT_PY = load('print-python.js'), TASK_JS = load('tasks-js.js'), TASK_REACT = load('tasks-react.js'), TASK_PY = load('tasks-python.js'), PRINT_SQL = load('print-sql.js'), TASK_SQL = load('tasks-sql.js'), PRINT_DATA = load('print-data.js'), TASK_DATA = load('tasks-data.js');
const inOrder = l => [...l].sort((a, b) => a.level - b.level), fold = (name, html) => `<details class="fold"><summary>${name}</summary>${html}</details>`;
const GROUPS = [
  ['What does it print?', inOrder(PRINT).map(x => ({ ...x, type: 'print', topic: x.topic || 'javascript', lang: x.topic === 'typescript' ? 'ts' : 'js' }))],
  ['Write JavaScript', inOrder(TASK_JS).map(x => ({ ...x, type: 'js', topic: 'javascript', lang: 'js' }))],
  ['Build with React', inOrder(TASK_REACT).map(x => ({ ...x, type: 'react', topic: 'react', lang: 'tsx' }))],
  ['What does Python print?', inOrder(PRINT_PY).map(x => ({ ...x, type: 'print', topic: 'python', lang: 'python' }))],
  ['Write Python', inOrder(TASK_PY).map(x => ({ ...x, type: 'python', topic: 'python', lang: 'python' }))],
  ['What does the query return?', inOrder(PRINT_SQL).map(x => ({ ...x, type: 'print', topic: 'databases', lang: 'sql' }))],
  ['Write SQL', inOrder(TASK_SQL).map(x => ({ ...x, type: 'sql', topic: 'databases', lang: 'sql' }))],
  ['What does data code print?', inOrder(PRINT_DATA).map(x => ({ ...x, type: 'print', topic: x.topic || 'datascience', lang: 'python' }))],
  ['Write data and ML code', inOrder(TASK_DATA).map(x => ({ ...x, type: 'python', topic: x.topic || 'machinelearning', lang: 'python' }))],
].filter(g => g[1].length), EXERCISES = GROUPS.flatMap(g => g[1]);
const ASKED = load('asked.js');

// ---------- the courses: every lesson with text gets its place in the course ----------
const COURSES = load('lessons/courses.js').map(c => { const text = Object.fromEntries((fs.existsSync(path.join(FROM, `lessons/${c.id}.js`)) ? load(`lessons/${c.id}.js`) : []).map(x => [x.id, x]));
  const way = c.lessons.map(([id, title, short], i) => ({ id, title, short, n: i + 1, of: c.lessons.length, ...text[id] })); return { ...c, file: `learn-${c.id}.html`, way, list: way.filter(x => x.pic) }; });
const LESSONS = COURSES.flatMap(c => c.list), LANG = { python: 'python', fastapi: 'python', machinelearning: 'python', rag: 'python', sql: 'sql', aiengineer: 'python', aws: 'python', aitools: 'python' };
const PLAN = fs.existsSync(path.join(FROM, 'plan.js')) ? load('plan.js') : [], QUIZ = LESSONS.length > 0, FULL = fs.existsSync(path.join(FROM, 'ai-engineer.js')) ? require(path.join(FROM, 'ai-engineer.js')) : null;

// ---------- the frame of every page ----------
const PRACTISE = [['practice.html', 'Mock interview', () => TOPICS.length], ['quiz.html', 'Quiz', () => QUIZ], ['cards.html', 'Flash cards', () => LESSONS.length], ['code.html', 'Code', () => EXERCISES.length], ['asked.html', 'Really asked', () => ASKED.length], ['pictures.html', 'Pictures', () => TOPICS.length]];
function page(file, { title, about, body, data, script = '' }) {
  const link = (f, name) => `<li><a href="${f}"${f === file ? ' aria-current="page"' : ''}>${esc(name)}</a></li>`, kind = topicOf[file.replace('.html', '')] ? 'topic' : /^learn-/.test(file) ? 'lesson' : file.replace('.html', '');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
<meta name="author" content="${MAKER.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(about)}">
<meta property="og:type" content="website">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="assets/icon.svg">
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('interview-board-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="assets/style.css">
</head>
<body data-page="${kind}">
<a class="skip" href="#main">Go to the content</a>
<header class="top">
<a class="brand" href="index.html">${SITE}</a>
<nav class="top-nav" id="top-nav" aria-label="Main">
${LESSONS.length ? `<ul class="nav-learn"><li><a href="learn.html"${file === 'learn.html' ? ' aria-current="page"' : kind === 'lesson' ? ' aria-current="true"' : ''}>Learn</a></li></ul>\n` : ''}<div class="nav-topics"><h2>Topics</h2><button class="nav-open" type="button" aria-expanded="false" aria-controls="nav-groups"${kind === 'topic' ? ' data-here' : ''}>${kind === 'topic' ? 'Topic: ' + esc(nameOf(file.replace('.html', ''))) : 'Topics'}</button><noscript><a href="index.html#topics">Topics</a></noscript>
<div class="nav-groups" id="nav-groups">${topicGroups.map(([g, list]) => `<div><h3>${g}</h3><ul>${list.map(t => link(t.id + '.html', t.name)).join('')}</ul></div>`).join('')}</div></div>
<div class="nav-practise"><h2>Practise</h2><ul>${PRACTISE.filter(p => p[2]()).map(p => link(p[0], p[1])).join('')}</ul></div>
</nav>
<button class="theme" type="button" aria-label="Change to dark"></button>
<button class="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="top-nav"></button>
</header>
<main id="main" tabindex="-1" style="outline:0">
${body}
</main>
<footer class="foot"><p id="save-note">Your progress stays in this browser. Nothing is sent anywhere.</p><p class="maker"><span>Made by ${MAKER.name}</span> <a href="${MAKER.website}" rel="noopener noreferrer" target="_blank">${site(MAKER.website)}<span class="sr"> (my website, opens a new tab)</span></a> <a href="${MAKER.github}" rel="noopener noreferrer" target="_blank">GitHub<span class="sr"> (opens a new tab)</span></a></p></footer>
${data ? `<script>window.SITE=${json(data)}</script>\n` : ''}${script}<script src="assets/board.js"></script>
<script src="assets/app.js"></script>
</body>
</html>
`;
  made.push([file, html]);
}
const made = [], level = l => `<span class="q-level" data-level="${l}">${LEVEL[l]}</span>`;
const seg = (legend, name, options, on = 0, shown) => { // shown: the name of the choice is visible above it
  const labels = options.map(([v, t], i) => `<label><input type="radio" name="${name}" value="${v}"${i === on ? ' checked' : ''}><span>${t}</span></label>`).join('');
  return shown ? `<fieldset><legend>${legend}</legend><div class="seg">${labels}</div></fieldset>` : `<fieldset class="seg"><legend class="sr">${legend}</legend>${labels}</fieldset>`;
};
const find = (text, label) => `<label class="find"><span class="sr">${label}</span><input class="field" type="search" placeholder="${text}" autocomplete="off"></label>`;
const topicPick = list => `<label class="pick"><span class="sr">Topic</span><select class="field"><option value="">All topics</option>${list.map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('')}</select></label>`;
const list = (groups, label) => { let n = 0; return groups.filter(g => g[1].length).map(([name, items]) => `<h3 class="q-group">${name} <span>${items.length}</span></h3>\n<ol>${items.map(([id, text, own]) => `<li><a class="q-link" href="#${id}"><span class="q-num">${own || ++n}</span><span>${rich(text)}</span></a></li>`).join('\n')}</ol>`).join('\n'); };
const learn = ({ h1, count, noun, groups, search, articles, filter }) => `<div class="learn">
<div class="learn-head"><h1>${h1}</h1><p data-known>${count} ${noun}</p><span class="known-line" style="--done:0"></span><button class="btn q-toggle" type="button" aria-expanded="false" aria-controls="q-list">All ${noun}</button></div>
<nav class="q-list" id="q-list" aria-label="${h1} ${noun}">
<div class="q-find">${find(search, `Search the ${noun}`)}${filter}</div>
<div class="q-scroll">${list(groups)}<p class="empty" hidden style="padding-inline:10px"><b>Nothing fits.</b> Try a shorter word or another level.</p></div>
</nav>
<div class="q-view">
${articles}
</div>
</div>`;
const LEVELS = seg('Level', 'level', [['', 'All'], [1, 'Basic'], [2, 'Medium'], [3, 'Hard']]);
const steps = (all, i, main = 'Next') => `<div class="q-actions">${i ? `<a class="btn btn-prev push" href="#${all[i - 1].id}">Previous</a>` : ''}${i < all.length - 1 ? `<a class="btn btn-main btn-next${i ? '' : ' push'}" href="#${all[i + 1].id}">${main}</a>` : ''}</div>`;
const byLevel = all => [1, 2, 3].map(l => [LEVEL[l], all.filter(q => q.level === l).map(q => [q.id, q.q])]);

// ---------- topics ----------
const learnIt = {}; for (const c of COURSES) for (const x of c.list) for (const id of x.ask) learnIt[id] = learnIt[id] || `${c.file}#${x.id}`; // from a question back to its lesson
for (const t of TOPICS) {
  t.list = [1, 2, 3].flatMap(l => t.list.filter(q => q.level === l)); // basic to hard, in the order of the file
  const n = t.list.length, articles = t.list.map((q, i) => inside(`questions/${t.id}.js`, q, () => `<article class="q" id="${q.id}">
<h2 class="q-title" tabindex="-1" style="outline:0">${rich(q.q)}</h2>
<p class="q-meta">${level(q.level)}<span>Question ${i + 1} of ${n}</span><a class="src" href="${esc(q.src)}" rel="noopener noreferrer" target="_blank">${esc(site(q.src))}<span class="sr"> (official page, opens a new tab)</span></a>${learnIt[q.id] ? `<a href="${learnIt[q.id]}">Learn it from zero</a>` : ''}</p>
${figure(q.id, q.pic)}
<div class="q-body">
<section class="q-part part-say"><h3>Say this</h3><p class="q-say">${rich(q.a)}</p></section>
${q.code ? `<section class="q-part part-code"><h3>In code</h3>${pre(q.code, q.lang)}</section>\n` : ''}${q.trap ? `<section class="q-part part-trap"><h3>Common trap</h3><p class="q-trap">${rich(q.trap)}</p></section>\n` : ''}<section class="q-part part-points"><h3>A good answer says</h3><ul class="q-points">${q.points.map(p => `<li>${rich(p[0])}</li>`).join('')}</ul></section>
</div>
${steps(t.list, i)}
</article>`)).join('\n');
  page(t.id + '.html', { title: `${n} ${t.name} interview questions with pictures | ${SITE}`.replace('General interview', 'general interview'), about: `${t.name} interview questions from basic to hard: ${t.text}. Every answer is a picture that plays step by step.`,
    body: learn({ h1: t.name, count: n, noun: 'questions', groups: byLevel(t.list), search: `Search ${n} questions`, articles, filter: LEVELS }), data: { topic: t.id, name: t.name, pics: Object.fromEntries(t.list.map(q => [q.id, picture(q.pic, q.lang || t.lang)])) } });
}

// ---------- lessons ----------
const homeOfQ = {}; for (const t of TOPICS) for (const q of t.list) homeOfQ[q.id] = [t.id, q.q];
const quick = (c, i) => `<div class="quick" data-answer="${c.answer}"><p class="quick-q" id="${c.id}-${i}">${rich(c.q)}</p><div class="choices" role="group" aria-labelledby="${c.id}-${i}">${c.choices.map((x, k) => `<button class="choice" type="button" data-n="${k}"><span>${rich(x)}</span></button>`).join('')}</div><details class="fold" data-nojs><summary>Show the answer</summary><p><b>${rich(c.choices[c.answer])}</b></p><p>${rich(c.why)}</p></details><p class="quick-why" role="status">${rich(c.why)}</p></div>`;
for (const c of COURSES) if (c.list.length) {
  const n = c.list.length, articles = c.list.map((x, i) => inside(`lessons/${c.id}.js`, x, () => `<article class="q lesson" id="${x.id}">
<h2 class="q-title" tabindex="-1" style="outline:0">${rich(x.title)}</h2>
<p class="q-meta"><span>Lesson ${x.n} of ${x.of} in ${esc(c.name)}</span><a class="src" href="${esc(x.src)}" rel="noopener noreferrer" target="_blank">${esc(site(x.src))}<span class="sr"> (official page, opens a new tab)</span></a></p>
${figure(x.id, x.pic)}
<div class="lesson-body">
<section class="q-part"><h3>In simple words</h3><p class="q-say">${rich(x.say)}</p></section>
<section class="q-part remember"><h3>Remember</h3><p>${rich(x.remember)}</p>${x.letters ? `<ol>${x.letters.split(', ').map(w => `<li><b>${esc(w[0])}</b>${esc(w.slice(1))}</li>`).join('')}</ol>` : ''}</section>
<section class="q-part part-code"><h3>In code</h3>${pre(x.code, x.lang)}${x.prints ? `<h4>It prints</h4><pre class="code" tabindex="0"><code>${esc(x.prints)}</code></pre>` : ''}${x.result ? `<h4>${esc(x.result[0])}</h4><pre class="code" tabindex="0"><code>${esc(x.result[1])}</code></pre>` : ''}${x.after || x.result ? `<p class="lesson-note">${rich(x.after || x.result[2])}</p>` : ''}</section>
<section class="q-part"><h3>Check yourself</h3>${x.check.map((q, k) => quick({ ...q, id: x.id }, k + 1)).join('')}</section>
<section class="q-part"><h3>In the interview</h3><ul class="lesson-asks">${x.ask.map(id => { if (!homeOfQ[id]) throw new Error('there is no question ' + id); return `<li><a href="${homeOfQ[id][0]}.html#${id}">${rich(homeOfQ[id][1])}</a></li>`; }).join('')}</ul></section>
</div>
${steps(c.list, i)}
</article>`)).join('\n');
  page(c.file, { title: `Learn ${c.name} from zero, with pictures that play | ${SITE}`, about: `${c.name}, one idea at a time: ${c.text}. A picture, simple words, code, a line to remember and a quick test.`,
    body: learn({ h1: `Learn ${esc(c.name)}`, count: n, noun: 'lessons', groups: [['Lessons', c.list.map(x => [x.id, x.title, x.n])]], search: 'Search the lessons', articles, filter: '' }), data: { topic: c.id, name: 'Learn ' + c.name, pics: Object.fromEntries(c.list.map(x => [x.id, picture(x.pic, x.lang || LANG[c.id])])), cards: Object.fromEntries(c.list.map(x => [x.id, x.cards.map((_, k) => `${x.id}-${k + 1}`)])) } });
}
if (LESSONS.length) {
  const cards = LESSONS.map(x => x.id), rows = c => c.way.map(x => `<li${x.pic ? '' : ' class="later"'}><span class="q-num">${x.n}</span>${x.pic ? `<a href="${c.file}#${x.id}" data-lesson="${x.id}">${rich(x.title)}</a><span class="way-line">${rich(x.remember)}</span>` : `<span>${rich(x.title)}</span>`}</li>`).join('');
  page('learn.html', { title: `Learn Python, SQL, FastAPI, machine learning, RAG, AI engineering and AWS from zero | ${SITE}`, about: `${COURSES.length} courses in small lessons, from the first line of Python to an AI app in the cloud. Each lesson has a picture that plays and flash cards.`,
    data: { lessons: COURSES.flatMap(c => c.list.map(x => ({ id: x.id, title: plain(x.title), course: c.name, href: `${c.file}#${x.id}` }))), cards: Object.fromEntries(LESSONS.map(x => [x.id, x.cards.map((_, k) => `${x.id}-${k + 1}`)])) },
    body: `<div class="wrap">
<div class="page-head"><h1>Learn from zero</h1><p>One idea at a time: see it, read it, try it, remember it. Take the courses in this order. Each one needs the one before.</p></div>
<div class="today" id="today"><a class="btn btn-main btn-next" data-go href="${COURSES.find(c => c.list.length).file}#${cards[0]}">Start with the first lesson</a><a class="btn" data-cards href="cards.html">Flash cards</a>${FULL ? '<a class="btn" href="ai-engineer.html">AI-Engineer in 10 weeks</a>' : ''}${PLAN.length ? '<a class="btn" href="plan.html">The 8-week plan</a>' : ''}<p role="status"></p></div>
${COURSES.map((c, i) => `<section class="course" id="${c.id}"><div class="course-head"><h2>${esc(c.name)}</h2><p>${esc(c.text)}</p><p class="course-ready">${c.list.length === c.way.length ? `${c.way.length} lessons` : c.list.length ? `${c.list.length} of ${c.way.length} lessons ${c.list.length === 1 ? 'is' : 'are'} ready` : `${c.way.length} lessons, not written yet`}</p>${c.list.length ? `<span class="known-line" data-course="${c.list.map(x => x.id).join(' ')}" style="--done:0"></span><p><a href="quiz.html#${c.id}">Quiz: ${esc(c.name)}</a></p>` : ''}</div><ol class="course-way">${rows(c)}</ol></section>`).join('\n')}
</div>` });

  // ---------- the plan: 8 weeks, made from source/plan.js ----------
  const weeks = PLAN.map((w, i) => ({ ...w, n: i + 1, list: w.lessons.flatMap(([id, from, to]) => { const c = COURSES.find(x => x.id === id); if (!c || !c.way[to - 1]) throw new Error(`plan.js, week ${i + 1}: ${id} has no lesson ${to}`); return c.way.slice(from - 1, to).filter(x => x.short).map(x => ({ ...x, c })); }) }));
  const planned = weeks.flatMap(w => w.list), left = COURSES.filter(c => c.id !== 'aitools').flatMap(c => c.way.filter(x => !planned.some(p => p.id === x.id))), ready = planned.filter(x => x.pic), there = f => /^(practice|code|asked|pictures)\.html$/.test(f) || topicOf[f.replace('.html', '')];
  if (ready.length) page('plan.html', { title: `From zero to interview-ready in ${weeks.length} weeks | ${SITE}`, about: `A plan for ${weeks.length} weeks: ${planned.length} lessons, two hours a day, one project and practice for the interview.`,
    data: { lessons: ready.map(x => ({ id: x.id, title: plain(x.title), course: x.c.name, href: `${x.c.file}#${x.id}` })), cards: Object.fromEntries(ready.map(x => [x.id, x.cards.map((_, k) => `${x.id}-${k + 1}`)])) },
    body: `<div class="wrap">
<div class="page-head"><h1>Interview-ready in ${weeks.length} weeks</h1><p>${planned.length} lessons, one project that grows every week, and practice for the interview. Plan about two hours a day, six days a week.</p></div>
<div class="today" id="today"><a class="btn btn-main btn-next" data-go href="${ready[0].c.file}#${ready[0].id}">Start with the first lesson</a><a class="btn" data-cards href="cards.html">Flash cards</a><p role="status"></p></div>
<section class="plan-day"><h2>Every day</h2><ol><li><b>10 minutes</b><span>Flash cards for today.</span></li><li><b>60 minutes</b><span>2 or 3 new lessons. Type the code yourself and run it.</span></li><li><b>40 minutes</b><span>The project of the week.</span></li><li><b>10 minutes</b><span>3 interview questions. Say the answer aloud, then look.</span></li></ol><p>On day 6, take the quiz of the week. On day 7, rest. If a week is too full, take more days for it. A lesson you understand is worth more than three you only read.</p></section>
${weeks.map(w => `<section class="course" id="week-${w.n}"><div class="course-head"><h2>Week ${w.n}</h2><p>${esc(w.title)}</p><p class="course-ready">${w.list.length} lessons</p>${w.list.some(x => x.pic) ? `<span class="known-line" data-course="${w.list.filter(x => x.pic).map(x => x.id).join(' ')}" style="--done:0"></span>` : ''}</div><div><ol class="course-way">${w.list.map((x, k) => `<li${x.pic ? '' : ' class="later"'}><span class="q-num">${k + 1}</span>${x.pic ? `<a href="${x.c.file}#${x.id}" data-lesson="${x.id}">${rich(x.title)}</a>` : `<span>${rich(x.title)}</span>`}${k && w.list[k - 1].c === x.c ? '' : `<span class="plan-course">${esc(x.c.name)}</span>`}</li>`).join('')}</ol>
<h3>Build</h3><p>${esc(w.build)}</p><h3>Practise</h3><ul class="plan-links">${w.practise.filter(p => there(p[0])).map(([f, name]) => `<li><a href="${f}">${esc(name)}</a></li>`).join('')}${w.quiz.filter(q => !q || COURSES.find(c => c.id === q).list.length).map(q => `<li><a href="quiz.html${q ? '#' + q : ''}">Quiz: ${q ? esc(COURSES.find(c => c.id === q).name) : 'all courses'}</a></li>`).join('')}</ul></div></section>`).join('\n')}
<section class="plan-day"><h2>After the plan</h2><p>No plan can prepare you for every question. When you do not know something, say what you do know, and how you would find out. Interviewers value that more than a guess.</p>${left.length ? `<p>Not in the 8 weeks, because you can learn them later: ${left.map(x => rich(x.title)).join(', ')}. You find them on the <a href="learn.html#machinelearning">Learn page</a>.</p>` : ''}${FULL ? '<p>Do you have 7 to 8 hours a day? Then take <a href="ai-engineer.html">AI-Engineer</a>: more tools, two projects and an exam every week.</p>' : ''}</section>
</div>` });

  // ---------- AI-Engineer: 10 weeks full time, made from source/ai-engineer.js ----------
  if (FULL) {
    const by = Object.fromEntries(COURSES.flatMap(c => c.list.map(x => [x.id, { ...x, c }]))), said = new Set(), topicName = id => nameOf(id), learned = [];
    const ask = l => { const ids = [...new Set(l.flatMap(x => x.ask))], fresh = ids.filter(id => !said.has(id)); const three = [...fresh, ...ids.filter(id => said.has(id))].slice(0, 3); three.forEach(id => said.add(id)); return three; };
    const weeks = FULL.weeks.map((w, i) => ({ ...w, n: i + 1, days: w.days.map(([ids, build, mock], k) => { const l = ids.split(' ').filter(Boolean).map(x => { const y = by['learn-' + x]; if (!y) throw new Error(`ai-engineer.js, week ${i + 1}: there is no lesson learn-${x}`); learned.push(y); return y; }); return { n: i * 6 + k + 1, l, build, mock: mock || (k === 5 ? w.mock : null), exam: k === 5, say: ask(l) }; }) }));
    const days = weeks.flatMap(w => w.days), quizLinks = w => w.quiz.map(q => `<li><a href="quiz.html${q ? '#' + q : ''}">Quiz: ${q ? esc(COURSES.find(c => c.id === q).name) : 'all courses'}</a></li>`).join('');
    const day = (d, w) => `<li class="day" id="day-${d.n}"><div class="day-head"><h3>Day ${d.n}</h3>${d.exam ? '<p class="day-exam">Exam day</p>' : ''}<button class="btn day-done" type="button" data-day="${d.n}" aria-pressed="false">Mark as done</button></div>
${d.l.length ? `<h4>Learn</h4><ul class="day-lessons">${d.l.map(x => `<li><a href="${x.c.file}#${x.id}" data-lesson="${x.id}">${rich(x.title)}</a> <span class="plan-course">${esc(x.c.name)}</span></li>`).join('')}</ul>` : ''}<h4>Build</h4><p>${rich(d.build)}</p>
${d.say.length ? `<h4>Say it aloud</h4><ul class="day-say">${d.say.map(id => `<li><a href="${homeOfQ[id][0]}.html#${id}">${rich(homeOfQ[id][1])}</a></li>`).join('')}</ul>` : ''}${d.exam || d.mock !== null ? `<h4>Test yourself</h4><ul class="plan-links">${d.exam ? quizLinks(w) : ''}<li><a href="practice.html">Mock interview${d.mock ? ': ' + esc(topicName(d.mock)) : ''}</a></li></ul>` : ''}</li>`;
    page('ai-engineer.html', { title: `AI-Engineer: from zero to interview-ready in ${weeks.length} weeks | ${SITE}`, about: `A full-time plan for ${weeks.length} weeks: ${learned.length} picture lessons, two projects, tests with numbers and mock interviews. Day by day, from the first line of Python to agents on AWS.`,
      data: { days: days.length, lessons: learned.map(x => ({ id: x.id, title: plain(x.title), course: x.c.name, href: `${x.c.file}#${x.id}` })), cards: Object.fromEntries(learned.map(x => [x.id, x.cards.map((_, k) => `${x.id}-${k + 1}`)])), pics: Object.fromEntries([['whole', FULL.whole], ...weeks.map(w => ['week-' + w.n + '-picture', w.pic])]) },
      body: `<div class="wrap">
<div class="page-head"><h1>AI-Engineer</h1><p>From zero to interview-ready in ${weeks.length} weeks: ${learned.length} lessons with pictures, two projects and an exam every week. Plan 7 to 8 hours a day, six days a week.</p></div>
<div class="today" id="today"><a class="btn btn-main btn-next" data-day-go href="#day-1">Start with day 1</a><a class="btn" data-cards href="cards.html">Flash cards</a><p data-day-text role="status">Day 1 of ${days.length}</p><span class="known-line days-line" style="--done:0"></span></div>
<section class="full-part"><h2>What you build: the whole picture</h2>${figure('whole', FULL.whole)}</section>
<section class="plan-day"><h2>Your day</h2><ol>${FULL.hours.map(([t, name, text]) => `<li><b>${t}</b><span><strong>${name}.</strong> ${esc(text)}</span></li>`).join('')}</ol><p>Take a short break after each hour. On day 7 of each week, rest. If a day is too full, take two days for it: 12 weeks are fine too. A lesson you can explain is worth more than three you only read.</p></section>
<nav class="full-part" aria-label="Weeks"><h2>The ${weeks.length} weeks</h2><ol class="week-list">${weeks.map(w => `<li><a href="#week-${w.n}"><b>Week ${w.n}</b> ${esc(w.title)}</a></li>`).join('')}</ol></nav>
${weeks.map(w => `<section class="course full-week" id="week-${w.n}"><div class="course-head"><h2>Week ${w.n}</h2><p>${esc(w.title)}</p><span class="known-line" data-days="${w.days.map(d => d.n).join(' ')}" style="--done:0"></span></div><div><p class="week-goal">${esc(w.goal)}</p>${figure(`week-${w.n}-picture`, w.pic)}
<ol class="days">${w.days.map(d => day(d, w)).join('\n')}</ol>
<div class="week-done"><h3>The week is done when</h3><ul>${w.done.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>`).join('\n')}
<section class="plan-day full-end"><h2>What they ask in the interview</h2><ul class="full-asked">${FULL.asked.map(([q, f, when]) => `<li><a href="${f}">${esc(q)}</a><span>${when}</span></li>`).join('')}</ul><p>More practice: <a href="asked.html">questions that people reported</a>, <a href="practice.html">mock interview</a> and <a href="quiz.html">quiz</a>.</p></section>
<section class="plan-day"><h2>Find the job</h2><ol><li><b>Week 3</b><span>Put your new skills on your profile. Pin your projects on GitHub.</span></li><li><b>Week 6</b><span>Project 1 is online. Start to apply: 5 jobs a week. Do not wait until you know everything.</span></li><li><b>Week 8</b><span>10 jobs a week. Look for: AI engineer, AI application developer, full-stack developer with AI.</span></li><li><b>Each no</b><span>Write down every question you could not answer. Learn it the same evening.</span></li></ol><p>No plan can prepare you for every question, and nobody can promise a job. But with two projects online and real numbers, you can show what many others only say.</p><p>Free courses that fit weeks 7 and 8: <a href="https://huggingface.co/learn/agents-course" rel="noopener noreferrer" target="_blank">Agents Course, Hugging Face<span class="sr"> (opens a new tab)</span></a> and <a href="https://anthropic.skilljar.com/introduction-to-model-context-protocol" rel="noopener noreferrer" target="_blank">Introduction to MCP, Anthropic<span class="sr"> (opens a new tab)</span></a>.</p></section>
</div>` });
  }

  // ---------- quiz: the quick questions of all lessons ----------
  const asks = COURSES.flatMap(c => c.list.flatMap(x => x.check.map((q, k) => ({ id: `${x.id}-q${k + 1}`, c: c.id, title: plain(x.title), href: `${c.file}#${x.id}`, q: q.q, choices: q.choices, answer: q.answer, why: q.why }))));
  page('quiz.html', { title: `Quiz: test what you learned | ${SITE}`, about: `${asks.length} questions from the lessons, from Python to AWS. See your marks, the right answers and the lesson for each mistake.`, data: { quiz: asks, courses: Object.fromEntries(COURSES.map(c => [c.id, c.name])) },
    body: `<div class="wrap" id="setup">
<div class="page-head"><h1>Quiz</h1><p>Choose one answer for each question. You see at once if it is right, and why. At the end you get your marks and the lessons to read again.</p></div>
<noscript><p class="empty"><b>The quiz needs JavaScript.</b> Every lesson shows its questions without it.</p></noscript>
<form class="setup">
${seg('Course', 'course', [['', 'All'], ...COURSES.filter(c => c.list.length).map(c => [c.id, esc(c.name)])], 0, true)}
${seg('Questions', 'size', [[10, '10'], [20, '20'], [40, '40']], 0, true)}
<div class="ask-bar"><button class="btn btn-main btn-next" type="submit">Start</button><p role="status"></p></div>
</form>
</div>
<div class="wrap round" id="round" hidden></div>` });
  const all = COURSES.flatMap(c => c.list.flatMap(x => x.cards.map((k, i) => [`${x.id}-${i + 1}`, { c: c.id, l: x.id, title: plain(x.title), href: `${c.file}#${x.id}`, front: k.front, back: k.back, ...(k.hide ? { hide: k.hide, pic: picture(x.pic, x.lang), ...(k.step !== undefined ? { step: k.step } : {}) } : {}) }])));
  page('cards.html', { title: `Flash card quiz: remember what you learned | ${SITE}`, about: `${all.length} flash cards from the lessons. Say the answer, turn the card, and see it again on the right day.`, data: { cards: Object.fromEntries(all), courses: Object.fromEntries(COURSES.filter(c => c.list.length).map(c => [c.id, c.name])) },
    body: `<div class="wrap" id="setup">
<div class="page-head"><h1>Flash cards</h1><p>Say the answer aloud. Then turn the card. A card that you know comes back after 1, 3, 7 and 21 days.</p></div>
<noscript><p class="empty"><b>The flash cards need JavaScript.</b> You can read all lessons without it.</p></noscript>
<form class="setup">
${seg('Course', 'course', [['', 'All'], ...COURSES.filter(c => c.list.length).map(c => [c.id, esc(c.name)])], 0, true)}
${seg('Cards', 'which', [['today', 'For today'], ['all', 'All cards']], 0, true)}
<div class="ask-bar"><button class="btn btn-main btn-next" type="submit">Start</button><p role="status"></p></div>
</form>
</div>
<div class="wrap round" id="round" hidden></div>` });
}

// ---------- code exercises ----------
// The name of a "What does it print?" exercise comes from its id: print-key-order gives "Key order". This table has better names.
// A name says what the code is about. It must not say what it prints.
const PRINT_NAMES = {
  'print-plus': 'Plus and minus with text', 'print-var-early': 'var, used before its line', 'print-let-early': 'let, used before its line', 'print-same-object': 'One object in two variables', 'print-nan': 'NaN', 'print-default-value': 'Default values with || and ??', 'print-float': '0.1 + 0.2', 'print-sort': 'Sorting numbers',
  'print-loop-timers': 'Timers in a loop', 'print-this-lost': 'this in a method', 'print-arrow-this': 'this in an arrow function', 'print-spread-copy': 'A copy with spread', 'print-counters': 'Two counters', 'print-foreach-await': 'await in forEach', 'print-parseint': 'map with parseInt', 'print-object-key': 'An object as a key',
  'print-key-order': 'Order of keys', 'print-nested-tasks': 'Timers and promises', 'print-async-mix': 'async functions and a timer',
  'pp-same-list': 'One list in two variables', 'pp-slice': 'Slices of a text', 'pp-float': '0.1 + 0.2 in Python', 'pp-truthy': 'or, and, bool', 'pp-tuple-comma': 'One value in brackets', 'pp-default-list': 'A list as a default value', 'pp-late-binding': 'lambda in a loop', 'pp-dict-keys': 'The keys 1, True and 1.0', 'pp-nested-list': 'A list of lists',
  'pp-class-list': 'A list in a class', 'pp-generator-once': 'A generator in sum and list', 'pp-for-else': 'for with else', 'pp-unbound': 'One name inside and outside a function', 'pp-decorator-order': 'Two decorators', 'pp-finally-order': 'try, return and finally in Python', 'pp-shallow-copy': 'A copy of a nested list', 'pp-tuple-list': 'A list in a tuple', 'pp-super-chain': 'super with several classes', 'pp-asyncio-order': 'Two asyncio jobs',
};
const fromId = id => { let t = id.replace(/^(print-(sql|data|ml|py|np|pd)|print|pp|pd|sql)-/, '').replace(/-/g, ' ').replace(/\bnumpy\b/, 'NumPy').replace(/\bnan\b/, 'NaN'); if (/^print-sql-|^sql-/.test(id)) t = t.replace(/\b(select|where|group by|order by|having|(left|right|inner|full|cross|self|outer|anti)( outer)? join|join|union( all)?|distinct|limit|offset|count|sum|avg|min|max|not in|not exists|exists|in|like|between|is null|null|case|coalesce|with|over|row number|rank|dense rank|lag|lead|partition by|delete|update|insert|truncate|commit|rollback|cascade)\b/g, w => w.toUpperCase()); return /^(typeof|var|let|const|this|await|async|finally|for|lambda)\b/.test(t) ? t : t[0].toUpperCase() + t.slice(1); };
const short = x => x.name || x.title || PRINT_NAMES[x.id] || fromId(x.id);
const testsOf = x => x.tests.map(([n, b]) => `${x.lang === 'python' ? '#' : '//'} ${n}\n${b}`).join('\n\n');
const pyFile = x => `${x.start}\n\n\n# Tests\n${testsOf(x)}\n\nprint("All tests pass")\n`;
const NEEDS = x => ['fastapi', 'pydantic', 'sqlmodel', 'httpx', 'pytest', 'numpy', 'pandas', 'sklearn'].filter(m => new RegExp(`(^|\\n)\\s*(from|import) ${m}\\b`).test(x.start + '\n' + x.solution + '\n' + testsOf(x)));
// The tables of an SQL exercise. SQLite itself makes them here, so the page shows what the query really sees.
const { work } = require('../assets/sql.js'), SQL = PRINT_SQL.length || TASK_SQL.length ? await require('../assets/sqlite/sqlite.js').IB_sqlite()() : null;
const table = (t, name) => `<div class="sql-table" tabindex="0" role="group" aria-label="Table ${esc(name)}"><table><caption>${esc(name)}</caption><thead><tr>${t.columns.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(v => `<td${v === 'NULL' ? ' class="null"' : /^-?[\d.]+$/.test(v) ? ' class="num"' : ''}>${esc(v)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${t.columns.length}">no rows</td></tr>`}</tbody></table></div>`;
const tables = x => { const all = work(SQL, { setup: x.setup, tables: true }); if (all.error) throw new Error('setup: ' + all.error); return `<div class="sql-tables">${all.map(t => table(t, t.name)).join('')}</div>`; };
const ASKS = { sql: 'What does the query return?' }, VERB = x => x.lang === 'sql' ? 'returns' : 'prints';
function exercise(x, i) {
  const head = t => `<h2 tabindex="-1" style="outline:0">${t}</h2>\n<p class="q-meta">${level(x.level)}<span>${esc(nameOf(x.topic))}</span><span>Exercise ${i + 1} of ${EXERCISES.length}</span></p>`, end = steps(EXERCISES, i).replace('class="q-actions"', 'class="q-actions" style="grid-column:1/-1;margin-top:20px"');
  if (x.type === 'print') return `<article class="print" id="${x.id}" data-topic="${x.topic}">
${head(`${ASKS[x.lang] || 'What does it print?'} ` + rich(short(x)))}
${x.setup ? tables(x) + '\n' : ''}${pre(x.code, x.lang)}
<div class="choices">${x.choices.map((c, k) => `<button class="choice" type="button" data-n="${k}">${esc(c)}</button>`).join('')}</div>
<details class="fold" data-nojs><summary>Show the answer</summary><p>It ${VERB(x)}: <code>${esc(x.choices[x.answer])}</code></p></details>
<p class="why">${rich(x.why)}</p>
${x.setup ? '<div class="sql-try" hidden><div class="ask-bar"><button class="run" type="button">Run the query</button><p class="tests-sum" role="status"></p></div><div class="sql-tables"></div></div>\n' : ''}${x.pic ? figure(x.id, x.pic) : ''}
${end}
</article>`;
  const ask = `<div class="task-ask">
<p>${rich(x.ask)}</p>
${x.must ? `<ul class="must">${x.must.map(m => `<li>${rich(m)}</li>`).join('')}</ul>\n` : ''}${fold('Show a hint', `<p>${rich(x.hint)}</p>`)}${x.tests ? fold('Show the tests', pre(testsOf(x), x.lang)) : ''}${x.setup ? fold('Show how the tables are made', pre(x.setup.replace(/;\s*(?=\S)/g, ';\n').replace(/\bVALUES\s*(?=\()/gi, 'VALUES\n  ').replace(/\),\s*(?=\()/g, '),\n  '), 'sql')) : ''}${fold('Show the solution', pre(x.solution, x.lang) + `<p>${rich(x.why || '')}</p>`)}
</div>`;
  const need = x.type === 'python' ? NEEDS(x) : [];
  const work = x.type === 'js' ? `<div class="task-work">
<label class="sr" for="code-${x.id}">Your code. Tab makes two spaces. Press Escape, then Tab, to leave the box.</label>
<textarea class="editor" id="code-${x.id}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off">\n${esc(x.start)}</textarea>
<div class="ask-bar" style="margin-top:0"><button class="run" type="button">Run tests</button><button class="btn" type="button" data-reset>Start again</button><p class="tests-sum" role="status"></p></div>
<ol class="tests">${x.tests.map(([n]) => `<li><span>${esc(n)}</span></li>`).join('')}</ol>
<div data-out hidden><h3 style="margin-bottom:8px">Your console.log</h3><pre class="code" tabindex="0"></pre></div>
</div>` : x.type === 'sql' ? `<div class="task-work">
<h3>${/create table/i.test(x.setup.replace(/create table/i, '')) ? 'The tables' : 'The table'}</h3>
${tables(x)}
<label class="sr" for="code-${x.id}">Your SQL. Tab makes two spaces. Press Escape, then Tab, to leave the box.</label>
<textarea class="editor" id="code-${x.id}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off">\n${esc(x.start)}</textarea>
<div class="ask-bar" style="margin-top:0"><button class="run" type="button">Run</button><button class="btn btn-known" type="button" data-check>Check</button><button class="btn" type="button" data-reset>Start again</button><p class="tests-sum" role="status"></p></div>
<div class="sql-tables" data-result></div>
</div>` : x.type === 'python' ? `<div class="task-work">
${pre(x.start, 'python')}
<div class="ask-bar" style="margin-top:0"><button class="btn btn-main" type="button" data-copy>Copy with the tests</button><p role="status"></p></div>
<h3>How to run it on your computer</h3>
<ol style="list-style:decimal;padding-left:22px;display:grid;gap:6px"><li>Make a file with the name <code>practice.py</code>. Press the button above and paste.</li><li>Write your code in place of <code>...</code></li>${need.length ? `<li>Install what it needs: <code>python3 -m pip install ${need.map(n => ({ fastapi: '"fastapi[standard]"', sklearn: 'scikit-learn' })[n] || n).join(' ')}</code></li>` : ''}<li>Open a terminal in the same folder. Run <code>python3 practice.py</code>. On Windows: <code>py practice.py</code></li><li>You see <b>All tests pass</b>, or the first test that fails.</li></ol>
</div>` : `<div class="task-work">
<h3>Try it in your own editor</h3>
<ol style="list-style:decimal;padding-left:22px;display:grid;gap:6px"><li>Make a React project: <code>npm create vite@latest</code>. Choose React.</li><li>Write the code for this task in <code>src/App</code>.</li><li>Then open the solution here and compare.</li></ol>
${x.pic ? figure(x.id, x.pic) : ''}
</div>`;
  return `<article class="task" id="${x.id}" data-topic="${x.topic}">\n${head(rich(x.title))}\n${ask}\n${work}\n${end}\n</article>`;
}
if (EXERCISES.length) page('code.html', { script: `<script src="assets/run.js"></script>\n${SQL ? '<script src="assets/sql.js"></script>\n' : ''}`, title: `Code exercises for interviews: ${[...new Set(EXERCISES.map(x => ({ typescript: 'javascript', machinelearning: 'datascience' })[x.topic] || x.topic))].map(t => t === 'databases' ? 'SQL' : nameOf(t)).join(', ').replace(/, ([^,]*)$/, ' and $1')} | ${SITE}`, about: 'What does it print? Write the code and run the tests in your browser. Exercises from basic to hard, each with a hint and a solution.',
  body: learn({ h1: 'Code exercises', count: EXERCISES.length, noun: 'exercises', groups: GROUPS.map(([n, l]) => [n, l.map(x => [x.id, short(x)])]), search: `Search ${EXERCISES.length} exercises`, articles: EXERCISES.map((x, i) => inside('The exercise', x, () => exercise(x, i))).join('\n'), filter: LEVELS + topicPick([...new Set(EXERCISES.map(x => x.topic))].map(t => [t, nameOf(t)])) }),
  data: { name: 'Code exercises', noun: 'exercises', levels: Object.fromEntries(EXERCISES.map(x => [x.id, x.level])), pics: Object.fromEntries(EXERCISES.filter(x => x.pic).map(x => [x.id, picture(x.pic, x.lang)])), code: Object.fromEntries(EXERCISES.map(x => [x.id, x.type === 'print' ? { type: 'print', answer: x.answer, ...(x.setup ? { setup: x.setup, run: x.code, look: x.look } : {}) } : x.type === 'sql' ? { type: 'sql', setup: x.setup, start: x.start, look: x.look, solution: x.solution, result: x.result, ordered: !!x.ordered } : x.type === 'js' ? { type: 'js', start: x.start, tests: x.tests } : x.type === 'python' ? { type: 'python', file: pyFile(x) } : { type: 'react' }])) } });

// ---------- questions from real interviews ----------
const HOSTS = [['linkedin.com', 'LinkedIn'], ['glassdoor', 'Glassdoor'], ['gist.github.com', 'GitHub'], ['github.com', 'GitHub'], ['medium.com', 'Medium'], ['hashnode.dev', 'Hashnode'], ['geeksforgeeks.org', 'GeeksforGeeks'], ['leetcode.com', 'LeetCode'], ['freecodecamp.org', 'freeCodeCamp'], ['dev.to', 'DEV'], ['blogspot.com', 'Blogspot'], ['jointaro.com', 'Taro'], ['nowcoder.com', 'Nowcoder'], ['prachub.com', 'PracHub'], ['interviewexperiences.in', 'Interview Experiences'], ['reddit.com', 'Reddit'], ['indeed', 'Indeed'], ['ambitionbox.com', 'AmbitionBox'], ['quora.com', 'Quora'], ['stackoverflow.com', 'Stack Overflow'], ['youtube.com', 'YouTube']];
const hostName = u => (HOSTS.find(([h]) => { const s = new URL(u).hostname; return h.includes('.') ? s === h || s.endsWith('.' + h) : s.split('.').includes(h); }) || [0, 'A blog'])[1]; // never the address: some addresses contain the name of a person
const homeOf = {}; for (const t of TOPICS) for (const q of t.list) homeOf[q.id] = t.id;
if (ASKED.length) {
  const known = [...new Set(ASKED.map(x => x.topic))], order = ALL.map(t => t.id).filter(t => known.includes(t)), nepal = ASKED.filter(x => x.where === 'nepal').length;
  const answered = ASKED.some(x => homeOf[x.answer]);
  page('asked.html', { title: `Questions from real interviews in Nepal and other countries | ${SITE}`, about: `${ASKED.length} questions that people reported from real developer interviews, ${nepal} of them from Nepal. Each one has its source.`,
    body: `<div class="wrap">
<div class="page-head"><h1>Really asked in interviews</h1><p>People reported these ${ASKED.length} questions themselves, and nobody checked them. For posts by private people, only the website is named.</p></div>
<section class="asked">
<div class="filters">${seg('Country', 'where', [['', 'Everywhere'], ['nepal', 'Nepal'], ['abroad', 'Other countries']])}
${topicPick(order.map(t => [t, nameOf(t)]))}
${find('Search', 'Search the questions, companies and countries')}<p role="status">${ASKED.length} questions</p></div>
<table>
<thead><tr><th scope="col">Question</th><th scope="col">Topic</th><th scope="col">Where</th><th scope="col">Year</th>${answered ? '<th scope="col">Our answer</th>' : ''}<th scope="col">Source</th></tr></thead>
<tbody>
${ASKED.map(x => `<tr data-where="${x.where}" data-topic="${x.topic}"><th scope="row">${rich(x.q)}</th><td>${esc(nameOf(x.topic))}</td><td>${esc(x.country || 'Not stated')}${x.company ? `<small>${esc(x.company)}</small>` : ''}</td><td>${x.year || ''}</td>${answered ? `<td>${homeOf[x.answer] ? `<a href="${homeOf[x.answer]}.html#${x.answer}">See our answer</a>` : ''}</td>` : ''}<td>${x.src.startsWith('https:') ? `<a class="src" href="${esc(x.src)}" rel="noopener noreferrer" target="_blank">${hostName(x.src)}<span class="sr"> (opens a new tab)</span></a>` : x.src.includes(" ") ? "Personal blog" : hostName("https://" + x.src)}</td></tr>`).join('\n')}
</tbody>
</table>
<p class="empty" hidden><b>No question fits your search.</b> Choose another topic, or search for a shorter word.</p>
</section>
</div>` });
}

// ---------- mock interview and all pictures: both use assets/data.js ----------
const DATA = '<script src="assets/data.js"></script>\n';
if (TOPICS.length) {
  const all = { topics: Object.fromEntries(TOPICS.map(t => [t.id, t.name])), q: Object.fromEntries(TOPICS.flatMap(t => t.list.map(q => [q.id, { t: t.id, l: q.level, q: q.q, a: q.a, points: q.points, pic: picture(q.pic, q.lang || t.lang), ...(q.code ? { code: colour(q.code, q.lang) } : {}), ...(q.trap ? { trap: q.trap } : {}) }]))) };
  made.push(['assets/data.js', `window.SITE=${json(all)};\n`]);
  const total = TOPICS.reduce((n, t) => n + t.list.length, 0), first = ['javascript', 'react'].filter(t => topicOf[t]), on = first.length ? first : [TOPICS[0].id];
  // One press on a job chooses its topics
  const inGroup = (...names) => TOPICS.filter(t => names.includes(t.group)), JOBS = [['Front end', inGroup('Front end')], ['Back end', inGroup('Back end')], ['Full stack', inGroup('Front end', 'Back end')], ['Data and AI', inGroup('Data and AI')]].filter(([n, list]) => list.length && (n !== 'Full stack' || (inGroup('Front end').length && inGroup('Back end').length)));
  page('practice.html', { title: `Mock interview: answer developer questions in your own words | ${SITE}`, about: `Choose topics and a level, write your own answers to ${total} interview questions, and compare each answer with a picture.`, script: DATA + '<script src="assets/find.js"></script>\n',
    body: `<div class="wrap" id="setup">
<div class="page-head"><h1>Mock interview</h1><p>Answer in your own words. Then compare your answer with the picture.</p></div>
<noscript><p class="empty"><b>The mock interview needs JavaScript.</b> You can read all questions and answers on the topic pages.</p></noscript>
<div id="go-on" hidden style="margin-bottom:40px"><p style="margin-bottom:12px"></p><button class="btn btn-main btn-next" type="button">Go on</button></div>
<form class="setup">
${topicGroups.length > 1 ? `<fieldset class="jobs"><legend>Job</legend><div class="chips">${JOBS.map(([n, list]) => `<button class="btn" type="button" data-job="${list.map(t => t.id).join(' ')}" aria-pressed="false">${n}</button>`).join('')}</div></fieldset>\n` : ''}<fieldset><legend>Topics</legend><div class="chips">${TOPICS.map(t => `<label class="chip"><input type="checkbox" name="topic" value="${t.id}"${on.includes(t.id) ? ' checked' : ''}><span>${esc(t.name)}</span></label>`).join('')}</div></fieldset>
${seg('Level', 'level', [['', 'All levels'], [1, 'Basic'], [2, 'Medium'], [3, 'Hard']], 0, true)}
${seg('How many', 'number', [[5, '5 questions'], [10, '10 questions'], [20, '20 questions']], 1, true)}
<div class="chips" id="weak-only" hidden><label class="chip"><input type="checkbox" name="weak"><span>Only questions I marked “Practise again”</span></label></div>
<div class="ask-bar"><button class="btn btn-main btn-next" type="submit">Start</button><p role="status"></p></div>
</form>
</div>
<div class="wrap practice" id="practice" hidden></div>` });
  page('pictures.html', { title: `All ${total} pictures: developer interview answers at a glance | ${SITE}`, about: `Every answer as a picture that plays: ${TOPICS.filter(t => t.id !== 'general').map(t => t.name).join(', ')}. Look, press play, remember.`, script: DATA,
    body: `<div class="wrap">
<div class="page-head"><h1>All pictures</h1><p>Each picture shows its complete answer. Press play to see how it gets there.</p></div>
<div class="filters">${topicPick(TOPICS.map(t => [t.id, t.name]))}
${find('Search', 'Search the pictures')}<p role="status">${total} pictures</p></div>
${TOPICS.map(t => `<section class="wall-topic" id="${t.id}"><h2>${esc(t.name)}</h2><div class="wall-grid">
${t.list.map(q => `<article><h3><a href="${t.id}.html#${q.id}">${rich(q.q)}</a></h3>${figure(q.id, q.pic)}</article>`).join('\n')}
</div></section>`).join('\n')}
<p class="empty" hidden><b>No picture fits your search.</b> Try a shorter word.</p>
</div>` });

  // ---------- home ----------
  const hero = ['event-loop', 'virtual-dom', 'closure'].map(id => TOPICS.flatMap(t => t.list.map(q => ({ q, t }))).find(x => x.q.id === id)).find(Boolean) || TOPICS.flatMap(t => t.list.map(q => ({ q, t }))).find(x => x.q.pic.kind === 'lanes') || { q: TOPICS[0].list[0], t: TOPICS[0] };
  const way = (f, name, text) => `<li><a class="way" href="${f}"><b>${name}</b><span>${text}</span></a></li>`;
  page('index.html', { title: `${SITE}: developer interview questions, answered with pictures that play`, about: `${total} interview questions from basic to hard: ${TOPICS.map(t => t.name).join(', ')}. Every answer is a picture that plays.`,
    data: { pics: { [hero.q.id]: picture(hero.q.pic, hero.q.lang || hero.t.lang) }, topics: Object.fromEntries([...TOPICS.map(t => [t.id, t.list.map(q => q.id)]), ...COURSES.map(c => ['learn-' + c.id, c.list.map(x => x.id)])]) },
    body: `<section class="hero wrap">
<div class="hero-text"><h1>See the answer. Then say it.</h1><p>${total} interview questions from basic to hard. Every answer is a picture that plays, so you understand it before you read.</p></div>
<div class="hero-q"><h2>${rich(hero.q.q)}</h2><a href="${hero.t.id}.html#${hero.q.id}">Open this question</a></div>
${figure(hero.q.id, hero.q.pic)}
</section>
${LESSONS.length ? `<section class="home-part wrap">
<h2>New to it? Learn it from zero</h2>
<ul class="topics">${COURSES.filter(c => c.list.length).map(c => `<li><a class="topic" href="${c.file}" data-topic="learn-${c.id}" style="--done:0"><b>${esc(c.name)}</b><span>${esc(c.text)}</span><small>${c.list.length} ${c.list.length === 1 ? 'lesson' : 'lessons'}</small></a></li>`).join('')}</ul>
<p class="home-more"><a href="learn.html">See the whole way, lesson by lesson</a>${FULL ? ' <a href="ai-engineer.html">AI-Engineer: 10 weeks, full time</a>' : ''}${PLAN.length ? ' <a href="plan.html">The plan for 8 weeks, 2 hours a day</a>' : ''}</p>
</section>
` : ''}<section class="home-part wrap">
<h2 id="topics">Choose a topic</h2>
<div class="topic-groups">
${topicGroups.map(([g, list]) => `<section><h3>${g}</h3><ul class="topics">${list.map(t => `<li><a class="topic" href="${t.id}.html" data-topic="${t.id}" style="--done:0"><b>${esc(t.name)}</b><span>${esc(t.text)}</span><small>${t.list.length} questions</small></a></li>`).join('')}</ul></section>`).join('\n')}
</div>
</section>
<section class="home-part wrap">
<h2>Practise like in the interview</h2>
<div class="ways">
<div class="way-main"><h3>Mock interview</h3><p>Read a question and write your own answer. Then the picture plays, and you see which points you said and which you forgot.</p><a class="btn btn-main btn-next" href="practice.html">Start a mock interview</a></div>
<ul class="way-list">${EXERCISES.length ? way('code.html', 'Code exercises', 'What does it print? Write code and SQL, and run it here.') : ''}${ASKED.length ? way('asked.html', 'Really asked', 'Questions people reported from interviews in Nepal and other countries.') : ''}${QUIZ ? way('quiz.html', 'Quiz', 'Questions from the lessons, with marks at the end.') : ''}${LESSONS.length ? way('cards.html', 'Flash cards', 'Short cards from the lessons. They come back on the right day.') : ''}${way('pictures.html', 'All pictures', 'See every answer as a picture, topic by topic.')}</ul>
</div>
</section>` });
}
fs.mkdirSync(path.join(TO, 'assets'), { recursive: true }); for (const [f, text] of made) fs.writeFileSync(path.join(TO, f), text);
if (TO !== HOME) for (const f of ['board.js', 'app.js', 'find.js', 'run.js', 'sql.js', 'sqlite', 'style.css', 'icon.svg', 'fonts']) if (fs.existsSync(path.join(HOME, 'assets', f))) fs.cpSync(path.join(HOME, 'assets', f), path.join(TO, 'assets', f), { recursive: true });
console.log(`${TOPICS.map(t => `${t.name} ${t.list.length}`).join(', ')}. Exercises ${EXERCISES.length}. Reported questions ${ASKED.length}. Lessons ${LESSONS.length}.`);
console.log(`Made ${made.length} files: ` + made.map(([f, n]) => `${f} ${Math.round(n.length / 1024)} KB`).join(', '));
notes.forEach(n => console.log('  note: ' + n));
}
