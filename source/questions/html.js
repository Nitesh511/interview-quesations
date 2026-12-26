// HTML questions, basic to hard. The format is in AGENTS.md, sections 5 and 6.

// Shared style of the live pictures here. Colours come from assets/style.css; the second value is used when one is missing.
// .p is one part of the picture: a title in code letters, the real thing, and a short note.
const S = `
:host{--g:var(--good,#0b6b3b);--r:var(--bad,#b8232b);--b:var(--now,#1857cc);--w:var(--wait,#7d4b00);--bg:var(--board,Canvas);--m:var(--mono,ui-monospace,Consolas,Menlo,monospace);--l:color-mix(in srgb,currentColor 32%,transparent);--f:color-mix(in srgb,currentColor 9%,transparent)}
*,::before,::after{box-sizing:border-box}
.s{container:stage/inline-size;width:100%;font-weight:500;font-size:14px;line-height:1.35;text-align:left}
.s p{margin:0}
.k{display:block;font:600 12.5px/1.35 var(--m);overflow-wrap:anywhere}
.s .note{display:block;margin:0;font-size:13px;line-height:1.3}
.gal{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:10px}
.p{border:2px solid var(--t,var(--l));border-radius:10px;padding:8px 10px;min-width:0;transition:opacity .25s}
.p>.k{margin-bottom:6px}.p>.note{margin-top:6px}
.t{border:2px solid var(--t,var(--l));background:color-mix(in srgb,var(--t,currentColor) 14%,transparent);border-radius:6px;padding:3px 8px}
.ok{--t:var(--g)}.no{--t:var(--r)}.nw{--t:var(--b)}.wt{--t:var(--w)}
.rows{display:grid;gap:7px}
.rows .p{display:grid;grid-template-columns:9.5em minmax(0,1fr) 13em;gap:2px 12px;align-items:center;padding:6px 10px}
.rows .p>*{margin:0}
@container stage (max-width:460px){.gal{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px}.p{padding:7px 8px}.s .note{font-size:12.5px}.rows .p{grid-template-columns:auto minmax(0,1fr);gap:4px 10px}.rows .p>.note{text-align:right}.rows .p>.d{grid-column:1/-1;grid-row:2}}`;
const part = ([title, inside, note, tone = '']) => `<section class="p ${tone}"><b class="k">${title}</b><div class="d">${inside}</div><span class="note">${note}</span></section>`;
const gal = (cols, narrow, items) => `<div class="s"><div class="gal" style="--c:${cols};--n:${narrow}">${items.map(part).join('')}</div></div>`;
const rows = items => `<div class="s"><div class="rows">${items.map(part).join('')}</div></div>`;
const upTo = n => `.p:nth-child(n+${n + 1}){opacity:.2}`;                 // parts 1 to n are shown, the rest is faint
const svg = s => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90">${s}</svg>`);
const hill = svg('<rect width="160" height="90" fill="#9cc9ee"/><circle cx="122" cy="26" r="12" fill="#ffd15c"/><path d="M0 90 55 22 110 90z" fill="#5b7796"/><path d="M55 22 41 39l9-2 6 5 6-6 7 2z" fill="#fff"/><path d="M75 90l35-40 50 40z" fill="#435d79"/>');
const wave = svg('<rect width="160" height="90" fill="#e6ddf6"/><path d="M0 50q20-24 40 0t40 0 40 0 40 0" fill="none" stroke="#7a55c7" stroke-width="7"/>');
const dots = 'iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAt0lEQVR42mPQzn/AgAdraOc/SACyG6A4ASqGUw8uCZDGy9r5D/7jwJehaggaKKGd/2A3HoPQ8W6oHqwGgiSuk2AYDF9HNhTZwN1kGIbsUhQDE7ApbFnz9n/hvFfEGpqAbCDWCJi6/cN/ENh54et/m6pHhAy8DDNQA5cimIEg8O7LX2Jcq4HTu+gGwgAB1yYwQBMs0QYScG0DTQykupepHilUTzY0SdhUz3o0KRyoXnzRpICluAoAAEoWok5yOYx6AAAAAElFTkSuQmCC';
const play = '<svg viewBox="0 0 20 20" class="pic"><circle cx="10" cy="10" r="9.5" fill="#2b6fe0"/><path d="M7.5 5v10l7.5-5z" fill="#fff"/></svg>';

// A time bar for "make it faster" questions. parts: [name in the bar, what is slow, how to fix it]. The options change the widths with --x (percent).
const speed = (head, goal, parts) => `<div class="s"><div class="hd"><span>${head}</span><b class="tt"></b></div><div class="bar">${parts.map(([n], i) => `<i class="q${i + 1}">${i + 1}<s> ${n}</s></i>`).join('')}<u><em>good: ${goal}</em></u></div><div class="fx">${parts.map(([, bad, fix], i) => `<div class="q${i + 1}"><b class="nr">${i + 1}</b><span>${bad}</span><b class="k">${fix}</b></div>`).join('')}</div></div>`;
const SPEED = S + `.hd{display:flex;justify-content:space-between;align-items:baseline;font-size:15px;font-weight:600}.tt{font-size:27px;line-height:1.1;white-space:nowrap}
.bar{display:flex;height:38px;position:relative;margin:6px 0 30px}.bar i{width:calc(var(--x)*1%);flex:none;overflow:hidden;white-space:nowrap;background:var(--t);color:var(--bg);border-right:3px solid var(--bg);border-radius:6px;font:700 14px/38px var(--print,sans-serif);text-align:center;transition:width .5s,background .5s;position:relative;z-index:1}.bar s{text-decoration:none}
.bar u{position:absolute;left:var(--goal);top:-5px;bottom:-24px;border-left:3px dashed;text-decoration:none}.bar em{position:absolute;bottom:0;left:7px;white-space:nowrap;font:700 13.5px/1.2 var(--print,sans-serif)}
[class^=q]{--t:var(--r)}.fx{display:grid;gap:7px}.fx div{display:grid;grid-template-columns:24px minmax(0,1fr) minmax(0,1.35fr);gap:0 9px;align-items:center;font-size:14.5px}.fx div{min-height:26px}.nr{width:24px;height:24px;border-radius:50%;background:var(--t);color:var(--bg);display:grid;place-items:center;font-size:13px}
.fx .k{visibility:hidden;color:var(--g);font-size:13px}.fx .k::before{content:"✓ "}
@container stage (max-width:460px){.fx div{grid-template-columns:22px minmax(0,1fr);font-size:13.5px;min-height:36px}.nr{width:22px;height:22px;grid-row:1/3}.fx .k{font-size:12px;grid-column:2}.bar i{font-size:12.5px}}`;
const fixed = (...n) => n.map(i => `.q${i}{--t:var(--g)}.fx .q${i} .k{visibility:visible}`).join('');   // these parts are fixed

module.exports = [
  // ---------- basic ----------
  {
    id: 'html-tag-element-attribute', level: 1,
    q: 'What are a tag, an element and an attribute?',
    a: 'A tag is the name in angle brackets, such as <a>. An element is the whole piece: opening tag, content and closing tag. An attribute is extra information in the opening tag, such as href. Some elements, such as img and br, have no content and no closing tag.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="ln"><span class="w1">element</span><b class="c a1">&lt;a</b><b class="c a2">href="/home"</b><b class="c a1b">&gt;</b><b class="c a3">Go home</b><b class="c a4">&lt;/a&gt;</b><span class="w2">opening tag</span><span class="w3">content</span><span class="w4">closing tag</span><span class="w5">attribute</span></div><div class="vo"><b class="c">&lt;img src="cat.jpg" alt="A cat"&gt;</b><span class="note">No content, no closing tag</span></div></div>`,
      css: S + `.ln{display:grid;grid-template-columns:repeat(5,auto);justify-content:center;column-gap:1px;row-gap:5px;text-align:center}
.c{font:600 clamp(14px,4.9cqi,30px)/1.5 var(--m);border-radius:4px;padding:0 .12em}
.w1,.w2,.w3,.w4,.w5{font-size:clamp(11.5px,2.4cqi,14px);line-height:1.2;padding:3px 1px;color:inherit;font-weight:600}
.w1{grid-area:1/1/2/-1;border-bottom:3px solid var(--g)}
.w2{grid-area:3/1/4/4;border-top:3px solid var(--b)}.w3{grid-area:3/4;border-top:3px solid var(--l)}.w4{grid-area:3/5;border-top:3px solid var(--b);width:min-content;min-width:100%}.w5{grid-area:4/2;border-top:3px solid var(--w)}
.w1,.w2,.w3,.w4,.w5,.vo{visibility:hidden}
.a1,.a1b,.a4{background:color-mix(in srgb,var(--b) 16%,transparent)}.a2{background:color-mix(in srgb,var(--w) 20%,transparent)}
.vo{margin-top:12px;text-align:center}.vo .c{font-size:clamp(12.5px,3.2cqi,19px)}`,
      options: [
        { name: 'Tags', css: '.w2,.w4{visibility:visible}', say: 'Tags are the names in angle brackets. One opens, one closes.' },
        { name: 'Attribute', css: '.w2,.w4,.w5{visibility:visible}', say: 'An attribute is extra information in the opening tag.' },
        { name: 'Element', css: '.w1,.w2,.w3,.w4,.w5{visibility:visible}', say: 'The element is everything: tags, attributes and content.' },
        { name: 'Without a closing tag', css: '.w1,.w2,.w3,.w4,.w5,.vo{visibility:visible}', say: 'Some elements are only one tag: img, br, input, meta, link.' },
      ],
    },
    trap: 'If you forget a closing tag, the browser shows no error. It guesses where the element ends, and the layout can break. Also, <div /> does not close a div in HTML.',
    points: [['An element is the tags and the content', 'element|whole|content'], ['An attribute gives extra information', 'attribute'], ['Some elements have no closing tag', 'no closing|self.?clos|void|img|br\\b']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax',
  },
  {
    id: 'html-doctype', level: 1,
    q: 'Why do we write <!doctype html> at the top of a page?',
    a: 'It tells the browser to use standards mode, so the page follows the modern HTML and CSS rules. Without it the browser uses quirks mode, which copies the behaviour of very old browsers, and the layout can look wrong.',
    pic: {
      kind: 'compare', heads: ['With doctype', 'No doctype'],
      rows: [['Mode', 'standards', 'quirks (very old rules)'], ['Follows modern CSS rules', 'yes', 'not all'], ['CSS "width: 200" without px', 'ignored, a mistake', 'used as 200px'], ['document.compatMode', 'CSS1Compat', 'BackCompat']],
      say: ['The doctype switches on standards mode.', 'Without it, the browser copies browsers from the 1990s.', 'So the same CSS can give a different page.', 'You can check the mode in the console.'],
    },
    code: '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>My page</title>\n  </head>\n  <body>Hello</body>\n</html>', lang: 'html',
    trap: 'The doctype is not a tag and it does not say "HTML version 5". Its only work is to switch on standards mode. It must be the first thing in the file.',
    points: [['It switches on standards mode', 'standard'], ['Without it: quirks mode, old rules', 'quirk|old']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Quirks_mode_and_standards_mode',
  },
  {
    id: 'html-semantic-elements', level: 1,
    q: 'What are semantic elements, and why do we use them?',
    a: 'Semantic elements have names that say what they are for: header, nav, main, article, footer. A div says nothing. Screen readers can jump between these parts, search engines understand the page better, and other developers read the code more easily.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="pg"><div class="t x1"></div><div class="t x2"></div><div class="t x3"><div class="t x4"></div><div class="t x4b"></div></div><div class="t x5"></div><div class="t x6"></div></div></div>',
      css: S + `.pg{display:grid;grid-template:auto 1fr auto/7.6em minmax(0,1fr) 7.6em;gap:6px;height:236px}
.x1,.x6{grid-column:1/-1}.x3{display:grid;grid-template-rows:auto 1fr 1fr;gap:5px}
.pg .t::before{font:600 14px/1.4 var(--m);content:"<div>"}
.pg .t::after{display:block;font-size:12.5px;line-height:1.25}
.x4b::before,.x4::before{font-size:13px!important}
@container stage (max-width:460px){.pg{grid-template-columns:5.2em minmax(0,1fr) 5.2em;height:262px;gap:5px}.pg .t{padding:3px 5px}.pg .t::before{font-size:12.5px}}`,
      options: [
        { name: 'Only div', css: '.pg .t{--t:var(--r)}', say: 'All boxes are div. Nobody knows what they are for.' },
        { name: 'Semantic elements', css: '.pg .t{--t:var(--b)}.x1::before{content:"<header>"!important}.x2::before{content:"<nav>"!important}.x3::before{content:"<main>"!important}.x4::before,.x4b::before{content:"<article>"!important}.x5::before{content:"<aside>"!important}.x6::before{content:"<footer>"!important}', say: 'The page looks the same, but now each part has a real name.' },
        { name: 'What each name says', css: '.pg .t{--t:var(--g)}.x1::before{content:"<header>"!important}.x1::after{content:"logo and title"}.x2::before{content:"<nav>"!important}.x2::after{content:"menu links"}.x3::before{content:"<main>"!important}.x4::before,.x4b::before{content:"<article>"!important}.x4::after,.x4b::after{content:"one full piece, like a post"}.x5::before{content:"<aside>"!important}.x5::after{content:"extra text"}.x6::before{content:"<footer>"!important}.x6::after{content:"contact, copyright"}', say: 'The name tells people, screen readers and search engines what it is.' },
      ],
    },
    trap: 'section or article? An article is complete alone, such as a post or a product. A section is one part of a bigger text, with its own heading. For a box that is only for style, a div is still right.',
    points: [['The name says what the part is for', 'name|meaning|what (it|they)|describe|purpose'], ['Helps screen readers', 'screen reader|accessib|blind'], ['Helps search engines and developers', 'search|seo|developer|read']],
    src: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics',
  },
  {
    id: 'html-block-inline', level: 1,
    q: 'What is the difference between block and inline elements?',
    a: 'A block element, such as div or p, starts on a new line and takes the full width. An inline element, such as span or a, stays in the line and is only as wide as its text. Width and height do not work on it.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['Block', '<div class="t e">div</div><p class="t e">p</p><h3 class="t e">h1 to h6</h3>', 'new line, full width'],
        ['Inline', 'Some text with <span class="t e">span</span> and <a class="t e">a</a> and <strong class="t e">strong</strong> in the same line.', 'same line, only as wide as the text'],
      ]),
      css: S + `.d{height:142px;line-height:2.1}.d .e{font-size:14px;line-height:1.5;margin:0 0 6px}.d>div.e,.d>p.e,.d>h3.e{padding:5px 10px}.d>span,.d>a,.d>strong{margin:0;padding:2px 7px}.p:nth-child(1){--t:var(--b)}.p:nth-child(2){--t:var(--g)}
@container stage (max-width:460px){.d{height:172px}}`,
      options: [
        { name: 'Block', css: upTo(1), say: 'Each block element starts on a new line and fills it.' },
        { name: 'Inline', css: '.p:nth-child(1){opacity:.2}', say: 'Inline elements stay in the text, like words.' },
        { name: 'width: 90px on all', css: '.d .e{width:90px;height:34px}.p:nth-child(1)>.note::after{content:". Width works"}.p:nth-child(2)>.note::after{content:". Width does nothing"}', say: 'All get width: 90px. Block obeys. Inline does not.' },
      ],
    },
    trap: 'img, button and input sit in the line, but width and height do work on them. And CSS can change any element with display.',
    points: [['Block: new line, full width', 'new line|full width|whole|own line|entire|starts on'], ['Inline: stays in the line', 'inline'], ['Width and height do not work on inline', 'width']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model',
  },
  {
    id: 'html-id-class', level: 1,
    q: 'What is the difference between an id and a class?',
    a: 'An id is for one element on the page, so it must be unique. A class can be on many elements, and one element can have many classes. For style I use classes. An id also works as a link target and connects a label to its input.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="row"><div class="t f">Apple<i>class="fruit"</i></div><div class="t f" id="best">Mango<i>class="fruit"</i><i>id="best"</i></div><div class="t f">Banana<i>class="fruit"</i></div><div class="t">Potato<i>no name</i></div></div><div class="css k"><span class="q1">.fruit { … } <em>class: many</em></span><span class="q2">#best { … } <em>id: only one</em></span></div></div>`,
      css: S + `.row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.row .t{padding:9px 12px;font-weight:600;font-size:15px;min-height:84px}.row i{display:block;font:500 12px/1.5 var(--m)}
.css{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;font-size:15px}.css span{border:2px solid var(--t);border-radius:8px;padding:6px 12px;visibility:hidden}.css em{font:500 14px/1.3 inherit;font-family:inherit;margin-left:8px}.css .q1{--t:var(--b)}.css .q2{--t:var(--g)}
@container stage (max-width:460px){.row{grid-template-columns:1fr 1fr;gap:8px}.row .t{min-height:74px;padding:7px 10px}}`,
      options: [
        { name: 'HTML', css: '', say: 'Three things have the class fruit. One also has the id best.' },
        { name: '.fruit', css: '.fruit,.f{--t:var(--b)}.css .q1{visibility:visible}', say: 'The dot finds a class. All three match.' },
        { name: '#best', css: '.f{--t:var(--b)}#best{--t:var(--g);outline:3px solid var(--g);outline-offset:-3px}.css span{visibility:visible}', say: 'The # finds an id. Only one element has it.' },
      ],
    },
    trap: 'If two elements have the same id, the browser shows no error, but label, links and getElementById use only the first one.',
    points: [['An id is unique', 'unique|one element|only one|once|single|one time'], ['A class can be on many elements', 'many|more than one|reus|multiple|several|shared'], ['Use classes for style', 'style|css']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id',
  },
  {
    id: 'html-dom', level: 1,
    q: 'What is the DOM?',
    a: 'The DOM is the page in the memory of the browser. The browser reads the HTML text and makes a tree of objects, one for each element. JavaScript can read and change this tree, and the browser then updates the screen.',
    pic: {
      kind: 'tree', tree: 'document(html(head(title),body(h1,ul(li 1,li 2))))',
      steps: [
        { now: ['document'], say: 'The browser reads the HTML text and starts a tree.' },
        { now: ['html', 'head', 'body'], say: 'Elements inside an element become its children.' },
        { now: ['title', 'h1', 'ul', 'li 1', 'li 2'], say: 'Each element is one object in the tree.' },
        { good: ['li 2'], off: ['head', 'title'], tag: { 'li 2': 'text = "Tea"' }, say: 'JavaScript changes one object. The screen changes too.' },
        { now: ['document', 'html', 'head', 'body', 'title', 'h1', 'ul', 'li 1'], good: ['li 2'], tag: { document: 'the DOM', 'li 2': 'changed by JS' }, say: 'DOM: a living tree of the page, which JavaScript can change.' },
      ],
    },
    code: "const item = document.querySelector('li:last-child')\nitem.textContent = 'Tea'", lang: 'js',
    trap: 'The DOM is not the same as "View source". View source shows the text from the server. The DOM shows the page now, after JavaScript changed it.',
    points: [['A tree of objects made from the HTML', 'tree|object'], ['JavaScript can read and change it', 'javascript|js\\b|script'], ['The screen updates after a change', 'screen|update|change']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model',
  },
  {
    id: 'html-form-elements', level: 1,
    q: 'Which form elements do you know, and when do you use each one?',
    a: 'input for one line of text, textarea for many lines, select for one choice from a long list. Checkboxes when many answers are possible, radio buttons when only one is. And button to send. The type of an input, such as email or number, gives phones the right keyboard.',
    pic: {
      kind: 'live',
      html: gal(3, 2, [
        ['&lt;input&gt;', '<input value="Sita" aria-label="Name">', 'one line: name, email, date', 'nw'],
        ['&lt;textarea&gt;', '<textarea rows="2" aria-label="Message">Hello, I want to buy tea.</textarea>', 'many lines: a message', 'nw'],
        ['&lt;select&gt;', '<select aria-label="City"><option>Pokhara</option><option>Kathmandu</option><option>Dharan</option></select>', 'one from a long list', 'wt'],
        ['type="checkbox"', '<label><input type="checkbox" checked> Tea</label><label><input type="checkbox" checked> Milk</label>', 'many answers, or yes and no', 'wt'],
        ['type="radio"', '<label><input type="radio" name="pay" checked> Cash</label><label><input type="radio" name="pay"> Card</label>', 'only one answer', 'wt'],
        ['&lt;button&gt;', '<button type="button">Send</button>', 'sends the form', 'ok'],
      ]),
      css: S + `.p{padding:6px 10px}.p>.k{margin-bottom:4px}.p>.note{margin-top:4px}.d{height:50px;display:flex;align-items:center;gap:4px 14px;flex-wrap:wrap}.d input:not([type]),.d textarea,.d select{width:100%;font-size:15px;line-height:1.3;padding:6px 9px;border:2px solid var(--l);border-radius:6px;background:var(--bg);color:inherit;resize:none}.d textarea{padding:3px 9px}.d label{display:flex;gap:6px;align-items:center;font-size:15px;cursor:pointer}.d [type=checkbox],.d [type=radio]{width:18px;height:18px;margin:0;accent-color:var(--b)}.d button{font-size:15px;font-weight:600;padding:8px 18px;border:0;border-radius:7px;background:var(--g);color:var(--bg)}
@container stage (max-width:460px){.gal{gap:5px}.p{padding:4px 7px}.d{height:46px;gap:2px 8px}.d label{font-size:14px;gap:4px}.s .p>.note{font-size:12px;line-height:1.2;min-height:2.4em}}`,
      options: [
        { name: 'Text', css: upTo(2), say: 'For text: input has one line, textarea has many.' },
        { name: 'Choices', css: upTo(5), say: 'For choices: select, checkbox for many, radio for one.' },
        { name: 'Send', css: '', say: 'Text, choices, and a button to send. Try them.' },
      ],
    },
    code: '<form action="/order" method="post">\n  <label>Email <input type="email" name="email"></label>\n  <fieldset>\n    <legend>How do you pay?</legend>\n    <label><input type="radio" name="pay" value="cash"> Cash</label>\n    <label><input type="radio" name="pay" value="card"> Card</label>\n  </fieldset>\n  <button>Send</button>\n</form>', lang: 'html',
    trap: 'A field without a name attribute is not sent. Radio buttons need the same name, or the person can choose all of them. A button in a form sends it, so write type="button" for other buttons.',
    points: [['input and textarea for text', 'input|textarea'], ['Checkbox: many answers', 'checkbox'], ['Radio: only one answer', 'radio'], ['The right type helps phones', 'type|keyboard|keyboard|right type']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Basic_native_form_controls',
  },
  {
    id: 'html-form-label', level: 1,
    q: 'How do you make a form field that everyone can use?',
    a: 'Give every field a real label: the for of the label is the id of the input. Then a screen reader says the name, and a click on the label selects the field. A placeholder is not a label. Connect the error text with aria-describedby.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="fm"><label class="lb" for="ph">Phone number</label><b class="n1 k">&lt;label for="phone"&gt;</b><div class="in"><input class="i0" placeholder="Phone number" aria-label="Phone number"><input class="i1" id="ph" value="98" aria-describedby="er"></div><b class="n2 k">&lt;input id="phone"&gt;</b><span class="er" id="er">Write all 10 numbers.</span><b class="n3 k">aria-describedby=<wbr>"error"</b></div><div class="bub t"></div></div>`,
      css: S + `.fm{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 18px;align-items:center;max-width:560px}
.lb{font-weight:600;font-size:16px;cursor:pointer}.fm input{width:100%;font:16px/1.3 inherit;font-family:inherit;font-size:16px;padding:8px 10px;border:2px solid var(--l);border-radius:7px;background:transparent;color:inherit}.fm input::placeholder{color:inherit;opacity:.65}
.er{font-weight:600}.er::before{content:"✕ ";color:var(--r)}
.fm>*{visibility:hidden}.fm .in{visibility:visible}.i1{display:none}.fm .k{border-left:3px solid var(--g);padding:4px 0 4px 8px;font-size:13px}
.bub{margin-top:14px;font-size:15px;padding:8px 12px;max-width:560px}
@container stage (max-width:460px){.fm{gap:6px 10px}.fm .k{font-size:12px}}`,
      options: [
        { name: 'Only a placeholder', css: '.bub{--t:var(--w)}.bub::before{content:"It looks fine while the field is empty."}', say: 'The grey text inside is a placeholder, not a label.' },
        { name: 'After you type', css: '.i0{display:none}.i1{display:block}.fm .i1{border-color:var(--r)}.bub{--t:var(--r)}.bub::before{content:"✕ The name is gone. Which number must I write?"}', say: 'You type, and the placeholder disappears.' },
        { name: 'With a label', css: '.i0{display:none}.i1{display:block}.lb,.n1,.n2{visibility:visible}.bub{--t:var(--g)}.bub::before{content:"✓ Always visible. Read aloud. A click on it selects the field."}', say: 'The label is connected: for and id are the same.' },
        { name: 'With an error text', css: '.i0{display:none}.i1{display:block}.fm>*{visibility:visible}.fm .i1{border-color:var(--r)}.bub{--t:var(--g)}.bub::before{content:"✓ Name, field and mistake are connected. All three are read aloud."}', say: 'Label for the name, aria-describedby for the mistake. Click the label.' },
      ],
    },
    code: '<label for="phone">Phone number</label>\n<input id="phone" type="tel" name="phone"\n       aria-describedby="error">\n<p id="error">Write all 10 numbers.</p>', lang: 'html',
    trap: 'Do not show a mistake only with red colour. Some people do not see the colour, so write it in words too.',
    points: [['Every field has a label', 'label'], ['for and id connect them', '\\bfor\\b|\\bid\\b|connect'], ['A placeholder is not a label', 'placeholder']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label',
  },
  {
    id: 'html-accordion', level: 1,
    q: 'How do you make an accordion without JavaScript?',
    a: 'With details and summary. The summary is always visible, and a click on it opens the rest. The keyboard works too, without extra code. When several details have the same name, only one of them can be open, and that is an accordion. The open attribute shows one from the start.',
    pic: {
      kind: 'live',
      html: gal(3, 1, [
        ['&lt;details&gt;', '<details><summary>Do you send tea?</summary>Yes, to all cities.</details>', 'closed: you see the summary', 'nw'],
        ['&lt;details open&gt;', '<details open><summary>Do you send tea?</summary>Yes, to all cities.</details>', 'open: you see all of it', 'nw'],
        ['name="faq"', '<details name="faq"><summary>Do you send tea?</summary>Yes, to all cities.</details><details name="faq" open><summary>What does it cost?</summary>100 rupees.</details><details name="faq"><summary>How long?</summary>Two days.</details>', 'same name: only one is open', 'ok'],
      ]),
      css: S + `.p>.k{font-size:14px}.d{height:122px;font-size:14px}details{border:2px solid color-mix(in srgb,var(--t) 45%,transparent);border-radius:7px;padding:4px 8px;margin-bottom:5px;line-height:1.4}details[open]{border-color:var(--t);background:color-mix(in srgb,var(--t) 13%,transparent)}summary{font-weight:700;cursor:pointer}summary::marker{color:var(--t)}
@container stage (max-width:460px){.d{height:auto}.p:nth-child(3) .d{min-height:116px}}`,
      options: [
        { name: 'Closed', css: upTo(1), say: 'The summary is visible. Click it: the browser opens it.' },
        { name: 'Open', css: upTo(2), say: 'With the open attribute it is open from the start.' },
        { name: 'Accordion', css: '', say: 'Same name: one opens, the other closes. Try it.' },
      ],
    },
    code: '<details name="faq" open>\n  <summary>Do you send tea?</summary>\n  <p>Yes, to all cities.</p>\n</details>\n<details name="faq">\n  <summary>What does it cost?</summary>\n  <p>100 rupees.</p>\n</details>', lang: 'html',
    trap: 'The name attribute works in all big browsers since September 2024. In an older browser it still opens and closes, but more than one can be open.',
    points: [['details and summary', 'details.*summary|summary.*details'], ['A click on the summary opens it', 'click|open'], ['Same name: only one is open', 'same name|name']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details',
  },
  {
    id: 'html-phone-email-link', level: 1,
    q: 'How do you make a link that calls a phone number or writes an email?',
    a: 'It is a normal link, only the start of the href is different. With tel: a phone opens the call screen with the number. With mailto: the email program opens with the address. I can also add a subject. The phone number needs the plus and the country code.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['href="tel:…"', '<span class="ln">Call us</span><span class="ar">↓</span><div class="ap"><b>+1 202 555 0123</b><span class="ca">Call</span></div>', 'the phone is ready to call', 'ok'],
        ['href="mailto:…"', '<span class="ln">Write to us</span><span class="ar">↓</span><div class="ap ml"><span><i>To</i> tea@example.com</span><span><i>Subject</i> Tea</span></div>', 'the email is ready to write', 'nw'],
      ], ).replace(/<\/div>$/, '<div class="hr k"><span>&lt;a href="tel:+12025550123"&gt;</span><span>&lt;a href="mailto:tea@example.com?subject=Tea"&gt;</span></div></div>'),
      css: S + `.p>.k{font-size:14.5px}.d{display:grid;justify-items:center;gap:2px;align-content:start}.ln{color:var(--b);text-decoration:underline;font-weight:600;font-size:16px}.ar{font-size:19px;line-height:1}
.ap{border:2px solid currentColor;border-radius:10px;padding:9px 12px;width:min(100%,220px);height:88px;display:grid;gap:7px;align-content:center;justify-items:center;font-size:15px}.ca{background:var(--g);color:var(--bg);font-weight:700;border-radius:99px;padding:4px 22px}
.ml{justify-items:stretch}.ml span{border-bottom:2px solid var(--l);padding-bottom:3px;overflow-wrap:anywhere}.ml i{font-style:normal;opacity:.75;font-size:13px;margin-right:4px}
.hr{display:grid;gap:5px;margin-top:11px;font-size:13.5px}.hr span{border-left:4px solid var(--g);padding:2px 0 2px 9px}.hr span+span{border-color:var(--b)}
@container stage (max-width:460px){.p>.k{font-size:12.5px}.ap{padding:7px;font-size:13px;height:94px}.ca{padding:3px 16px}.hr{font-size:12px}.p>.note{min-height:2.6em}}`,
      options: [
        { name: 'tel:', css: upTo(1) + '.hr span+span{visibility:hidden}', say: 'tel: opens the call screen with the number.' },
        { name: 'mailto:', css: '', say: 'mailto: opens a new email. The address is already there.' },
      ],
    },
    code: '<a href="tel:+12025550123">+1 202 555 0123</a>\n\n<a href="mailto:tea@example.com?subject=Green%20tea">\n  tea@example.com\n</a>', lang: 'html',
    trap: 'A computer may have no program for calls or email, and then nothing happens. So show the number and the address as text too. In the subject, write a space as %20.',
    points: [['tel: for a phone number', 'tel'], ['mailto: for an email', 'mailto'], ['Plus and country code', 'country|plus|\\+']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a',
  },
  {
    id: 'html-image-alt', level: 1,
    q: 'What do you write in the alt of an image?',
    a: 'Alt is the text that replaces the image. Screen readers say it, and the browser shows it when the image does not load. I describe what the image tells the reader. For a picture that is only decoration I write an empty alt, so screen readers skip it.',
    pic: {
      kind: 'live',
      html: gal(3, 1, [
        ['no alt', `<img class="ok1" src="${hill}"><img class="bad1" src="data:,x">`, '<span class="say">“img-2041.jpg”</span>', 'no'],
        ['alt="Snow on a mountain at sunrise"', `<img class="ok1" src="${hill}" alt="Snow on a mountain at sunrise"><img class="bad1" src="data:,x" alt="Snow on a mountain at sunrise">`, '<span class="say">“Snow on a mountain at sunrise”</span>', 'ok'],
        ['alt="" for decoration', `<img class="ok1" src="${wave}" alt=""><img class="bad1" src="data:,x" alt="">`, '<span class="say">(says nothing, and that is right)</span>', 'ok'],
      ]),
      css: S + `.p>.k{min-height:2.7em}.d{height:92px}.d img{width:100%;height:92px;object-fit:cover;border-radius:6px;display:block}.d .bad1{display:none;border:2px dashed var(--l);padding:4px;font-size:14px}
.say{display:block;font-size:13.5px;font-weight:600;border-radius:8px;padding:5px 8px;background:color-mix(in srgb,var(--t) 14%,transparent);min-height:3.2em}.say::before{content:"Screen reader: ";font-weight:400}
@container stage (max-width:460px){.gal{gap:6px}.p{display:grid;grid-template-columns:96px minmax(0,1fr);gap:3px 10px;padding:6px 8px}.p>*{margin:0!important}.p>.k{min-height:0;grid-column:2}.d{grid-area:1/1/3/2;height:72px}.d img{height:72px}.say{min-height:0;padding:3px 7px;font-size:13px}.d .bad1{font-size:11px;line-height:1.15;padding:2px}}`,
      options: [
        { name: 'No alt', css: upTo(1), say: 'Without alt, a screen reader may read the file name. No help.' },
        { name: 'Good alt', css: upTo(2), say: 'A good alt says what the picture shows.' },
        { name: 'Empty alt', css: '', say: 'Only decoration? Write alt="". Then it is skipped.' },
        { name: 'The image does not load', css: '.d .ok1{display:none}.d .bad1{display:block}', say: 'If the image fails, the browser shows the alt text.' },
      ],
    },
    trap: 'Do not start with "Image of…". The screen reader already says that it is an image. If the image is a link, say where the link goes.',
    points: [['Screen readers say it', 'screen reader|blind|read'], ['It shows when the image does not load', 'load|fail|broken|missing|not (show|found)|does not (load|appear)'], ['Empty alt for decoration', 'empty|decorat']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img',
  },
  {
    id: 'html-meta-viewport', level: 1,
    q: 'What does the viewport meta tag do?',
    a: 'It tells the phone to use its real width for the page. Without it, the phone thinks the page is a desktop page about 980 pixels wide and makes it very small. Then media queries for small screens do not work.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['no viewport tag', '<div class="ph"><div class="wide"><h2>My shop</h2><div class="he"></div><div class="c3"><p>Fresh tea from Ilam. We send it to all cities. <button>Buy now</button></p><p>Coffee from Gulmi. New every week. <button>Buy now</button></p><p>Honey from Chitwan. Clean and good. <button>Buy now</button></p><p>Rice from Jumla. Red and healthy. <button>Buy now</button></p><p>Apples from Mustang. Sweet and fresh. <button>Buy now</button></p><p>Salt tea from Manang. For cold days. <button>Buy now</button></p></div></div></div>', 'page is 980px wide, then made small', 'no'],
        ['width=device-width', '<div class="ph"><div class="fit"><h2>My shop</h2><p>Fresh tea from Ilam. We send it to all cities.</p><button>Buy now</button></div></div>', 'page is as wide as the phone', 'ok'],
      ]),
      css: S + `.d{display:flex;justify-content:center}.ph{width:124px;height:170px;border:3px solid currentColor;border-radius:16px;overflow:hidden;position:relative}
.ph h2{margin:0 0 6px;font-size:18px;line-height:1.2}.ph button{font:600 14px/1 sans-serif;padding:8px 10px;border:0;border-radius:6px;background:#2b6fe0;color:#fff;margin-top:8px}
.wide{width:980px;padding:24px;transform:scale(.1205);transform-origin:0 0}.wide h2{font-size:32px}.c3{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;font-size:16px}.c3 p{background:var(--f);padding:24px;height:330px}.he{height:330px;background:#9cc9ee;margin-bottom:30px}.wide button{font-size:16px}
.fit{padding:12px 10px;font-size:14px}
@container stage (max-width:460px){.p>.k{min-height:2.7em}}`,
      options: [
        { name: 'Without it', css: upTo(1), say: 'The phone shows the full desktop page, very small.' },
        { name: 'With it', css: '.p:nth-child(1){opacity:.2}', say: 'The page gets the real width of the phone.' },
        { name: 'Same page, same phone', css: '', say: 'One line in the head makes the page readable on phones.' },
      ],
    },
    code: '<meta name="viewport"\n      content="width=device-width, initial-scale=1">', lang: 'html',
    trap: 'Do not add user-scalable=no or maximum-scale=1. Some people must zoom to read.',
    points: [['The page uses the real width of the phone', 'width'], ['Without it the page is very small', 'small|desktop|980|zoom'], ['Media queries need it', 'media|responsive']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport',
  },

  // ---------- medium ----------
  {
    id: 'html-form-validation', level: 2,
    q: 'How can HTML check a form without JavaScript?',
    a: 'With attributes: required, type, min, max, minlength and pattern. If a value is wrong, the browser stops the form and shows a message. In CSS I can style it with :user-invalid. But the server must check everything again, because a user can turn the browser checks off.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="vf"><b class="k">required</b><input required aria-label="required"><i></i><b class="k">type="email"</b><input type="email" value="sita" aria-label="email"><i></i><b class="k">min="1"</b><input type="number" min="1" value="0" aria-label="number"><i></i><b class="k">pattern="[0-9]{10}"</b><input pattern="[0-9]{10}" value="9812345678" aria-label="phone"><i></i></div><div class="end"><span class="t e1">Browser: quick help</span><span class="ar">→</span><span class="t e2">Server: must check again</span></div></div>`,
      css: S + `.vf{display:grid;grid-template-columns:12.5em minmax(0,11em) minmax(0,1fr);gap:7px 14px;align-items:center;font-size:14px}.vf .k{font-size:14px}
.vf input{font:15px/1.2 inherit;font-family:inherit;font-size:15px;width:100%;padding:5px 9px;border:2px solid var(--l);border-radius:6px;background:transparent;color:inherit}.vf i{font-style:normal;font-weight:600}
.end{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px;visibility:hidden}.end .t{padding:6px 12px;font-weight:600}.e1{--t:var(--b)}.e2{--t:var(--g)}.ar{font-size:18px}
@container stage (max-width:460px){.vf{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2px 10px}.vf .k{grid-column:1/-1;font-size:12.5px;margin-top:3px}.vf input{padding:3px 8px}.end{margin-top:9px;gap:5px}.end .t{padding:4px 8px;font-size:13px}}`,
      options: [
        { name: 'The rules', css: '', say: 'Each rule is only an attribute. No JavaScript.' },
        { name: ':invalid and :valid', css: 'input:invalid{border-color:var(--r)!important}input:valid{border-color:var(--g)!important}input:invalid+i::before{content:"✕ not valid";color:var(--r)}input:valid+i::before{content:"✓ valid";color:var(--g)}', say: 'The browser checks each value. Type in a field and watch.' },
        { name: 'The server checks too', css: 'input:invalid{border-color:var(--r)!important}input:valid{border-color:var(--g)!important}input:invalid+i::before{content:"✕ not valid";color:var(--r)}input:valid+i::before{content:"✓ valid";color:var(--g)}.end{visibility:visible}', say: 'Browser checks help the user. Server checks protect your data.' },
      ],
    },
    code: '<form>\n  <input name="email" type="email" required>\n  <input name="age" type="number" min="18" max="99">\n  <button>Send</button>\n</form>\n\n/* shows only after the user has typed */\ninput:user-invalid { border-color: crimson }', lang: 'html',
    trap: ':invalid is true from the first moment, so an empty form is red before the user types. :user-invalid waits until the user has used the field.',
    points: [['Attributes such as required and type', 'required|pattern|type|min'], ['The browser stops the form and shows a message', 'stop|message|block'], ['The server must check again', 'server|back.?end']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation',
  },
  {
    id: 'html-form-get-post', level: 2,
    q: 'What is the difference between GET and POST in a form?',
    a: 'GET puts the form data in the URL, so it is good for search and filters. You can save or share that link. POST puts the data in the body of the request, so it is for login, payment and everything that changes data. Both need HTTPS to be secret.',
    pic: {
      kind: 'compare', heads: ['GET', 'POST'],
      rows: [['Data goes in', 'the URL: ?q=tea', 'the request body'], ['Use it for', 'search, filters', 'login, save, pay'], ['You can share the link', 'yes', 'no'], ['Safe to send two times', 'yes', 'no'], ['Secret without HTTPS', 'no', 'no']],
      say: ['GET writes the data in the address. POST puts it inside.', 'GET reads data. POST changes data.', 'The GET link has all the data in it.', 'Two POSTs can make two orders.', 'POST hides data from the address bar, not from the network.'],
    },
    code: '<form action="/search" method="get">\n  <input name="q">\n</form>\n<!-- goes to /search?q=tea -->', lang: 'html',
    trap: 'If you forget method, the form uses GET. Then a password appears in the URL, in the history and in the server logs.',
    points: [['GET: data in the URL', 'url|address|query'], ['POST: data in the body', 'body'], ['POST for changes, GET for reading', 'chang|search|save|read']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data',
  },
  {
    id: 'html-script-async-defer', level: 2,
    q: 'What is the difference between async and defer on a script?',
    a: 'A normal script stops the page while it loads and runs. With async and defer the file loads while the page is being read. async runs as soon as it is ready, in any order. defer waits until the page is read, and keeps the order. Module scripts wait like defer.',
    pic: {
      kind: 'time', end: 11,
      rows: [
        { name: 'script', bars: [[0, 2, 'HTML', 'now'], [2, 5, 'load', 'wait'], [5, 7, 'run', 'bad'], [7, 11, 'HTML', 'now']] },
        { name: 'async', bars: [[0, 5, 'HTML', 'now'], [2, 5, 'load', 'wait'], [5, 7, 'run', 'bad'], [7, 8, '', 'now']] },
        { name: 'defer', bars: [[0, 6, 'HTML', 'now'], [2, 5, 'load', 'wait'], [6, 8, 'run', 'good']] },
      ],
      steps: [
        { at: 2, say: 'The browser reads HTML and finds a script.' },
        { at: 5, say: 'Normal: HTML stops. async and defer: HTML goes on.' },
        { at: 7, say: 'async stops the page to run. defer runs after all HTML.' },
        { at: 11, say: 'defer: the page is never stopped, and scripts keep their order.' },
      ],
    },
    code: '<!-- my app: needs the page, order matters -->\n<script defer src="app.js"></script>\n\n<!-- statistics: needs nothing -->\n<script async src="stats.js"></script>\n\n<!-- waits like defer -->\n<script type="module" src="main.js"></script>', lang: 'html',
    trap: 'defer works only with src. On an inline script it does nothing. If you write both async and defer, async is used.',
    points: [['Both load while the page is read', 'while|parallel|same time|background|parallel|does not block|without blocking'], ['async runs as soon as it is ready, any order', 'any order|as soon|ready|immediately|(once|when) (it is |it has )?(downloaded|loaded)'], ['defer waits for the page and keeps the order', 'defer (waits|runs)|keeps? the order|after the|in order|after (the )?(html|page|dom|document|pars)|fully parsed|dom is ready']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script',
  },
  {
    id: 'html-data-attributes', level: 2,
    q: 'What are data attributes?',
    a: 'They are my own attributes, and the name starts with data-. They keep a small piece of information on an element. CSS can select them with square brackets, and JavaScript reads them with dataset.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="od"><div class="t o" data-status="paid" data-price="Rs 500">Tea<i>data-status="paid"</i><i>data-price="Rs 500"</i></div><div class="t o" data-status="unpaid" data-price="Rs 900">Rice<i>data-status="unpaid"</i><i>data-price="Rs 900"</i></div><div class="t o" data-status="paid" data-price="Rs 250">Milk<i>data-status="paid"</i><i>data-price="Rs 250"</i></div></div><div class="ls k"><span class="l1">[data-status="paid"] { green }</span><span class="l2">content: attr(data-price)</span><span class="l3">tea.dataset.status → "paid"</span></div></div>`,
      css: S + `.od{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.o{padding:9px 11px;font-weight:600;font-size:15.5px;position:relative}.o i{display:block;font:500 12px/1.5 var(--m)}
.ls{display:grid;gap:6px;margin-top:14px;font-size:14px;justify-content:start}.ls span{border-left:4px solid var(--t);padding:3px 10px;visibility:hidden}.ls span::before{font:600 12.5px/1 system-ui,sans-serif;display:inline-block;width:3.2em}.l1::before,.l2::before{content:"CSS"}.l3::before{content:"JS"}.l1{--t:var(--g)}.l2{--t:var(--b)}.l3{--t:var(--w)}
@container stage (max-width:460px){.od{grid-template-columns:1fr;gap:5px}.o{padding:4px 10px;display:grid;grid-template-columns:3em 1fr auto;column-gap:8px;font-size:14px}.o i{grid-column:2;font-size:11.5px;line-height:1.4}.o::after{grid-area:1/3/3/4}.ls{font-size:12px;gap:4px;margin-top:9px}.ls span{padding:3px 0 3px 7px}.ls span::before{width:2.7em}}`,
      options: [
        { name: 'In the HTML', css: '', say: 'Your own information on the element. The name starts with data-.' },
        { name: 'CSS selects it', css: '[data-status="paid"]{--t:var(--g)}[data-status="unpaid"]{--t:var(--r)}.ls .l1{visibility:visible}', say: 'CSS finds the elements by the value.' },
        { name: 'CSS shows it', css: '[data-status="paid"]{--t:var(--g)}[data-status="unpaid"]{--t:var(--r)}.o::after{content:attr(data-price)}.ls .l1,.ls .l2{visibility:visible}', say: 'attr() writes the value on the page.' },
        { name: 'JavaScript reads it', css: '[data-status="paid"]{--t:var(--g)}[data-status="unpaid"]{--t:var(--r)}.o::after{content:attr(data-price)}.ls span{visibility:visible}', say: 'JavaScript reads and changes it with dataset.' },
      ],
    },
    code: "// <li data-user-id=\"42\">\nconst li = document.querySelector('li')\nli.dataset.userId          // \"42\", always text\nli.dataset.status = 'paid' // adds data-status", lang: 'js',
    trap: 'data-user-id becomes dataset.userId in JavaScript. The value is always text, so change it to a number yourself. Do not put secrets there: everybody can read the HTML.',
    points: [['Your own attributes that start with data-', 'data-|own|custom'], ['CSS can select them', 'css|select'], ['JavaScript reads them with dataset', 'dataset']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/Use_data_attributes',
  },
  {
    id: 'html-storage-cookies', level: 2,
    q: 'What is the difference between cookies, localStorage and sessionStorage?',
    a: 'A cookie is small, about 4 KB, and the browser sends it to the server with every request, so it is used for login. localStorage keeps about 5 MB in the browser and stays after you close it. sessionStorage is the same, but only for one tab and until it closes.',
    pic: {
      kind: 'compare', heads: ['Cookie', 'localStorage', 'sessionStorage'],
      rows: [['Sent to the server', 'yes', 'no', 'no'], ['Size', 'about 4 KB', '5 MB', '5 MB'], ['How long', 'until its end date', 'until you delete it', 'until the tab closes'], ['Other tabs see it', 'yes', 'yes', 'no'], ['JavaScript can read it', 'not with HttpOnly', 'yes', 'yes'], ['Good for', 'login', 'theme, settings', 'one form, one tab']],
      say: ['Only cookies travel to the server.', 'Cookies are very small.', 'localStorage stays. sessionStorage goes away with the tab.', 'sessionStorage belongs to one tab.', 'An HttpOnly cookie is hidden from JavaScript.', 'Login: cookie. Settings: localStorage. One tab: sessionStorage.'],
    },
    code: "localStorage.setItem('theme', 'dark')\nlocalStorage.getItem('theme')     // 'dark'\n\n// only text is saved, so change objects to JSON\nlocalStorage.setItem('cart', JSON.stringify([1, 2]))\n\n// the server sets the login cookie\n// Set-Cookie: id=abc; HttpOnly; Secure; SameSite=Lax", lang: 'js',
    trap: 'Do not keep a login token in localStorage. Any script on the page can read it. A cookie with HttpOnly, Secure and SameSite is safer. For a lot of data use IndexedDB.',
    points: [['Cookies go to the server', 'server|request|backend|every http'], ['Size: 4 KB against 5 MB', '4 ?kb|5 ?mb|small|size|megabyte|kilobyte|\\bmb\\b|\\bkb\\b|capacity'], ['sessionStorage ends with the tab', 'tab|window|session ends'], ['localStorage stays', 'stays|after you close|until|permanent|persist|never expire|no expir|forever|remain|until (it|you|we)|even after']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API',
  },
  {
    id: 'html-meta-tags', level: 2,
    q: 'Which meta tags do you put in the head, and what do they do?',
    a: 'charset utf-8, so all letters are shown correctly. viewport, so the page fits a phone. The title and the description, which a search engine can show in its results. And the og tags, which make the card when somebody shares the link.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['charset="utf-8"', '<span class="big bad">à¤¨à¥‡à¤ªà¤¾à¤²</span><span class="ar">→</span><span class="big good">नेपाल</span>', 'letters are right', 'ok'],
        ['name="viewport"', '<span class="ph a"><i></i><i></i><i></i></span><span class="ar">→</span><span class="ph b"><i></i><i></i></span>', 'fits a phone', 'ok'],
        ['title + description', '<span class="se"><b>Best tea in Nepal</b>Fresh tea from Ilam. Free delivery.</span>', 'the search result', 'ok'],
        ['og:image', `<span class="sh"><img src="${hill}" alt=""><b>Best tea in Nepal</b></span>`, 'the card when you share a link', 'ok'],
      ]),
      css: S + `.d{height:52px;display:flex;align-items:center;gap:10px;overflow:hidden}.p{padding:6px 10px}.p>.k{margin-bottom:3px}.p>.note{margin-top:3px}
.big{font-size:22px;font-weight:600;line-height:1.3}.big.bad{font-size:14px;text-decoration:line-through;text-decoration-color:var(--r);overflow-wrap:anywhere;min-width:0}.ar{font-size:18px}
.ph{width:30px;height:48px;border:2px solid currentColor;border-radius:6px;padding:4px;display:flex;flex-direction:column;gap:3px}.ph.a i{height:2px;width:50%;background:currentColor}.ph.b i{height:12px;background:var(--b);border-radius:2px}
.se{font-size:13px;line-height:1.3}.se b{display:block;color:var(--b);font-size:15.5px}
.sh{display:flex;align-items:center;gap:8px;border:1px solid var(--l);border-radius:8px;overflow:hidden;font-size:13.5px;padding-right:10px;line-height:1.2}.sh img{width:72px;height:46px;object-fit:cover;display:block}
@container stage (max-width:460px){.d{height:66px;gap:6px}.se b{font-size:14px}.se{font-size:12px;line-height:1.2}.big{font-size:18px}.big.bad{font-size:11px}.sh{padding-right:4px;font-size:12px;gap:5px}.sh img{width:48px;height:54px}.p>.note{font-size:12px}}`,
      options: [
        { name: 'charset', css: upTo(1), say: 'Without utf-8, Nepali text can become strange letters.' },
        { name: 'viewport', css: upTo(2), say: 'The page gets the width of the phone.' },
        { name: 'title and description', css: upTo(3), say: 'Search engines can show your title and description.' },
        { name: 'og tags', css: '', say: 'Four jobs: letters, phone, search result, share card.' },
      ],
    },
    code: '<meta charset="utf-8">\n<meta name="viewport"\n      content="width=device-width, initial-scale=1">\n<title>Best tea in Nepal</title>\n<meta name="description" content="Fresh tea from Ilam.">\n<meta property="og:title" content="Best tea in Nepal">\n<meta property="og:image" content="https://site.com/tea.jpg">', lang: 'html',
    trap: 'The keywords meta tag does not help in Google. Every page needs its own title and description.',
    points: [['charset for the letters', 'charset|utf'], ['viewport for phones', 'viewport|phone|mobile'], ['title and description for search', 'description|search|seo'], ['og tags for sharing', '\\bog\\b|open graph|shar']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta',
  },
  {
    id: 'html-screen-reader', level: 2,
    q: 'How do you make a page work for people who cannot see it?',
    a: 'I use the right HTML, because a screen reader reads the elements, not the design: headings in order, nav and main, real buttons, labels on fields and alt on images. Everything must work with the keyboard. Then I test with the Tab key and a screen reader, such as NVDA or VoiceOver.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="hd"><b>HTML</b><b>A screen reader says</b></div><div class="sr">${[1, 2, 3, 4, 5].map(n => `<span class="k c${n}"></span><span class="t h${n}"></span>`).join('')}</div><div class="te"><b>Test:</b><span class="t">only the Tab key</span><span class="t">NVDA (Windows)</span><span class="t">VoiceOver (Mac, iPhone)</span></div></div>`,
      css: S + `.hd,.sr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:6px 14px;align-items:center}.hd{font-size:13.5px;margin-bottom:6px}.sr .k{font-size:14px;font-weight:600}.sr .t{font-size:14.5px;padding:3px 11px;min-height:30px}
.te{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin-top:12px;visibility:hidden;--t:var(--b)}.te .t{font-size:13.5px;font-weight:600}
@container stage (max-width:460px){.hd,.sr{gap:5px 8px}.sr .k{font-size:12px}.sr .t{font-size:13px;padding:3px 7px;line-height:1.25}.te{gap:4px 5px;margin-top:9px}.te .t{font-size:12px;padding:2px 6px}}`,
      options: [
        { name: 'Only div', css: '.sr .t{--t:var(--r)}.c1::before{content:"<div>Tea shop</div>"}.c2::before{content:"<div>…</div>"}.c3::before{content:"<div>Buy</div>"}.c4::before{content:\'<img src="a1.jpg">\'}.c5::before{content:"<input>"}.h1::before{content:"“Tea shop”"}.h2::before{content:"nothing: no way to jump"}.h3::before{content:"“Buy” (is it a button?)"}.h4::before{content:"“a1.jpg”"}.h5::before{content:"“edit text” (for what?)"}', say: 'With only divs, a blind person hears words without meaning.' },
        { name: 'The right HTML', css: '.sr .t{--t:var(--g)}.c1::before{content:"<h1>Tea shop</h1>"}.c2::before{content:"<main>…</main>"}.c3::before{content:"<button>Buy\\200B</button>"}.c4::before{content:\'<img alt="A cup of tea">\'}.c5::before{content:"<label>Phone <input>"}.h1::before{content:"“heading level 1, Tea shop”"}.h2::before{content:"“main”: one key jumps here"}.h3::before{content:"“Buy, button”"}.h4::before{content:"“A cup of tea, image”"}.h5::before{content:"“Phone, edit text”"}', say: 'The right elements say what they are. No extra work.' },
        { name: 'And test it', css: '.sr .t{--t:var(--g)}.c1::before{content:"<h1>Tea shop</h1>"}.c2::before{content:"<main>…</main>"}.c3::before{content:"<button>Buy\\200B</button>"}.c4::before{content:\'<img alt="A cup of tea">\'}.c5::before{content:"<label>Phone <input>"}.h1::before{content:"“heading level 1, Tea shop”"}.h2::before{content:"“main”: one key jumps here"}.h3::before{content:"“Buy, button”"}.h4::before{content:"“A cup of tea, image”"}.h5::before{content:"“Phone, edit text”"}.te{visibility:visible}', say: 'Right HTML first. Then test with the keyboard and a screen reader.' },
      ],
    },
    trap: 'Tools such as Lighthouse find only a part of the problems. A page can have 100 points and still be impossible to use with the keyboard. And never remove the focus outline without a new one.',
    points: [['The right HTML: headings, nav, main, buttons', 'heading|right html|semantic|native'], ['Labels and alt text', 'label|\\balt\\b'], ['It works with the keyboard', 'keyboard|tab key'], ['Test with a real screen reader', 'nvda|voiceover|test']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML',
  },
  {
    id: 'html-aria-native', level: 2,
    q: 'What is ARIA, and when do you use it?',
    a: 'ARIA attributes tell a screen reader the role, name or state of an element. The first rule is: use a native HTML element if there is one. A real button already works with the keyboard. ARIA changes only what is said, not how the element works.',
    pic: {
      kind: 'compare', heads: ['div', 'div + ARIA', 'button'],
      rows: [['Screen reader says "button"', 'no', 'yes', 'yes'], ['Tab key reaches it', 'no', 'only with tabindex', 'yes'], ['Enter and Space work', 'no', 'only with JavaScript', 'yes'], ['disabled works', 'no', 'no', 'yes'], ['Extra work for you', 'everything', 'a lot', 'nothing']],
      say: ['role="button" changes only what the screen reader says.', 'You must add tabindex="0" yourself.', 'You must also write the key events yourself.', 'The browser knows disabled only on real form controls.', 'Use the real button. ARIA only when HTML has nothing.'],
    },
    code: '<!-- good: native -->\n<button>Save</button>\n\n<!-- good use of ARIA: a name and a state -->\n<button aria-label="Close">×</button>\n<button aria-expanded="false">Menu</button>\n<p role="status">Saved</p>', lang: 'html',
    trap: 'Wrong ARIA is worse than no ARIA. For example, aria-hidden="true" on a button that people can still reach with Tab.',
    points: [['ARIA gives role, name or state to a screen reader', 'role|state|screen reader'], ['Use native HTML first', 'native|real button|html element|semantic|built.?in'], ['ARIA adds no behaviour', 'not how|behavio|only what|keyboard|does not (add|change)|no function']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA',
  },
  {
    id: 'html-tabindex', level: 2,
    q: 'What does tabindex do?',
    a: 'It decides if the Tab key can reach an element. tabindex 0 puts it in the normal order. Minus 1 takes it out of the Tab order, but JavaScript can still focus it. A number above 0 jumps before all others, so I do not use it.',
    pic: {
      kind: 'live',
      html: rows([
        ['no tabindex', '<i data-n="1">Name</i><i class="x" data-n="–">div</i><i data-n="2">Send</i>', 'Tab skips the div'],
        ['tabindex="0"', '<i data-n="1">Name</i><i class="x" data-n="2">div</i><i data-n="3">Send</i>', 'in the normal order', 'ok'],
        ['tabindex="-1"', '<i data-n="1">Name</i><i class="x" data-n="JS">div</i><i data-n="2">Send</i>', 'only el.focus() reaches it', 'wt'],
        ['tabindex="5"', '<i data-n="2">Name</i><i class="x" data-n="1">div</i><i data-n="3">Send</i>', 'jumps to the front: avoid', 'no'],
      ]),
      css: S + `.d{display:flex;gap:9px}.d i{font-style:normal;border:1.5px solid var(--l);border-radius:7px;padding:4px 9px 4px 4px;display:flex;gap:7px;align-items:center;flex:1;min-width:0}.d i::before{content:attr(data-n);min-width:24px;height:24px;padding:0 5px;border-radius:12px;background:var(--f);display:grid;place-items:center;font-weight:700;font-size:13px}.d .x{border:2px solid var(--t,var(--l));background:color-mix(in srgb,var(--t,transparent) 14%,transparent)}.d .x::before{background:color-mix(in srgb,var(--t,currentColor) 30%,transparent)}`,
      options: [
        { name: 'Normal', css: upTo(1), say: 'Tab goes to links, buttons and fields. It skips a div.' },
        { name: '0', css: upTo(2), say: '0: the div is in the normal order.' },
        { name: '-1', css: upTo(3), say: '-1: Tab skips it, but JavaScript can focus it.' },
        { name: '5', css: '', say: 'Above 0: it jumps to the front. This confuses people.' },
      ],
    },
    code: "// after opening a message, move the focus to it\n// <h2 id=\"title\" tabindex=\"-1\">Order saved</h2>\ndocument.getElementById('title').focus()", lang: 'js',
    trap: 'A div with tabindex="0" still does nothing when you press Enter. In most cases you need a button.',
    points: [['0: normal order', '\\b0\\b|zero|normal order|natural|tab order|focusable'], ['-1: only with JavaScript', 'minus|-1|javascript|programmatic'], ['Do not use numbers above 0', 'above|positive|greater|do not use|avoid|bad practice|never']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex',
  },
  {
    id: 'html-responsive-images', level: 2,
    q: 'What do srcset and sizes do on an image?',
    a: 'srcset is a list of the same image in several widths. sizes says how wide the image will be on the page. The browser knows the screen and its sharpness, and picks the smallest file that still looks sharp. So a phone does not load a big desktop image.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="dv">${[['Phone', '400px wide', 'd1', '400.jpg'], ['Sharp phone (2x)', '400px × 2', 'd2', '800.jpg'], ['Laptop', '1600px wide', 'd3', '1600.jpg']].map(([n, w, c, f]) => `<section class="${c}"><div class="sc"><img src="${hill}" alt=""></div><b>${n}</b><span class="note">${w}</span><span class="fl t k"></span></section>`).join('')}</div><div class="k li">srcset="400.jpg 400w, 800.jpg 800w, 1600.jpg 1600w"</div></div>`,
      css: S + `.dv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.6fr);gap:12px;align-items:start;text-align:center}.dv b{display:block;font-size:14px;line-height:1.2;margin-top:5px}.sc{border:3px solid currentColor;border-radius:9px;overflow:hidden;margin:auto;height:96px}.d1 .sc,.d2 .sc{width:56px}.d3 .sc{width:min(100%,164px)}.sc img{width:100%;height:100%;object-fit:cover;display:block}.d1 img{object-position:25% 0}
.fl{display:block;width:max-content;margin:6px auto 0;padding:4px 10px;font-size:14px;text-align:center}.fl::after{display:block;height:7px;border-radius:3px;background:var(--t);margin-top:3px;content:""}.d3 .fl::after{width:min(112px,21cqi)}.d2 .fl::after{width:min(56px,10.5cqi)}.d1 .fl::after{width:min(28px,5.2cqi)}
.li{margin-top:12px;text-align:center;font-size:13px;visibility:hidden}
@container stage (max-width:460px){.dv{gap:6px}.fl{font-size:12.5px;padding:3px 7px}.li{font-size:12px}.dv b{font-size:13px}}`,
      options: [
        { name: 'Only src', css: '.fl{--t:var(--r)}.d3 .fl{--t:var(--g)}.fl::before{content:"1600.jpg"}.dv .fl::after{width:min(112px,21cqi)}', say: 'One big file for all. Phones load much too much.' },
        { name: 'srcset, small screen', css: '.d2,.d3{opacity:.2}.fl{--t:var(--g)}.d1 .fl::before{content:"400.jpg"}.d2 .fl::before{content:"?"}.d3 .fl::before{content:"?"}.li{visibility:visible}', say: 'You give a list. A 400px screen takes the 400 file.' },
        { name: 'Sharp screen', css: '.d3{opacity:.2}.fl{--t:var(--g)}.d1 .fl::before{content:"400.jpg"}.d2 .fl::before{content:"800.jpg"}.d3 .fl::before{content:"?"}.li{visibility:visible}', say: 'A sharp phone has 2 dots for each pixel. It takes 800.' },
        { name: 'The browser picks', css: '.fl{--t:var(--g)}.d1 .fl::before{content:"400.jpg"}.d2 .fl::before{content:"800.jpg"}.d3 .fl::before{content:"1600.jpg"}.li{visibility:visible}', say: 'Each screen gets the smallest file that is still sharp.' },
      ],
    },
    code: '<img src="800.jpg"\n     srcset="400.jpg 400w, 800.jpg 800w, 1600.jpg 1600w"\n     sizes="(width <= 600px) 100vw, 50vw"\n     width="800" height="450" alt="Tea garden">', lang: 'html',
    trap: 'If you use widths such as 400w but forget sizes, the browser thinks the image is as wide as the window. For a different crop or file type, such as AVIF, use <picture>.',
    points: [['srcset: the same image in several sizes', 'srcset|several|list|different (size|resolution|version|width)|multiple'], ['sizes: how wide it is on the page', 'sizes says|how wide|sizes (tell|describe|define)|display(ed)? (width|size)|layout width'], ['The browser picks the file', 'browser']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images',
  },
  {
    id: 'html-lazy-loading', level: 2,
    q: 'What is lazy loading of images, and when is it wrong?',
    a: 'With loading="lazy" the browser loads an image only when it comes near the screen. This saves data and makes the first load faster. It is wrong for images that you see at once, such as the big top image, because then that image comes later.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="lz"><div class="win"><span>screen</span></div>${[['Top image', 'a'], ['Image 2', 'b'], ['Image 3', 'c'], ['Image 4', 'd'], ['Image 5', 'e']].map(([n, c]) => `<div class="im ${c}"><span class="ic"></span><b>${n}</b><i></i></div>`).join('')}</div></div>`,
      css: S + `.lz{position:relative;padding:0 14px;display:grid;gap:6px}.im{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:12px;align-items:center;border:2px solid var(--t,var(--l));background:color-mix(in srgb,var(--t,transparent) 13%,transparent);border-radius:7px;padding:4px 12px 4px 5px;height:38px}.im i{font-style:normal;font-weight:600;font-size:13.5px}.ic{height:26px;border-radius:4px;background:var(--f)}
.win{position:absolute;left:0;right:0;top:-6px;height:94px;border:3px solid currentColor;border-radius:12px;pointer-events:none;transition:top .6s}.win span{position:absolute;right:16px;bottom:-11px;font-size:12px;font-weight:700;line-height:1.2;padding:2px 8px;border-radius:6px;background:var(--bg);color:inherit;border:2px solid currentColor}
.lz{padding-top:4px;margin-top:8px}
.get{}@container stage (max-width:460px){.im{gap:8px;padding-right:8px}.im i{font-size:12.5px}}`,
      options: [
        { name: 'No lazy', css: `.im{--t:var(--r)}.im i::before{content:"loads now"}.a,.b{--t:var(--g)}.ic{background:url("${hill}") center/cover}`, say: 'All images load at once, also those that nobody sees yet.' },
        { name: 'loading="lazy"', css: `.a,.b,.c{--t:var(--g)}.im i::before{content:"waits"}:is(.a,.b) i::before{content:"loads now"}.c i::before{content:"near: loads too"}:is(.a,.b,.c) .ic{background:url("${hill}") center/cover}`, say: 'Only images on the screen or near it are loaded.' },
        { name: 'You scroll', css: `.win{top:82px}.im{--t:var(--g)}.im i::before{content:"loaded"}.e i::before{content:"near: loads now"}.ic{background:url("${hill}") center/cover}`, say: 'You scroll, and the next images load just before you see them.' },
        { name: 'The rule', css: `.a{--t:var(--b)}.a i::before{content:"no lazy, load first"}.im:not(.a){--t:var(--g)}.im:not(.a) i::before{content:'loading="lazy"'}.b i::before{content:"no lazy"!important}.b{--t:var(--b)!important}.im .ic{background:url("${hill}") center/cover}`, say: 'Visible at once: no lazy. Further down: lazy.' },
      ],
    },
    code: '<!-- top image: load it first -->\n<img src="hero.jpg" fetchpriority="high"\n     width="1200" height="600" alt="Tea garden">\n\n<!-- further down the page -->\n<img src="tea.jpg" loading="lazy"\n     width="400" height="300" alt="A cup of tea">', lang: 'html',
    trap: 'Always write width and height too. Without them a lazy image has no height before it loads, and the page jumps.',
    points: [['Loads only when near the screen', 'near|only when|scroll|visible|viewport|needed'], ['Saves data, faster first load', 'save|faster|bandwidth|performance|speed|quick'], ['Not for the top image', 'top image|at once|wrong|hero|above the fold|\\blcp\\b|banner|main image|first (screen|image)']],
    src: 'https://web.dev/articles/browser-level-image-lazy-loading',
  },
  {
    id: 'html-svg-canvas', level: 2,
    q: 'What is the difference between SVG and canvas?',
    a: 'SVG keeps shapes. Each shape is an element in the page, so it stays sharp at every size, and CSS and click events work on it. Canvas keeps only pixels that JavaScript draws. It is better for games and for thousands of moving things.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['&lt;svg&gt; keeps shapes', `<div class="bx">${play}</div>`, '<b>sharp at every size</b><br>CSS and clicks work on each shape<br>icons, logos, charts'],
        ['&lt;canvas&gt; keeps pixels', `<div class="bx"><img class="pic" src="data:image/png;base64,${dots}" alt=""></div>`, '<b>not sharp when bigger</b><br>JavaScript draws everything<br>games, thousands of points'],
      ]),
      css: S + `.d{height:112px;display:grid;place-items:center;overflow:hidden}.pic{width:20px;height:20px;display:block;transition:width .5s,height .5s;image-rendering:pixelated}.p>.note{visibility:hidden;font-size:13px;line-height:1.4}.p:nth-child(1){--t:var(--b)}.p:nth-child(2){--t:var(--w)}`,
      options: [
        { name: 'Small', css: '', say: 'The same drawing two times. No difference here.' },
        { name: 'Bigger', css: '.pic{width:108px;height:108px}', say: 'Make it bigger: SVG draws again. Canvas shows its pixels.' },
        { name: 'When to use', css: '.pic{width:108px;height:108px}.p>.note{visibility:visible}', say: 'SVG for icons and charts. Canvas for games and very many things.' },
      ],
    },
    trap: 'A screen reader cannot see what is drawn in a canvas. Write the information as text inside or near it.',
    points: [['SVG: shapes, sharp at every size', 'sharp|shape|vector|scal'], ['SVG shapes are elements in the page', 'element|dom|click|css'], ['Canvas: pixels, good for very many things', 'pixel|game|thousand|bitmap|raster']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API',
  },

  // ---------- hard ----------
  {
    id: 'html-critical-rendering-path', level: 3,
    q: 'What happens between the HTML file and the picture on the screen?',
    a: 'The browser turns HTML into the DOM and CSS into the CSSOM. It joins them into the render tree, which has only the visible things. Layout calculates size and place. Paint draws the pixels, and composite puts the layers together. CSS stops the first paint, so keep it small.',
    pic: {
      kind: 'flow',
      boxes: [['HTML → DOM', 'a tree of elements'], ['CSS → CSSOM', 'a tree of styles'], ['Render tree', 'only what is visible'], ['Layout', 'size and place of each box'], ['Paint', 'colours, text, shadows'], ['Composite', 'layers together: the screen']],
      steps: [
        { at: 0, say: 'The browser reads HTML and makes the DOM.' },
        { at: 1, tone: 'wait', say: 'It must also wait for the CSS. Nothing is shown before.' },
        { at: 2, say: 'DOM and CSSOM together: what is visible, and with which style.' },
        { at: 3, say: 'Layout: how big is each box, and where?' },
        { at: 4, say: 'Paint: fill in the pixels.' },
        { at: 5, tone: 'good', say: 'Composite: the layers become the picture on the screen.' },
      ],
    },
    code: '<!-- blocks the first paint: keep it small -->\n<link rel="stylesheet" href="main.css">\n\n<!-- does not block on a phone or laptop -->\n<link rel="stylesheet" href="print.css" media="print">\n\n<!-- does not stop the HTML -->\n<script defer src="app.js"></script>', lang: 'html',
    trap: 'An element with display: none is in the DOM but not in the render tree. An element with visibility: hidden is in the render tree, because it still needs its space.',
    points: [['HTML becomes the DOM, CSS the CSSOM', 'dom|cssom'], ['Render tree', 'render tree'], ['Layout, then paint', 'layout'], ['CSS blocks the first paint', 'css (stops|blocks)|block|render.?blocking|wait for (the )?css']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path',
  },
  {
    id: 'html-layout-shift', level: 3,
    q: 'Why does the page jump when images load, and how do you stop it?',
    a: 'Before the image loads, the browser does not know its height, so it keeps no space. When the image arrives, the text moves down. I write width and height on the image, or aspect-ratio in CSS. Then the browser keeps the space from the start.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['&lt;img src&gt;', `<div class="im"><img src="${hill}" alt=""></div><div class="tx"><b class="t">Read more</b></div>`, 'the button jumps down', 'no'],
        ['&lt;img src width height&gt;', `<div class="im"><img src="${hill}" alt=""></div><div class="tx"><b class="t">Read more</b></div>`, 'the button stays', 'ok'],
      ]),
      css: S + `.d{height:146px;position:relative}.im{overflow:hidden;border-radius:6px;height:92px;width:min(164px,100%)}.im img{width:100%;height:100%;object-fit:cover;display:block}.p:nth-child(2) .im{background:var(--f);outline:2px dashed var(--g);outline-offset:-2px}
.tx{padding-top:8px;position:relative}.tx .t{display:inline-block;padding:5px 12px}
@container stage (max-width:460px){.p>.k{min-height:2.7em}}
.p:nth-child(1) .d::before{content:"it was here";position:absolute;left:0;top:8px;border:2px dashed var(--r);border-radius:6px;padding:3px 10px;font-size:13px;font-weight:600;visibility:hidden;background:var(--bg);z-index:1}
@keyframes grow{0%,35%{height:0}42%,100%{height:92px}}@keyframes show{0%,35%{opacity:0}42%,100%{opacity:1}}`,
      options: [
        { name: 'Before the image is here', css: '.p:nth-child(1) .im{height:0}.im img{opacity:0}.p>.note{visibility:hidden}', say: 'Left: no space is kept. Right: the space is ready.' },
        { name: 'The image arrives', css: '.p:nth-child(1) .im{animation:grow 2.4s}.im img{animation:show 2.4s}', say: 'Left: the button jumps away. Right: nothing moves.' },
        { name: 'The answer', css: '.p:nth-child(1) .d::before{visibility:visible}', say: 'Write width and height. The browser keeps the space.' },
      ],
    },
    code: '<img src="tea.jpg" width="1600" height="900" alt="Tea">\n\n<style>\n  img { max-width: 100%; height: auto }\n  .video { aspect-ratio: 16 / 9 }\n</style>', lang: 'html',
    trap: 'width and height here are only a ratio for the browser. With height: auto in CSS the image can still shrink on a phone. The number for this problem is CLS. Good is 0.1 or less.',
    points: [['The browser does not know the height', 'height|does not know|no space|size|dimension'], ['Write width and height, or aspect-ratio', 'width and height|aspect|dimension'], ['The space is kept from the start', 'keep|space|reserv|placeholder|allocat']],
    src: 'https://web.dev/articles/optimize-cls',
  },
  {
    id: 'html-core-web-vitals', level: 3,
    q: 'What are the Core Web Vitals?',
    a: 'Three numbers from Google for real users. LCP: how fast the biggest thing appears, good is 2.5 seconds or less. INP: how fast the page answers a click, good is 200 milliseconds or less. CLS: how much the page jumps, good is 0.1 or less.',
    pic: {
      kind: 'live',
      html: gal(3, 1, [
        ['LCP', `<span class="mp"><img src="${hill}" alt=""><i></i><i></i></span><b class="nb">2.5 s</b>`, '<b>Loading:</b> the biggest thing is on the screen', 'nw'],
        ['INP', '<span class="mp"><u></u><i></i><i></i></span><b class="nb">200 ms</b>', '<b>Answer:</b> a click shows a change', 'wt'],
        ['CLS', '<span class="mp"><i></i><s></s><s class="go"></s></span><b class="nb">0.1</b>', '<b>Quiet:</b> things do not jump', 'ok'],
      ]),
      css: S + `.p>.k{font-size:19px}.d{display:flex;align-items:center;gap:12px;height:104px}.nb{font-size:27px;line-height:1.1;white-space:nowrap}.nb::after{content:"or less";display:block;font-size:12.5px;font-weight:500}
.mp{flex:none;width:70px;height:100px;border:2px solid currentColor;border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:6px;position:relative}.mp i{height:5px;border-radius:2px;background:var(--l)}.mp img{width:100%;height:46px;object-fit:cover;border-radius:4px;outline:3px solid var(--t)}
.mp u{height:24px;border-radius:6px;background:var(--t);margin-top:8px;box-shadow:0 0 0 5px color-mix(in srgb,var(--t) 30%,transparent);animation:tap 1.4s 3}.mp s{height:20px;border-radius:4px;border:2px dashed var(--l)}.mp .go{border:0;background:var(--t);margin-top:6px}
@keyframes tap{50%{transform:scale(.86)}}
.p>.note{font-size:13.5px}
@container stage (max-width:460px){.p{display:grid;grid-template-columns:3.4em auto minmax(0,1fr);align-items:center;gap:0 8px;padding:5px 8px}.p>*{margin:0!important}.d{height:62px;gap:8px}.mp{width:42px;height:60px;padding:4px;gap:3px}.mp i{height:3px}.mp img{height:26px}.mp u{height:14px;margin-top:4px}.mp s{height:12px}.nb{font-size:20px;width:3.4em}.p>.note{font-size:12.5px;line-height:1.25}.p>.k{font-size:16px}}`,
      options: [
        { name: 'LCP', css: upTo(1), say: 'Largest Contentful Paint: when is the biggest thing visible?' },
        { name: 'INP', css: upTo(2), say: 'Interaction to Next Paint: how fast is the answer to a click?' },
        { name: 'CLS', css: '', say: 'Load in 2.5 s, answer in 200 ms, do not jump.' },
      ],
    },
    trap: 'INP replaced FID in March 2024. A page is good when 75 of 100 visits reach the number, on phones and on computers.',
    points: [['LCP: loading, 2.5 seconds', 'lcp|biggest|largest|2\\.5'], ['INP: answer to a click, 200 ms', 'inp|click|200|interact|respons'], ['CLS: jumps, 0.1', 'cls|jump|shift|0\\.1|stabil']],
    src: 'https://web.dev/articles/vitals',
  },
  {
    id: 'html-improve-lcp', level: 3,
    q: 'LCP is slow: the main image comes late. How do you make it faster?',
    a: 'I look at the four parts of the time. First the image must be found early: in the HTML, not lazy, with fetchpriority high. Then nothing may block the drawing: small CSS and scripts with defer. Then a smaller file: srcset, WebP or AVIF. Last a faster server: cache and a CDN.',
    pic: {
      kind: 'live',
      html: speed('Example: start to big image', '2.5 s', [
        ['server', 'the HTML comes late', 'cache, CDN'],
        ['wait', 'the image is found late', 'not lazy, fetchpriority="high"'],
        ['load', 'the file is too big', 'srcset, WebP or AVIF'],
        ['draw', 'CSS and scripts block it', 'small CSS, script defer'],
      ]),
      css: SPEED + '.bar{--goal:50%}.q1{--x:24}.q2{--x:24}.q3{--x:36}.q4{--x:16}',
      options: [
        { name: 'Slow', css: '.tt{color:var(--r)}.tt::before{content:"5.0 s"}', say: 'Four parts, together 5 seconds. Where is the time lost?' },
        { name: 'Find it early', css: fixed(2) + '.q2{--x:2}.bar .q2{font-size:0}.tt{color:var(--r)}.tt::before{content:"3.9 s"}', say: 'Not lazy, high priority: the image starts to load at once.' },
        { name: 'Do not block', css: fixed(2, 4) + '.q2,.q4{--x:2}.bar .q2,.bar .q4{font-size:0}.tt{color:var(--r)}.tt::before{content:"3.2 s"}', say: 'Nothing blocks the drawing, so the image appears when it is here.' },
        { name: 'Smaller file', css: fixed(2, 3, 4) + '.q2,.q4{--x:2}.q3{--x:14}.bar .q2,.bar .q4{font-size:0}.tt{color:var(--g)}.tt::before{content:"2.1 s"}', say: 'A small screen gets a small file. Now we are under 2.5.' },
        { name: 'Faster server', css: fixed(1, 2, 3, 4) + '.q2,.q4{--x:2}.q3{--x:14}.q1{--x:16}.bar .q2,.bar .q4{font-size:0}.tt{color:var(--g)}.tt::before{content:"1.7 s"}', say: 'All four parts are fixed: from 5 seconds to 1.7.' },
      ],
    },
    code: '<!-- the main image: early and first -->\n<img src="hero-800.webp" width="800" height="450" alt="Tea hills"\n     srcset="hero-400.webp 400w, hero-800.webp 800w"\n     sizes="100vw" fetchpriority="high">\n\n<!-- images further down -->\n<img src="cup.webp" width="400" height="300" alt="A cup of tea"\n     loading="lazy">\n\n<script src="app.js" defer></script>', lang: 'html',
    trap: 'loading="lazy" on the main image makes LCP worse. And give fetchpriority="high" to one or two images only. When everything is important, nothing is.',
    points: [['Find the image early, not lazy', 'lazy|early|fetchpriority|preload|high priority'], ['Nothing blocks the drawing', 'block|defer|critical css|async'], ['A smaller file', 'smaller|srcset|webp|avif|compress|optimi[sz]e|modern format|right size'], ['A faster server', 'server|cdn|cache|ttfb|edge']],
    src: 'https://web.dev/articles/optimize-lcp',
  },
  {
    id: 'html-improve-inp', level: 3,
    q: 'How do you improve INP, the time from a click to a change on the screen?',
    a: 'That time has three parts: wait, work and draw. For drawing I keep the page small, with fewer elements, and content-visibility auto for parts far down. For the work I show the change first and do the rest later. Details and dialog can open without my own code. Long scripts I split.',
    pic: {
      kind: 'live',
      html: speed('Example: click to change', '200 ms', [
        ['wait', 'a long script is still running', 'split long scripts'],
        ['work', 'the code for the click runs', 'show the change first, the rest later'],
        ['draw', 'the browser draws a big page', 'fewer elements, content-visibility'],
      ]),
      css: SPEED + '.bar{--goal:40%}.q1{--x:24}.q2{--x:40}.q3{--x:36}',
      options: [
        { name: 'Slow', css: '.tt{color:var(--r)}.tt::before{content:"500 ms"}', say: 'You click, and for half a second nothing changes.' },
        { name: 'Less to draw', css: fixed(3) + '.q3{--x:10}.bar .q3 s{display:none}.tt{color:var(--r)}.tt::before{content:"370 ms"}', say: 'HTML and CSS: fewer elements, and skip what nobody sees.' },
        { name: 'Less work', css: fixed(2, 3) + '.q3{--x:10}.q2{--x:12}.bar .q2 s,.bar .q3 s{display:none}.tt{color:var(--r)}.tt::before{content:"230 ms"}', say: 'First show the change. Save and count later.' },
        { name: 'No long wait', css: fixed(1, 2, 3) + '.q1{--x:6}.q3{--x:10}.q2{--x:12}.bar s{display:none}.tt{color:var(--g)}.tt::before{content:"140 ms"}', say: 'All three parts are short. Good is 200 ms or less.' },
      ],
    },
    code: '/* a long list: the browser skips what is off the screen */\n.comments > li {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 120px;  /* keeps the space */\n}', lang: 'css',
    trap: 'Only the first load is not enough: INP looks at clicks, taps and keys during the whole visit. Without contain-intrinsic-size, skipped parts have no height and the scrollbar jumps.',
    points: [['Three parts: wait, work, draw', 'three|wait|delay|input delay|processing|presentation'], ['Fewer elements, content-visibility', 'element|content.visibility|dom|dom size|fewer node'], ['Show the change first, split long scripts', 'first|later|split|long|break|chunk|worker|settimeout|yield|defer']],
    src: 'https://web.dev/articles/optimize-inp',
  },
  {
    id: 'html-resource-hints', level: 3,
    q: 'What do preload, preconnect and prefetch do?',
    a: 'They are hints in the head. preload: load this file now, the page needs it soon, for example a font. preconnect: open the connection to another server early. prefetch: load a file for the next page, when the browser has time.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'No hint', bars: [[0, 2, 'HTML', 'now'], [2, 4, 'CSS', 'now'], [4, 6, 'connect', 'wait'], [6, 9, 'font', 'bad']] },
        { name: 'preconnect', bars: [[0, 2, 'HTML', 'now'], [2, 4, 'CSS', 'now'], [2, 4, 'connect', 'wait'], [4, 7, 'font', 'good']] },
        { name: 'preload', bars: [[0, 2, 'HTML', 'now'], [2, 4, 'CSS', 'now'], [2, 5, 'font', 'good']] },
        { name: 'prefetch', bars: [[0, 2, 'HTML', 'now'], [2, 4, 'CSS', 'now'], [7, 10, 'next page', 'off']] },
      ],
      steps: [
        { at: 2, say: 'HTML is read. The font name is hidden in the CSS file.' },
        { at: 4, say: 'No hint: the browser finds the font only now.' },
        { at: 5, say: 'preload: the font from your server is ready already.' },
        { at: 7, say: 'preconnect: the other server was ready, so it is faster.' },
        { at: 10, say: 'preload for this page, preconnect for another server, prefetch for the next page.' },
      ],
    },
    code: '<link rel="preload" href="/font.woff2" as="font"\n      type="font/woff2" crossorigin>\n<link rel="preconnect" href="https://cdn.example.com">\n<link rel="prefetch" href="/next-page.js">', lang: 'html',
    trap: 'A font preload needs crossorigin, also from your own server. Without it the font loads two times. And if you preload everything, nothing is first.',
    points: [['preload: this page needs it soon', 'preload'], ['preconnect: open the connection early', 'preconnect|connection'], ['prefetch: for the next page', 'prefetch|next page']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload',
  },
  {
    id: 'html-iframe-sandbox', level: 3,
    q: 'How do you show a page from another site safely in an iframe?',
    a: 'I add the sandbox attribute. An empty sandbox blocks scripts, forms, popups and access to storage. Then I allow only what is needed, for example allow-scripts. The other direction is a header: with frame-ancestors, my server decides who may put my page in an iframe.',
    pic: {
      kind: 'compare', heads: ['no sandbox', 'sandbox', 'allow-scripts'],
      rows: [['Scripts run', 'yes', 'no', 'yes'], ['Forms are sent', 'yes', 'no', 'no'], ['Popups open', 'yes', 'no', 'no'], ['Uses its own cookies', 'yes', 'no', 'no'], ['Can change your address', 'after a click', 'no', 'no'], ['Use it for', 'pages you trust', 'text, e-mail', 'maps, code examples']],
      say: ['An empty sandbox turns everything off.', 'Forms need allow-forms.', 'New windows need allow-popups.', 'Cookies and storage need allow-same-origin.', 'The frame cannot send your visitor to another site.', 'Start with nothing. Allow only what is needed.'],
    },
    code: '<iframe src="https://maps.example.com"\n        title="Map of our office"\n        sandbox="allow-scripts"\n        loading="lazy"></iframe>\n\n<!-- header: who may show MY page in a frame -->\n<!-- Content-Security-Policy: frame-ancestors \'self\' -->', lang: 'html',
    trap: 'For a page from your own site, never use allow-scripts and allow-same-origin together. That page can remove the sandbox and is free again.',
    points: [['sandbox blocks scripts, forms and popups', 'sandbox'], ['Allow only what is needed', 'allow|only what|permission|restrict'], ['frame-ancestors protects your own page', 'frame-ancestors|x-frame|who may|clickjack']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe',
  },
  {
    id: 'html-web-components', level: 3,
    q: 'What are web components?',
    a: 'They let me make my own HTML tag that works in every framework. There are three parts: a custom element is the new tag with its JavaScript class, the shadow DOM keeps its HTML and CSS private, and template with slot gives the structure and a place for the content.',
    pic: {
      kind: 'nest', tree: 'page(page button,my-card: your tag(shadow root: private(button in the card,slot: your content)))',
      steps: [
        { now: ['my-card: your tag'], say: 'Custom element: you make your own tag with a class.' },
        { now: ['shadow root: private'], say: 'Shadow DOM: the inside of the tag is private.' },
        { bad: ['page button'], off: ['button in the card'], say: 'Page CSS says button { color: red }. It cannot go inside.' },
        { good: ['button in the card'], off: ['page button'], say: 'CSS inside the card also cannot go out.' },
        { good: ['slot: your content'], say: 'The slot is the place for the content that you write.' },
        { now: ['my-card: your tag'], good: ['shadow root: private', 'slot: your content'], say: 'Own tag, private inside, and a slot for the content.' },
      ],
    },
    code: "class MyCard extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return\n    this.attachShadow({ mode: 'open' }).innerHTML =\n      '<style>button { color: green }</style>' +\n      '<slot></slot> <button>Buy</button>'\n  }\n}\ncustomElements.define('my-card', MyCard)\n// <my-card>Green tea</my-card>", lang: 'js',
    trap: 'The name must have a dash. The shadow DOM is not closed for everything: inherited CSS, such as color and font, and CSS custom properties still go inside.',
    points: [['Custom element: your own tag', 'custom element|own (html )?tag'], ['Shadow DOM keeps the inside private', 'shadow|private|encapsul'], ['Template and slot', 'template|slot'], ['Works in every framework', 'framework|reusable (anywhere|everywhere)|any project|without a (library|framework)']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_components',
  },
  {
    id: 'html-dialog-popover', level: 3,
    q: 'When do you use dialog, and when popover?',
    a: 'dialog with showModal is for something the user must answer: the page behind is blocked, the focus goes inside, and Escape closes it. popover is for menus and tips: the page still works, and a click outside closes it. Both are in the top layer, above everything, without z-index.',
    pic: {
      kind: 'live',
      html: gal(3, 1, [
        ['div with z-index', '<span class="mp cut"><i></i><i></i><u>Menu</u><span class="bx"><em>Edit</em><em>Copy</em><em>Delete</em></span></span>', 'a parent can cut it', 'no'],
        ['popover', '<span class="mp"><i></i><i></i><u>Menu</u><span class="bx"><em>Edit</em><em>Copy</em><em>Delete</em></span></span>', 'page still works, click outside closes', 'nw'],
        ['dialog', '<span class="mp md"><i></i><i></i><u>Delete</u><span class="sh"></span><span class="dg"><b>Delete the file?</b><em>Yes</em><em>No</em></span></span>', 'showModal(): page is blocked, Escape closes', 'ok'],
      ]),
      css: S + `.d{height:142px}.mp{display:block;position:relative;height:86px;border:2px solid var(--l);border-radius:8px;padding:9px}.mp i{display:block;height:6px;border-radius:3px;background:var(--l);margin-bottom:7px}.mp i+i{width:60%}
.mp u{position:absolute;left:9px;top:38px;text-decoration:none;font-size:12.5px;font-weight:600;background:var(--f);border:1.5px solid var(--l);border-radius:6px;padding:2px 9px;line-height:1.4}
.bx{position:absolute;left:9px;top:66px;width:96px;border:2px solid var(--t);background:var(--bg);border-radius:7px;padding:3px 8px;font-size:12.5px;line-height:1.5;box-shadow:0 5px 14px #0003}.bx em,.dg em{font-style:normal;display:block}.cut{overflow:hidden}
.md .sh{position:absolute;inset:-1px;background:#0009;border-radius:7px}.dg{position:absolute;inset:auto 9px;top:20px;border:2px solid var(--t);background:var(--bg);border-radius:8px;padding:7px 9px;font-size:12.5px;line-height:1.35;text-align:center}.dg b{display:block;margin-bottom:4px}.dg em{display:inline-block;border:1.5px solid var(--l);border-radius:5px;padding:1px 11px;margin:0 3px}
@container stage (max-width:460px){.p{display:grid;grid-template-columns:minmax(0,1fr) 148px;gap:2px 10px;padding:6px 8px}.p>*{margin:0!important}.d{grid-area:1/2/3/3;height:78px}.p>.k{align-self:end}.p>.note{align-self:start}.mp{height:62px;padding:6px}.mp i{margin-bottom:4px;height:4px}.mp u{top:22px;left:6px;font-size:11.5px;padding:0 7px}.bx{left:62px;top:14px;font-size:11.5px;width:74px;padding:1px 7px}.dg{top:6px;inset-inline:6px;font-size:11.5px;padding:4px}.dg b{margin-bottom:2px}}`,
      options: [
        { name: 'The old way', css: upTo(1), say: 'A div can be cut by overflow: hidden. z-index does not help.' },
        { name: 'popover', css: upTo(2), say: 'popover: above everything, and the page behind still works.' },
        { name: 'dialog', css: '', say: 'Menu or tip: popover. A question to answer: dialog.' },
      ],
    },
    code: '<!-- no JavaScript in both -->\n<button popovertarget="menu">Menu</button>\n<div id="menu" popover>Edit, Copy</div>\n\n<button command="show-modal" commandfor="ask">Delete</button>\n<dialog id="ask">\n  <p>Delete the file?</p>\n  <button command="close" commandfor="ask">No</button>\n</dialog>', lang: 'html',
    trap: 'The attribute open or the method show() opens a dialog without blocking the page. Only showModal() blocks it and moves it to the top layer.',
    points: [['dialog blocks the page behind', 'block|modal|inert|behind|backdrop|focus trap'], ['popover: the page still works', 'popover|tooltip|menu|light.?dismiss'], ['Both are in the top layer', 'top layer|z-index|above|on top']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog',
  },
];
