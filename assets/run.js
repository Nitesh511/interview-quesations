// Runs the person's code on code.html, in a Worker: a separate thread that cannot touch the page and that the page can stop.
// Use: IB_run(code, tests, done) gives a function that stops the run. tests: [[name, code], …].
//      done({ results: [{ ok, why }], error, logs: ['text'] })
(function () {
  'use strict';
  // This function is copied into the Worker and runs there before the person's code. It must not use anything from outside.
  // It prints values as the console of a browser does. It keeps its own copy of the built-in tools, because an exercise can change them.
  function inside() {
    const post = self.postMessage.bind(self), later = self.setTimeout.bind(self), each = self.setInterval.bind(self), clock = self.performance.now.bind(self.performance);
    const P = Promise, race = P.race.bind(P), O = Object, keysOf = O.getOwnPropertyNames, symbolsOf = O.getOwnPropertySymbols, infoOf = O.getOwnPropertyDescriptor, protoOf = O.getPrototypeOf, isArray = Array.isArray, call = Function.prototype.call, text = String, source = call.bind(Function.prototype.toString), tagOf = call.bind(O.prototype.toString);
    const eachOf = { Map: call.bind(Map.prototype.forEach), Set: call.bind(Set.prototype.forEach) }, sizeOf = { Map: call.bind(infoOf(Map.prototype, 'size').get), Set: call.bind(infoOf(Set.prototype, 'size').get) }, dateText = call.bind(Date.prototype.toString), regText = call.bind(RegExp.prototype.toString), errText = call.bind(Error.prototype.toString), symText = call.bind(Symbol.prototype.toString), cut = call.bind(String.prototype.slice), swap = call.bind(String.prototype.replaceAll), has = call.bind(String.prototype.includes), pad = call.bind(String.prototype.padEnd), test = call.bind(RegExp.prototype.test);
    const plainValue = { Number: call.bind(Number.prototype.valueOf), String: call.bind(String.prototype.valueOf), Boolean: call.bind(Boolean.prototype.valueOf) }, NAME = /^[\p{L}_$][\p{L}\p{N}_$]*$/u, INDEX = /^\d+$/, MOST = 100;
    const kindOf = v => cut(tagOf(v), 8, -1), can = f => { try { f(); return true; } catch { return false; } };
    const quote = s => { const q = !has(s, "'") ? "'" : !has(s, '"') ? '"' : '`'; return q + swap(swap(s, '\\', '\\\\'), '\n', '\\n') + q; };
    const isClass = f => test(/^class\b/, source(f)), nameOf = v => { let p = protoOf(v); while (p) { const c = infoOf(p, 'constructor'); if (c && typeof c.value === 'function') return text((infoOf(c.value, 'name') || {}).value || ''); p = protoOf(p); } return ''; };
    const simple = v => v === undefined ? 'undefined' : v === null ? 'null' : typeof v === 'number' ? (v === 0 && 1 / v < 0 ? '-0' : text(v)) : typeof v === 'bigint' ? text(v) + 'n' : typeof v === 'symbol' ? symText(v) : text(v);
    const error = v => { try { let s = errText(v); for (const k of ['cause', 'errors']) { const d = infoOf(v, k); if (d && d.value !== undefined && d.value !== v) s += ' [' + k + ': ' + show(d.value, 3, []) + ']'; } return s; } catch { return 'Error'; } };
    // One line when it is short, and one line for each part when it is long
    function wrap(open, parts, close, pads) {
      if (!parts.length) return open + close; let line = '', long = false; for (let i = 0; i < parts.length; i++) { line += (i ? ', ' : '') + parts[i]; if (has(parts[i], '\n')) long = true; }
      if (!long && line.length + open.length <= 72) return open + line + close; let out = open; for (let i = 0; i < parts.length; i++) out += '\n  ' + swap(parts[i], '\n', '\n  ') + (i < parts.length - 1 ? ',' : ''); return out + '\n' + close;
    }
    function show(v, deep, above) {
      if (typeof v === 'string') return quote(v); if (typeof v === 'function') return isClass(v) ? 'class ' + ((infoOf(v, 'name') || {}).value || '') : 'ƒ ' + text((infoOf(v, 'name') || {}).value || '') + '()'; if (v === null || typeof v !== 'object') return simple(v);
      for (let i = 0; i < above.length; i++) if (above[i] === v) return '[Circular]';
      const kind = kindOf(v), name = nameOf(v), chain = []; for (let i = 0; i < above.length; i++) chain[i] = above[i]; chain[chain.length] = v; const inner = x => show(x, deep + 1, chain), far = deep >= 5;
      if (v instanceof Error || kind === 'Error') return error(v); if (can(() => dateText(v))) return dateText(v); if (kind === 'RegExp') return regText(v);
      const parts = [], add = s => { parts[parts.length] = s; }; let skip = 0, open = '{', close = '}', before = name && name !== 'Object' ? name + ' ' : '', list = false;
      const view = ArrayBuffer.isView(v) && kind !== 'DataView';
      if (isArray(v) || view) {
        list = true; open = '['; close = ']'; before = isArray(v) && name === 'Array' ? '' : name + '(' + v.length + ') '; if (far && v.length) return before + '[…]'; let empty = 0; const gap = () => { if (empty) add('empty' + (empty > 1 ? ' × ' + empty : '')); empty = 0; };
        for (let i = 0; i < v.length; i++) { if (parts.length >= MOST) { gap(); add('… ' + (v.length - i) + ' more'); break; } const d = infoOf(v, i); if (!d) empty++; else { gap(); add('value' in d ? inner(d.value) : '(...)'); } } gap();
      } else if (can(() => sizeOf.Map(v))) { before = name + '(' + sizeOf.Map(v) + ') '; if (far) return before + '{…}'; eachOf.Map(v, (x, k) => { if (parts.length < MOST) add(inner(k) + ' => ' + inner(x)); else skip++; }); }
      else if (can(() => sizeOf.Set(v))) { before = name + '(' + sizeOf.Set(v) + ') '; if (far) return before + '{…}'; eachOf.Set(v, x => { if (parts.length < MOST) add(inner(x)); else skip++; }); }
      else if (plainValue[kind] && can(() => plainValue[kind](v))) return kind + ' {' + show(plainValue[kind](v), deep, above) + '}';
      else if (kind === 'Promise' || kind === 'WeakMap' || kind === 'WeakSet' || kind === 'WeakRef' || kind === 'Generator' || kind === 'AsyncGenerator' || test(/Iterator$/, kind)) return kind + ' {…}'; // a page cannot look inside these
      else if (kind === 'ArrayBuffer') return 'ArrayBuffer(' + v.byteLength + ')'; else if (kind === 'Arguments') before = 'Arguments ';
      const all = keysOf(v); let shown = 0; for (let i = 0; i < all.length; i++) { const k = all[i], d = infoOf(v, k); if (!d || !d.enumerable || (list && test(INDEX, k))) continue; if (far) { add('…'); break; } if (shown++ >= MOST) { skip++; continue; } add((test(NAME, k) || test(INDEX, k) ? k : quote(k)) + ': ' + ('value' in d ? inner(d.value) : '(...)')); }
      const symbols = far ? [] : symbolsOf(v); for (let i = 0; i < symbols.length; i++) { const d = infoOf(v, symbols[i]); if (d && d.enumerable) add(symText(symbols[i]) + ': ' + ('value' in d ? inner(d.value) : '(...)')); }
      if (skip) add('… ' + skip + ' more'); return wrap(before + open, parts, close);
    }
    // At the top a text has no quotes, and a function shows its code
    const top = v => { try { return typeof v === 'string' ? v : typeof v === 'function' ? (isClass(v) ? source(v) : test(/^(async )?function\b/, source(v)) ? source(v).replace('function', 'ƒ') : source(v)) : show(v, 0, []); } catch { return '(a value that cannot be shown)'; } };
    let lines = 0, indent = ''; const counts = {}, times = {}, key = l => 'x' + (l === undefined ? 'default' : text(l)), label = l => l === undefined ? 'default' : text(l);
    const print = s => { lines++; if (lines === MOST + 1) return post({ log: 'More than ' + MOST + ' lines. The others are not shown.' }); if (lines > MOST) return; s = indent + (indent ? swap(s, '\n', '\n' + indent) : s); post({ log: s.length > 6000 ? cut(s, 0, 6000) + ' …' : s }); };
    const join = a => { // console.log('%s is %d', 'x', 1)
      let from = 0, out = ''; if (typeof a[0] === 'string' && a.length > 1 && has(a[0], '%')) { from = 1; const s = a[0]; for (let i = 0; i < s.length; i++) { const c = s[i + 1]; if (s[i] !== '%' || !c) { out += s[i]; continue; } if (c === '%') { out += '%'; i++; continue; } if (!has('sdifoOc', c) || from >= a.length) { out += '%'; continue; } const v = a[from++]; i++;
        out += c === 'c' ? '' : c === 's' ? (typeof v === 'string' ? v : top(v)) : c === 'd' || c === 'i' ? (typeof v === 'bigint' ? simple(v) : typeof v === 'symbol' ? 'NaN' : simple(parseInt(v, 10))) : c === 'f' ? (typeof v === 'symbol' ? 'NaN' : simple(parseFloat(v))) : show(v, 0, []); } if (from < a.length) out += ' '; }
      for (let i = from; i < a.length; i++) out += (i > from ? ' ' : '') + top(a[i]); return out; };
    function table(data, only) {
      if (data === null || typeof data !== 'object') return print(top(data)); const rows = [], cols = [], put = c => { for (const x of cols) if (x === c) return; cols[cols.length] = c; }; let plain = false, first = '(index)', isMap = can(() => sizeOf.Map(data));
      const row = (name, v) => { const r = { name, cells: {} }; if (v !== null && typeof v === 'object') { for (const k of keysOf(v)) { const d = infoOf(v, k); if (d && d.enumerable) { put(k); r.cells['x' + k] = 'value' in d ? show(d.value, 4, []) : '(...)'; } } } else { plain = true; r.value = typeof v === 'function' ? show(v, 4, []) : typeof v === 'string' ? quote(v) : simple(v); } rows[rows.length] = r; };
      if (isMap) { first = '(iteration index)'; let i = 0; put('Key'); put('Value'); eachOf.Map(data, (v, k) => { rows[rows.length] = { name: text(i++), cells: { xKey: show(k, 4, []), xValue: show(v, 4, []) } }; }); } else if (can(() => sizeOf.Set(data))) { first = '(iteration index)'; let i = 0; eachOf.Set(data, v => row(text(i++), v)); } else for (const k of keysOf(data)) { const d = infoOf(data, k); if (d && d.enumerable && 'value' in d) row(k, d.value); }
      const use = isArray(only) ? only : cols, grid = [[first]]; for (const c of use) grid[0][grid[0].length] = text(c); if (plain) grid[0][grid[0].length] = 'Value'; for (const r of rows) { const g = [r.name]; for (const c of use) g[g.length] = r.cells['x' + text(c)] || ''; if (plain) g[g.length] = r.value || ''; grid[grid.length] = g; }
      const width = []; for (const g of grid) for (let i = 0; i < g.length; i++) width[i] = Math.max(width[i] || 0, g[i].length); let out = ''; for (let n = 0; n < grid.length; n++) { let l = ''; for (let i = 0; i < width.length; i++) l += (i ? ' | ' : '') + pad(grid[n][i], width[i]); out += (n ? '\n' : '') + l.trimEnd(); if (!n) { let d = ''; for (let i = 0; i < width.length; i++) d += (i ? '-|-' : '') + pad('', width[i], '-'); out += '\n' + d; } } print(out);
    }
    const c = self.console, say = (...a) => print(join(a)); c.log = c.info = c.warn = c.error = c.debug = c.dirxml = say; c.dir = v => print(typeof v === 'function' ? show(v, 0, []) : top(v)); c.table = table;
    c.group = c.groupCollapsed = (...a) => { if (a.length) say(...a); indent += '  '; }; c.groupEnd = () => { indent = cut(indent, 2); }; c.assert = (ok, ...a) => { if (!ok) print('Assertion failed' + (a.length ? ': ' + join(a) : '')); }; c.trace = (...a) => print('Trace' + (a.length ? ': ' + join(a) : '')); c.clear = () => {};
    c.count = l => { counts[key(l)] = (counts[key(l)] || 0) + 1; print(label(l) + ': ' + counts[key(l)]); }; c.countReset = l => { counts[key(l)] = 0; }; c.time = l => { times[key(l)] = clock(); }; c.timeLog = c.timeEnd = l => { if (key(l) in times) print(label(l) + ': ' + (clock() - times[key(l)]).toFixed(1) + ' ms'); };
    self.addEventListener('unhandledrejection', e => e.preventDefault()); each(() => post({ alive: 1 }), 200); post({ alive: 1 }); // a sign of life. When it stops, the code is in a loop
    const line = e => { const m = e && typeof e === 'object' && /:(\d+):\d+\)?(\n|$)/.exec(text(e.stack || '')); return m ? +m[1] : 0; }, WAIT = {};
    return async tests => {
      for (let i = 0; i < tests.length; i++) {
        let ran = false, ok = true, why = '', at = 0; const check = v => { ran = true; if (!v) ok = false; }; post({ start: i });
        try { if (await race([tests[i](check), new P(r => later(() => r(WAIT), 2000))]) === WAIT) { ok = false; why = 'It did not finish in 2 seconds.'; } } catch (e) { ok = false; why = e instanceof Error ? error(e) : 'It threw ' + show(e, 0, []); at = line(e); }
        if (ok && !ran) { ok = false; why = 'The test did not get to its check.'; } post({ i, ok, why, at });
      }
      post({ end: true });
    };
  }

  const BEFORE = `const __run=(${inside})();\n`, SKIP = BEFORE.split('\n').length - 1; // SKIP: how many lines stand before the person's first line

  window.IB_run = function (code, tests, done, quiet = 1000) { // quiet: how long the code can block its thread. With 2 seconds, a loop that fills the memory stops the whole page before we can stop it
    const src = `${BEFORE}${code}\n;__run([${tests.map(t => `async(check)=>{${t[1]}\n}`).join(',')}]);`, last = code.split('\n').length, url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    const results = [], logs = []; let w, timer = 0, over = false, now = -1; const place = n => n > SKIP && n <= SKIP + last ? `Line ${n - SKIP}: ` : '';
    const finish = error => { if (over) return; over = true; clearTimeout(timer); if (w) w.terminate(); URL.revokeObjectURL(url); done({ results: tests.map((t, i) => results[i] || { ok: false, why: i === now ? 'It did not finish.' : 'Not run.' }), error, logs }); };
    const watch = ms => { clearTimeout(timer); timer = setTimeout(() => finish(`Stopped: the code was busy for more than ${quiet / 1000} second${quiet === 1000 ? '' : 's'}. Look for a loop that never ends.`), ms); };
    try { w = new Worker(url); } catch { setTimeout(() => finish('This browser does not let a page run code here. Try another browser.')); return () => {}; }
    watch(8000); // the thread itself can need some time to start
    w.onmessage = ({ data: d }) => { if (over || !d || typeof d !== 'object') return; watch(quiet); if (typeof d.log === 'string') logs.push(d.log); else if (d.end) finish(''); else if (Number.isInteger(d.start)) now = d.start; else if (Number.isInteger(d.i) && d.i < tests.length && !results[d.i]) results[d.i] = { ok: d.ok === true, why: d.ok ? '' : (place(d.at) + String(d.why || 'The check is false.')).slice(0, 220) }; };
    w.onerror = e => { e.preventDefault(); finish(place(e.lineno) + String(e.message || 'The code does not start.').replace(/^Uncaught /, '')); };
    return () => finish('Stopped.');
  };
})();
