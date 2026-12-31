// The board: draws one picture and plays it step by step.
// Use: Board.mount(figure, picture, { title, auto, start }) gives { play, pause, go, destroy }.
// The kinds of picture are described in AGENTS.md, section 6.
(function () {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const TONES = ['now', 'good', 'bad', 'wait', 'off'];
  const EASE = 'cubic-bezier(.2,.8,.2,1)';

  // ---------- small helpers ----------
  function h(name, attrs, ...kids) { // h('ol.flow', { 'aria-label': 'x' }, child, 'text')
    const [tag, ...cls] = name.split('.'), e = document.createElement(tag);
    if (cls.length) e.className = cls.join(' ');
    for (const k in attrs || {}) { const v = attrs[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
    e.append(...kids.flat(9).filter(k => k != null && k !== false)); return e;
  }
  function svg(name, attrs, ...kids) {
    const [tag, ...cls] = name.split('.'), e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (cls.length) e.setAttribute('class', cls.join(' '));
    for (const k in attrs || {}) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    e.append(...kids.flat(9).filter(Boolean)); return e;
  }
  const rich = s => String(s).split(/(`[^`]+`)/).filter(Boolean).map(p => /^`.+`$/.test(p) ? h('code', null, p.slice(1, -1)) : p); // `code` in a text
  const setTone = (e, t) => { if (t) { if (e.getAttribute('data-tone') !== t) e.setAttribute('data-tone', t); } else e.removeAttribute('data-tone'); };
  const flag = (e, name, on) => { if (on) e.setAttribute(name, ''); else e.removeAttribute(name); };
  const move = (e, frames, ms, more) => calm.matches || !e.animate ? null : e.animate(frames, { duration: ms, easing: EASE, ...more });
  const stop = e => e.getAnimations && e.getAnimations().forEach(a => { if (!(window.CSSTransition && a instanceof CSSTransition)) a.cancel(); });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function parseTree(s) { // 'A(B,C(D))' gives { name, kids, up, deep }
    let i = 0; const node = (up, deep) => {
      let n = ''; while (i < s.length && !'(),'.includes(s[i])) n += s[i++];
      const o = { name: n.trim(), kids: [], up, deep };
      if (s[i] === '(') { do { i++; o.kids.push(node(o, deep + 1)); } while (s[i] === ','); i++; }
      return o;
    };
    return node(null, 0);
  }
  const flat = t => [t, ...t.kids.flatMap(flat)];
  const inWords = t => flat(t).filter(x => x.kids.length).map(x => `${x.name} contains ${x.kids.map(k => k.name).join(', ')}.`).join(' ');

  // For tree and nest: the tone of every name at step i. A name that had a tone before is "done".
  function tones(steps, i) {
    const m = {}; for (let k = 0; k < i; k++) for (const t of TONES) if (t !== 'off') for (const n of steps[k][t] || []) m[n] = 'done';
    for (const t of TONES) for (const n of steps[i][t] || []) m[n] = t; return m;
  }
  const tagsAt = (steps, i) => Object.assign({}, ...steps.slice(0, i + 1).map(s => s.tag || {})); // a label stays until a later step changes it. '' takes it away

  const mainTone = s => ['bad', 'good', 'wait', 'now'].find(t => s[t] && s[t].length); // for the step mark in the bar

  // ---------- how wide is a text? ----------
  const ruler = document.createElement('canvas').getContext('2d');
  const wide = (text, font) => { ruler.font = font; return ruler.measureText(text).width; };
  const fontOf = e => { const c = getComputedStyle(e); return `${c.fontStyle} ${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; };
  const innerWidth = e => { const c = getComputedStyle(e); return e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); };
  // The width of the longest word in an element: a box that is narrower breaks a word
  const wordWidth = (e, camel) => Math.ceil(Math.max(0, ...e.textContent.split(camel ? /[\s\u200b]+|(?<=-)|(?<=[a-z])(?=[A-Z])/ : /[\s\u200b]+|(?<=-)/).map(w => wide(w, fontOf(e))))) + 1;

  // ---------- the kinds ----------
  const KIND = {};

  KIND.flow = (stage, pic) => {
    const last = pic.boxes.length - 1, D = ['M2 10H42', 'M34 3l8 7-8 7'];
    const items = pic.boxes.map(([title, small], k) => h('li.flow-box', null, h('b', null, ...rich(title)), small && h('small', null, ...rich(small)),
      k < last && svg('svg.flow-arrow', { viewBox: '0 0 44 20', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, svg('path', { d: D.join('') }), D.map(d => svg('path.ink', { d, pathLength: 1 })))));
    const ol = h('ol.flow', { 'data-loop': pic.loop ? 'off' : null }, items), at = pic.steps.map(s => [].concat(s.at)); stage.append(ol);
    return {
      tone: i => pic.steps[i].tone || 'now',
      layout() { // no word breaks inside a box: first the boxes share the width in another way, then they get less space inside
        const set = (col, pad) => { ol.style.gridAutoColumns = col; items.forEach(li => { li.style.overflowWrap = col ? 'break-word' : ''; li.style.paddingInline = pad; }); };
        const word = items.map(li => Math.max(...[...li.querySelectorAll('b,small')].map(e => wordWidth(e)))), ok = () => items.every((li, k) => word[k] <= innerWidth(li)) && ol.scrollWidth <= ol.clientWidth + 1;
        set('', ''); if (ok()) return; for (const pad of ['', '7px', '6px', '4px']) { set('minmax(min-content,1fr)', pad); if (ok()) return; }
      },
      show(i) {
        const seen = {}; let looped = false; // a box that has passed keeps "good", "bad" or "off", because the last step must tell the whole story
        for (let k = 0; k <= i; k++) { const low = Math.min(...at[k]), t = pic.steps[k].tone; if (k && low < Math.min(...at[k - 1])) looped = true;
          for (let b = 0; b < low; b++) seen[b] = seen[b] || 'done';
          for (const b of at[k]) seen[b] = k === i ? t || 'now' : ['good', 'bad', 'off'].includes(t) ? t : 'done'; }
        items.forEach((li, b) => { setTone(li, seen[b]); const word = { good: ' (right)', bad: ' (wrong)' }[seen[b]] || ''; let w = li.querySelector('.sr'); if (word && !w) li.append(w = h('span.sr')); if (w) w.textContent = word; if (at[i].includes(b)) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
          if (b < last) flag(li.querySelector('.flow-arrow'), 'data-on', seen[b + 1]); });
        if (pic.loop) ol.dataset.loop = looped || i === pic.steps.length - 1 ? 'on' : 'off';
      },
    };
  };

  // choose: a flow chart with yes and no. Every question has one way out to a result, and one way down to the next question.
  // way: the answers from the top, for example ['no', 'yes']. 'all' shows the whole chart.
  KIND.choose = (stage, pic) => {
    const node = (cls, [title, small]) => h('div.' + cls, null, h('b', null, ...rich(title)), small && h('small', null, ...rich(small))), other = x => /^yes$/i.test(x) ? 'no' : 'yes', cap = x => x[0].toUpperCase() + x.slice(1);
    const rows = pic.asks.map(([ask, out, title, small]) => ({ out, ask: node('choose-ask', [ask]), side: h('span.choose-side', null, h('span', null, cap(out))), end: node('choose-end', [title, small]), down: h('span.choose-down', null, h('span', null, cap(other(out)))) }));
    const last = node('choose-end', pic.last), ends = [...rows.map(r => r.end), last]; stage.append(h('ol.choose', null, rows.map(r => h('li.choose-row', null, r.ask, r.side, r.end, r.down)), h('li.choose-row.choose-last', null, last)));
    return {
      tone: i => pic.steps[i].tone || 'now',
      show(i) {
        const seen = new Map(), lines = new Set(), walk = (way, tone, now) => { let r = 0; const mark = (e, t) => { if (seen.get(e) !== 'good' || t !== 'done') seen.set(e, t); };
          for (const answer of way) { const row = rows[r]; mark(row.ask, 'done'); if (answer === row.out) { lines.add(row.side); mark(row.end, now ? tone || 'good' : 'done'); return; } lines.add(row.down); r++; }
          mark(r < rows.length ? rows[r].ask : last, now ? tone || 'now' : 'done'); };
        const s = pic.steps[i]; if (s.way === 'all') { for (const r of rows) { seen.set(r.ask, 'done'); lines.add(r.side).add(r.down); } for (const e of ends) seen.set(e, 'good'); }
        else walk(s.way, s.tone, true); // one way at a time: the other ways are grey again
        for (const e of [...rows.map(r => r.ask), ...ends]) { setTone(e, seen.get(e)); if (s.way !== 'all' && ['now', 'good', 'bad'].includes(seen.get(e))) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); } for (const r of rows) for (const e of [r.side, r.down]) flag(e, 'data-on', lines.has(e));
      },
    };
  };

  const isCode = s => /[(){}<>:=_\-@[\]]|\.\w|[a-z][A-Z]|^[a-z]/.test(s); // names from code get the code letters
  KIND.compare = (stage, pic) => {
    const cell = v => /^(yes|no)$/i.test(v) ? h('td.' + v.toLowerCase(), { role: 'cell' }, v[0].toUpperCase() + v.slice(1).toLowerCase()) : h('td', { role: 'cell' }, ...rich(v));
    const rows = pic.rows.map(r => h('tr', { role: 'row' }, h('th', { scope: 'row', role: 'rowheader' }, ...rich(r[0])), r.slice(1).map(cell)));
    const head = h('tr', { role: 'row' }, h('th', { role: 'cell' }), pic.heads.map(x => h('th', { scope: 'col', role: 'columnheader', 'data-plain': !isCode(x) }, ...rich(x)))), table = h('table.cmp', { role: 'table' }, h('thead', { role: 'rowgroup' }, head), h('tbody', { role: 'rowgroup' }, rows)); stage.append(table);
    const parts = [table, ...table.querySelectorAll('thead,tbody,tr,th,td')], css = (list, style) => list.forEach(e => Object.assign(e.style, style)), text = e => !e.matches('.yes,.no');
    return {
      show(i) { rows.forEach((r, k) => flag(r, 'data-on', k <= i)); },
      // No word breaks in a cell. First the columns get other widths, then the name of a row stands above its cells, then the letters get smaller.
      layout() {
        parts.forEach(e => e.removeAttribute('style')); table.querySelectorAll('wbr').forEach(e => { const p = e.parentNode; e.remove(); p.normalize(); }); const W = innerWidth(stage), cells = parts.filter(e => /^T[HD]$/.test(e.tagName) && e.textContent && text(e)), ok = () => table.offsetWidth <= W + 1 && cells.every(e => !e.offsetWidth || wordWidth(e) <= innerWidth(e) + 1);
        if (getComputedStyle(table).display !== 'table') css([...head.children].slice(1), { height: 'auto', borderBottom: 0 }); // names of columns can have two or three lines
        if (ok()) return; css([table], { tableLayout: 'auto', overflowWrap: 'normal' }); if (getComputedStyle(table).display === 'table') { css([head.firstChild], { width: 'auto' }); for (const pad of ['', '8px', '5px']) { css(cells.filter(e => e.cellIndex), { paddingInline: pad }); if (ok()) return; } }
        css([table, ...table.querySelectorAll('thead,tbody')], { display: 'block' }); css([head.firstChild], { display: 'none' }); const line = '1.5px solid var(--line-2)';
        css(rows.map(r => r.firstChild), { gridColumn: '1/-1', justifyContent: 'start', padding: '9px 4px 0', minHeight: 0, height: 'auto', display: 'grid', border: 0, textAlign: 'left' });
        const other = [head, ...rows].flatMap(r => [...r.children].slice(1)); css(other, { width: 'auto', height: 'auto', border: 0, padding: '4px', display: 'grid', placeItems: 'center', minHeight: '38px', overflowWrap: 'break-word' });
        let camel = false; for (const [size, last] of [['', false], ['.875rem', false], ['.875rem', true]]) { camel = last;
          css(cells, { fontSize: size }); const need = pic.heads.map((_, c) => Math.max(38, ...[head, ...rows].map(r => r.children[c + 1]).filter(text).map(e => wordWidth(e, camel))) + 9), free = W - need.reduce((a, b) => a + b, 0);
          [head, ...rows].forEach((r, k) => css([r], { display: 'grid', gridTemplateColumns: need.map(x => Math.max(20, x + free / need.length) + 'px').join(' '), borderBottom: k === rows.length ? 0 : k ? line : '2.5px solid var(--ink)' })); if (free >= 0) break; }
        if (camel) for (const e of other.filter(text)) for (const t of [...e.childNodes].filter(t => t.nodeType === 3)) t.replaceWith(...t.data.split(/(?<=[a-z])(?=[A-Z])/).flatMap((x, k) => k ? [h('wbr'), x] : [x])); // long names from code break before a capital letter
      },
    };
  };

  // Finds a place for every name so that names never touch. Wide: a tree from top to bottom. Narrow: a list with steps to the right.
  function placeTree(root, width, nameFont, tagFont, tags) {
    const all = flat(root), H = 42, TAG = 30;
    const tagW = n => tags[n.name] ? wide(tags[n.name], tagFont) + 20 : 0;
    const size = pad => all.forEach(n => { n.w = Math.max(64, Math.ceil(wide(n.name, nameFont)) + pad * 2); n.h = H; n.tw = Math.ceil(tagW(n)); });
    const across = (n, gap) => n.span = Math.max(n.w, n.tw, n.kids.length ? n.kids.reduce((s, k) => s + across(k, gap), 0) + gap * (n.kids.length - 1) : 0);
    for (const [gap, pad] of [[56, 18], [44, 16], [32, 16], [22, 14], [14, 12], [8, 9]]) {
      size(pad); if (across(root, gap) > width - 4) continue;
      const depth = Math.max(...all.map(n => n.deep)), top = []; let y = 12;
      for (let d = 0; d <= depth; d++) { top[d] = y; y += H + (all.some(n => n.deep === d && n.tw) ? TAG : 0) + (d < depth ? 40 : 2); }
      const put = (n, left) => { n.x = left + (n.span - n.w) / 2; n.y = top[n.deep]; n.tx = left + (n.span - n.tw) / 2; n.ty = n.y + H + 1;
        const inner = n.kids.reduce((s, k) => s + k.span, 0) + gap * (n.kids.length - 1); let x = left + (n.span - inner) / 2; for (const k of n.kids) { put(k, x); x += k.span + gap; } };
      put(root, (width - root.span) / 2);
      for (const n of all) if (n.up) { const p = n.up, x1 = p.x + p.w / 2, y1 = p.y + H, x2 = n.x + n.w / 2, y2 = n.y, m = Math.max(17, (y2 - y1) * .55); n.d = `M${x1} ${y1}C${x1} ${y1 + m} ${x2} ${y2 - m} ${x2} ${y2}`; }
      return { height: y, list: false };
    }
    size(14); let y = 12; const step = Math.min(24, (width - Math.max(...all.map(n => n.w))) / Math.max(1, ...all.map(n => n.deep)));
    for (const n of all) { n.x = n.deep * step + 1; n.y = y; const beside = n.x + n.w + 16 + n.tw <= width; n.tx = beside ? n.x + n.w + 16 : Math.min(n.x + 14, width - n.tw); n.ty = beside ? y + 9 : y + H + 4; y += H + (n.tw && !beside ? TAG + 2 : 0) + 12; }
    const free = (width - Math.max(...all.map(n => n.tw ? Math.max(n.x + n.w, n.tx + n.tw) : n.x + n.w)) - 4) / 2; if (free > 0) for (const n of all) { n.x += free; n.tx += free; } // in the middle
    for (const n of all) if (n.up) { const x1 = n.up.x + step / 2, y1 = n.up.y + H, y2 = n.y + H / 2; n.d = `M${x1} ${y1}V${y2 - 10}q0 10 10 10H${n.x}`; }
    return { height: y - 8, list: true };
  }

  function drawTree(stage, tree, tags) {
    const root = parseTree(tree), all = flat(root), box = svg('svg.tree', { role: 'img', 'aria-label': 'Tree. ' + inWords(root) });
    const edges = svg('g.edges'), dots = svg('g.dots'), nodes = svg('g.nodes');
    for (const n of all) {
      if (n.up) { n.edge = svg('path.edge', { fill: 'none' }); edges.append(n.edge); }
      n.rect = svg('rect', { rx: 8 }); n.text = svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' }); n.text.textContent = n.name;
      n.badge = svg('g.badge', null, svg('circle', { r: 11 }), svg('path.b-yes', { d: 'M-4.5 0.5l3 3 6-7' }), svg('path.b-no', { d: 'M-3.5-3.5l7 7M3.5-3.5l-7 7' }), svg('path.b-wait', { d: 'M0-5v5l3 2' })); n.g = svg('g.node', null, n.rect, n.text, n.badge);
      nodes.append(n.g);
      if (tags[n.name]) { n.tagText = svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' }); n.tagRect = svg('rect', { rx: 5, height: 24 }); n.tag = svg('g.tag', { style: 'opacity:0' }, n.tagRect, n.tagText); nodes.append(n.tag); }
    }
    box.append(edges, dots, nodes); stage.append(box);
    return {
      all, box, dots,
      layout() {
        const w = Math.max(200, Math.floor(innerWidth(stage)));
        const tagSample = all.find(n => n.tag), r = placeTree(root, w, fontOf(all[0].text), tagSample ? fontOf(tagSample.tagText) : '12px sans-serif', tags);
        box.setAttribute('viewBox', `0 0 ${w} ${r.height}`); box.setAttribute('width', w); box.setAttribute('height', r.height); flag(box, 'data-list', r.list);
        for (const n of all) {
          for (const [k, v] of Object.entries({ x: n.x, y: n.y, width: n.w, height: n.h })) n.rect.setAttribute(k, v);
          n.badge.setAttribute('transform', `translate(${Math.min(n.x + n.w - 2, w - 11)} ${n.y + 1})`); n.text.setAttribute('x', n.x + n.w / 2); n.text.setAttribute('y', n.y + n.h / 2 + 1); if (n.edge) n.edge.setAttribute('d', n.d);
          if (n.tag) { n.tagRect.setAttribute('x', n.tx); n.tagRect.setAttribute('y', n.ty); n.tagRect.setAttribute('width', n.tw); n.tagText.setAttribute('x', n.tx + n.tw / 2); n.tagText.setAttribute('y', n.ty + 12.5); }
        }
      },
      tag(n, text, fresh) { if (!n.tag) return; if (text) n.tagText.textContent = text; const was = n.tag.style.opacity === '1'; n.tag.style.opacity = text ? 1 : 0; if (text && fresh && !was) move(n.tag, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], 260); },
      run(edge, tone, up, ms) { // a dot runs along a line from parent to child, or up
        if (calm.matches) return; const len = edge.getTotalLength(), dot = svg('circle.tree-dot', { r: 6, 'data-tone': tone, style: 'fill:var(--t-line)' }); dots.append(dot); const t0 = performance.now();
        const frame = t => { const p = clamp((t - t0) / ms, 0, 1), at = edge.getPointAtLength(len * (up ? 1 - p : p)); dot.setAttribute('cx', at.x); dot.setAttribute('cy', at.y); if (p < 1 && dot.isConnected) requestAnimationFrame(frame); else dot.remove(); }; frame(t0);
      },
    };
  }

  KIND.tree = (stage, pic) => {
    const longest = {}; for (const s of pic.steps) for (const [n, v] of Object.entries(s.tag || {})) if (v.length > (longest[n] || '').length) longest[n] = v;
    const T = drawTree(stage, pic.tree, longest); let before = {};
    return {
      layout: T.layout, tone: i => mainTone(pic.steps[i]),
      show(i, { instant, back }) {
        const now = tones(pic.steps, i), tag = tagsAt(pic.steps, i), live = t => t && t !== 'off' && t !== 'done'; T.dots.replaceChildren();
        for (const n of T.all) {
          setTone(n.g, now[n.name]); T.tag(n, tag[n.name], !instant);
          if (n.edge) { const a = now[n.up.name], b = now[n.name]; setTone(n.edge, a === 'off' || b === 'off' ? 'off' : a && b ? (live(b) ? b : live(a) ? a : 'done') : '');
            if (!instant && !back) { if (live(b) && !live(before[n.name]) && before[n.up.name] && before[n.up.name] !== 'off') T.run(n.edge, b, false, 420); else if (live(a) && !live(before[n.up.name]) && live(before[n.name])) T.run(n.edge, a, true, 420); } }
        }
        before = now;
      },
    };
  };

  KIND.nest = (stage, pic) => {
    const root = parseTree(pic.tree), all = flat(root), hasTag = {}; for (const s of pic.steps) for (const n in s.tag || {}) hasTag[n] = true;
    const make = n => { n.tag = hasTag[n.name] && h('span.nest-tag', { hidden: true }); return n.el = h('div.nest', { style: `--deep:${n.deep}` }, h('span.nest-name', null, n.name), n.tag, h('div.nest-in', null, n.kids.map(make))); };
    stage.append(make(root));
    return { tone: i => mainTone(pic.steps[i]), show(i, { instant }) { const now = tones(pic.steps, i), tag = tagsAt(pic.steps, i);
      for (const n of all) { setTone(n.el, now[n.name]); if (!n.tag) continue; const was = n.tag.textContent, is = tag[n.name] || ''; n.tag.textContent = is; n.tag.hidden = !is; if (is && was !== is && !instant) move(n.tag, [{ opacity: 0, transform: 'translateX(-8px)' }, { opacity: 1, transform: 'none' }], 260); } } };
  };

  // Long names from code may break after a sign: "user.name" after the dot. Normal words never break.
  const pieces = s => s.split(/\s+/).filter(Boolean).map(w => w.split(/(?<=[.,(=/_:|>-])(?=[^\s).,;:'"\]}=>])/));
  // The smallest width at which a text needs at most `max` lines and no word breaks
  function widthFor(text, font, max) {
    const gap = wide(' ', font), parts = pieces(text).flatMap(w => w.map((x, k) => [wide(x, font), k ? 0 : gap])), least = Math.max(...parts.map(p => p[0])), all = wide(text, font);
    for (let w = least; w < all; w += 4) { let lines = 1, x = 0; for (const [a, b] of parts) { if (x && x + b + a > w) { lines++; x = a; } else x += (x ? b : 0) + a; } if (lines <= max) return w; } return all;
  }
  const breakable = s => s.split(/(?<=[.,(=/_:|>-])(?=[^\s).,;:'"\]}=>])/).flatMap((x, k) => k ? [h('wbr'), x] : [x]);

  // A line of code. When the line is too long for the board, it goes on in the next row, a little to the right.
  function codeLine(html) {
    const t = h('span'), line = h('span.ln', null, t); t.innerHTML = html; const s = t.textContent, cuts = []; let at = 0, m; const good = /(?<=[(,{[=&|?:/>])(?<!['"`]\/)(?=[^\s)\]},;=>&|/])|(?<=[\w)\]])(?=\??\.[a-z_])/gi;
    while ((m = good.exec(s))) { if (m.index) cuts.push(m.index); good.lastIndex = m.index + 1; }
    const walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) { const from = at, here = cuts.filter(c => c >= from && c < from + n.length); at += n.length; for (const c of here.reverse()) (c === from ? n : n.splitText(c - from)).before(h('wbr')); }
    line.deep = s.length - s.trimStart().length; return line;
  }
  const wrapCode = (pre, on) => pre.querySelectorAll('.ln').forEach(l => { const in_ = l.deep + 2 + 'ch';
    Object.assign(l.style, on ? { width: 'auto', fontSize: '.875rem' } : { width: '', fontSize: '' }); Object.assign(l.firstChild.style, on ? { display: 'inline-block', verticalAlign: 'top', width: 'calc(100% - 2.4em)', boxSizing: 'border-box', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', paddingLeft: in_, textIndent: '-' + in_ } : { display: '', width: '', whiteSpace: '', paddingLeft: '', textIndent: '' }); });

  KIND.lanes = (stage, pic) => {
    let lines = [];
    if (pic.code) { lines = (pic.lines || pic.code.split('\n').map(esc)).map(x => codeLine(x || ' ')); stage.append(h('pre.lane-code', { tabindex: 0, role: 'region', 'aria-label': 'Code' }, lines)); }
    const uls = pic.lanes.map(x => h('ul', { 'aria-label': x })), box = h('div.lanes', { 'data-cols': pic.lanes.length, style: `--rows:${Math.max(1, ...pic.steps.flatMap(x => x.put.map(c => c.length)))}` }, pic.lanes.map((x, k) => h('div.lane', null, h('p.lane-name', null, breakable(x)), uls[k])));
    stage.append(box);
    let have = new Map(); // key -> { el, lane }
    const read = i => { const n = {}; return pic.steps[i].put.map(col => col.map(raw => { const tone = raw[0] === '+' ? 'good' : raw[0] === '!' ? 'bad' : '', text = tone ? raw.slice(1).trim() : raw; n[text] = (n[text] || 0) + 1; return { key: text + '#' + n[text], text, tone }; })); };
    // Chooses the columns by the width of the words: first beside the code, then under the code, then in fewer columns.
    function arrange() {
      const n = pic.lanes.length, W = innerWidth(stage), pad = W < 520 ? 9 : 14, probe = h('li.token', { 'data-tone': 'good' }, 'x'); uls[0].append(probe); const font = fontOf(probe), side = probe.offsetWidth - innerWidth(probe) + 3, mark = getComputedStyle(probe, '::before').position === 'absolute' ? 0 : 24; probe.remove();
      const needs = max => pic.lanes.map((name, c) => Math.max(widthFor(name, fontOf(uls[c].previousSibling), 2) + 2, ...pic.steps.flatMap(st => st.put[c]).map(raw => { const tone = /^[+!]/.test(raw); return widthFor(tone ? raw.slice(1).trim() : raw, font, max) + side + (tone ? mark : 0); })));
      const plan = (need, w, cols) => { const at = Array.from({ length: cols }, (_, k) => Math.max(...need.filter((_, c) => c % cols === k)) + pad * (cols === 1 ? 0 : k && k < cols - 1 ? 2 : 1)); return at.reduce((a, b) => a + b, 0) <= w && at; };
      const pre = stage.querySelector('.lane-code'); let codeW = 0; if (pre) { wrapCode(pre, false); pre.style.width = 'max-content'; codeW = Math.max(pre.offsetWidth + 6, Math.min(W * .3, 300)); pre.style.width = ''; }
      const small = W - 32 - codeW, tries = []; if (pre && W >= 590 && codeW < W * .6) { tries.push([small, n, true]); if (n === 4) tries.push([small, 2, true]); } tries.push([W, n]); if (n > 2) tries.push([W, 2]);
      const two = needs(2), three = needs(3); let at, use; for (const [need, list] of [[two, tries], [three, tries]]) { for (use of list) if ((at = plan(need, use[0], use[1]))) break; if (at) break; } if (!at) { use = [W, 1]; at = [0]; } const cols = use[1];
      if (pic.code) stage.style.gridTemplateColumns = use[2] ? `${Math.ceil(codeW)}px minmax(0,1fr)` : 'minmax(0,1fr)'; box.style.gridTemplateColumns = at.map(x => `minmax(${Math.ceil(x)}px,1fr)`).join(' '); box.dataset.across = cols;
      if (pre && pre.scrollWidth > pre.clientWidth + 1) wrapCode(pre, true);
      uls.forEach((u, c) => { const k = c % cols; Object.assign(u.parentNode.style, { paddingLeft: k ? pad + 'px' : 0, paddingRight: k < cols - 1 ? pad + 'px' : 0, borderLeft: k ? '' : 0 }); if (k) u.parentNode.style.borderLeft = '1.5px solid var(--line-2)'; });
    }
    return {
      layout(each) { arrange(); uls.forEach(u => { u.style.minHeight = ''; }); const top = uls.map(() => 0); each(() => uls.forEach((u, k) => { top[k] = Math.max(top[k], u.offsetHeight); })); uls.forEach((u, k) => { u.style.minHeight = top[k] + 'px'; }); },
      show(i, { instant }) {
        const from = new Map(), next = new Map(), cols = read(i), view = box.getBoundingClientRect();
        if (!instant) for (const [k, v] of have) from.set(k, v.el.getBoundingClientRect());
        for (const v of have.values()) { stop(v.el); v.el.removeAttribute('data-new'); } box.querySelectorAll('.token-gone').forEach(e => e.remove());
        cols.forEach((col, c) => { const els = col.map(t => { const old = have.get(t.key), el = old ? old.el : h('li.token', { style: 'overflow-wrap:break-word' }, h('span', { style: 'min-width:0' }, breakable(t.text))); next.set(t.key, { el, lane: c }); setTone(el, t.tone || (i && (!old || old.lane !== c) ? 'now' : '')); const word = { good: ' (right)', bad: ' (wrong)' }[t.tone] || ''; let w = el.querySelector('.sr'); if (word && !w) el.append(w = h('span.sr')); if (w) w.textContent = word; return el; });
          els.forEach((el, k) => { if (uls[c].children[k] !== el) uls[c].insertBefore(el, uls[c].children[k] || null); }); while (uls[c].children.length > els.length) uls[c].lastChild.remove(); flag(uls[c], 'data-empty', !els.length); });
        if (!instant) {
          for (const [k, { el }] of next) { const a = from.get(k);
            flag(el, 'data-new', !a); if (!a) continue;
            const b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (Math.abs(dx) + Math.abs(dy) < 1) continue;
            el.style.zIndex = 5; el.style.position = 'relative'; const m = move(el, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], 520, { easing: 'cubic-bezier(.45,.05,.2,1)' }), end = () => { el.style.zIndex = ''; }; if (m) { m.onfinish = end; m.oncancel = end; } else end(); }
          for (const [k, v] of have) if (!next.has(k) && !calm.matches) { const a = from.get(k), g = v.el.cloneNode(true); g.classList.add('token-gone'); g.setAttribute('aria-hidden', 'true'); Object.assign(g.style, { position: 'absolute', left: a.left - view.left + 'px', top: a.top - view.top + 'px', width: a.width + 'px', margin: 0, listStyle: 'none', pointerEvents: 'none' });
            box.style.position = 'relative'; box.append(g); const m = move(g, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.8)' }], 260, { fill: 'forwards' }); if (m) m.onfinish = () => g.remove(); else g.remove(); }
        }
        have = next; const on = [].concat(pic.steps[i].line ?? []); lines.forEach((l, k) => { flag(l, 'data-on', on.includes(k + 1)); });
      },
    };
  };
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  // style.css moves the time: it changes --at from 0 to 1 in a straight line, and the bars follow it.
  KIND.time = (stage, pic) => {
    const bars = [], part = v => v / pic.end, num = v => String(Math.round(v * 1e4) / 1e4), rows = pic.rows.map(r => {
      const ends = [], track = h('div.time-track'); // bars that lie over each other get their own lane
      for (const [a, b, label, tone] of r.bars) { let lane = ends.findIndex(e => e <= a); if (lane < 0) lane = ends.length; ends[lane] = b;
        const text = h('span', null, ...rich(label || '')), el = h('span.time-bar', { 'aria-hidden': 'true', 'data-tone': tone || 'now', style: `--from:${num(part(a))};--to:${num(part(b))};--lane:${lane}` }, text); bars.push({ a, b, el, text, lane, track }); track.append(el); }
      track.style.setProperty('--lanes', Math.max(1, ends.length)); const plain = String(r.name).replace(/`/g, '');
      return h('div.time-row', null, h('span.time-name', { 'aria-hidden': 'true' }, ...rich(r.name)), track, h('ul.sr', { role: 'list', 'aria-label': plain }, r.bars.map(([a, b, label], k) => h('li', null, `${plain}: ${label ? String(label).replace(/`/g, '') : 'part ' + (k + 1)}, from ${a} to ${b}`)))); // a screen reader gets one list for each row
    });
    const marks = (pic.marks || []).map(([at, text, tone]) => ({ at, el: h('span.time-mark', { 'aria-hidden': 'true', 'data-tone': tone || 'now', style: '--x:' + num(part(at)) }, ...rich(text)) }));
    const box = h('div.time', { style: 'margin-right:7px;overflow:visible' }, rows, marks.map(m => m.el), pic.marks && pic.marks.length && h('ul.sr', { role: 'list', 'aria-label': 'Marked on the time line' }, pic.marks.map(([at, t]) => h('li', null, `${String(t).replace(/`/g, '')}, at ${at}`))), h('span.time-head', { 'aria-hidden': 'true' })); stage.append(box);
    return {
      layout() {
        box.style.paddingTop = ''; box.style.removeProperty('--name'); const names = rows.map(r => r.firstChild), first = rows[0].children[1], need = Math.max(...names.map(e => wordWidth(e))) + 18; if (first.offsetLeft > names[0].offsetLeft + 20 && need > first.offsetLeft - names[0].offsetLeft) box.style.setProperty('--name', Math.min(need, innerWidth(stage) * .4) + 'px');
        const width = first.clientWidth;
        const texts = [], notes = new Map(); // a text that is wider than its bar stands beside the bar. Without room there, it stands under the row
        for (const b of bars) { if (b.out) { b.out.remove(); b.out = null; } b.text.hidden = false; b.el.style.paddingInline = ''; b.el.style.justifyContent = ''; b.track.style.marginBottom = ''; }
        for (const b of bars) {
          const font = fontOf(b.text), need = wide(b.text.textContent, font), box = part(b.b - b.a) * width, st = getComputedStyle(b.el), pad = parseFloat(st.paddingLeft) + parseFloat(st.paddingRight) + 5; if (!need || need + pad <= box) continue;
          if (need + 9 <= box) { b.el.style.paddingInline = '2px'; b.el.style.justifyContent = 'center'; continue; }
          const mine = [...bars, ...texts].filter(o => o.track === b.track && o.lane === b.lane), next = Math.min(pic.end, ...mine.filter(o => o.a >= b.b).map(o => o.a)), prev = Math.max(0, ...mine.filter(o => o.b <= b.a).map(o => o.b)), right = part(next - b.b) * width >= need + 12, left = part(b.a - prev) * width >= need + 12, base = 'position:absolute;z-index:2;padding-inline:2px;margin-inline:-2px;white-space:nowrap;font-size:.9375rem;font-weight:650;line-height:20px;';
          b.text.hidden = true; if (right || left) { const room = (need + 12) / width * pic.end; texts.push(right ? { track: b.track, lane: b.lane, a: b.b, b: b.b + room } : { track: b.track, lane: b.lane, a: b.a - room, b: b.a }); b.out = h('span.time-out', { 'aria-hidden': 'true', style: base + `top:calc(${b.lane}*40px + 13px);opacity:clamp(0,(var(--at) - ${num(part(b.b))})*999 + 1,1);${right ? `left:calc(${part(b.b) * 100}% + 7px)` : `right:calc(${(1 - part(b.a)) * 100}% + 7px)`}` }, b.text.textContent); }
          else { const rows = notes.get(b.track) || [], mid = part(b.a + b.b) / 2 * width, x = clamp(mid - need / 2, 0, Math.max(0, width - need - 7)); let row = rows.findIndex(e => e + 9 <= x); if (row < 0) row = rows.length; rows[row] = x + need; notes.set(b.track, rows);
            b.out = h('span.time-out', { 'aria-hidden': 'true', style: base + `background:var(--board);left:${x}px;top:calc(100% + ${3 + row * 21}px);opacity:clamp(0,(var(--at) - ${num(part(b.a))})*999,1)` }, b.text.textContent); }
          b.track.append(b.out); }
        for (const [t, rows] of notes) t.style.marginBottom = rows.length * 21 + 4 + 'px';
        const used = []; // the texts of the marks never cover each other
        for (const m of [...marks].sort((a, b) => a.at - b.at)) { const w = m.el.offsetWidth, x = part(m.at) * (width - w); let row = used.findIndex(e => e + 10 <= x); if (row < 0) row = used.length; used[row] = x + w; m.row = row; }
        if (used.length > 1) box.style.paddingTop = 10 + 24 * used.length + 'px';
        for (const m of marks) { m.el.style.setProperty('--row', used.length - 1 - m.row); m.el.style.setProperty('--drop', '0px'); } const full = box.getBoundingClientRect().bottom - 24; for (const m of marks) m.el.style.setProperty('--drop', Math.max(0, full - m.el.getBoundingClientRect().bottom) + 'px');
      },
      show(i, { instant, back, ms }) { const last = i ? pic.steps[i - 1].at : 0; box.style.setProperty('--time-ms', (instant || calm.matches ? 0 : back ? 300 : clamp(Math.min(ms * .5, 500 + part(pic.steps[i].at - last) * 2400), 500, 2200)) + 'ms'); box.style.setProperty('--at', num(part(pic.steps[i].at))); },
    };
  };

  // Things that stand in a shadow root, so the page style and the picture style never mix. Colours come from --live-* in style.css.
  // The base is close to what a browser does by itself: no box-sizing, no display. So a picture can show the real normal value.
  const LIVE = `:host{display:block}.root{display:flow-root;position:relative;contain:layout;min-width:0;font:var(--live-font,600 16px/1.35 sans-serif);color:var(--live-ink)}
.box{padding:10px 14px;min-width:20px;margin:var(--live-gap,4px);border:2.5px solid var(--live-box-line);border-radius:var(--live-radius,6px);background:var(--live-paper);color:var(--live-box-ink);text-align:center}
.hot{background:var(--live-hot);border-color:var(--live-hot);color:var(--live-hot-ink)}.area{padding:8px;border:2px dashed var(--live-line);border-radius:var(--live-radius,6px)}.note{font-size:.9375em;font-weight:400;color:var(--live-note);margin:8px 0 0}
button,input,select,textarea{font:inherit}.still,.still *,.still *::before,.still *::after{transition:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`;
  function shadow(html, css) {
    const host = h('div.live-host', { style: 'clip-path:inset(-24px -14px -8px)' }), sr = host.attachShadow({ mode: 'open' }), base = h('style'), own = h('style'), root = h('div.root'); base.textContent = LIVE + (css || ''); root.innerHTML = html; sr.append(base, own, root);
    return { host, sr, root, set(cssNow, still) { root.classList.toggle('still', !!still); own.textContent = cssNow; if (still) root.offsetHeight; }, els: () => [...root.querySelectorAll('*')] };
  }
  // Moves elements from their old place to the new place. `change` changes the page between the two.
  function glide(els, change, ms = 420) {
    if (calm.matches) return change(); els.forEach(stop); const a = els.map(e => e.getBoundingClientRect()); change();
    const own = new Map(); els.forEach((e, k) => { const b = e.getBoundingClientRect(); if (!b.width && !b.height || !a[k].width && !a[k].height) return; let dx = a[k].left - b.left, dy = a[k].top - b.top; own.set(e, [dx, dy]); let p = e.parentElement; while (p && !own.has(p)) p = p.parentElement; if (p) { dx -= own.get(p)[0]; dy -= own.get(p)[1]; }
      if (Math.abs(dx) + Math.abs(dy) >= 1) move(e, [{ translate: `${dx}px ${dy}px` }, { translate: '0px 0px' }], ms); });
  }

  KIND.live = (stage, pic, ctx) => {
    const S = shadow(pic.html, pic.css), names = pic.options.map((o, k) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => ctx.go(k) }, ...rich(o.name)));
    stage.append(h('div.live-names', { role: 'group', 'aria-label': 'Choose' }, names), S.host);
    return {
      steps: pic.options,
      layout(each) { S.host.style.minHeight = ''; let top = 0; each(() => { top = Math.max(top, S.root.offsetHeight, S.root.scrollHeight); }); S.host.style.minHeight = Math.min(top, 420) + 'px'; },
      show(i, { instant }) { const on = () => S.set(pic.options[i].css); if (instant) S.set(pic.options[i].css, true); else glide(S.els(), on); names.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); },
    };
  };

  // ---------- the widgets: each has steps that play, and controls for the person ----------
  const WIDGET = {};
  KIND.widget = (stage, pic, ctx) => {
    const area = h('div.widget-stage'), controls = h('div.widget-controls', { role: 'group', 'aria-label': 'Try it yourself' }); stage.append(h('div.widget', { 'data-name': pic.name }, area, controls));
    return WIDGET[pic.name](area, controls, ctx);
  };
  const list = options => options.map(o => Array.isArray(o) ? o : [o, o]);
  function select(label, options, value, change) {
    const e = h('select.field', { style: 'width:100%', onchange: () => change(e.value) }, list(options).map(([v, t]) => h('option', { value: v }, t))); e.value = value;
    return { el: h('label', null, label, h('span.pick', null, e)), set(v) { e.value = v; } };
  }
  let groups = 0;
  function seg(label, options, value, change) { // two or three short choices side by side
    const name = 'seg-' + ++groups, is = list(options).map(([v, t]) => { const i = h('input', { type: 'radio', name, onchange: () => change(v) }); i.checked = v === value; return { v, i, el: h('label', null, i, h('span', null, t)) }; });
    return { el: h('fieldset', null, h('legend', { style: 'font-size:.9375rem;font-weight:600;padding:0;margin-bottom:5px' }, label), h('div.seg', null, is.map(x => x.el))), set(v) { is.forEach(x => { x.i.checked = x.v === v; }); } };
  }
  function slider(label, min, max, step, value, unit, change) {
    const out = h('output', null, value + unit), i = h('input', { type: 'range', min, max, step, value, 'aria-label': label, oninput: () => { out.textContent = i.value + unit; change(+i.value); } });
    return { el: h('label', null, h('span', null, label, ': ', out), i), set(v) { i.value = v; out.textContent = v + unit; } };
  }
  const cssLine = () => h('p.widget-css', { style: 'margin-top:14px;font-size:.9375rem;overflow-wrap:anywhere' }, h('code'));
  // Each declaration stays together, and a name such as flex-direction never breaks
  const setCss = (line, text) => line.firstChild.replaceChildren(...text.split(/(?<=;)\s+/).flatMap((d, k) => { const m = d.match(/^(.*?[\w-]+:)(.*)$/s); return [k ? ' ' : '', h('span.decl', null, m ? [h('span', { style: 'white-space:nowrap' }, m[1]), m[2]] : d)]; }));

  WIDGET.flex = (area, controls, ctx) => {
    const box = h('div.area', { style: 'display:flex;min-width:0;min-height:190px;height:190px;grid-area:2/2' }, ['8px 14px', '18px 14px', '8px 26px'].map((pad, k) => h('div.box', { style: `padding:${pad}` }, String(k + 1))));
    const axis = (name, tone) => { const e = h('div', { style: `display:flex;align-items:center;gap:8px;font-size:.9375rem;font-weight:650;white-space:nowrap;color:var(--${tone})` }, h('span', null, name), h('i', { style: 'flex:1;background:currentColor;border-radius:2px' }), h('b', { style: 'line-height:1', 'aria-hidden': 'true' }, '▶'));
      e.place = across => { e.style.gridArea = across ? '1/2' : '2/1'; e.style.writingMode = across ? '' : 'vertical-rl'; e.children[1].style.height = across ? '3px' : 'auto'; e.children[1].style.width = across ? 'auto' : '3px'; e.lastChild.style.rotate = across ? '' : '90deg'; }; return e; };
    const main = axis('main axis: justify-content', 'now'), cross = axis('cross axis: align-items', 'good'), line = cssLine(), s = { dir: 'row', justify: 'flex-start', align: 'stretch', gap: 8 };
    area.append(h('div', { style: 'display:grid;grid-template:auto 190px/auto minmax(0,1fr);gap:8px' }, main, cross, box), line);
    const draw = instant => { const on = () => { const row = s.dir === 'row'; Object.assign(box.style, { flexDirection: s.dir, justifyContent: s.justify, alignItems: s.align, gap: s.gap + 'px' }); main.place(row); cross.place(!row); setCss(line, `display: flex; flex-direction: ${s.dir}; justify-content: ${s.justify}; align-items: ${s.align}; gap: ${s.gap}px;`); }; if (instant) on(); else glide([main, cross, ...box.children], on); };
    const says = { justify: { 'flex-start': 'The boxes stand at the start of the main axis.', center: 'The boxes stand in the middle of the main axis.', 'flex-end': 'The boxes stand at the end of the main axis.', 'space-between': 'The free space goes between the boxes.', 'space-evenly': 'The free space is the same everywhere.' }, align: { stretch: 'Every box fills the cross axis.', 'flex-start': 'The boxes stand at the start of the cross axis.', center: 'The boxes stand in the middle of the cross axis.', 'flex-end': 'The boxes stand at the end of the cross axis.' }, dir: { row: 'The main axis goes to the right.', column: 'The main axis goes down. justify-content now works up and down.' } };
    const on = k => v => { s[k] = v; draw(); ctx.touch(says[k][v]); }, C = { dir: select('flex-direction', ['row', 'column'], s.dir, on('dir')), justify: select('justify-content', Object.keys(says.justify), s.justify, on('justify')), align: select('align-items', Object.keys(says.align), s.align, on('align')), gap: slider('gap', 0, 40, 4, s.gap, 'px', v => { s.gap = v; draw(true); ctx.touch('gap is the smallest space between the boxes.'); }) };
    controls.append(C.dir.el, C.justify.el, C.align.el, C.gap.el);
    const steps = [{ s: ['row', 'flex-start', 'stretch'], say: 'display: flex puts the boxes on the main axis.' }, { s: ['row', 'center', 'stretch'], say: 'justify-content moves them along the main axis.' }, { s: ['row', 'space-between', 'stretch'], say: 'space-between puts the free space between them.' }, { s: ['column', 'flex-start', 'center'], say: 'With column, the main axis goes down.' }, { s: ['row', 'space-between', 'center'], say: 'justify-content works along the main axis, align-items works across.' }];
    return { steps, show(i, { instant }) { [s.dir, s.justify, s.align] = steps[i].s; s.gap = 8; for (const k in C) C[k].set(s[k]); draw(instant); } };
  };

  WIDGET.grid = (area, controls, ctx) => {
    const box = h('div.area', { style: 'display:grid;padding:8px;min-height:0;max-width:100%' }, [1, 2, 3, 4, 5, 6].map(n => h(n === 1 ? 'div.box.hot' : 'div.box', { style: 'min-width:0;padding:12px 4px' }, String(n)))), line = cssLine(); area.append(h('div', { style: 'min-height:236px' }, box), line);
    const rule = { '1fr 1fr 1fr': 'Three columns share the space equally.', '1fr 2fr': 'The second column gets two parts, the first gets one.', '80px 1fr': 'The first column is 80 pixels. The second takes the rest.', 'repeat(auto-fit, minmax(90px, 1fr))': 'As many columns as fit, each at least 90 pixels.' }, s = { cols: '1fr 1fr 1fr', span: '1', gap: 8, width: 100 };
    const draw = instant => { const on = () => { Object.assign(box.style, { gridTemplateColumns: s.cols, gap: s.gap + 'px', width: s.width + '%' }); box.firstChild.style.gridColumn = s.span > 1 ? 'span 2' : ''; setCss(line, `grid-template-columns: ${s.cols}; gap: ${s.gap}px;${s.span > 1 ? ' Box 1: grid-column: span 2;' : ''}`); }; if (instant) on(); else glide([...box.children], on); };
    const C = { cols: select('grid-template-columns', Object.keys(rule), s.cols, v => { s.cols = v; draw(); ctx.touch(rule[v]); }), span: seg('Box 1 takes', [['1', '1 column'], ['2', '2 columns']], s.span, v => { s.span = v; draw(); ctx.touch(v > 1 ? 'Box 1 takes two columns. The others move on.' : 'Every box takes one column.'); }), gap: slider('gap', 0, 32, 2, s.gap, 'px', v => { s.gap = v; draw(true); ctx.touch('gap is the space between columns and rows.'); }), width: slider('Width of the grid', 40, 100, 5, s.width, '%', v => { s.width = v; draw(true); ctx.touch(s.cols.includes('auto-fit') ? 'The number of columns changes with the width.' : 'The columns share the new width.'); }) };
    C.cols.el.querySelector('select').style.maxWidth = '100%'; controls.append(C.cols.el, C.span.el, C.gap.el, C.width.el);
    const steps = [{ s: ['1fr 1fr 1fr', '1', 8, 100], say: 'Three columns of 1fr share the space equally.' }, { s: ['1fr 2fr', '1', 8, 100], say: '2fr gets two parts of the free space, 1fr gets one.' }, { s: ['1fr 1fr 1fr', '1', 24, 100], say: 'gap makes space between columns and rows.' }, { s: ['1fr 1fr 1fr', '2', 8, 100], say: 'One box can span two columns. The others move on.' }, { s: ['repeat(auto-fit, minmax(90px, 1fr))', '1', 8, 75], say: 'auto-fit makes as many columns as fit, without a media query.' }];
    return { steps, show(i, { instant }) { [s.cols, s.span, s.gap, s.width] = steps[i].s; for (const k in C) C[k].set(s[k]); draw(instant); } };
  };

  WIDGET['box-model'] = (area, controls, ctx) => {
    const layer = (cls, inner) => h('div.bm.' + cls, { style: 'width:max-content' }, h('span.bm-label'), inner), content = h('div.bm-content', { style: 'padding-inline:0;box-sizing:border-box;overflow:hidden;white-space:nowrap;transition:width var(--turn) var(--out)' }), pad = layer('bm-padding', content), border = layer('bm-border', pad), margin = layer('bm-margin', border); margin.style.marginInline = 'auto';
    const out = h('p', { style: 'margin-top:14px;text-align:center' }), line = cssLine(), s = { sizing: 'content-box', width: 180, padding: 24, border: 4, margin: 24 }; line.style.textAlign = 'center'; area.append(h('div', { style: 'min-height:216px;display:grid;align-content:center' }, margin), out, line);
    const draw = () => { const inside = s.sizing === 'border-box', extra = 2 * (s.padding + s.border), inner = Math.max(0, inside ? s.width - extra : s.width), total = inner + extra, k = Math.min(1, ((area.clientWidth || 320) - 12) / (total + 2 * s.margin));
      content.style.width = inner * k + 'px'; content.textContent = inner * k > 116 ? `content: ${inner}` : inner; for (const [e, v, name] of [[pad, s.padding, 'padding'], [border, s.border, 'border'], [margin, s.margin, 'margin']]) { e.style.setProperty('--pad', v ? `${Math.max(24, v * k)}px ${v * k}px ${v * k}px` : '0px'); e.firstChild.textContent = v ? `${name} ${v}` : ''; } // the top side is never lower than its text
      out.replaceChildren(h('b', null, `The box is ${total}px wide. `), inside ? `The width of ${s.width} is everything. The content gets ${inner}.` : `width ${s.width} + 2 × padding ${s.padding} + 2 × border ${s.border}.`); setCss(line, `box-sizing: ${s.sizing}; width: ${s.width}px;`); };
    const size = (k, min, max, say) => slider(k, min, max, 2, s[k], 'px', v => { s[k] = v; draw(); ctx.touch(say()); }), grow = what => () => s.sizing === 'content-box' ? `More ${what} makes the box wider.` : 'The box keeps its width. The content gets smaller.';
    const C = { sizing: seg('box-sizing', ['content-box', 'border-box'], s.sizing, v => { s.sizing = v; draw(); ctx.touch(v === 'border-box' ? 'width now includes padding and border.' : 'width is only the content. Padding and border are added.'); }), padding: size('padding', 0, 40, grow('padding')), border: size('border', 0, 20, grow('border')), margin: size('margin', 0, 40, () => 'Margin is outside. It keeps other boxes away.'), width: size('width', 140, 240, () => s.sizing === 'content-box' ? 'width is the width of the content.' : 'width is the width of the whole box, without margin.') }; for (const k in C) controls.append(C[k].el);
    const steps = [{ s: ['content-box', 180, 0, 0, 0], say: 'The content is 180 pixels wide.' }, { s: ['content-box', 180, 24, 0, 0], say: 'Padding is space inside. The box is now 228 wide.' }, { s: ['content-box', 180, 24, 4, 0], say: 'The border goes around the padding. Now it is 236.' }, { s: ['content-box', 180, 24, 4, 24], say: 'Margin is space outside. It is not part of the box.' }, { s: ['border-box', 180, 24, 4, 24], say: 'With border-box, 180 already includes padding and border.' }];
    return { steps, layout: draw, show(i) { [s.sizing, s.width, s.padding, s.border, s.margin] = steps[i].s; for (const k in C) C[k].set(s[k]); draw(); } };
  };

  WIDGET.debounce = (area, controls, ctx) => {
    const END = 4000, ROWS = [['Your calls', ''], ['Debounce', 'good'], ['Throttle', 'good']], tracks = ROWS.map(() => h('div')), counts = ROWS.map(() => h('small', { style: 'font-weight:500;white-space:nowrap' }));
    const head = h('b', { 'aria-hidden': 'true', style: 'position:absolute;top:0;bottom:0;width:2.5px;background:var(--now);pointer-events:none' }), box = h('div.ticks', { style: 'position:relative' }, ROWS.map(([name], k) => [h('span', { style: 'line-height:1.2' }, name, h('br'), counts[k]), tracks[k]]), head); area.append(box);
    let wait = 400, calls = [], raf = 0, clock = 0, t0 = 0, live = false; // calls: when the person called, in milliseconds
    const runs = () => { const d = [], t = []; let next = -1; calls.forEach((c, k) => { if (k === calls.length - 1 || calls[k + 1] - c > wait) d.push(c + wait); if (c >= next) { t.push(c); next = c + wait; } }); return [calls, d, t]; };
    const draw = () => { runs().forEach((all, k) => { const seen = all.filter(x => x <= clock); counts[k].textContent = seen.length + (seen.length === 1 ? ' time' : ' times'); while (tracks[k].children.length > seen.length) tracks[k].lastChild.remove();
        seen.forEach((x, j) => { let e = tracks[k].children[j]; if (!e) { e = h('i', { 'data-tone': ROWS[k][1] || null }); tracks[k].append(e); move(e, [{ transform: 'scaleY(.1)' }, { transform: 'none' }], 200); } e.style.setProperty('--x', x / END); }); });
      head.style.left = tracks[0].offsetLeft + clamp(clock / END, 0, 1) * (tracks[0].offsetWidth - 3) + 'px'; };
    const wipe = () => tracks.forEach(t => t.replaceChildren());
    const run = to => { cancelAnimationFrame(raf); const from = clock, s = performance.now(), f = n => { clock = clamp(from + n - s, from, to); draw(); if (clock < to) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    const sum = () => { const [a, b, c] = runs().map(x => x.length); return `${a} ${a === 1 ? 'call' : 'calls'}. Debounce ran ${b === 1 ? 'once' : b + ' times'}, throttle ran ${c === 1 ? 'once' : c + ' times'}.`; };
    const press = () => { const n = performance.now(); if (!live || n - t0 > END - 200) { cancelAnimationFrame(raf); live = true; t0 = n; calls = []; clock = 0; wipe(); ctx.touch('Press many times, fast. Then stop and wait.'); const f = m => { clock = clamp(m - t0, 0, END); draw(); if (clock < END) raf = requestAnimationFrame(f); else { live = false; ctx.touch(sum()); } }; raf = requestAnimationFrame(f); } calls.push(Math.max(0, n - t0)); draw(); };
    const C = slider('Wait', 200, 1000, 100, wait, 'ms', v => { wait = v; if (!live) { clock = END; wipe(); draw(); } ctx.touch(`Debounce waits for ${v} quiet milliseconds. Throttle runs once in ${v}.`); }); controls.append(h('button.btn.btn-main', { type: 'button', onclick: press }, 'Press many times'), C.el);
    const demo = [200, 340, 480, 620, 760, 900, 1040, 1180, 2300, 2440, 2580], steps = [{ to: 1180, say: 'A person types. Each letter is one call.' }, { to: 1700, say: 'Typing stops. Debounce waits, then runs one time.' }, { to: 3100, say: 'Throttle runs at once, then at most once in each period.' }, { to: END, say: 'Debounce runs after the last call. Throttle runs at a steady rate.' }];
    return { steps, layout: draw, show(i, { instant, back }) { live = false; cancelAnimationFrame(raf); if (wait !== 400 || calls.join() !== demo.join()) { wait = 400; C.set(400); calls = demo.slice(); wipe(); clock = i ? steps[i - 1].to : 0; } if (!i) clock = 0; if (instant || back || calm.matches) { clock = steps[i].to; draw(); } else run(steps[i].to); }, destroy() { cancelAnimationFrame(raf); } };
  };

  WIDGET.rerender = (area, controls, ctx) => {
    const root = parseTree('App(Header,Shop(Filters,List(Item 1,Item 2)))'), all = flat(root); let memo = false, timers = [];
    const make = n => { n.num = h('span.count', null, '1'); n.b = h('button.comp', { type: 'button', onclick: () => render(n, true) }, n.name, ' ', n.num); return n.el = h('div.nest', null, h('span.nest-name', null, n.b), h('div.nest-in', null, n.kids.map(make))); };
    area.append(make(root), h('p', { style: 'margin-top:12px;font-size:.9375rem;color:var(--ink-2)' }, 'The number says how many times a component rendered. Press a component to change its state.'));
    const under = n => [n, ...n.kids.flatMap(under)], still = () => { timers.forEach(clearTimeout); timers = []; }, num = (n, v) => { n.count = v; n.num.textContent = v; n.b.setAttribute('aria-label', `${n.name}, rendered ${v} ${v === 1 ? 'time' : 'times'}. Change its state`); };
    const reset = () => { still(); for (const n of all) { num(n, 1); setTone(n.b, ''); setTone(n.el, 'done'); flag(n.b, 'data-hit', false); } };
    function render(n, mine, instant) { still(); const hits = memo ? [n] : under(n); for (const x of all) { setTone(x.b, hits.includes(x) ? '' : 'off'); setTone(x.el, hits.includes(x) ? 'done' : 'off'); flag(x.b, 'data-hit', false); }
      const hit = x => { num(x, x.count + 1); setTone(x.b, 'now'); flag(x.b, 'data-hit', !instant); };
      for (const x of hits) if (x === n || instant || calm.matches) hit(x); else timers.push(setTimeout(() => hit(x), (x.deep - n.deep) * 380));
      if (mine) ctx.touch(memo && n.kids.length ? `Only ${n.name} renders. Its children get the same props.` : hits.length > 1 ? `State changed in ${n.name}. ${hits.length} components render.` : `Only ${n.name} renders. It has no children.`); }
    const C = seg('memo', [[false, 'off'], [true, 'on']], memo, v => { memo = v; reset(); ctx.touch(v ? 'Every component is now inside memo. Press one.' : 'memo is off. Press a component.'); }); controls.append(C.el);
    const shop = all.find(x => x.name === 'Shop'), steps = [{ memo: false, say: 'Every component rendered one time.' }, { memo: false, hit: true, say: 'State changes in Shop. All components inside it render too.' }, { memo: true, say: 'Now every component is inside memo.' }, { memo: true, hit: true, say: 'With memo, only Shop renders. The others get the same props.' }];
    return { steps, show(i, { instant }) { memo = steps[i].memo; C.set(memo); reset(); if (steps[i].hit) render(shop, false, instant); }, destroy: still };
  };

  // ---------- the player ----------
  const SPEEDS = [1, 1.5, 2, .5], eye = new IntersectionObserver(list => list.forEach(x => { const b = x.target.board; if (b) b.see(x.intersectionRatio >= .5 || x.intersectionRect.height > innerHeight * .5); }), { threshold: [0, .2, .35, .5, .65, .8, 1] });
  const Board = { speed: 1, onspeed: null, mount, parseTree, kinds: Object.keys(KIND) };

  // A slow reader of English needs about 0.35 seconds for a word, and a moment to look at the picture.
  const timeFor = say => clamp(1100 + String(say).trim().split(/\s+/).length * 340, 2100, 6200);

  function mount(fig, pic, opt = {}) {
    if (fig.board) fig.board.destroy();
    const stage = h('div.board-stage'), say = h('figcaption.board-say', { 'aria-live': 'polite' }), b = { fig };
    const play = h('button.bar-play', { type: 'button', onclick: () => want ? pause() : start() }), prev = h('button.bar-prev', { type: 'button', 'aria-label': 'Step back', title: 'Step back (left arrow)', onclick: () => step(-1) }, 'Step back'), next = h('button.bar-next', { type: 'button', 'aria-label': 'Step forward', title: 'Step forward (right arrow)', onclick: () => step(1) }, 'Step forward');
    const speed = h('button.bar-speed', { type: 'button', onclick: () => { Board.speed = SPEEDS[(SPEEDS.indexOf(Board.speed) + 1) % SPEEDS.length]; if (Board.onspeed) Board.onspeed(Board.speed); document.querySelectorAll('.board').forEach(f => f.board && f.board.speed()); } }), dots = h('div.bar-steps', { role: 'group', 'aria-label': 'Steps' });
    fig.className = [...new Set([...fig.classList, 'board'])].join(' '); fig.dataset.kind = pic.kind; if (pic.name) fig.dataset.name = pic.name; fig.tabIndex = 0; fig.setAttribute('role', 'group'); fig.setAttribute('aria-label', 'Picture: ' + (opt.title || pic.kind)); fig.replaceChildren(stage, say, h('div.board-bar', null, play, prev, next, dots, speed));
    let i = 0, want = false, seen = false, timer = 0, t0 = 0, left = 0, touched = false, width = 0, dead = false;
    const K = KIND[pic.kind](stage, pic, { go: k => { pause(); go(k); }, touch: text => { pause(); touched = true; setSay(text); state(); }, say: setSay });
    const steps = K.steps || (pic.kind === 'compare' ? pic.say.map(x => ({ say: x })) : pic.steps), n = steps.length, end = n - 1;
    const ds = steps.map((s, k) => h('button.bar-dot', { type: 'button', 'aria-label': `Step ${k + 1} of ${n}`, title: s.name || s.say, onclick: () => { pause(); go(k); } })); dots.append(...ds);

    function setSay(text) { if (say.textContent === String(text).replace(/`/g, '')) return; say.replaceChildren(h('span', null, ...rich(text))); move(say.firstChild, [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 220); }
    function state() { const s = want && seen ? 'playing' : i === end && !touched ? 'ended' : 'paused', label = want ? 'Pause' : s === 'ended' ? 'Play again' : 'Play'; if (fig.dataset.state === s && play.dataset.label === label) return; fig.dataset.state = s; play.dataset.label = label; play.textContent = label; play.title = label; }
    function marks() { ds.forEach((d, k) => { if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); setTone(d, k < i ? 'done' : k > i ? '' : K.tone && K.tone(i) !== 'now' ? K.tone(i) : i === end ? 'good' : 'now'); }); for (const [e, no] of [[prev, i === 0], [next, i === end]]) { e.setAttribute('aria-disabled', no); e.style.opacity = no ? .4 : ''; } }
    function go(k, instant) { k = clamp(k, 0, end); const back = k < i; const ms = timeFor(steps[k].say) / Board.speed; i = k; touched = false; left = ms; fig.style.setProperty('--step-ms', ms + 'ms'); K.show(i, { instant, back, ms }); setSay(steps[i].say); marks(); state(); }
    function tick() { clearTimeout(timer); timer = 0; const run = want && seen && !document.hidden; flag(fig, 'data-run', run); if (!run) return; t0 = performance.now(); timer = setTimeout(() => { timer = 0; go(i + 1); if (i === end) { want = false; state(); flag(fig, 'data-run', false); } else tick(); }, left); }
    function hold() { if (timer) { clearTimeout(timer); timer = 0; left = Math.max(400, left - (performance.now() - t0)); } }
    function start() { if (i === end || touched) go(i === end ? 0 : i); else left = Math.min(left, 500); fig.style.setProperty('--step-ms', left + 'ms'); want = true; seen = true; state(); tick(); }
    function pause() { hold(); want = false; flag(fig, 'data-run', false); state(); }
    function step(d) { pause(); if (i + d >= 0 && i + d <= end) go(i + d); }
    function see(v) { if (v === seen) return; seen = v; if (!v) hold(); fig.style.setProperty('--step-ms', left + 'ms'); state(); tick(); }
    const hide = () => { if (document.hidden) hold(); tick(); };
    const showSpeed = () => { speed.textContent = Board.speed + '×'; speed.setAttribute('aria-label', `Speed ${Board.speed}. Press to change.`); };

    // Gives the stage and the text line the height of their tallest step, so the page does not jump while it plays.
    function layout() { if (dead || !fig.clientWidth) return; width = fig.clientWidth; stage.style.minHeight = ''; say.style.minHeight = ''; const at = i; const each = f => { for (let k = 0; k <= end; k++) { K.show(k, { instant: true }); f(k); } K.show(at, { instant: true }); };
      if (K.layout) K.layout(each); let top = 0; each(() => { top = Math.max(top, stage.offsetHeight); }); stage.style.minHeight = top + 'px';
      const copy = say.cloneNode(); copy.removeAttribute('aria-live'); copy.style.cssText = `position:absolute;visibility:hidden;width:${say.offsetWidth}px`; fig.append(copy); let tall = 0; for (const s of steps) { copy.replaceChildren(h('span', null, ...rich(s.say))); tall = Math.max(tall, copy.offsetHeight); } copy.remove(); say.style.minHeight = tall + 'px'; }
    const size = new ResizeObserver(() => { if (Math.abs(fig.clientWidth - width) > 1) layout(); });

    fig.addEventListener('keydown', key); function key(e) { if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,select,textarea')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if (e.target.matches('pre') && e.target.scrollWidth > e.target.clientWidth) return; e.preventDefault(); e.stopPropagation(); step(e.key === 'ArrowRight' ? 1 : -1); } else if (e.key === ' ' && e.target === fig) { e.preventDefault(); if (want) pause(); else start(); } }
    Object.defineProperties(b, Object.getOwnPropertyDescriptors({ play: start, pause, go, see, speed: () => { showSpeed(); hold(); left = Math.min(left, timeFor(steps[i].say) / Board.speed); fig.style.setProperty('--step-ms', left + 'ms'); tick(); }, get step() { return i; }, get count() { return n; },
      destroy() { dead = true; want = false; clearTimeout(timer); eye.unobserve(fig); size.disconnect(); document.removeEventListener('visibilitychange', hide); fig.removeEventListener('keydown', key); if (K.destroy) K.destroy(); fig.board = null; } }));
    fig.board = b; showSpeed(); go(opt.start === 'last' ? end : 0, true); layout(); size.observe(fig); eye.observe(fig); document.addEventListener('visibilitychange', hide);
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => layout());
    if (opt.auto) { want = true; state(); tick(); }
    return b;
  }
  window.Board = Board;
})();
