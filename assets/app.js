// Runs the pages: progress, theme, one question at a time, mock interview, code exercises, filters.
// source/build.js writes the text of the pages. This file only adds what the person does with them.
(function () {
  'use strict';
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const page = document.body.dataset.page, S = window.SITE || {};
  function h(name, attrs, ...kids) {
    const [tag, ...cls] = name.split('.'), e = document.createElement(tag); if (cls.length) e.className = cls.join(' ');
    for (const k in attrs || {}) { const v = attrs[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
    e.append(...kids.flat().filter(k => k != null && k !== false)); return e;
  }
  const rich = s => String(s).split(/(`[^`]+`)/).filter(Boolean).map(p => /^`.+`$/.test(p) ? h('code', null, p.slice(1, -1)) : p);
  const LEVEL = ['', 'Basic', 'Medium', 'Hard'], count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

  // ---------- what this browser remembers ----------
  // Some browsers do not let a page save anything. Then the site works, and forgets when you close the page.
  const KEY = 'interview-board'; let canSave = false, memory = {};
  try { localStorage.setItem(KEY + '-test', '1'); localStorage.removeItem(KEY + '-test'); canSave = true; } catch { /* not allowed */ }
  function read() { if (canSave) try { const v = JSON.parse(localStorage.getItem(KEY)); memory = isMap(v) ? v : {}; } catch { memory = {}; } return memory; }
  function save(change) { const m = read(); change(m); memory = m; if (canSave) try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { canSave = false; note(); } } // reads first, so two open tabs do not delete each other's progress
  const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v), part = name => { const v = read()[name]; return isMap(v) ? v : {}; }, sub = (m, name) => isMap(m[name]) ? m[name] : (m[name] = {}); // sub: the same, to change it inside save()
  const markOf = id => { const m = part('marks'); return Object.hasOwn(m, id) && (m[id] === 'known' || m[id] === 'again') ? m[id] : ''; };
  const setMark = (id, v) => save(m => { if (v) sub(m, 'marks')[id] = v; else delete sub(m, 'marks')[id]; });
  const note = () => { const p = $('#save-note'); if (p && !canSave) p.textContent = 'This browser does not let the page save anything. Your progress is gone when you close the page.'; };
  note(); let refresh = () => {}; // each page puts its own drawing of the progress here
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) refresh(); }); addEventListener('pageshow', e => { if (e.persisted) refresh(); });

  // ---------- header ----------
  const root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)'), theme = $('.theme'), isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches;
  const nameTheme = () => theme.setAttribute('aria-label', isDark() ? 'Change to light' : 'Change to dark'); nameTheme(); dark.addEventListener('change', nameTheme);
  theme.addEventListener('click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; if (canSave) try { localStorage.setItem(KEY + '-theme', root.dataset.theme); } catch { /* not saved */ } nameTheme(); });
  function opener(button, box, more = {}) { // a button that opens and closes a box
    const set = (on, focus) => { box.toggleAttribute('data-open', on); button.setAttribute('aria-expanded', on); if (more.lock) document.body.style.overflow = on ? 'hidden' : ''; if (!on && focus) button.focus(); if (on && more.open) more.open(); };
    button.addEventListener('click', () => set(!box.hasAttribute('data-open'))); addEventListener('keydown', e => { if (e.key === 'Escape' && box.hasAttribute('data-open')) set(false, true); });
    document.addEventListener('click', e => { if (box.hasAttribute('data-open') && !box.contains(e.target) && !button.contains(e.target)) set(false); }); return set;
  }
  opener($('.menu'), $('.top-nav')); // small screens: the whole menu. Big screens: only the topics open
  { const box = $('.nav-topics'), set = opener($('.nav-open'), $('.nav-groups')); box.addEventListener('focusout', e => { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false); }); }

  // ---------- pictures ----------
  const speed = read().speed; if ([.5, 1, 1.5, 2].includes(speed)) Board.speed = speed; Board.onspeed = v => save(m => { m.speed = v; });
  const board = (fig, id, pics, opt) => { try { return Board.mount(fig, pics[id], opt); } catch (e) { console.error('Picture ' + id, e); return null; } }; // one broken picture must not stop the page
  const words = s => s.toLowerCase().normalize('NFKC').split(/\s+/).filter(Boolean), fits = (text, find) => find.every(w => text.includes(w));

  const PAGE = {};

  PAGE.index = () => {
    const id = Object.keys(S.pics)[0]; board($(`[data-pic="${id}"]`), id, S.pics, { title: $('.hero-q h2').textContent, auto: true });
    refresh = () => $$('a.topic').forEach(a => { const ids = S.topics[a.dataset.topic], known = ids.filter(x => markOf(x) === 'known').length; a.style.setProperty('--done', known / ids.length); $('small', a).textContent = `${known} of ${ids.length} known`; }); refresh();
  };

  // One question (or exercise) at a time. The address after # says which one.
  function learn(opt) {
    const view = $('.q-view'), items = $$('.q-view > article').map(e => ({ id: e.id, e, title: $('h2', e), link: $(`.q-link[href="#${e.id}"]`), text: '' })), by = Object.fromEntries(items.map(x => [x.id, x]));
    for (const x of items) { x.li = x.link.closest('li'); x.level = ($('.q-level', x.e) || { dataset: {} }).dataset.level; x.name = $('span:last-child', x.link).textContent; x.text = (x.name + ' ' + (opt.words ? opt.words(x.e) : '')).toLowerCase(); }
    let now = null, shown = items; const list = $('.q-list'), open = opener($('.q-toggle'), list, { open: () => center() }), find = $('.q-find input[type=search]'), pick = $('.q-find select'), empty = $('.q-scroll .empty');
    const wide = matchMedia('(min-width: 901px)');
    function center() { const box = $('.q-scroll'), l = now && now.link; if (l) box.scrollTop += l.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2; }
    refresh = () => { let known = 0; for (const x of items) { const m = markOf(x.id); if (m === 'known') known++; if (m) { x.link.dataset.mark = m; x.link.setAttribute('aria-label', `${x.name}, ${m === 'known' ? 'known' : 'practise again'}`); } else { delete x.link.dataset.mark; x.link.removeAttribute('aria-label'); } $$('[data-set]', x.e).forEach(b => b.setAttribute('aria-pressed', b.dataset.set === m)); }
      $('[data-known]').textContent = `${known} of ${items.length} known`; $('.known-line').style.setProperty('--done', known / items.length); };
    const steps = () => { // Previous and Next follow the list that you see
      const all = shown.includes(now) ? shown : items, i = all.indexOf(now), box = $('.q-actions', now.e); $$('.btn-prev,.btn-next,[data-end]', box).forEach(b => b.remove());
      const prev = all[i - 1] && h('a.btn.btn-prev', { href: '#' + all[i - 1].id }, 'Previous'), next = all[i + 1] ? h('a.btn.btn-main.btn-next', { href: '#' + all[i + 1].id }, 'Next') : opt.end && h('a.btn.btn-main', { href: opt.end[0], 'data-end': true }, opt.end[1]);
      const first = prev || next; if (first) first.classList.add('push'); box.append(...[prev, next].filter(Boolean)); };
    function filter() {
      const w = words(find.value), level = ($('.q-find input[type=radio]:checked') || { value: '' }).value; shown = items.filter(x => (!level || x.level === level) && (!pick || !pick.value || x.e.dataset.topic === pick.value) && fits(x.text, w)); for (const x of items) x.li.hidden = !shown.includes(x);
      $$('.q-group').forEach(g => { const n = $$('li:not([hidden])', g.nextElementSibling).length; g.hidden = g.nextElementSibling.hidden = !n; $('span', g).textContent = n; }); empty.hidden = shown.length > 0; if (now) steps();
    }
    function show(x, byPerson) {
      if (now === x) return; if (now) { const b = $('.board', now.e); if (b && b.board) b.board.destroy(); now.link.removeAttribute('aria-current'); }
      now = x; x.link.setAttribute('aria-current', 'true'); view.replaceChildren(x.e); document.title = `${x.title.textContent} | ${S.name}`; save(m => { sub(m, 'last')[page + '-' + (S.topic || '')] = x.id; });
      if (opt.show) opt.show(x); refresh(); steps(); if (wide.matches) center();
      if (byPerson) { open(false); scrollTo({ top: Math.max(0, wide.matches ? 0 : view.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - 12), behavior: 'instant' }); x.title.focus({ preventScroll: true }); }
    }
    for (const x of items) { x.e.remove(); if (opt.marks(x)) $('.q-actions', x.e).prepend(...[['known', 'I know it'], ['again', 'Practise again']].map(([v, t]) => h('button.btn.btn-' + v, { type: 'button', 'data-set': v, 'aria-pressed': 'false', onclick: () => { setMark(x.id, markOf(x.id) === v ? '' : v); if (opt.marked) opt.marked(x); refresh(); } }, t))); if (opt.ready) opt.ready(x); }
    const wanted = () => { let id = location.hash.slice(1); try { id = decodeURIComponent(id); } catch { /* a broken address */ } return Object.hasOwn(by, id) ? by[id] : null; };
    addEventListener('hashchange', () => { const x = wanted(); if (x) show(x, true); }); list.addEventListener('click', e => { if (e.target.closest('.q-link')) open(false); });
    if (pick) pick.addEventListener('change', filter); find.addEventListener('input', filter); $$('.q-find input[type=radio]').forEach(r => r.addEventListener('change', filter)); find.addEventListener('keydown', e => { if (e.key === 'Enter' && shown[0]) { e.preventDefault(); location.hash = shown[0].id; } });
    const last = part('last')[page + '-' + (S.topic || '')]; filter(); show(wanted() || by[last] || items[0]); if (location.hash) { const top = () => scrollTo(0, 0); top(); addEventListener('load', () => setTimeout(top)); } // the browser wants to scroll to the question; its title is already on top
  }

  PAGE.topic = () => learn({ marks: () => true, words: e => $('.q-say', e).textContent + ' ' + $('.q-points', e).textContent, end: ['practice.html#' + S.topic, 'Mock interview in ' + S.name], show: x => board($('.board', x.e), x.id, S.pics, { title: x.title.textContent, auto: true }) });

  // ---------- flash cards: which card comes back on which day ----------
  // A card in the box is { s: how many times you knew it in a row, d: the day it comes back }. A day is a number: days since 1970 on this person's clock.
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); }, DAYS = [1, 3, 7, 21];
  const cardOf = id => { const m = part('cards'), c = Object.hasOwn(m, id) ? m[id] : null; return isMap(c) && Number.isInteger(c.s) && Number.isInteger(c.d) ? c : null; };
  const dueCards = ids => ids.filter(id => { const c = cardOf(id); return c && c.d <= today(); });
  const putInBox = ids => save(m => { const box = sub(m, 'cards'); for (const id of ids) if (!cardOf(id)) box[id] = { s: 0, d: today() }; });
  function answered(id, knew) { const c = cardOf(id), t = today(); if (knew && c && c.d > t) return; // you looked at it too early: its day stays
    const s = knew ? Math.min(DAYS.length, (c ? c.s : 0) + 1) : 0; save(m => { sub(m, 'cards')[id] = { s, d: t + DAYS[Math.max(0, s - 1)] }; }); }
  const comes = ids => { const next = Math.min(...ids.map(id => (cardOf(id) || { d: Infinity }).d)) - today(); return next === 1 ? 'tomorrow' : `in ${next} days`; };

  // ---------- lessons ----------
  PAGE.lesson = () => learn({ marks: () => true, words: e => $('.lesson-body', e).textContent, end: ['cards.html', 'Flash cards'], marked: x => { if (markOf(x.id)) putInBox(S.cards[x.id]); said(x); },
    show: x => { said(x); board($('.board', x.e), x.id, S.pics, { title: x.title.textContent, auto: true }); }, ready: x => $$('.quick', x.e).forEach(quick) });
  const said = x => { let p = $('.box-note', x.e); if (!p) $('.q-actions', x.e).before(p = h('p.box-note', { role: 'status' })); p.textContent = S.cards[x.id].some(cardOf) ? `The ${S.cards[x.id].length} flash cards of this lesson are in your box.` : `Press “I know it” or “Practise again”. Then its ${S.cards[x.id].length} flash cards go into your box.`; };
  function quick(e) { // one short question: choose, see why, try again
    const buttons = $$('.choice', e), why = $('.quick-why', e), text = [...why.childNodes], right = buttons[+e.dataset.answer]; $('[data-nojs]', e).hidden = true; why.replaceChildren();
    const clean = () => buttons.forEach(b => { b.removeAttribute('data-right'); b.removeAttribute('data-wrong'); $$('.sr', b).forEach(x => x.remove()); });
    buttons.forEach(b => b.addEventListener('click', () => { clean(); const ok = b === right; b.setAttribute(ok ? 'data-right' : 'data-wrong', ''); b.append(h('span.sr', null, ok ? ' (right)' : ' (wrong)')); why.replaceChildren(h('b', null, ok ? 'Right. ' : 'Not this one. '), ...(ok ? text.map(n => n.cloneNode(true)) : ['Look at the picture again, then choose another one.'])); }));
  }

  PAGE.learn = () => { refresh = () => {
    const next = S.lessons.find(x => markOf(x.id) !== 'known'), started = S.lessons.some(x => markOf(x.id)), box = Object.values(S.cards).flat(), due = dueCards(box).length, go = $('[data-go]'), cards = $('[data-cards]');
    go.hidden = !next; if (next) { go.href = next.href; go.textContent = (started ? 'Go on: ' : 'Start: ') + next.title; } cards.classList.toggle('btn-main', !next); cards.textContent = due ? `Flash cards: ${due} for today` : 'Flash cards';
    $('#today [role=status]').textContent = !box.some(cardOf) ? 'After a lesson, its flash cards wait here for you.' : due ? '' : `No cards for today. The next ones come ${comes(box)}.`;
    $$('[data-lesson]').forEach(a => { const m = markOf(a.dataset.lesson); a.closest('li').dataset.mark = m; if (m) a.setAttribute('aria-label', `${a.textContent}, ${m === 'known' ? 'known' : 'practise again'}`); else a.removeAttribute('aria-label'); });
    $$('[data-course]').forEach(e => { const ids = e.dataset.course.split(' '); e.style.setProperty('--done', ids.filter(id => markOf(id) === 'known').length / ids.length); });
  }; refresh(); };
  PAGE.plan = PAGE.learn; // the same marks, in the order of the weeks
  PAGE['ai-engineer'] = () => { // the full-time plan: 60 days, each one can be marked as done
    const all = Array.from({ length: S.days }, (_, i) => i + 1), isDone = n => part('days')[n] === true, near = new IntersectionObserver(l => l.forEach(x => { if (!x.isIntersecting) return; near.unobserve(x.target); draw(x.target); }), { rootMargin: '700px 0px' });
    const draw = f => board(f, f.dataset.pic, S.pics, { title: f.closest('section').querySelector('h2').textContent, start: 'last' }); $$('.board').forEach(f => near.observe(f));
    $$('.day-done').forEach(b => b.addEventListener('click', () => { const n = b.dataset.day, on = !isDone(n); save(m => { if (on) sub(m, 'days')[n] = true; else delete sub(m, 'days')[n]; }); refresh(); }));
    refresh = () => { const next = all.find(n => !isDone(n)), ready = all.filter(isDone).length, go = $('[data-day-go]'), due = dueCards(Object.values(S.cards).flat()).length;
      go.hidden = !next; if (next) { go.href = '#day-' + next; go.textContent = ready ? `Go on with day ${next}` : 'Start with day 1'; } $('[data-cards]').textContent = due ? `Flash cards: ${due} for today` : 'Flash cards';
      $('[data-day-text]').textContent = ready === all.length ? 'All days are done. Now practise with mock interviews.' : `${ready} of ${all.length} days done`; $('.days-line').style.setProperty('--done', ready / all.length);
      $$('.day-done').forEach(b => { const on = isDone(b.dataset.day); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Done' : 'Mark as done'; b.setAttribute('aria-label', `Day ${b.dataset.day}: ${on ? 'done' : 'mark as done'}`); b.closest('.day').toggleAttribute('data-done', on); b.closest('.day').toggleAttribute('data-next', +b.dataset.day === next); });
      $$('[data-days]').forEach(e => { const l = e.dataset.days.split(' '); e.style.setProperty('--done', l.filter(isDone).length / l.length); }); $$('[data-lesson]').forEach(a => { a.closest('li').dataset.mark = markOf(a.dataset.lesson); }); }; refresh();
  };

  // ---------- quiz: one question at a time, one try, marks at the end ----------
  PAGE.quiz = () => {
    const form = $('.setup'), box = $('#round'), said = $('[role=status]', form), title = document.title; let R = null; // R: { list, i, wrong: [[question, the choice]], c: the course }
    const course = () => $('[name=course]:checked', form).value, pool = () => S.quiz.filter(q => !course() || q.c === course()), size = () => Math.min(+$('[name=size]:checked', form).value, pool().length);
    const mix = l => { for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } return l; };
    const best = c => { const v = part('quiz')[c || 'all']; return isMap(v) && v.of > 0 && v.good >= 0 ? v : null; };
    const tell = () => { const b = best(course()); said.textContent = `${count(size(), 'question')}.${b ? ` Your best: ${b.good} of ${b.of}.` : ''}`; };
    const fromHash = () => { const r = $$('[name=course]', form).find(x => x.value && x.value === location.hash.slice(1)); if (r) r.checked = true; tell(); };
    form.addEventListener('change', tell); addEventListener('hashchange', () => { if (!R) fromHash(); }); refresh = () => { if (!R) tell(); }; fromHash();
    form.addEventListener('submit', e => { e.preventDefault(); start(mix(pool().slice()).slice(0, size()), course()); });
    function start(list, c, again) { R = { list, c, again, i: 0, wrong: [] }; $('#setup').hidden = true; box.hidden = false; draw(); }
    function draw() {
      if (R.i >= R.list.length) return result(); const x = R.list[R.i], last = R.i === R.list.length - 1, why = h('div.quick-why', { role: 'status' }), go = h('button.btn.btn-main.btn-next', { type: 'button', hidden: true, onclick: () => { R.i++; draw(); } }, last ? 'See your marks' : 'Next question');
      const buttons = mix(x.choices.map((c, k) => [c, k])).map(([c, k]) => { const b = h('button.choice', { type: 'button', onclick: () => pick(b, k) }, h('span', null, ...rich(c))); b.right = k === x.answer; return b; });
      const pick = (b, k) => { if (b.hasAttribute('aria-disabled')) return; const right = buttons.find(o => o.right); buttons.forEach(o => o.setAttribute('aria-disabled', 'true')); right.setAttribute('data-right', ''); right.append(h('span.sr', null, b.right ? ' (your answer, right)' : ' (the right answer)'));
        if (!b.right) { b.setAttribute('data-wrong', ''); b.append(h('span.sr', null, ' (your answer, wrong)')); R.wrong.push([x, x.choices[k]]); } mark(R.i, b.right ? 'known' : 'again'); why.replaceChildren(h('b', null, b.right ? 'Right. ' : 'Not this one. '), ...rich(x.why)); go.hidden = false; go.focus({ preventScroll: true }); go.scrollIntoView({ block: 'nearest' }); };
      const marks = R.list.map((q, k) => h('span.mark', { 'aria-hidden': 'true', 'data-mark': k < R.i ? (R.wrong.some(w => w[0] === q) ? 'again' : 'known') : null, 'aria-current': k === R.i ? 'step' : null })), mark = (k, v) => { marks[k].dataset.mark = v; };
      box.replaceChildren(h('div.count-line', null, h('p', null, `Question ${R.i + 1} of ${R.list.length}`), marks), h('section.quick.quiz-ask', null, h('p.quiz-from', null, S.courses[x.c]), h('h2.quiz-q', { tabindex: '-1' }, ...rich(x.q)), h('div.choices', { role: 'group', 'aria-label': 'Choices' }, buttons), why), h('div.card-bar', null, go, h('button.btn.push', { type: 'button', onclick: stop }, 'Stop')));
      document.title = `Question ${R.i + 1} of ${R.list.length} | Quiz`; $('.quiz-q', box).focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 0) scrollTo({ top: 0, behavior: 'instant' });
    }
    function stop() { R = null; box.hidden = true; box.replaceChildren(); $('#setup').hidden = false; document.title = title; tell(); $('[type=submit]', form).focus(); }
    function result() {
      const { list, c, wrong, again } = R, n = list.length, good = n - wrong.length, b = best(c), share = good / n; if (!again && (!b || share > b.good / b.of || (share === b.good / b.of && n > b.of))) save(m => { sub(m, 'quiz')[c || 'all'] = { good, of: n }; });
      box.replaceChildren(h('section.result', null, h('h2.paper-total', { tabindex: '-1' }, `${good} of ${n} right`), h('p.paper-line', null, !wrong.length ? 'All right. Come back in a few days and try again, so it stays.' : share >= .8 ? 'Good. Look at these once more:' : 'Read these lessons again, then take the quiz once more:'),
        wrong.length > 0 && h('ul.way-list.missed', null, wrong.map(([x, mine]) => h('li', null, h('a.way', { href: x.href }, h('b', null, ...rich(x.q)), h('span', null, 'Your answer: ', ...rich(mine)), h('span', null, 'Right: ', ...rich(x.choices[x.answer])), h('span', null, 'Lesson: ' + x.title))))),
        h('div.ask-bar', { style: 'margin-top:28px' }, wrong.length > 0 && h('button.btn.btn-main', { type: 'button', onclick: () => start(mix(wrong.map(w => w[0])), c, true) }, 'Only my mistakes'), h('button.btn', { type: 'button', onclick: stop }, 'New quiz')))); document.title = title; $('.paper-total', box).focus(); scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  PAGE.cards = () => {
    const form = $('.setup'), box = $('#round'), said = $('[role=status]', form), SIZE = 10; let R = null; // R: { ids: the cards that still come, all, missed, i, turned }
    const want = () => { const c = $('[name=course]:checked', form).value, all = Object.keys(S.cards).filter(id => !c || S.cards[id].c === c); return { all, pick: $('[name=which]:checked', form).value === 'today' ? dueCards(all) : all }; };
    const tell = () => { const { all, pick } = want(), only = $('[name=which]:checked', form).value === 'today'; $('[type=submit]', form).disabled = !pick.length;
      said.textContent = pick.length ? `${count(pick.length, 'card')}${pick.length > SIZE ? `, ${SIZE} in one round` : ''}.` : only && all.some(cardOf) ? `No cards for today. The next ones come ${comes(all)}. You can still practise with “All cards”.` : 'Your box is empty. Finish a lesson first, or choose “All cards”.'; };
    const mix = l => { for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } return l; };
    form.addEventListener('change', tell); refresh = () => { if (!R) tell(); }; if (!dueCards(Object.keys(S.cards)).length && !Object.keys(S.cards).some(cardOf)) $('[name=which][value=all]', form).checked = true; tell();
    form.addEventListener('submit', e => { e.preventDefault(); const ids = mix(want().pick.slice()).slice(0, SIZE); if (ids.length) start(ids); });
    function start(ids) { R = { ids: ids.slice(), all: ids, missed: [], first: new Set() }; $('#setup').hidden = true; box.hidden = false; draw(); }
    const cover = (pic, hide) => { const [name, ...more] = hide, put = s => { let t = s.split(name).join(/^</.test(name) ? '<b>?</b>' : '?'); for (const m of more) t = t.split(m).join('\u00a0'); return t; }, deep = v => typeof v === 'string' ? put(v) : Array.isArray(v) ? v.map(deep) : isMap(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'css' ? x : deep(x)])) : v; return deep(pic); };
    function draw() {
      if (!R.ids.length) return result(); const id = R.ids[0], c = S.cards[id], left = new Set(R.ids).size, done = R.all.length - left; R.turned = false;
      const face = (cls, label, ...kids) => h('div.card-face.' + cls, null, h('p.card-what', null, label), ...kids), fig = c.pic && h('figure.board'), figBack = c.pic && h('figure.board');
      const front = face('card-front', 'Question', h('h2.card-text', { tabindex: '-1' }, ...rich(c.front)), fig), back = face('card-back', 'Answer', h('p.card-text', { tabindex: '-1' }, ...rich(c.back)), figBack), inner = h('div.card-in', null, front, back), card = h('div.card', { onclick: () => turn() }, inner);
      const turnIt = h('button.btn.btn-main', { type: 'button', onclick: () => turn() }, 'Turn the card'), knew = h('button.btn.btn-known', { type: 'button', hidden: true, onclick: () => next(true) }, 'I knew it'), again = h('button.btn.btn-again', { type: 'button', hidden: true, onclick: () => next(false) }, 'Practise again');
      box.replaceChildren(h('div.count-line', null, h('p', null, `${done} of ${R.all.length} done`), R.all.map((x, k) => h('span.mark', { 'aria-hidden': 'true', 'data-mark': k < done ? 'known' : null, 'aria-current': k === done ? 'step' : null }))), card,
        h('div.card-bar', null, turnIt, knew, again, h('p.card-keys', null, 'Keys: space turns the card, 1 is “I knew it”, 2 is “Practise again”.'), h('button.btn.push', { type: 'button', onclick: stop }, 'Stop')));
      if (c.pic) for (const [f, p] of [[fig, cover(c.pic, c.hide)], [figBack, c.pic]]) { const b = Board.mount(f, p, { title: f === fig ? 'the picture with an empty place' : 'the full picture', start: 'last' }); if (c.step !== undefined) b.go(c.step, true); f.tabIndex = -1; f.inert = true; f.removeAttribute('aria-label'); }
      back.inert = true; R.turn = () => { R.turned = true; card.dataset.turned = ''; front.inert = true; back.inert = false; turnIt.hidden = true; knew.hidden = again.hidden = false; $('.card-text', back).focus({ preventScroll: true }); };
      document.title = `Card ${done + 1} of ${R.all.length} | Flash cards`; $('.card-text', front).focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 0) scrollTo({ top: 0, behavior: 'instant' });
    }
    const turn = () => { if (R && R.turn && !R.turned) R.turn(); };
    function next(ok) { const id = R.ids.shift(); $$('.board', box).forEach(f => f.board && f.board.destroy()); if (!R.first.has(id)) { R.first.add(id); answered(id, ok); if (!ok) R.missed.push(id); } // only the first try decides the day
      if (!ok) R.ids.splice(Math.min(3, R.ids.length), 0, id); draw(); }
    function stop() { R = null; box.hidden = true; box.replaceChildren(); $('#setup').hidden = false; document.title = title; tell(); $('[type=submit]', form).disabled ? $('[name=which]:checked', form).focus() : $('[type=submit]', form).focus(); }
    function result() {
      const n = R.all.length, good = n - R.missed.length, ids = R.all; box.replaceChildren(h('section.result', null, h('h2.paper-total', { tabindex: '-1' }, `You knew ${good} of ${n}`),
        h('p.paper-line', null, R.missed.length ? 'These cards come back tomorrow. Read their lessons again:' : 'All of them at the first try. They come back later, so you do not forget them.'),
        R.missed.length > 0 && h('ul.way-list.missed', null, R.missed.map(id => { const c = S.cards[id]; return h('li', null, h('a.way', { href: c.href }, h('b', null, ...rich(c.front)), h('span', null, 'Lesson: ' + c.title))); })),
        h('div.ask-bar', { style: 'margin-top:28px' }, h('button.btn.btn-main', { type: 'button', onclick: () => start(mix(ids.slice())) }, 'The same cards again'), h('button.btn', { type: 'button', onclick: stop }, 'Choose other cards')))); R.turn = null; document.title = title; $('.paper-total', box).focus();
    }
    const title = document.title; addEventListener('keydown', e => { if (!R || !R.turn || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); turn(); } else if (R.turned && (e.key === '1' || e.key === '2')) next(e.key === '1'); });
  };

  // ---------- code exercises ----------
  PAGE.code = () => learn({
    marks: x => S.code[x.id].type !== 'print', words: e => e.textContent, end: null, ready: x => ({ print, js, sql, python, react: () => {} })[S.code[x.id].type](x, S.code[x.id]),
    show: x => { if (S.code[x.id].setup) IB_sql.load().catch(() => {}); const f = $('.board', x.e); if (f && !f.closest('[hidden]') && S.code[x.id].type !== 'print') board(f, x.id, S.pics, { title: x.title.textContent, auto: true }); if (x.again) x.again(); },
  });
  function print(x, c) {
    const buttons = $$('.choice', x.e), why = $('.why', x.e), fig = $('.board', x.e), said = h('p.tests-sum', { role: 'status' }), retry = h('button.btn', { type: 'button', hidden: true, onclick: () => { x.again(); buttons[0].focus(); } }, 'Answer again'), ask = $('.sql-try', x.e), does = ask ? 'returns' : 'prints'; $('[data-nojs]', x.e).remove();
    $('.choices', x.e).append(h('div.ask-bar', { style: 'margin-top:4px' }, said, retry));
    x.again = () => { buttons.forEach(b => { b.removeAttribute('aria-disabled'); b.removeAttribute('data-right'); b.removeAttribute('data-wrong'); $$('.sr', b).forEach(e => e.remove()); }); why.hidden = true; if (ask) { ask.hidden = true; $('.sql-tables', ask).replaceChildren(); $('.tests-sum', ask).textContent = ''; } retry.hidden = true; said.textContent = ''; if (fig) { if (fig.board) fig.board.destroy(); fig.hidden = true; } };
    buttons.forEach(b => b.addEventListener('click', () => { if (b.hasAttribute('aria-disabled')) return; const right = +b.dataset.n === c.answer, answer = buttons.find(o => +o.dataset.n === c.answer), prints = answer.textContent; // aria-disabled and not disabled: the button keeps the focus
      buttons.forEach(o => o.setAttribute('aria-disabled', 'true')); answer.setAttribute('data-right', ''); answer.append(h('span.sr', null, right ? ' (your answer, right)' : ' (the right answer)')); if (!right) { b.setAttribute('data-wrong', ''); b.append(h('span.sr', null, ' (your answer, wrong)')); }
      said.replaceChildren(`${right ? 'Right.' : 'Not this one.'} It ${does} `, h('code', null, prints)); why.hidden = false; if (ask) ask.hidden = false; retry.hidden = false; setMark(x.id, right ? 'known' : 'again'); refresh(); if (fig) { fig.hidden = false; board(fig, x.id, S.pics, { title: 'What the code does', auto: true }); } }));
    if (ask) { const run = $('.run', ask), sum = $('.tests-sum', ask); run.addEventListener('click', () => { if (run.hasAttribute('aria-disabled')) return; run.setAttribute('aria-disabled', 'true'); tell(sum, 'Running…'); IB_sql.run({ setup: c.setup, run: c.run, look: c.look }, r => { run.removeAttribute('aria-disabled'); show(r, sum, $('.sql-tables', ask)); }); }); }
  }
  // The box where you write code: it keeps your text, has line numbers, and "Start again" brings the first code back
  function typing(x, c, onreset) {
    const area = $('.editor', x.e); let timer = 0; const mine = part('code')[x.id]; if (typeof mine === 'string') area.value = mine;
    const keep = () => { clearTimeout(timer); timer = 0; save(m => { if (area.value === c.start) delete sub(m, 'code')[x.id]; else sub(m, 'code')[x.id] = area.value; }); }; area.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(keep, 400); }); area.addEventListener('blur', () => { if (timer) keep(); }); addEventListener('pagehide', () => { if (timer) keep(); });
    editor(area); const count = numbers(area);
    $('[data-reset]', x.e).addEventListener('click', () => { area.focus(); area.select(); if (!document.execCommand('insertText', false, c.start)) area.value = c.start; area.setSelectionRange(0, 0); area.scrollTop = 0; count(); keep(); onreset(); });
    return { area, keep };
  }
  function js(x, c) {
    const run = $('.run', x.e), sum = $('.tests-sum', x.e), tests = $$('.tests li', x.e), out = $('[data-out]', x.e); let stop = null;
    const clear = () => { tests.forEach(li => { li.removeAttribute('data-pass'); li.removeAttribute('data-fail'); $$('small,.sr', li).forEach(e => e.remove()); }); out.hidden = true; sum.textContent = ''; }, { area, keep } = typing(x, c, () => { if (stop) stop(); clear(); });
    const go = () => { if (stop) return; clear(); run.setAttribute('aria-disabled', 'true'); sum.textContent = 'Running…'; stop = IB_run(area.value, c.tests, ({ results, error, logs }) => { stop = null; run.removeAttribute('aria-disabled'); let pass = 0;
      results.forEach((r, k) => { const li = tests[k]; if (r.ok) pass++; li.setAttribute(r.ok ? 'data-pass' : 'data-fail', ''); li.append(h('span.sr', null, r.ok ? ': passes' : ': fails')); if (r.why) li.append(h('small', { style: 'grid-column:2;margin-top:-6px;overflow-wrap:anywhere' }, r.why)); });
      sum.textContent = error ? error : pass === tests.length ? `All ${tests.length} tests pass.` : `${pass} of ${tests.length} tests pass.`; if (logs.length) { out.hidden = false; $('pre', out).textContent = logs.join('\n'); } if (!error && pass === tests.length) { setMark(x.id, 'known'); refresh(); } }); };
    run.addEventListener('click', go); area.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); keep(); go(); } });
  }
  // SQL: every run starts with new tables. A result is a table under the box
  const sheet = (name, r) => h('div.sql-table', { tabindex: '0', role: 'group', 'aria-label': name }, h('table', null, h('caption', null, name), h('thead', null, h('tr', null, r.columns.map(c => h('th', { scope: 'col' }, c)))),
    h('tbody', null, r.rows.length ? r.rows.slice(0, 50).map(row => h('tr', null, row.map(v => h(v === 'NULL' ? 'td.null' : /^-?[\d.]+$/.test(v) ? 'td.num' : 'td', null, v)))) : h('tr', null, h('td', { colspan: r.columns.length }, 'no rows')))));
  const rowsOf = r => r.more ? 'more than 1,000 rows' : r.rows.length ? count(r.rows.length, 'row') : 'no rows', tell = (sum, text, tone) => { sum.textContent = text; if (tone) sum.dataset.tone = tone; else delete sum.dataset.tone; };
  const doneText = (r, look) => (r.changed ? `${count(r.changed, 'row')} changed. ` : '') + (r.result ? `${look ? 'The table after it has' : 'You get'} ${rowsOf(r.result)}.${r.result.rows.length > 50 ? ' You see the first 50.' : ''}` : r.changed ? '' : 'It ran. It gives no result.');
  function show(r, sum, box, look) { box.replaceChildren(); if (r.error) return tell(sum, r.error, 'bad'); tell(sum, doneText(r, look)); if (r.result) box.append(sheet(look ? 'After your statement' : 'Result', r.result)); }
  function sql(x, c) {
    const [run, check] = [$('.run', x.e), $('[data-check]', x.e)], sum = $('.tests-sum', x.e), box = $('[data-result]', x.e); let stop = null; const wait = on => [run, check].forEach(b => { if (on) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }), clear = () => { box.replaceChildren(); tell(sum, ''); };
    const { area, keep } = typing(x, c, () => { if (stop) stop(); stop = null; wait(false); clear(); }), start = then => {
      if (stop) return; clear(); if (!area.value.replace(/--.*|[;\s]/g, '')) return tell(sum, 'Write your SQL first.'); wait(true); tell(sum, 'Running…'); stop = IB_sql.run({ setup: c.setup, run: area.value, look: c.look }, r => { stop = null; wait(false); then(r); }); };
    const go = () => start(r => show(r, sum, box, c.look));
    const test = () => start(r => {
      if (r.error) return tell(sum, r.error, 'bad'); const mine = r.result; if (mine && !mine.more && IB_sql.same(mine.rows, c.result, c.ordered)) { show(r, sum, box, c.look); tell(sum, 'Right. This is the result we want.', 'good'); setMark(x.id, 'known'); refresh(); return; }
      wait(true); stop = IB_sql.run({ setup: c.setup, run: c.solution, look: c.look }, good => { stop = null; wait(false); const want = good.result; if (!want) return tell(sum, 'Not yet.', 'bad'); // our own query shows how the right result looks
        tell(sum, 'Not yet. ' + (!mine ? 'Your statement gives no result.' : mine.more || mine.rows.length !== want.rows.length ? `You have ${rowsOf(mine)}. The right result has ${rowsOf(want)}.` : mine.columns.length !== want.columns.length ? `You have ${count(mine.columns.length, 'column')}. The right result has ${count(want.columns.length, 'column')}.` : IB_sql.same(mine.rows, c.result, false) ? 'The rows are right. Their order is not.' : 'Some values are different.'), 'bad');
        box.replaceChildren(...[mine && sheet('Your result', mine), sheet('The right result', want)].filter(Boolean)); });
    });
    run.addEventListener('click', go); check.addEventListener('click', test); area.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); keep(); go(); } });
  }
  function python(x, c) {
    const b = $('[data-copy]', x.e), said = $('[role=status]', b.parentElement);
    b.addEventListener('click', async () => { let ok = true; try { await navigator.clipboard.writeText(c.file); } catch { const t = h('textarea', { style: 'position:fixed;top:0;left:0;opacity:0' }); t.value = c.file; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); b.focus(); } said.textContent = ok ? 'Copied. Paste it into practice.py.' : 'This browser did not copy it. Select the code and copy it yourself.'; });
  }
  function numbers(area) { // the line numbers stand over the left side of the box. They are not part of the text
    const list = h('div', null), side = h('div.lines', { 'aria-hidden': 'true' }, list), box = h('div.editor-box'); area.replaceWith(box); box.append(area, side); let n = 0;
    const move = () => { list.style.transform = `translateY(${-area.scrollTop}px)`; }, size = () => { side.style.height = area.clientHeight + 'px'; };
    const count = () => { const now = area.value.split('\n').length; if (now !== n) { n = now; list.textContent = Array.from({ length: n }, (_, k) => k + 1).join('\n'); box.style.setProperty('--digits', Math.max(2, String(n).length)); } size(); move(); };
    area.addEventListener('input', count); area.addEventListener('scroll', move, { passive: true }); if (window.ResizeObserver) new ResizeObserver(size).observe(area); count(); return count;
  }
  function editor(area) { // Tab makes spaces. Escape and then Tab leaves the box, so a person with only a keyboard is not caught
    let leave = false; const put = t => { if (!document.execCommand('insertText', false, t)) area.setRangeText(t, area.selectionStart, area.selectionEnd, 'end'); }; area.addEventListener('blur', () => { leave = false; });
    area.addEventListener('keydown', e => {
      if (e.key === 'Escape') { leave = true; return; }
      if (e.key === 'Tab' && !leave && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); put('  '); }
      else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.isComposing) { const before = area.value.slice(0, area.selectionStart), line = before.slice(before.lastIndexOf('\n') + 1), space = line.match(/^\s*/)[0] + (/[{([]\s*$/.test(line) ? '  ' : ''); e.preventDefault(); put('\n' + space); }
      if (e.key !== 'Tab' && e.key !== 'Shift') leave = false;
    });
  }

  // ---------- mock interview ----------
  PAGE.practice = () => {
    const box = $('#practice'), setup = $('#setup'), form = $('.setup'), all = Object.entries(S.q).map(([id, q]) => ({ id, ...q })), say = $('.ask-bar [role=status]', form), found = IB_find.found; let P = null, lost = ''; // P: the interview now { key, turn, ids, i, phase, answers, hits, marks }. lost: why it is not saved any more
    const hash = location.hash.slice(1), old = part('setup'); if (Object.hasOwn(S.topics, hash) || Array.isArray(old.topics)) $$('[name=topic]', form).forEach(c => { c.checked = Object.hasOwn(S.topics, hash) ? c.value === hash : old.topics.includes(c.value); });
    for (const n of ['level', 'number']) { const r = $$(`[name=${n}]`, form).find(r => r.value === String(old[n])); if (r) r.checked = true; }
    const val = n => $(`[name=${n}]:checked`, form).value, chosen = () => { const t = $$('[name=topic]:checked', form).map(c => c.value), weak = $('[name=weak]', form).checked; return all.filter(q => t.includes(q.t) && (!val('level') || q.l === +val('level')) && (!weak || markOf(q.id) === 'again')); };
    const jobs = $$('[data-job]', form), topics = () => $$('[name=topic]:checked', form).map(c => c.value).join(' '); jobs.forEach(b => b.addEventListener('click', () => { const t = b.dataset.job.split(' '); $$('[name=topic]', form).forEach(c => { c.checked = t.includes(c.value); }); tell(); }));
    const tell = () => { jobs.forEach(b => b.setAttribute('aria-pressed', b.dataset.job === topics())); $('#weak-only').hidden = !all.some(q => markOf(q.id) === 'again'); if ($('#weak-only').hidden) $('[name=weak]', form).checked = false; const n = chosen().length; say.textContent = !$$('[name=topic]:checked', form).length ? 'Choose at least one topic.' : n ? `${count(n, 'question')} ${n === 1 ? 'fits' : 'fit'} your choice.` : 'No question fits. Choose another level or topic.'; };
    form.addEventListener('change', tell); form.addEventListener('submit', e => { e.preventDefault(); const c = chosen(); if (!c.length) { tell(); $('[name=topic]', form).focus(); return; } save(m => { m.setup = { topics: $$('[name=topic]:checked', form).map(x => x.value), level: val('level'), number: val('number') }; }); const ids = pick(c, +val('number')), old = open(); if (old) askFirst(old, ids); else begin(ids); });
    // A new interview takes the place of the old one, so ask before that
    function askFirst(old, ids) {
      const shut = () => { box.remove(); $('[type=submit]', form).focus(); }, t = h('h2', { id: 'ask-first', tabindex: -1 }, 'You have an interview that is not finished'), box = h('section.notice', { 'aria-labelledby': 'ask-first', onkeydown: e => { if (e.key === 'Escape') shut(); } }, t, h('p', null, `You are at question ${old.i + 1} of ${old.ids.length}. A new interview deletes it. Your progress on the questions stays.`),
        h('div.ask-bar', null, h('button.btn.btn-main', { type: 'button', onclick: () => { P = open() || old; draw(); } }, 'Go on with the old one'), h('button.btn', { type: 'button', onclick: () => begin(ids) }, 'Start a new one'), h('button.btn', { type: 'button', onclick: shut }, 'Cancel'))); $$('.notice', setup).forEach(e => e.remove()); form.after(box); t.focus(); box.scrollIntoView({ block: 'nearest' });
    }
    const mix = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
    // First the questions that the person does not know yet, then the others. In the interview they go from basic to hard, as in real life.
    const pick = (l, n) => { const g = mix([...l]).sort((a, b) => (markOf(a.id) === 'known') - (markOf(b.id) === 'known')); return g.slice(0, n).sort((a, b) => a.l - b.l).map(q => q.id); };
    // Two tabs can have an interview at the same time. Each interview has a key, and each save counts one turn.
    // When the saved one has another key or turn, a different tab was here: then this tab says so and does not write over it.
    const mine = s => s && s.key === P.key && (s.turn || 0) === (P.turn || 0), valid = s => s && Array.isArray(s.ids) && s.ids.length && s.ids.every(id => Object.hasOwn(S.q, id)) && [s.answers, s.hits, s.marks].every(x => x && typeof x === 'object');
    const open = () => { const s = read().session; return valid(s) && Number.isInteger(s.i) && s.ids[s.i] && ['ask', 'check'].includes(s.phase) && (s.phase === 'ask' || Array.isArray(s.hits[s.ids[s.i]])) ? s : null; };
    const another = m => { const s = m.session, r = m.result; if (lost || !canSave) return; if (s && !mine(s)) lost = s.key === P.key ? 'This interview is also open in another tab, and that tab is further. Close this tab and go on there. What you write here is not saved.' : 'You started another interview in a different tab. You can finish this one here, but it is not saved any more. Your progress on the questions is still saved.'; else if (!s && r && r.key === P.key && P.phase !== 'result') lost = 'You finished this interview in another tab. What you write here is not saved.'; };
    const warn = () => { if (lost && P && !$('.notice', box)) $('h1', box).after(h('p.notice', { role: 'alert' }, lost)); };
    function keep(first) { save(m => { if (!first) another(m); if (P.phase === 'result') { if (mine(m.session)) delete m.session; m.result = P; } else if (!lost) { P.turn = (P.turn || 0) + 1; delete m.result; m.session = P; } }); warn(); }
    const begin = ids => { lost = ''; P = { key: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), turn: 0, ids, i: 0, phase: 'ask', answers: {}, hits: {}, marks: {} }; keep(true); draw(); };
    const home = () => { save(m => { if (mine(m.session)) delete m.session; delete m.result; }); history.replaceState(null, ''); P = null; lost = ''; box.hidden = true; box.replaceChildren(); setup.hidden = false; unfinished(); tell(); scrollTo(0, 0); $('h1', setup).tabIndex = -1; $('h1', setup).style.outline = '0'; $('h1', setup).focus(); };
    const line = () => h('div.count-line', null, h('p', null, `Question ${P.i + 1} of ${P.ids.length}`), P.ids.map((id, k) => h('span.mark', { 'data-mark': P.marks[id], 'aria-current': k === P.i ? 'step' : null })));
    const title = (text, more) => h('h2.q-title', { tabindex: -1, style: 'outline:0', ...more }, ...rich(text));
    function put(focus, ...kids) { $$('.board', box).forEach(b => b.board && b.board.destroy()); $$('.notice', setup).forEach(e => e.remove()); setup.hidden = true; box.hidden = false; box.replaceChildren(h('h1.sr', null, 'Mock interview'), ...kids.filter(Boolean)); warn(); if (!focus) return; scrollTo({ top: 0, behavior: 'instant' }); focus.focus({ preventScroll: true }); }
    const draw = () => ({ ask, check, result })[P.phase]();

    let late = () => {}; addEventListener('pagehide', () => late()); // saves the last words when the page closes
    function ask() {
      const id = P.ids[P.i], q = S.q[id], area = h('textarea.answer', { id: 'answer', placeholder: 'Write it as you would say it.', 'aria-labelledby': 'ask-title answer-label' }), msg = h('p', { role: 'status' }, 'Ctrl and Enter also checks.'), t = title(q.q, { id: 'ask-title' }); area.value = P.answers[id] || '';
      const check = empty => { P.answers[id] = area.value.trim(); if (!P.answers[id] && !empty) { msg.textContent = 'Write something first, or press “I do not know”.'; area.focus(); return; } if (empty) P.answers[id] = area.value.trim(); P.hits[id] = q.points.map(p => found(p[1], P.answers[id])); P.phase = 'check'; keep(); draw(); };
      let timer = 0; area.addEventListener('input', () => { P.answers[id] = area.value; clearTimeout(timer); timer = setTimeout(() => { timer = 0; if (P && P.phase === 'ask') keep(); }, 400); late = () => { if (timer && P && P.phase === 'ask') keep(); clearTimeout(timer); timer = 0; }; }); area.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); } });
      put(matchMedia('(pointer: coarse)').matches ? t : area, line(), h('section.ask', null, t, h('p.q-meta', null, h('span.q-level', { 'data-level': q.l }, LEVEL[q.l]), h('span', null, S.topics[q.t])), h('label.answer-label', { for: 'answer', id: 'answer-label' }, 'Your answer'), area,
        h('div.ask-bar', null, h('button.btn.btn-main', { type: 'button', onclick: () => check() }, 'Check my answer'), h('button.btn', { type: 'button', onclick: () => check(true) }, 'I do not know'), msg, h('button.btn', { type: 'button', style: 'margin-left:auto', onclick: stop }, 'Stop'))));
    }
    const stop = () => { if (Object.keys(P.marks).length) { P.asked = P.ids.length; P.ids = P.ids.filter(id => P.marks[id]); P.phase = 'result'; keep(); draw(); } else home(); };

    function check() {
      const id = P.ids[P.i], q = S.q[id], hits = P.hits[id], mine = P.answers[id], fig = h('figure.board'), t = title(q.q), count1 = h('span', { role: 'status' }), head = h('h3.marks', null, count1), sum = () => { count1.textContent = `${hits.filter(Boolean).length} of ${count(hits.length, 'mark')}`; };
      const points = q.points.map((p, k) => { const li = h('li'), small = h('small'), b = h('button', { type: 'button', role: 'checkbox', style: 'display:block;width:calc(100% + 34px);margin-left:-34px;padding:0 0 0 34px;min-height:26px;border:0;background:none;text-align:left;font:inherit;color:inherit;position:relative;z-index:1', onclick: () => { hits[k] = hits[k] ? false : 'by hand'; keep(); draw(); sum(); } }, h('span', null, ...rich(p[0])), small);
        const draw = () => { li.toggleAttribute('data-hit', !!hits[k]); b.setAttribute('aria-checked', !!hits[k]); small.textContent = hits[k] === 'by hand' ? 'You ticked this' : hits[k] ? `Found: “${hits[k]}”` : mine ? 'Not found in your answer' : ''; }; draw(); li.append(b); return li; }); sum();
      // The marks decide what comes back later: all marks = known, anything less = practise again. So nobody has to judge a question two times
      const last = P.i === P.ids.length - 1, next = () => { P.marks[id] = hits.every(Boolean) ? 'known' : 'again'; setMark(id, P.marks[id]); if (last) P.phase = 'result'; else { P.i++; P.phase = 'ask'; } keep(); draw(); }, code = q.code && h('pre.code', { tabindex: 0 }, h('code')); if (code) code.firstChild.innerHTML = q.code; // made by build.js, already safe
      put(t, line(), h('section.check', null, t, fig,
        h('div.check-side', null, h('section', null, head, h('ul.q-points', { style: 'margin-top:14px' }, points), h('p', { style: 'margin-top:14px;font-size:.9375rem;color:var(--ink-2)' }, 'One mark for each point. ' + NOTE + ' Is a tick wrong? Press the point to change it.')), h('section', null, h('h3', null, 'Your answer'), h('p.your-answer', { style: 'margin-top:10px' }, mine || 'You did not write an answer.'))),
        h('section.q-part.part-say', null, h('h3', null, 'Right answer'), h('p.q-say', null, ...rich(q.a))), code && h('section.q-part.part-code', q.trap ? null : { style: 'grid-column:1/-1' }, h('h3', null, 'In code'), code), q.trap && h('section.q-part.part-trap', code ? null : { style: 'grid-column:1/-1' }, h('h3', null, 'Common trap'), h('p.q-trap', null, ...rich(q.trap))),
        h('div.q-actions', null, h('button.btn.btn-main.btn-next', { type: 'button', onclick: next }, last ? 'See my marks' : 'Next question'), h('a.btn.push', { href: `${q.t}.html#${id}`, target: '_blank' }, 'Open this question', h('span.sr', null, ' (new tab)')))));
      board(fig, id, { [id]: q.pic }, { title: q.q, auto: true });
    }

    // The result is a marked paper: all marks, then every question with your answer, the right answer and each point
    const NOTE = 'This page only looks for words. It does not understand your answer, so the marks are not exact.';
    const got = (R, id) => S.q[id].points.map((_, k) => !!(R.hits[id] || [])[k]), marksOf = (R, ids) => { const l = ids.flatMap(id => got(R, id)); return [l.filter(Boolean).length, l.length]; }, missed = (R, id) => got(R, id).includes(false);
    const percent = ([n, all]) => n === all ? 100 : n ? Math.min(99, Math.max(1, Math.round(n / all * 100))) : 0; // 100% only for all marks
    const verdict = p => p === 100 ? 'All marks. Try a harder level or another topic.' : p >= 80 ? 'Strong. Only a few points are missing.' : p >= 50 ? 'A good base. Learn the points you missed, then try again.' : p ? 'Many points are missing. Read the right answers, then practise these questions again.' : 'No marks yet. Read the right answers and look at the pictures, then try again.';
    function paper(id, n) {
      const q = S.q[id], hits = got(P, id), sum = hits.filter(Boolean).length, mine = P.answers[id], code = q.code && h('pre.code', { tabindex: 0 }, h('code')); if (code) code.firstChild.innerHTML = q.code; // made by build.js, already safe
      return h('li', null, h('details.paper-q', { 'data-marks': sum === hits.length ? 'all' : sum ? 'some' : 'none', open: sum < hits.length }, h('summary', null, h('span.paper-n', null, String(n + 1)), h('span.paper-t', null, ...rich(q.q)), h('span.paper-m', null, `${sum} of ${count(hits.length, 'mark')}`)),
        h('div.paper-in', null, h('section', null, h('h4', null, 'Your answer'), mine ? h('p.your-answer', null, mine) : h('p.no-answer', null, 'No answer')), h('section', null, h('h4', null, 'Right answer'), h('p', null, ...rich(q.a)), code),
          h('section', null, h('h4', null, 'Points'), h('ul.paper-points', null, q.points.map((p, k) => h('li', { 'data-got': hits[k] ? 'yes' : 'no' }, h('b', null, hits[k] ? 'Got: ' : 'Missed: '), ...rich(p[0]), P.hits[id] && P.hits[id][k] === 'by hand' && h('small', null, ' (you ticked this)'))))),
          h('p.paper-link', null, h('a', { href: `${q.t}.html#${id}`, target: '_blank' }, 'Open the question with its picture', h('span.sr', null, ' (new tab)'))))));
    }
    function result(again) {
      const ids = P.ids, weak = ids.filter(id => missed(P, id)), all = marksOf(P, ids), pc = percent(all), topics = [...new Set(ids.map(id => S.q[id].t))]; if (!again) keep(); history.replaceState({ result: true }, ''); // Back and reload show the result again
      const t = h('h2.paper-total', { tabindex: -1 }, h('span', null, `${all[0]} of ${count(all[1], 'mark')}`), h('span.sr', null, ', '), h('b', null, pc + '%')), items = ids.map(paper), folds = items.map(e => $('details', e));
      const only = h('input', { type: 'checkbox', onchange: () => items.forEach((e, k) => { e.hidden = only.checked && !missed(P, ids[k]); }) }), toggle = h('button.btn', { type: 'button', onclick: () => { const on = !folds.every(d => d.open); folds.forEach(d => { d.open = on; }); name(); } }), name = () => { toggle.textContent = folds.every(d => d.open) ? 'Close all' : 'Open all'; }; folds.forEach(d => d.addEventListener('toggle', name)); name();
      put(again ? null : t, h('section.result', null, t, h('p.paper-line', null, verdict(pc)), P.asked > ids.length && h('p.paper-note', null, `You answered ${ids.length} of ${P.asked} questions.`), h('p.paper-note', null, NOTE),
        topics.length > 1 && h('ul.paper-topics', { 'aria-label': 'Marks for each topic' }, topics.map(x => { const m = marksOf(P, ids.filter(id => S.q[id].t === x)); return h('li', { style: `--done:${m[0] / m[1]}` }, h('b', null, S.topics[x]), h('span', null, ` ${m[0]} of ${count(m[1], 'mark')}`), h('span.known-line', { 'aria-hidden': 'true' })); })),
        h('div.ask-bar.paper-do', null, weak.length ? h('button.btn.btn-main', { type: 'button', onclick: () => begin(weak) }, weak.length === 1 ? 'Practise this one again' : `Practise these ${weak.length} again`) : null, h('button.btn' + (weak.length ? '' : '.btn-main'), { type: 'button', onclick: home }, 'New interview'), h('button.btn', { type: 'button', onclick: () => window.print() }, 'Print')),
        h('div.paper-head', null, h('h3', null, 'Question by question'), weak.length > 0 && weak.length < ids.length && h('label.chip', null, only, h('span', null, 'Only the ones I missed')), toggle), h('ol.paper', null, items)));
    }
    // On paper everything is open
    let before = null; addEventListener('beforeprint', () => { before = $$('.paper>li', box).map(e => { const d = $('details', e), was = [e, d, e.hidden, d.open]; e.hidden = false; d.open = true; return was; }); }); addEventListener('afterprint', () => { (before || []).forEach(([e, d, hidden, open]) => { e.hidden = hidden; d.open = open; }); before = null; });
    // An interview that was not finished, for example after you closed the browser. Or else the last result
    function unfinished() { const go = $('#go-on'), s = open(), r = s ? null : last(); go.hidden = !s && !r; if (s) { $('p', go).textContent = `You have an interview that is not finished: question ${s.i + 1} of ${s.ids.length}.`; $('button', go).textContent = 'Go on'; $('button', go).onclick = () => { P = open() || s; draw(); }; }
      else if (r) { $('p', go).textContent = `Your last interview: ${marksOf(r, r.ids)[0]} of ${count(marksOf(r, r.ids)[1], 'mark')}.`; $('button', go).textContent = 'See my paper'; $('button', go).onclick = () => { P = r; result(true); $('.result h2', box).focus(); }; } }
    const last = () => { const r = read().result; return valid(r) && r.ids.every(id => r.marks[id]) ? r : null; };
    unfinished(); tell(); refresh = () => { if (!P) { unfinished(); tell(); } else if (P.phase !== 'result') { another(read()); warn(); } };
    if (last() && (!Object.hasOwn(S.topics, hash) || (history.state && history.state.result)) && !open()) { P = last(); result(true); }
  };

  // ---------- pages with filters ----------
  function filters(rows, one, after) { // rows: { e, text, topic, where }
    const box = $('.filters'), find = $('input[type=search]', box), pick = $('select', box), said = $('[role=status]', box), empty = $('.empty');
    const run = () => { const w = words(find.value), t = pick.value, where = ($('input[type=radio]:checked', box) || {}).value || ''; let n = 0; for (const r of rows) { const ok = (!t || r.topic === t) && (!where || r.where === where) && fits(r.text, w); r.e.hidden = !ok; if (ok) n++; } said.textContent = count(n, one); empty.hidden = n > 0; if (after) after(); };
    box.addEventListener('input', run); box.addEventListener('change', run); run(); return run;
  }
  PAGE.asked = () => filters($$('.asked tbody tr').map(e => ({ e, topic: e.dataset.topic, where: e.dataset.where, text: $$('th,td', e).slice(0, 4).map(c => c.textContent).join(' ').toLowerCase() })), 'question');

  PAGE.pictures = () => {
    const near = new IntersectionObserver(list => list.forEach(x => { if (!x.isIntersecting) return; near.unobserve(x.target); const id = x.target.dataset.pic; board(x.target, id, { [id]: S.q[id].pic }, { title: S.q[id].q, start: 'last' }); }), { rootMargin: '700px 0px' });
    const rows = $$('.wall-grid > article').map(e => { const id = $('.board', e).dataset.pic, q = S.q[id]; return { e, topic: q.t, text: (q.q + ' ' + q.a).toLowerCase() }; }), run = filters(rows, 'picture', () => $$('.wall-topic').forEach(s => { s.hidden = !$('article:not([hidden])', s); }));
    const topic = location.hash.slice(1); if (Object.hasOwn(S.topics, topic)) { $('.filters select').value = topic; run(); } $$('.board').forEach(f => near.observe(f));
  };

  if (PAGE[page]) PAGE[page]();
})();
