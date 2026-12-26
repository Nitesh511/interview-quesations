// Runs SQL in the page with SQLite. SQLite is in assets/sqlite/ and loads only when somebody opens an SQL exercise.
//   IB_sql.run({ setup, run, look }, done)   done gets { result: { columns, rows, more }, changed } or { error }
//   IB_sql.same(rows, 'Asha, 900 / Bina, 700', ordered)   is it the right result?
// build.js uses work() too, for the tables that you see above the query.
(function () {
  'use strict';
  // This function also runs inside the Worker, so it must not use anything from outside.
  // Every call makes a new, empty database. All values come back as text.
  function work(SQL, job) {
    const MAX = 1000, db = new SQL.Database(), FLOAT = 2;
    const text = (v, float) => v === null ? 'NULL' : v instanceof Uint8Array ? `(${v.length} bytes)` : float && Number.isInteger(v) ? v + '.0' : String(v); // SQLite shows a REAL as 900.0
    function all(sql) { // runs every statement and gives the result of the last one that has columns
      let last = null; const before = db.exec('SELECT total_changes()')[0].values[0][0];
      for (const s of db.iterateStatements(sql)) {
        const columns = s.getColumnNames(), rows = [], pointer = Object.values(s).find(v => typeof v === 'number' && v > 1); let more = false;
        while (s.step()) { if (!columns.length) continue; if (rows.length === MAX) { more = true; break; } rows.push(s.get().map((v, i) => text(v, typeof v === 'number' && SQL._sqlite3_column_type(pointer, i) === FLOAT))); }
        if (columns.length) last = { columns, rows, more };
      }
      return { result: last, changed: db.exec('SELECT total_changes()')[0].values[0][0] - before };
    }
    try {
      all(job.setup || '');
      if (job.tables) return db.exec("SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid").flatMap(r => r.values).map(([name]) => ({ name, ...all(`SELECT * FROM "${name}"`).result }));
      const mine = all(job.run); return job.look ? { result: all(job.look).result, changed: mine.changed } : mine;
    } catch (e) { return { error: e.message }; } finally { db.close(); }
  }
  const write = rows => rows.length ? rows.map(r => r.join(', ')).join(' / ') : 'no rows';
  // Two results are the same when their values are the same. 900 and 900.0 are the same number.
  const value = s => /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(s) ? String(+(+s).toPrecision(12)) : s, cells = t => t === 'no rows' ? [] : t.split(' / ').map(r => r.split(', ').map(value).join(', '));
  const same = (rows, want, ordered) => { const a = cells(write(rows)), b = cells(want); if (!ordered) { a.sort(); b.sort(); } return a.length === b.length && a.every((x, i) => x === b[i]); };
  if (typeof window === 'undefined') { module.exports = { work, write, same }; return; }

  // The words of SQLite, and what to do now
  const HELP = [
    [/no such column/, 'Check the spelling, and check that this table has the column. A text needs single quotes: \'Asha\'.'], [/no such table/, 'Check the spelling. The names of the tables are above.'], [/ambiguous column name/, 'Two tables have a column with this name. Write the table in front of it: users.id'],
    [/incomplete input/, 'The statement stops too early. A bracket, a quote or the last part is missing.'], [/unrecognized token/, 'SQLite does not know this sign. Check your quotes.'], [/syntax error/, 'Look at this word and at the word just before it. Often a comma or a keyword is missing, or the order of the parts is wrong.'],
    [/misuse of aggregate|misuse of window/, 'WHERE cannot use COUNT, SUM or AVG. Use HAVING after GROUP BY.'], [/no such function/, 'SQLite does not have this function. Other databases can have it.'], [/wrong number of arguments/, 'This function needs another number of values.'],
    [/UNIQUE constraint/, 'This value is already in the table, and it must be there only once.'], [/NOT NULL constraint/, 'This column needs a value.'], [/FOREIGN KEY constraint/, 'The other table has no row with this value, or another row still needs this one.'], [/CHECK constraint/, 'A rule of the table does not allow this value.'],
    [/values for .* columns|has \d+ columns but/, 'Give one value for each column.'], [/same number of result columns/, 'Both SELECTs need the same number of columns.'], [/HAVING/, 'HAVING needs GROUP BY.'], [/already exists/, 'This name is already used.'],
  ];
  const plain = m => { const help = (HELP.find(([find]) => find.test(m)) || [])[1]; return `SQLite says: ${m}.${help ? ' ' + help : ''}`; };

  function inside() { lib()().then(SQL => { onmessage = e => postMessage(work(SQL, e.data)); postMessage('ready'); }, e => postMessage({ broken: String(e) })); }
  const here = document.currentScript.src, LIMIT = 2000; let worker = null, busy = null;
  function load() { // gives a promise of a Worker that is ready
    if (worker) return worker;
    const script = window.IB_sqlite ? Promise.resolve() : new Promise((yes, no) => { const s = document.createElement('script'); s.src = new URL('sqlite/sqlite.js', here); s.onload = yes; s.onerror = () => { s.remove(); no(new Error('The file assets/sqlite/sqlite.js is missing.')); }; document.head.append(s); });
    const mine = worker = script.then(() => new Promise((yes, no) => {
      const url = URL.createObjectURL(new Blob([`const lib=${window.IB_sqlite};${work};(${inside})()`], { type: 'text/javascript' })), w = new Worker(url), bad = m => { w.terminate(); no(new Error(m)); };
      w.onmessage = e => { URL.revokeObjectURL(url); if (e.data === 'ready') yes(w); else bad(e.data.broken); }; w.onerror = e => bad(e.message || 'The browser did not start it.');
    })); mine.catch(() => { if (worker === mine) worker = null; }); return mine;
  }
  function run(job, done) { // gives a function that stops it
    let over = false, timer = 0, w = null; const end = r => { if (over) return; over = true; clearTimeout(timer); busy = null; done(r); }, kill = () => { if (w) { w.terminate(); worker = null; } };
    if (busy) busy(); busy = () => { if (over) return; over = true; clearTimeout(timer); busy = null; kill(); };
    load().then(x => { if (over) return; w = x; w.onmessage = e => end(e.data.error ? { error: plain(e.data.error) } : e.data); w.onerror = e => { e.preventDefault(); kill(); end({ error: 'Stopped: ' + (e.message || 'SQLite had a problem.') }); };
      timer = setTimeout(() => { kill(); end({ error: `Stopped: the query was busy for more than ${LIMIT / 1000} seconds. Look for a recursion without an end, or a JOIN without ON.` }); }, LIMIT); w.postMessage(job); }, e => end({ error: 'SQLite did not start. ' + e.message }));
    return busy;
  }
  window.IB_sql = { load, run, same, write };
})();
