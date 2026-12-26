// Colours code when the site is built. No package. Use: colour(code, 'jsx') gives safe HTML.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const set = s => new Set(s.split(' '));
const JS = set('as async await break case catch class const continue debugger default delete do else export extends finally for from function get if implements import in instanceof interface keyof let namespace new of readonly return satisfies set static super switch this throw try type typeof var void while with yield enum declare abstract private protected public infer is asserts using');
const LIT = set('true false null undefined NaN Infinity');
const TSTYPE = set('string number boolean unknown never any object symbol bigint');
const PY = set('and as assert async await break class continue def del elif else except finally for from global if import in is lambda match case nonlocal not or pass raise return try while with yield type');
const PYLIT = set('True False None self cls Ellipsis');
const PYTYPE = set('list dict set tuple str int float bool bytes object frozenset');

// Each part is [name, text]. Names: key str num com fn type tag attr lit prop
function scan(src, rules) { // rules: [regex with the sticky flag, name or function(match, out) ]
  const out = []; let i = 0, plain = '';
  const push = (n, t) => { if (plain) out.push(['', plain]); plain = ''; out.push([n, t]); };
  while (i < src.length) {
    let hit = false;
    for (const [re, name] of rules) {
      re.lastIndex = i; const m = re.exec(src); if (!m || !m[0]) continue;
      const n = typeof name === 'function' ? name(m, src, i) : name;
      if (Array.isArray(n)) n.forEach(p => push(...p)); else if (n) push(n, m[0]); else plain += m[0];
      i += m[0].length; hit = true; break;
    }
    if (!hit) plain += src[i++];
  }
  if (plain) out.push(['', plain]); return out;
}

function js(src, ts) {
  const out = []; let i = 0; const n = src.length;
  const put = (name, t) => { if (t) out.push([name, t]); };
  const at = re => { re.lastIndex = i; const m = re.exec(src); return m && m[0]; };
  const last = () => { for (let k = out.length - 1; k >= 0; k--) { const [nm, t] = out[k]; if (nm === 'com' || !t.trim()) continue; return [nm, t.trimEnd()]; } return ['', '']; };
  const valueCanStart = () => { const [nm, t] = last(); if (!t) return true; if (nm === 'key') return !/^(this|super)$/.test(t); if (nm) return false; return /[=(,:?[{};&|!+\-*%~^<>]$/.test(t); };
  function template() { // i is on the first `
    let s = i++; while (i < n) {
      if (src[i] === '\\') { i += 2; continue; }
      if (src[i] === '`') { i++; put('str', src.slice(s, i)); return; }
      if (src[i] === '$' && src[i + 1] === '{') { put('str', src.slice(s, i)); put('key', '${'); i += 2; code('}'); if (src[i] === '}') { put('key', '}'); i++; } s = i; continue; }
      i++;
    } put('str', src.slice(s, i));
  }
  function element() { // i is on < . Reads one JSX element with everything inside it
    const open = at(/<[A-Za-z][\w.:-]*|<(?=>)/y); put('tag', open); i += open.length;
    while (i < n) { // attributes
      const ws = at(/\s+/y); if (ws) { put('', ws); i += ws.length; continue; }
      if (src.startsWith('/>', i)) { put('tag', '/>'); i += 2; return; }
      if (src[i] === '>') { put('tag', '>'); i++; break; }
      const a = at(/[A-Za-z_][\w:-]*/y); if (a) { put('attr', a); i += a.length; continue; }
      const q = at(/"[^"]*"|'[^']*'/y); if (q) { put('str', q); i += q.length; continue; }
      if (src[i] === '{') { brace(); continue; }
      put('', src[i++]);
    }
    while (i < n) { // children
      const close = at(/<\/[\w.:-]*\s*>/y); if (close) { put('tag', close); i += close.length; return; }
      if (src[i] === '{') { brace(); continue; }
      if (at(/<[A-Za-z>]/y)) { element(); continue; }
      const t = at(/[^<{]+/y); if (t) { put('text', t); i += t.length; } else put('', src[i++]);
    }
  }
  function brace() { put('', '{'); i++; code('}'); if (src[i] === '}') { put('', '}'); i++; } }
  function code(end) {
    while (i < n) {
      const c = src[i]; let t;
      if (c === end) return;
      if ((t = at(/\/\/[^\n]*|\/\*[\s\S]*?\*\//y))) { put('com', t); i += t.length; continue; }
      if (c === '`') { template(); continue; }
      if ((t = at(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y))) { put('str', t); i += t.length; continue; }
      if (c === '{') { put('', '{'); i++; code('}'); if (src[i] === '}') { put('', '}'); i++; } continue; }
      if (c === '<' && at(/<(?:[A-Za-z][\w.:-]*(?=[\s/>])|>)/y) && valueCanStart() && !at(/<\w+(?:\s+extends[^>]*)?,?\s*>\s*\(/y)) { element(); continue; }
      if (c === '/' && valueCanStart() && (t = at(/\/(?:[^/\\\n[]|\\.|\[(?:[^\]\\\n]|\\.)*\])+\/[a-z]*/y))) { put('str', t); i += t.length; continue; }
      if ((t = at(/@[A-Za-z_]\w*/y))) { put('fn', t); i += t.length; continue; }
      if ((t = at(/0[xob][\da-f_]+n?|\d[\d_]*\.?[\d_]*(?:e[+-]?\d+)?n?/iy))) { put('num', t); i += t.length; continue; }
      if ((t = at(/#?[A-Za-z_$][\w$]*/y))) {
        const prev = last()[1], next = src.slice(i + t.length).match(/^\s*(.)/)?.[1]; i += t.length;
        if (/\.$/.test(prev) && !/\.\.\.$/.test(prev)) put(next === '(' ? 'fn' : 'prop', t);
        else if (LIT.has(t)) put('lit', t);
        else if (JS.has(t) && !(next === ':' && t !== 'default') && !(/^(type|get|set|of|from|is|as|using|namespace|declare|abstract|public|private|protected|static|enum)$/.test(t) && /^[=(,.;)\]:}&|?]$/.test(next || ';'))) put('key', t);
        else if (ts && TSTYPE.has(t) && next !== '(' && /[:<|&,=]$|^(as|extends|is|keyof|of)$/.test(prev)) put('type', t);
        else if (next === '(') put(/^[A-Z]/.test(t) && !/^(function|new)$/.test(prev) ? 'type' : 'fn', t);
        else if (/^[A-Z]/.test(t) && /[a-z]/.test(t)) put('type', t);
        else put('', t);
        continue;
      }
      put('', c); i++;
    }
  }
  while (i < n) { code(''); if (i < n) put('', src[i++]); }
  return out;
}

function css(src) {
  const blockNext = (s, i) => { const m = /[;{}]/.exec(s.slice(i)); return m && m[0] === '{'; };
  let depth = 0, value = false;
  return scan(src, [
    [/\/\*[\s\S]*?\*\//y, 'com'], [/"[^"\n]*"|'[^'\n]*'/y, 'str'],
    [/[{}]/y, m => { depth += m[0] === '{' ? 1 : -1; value = false; return ''; }], [/;/y, () => { value = false; return ''; }],
    [/@[\w-]+/y, 'key'], [/#[\da-f]{3,8}\b/iy, m => value ? 'num' : 'tag'],
    [/--[\w-]+/y, 'prop'],
    [/[^\s{};][^{};/]*/y, (m, s, i) => {
      if (!value && (depth === 0 || blockNext(s, i))) return /\d/.test(m[0]) && /\(/.test(m[0]) ? [['', m[0]]] : [['tag', m[0]]];
      const p = !value && /^([\w-]+)(\s*:)([\s\S]*)$/.exec(m[0]); if (p) { value = true; return [['prop', p[1]], ['', p[2]], ...cssValue(p[3])]; }
      return cssValue(m[0]);
    }],
  ]);
}
const cssValue = s => scan(s, [[/"[^"\n]*"|'[^'\n]*'/y, 'str'], [/#[\da-f]{3,8}\b/iy, 'num'], [/--[\w-]+/y, 'prop'], [/[a-z-]+(?=\()/iy, 'fn'], [/-?\d*\.?\d+(?:%|[a-z]+)?/iy, 'num'], [/[a-z][\w-]*/iy, 'lit']]);

function html(src) {
  const inner = fn => m => { const [, a, b, c] = m; return [...html(a), ...fn(b), ...html(c)]; };
  return scan(src, [
    [/<!--[\s\S]*?-->/y, 'com'], [/<!doctype[^>]*>/iy, 'com'],
    [/(<style\b[^>]*>)([\s\S]+?)(<\/style>)/iy, inner(css)], [/(<script\b[^>]*>)([\s\S]+?)(<\/script>)/iy, inner(s => js(s))],
    [/<\/?[a-z][\w-]*(?:"[^"]*"|'[^']*'|[^>"'])*>?/iy, m => scan(m[0], [[/^<\/?[\w-]+|\/?>$/y, 'tag'], [/<\/?[\w-]+/y, 'tag'], [/"[^"]*"|'[^']*'/y, 'str'], [/[^\s"'=<>/]+(?==)|[^\s"'=<>/]+/y, 'attr'], [/\/?>/y, 'tag']])],
    [/&[\w#]+;/y, 'num'],
  ]);
}

const python = src => scan(src, [
  [/#[^\n]*/y, 'com'], [/[rbfut]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?''')/iy, 'str'], [/[rbfut]{0,2}(?:"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/iy, 'str'],
  [/@[\w.]+/y, (m, s, i) => /(^|\n)[ \t]*$/.test(s.slice(0, i)) ? 'fn' : ''], [/(?:0[xob][\da-f_]+|\d[\d_]*\.?[\d_]*(?:e[+-]?\d+)?j?)/iy, 'num'],
  [/[A-Za-z_]\w*/y, (m, s, i) => { const t = m[0], next = s.slice(i + t.length).match(/^\s*(\S)/)?.[1], before = s.slice(0, i);
    if (/\.$/.test(before)) return next === '(' ? 'fn' : 'prop'; if (PYLIT.has(t)) return 'lit';
    if (PY.has(t) && !(/^(match|case|type)$/.test(t) && !/(^|\n)[ \t]*$/.test(before)) && !(/^(match|case|type)$/.test(t) && /[=(,.):]/.test(next || ':'))) return 'key';
    if (next === '(') return /^[A-Z]/.test(t) || /\bclass\s+$/.test(before) ? 'type' : 'fn'; if (PYTYPE.has(t) && /[:|\[,>]\s*$/.test(before)) return 'type'; return /^[A-Z][a-z]/.test(t) ? 'type' : ''; }],
]);
const bash = src => scan(src, [
  [/#[^\n]*/y, (m, s, i) => i === 0 || /\s/.test(s[i - 1]) ? 'com' : ''], [/"(?:[^"\\]|\\.)*"|'[^']*'/y, 'str'], [/\$\{?\w+\}?/y, 'prop'],
  [/[\w./@:=-]+/y, (m, s, i) => /(^|\n|\||&&|;)\s*(\$ )?$/.test(s.slice(0, i)) ? 'fn' : /^--?\w/.test(m[0]) ? 'attr' : ''],
]);
const json = src => scan(src, [[/\/\/[^\n]*/y, 'com'], [/"(?:[^"\\\n]|\\.)*"(?=\s*:)/y, 'prop'], [/"(?:[^"\\\n]|\\.)*"/y, 'str'], [/-?\d[\d.e+-]*/iy, 'num'], [/true|false|null/y, 'lit']]);

const SQL = set('select from where insert into values update set delete join left right inner outer full cross on group by order having limit offset as and or not null is in exists between like distinct union all create table index unique primary key foreign references alter drop add column begin commit rollback case when then else end asc desc explain analyze with default constraint view transaction returning using');
const sql = src => scan(src, [[/--[^\n]*|\/\*[\s\S]*?\*\//y, 'com'], [/'(?:[^']|'')*'/y, 'str'], [/\d+(?:\.\d+)?/y, 'num'], [/[A-Za-z_]\w*/y, m => SQL.has(m[0].toLowerCase()) ? 'key' : '']]);

const LANG = { js: s => js(s), jsx: s => js(s), ts: s => js(s, true), tsx: s => js(s, true), html, css, python, bash, json, sql };
// The site shows three kinds: k = a word of the language (bold), s = a text, c = a comment. The other names are not shown.
const show = (n, t, lang) => { const x = esc(t), tag = n === 'tag' && (lang === 'html' || lang === 'css'); return n === 'key' || tag ? `<b class="k">${x}</b>` : n === 'str' ? `<span class="s">${x}</span>` : n === 'com' ? `<span class="c">${x}</span>` : x; };
const partsOf = (code, lang) => { const parts = (LANG[lang] || (s => [['', s]]))(code); if (parts.map(p => p[1]).join('') !== code) throw new Error('the colouring changed the code: ' + code.slice(0, 60)); return parts; };
const colour = (code, lang) => partsOf(code, lang).map(([n, t]) => show(n, t, lang)).join('');
// The same, as a list with one string for each line. A comment or a text over many lines is closed and opened again.
function lines(code, lang) {
  const out = ['']; for (const [n, t] of partsOf(code, lang)) t.split('\n').forEach((x, k) => { if (k) out.push(''); if (x) out[out.length - 1] += show(n, x, lang); });
  return out;
}
module.exports = { colour, lines, esc };
