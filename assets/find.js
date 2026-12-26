// Does an answer say a point? The mock interview, source/check.js and source/test.js all use this file.
//   browser: IB_find.found('microtask|promise', answer)
//   Node:    const { found } = require('../assets/find.js'); found('microtask|promise', answer)
// It gives the words that it found, or false. It only looks for words. It does not understand the answer.
(function (root) {
  'use strict';
  const NOT = /\b(do|does|did|is|are|was|were|has|have|had|would|should|could|must|need)n'?t\b/gi;
  const LONG = [[/[‘’ʼ′`´]/g, "'"], [/\b(ca)n'?t\b|\b(ca)n not\b/gi, (x, a, b) => (a || b) + 'nnot'], [/\b(w)on't\b/gi, '$1ill not'], [NOT, '$1 not'], [/\b(it|that|there|what|who|here|he|she)'s\b/gi, '$1 is'], [/\b(you|we|they)'re\b/gi, '$1 are'], [/\b(i)'m\b/gi, '$1 am']];
  // The same answer in up to three forms, each on one line: as typed, with short forms made long (doesn't: does not), and without hyphens (re-render: re render)
  function forms(text) {
    const typed = String(text).replace(/\s+/g, ' '), // a line break counts as a space, because "." in an expression does not match it
      long = LONG.reduce((t, [from, to]) => t.replace(from, to), typed), open = long.replace(/(\p{L})[-‐‑](?=\p{L})/gu, '$1 ');
    return [...new Set([typed, long, open])];
  }
  // The first form that fits wins, so an expression that fits the typed text always fits
  function found(expression, text) {
    if (!text) return false; let re; try { re = new RegExp(expression, 'i'); } catch { return false; }
    for (const form of forms(text)) { const m = re.exec(form); if (m) return m[0] || true; } return false;
  }
  const all = { found, forms }; if (typeof module === 'object' && module.exports) module.exports = all; else root.IB_find = all;
})(typeof self === 'object' ? self : globalThis);
