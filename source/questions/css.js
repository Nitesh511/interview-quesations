// CSS questions, basic to hard. The format is in AGENTS.md, sections 5 and 6.

// Shared style of the live pictures here. Colours come from assets/style.css; the second value is used when one is missing.
// .p is one part of the picture: a title in code letters, the real thing, and a short note. .t is a box with a colour that means something.
const S = `
:host{--g:var(--good,#0b6b3b);--r:var(--bad,#b8232b);--b:var(--now,#1857cc);--w:var(--wait,#7d4b00);--bg:var(--board,Canvas);--m:var(--mono,ui-monospace,Consolas,Menlo,monospace);--l:color-mix(in srgb,currentColor 32%,transparent);--f:color-mix(in srgb,currentColor 9%,transparent)}
*,::before,::after{box-sizing:border-box}
.s{container:stage/inline-size;width:100%;font-weight:500;font-size:14px;line-height:1.35;text-align:left}
.k{display:block;font:600 12.5px/1.35 var(--m);overflow-wrap:anywhere}
.s .note{display:block;margin:0;font-size:13px;line-height:1.3}
.gal{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:10px}
.p{border:2px solid var(--t,var(--l));border-radius:10px;padding:8px 10px;min-width:0;transition:opacity .25s}
.p>.k{margin-bottom:6px}.p>.note{margin-top:6px}
.t{border:2px solid var(--t,var(--l));background:color-mix(in srgb,var(--t,currentColor) 14%,var(--bg));border-radius:6px;padding:3px 8px}
.ok{--t:var(--g)}.no{--t:var(--r)}.nw{--t:var(--b)}.wt{--t:var(--w)}
.rows{display:grid;gap:7px}
.rows .p{display:grid;grid-template-columns:9.5em minmax(0,1fr) 12.5em;gap:2px 12px;align-items:center;padding:6px 10px}
.rows .p>*{margin:0}
.co{font:600 14px/1.4 var(--m);margin-top:12px;border-left:4px solid var(--t,var(--b));padding:3px 0 3px 10px;overflow-wrap:anywhere;white-space:pre-wrap}
@container stage (max-width:460px){.gal{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:7px}.p{padding:6px 7px}.s .note{font-size:12.5px}.rows{gap:6px}.rows .p{grid-template-columns:auto minmax(0,1fr);gap:4px 10px}.rows .p>.note{text-align:right}.rows .p>.d{grid-column:1/-1;grid-row:2}.co{font-size:12.5px}}`;
const part = ([title, inside, note, tone = '']) => `<section class="p ${tone}"><b class="k">${title}</b><div class="d">${inside}</div><span class="note">${note}</span></section>`;
const gal = (cols, narrow, items, after = '') => `<div class="s"><div class="gal" style="--c:${cols};--n:${narrow}">${items.map(part).join('')}</div>${after}</div>`;
const rows = items => `<div class="s"><div class="rows">${items.map(part).join('')}</div></div>`;
const upTo = n => `.p:nth-child(n+${n + 1}){opacity:.2}`;                 // parts 1 to n are shown, the rest is faint
const svg = s => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" width="160" height="90">${s}</svg>`);
const hill = svg('<rect width="160" height="90" fill="#9cc9ee"/><circle cx="122" cy="26" r="12" fill="#ffd15c"/><path d="M0 90 55 22 110 90z" fill="#5b7796"/><path d="M55 22 41 39l9-2 6 5 6-6 7 2z" fill="#fff"/><path d="M75 90l35-40 50 40z" fill="#435d79"/>');
const soft = hill.replace('viewBox', 'preserveAspectRatio%3D%22none%22%20viewBox');   // this one can be pulled out of shape
// A small page that is already scrolled: the browser itself stops at the element with .to (scroll snap)
const SCROLL = '.sc{overflow:auto;scrollbar-width:none;scroll-snap-type:y mandatory;height:100%}.to{scroll-snap-align:start}';

module.exports = [
  // ---------- basic ----------
  {
    id: 'css-box-model', level: 1,
    q: 'What is the box model?',
    a: 'Every element is a box with four parts. In the middle is the content. Around it comes padding, then the border, then the margin. Padding is space inside the border and has the background. Margin is space outside, between this box and the next one.',
    pic: { kind: 'widget', name: 'box-model' },
    code: '.card {\n  width: 200px;\n  padding: 20px;             /* inside, has the background */\n  border: 1px solid gray;\n  margin: 16px;              /* outside, transparent */\n}', lang: 'css',
    trap: 'width is normally only the content, so padding and border make the box bigger. With box-sizing: border-box they are inside the width. Margin is never a part of the width.',
    points: [['Content, padding, border, margin', 'content.*padding.*border.*margin'], ['Padding is inside, with the background', 'padding is|inside|space inside|around the content|between the (content|border)'], ['Margin is outside', 'outside|between|other elements|neighbou?r']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction',
  },
  {
    id: 'css-box-sizing', level: 1,
    q: 'What does box-sizing: border-box do?',
    a: 'Normally width is only the content, and padding and border are added to it. So a box of 200 pixels can become 250 pixels wide. With border-box the width includes padding and border, so the box stays exactly as wide as I wrote. Most projects set it for all elements.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="ru"><span>width: 200px</span></div><div class="bx b1"><i>content-box</i></div><div class="su s1">200 + 20 + 20 + 5 + 5 = <b>250px</b></div><div class="bx b2"><i>border-box</i></div><div class="su s2">padding and border are inside: <b>200px</b></div></div>',
      css: S + `.ru{width:200px;border:solid currentColor;border-width:0 2px;text-align:center;font:600 13px/1.3 var(--m);position:relative;margin-bottom:8px}.ru::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:2px solid}.ru span{background:var(--bg);position:relative;padding:0 6px}
.bx{width:200px;padding:14px 20px;border:5px solid var(--t);background:color-mix(in srgb,var(--t) 16%,transparent)}.bx i{display:block;font:600 14px/1.5 var(--m);background:var(--bg);text-align:center;border-radius:2px}
.b1{box-sizing:content-box;--t:var(--r)}.b2{box-sizing:border-box;--t:var(--g)}.su{font-size:15px;margin:5px 0 12px;background:var(--bg);position:relative;z-index:1;width:max-content;padding-right:6px}.s2{margin-bottom:0}.s{position:relative}.s::after{content:"";position:absolute;left:198px;top:0;bottom:24px;border-left:2px dashed}`,
      options: [
        { name: 'content-box', css: '.b2,.s2{opacity:.15}', say: 'Normal: padding and border are added. The box is too wide.' },
        { name: 'border-box', css: '.b1,.s1{opacity:.15}', say: 'border-box: padding and border go inside. The box is 200px.' },
        { name: 'Both', css: '', say: 'Same width, same padding, same border. Only border-box keeps 200px.' },
      ],
    },
    code: '*, *::before, *::after {\n  box-sizing: border-box;\n}', lang: 'css',
    trap: 'Without it, width: 100% together with padding makes a box wider than its parent, and the page scrolls to the side.',
    points: [['Normally width is only the content', 'only the content|content.box|added|content only|by default|on top of'], ['border-box includes padding and border', 'includ|inside'], ['The box keeps the width you wrote', 'exact|stays|keeps|total|same (width|size)|does not grow']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing',
  },
  {
    id: 'css-display', level: 1,
    q: 'What is the difference between block, inline, inline-block and none?',
    a: 'block takes a full line. inline stays in the text, and width and height do nothing. inline-block stays in the text too, but width and height work. none removes the element completely, so it takes no space.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['block', 'text <span class="e">A</span><span class="e">B</span> text', 'own line, size works', 'nw'],
        ['inline', 'text <span class="e">A</span> <span class="e">B</span> text', 'in the line, size does nothing', 'wt'],
        ['inline-block', 'text <span class="e">A</span> <span class="e">B</span> text', 'in the line, and size works', 'ok'],
        ['none', 'text <span class="e x">A</span> <span class="e">B</span> text', 'A is gone, no space', 'no'],
      ]),
      css: S + `.p{padding:5px 10px 6px}.p>.k{font-size:14px;margin-bottom:2px}.p>.note{margin-top:2px}.d{height:70px;line-height:1.1;font-size:14px;display:flow-root}.e{width:62px;height:24px;border:2px solid var(--t);background:color-mix(in srgb,var(--t) 18%,transparent);font-weight:700;padding:0 6px;border-radius:4px;line-height:20px}
.p:nth-child(1) .e{display:block;height:19px;line-height:15px;margin-bottom:1px}.p:nth-child(3) .e{display:inline-block;height:34px;line-height:30px}.p:nth-child(4) .e{display:inline-block}.p:nth-child(4) .x{display:none}
@container stage (max-width:460px){.e{width:28px}.d{font-size:13px}.p:nth-child(1) .e{width:60px}}`,
      options: [
        { name: 'block', css: upTo(1), say: 'block: each box takes its own line.' },
        { name: 'inline', css: upTo(2), say: 'inline: like a word. Width and height do nothing.' },
        { name: 'inline-block', css: upTo(3), say: 'inline-block: in the line, but with your width and height.' },
        { name: 'none', css: '', say: 'none: the element is gone and takes no space.' },
      ],
    },
    trap: 'display: flex and display: grid are different: they change how the children are placed. From outside, the container itself is still a block.',
    points: [['block: a full line', 'block takes|full line|own line|new line|full width|whole (line|width|row)|entire'], ['inline: width and height do nothing', 'nothing|not work|ignore|cannot (set|change|give)|does not (apply|accept|respect)|only as (much|wide)'], ['inline-block: in the line, size works', 'inline-block'], ['none: no space', 'none']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display',
  },
  {
    id: 'css-position', level: 1,
    q: 'What are the values of position?',
    a: 'static is the normal place. relative moves the box, but keeps its old space. absolute takes it out of the page flow and places it in the nearest parent that has a position. fixed stays on the screen when you scroll. sticky is normal first, then sticks when it reaches the edge.',
    pic: {
      kind: 'live',
      html: gal(5, 3, [
        ['static', '<div class="mi"><i></i><i class="h">box</i><i></i></div>', 'normal place'],
        ['relative', '<div class="mi"><i></i><i class="h">box</i><i></i></div>', 'moved, old space stays', 'nw'],
        ['absolute', '<div class="mi"><i></i><i class="h">box</i><i></i></div>', 'in the corner of its parent', 'nw'],
        ['fixed', '<div class="mi fx"><div class="sc"><i></i><i class="h">box</i><i></i><i class="to"></i><i></i><i></i><i></i></div></div>', 'you scroll, it stays on the screen', 'ok'],
        ['sticky', '<div class="mi"><div class="sc"><i></i><i class="h">box</i><i></i><i class="to"></i><i></i><i></i><i></i></div></div>', 'you scroll, it sticks at the top', 'ok'],
      ]),
      css: S + SCROLL + `.p>.k{font-size:14.5px}.p{padding:7px 8px}.mi{height:116px;border:2px dashed var(--l);border-radius:7px;padding:6px;position:relative;overflow:hidden}.mi i{display:block;height:24px;border-radius:4px;background:color-mix(in srgb,currentColor 16%,transparent);margin-bottom:6px}
.mi .h{background:var(--b);color:var(--bg);font:700 13px/24px inherit;font-family:inherit;font-style:normal;font-size:13px;line-height:24px;text-align:center;width:52px;z-index:1}
.p:nth-child(2) .h{position:relative;left:16px;top:14px}.p:nth-child(2) .mi::before{content:"";position:absolute;left:6px;top:36px;width:52px;height:24px;border:2px dashed var(--b);border-radius:4px}
.p:nth-child(3) .h{position:absolute;right:0;bottom:0;margin:0}
.fx{transform:translateZ(0)}.p:nth-child(4) .h{position:fixed;right:4px;bottom:4px;margin:0}
.p:nth-child(5) .h{position:sticky;top:0}.p:nth-child(n+4) .mi::after{content:"↕";position:absolute;right:3px;top:0;font-weight:700;font-size:17px}
@container stage (max-width:460px){.p{padding:5px 6px}.p>.k{font-size:13px}.mi{height:98px;padding:4px}.mi i{height:20px;margin-bottom:5px}.mi .h{height:20px;line-height:20px;width:42px}.p:nth-child(2) .mi::before{height:20px;width:42px;left:4px;top:29px}.s .p>.note{font-size:12px;line-height:1.2}}`,
      options: [
        { name: 'static', css: upTo(1), say: 'static: the normal place, one after the other.' },
        { name: 'relative', css: upTo(2), say: 'relative: it moves, but its old space stays empty.' },
        { name: 'absolute', css: upTo(3), say: 'absolute: out of the flow. The next box moves up.' },
        { name: 'fixed', css: upTo(4), say: 'fixed: the page scrolls, the box stays on the screen.' },
        { name: 'sticky', css: '', say: 'sticky: it scrolls first, then it sticks at the top.' },
      ],
    },
    code: '.menu  { position: sticky; top: 0 }\n.badge { position: absolute; top: 0; right: 0 }\n.card  { position: relative }   /* parent of the badge */\n.chat  { position: fixed; right: 16px; bottom: 16px }', lang: 'css',
    trap: 'top, left and z-index do nothing on a static element. And fixed is not fixed to the screen when a parent has transform or filter.',
    points: [['relative: moves, keeps its space', 'relative'], ['absolute: nearest parent with a position', 'nearest|positioned|ancestor|closest'], ['fixed: stays on the screen', 'fixed'], ['sticky: sticks when you scroll', 'sticky']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position',
  },
  {
    id: 'css-specificity', level: 1,
    q: 'How does specificity work?',
    a: 'When two rules set the same property, the stronger selector wins. I count three numbers: ids, classes, and tags. One id is stronger than any number of classes, and one class is stronger than any number of tags. If they are equal, the later rule wins.',
    pic: {
      kind: 'live',
      html: `<div class="s"><p class="text" id="intro">Which colour do I get?</p><div class="tb"><b></b><b>id</b><b>class</b><b>tag</b><b></b></div>${[['p', 0, 0, 1, 'r1'], ['.text', 0, 1, 0, 'r2'], ['p.text', 0, 1, 1, 'r3'], ['#intro', 1, 0, 0, 'r4']].map(([s, a, b, c, r]) => `<div class="tb ${r}"><b class="k">${s}</b><i>${a}</i><i>${b}</i><i>${c}</i><em></em></div>`).join('')}</div>`,
      css: S + `p{margin:0 0 10px;font-weight:700;font-size:17px;padding:10px 14px;border-radius:8px;border:2px solid var(--l)}
.tb{display:grid;grid-template-columns:minmax(0,1.3fr) repeat(3,minmax(0,.7fr)) minmax(0,1.2fr);gap:8px;align-items:center;padding:4px 10px;border:2px solid transparent;border-radius:8px;margin-bottom:3px}.tb>b:not(.k){text-align:center;font-size:13px}.tb .k{font-size:16px}.tb i{font:700 17px/1.45 var(--m);font-style:normal;text-align:center;border-radius:5px;background:var(--f)}.tb em{font-style:normal;font-weight:700}
@container stage (max-width:460px){.tb{gap:5px;padding:4px 6px}.tb .k{font-size:14px}}`,
      options: [
        { name: 'p', css: 'p{background:color-mix(in srgb,var(--l) 60%,var(--bg))}.r1{border-color:var(--l)}.r1 em::before{content:"wins"}.r2,.r3,.r4{opacity:.2}', say: 'Only a tag rule: 0 ids, 0 classes, 1 tag.' },
        { name: '.text', css: 'p{background:color-mix(in srgb,var(--l) 60%,var(--bg))}.text{background:color-mix(in srgb,var(--b) 24%,var(--bg))}.r2{border-color:var(--b)}.r2 em::before{content:"wins"}.r3,.r4{opacity:.2}', say: 'A class is stronger than a tag. Compare from the left.' },
        { name: 'p.text', css: 'p{background:color-mix(in srgb,var(--l) 60%,var(--bg))}p.text{background:color-mix(in srgb,var(--w) 28%,var(--bg))}.text{background:color-mix(in srgb,var(--b) 24%,var(--bg))}.r3{border-color:var(--w)}.r3 em::before{content:"wins"}.r4{opacity:.2}', say: 'Same number of classes, but one tag more. It wins.' },
        { name: '#intro', css: 'p{background:color-mix(in srgb,var(--l) 60%,var(--bg))}#intro{background:color-mix(in srgb,var(--g) 28%,var(--bg))}p.text{background:color-mix(in srgb,var(--w) 28%,var(--bg))}.text{background:color-mix(in srgb,var(--b) 24%,var(--bg))}.r4{border-color:var(--g)}.r4 em::before{content:"wins ✓"}', say: 'One id beats all classes and tags. The first number decides.' },
      ],
    },
    code: '#intro  { color: green }   /* 1-0-0  wins */\np.text  { color: orange }  /* 0-1-1 */\n.text   { color: blue }    /* 0-1-0 */\np       { color: gray }    /* 0-0-1 */\n\n:where(#intro) p { }       /* 0-0-1, :where counts zero */', lang: 'css',
    trap: 'The style attribute is stronger than every selector, and !important is stronger than both. Do not use !important to win: the next person needs one more. Use a class or a cascade layer.',
    points: [['Count ids, classes, tags', '\\bids?\\b.*class.*tag|\\bids?\\b.*class.*(element|type)|\\binline.*\\bids?\\b.*class'], ['One id beats all classes', 'id is stronger|id beats|any number|\\bids?, ?(and )?then (the )?class|then ids|\\bid (wins|is higher|is stronger|has more|first)|\\bids? (are|is) (higher|stronger)|higher than|stronger than'], ['If equal, the later rule wins', 'later|last|comes after|source order']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity',
  },
  {
    id: 'css-inheritance', level: 1,
    q: 'Which CSS properties go from a parent to its children?',
    a: 'Mostly text properties are inherited: color, font, line-height, text-align. Box properties are not: margin, padding, border, width, background. If I want such a value from the parent, I write inherit.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="two"><div class="par"><b>Parent</b><div class="chi">Child: I have no style</div></div><div class="ls"><div class="t ok"><b>Goes down</b>color, font, line-height, text-align, visibility</div><div class="t no"><b>Stays on the parent</b>border, margin, padding, width, background</div></div></div><div class="co"></div></div>',
      css: S + `.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:start}.par{padding:14px;min-height:122px;font-size:16px;border:2px dashed var(--l);border-radius:4px}.chi{margin-top:12px;padding:10px 12px;outline:2px dashed var(--l);outline-offset:2px;border-radius:4px}.ls{display:grid;gap:10px;visibility:hidden}.ls .t{padding:8px 12px}.ls b{display:block}
@container stage (max-width:460px){.two{gap:9px}.par{padding:9px;font-size:14px;min-height:150px}.chi{padding:8px}.ls .t{padding:6px 8px;font-size:12.5px;line-height:1.3}}`,
      options: [
        { name: 'color on the parent', css: '.par{color:var(--g);font-weight:700;font-style:italic}.co{--t:var(--g)}.co::before{content:".parent { color: green; font: italic bold … }"}', say: 'Colour and font go down. The child gets them too.' },
        { name: 'border on the parent', css: '.par{border:5px solid var(--r)}.co{--t:var(--r)}.co::before{content:".parent { border: 5px solid red }"}', say: 'A border does not go down. The child has none.' },
        { name: 'border: inherit', css: '.par,.chi{border:5px solid var(--b)}.chi{border:inherit;outline:0}.co::before{content:".child { border: inherit }"}', say: 'inherit takes the value of the parent by hand.' },
        { name: 'The rule', css: '.par{color:var(--g);font-weight:700;border:5px solid var(--r)}.par{border-radius:4px}.ls{visibility:visible}.co{--t:var(--g)}.co::before{content:"inherit: take it by hand"}', say: 'Text styles go down. Box styles stay.' },
      ],
    },
    trap: 'Buttons and inputs do not take the font of the page, because the browser gives them its own. Write font: inherit for them.',
    points: [['Text properties are inherited', 'text|color|font'], ['Box properties are not', 'not:|not inherited|box|(width|margin|padding|border)'], ['inherit takes it by hand', 'write inherit|inherit\\b']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance',
  },
  {
    id: 'css-units', level: 1,
    q: 'What is the difference between px, %, em, rem and vw?',
    a: 'px is a fixed size. Percent depends on the parent. em depends on the font size of this element, and rem on the font size of the html element. vw is one percent of the window width. For text I use rem, so it grows when a user chooses bigger text.',
    pic: {
      kind: 'live',
      html: rows([
        ['100px', '<i class="u1"></i>', 'always the same'],
        ['50%', '<i class="u2"></i>', 'half of the parent', 'nw'],
        ['5em', '<i class="u3"></i>', 'text size of this element', 'wt'],
        ['5rem', '<i class="u4"></i>', 'text size of the page', 'ok'],
        ['10vw', '<i class="u5"></i>', 'width of the window', 'nw'],
      ]),
      css: S + `.rows .p{padding:5px 10px}@container stage (min-width:461px){.rows .p{grid-template-columns:4.6em minmax(0,1fr) 13em}}.p>.k{font-size:15px}.d{border:2px dashed var(--l);border-radius:5px;overflow:hidden;padding:2px 0}.d i{display:block;height:20px;background:var(--t,currentColor);border-radius:0 4px 4px 0;transition:width .5s}.u1{width:100px}.u2{width:50%}.u3{font-size:20px;width:5em}.u4{width:5rem}.u5{width:10vw}
@container stage (max-width:460px){.rows .p{padding:3px 8px 5px}.d i{height:14px}}`,
      options: [
        { name: 'px', css: upTo(1), say: 'px: always the same size.' },
        { name: '%', css: upTo(2), say: '%: a part of the parent, the dashed box.' },
        { name: 'em and rem', css: upTo(4), say: 'em: text size of this element. rem: text size of the page.' },
        { name: 'vw', css: '', say: 'vw: a part of the window. 100vw is the full width.' },
        { name: 'User wants bigger text', css: '.u3{font-size:30px!important}.u4{width:7.5rem!important}.p:nth-child(3)>.note::after,.p:nth-child(4)>.note::after{content:": grows";font-weight:700}', say: 'em and rem grow with the text. px does not.' },
      ],
    },
    code: 'html    { font-size: 100% }   /* 16px, or what the user wants */\nh1      { font-size: 2rem }\n.button { padding: .5em 1em } /* grows with its own text */\n.page   { width: 90%; max-width: 70rem }\n.hero   { min-height: 100dvh }', lang: 'css',
    trap: 'A percent in padding or margin is always a part of the parent WIDTH, also for top and bottom. On phones use dvh, not vh: 100vh is taller than the screen while the address bar is visible.',
    points: [['px is fixed', 'px'], ['% depends on the parent', 'parent'], ['em: this element, rem: the html element', '\\brem\\b'], ['vw: the window', 'window|viewport|\\bvw\\b']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length',
  },
  {
    id: 'css-center', level: 1,
    q: 'How do you centre a box, across and up and down?',
    a: 'With grid: display grid and place-items center on the parent. Or with flex: justify-content center and align-items center. margin auto centres only from left to right, and text-align only the text. The parent needs a height, or up and down does nothing.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="ar"><div class="t bo">Box</div></div><div class="co"></div></div>',
      css: S + `.ar{height:172px;border:2px dashed var(--l);border-radius:9px;background:linear-gradient(var(--l) 0 0) center/1px 100% no-repeat,linear-gradient(var(--l) 0 0) center/100% 1px no-repeat}.bo{width:150px;padding:16px 10px;font-weight:700;font-size:16px;background:color-mix(in srgb,var(--t) 20%,var(--bg))}`,
      options: [
        { name: 'text-align', css: '.bo{--t:var(--r);text-align:center}.co{--t:var(--r)}.co::before{content:"text-align: center"}', say: 'Only the text is in the middle. The box did not move.' },
        { name: 'margin: auto', css: '.bo{--t:var(--w);text-align:center;margin:0 auto}.co{--t:var(--w)}.co::before{content:"width: 150px; margin: 0 auto"}', say: 'Left and right are good. Up and down not.' },
        { name: 'flex', css: '.ar{display:flex;justify-content:center;align-items:center}.bo{--t:var(--g);text-align:center}.co{--t:var(--g)}.co::before{content:"display: flex; justify-content: center; align-items: center"}', say: 'flex: both directions, with two lines on the parent.' },
        { name: 'grid', css: '.ar{display:grid;place-items:center}.bo{--t:var(--g);text-align:center}.co{--t:var(--g)}.co::before{content:"display: grid; place-items: center"}', say: 'grid: both directions, with one line on the parent.' },
      ],
    },
    code: '.parent {\n  min-height: 300px;\n  display: grid;\n  place-items: center;\n}\n\n/* a box above the page */\n.popup { position: absolute; inset: 0; margin: auto;\n         width: 300px; height: fit-content }', lang: 'css',
    trap: 'Interviewers ask for more ways. An older one is position: absolute with top: 50%, left: 50% and transform: translate(-50%, -50%).',
    points: [['Grid: place-items center', 'place-items|grid'], ['Flex: justify-content and align-items', 'justify-content|flex'], ['margin auto: only left and right', 'margin auto|auto|margin.{0,12}auto'], ['The parent needs a height', 'height']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Center_an_element',
  },
  {
    id: 'css-hide-element', level: 1,
    q: 'What is the difference between display: none, visibility: hidden and opacity: 0?',
    a: 'display none removes the element: no space, no clicks, and a screen reader does not say it. visibility hidden makes it invisible, but its space stays. opacity 0 is only transparent: the space stays, clicks still work, and a screen reader still says it.',
    pic: {
      kind: 'live',
      html: gal(3, 1, [
        ['display: none', '<span class="bx">A</span><span class="bx x">B</span><span class="bx">C</span>', '<i class="n">Space stays</i><i class="n">Click works</i><i class="n">Screen reader</i>'],
        ['visibility: hidden', '<span class="bx">A</span><span class="gh"><span class="bx x">B</span></span><span class="bx">C</span>', '<i class="y">Space stays</i><i class="n">Click works</i><i class="n">Screen reader</i>'],
        ['opacity: 0', '<span class="bx">A</span><span class="gh"><span class="bx x">B</span></span><span class="bx">C</span>', '<i class="y">Space stays</i><i class="y">Click works</i><i class="y">Screen reader</i>'],
      ]),
      css: S + `.d{display:flex;gap:7px;height:52px}.bx{width:48px;height:48px;display:grid;place-items:center;border-radius:7px;font-weight:700;font-size:17px;border:2px solid var(--b);background:color-mix(in srgb,var(--b) 16%,transparent)}.gh{border-radius:7px;outline:2px dashed var(--l);outline-offset:-2px}
.p:nth-child(1) .x{display:none}.p:nth-child(2) .x{visibility:hidden}.p:nth-child(3) .x{opacity:0}
.p>.note{font-size:14.5px!important;margin-top:10px}.note i{display:block;font-style:normal;line-height:1.65}.note i::before{display:inline-block;width:1.4em;font-weight:700}.y::before{content:"✓";color:var(--g)}.n::before{content:"✕";color:var(--r)}
@container stage (max-width:460px){.p{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}.p>*{margin:0!important}.p>.note{grid-area:1/2/3/3;font-size:13.5px!important}.note i{line-height:1.5}.bx{width:38px;height:38px}.d{height:40px}}`,
      options: [
        { name: 'display: none', css: upTo(1), say: 'B is gone. C moves to its place.' },
        { name: 'visibility: hidden', css: upTo(2), say: 'B is invisible, but its space stays.' },
        { name: 'opacity: 0', css: '', say: 'B is only transparent. You can still click it.' },
      ],
    },
    code: '/* hidden for eyes, but a screen reader says it */\n.visually-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}', lang: 'css',
    trap: 'A button with opacity: 0 still gets the focus with the Tab key, so the user is on something that nobody can see.',
    points: [['display none: no space', 'no space|remove|gone|takes no|not (take|occupy)|removed'], ['visibility hidden: the space stays', 'space stays|keeps|still (takes|occup)|occup|(takes|keeps|reserves) (its |the )?space|remain'], ['opacity 0: clicks still work', 'click|interact|clickable|still (works|active)']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility',
  },
  {
    id: 'css-pseudo', level: 1,
    q: 'What is the difference between a pseudo-class and a pseudo-element?',
    a: 'A pseudo-class, with one colon, selects an element in a special state or place, such as :hover or :first-child. A pseudo-element, with two colons, styles a part of an element, or adds something that is not in the HTML, such as ::before.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        [':pseudo-class', '<ul><li>one</li><li>two</li><li>three</li><li>four</li></ul>', 'WHICH element? A state or a place', 'nw'],
        ['::pseudo-element', '<p class="pp">Tea is good. This text has no extra element in the HTML.</p>', 'WHICH PART of the element?', 'ok'],
      ], '<div class="co"></div>'),
      css: S + `.p>.k{font-size:15px}.d{height:122px}ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}li{border:2px solid var(--l);border-radius:6px;padding:1px 10px;font-weight:600;line-height:22px}.pp{margin:4px 0;font-size:16px;line-height:1.4}
@container stage (max-width:460px){.p>.k{font-size:11.5px}.pp{font-size:14px}.d{height:126px}}`,
      options: [
        { name: ':nth-child(even)', css: 'li:nth-child(even){border-color:var(--b);background:color-mix(in srgb,var(--b) 20%,transparent)}.p:nth-child(2){opacity:.2}.co::before{content:"li:nth-child(even) { … }"}', say: 'One colon: which elements? Here number 2 and 4.' },
        { name: ':hover', css: 'li:hover{border-color:var(--b);background:color-mix(in srgb,var(--b) 20%,transparent)}li:first-child:not(ul:hover *){border-color:var(--b);background:color-mix(in srgb,var(--b) 20%,transparent)}li:first-child:not(ul:hover *)::after{content:"  ← mouse"}.p:nth-child(2){opacity:.2}.co::before{content:"li:hover { … }"}', say: 'Or a state: the mouse is on it. Try it.' },
        { name: '::before', css: '.pp::before{content:"✓ ";color:var(--g);font-weight:700;font-size:1.3em}.p:nth-child(1){opacity:.2}.co{--t:var(--g)}.co::before{content:\'p::before { content: "✓" }\'}', say: 'Two colons: ::before adds something that is not in the HTML.' },
        { name: 'Both', css: 'li:nth-child(even){border-color:var(--b);background:color-mix(in srgb,var(--b) 20%,transparent)}.pp::before{content:"✓ ";color:var(--g);font-weight:700;font-size:1.3em}.pp::first-line{font-weight:700;color:var(--g)}.co{--t:var(--g)}.co::before{content:"li:nth-child(even)   p::before   p::first-line"}', say: 'One colon: which element. Two colons: which part.' },
      ],
    },
    trap: '::before and ::after do not appear without content, also when it is empty: content: "". They do not work on img and input.',
    points: [['Pseudo-class: a state or place', 'state|place|:hover|hover|focus|nth'], ['Pseudo-element: a part of the element', 'part|::?before|::?after|first-(line|letter)|specific part'], ['One colon and two colons', 'colon']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements',
  },
  {
    id: 'css-overflow', level: 1,
    q: 'What does overflow do?',
    a: 'It decides what happens when the content is bigger than the box. visible, the normal value, lets it stick out. hidden cuts it. scroll always shows scrollbars. auto shows a scrollbar only when it is needed.',
    pic: {
      kind: 'live',
      html: gal(2, 2, ['visible', 'hidden', 'scroll', 'auto'].map((v, i) => [v, `<div class="bx o${i}">This text is much too long for the small box, so it needs more space.</div>`, ['sticks out', 'is cut, you cannot read the rest', 'scrollbars, always', 'scrollbar only when needed'][i], ['wt', 'no', 'nw', 'ok'][i]])),
      css: S + `.p{padding:5px 10px 6px}.p>.k{font-size:14px;margin-bottom:3px}.d{height:74px}.bx{height:46px;width:min(172px,100%);border:2px solid var(--t);border-radius:5px;padding:2px 7px;font-size:14px;line-height:1.3;background:color-mix(in srgb,var(--t) 13%,transparent)}.o1{overflow:hidden}.o2{overflow:scroll}.o3{overflow:auto}
@container stage (max-width:460px){.bx{font-size:13px}.d{height:92px}.o0{height:44px}}`,
      options: [
        { name: 'visible', css: upTo(1), say: 'visible: the normal value. The text goes over the edge.' },
        { name: 'hidden', css: upTo(2), say: 'hidden: the rest is cut.' },
        { name: 'scroll', css: upTo(3), say: 'scroll: always with scrollbars, also when not needed.' },
        { name: 'auto', css: '', say: 'auto: a scrollbar only when the content is too big.' },
      ],
    },
    trap: 'overflow: hidden on a parent stops position: sticky inside it. If you only want to cut, use overflow: clip. It does not make a scroll box.',
    points: [['For content that is bigger than the box', 'bigger|too (big|long)|larger|does not fit|exceed|overflows'], ['hidden cuts', 'hidden|clip'], ['auto: scrollbar only when needed', 'auto|scroll.*(needed|necessary)']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow',
  },
  {
    id: 'css-flexbox', level: 1,
    q: 'How does flexbox work?',
    a: 'I write display flex on the parent, and the children stand in one row. justify-content places them along the row, and align-items places them across it. flex-direction column turns the row into a column. gap makes space between them, and flex-wrap allows more lines.',
    pic: { kind: 'widget', name: 'flex' },
    code: '.menu {\n  display: flex;\n  justify-content: space-between;  /* along the row */\n  align-items: center;             /* across the row */\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.logo { margin-right: auto }       /* pushes the rest away */', lang: 'css',
    trap: 'With flex-direction: column the two change: justify-content is now up and down, and align-items is left and right.',
    points: [['display flex on the parent', 'parent|container'], ['justify-content: along the row', 'justify'], ['align-items: across the row', 'align']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts',
  },
  {
    id: 'css-object-fit', level: 1,
    q: 'How do you put an image in a box without making it look wrong?',
    a: 'With object-fit. cover fills the whole box and cuts the edges, so it is good for cards and profile photos. contain shows the full image, but can leave empty space. The normal value, fill, pulls the image out of shape.',
    pic: {
      kind: 'live',
      html: gal(3, 3, [
        ['fill', `<img src="${soft}" alt="">`, 'out of shape (normal value)', 'no'],
        ['contain', `<img src="${soft}" alt="">`, 'full image, empty space', 'wt'],
        ['cover', `<img src="${soft}" alt="">`, 'box is full, edges are cut', 'ok'],
      ]),
      css: S + `.p>.k{font-size:15px}.d{display:grid;place-items:center}.d img{width:min(118px,100%);aspect-ratio:.86;height:auto;border:3px solid var(--t);border-radius:8px;background:var(--f);display:block}.p:nth-child(1) img{object-fit:fill}.p:nth-child(2) img{object-fit:contain}.p:nth-child(3) img{object-fit:cover}`,
      options: [
        { name: 'fill', css: upTo(1), say: 'fill: the image is pressed into the box. It looks wrong.' },
        { name: 'contain', css: upTo(2), say: 'contain: you see all of it, with empty space.' },
        { name: 'cover', css: '', say: 'cover: no empty space and the right shape. Good for cards.' },
      ],
    },
    code: '.card img {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n  object-position: center top;  /* keep the face */\n}', lang: 'css',
    trap: 'object-fit needs both a width and a height on the image (or an aspect-ratio). For a background image the same idea is background-size: cover.',
    points: [['cover fills the box and cuts the edges', 'cover'], ['contain shows the full image', 'contain'], ['The normal value makes it look wrong', 'fill|shape|normal|stretch|distort|aspect|ratio|squash']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit',
  },

  // ---------- medium ----------
  {
    id: 'css-cascade', level: 2,
    q: 'Many rules set the same property. How does the browser choose one?',
    a: 'It asks in this order. First importance: important wins. Then the style attribute. Then layers: CSS outside a layer beats CSS in a layer. Then specificity: the stronger selector. If all is equal, the rule that comes last wins. This is the cascade.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="rl">${[['@layer base { #buy { red } }', 'in a layer: weaker'], ['button { gray }', 'weaker selector'], ['.buy { orange }', 'came earlier'], ['.buy { green }', 'last one: WINS']].map(([c, w], i) => `<div class="t c${i + 1}"><b class="k">${c}</b><span class="why">${w}</span></div>`).join('')}</div><div class="en"><span class="ask"></span><button class="buy" id="buy" type="button">Buy</button></div></div>`,
      css: S + `.rl{display:grid;gap:7px}.rl .t{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:12px;align-items:center;padding:7px 12px;min-height:36px}.rl .k{font-size:14px}.why{font-weight:700;visibility:hidden}.rl .t.out{--t:var(--r);opacity:.62}
.en{display:flex;gap:14px;align-items:center;justify-content:space-between;margin-top:13px}.ask{font-size:16px;font-weight:700}.en button{font-weight:700;font-size:16px;padding:9px 26px;border:0;border-radius:8px;color:var(--bg);flex:none}
@layer base{#buy{background:var(--r)}}button{background:gray}.buy{background:var(--w)}.buy{background:var(--g)}
@container stage (max-width:460px){.rl .t{padding:5px 8px;gap:6px}.rl .k{font-size:12px}.why{font-size:13px}.ask{font-size:14.5px}}`,
      options: [
        { name: 'Importance', css: '.ask::before{content:"1. Has one !important? No. All stay."}', say: 'Four rules for one button. First question: is one !important?' },
        { name: 'Layers', css: '.c1{--t:var(--r);opacity:.62}.c1 .k{text-decoration:line-through}.c1 .why{visibility:visible}.ask::before{content:"2. In a layer? It loses to CSS outside."}', say: 'The rule in the layer goes out, also with its id.' },
        { name: 'Specificity', css: '.c1,.c2{--t:var(--r);opacity:.62}:is(.c1,.c2) .k{text-decoration:line-through}:is(.c1,.c2) .why{visibility:visible}.ask::before{content:"3. Which selector is stronger? The class."}', say: 'A class is stronger than a tag. button goes out.' },
        { name: 'Order', css: '.c1,.c2,.c3{--t:var(--r);opacity:.62}:is(.c1,.c2,.c3) .k{text-decoration:line-through}.why{visibility:visible}.c4{--t:var(--g)}.ask::before{content:"4. Which one comes last? The green one."}', say: 'Importance, layer, specificity, order. The last one wins.' },
      ],
    },
    trap: 'With !important the layers turn around: an important rule in a layer beats an important rule outside. And the order in the class attribute does not matter, only the order in the CSS.',
    points: [['First importance', 'importan'], ['Then layers', 'layer'], ['Then specificity', 'specific|stronger selector'], ['Then the order: the last wins', 'last|later|order']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction',
  },
  {
    id: 'css-margin-collapse', level: 2,
    q: 'What is margin collapse?',
    a: 'When two blocks stand one above the other, their margins join, and only the bigger one counts. So 40 and 20 pixels give 40, not 60. It also happens between a parent and its first child. It happens only up and down, and never in flex or grid.',
    pic: {
      kind: 'live',
      html: gal(3, 3, [
        ['block', '<div class="t a">bottom 40</div><div class="t b">top 20</div>', '40, not 60', 'nw'],
        ['flex or grid', '<div class="t a">bottom 40</div><div class="t b">top 20</div>', '40 + 20 = 60', 'ok'],
        ['parent and child', '<div class="t a0">before</div><div class="pa"><div class="t ch">child: 40</div></div>', 'margin goes out of the parent', 'wt'],
      ]),
      css: S + `.d{height:142px;display:flow-root}.d .t{padding:0 8px;font-size:13.5px;font-weight:600;line-height:30px;height:34px;white-space:nowrap;overflow:visible;position:relative}.a{margin-bottom:40px}.b{margin-top:20px}.a::after,.a0::after{position:absolute;left:12px;right:12px;top:calc(100% + 2px);height:40px;content:"40px";display:grid;place-items:center;font:700 14px/1 var(--m);background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--t) 26%,transparent) 0 5px,transparent 5px 10px)}
.p:nth-child(2) .d{display:flex;flex-direction:column}.p:nth-child(2) .d .t{flex:none}.p:nth-child(2) .a::after{content:"60px";height:60px}
.pa{background:color-mix(in srgb,var(--t) 26%,transparent);height:62px;border-radius:6px}.ch{margin-top:40px;width:86%}
@container stage (max-width:460px){.d .t{font-size:11.5px;padding:0 4px}.ch{width:100%}.p>.k{font-size:12px;min-height:2.7em}}`,
      options: [
        { name: 'Two blocks', css: upTo(1), say: '40 below and 20 above. The bigger one wins: 40.' },
        { name: 'In flex or grid', css: upTo(2), say: 'In flex and grid nothing joins: 60.' },
        { name: 'Parent and first child', css: '', say: 'The margin of the child goes out and moves the parent down.' },
      ],
    },
    code: '/* stop it: the margin of the child stays inside */\n.parent { display: flow-root }\n\n/* or do not use margins for this at all */\n.list { display: grid; gap: 20px }', lang: 'css',
    trap: 'A padding or a border on the parent also stops it, because then something is between the two margins. Margins left and right never join.',
    points: [['The margins join, the bigger one counts', 'bigger|larger|join|largest|overlap|combine|merge'], ['Only up and down', 'up and down|vertical|top and (the )?bottom|top margin|bottom margin|block direction'], ['Not in flex or grid', 'flex|grid'], ['Also parent and first child', 'parent|first child|last child|child']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing',
  },
  {
    id: 'css-absolute-parent', level: 2,
    q: 'position: absolute puts a box in the corner. In the corner of what?',
    a: 'Of the nearest ancestor that has a position other than static. If there is none, it is the page itself. So I write position relative on the parent. That does not move the parent, but now the badge stays in the corner of the card.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="pg"><b class="k l1">page</b><div class="cd"><b class="k l2"></b><span class="bd">3</span><p>Messages</p></div></div><div class="co"></div></div>',
      css: S + `.pg{position:relative;height:176px;border:2px dashed var(--l);border-radius:9px;padding:10px 14px}.cd{width:min(330px,82%);margin:12px auto 0;border:2px solid var(--l);border-radius:9px;padding:12px 14px;background:var(--f);min-height:94px;border-radius:9px}.cd p{margin:6px 0 0;font-size:17px;font-weight:700}.cd .k{font-size:13.5px}
.bd{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--t);color:var(--bg);font-weight:700;font-size:16px}`,
      options: [
        { name: 'static badge', css: '.bd{--t:var(--b)}.l2::before{content:".card"}.co::before{content:".badge { }"}', say: 'We want the number in the corner of the card.' },
        { name: 'absolute, parent static', css: '.bd{--t:var(--r);position:absolute;top:-2px;right:-2px}.pg{border-color:var(--r)}.l2::before{content:".card: static"}.co{--t:var(--r)}.co::before{content:".badge { position: absolute; top: 0; right: 0 }"}', say: 'It flies to the page. The card has no position.' },
        { name: 'absolute, parent relative', css: '.bd{--t:var(--g);position:absolute;top:-13px;right:-13px}.cd{position:relative;border-color:var(--g)}.l2::before{content:".card: position: relative"}.co{--t:var(--g)}.co::before{content:".card { position: relative }   .badge { position: absolute }"}', say: 'Parent relative, child absolute: now it is in the card.' },
      ],
    },
    trap: 'A parent with transform or filter also catches its absolute children, and even its fixed children. So a fixed menu can suddenly move with the page.',
    points: [['The nearest ancestor with a position', 'nearest|closest|ancestor|parent (that|with|which)|first parent'], ['Not static', 'static|position'], ['Write position relative on the parent', 'relative']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Containing_block',
  },
  {
    id: 'css-position-problems', level: 2,
    q: 'What are the bad sides of position relative, absolute and fixed?',
    a: 'relative leaves an empty hole and can cover the next box. absolute takes no space, so the parent does not grow and other text goes under it. fixed can cover the content, above all on a small screen or with zoom. So I use grid or flex for layout, and position only for small things.',
    pic: {
      kind: 'live',
      html: gal(3, 3, [
        ['relative', '<div class="mi"><i></i><i class="h">box</i><i class="nx">next</i></div>', '✕ a hole, and it covers the next box<b class="be">margin or gap</b>', 'no'],
        ['absolute', '<div class="mi"><div class="pa"><i class="h">long text</i></div><i class="nx">next</i><i></i></div>', '✕ the parent stays small<b class="be">grid or flex</b>', 'no'],
        ['fixed', '<div class="mi fx"><i></i><i></i><i></i><i class="nx">Pay now</i><i class="h">chat</i></div>', '✕ it covers the content<b class="be">sticky, or free space below</b>', 'no'],
      ]),
      css: S + `.p>.k{font-size:14.5px}.mi{height:124px;border:2px dashed var(--l);border-radius:7px;padding:6px;position:relative;overflow:hidden}.mi i{display:block;height:24px;border-radius:4px;background:color-mix(in srgb,currentColor 16%,transparent);margin-bottom:6px;font:700 13px/24px var(--print,sans-serif);padding:0 8px}
.mi .nx{background:color-mix(in srgb,var(--b) 24%,var(--bg))}.mi .h{background:var(--r);color:var(--bg);width:60px;text-align:center;padding:0}
.p:nth-child(1) .h{position:relative;left:26px;top:22px}.p:nth-child(1) .mi::before{content:"hole";position:absolute;left:6px;top:36px;width:60px;height:24px;border:2px dashed var(--r);border-radius:4px;font:600 12px/19px var(--print,sans-serif);padding-left:5px}
.pa{position:relative;border:2px solid currentColor;border-radius:5px;height:22px;margin-bottom:6px}.pa .h{position:absolute;left:8px;top:5px;width:76px;height:62px;line-height:19px;padding:3px 5px;text-align:left;margin:0}.p:nth-child(2) .nx{padding-left:calc(100% - 44px)}
.fx{transform:translateZ(0)}.fx .h{position:fixed;right:10px;bottom:4px;margin:0;width:56px;height:40px;line-height:40px;border-radius:20px}.fx .nx{background:var(--g);color:var(--bg);width:84px;margin-left:auto}
.p>.note{font-weight:600}.be{display:block;margin-top:5px;color:var(--g);visibility:hidden}.be::before{content:"✓ better: "}
@container stage (max-width:460px){.mi{padding:4px;height:120px}.mi .h{font-size:12px}.p:nth-child(1) .h{width:44px;left:18px}.p:nth-child(1) .mi::before{width:44px;left:4px;top:34px}.pa .h{width:36px;left:2px;padding:3px}.p:nth-child(2) .nx{text-align:right}.mi i,.p:nth-child(2) .nx{padding:0 4px}.fx .nx{width:60px}.fx .h{right:3px;width:44px}.s .p>.note{font-size:12px;line-height:1.25}}`,
      options: [
        { name: 'relative', css: upTo(1), say: 'It moves, but its old place stays empty. That is a hole.' },
        { name: 'absolute', css: upTo(2), say: 'The parent does not see it. The next box goes under it.' },
        { name: 'fixed', css: upTo(3), say: 'It is always on top. Here it covers the Pay button.' },
        { name: 'Better', css: '.be{visibility:visible}', say: 'Layout with grid and flex. Position only for small things.' },
      ],
    },
    code: '/* instead of position: relative; top: 20px */\n.box { margin-top: 20px }\n\n/* a fixed bar at the bottom: keep free space for it */\n.bar  { position: fixed; inset: auto 0 0 0; height: 60px }\nbody  { padding-bottom: 60px }', lang: 'css',
    trap: 'They are not bad in general. A badge in a corner is a good job for absolute, and a menu that must stay is a good job for sticky, because sticky keeps its own space.',
    points: [['relative leaves a hole', 'hole|old (space|place)|empty|original|gap'], ['absolute: the parent does not grow', 'parent|no space|out of (the )?(normal )?flow|overlap|collapse'], ['fixed covers the content', 'cover|overlap|on top of|hide'], ['Use grid or flex for layout', 'grid|flex']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position',
  },
  {
    id: 'css-grid', level: 2,
    q: 'How does CSS grid work?',
    a: 'I write display grid on the parent and give it columns and rows. One fr is one part of the free space, so 1fr 2fr makes the second column twice as wide. The children fill the cells by themselves, and one child can take several cells with grid-column span 2.',
    pic: { kind: 'widget', name: 'grid' },
    code: '.page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    "header header"\n    "menu   main";\n  gap: 16px;\n}\nheader { grid-area: header }\nnav    { grid-area: menu }\nmain   { grid-area: main }', lang: 'css',
    trap: '1fr does not go smaller than its content. A long word or a wide table pushes the column out. minmax(0, 1fr) stops this.',
    points: [['Columns and rows on the parent', 'column|row'], ['fr is a part of the free space', '\\bfr\\b|free space|fraction'], ['A child can take several cells', 'span|several|grid-(column|row)|multiple|more than one|areas?']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts',
  },
  {
    id: 'css-flex-or-grid', level: 2,
    q: 'When do you use flexbox, and when grid?',
    a: 'Flexbox is for one direction: a row or a column, such as a menu or buttons. The content decides the size. Grid is for two directions: rows and columns together, such as a page or a list of cards. The parent decides the size. I often use both: grid for the page, flex inside.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['flex', ['Tea', 'Green tea', 'Milk', 'Coffee', 'Honey', 'Red rice'].map(x => `<span class="t i">${x}</span>`).join(''), 'one direction: each row is alone', 'nw'],
        ['grid', ['Tea', 'Green tea', 'Milk', 'Coffee', 'Honey', 'Red rice'].map(x => `<span class="t i">${x}</span>`).join(''), 'two directions: columns line up', 'ok'],
      ], '<div class="bo"><div class="t top"><b>Logo</b><span>Home</span><span>Shop</span><span>Cart</span></div><div class="t me">menu</div><div class="t ma">main</div></div>'),
      css: S + `.p>.k{font-size:15px}.d{height:108px;gap:6px}.i{font-weight:600;padding:4px 9px;text-align:center}.p:nth-child(1) .d{display:flex;flex-wrap:wrap;align-content:start}.p:nth-child(2) .d{display:grid;grid-template-columns:1fr 1fr 1fr;align-content:start}
.bo{visibility:hidden;display:grid;grid-template-columns:7em 1fr;gap:6px;margin-top:10px}.top{grid-column:1/-1;display:flex;gap:14px;--t:var(--b)}.top b{margin-right:auto}.me,.ma{--t:var(--g)}
@container stage (max-width:460px){.d{height:134px;gap:5px}.i{padding:4px 5px;font-size:13px}.p:nth-child(2) .d{grid-template-columns:1fr 1fr}.top{gap:10px}}`,
      options: [
        { name: 'flex', css: upTo(1), say: 'flex: things in one line. Each row makes its own widths.' },
        { name: 'grid', css: '', say: 'grid: rows and columns together. Everything lines up.' },
        { name: 'Together', css: '.bo{visibility:visible}', say: 'Often both: grid (green) for the page, flex (blue) inside.' },
      ],
    },
    trap: 'Grid is not only for full pages, and flexbox is not old. If you write widths in percent to make flex columns line up, you want grid.',
    points: [['Flex: one direction', 'one direction|one.dimension|one (row|axis|line)|single (row|axis|direction|dimension)|1d|a row or (a )?column|1.dimension'], ['Grid: rows and columns', 'two direction|two.dimension|rows and columns|two ax|2d|both (direction|ax)|rows and (the )?columns|columns and rows'], ['You can use both together', 'both|together|inside|combine|mix']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Relationship_with_other_layout_methods',
  },
  {
    id: 'css-flex-one', level: 2,
    q: 'What does flex: 1 mean?',
    a: 'It is short for three values: flex-grow 1, flex-shrink 1 and flex-basis 0. Basis 0 means: forget how wide the content is. Grow 1 means: share all the free space equally. So all items with flex 1 get the same width. With flex 2 an item gets two parts.',
    pic: {
      kind: 'live',
      html: rows([
        ['no flex', '<i>Tea</i><i>Products</i><i>Cart</i>', '0 1 auto: only the text'],
        ['flex: auto', '<i>Tea</i><i>Products</i><i>Cart</i>', '1 1 auto: text + free space', 'wt'],
        ['flex: 1', '<i>Tea</i><i>Products</i><i>Cart</i>', '1 1 0: all the same', 'ok'],
        ['flex: 2, 1', '<i>Tea</i><i>Products</i><i>Cart</i>', 'the first gets two parts', 'nw'],
      ]),
      css: S + `@container stage (min-width:461px){.rows .p{grid-template-columns:8em minmax(0,1fr) 11.5em}}.p>.k{font-size:14px}.d{display:flex;gap:4px;border:2px dashed var(--l);border-radius:6px;padding:3px}.d i{font-style:normal;font-weight:600;text-align:center;border-radius:4px;padding:3px 5px;background:color-mix(in srgb,var(--t,currentColor) 24%,transparent);white-space:nowrap;min-width:0;overflow:hidden;font-size:13.5px}
.p:nth-child(2) i{flex:auto}.p:nth-child(3) i{flex:1}.p:nth-child(4) i{flex:1}.p:nth-child(4) i:first-child{flex:2}
@container stage (max-width:460px){.d i{font-size:12.5px;padding:2px 4px}.p>.k{font-size:13px}}`,
      options: [
        { name: 'no flex', css: upTo(1), say: 'Normal: each item is as wide as its text.' },
        { name: 'flex: auto', css: upTo(2), say: 'auto: the text first, then the free space is shared.' },
        { name: 'flex: 1', css: upTo(3), say: '1: forget the text. All items get the same width.' },
        { name: 'flex: 2', css: '', say: '2 gets two parts, 1 gets one part.' },
      ],
    },
    code: '.item { flex: 1 }\n/* the same as */\n.item { flex-grow: 1; flex-shrink: 1; flex-basis: 0% }\n\n.side { flex: none; width: 240px }  /* never changes */\n.main { flex: 1; min-width: 0 }     /* takes the rest */', lang: 'css',
    trap: 'flex: 1 is not only flex-grow: 1. With flex-grow alone the basis stays auto, so an item with more text is still wider.',
    points: [['Grow, shrink and basis', 'grow.*shrink.*basis|\\bgrow\\b'], ['Basis 0: forget the content', 'basis (0|is 0)|forget|basis.{0,14}0|0%|ignore'], ['All items get the same width', 'same width|equal|same (size|space)|evenly|share|divide|available|remaining']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex',
  },
  {
    id: 'css-responsive', level: 2,
    q: 'How do you make a page work on all screen sizes?',
    a: 'I start with the phone: one column, sizes in percent or rem, and images with max-width 100%. Then media queries add columns when there is more space. This is called mobile first. I also need the viewport meta tag. Grid, flex-wrap and clamp do a lot without media queries.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="fr">${[['Phone', 'normal CSS', 'f1'], ['Tablet', 'width >= 600px', 'f2'], ['Laptop', 'width >= 1000px', 'f3']].map(([n, c, f]) => `<section class="${f}"><div class="sc"><span class="hd"></span><div class="g"><i>1</i><i>2</i><i>3</i><i>4</i></div></div><b>${n}</b><span class="k">${c}</span></section>`).join('')}</div></div>`,
      css: S + `.fr{display:grid;grid-template-columns:20fr 32fr 48fr;gap:14px;align-items:end;text-align:center}.fr section{min-width:0;transition:opacity .25s}.sc{border:3px solid currentColor;border-radius:10px;padding:6px;height:168px;display:flex;flex-direction:column;gap:6px}.f2 .sc{height:150px}.f3 .sc{height:132px}.hd{height:12px;border-radius:3px;background:var(--l);flex:none}.g{display:grid;gap:6px;flex:1;grid-template-columns:1fr}.g i{font-style:normal;font-weight:700;display:grid;place-items:center;border-radius:5px;border:2px solid var(--b);background:color-mix(in srgb,var(--b) 16%,transparent)}.f2 .g{grid-template-columns:1fr 1fr}.f3 .g{grid-template-columns:repeat(4,1fr)}
.fr b{display:block;margin-top:6px;font-size:15px}.fr .k{font-size:13px}.fr section:not(.on){}
@container stage (max-width:460px){.fr{gap:7px}.fr .k{font-size:11.5px;min-height:2.7em}.sc{padding:4px;border-width:2px;gap:4px}.g{gap:4px}}`,
      options: [
        { name: 'Start with the phone', css: '.f2,.f3{opacity:.2}', say: 'First the small screen: everything in one column.' },
        { name: 'More space', css: '.f3{opacity:.2}', say: 'From 600px there is space for two columns.' },
        { name: 'A lot of space', css: '', say: 'Same HTML. One, two or four columns, by the width.' },
      ],
    },
    code: '.cards { display: grid; gap: 16px }          /* phone */\n\n@media (width >= 600px) {\n  .cards { grid-template-columns: 1fr 1fr }\n}\n@media (width >= 1000px) {\n  .cards { grid-template-columns: repeat(4, 1fr) }\n}\n/* only between two sizes */\n@media (700px <= width <= 1000px) { .ad { display: none } }', lang: 'css',
    trap: 'Responsive is one page that changes smoothly at every width. Adaptive has several fixed layouts and picks one. Choose the widths where your content needs it, not the widths of famous phones.',
    points: [['Start with the phone', 'phone|mobile.first|small'], ['Media queries for more space', 'media quer|breakpoint|@media'], ['Flexible sizes, not fixed', 'percent|rem|max-width|flex|%|\\bvw\\b|\\bgrid\\b|fluid|relative unit|clamp'], ['The viewport meta tag', 'viewport']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
  },
  {
    id: 'css-auto-fit', level: 2,
    q: 'Can you make a responsive card list without media queries?',
    a: 'Yes, with grid: repeat, auto-fit and minmax. For example minmax 200px, 1fr. The browser puts as many columns as fit, but none is smaller than 200 pixels. Then 1fr shares the rest of the space. flex-wrap can do something similar.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="ar a1"><i>1</i><i>2</i><i>3</i><i>4</i></div><div class="two"><div class="ar a2"><i>1</i><i>2</i><i>3</i><i>4</i></div><div class="ar a3"><i>1</i><i>2</i><i>3</i><i>4</i></div></div><div class="co">repeat(auto-fit, minmax(200px, 1fr))</div></div>`,
      css: S + `.s{--min:120px}.ar{display:grid;grid-template-columns:repeat(auto-fit,minmax(var(--min),1fr));gap:6px;border:2px dashed var(--l);border-radius:8px;padding:6px;transition:opacity .25s}.ar i{font-style:normal;font-weight:700;text-align:center;line-height:22px;border-radius:5px;border:2px solid var(--b);background:color-mix(in srgb,var(--b) 16%,transparent)}.two{display:grid;grid-template-columns:62fr 32fr;gap:16px;margin-top:10px;align-items:start}.a2 i{border-color:var(--w);background:color-mix(in srgb,var(--w) 16%,transparent)}.a3 i{border-color:var(--g);background:color-mix(in srgb,var(--g) 16%,transparent)}
@container stage (max-width:460px){.ar{--min:58px;gap:5px;padding:5px}.two{gap:9px}}`,
      options: [
        { name: 'Wide', css: '.a2,.a3{opacity:.15}', say: 'A lot of space: all four fit in one row.' },
        { name: 'Not so wide', css: '.a3{opacity:.15}', say: 'Less space: the browser makes fewer columns.' },
        { name: 'Small', css: '', say: 'Very little space: one column. One line of CSS for all three.' },
      ],
    },
    code: '.cards {\n  display: grid;\n  gap: 16px;\n  grid-template-columns:\n    repeat(auto-fit, minmax(min(200px, 100%), 1fr));\n}', lang: 'css',
    trap: 'With only one or two cards, auto-fit makes them very wide. auto-fill keeps the empty columns, so the cards stay small. min(200px, 100%) stops scrolling to the side on tiny screens.',
    points: [['Grid with auto-fit and minmax', 'auto-fit|minmax'], ['As many columns as fit', 'as many|fit|automatic|wrap'], ['1fr shares the rest', '1fr|rest|\\bfr\\b|remaining|equal']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts',
  },
  {
    id: 'css-carousel', level: 2,
    q: 'How do you build a carousel with only HTML and CSS?',
    a: 'The slides stand in one flex row, and each slide is as wide as the box. With overflow-x auto the row scrolls, also with a finger. Scroll snap makes it stop exactly on a slide: scroll-snap-type on the row, and scroll-snap-align on each slide.',
    pic: {
      kind: 'live',
      html: gal(3, 1, [
        ['display: flex', '<div class="fr"><i>1</i><i>2</i><i>3</i><i>4</i></div>', '✕ slides stick out', 'no'],
        ['overflow-x: auto', '<div class="fr"><i>1</i><i>2</i><i>3</i><i>4</i></div>', 'it scrolls, but stops anywhere', 'wt'],
        ['scroll-snap', '<div class="fr"><i>1</i><i>2</i><i>3</i><i>4</i></div>', '✓ it stops on a slide', 'ok'],
      ], '<div class="co"></div>'),
      css: S + `.p{overflow:hidden}.p>.k{font-size:14px}.fr{display:flex;width:112px;height:92px;border:3px solid currentColor;border-radius:8px;margin:0 auto}.fr i{flex:0 0 100%;border-radius:4px;border:2px solid var(--bg);background:var(--t);color:var(--bg);font:800 34px/1 var(--print,sans-serif);display:grid;place-items:center}.fr i:nth-child(even){background:color-mix(in srgb,var(--t) 72%,var(--bg))}
.p:nth-child(1) .fr{margin-left:4px}.p:nth-child(n+2) .fr{overflow-x:auto;scrollbar-width:thin}.p:nth-child(2) i:first-child{margin-left:-55px}
.p:nth-child(3) .fr{scroll-snap-type:x mandatory}.p:nth-child(3) i{scroll-snap-align:start}.p:nth-child(3) i:nth-child(2){scroll-initial-target:nearest}.co{min-height:46px}
@container stage (max-width:460px){.p{display:grid;grid-template-columns:minmax(0,1fr) 130px;gap:0 8px;align-items:center}.p>.k{align-self:end;margin:0 0 3px}.p>.note{grid-area:2/1;align-self:start;margin:0}.d{grid-area:1/2/3/3}.fr{height:66px;width:96px}.fr i{font-size:26px}.p:nth-child(2) i:first-child{margin-left:-46px}}`,
      options: [
        { name: 'A row', css: upTo(1) + '.co{--t:var(--r)}.co::before{content:"row: display: flex\\A slide: flex: 0 0 100%"}', say: 'Flex puts all slides in one row. They stick out.' },
        { name: 'It scrolls', css: upTo(2) + '.co{--t:var(--w)}.co::before{content:"row: overflow-x: auto"}', say: 'Now the row scrolls, but it can stop between two slides.' },
        { name: 'It snaps', css: '.co{--t:var(--g)}.co::before{content:"row: scroll-snap-type: x mandatory\\A slide: scroll-snap-align: start"}', say: 'Scroll snap stops on a slide. Scroll the green one.' },
      ],
    },
    code: '.slides {\n  display: flex;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n.slides > * {\n  flex: 0 0 100%;             /* one slide fills the box */\n  scroll-snap-align: start;\n}', lang: 'css',
    trap: 'Arrows and dots in pure CSS, ::scroll-button and ::scroll-marker, work only in Chrome and Edge at the end of 2026. For all browsers, make them with links or a little JavaScript.',
    points: [['A flex row that scrolls', 'overflow|scroll'], ['scroll-snap-type on the row', 'snap.type|scroll.snap'], ['scroll-snap-align on each slide', 'snap.align|each slide']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_snap/Basic_concepts',
  },
  {
    id: 'css-custom-properties', level: 2,
    q: 'What are CSS custom properties, and how are they different from Sass variables?',
    a: 'They are variables in real CSS. The name starts with two dashes, and I read them with var. They go down to the children, and a part of the page can have its own value. They also change while the page runs, for example for a dark theme. Sass variables are gone after the build.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="pg"><div class="top"></div><div class="in"><a>A link</a><span class="btn">Button</span></div><div class="cd"><b>.card</b><a>A link</a><span class="btn">Button</span></div></div><div class="co c1"></div><div class="co c2"></div></div>',
      css: S + `.pg{border:2px solid var(--l);border-radius:10px;overflow:hidden}.top{height:22px;background:var(--brand)}.in{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;padding:12px 14px}.cd{margin:0 14px 14px;border:2px solid var(--brand);border-radius:8px;padding:10px 12px;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.pg a{color:var(--brand);text-decoration:underline;font-weight:700;font-size:16px}.btn{background:var(--brand);color:var(--bg);font-weight:700;border-radius:7px;padding:7px 18px}.pg *{transition:background .4s,color .4s,border-color .4s}.co{margin-top:8px}.c2{visibility:hidden}`,
      options: [
        { name: '--brand: blue', css: '.pg{--brand:var(--b)}.c1::before{content:":root { --brand: blue }"}', say: 'All parts use the same variable: var(--brand).' },
        { name: '--brand: green', css: '.pg{--brand:var(--g)}.c1{--t:var(--g)}.c1::before{content:":root { --brand: green }"}', say: 'Change one line, and everything changes at once.' },
        { name: 'A new value in the card', css: '.pg{--brand:var(--g)}.cd{--brand:var(--w)}.c1{--t:var(--g)}.c1::before{content:":root { --brand: green }"}.c2{visibility:visible;--t:var(--w)}.c2::before{content:".card { --brand: brown }"}', say: 'A part of the page can have its own value.' },
      ],
    },
    code: ":root { --brand: #1857cc; --space: 16px }\n.card { --brand: darkgreen }     /* only in the card */\n.button {\n  background: var(--brand);\n  padding: var(--space, 12px);    /* 12px if it is missing */\n}\n\n/* JavaScript can change it */\n// document.documentElement.style.setProperty('--brand', 'red')", lang: 'css',
    trap: 'A custom property does not work in a media query: @media (width > var(--x)) is wrong. And a normal one cannot be animated. For that you give it a type with @property.',
    points: [['Two dashes, read with var', '\\bvar\\b|two dashes|--\\w'], ['They go down to children', 'children|inherit|cascade|:root|scope|nested'], ['They change while the page runs', 'while the page runs|runtime|dark theme|live|javascript|in the browser|dynamic'], ['Sass variables are gone after the build', 'build|compile|static|preprocess|replaced with fixed']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties',
  },
  {
    id: 'css-dark-mode', level: 2,
    q: 'How do you add a dark mode?',
    a: 'I write color-scheme light dark, so the browser uses the setting of the computer, also for fields and scrollbars. Then I put my colours in custom properties with light-dark, which has two values. For a button on the page, I set color-scheme on the html element and save the choice.',
    pic: {
      kind: 'live',
      html: gal(2, 2, ['light', 'dark'].map(m => [`color-scheme: ${m}`, `<div class="pg ${m}"><b>My page</b><p>Same HTML, same CSS.</p><input value="A field" aria-label="Example field"><span>OK</span></div>`, m === 'light' ? 'the first colour is used' : 'the second colour is used', m === 'light' ? 'wt' : 'nw'])),
      css: S + `.pg{--paper:light-dark(#ffffff,#14181d);--text:light-dark(#1a1f26,#e9edf2);--main:light-dark(#1857cc,#84b2ff);background:var(--paper);color:var(--text);border:1px solid light-dark(#c3cbd0,#46525c);border-radius:8px;padding:12px;height:128px;font-size:15px}.light{color-scheme:light}.dark{color-scheme:dark}.pg p{margin:4px 0 10px;font-size:14px}.pg input{width:58%;padding:5px 8px;font-size:14px}.pg span{float:right;background:var(--main);color:var(--paper);font-weight:700;padding:6px 13px;border-radius:7px}.co{--t:var(--g)}
@container stage (max-width:460px){.pg{height:136px;padding:9px}.pg input{width:56%}.pg span{padding:6px 9px}.p>.k{font-size:12px;min-height:2.7em}}`,
      options: [
        { name: 'light', css: upTo(1), say: 'light: the browser takes the first colour.' },
        { name: 'dark', css: '.p:nth-child(1){opacity:.2}', say: 'dark: the second colour. The field changes too.' },
        { name: 'light-dark()', css: '', say: 'One line for each colour: light-dark(white, black).' },
      ],
    },
    code: ':root {\n  color-scheme: light dark;            /* follow the computer */\n  --paper: light-dark(white, #14181d);\n  --text:  light-dark(#1a1f26, #e9edf2);\n}\n:root[data-theme="light"] { color-scheme: light }\n:root[data-theme="dark"]  { color-scheme: dark }\nbody { background: var(--paper); color: var(--text) }', lang: 'css',
    trap: 'The older way is @media (prefers-color-scheme: dark). It works too, but it does not know the choice that a user made with your button.',
    points: [['Follow the setting of the computer', 'setting|prefers|color-scheme|system'], ['Colours in custom properties', 'custom propert|variable'], ['A button, and save the choice', 'button|save|choice|toggle|switch|localstorage|data-theme']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark',
  },
  {
    id: 'css-bem', level: 2,
    q: 'What is BEM?',
    a: 'BEM is a way to name classes: block, element, modifier. A block is a part of the page, such as card. An element is inside it, such as card__title. A modifier is a different version, such as card--sale. Names do not clash, and all selectors stay one class strong.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="two">${['', ' sale'].map(x => `<div class="cd${x}"><b class="k lb"></b><div class="el"><span class="tt">Green tea</span><b class="k">.card__title</b></div><div class="el"><span class="bt">Buy</span><b class="k">.card__button</b></div></div>`).join('')}</div><div class="nm k"><span class="n1">block</span><span class="n2">__element</span><span class="n3">--modifier</span></div></div>`,
      css: S + `.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.cd{border:3px solid var(--l);border-radius:10px;padding:8px 12px 10px;transition:opacity .25s}.el{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:8px;border:2px dashed transparent;border-radius:6px;padding:3px 6px}.tt{font-size:17px;font-weight:700}.bt{background:currentColor;border-radius:6px;padding:5px 16px;font-weight:700}.bt::first-line{color:var(--bg)}.el .k,.lb{visibility:hidden}.lb{font-size:14.5px}.sale .bt{background:var(--w)}
.lb::before{content:".card"}.nm{display:flex;justify-content:center;margin-top:16px;font-size:clamp(17px,4.4cqi,24px)}.nm span{visibility:hidden}.n1{color:var(--b)}.n2{color:var(--g)}.n3{color:var(--w)}
@container stage (max-width:460px){.two{gap:8px}.cd{padding:6px 7px}.el{flex-direction:column;align-items:start;gap:2px;padding:3px 5px}.el .k{font-size:12px}.lb{font-size:12.5px}.tt{font-size:15px}}`,
      options: [
        { name: 'Block', css: '.cd{border-color:var(--b)}.sale{opacity:.15}.lb{visibility:visible;color:var(--b)}.nm .n1{visibility:visible}', say: 'Block: one part of the page. Here the card.' },
        { name: 'Element', css: '.cd{border-color:var(--b)}.sale{opacity:.15}.lb{color:var(--b)}.lb,.el .k{visibility:visible}.el{border-color:var(--g)}.el .k{color:var(--g)}.nm .n1,.nm .n2{visibility:visible}', say: 'Element: a piece of the block. Two underscores.' },
        { name: 'Modifier', css: '.cd{border-color:var(--b)}.sale{border-color:var(--w);background:color-mix(in srgb,var(--w) 12%,transparent)}.lb{color:var(--b)}.sale .lb{color:var(--w)}.sale .lb::before{content:".card .card--sale"}.lb,.el .k{visibility:visible}.el{border-color:var(--g)}.el .k{color:var(--g)}.nm span{visibility:visible}', say: 'Modifier: another version. Two dashes.' },
      ],
    },
    code: '<article class="card card--sale">\n  <h3 class="card__title">Green tea</h3>\n  <button class="card__button">Buy</button>\n</article>\n\n<style>\n  .card { border: 1px solid gray }\n  .card__title { font-size: 1.2rem }\n  .card--sale { border-color: orange }\n</style>', lang: 'html',
    trap: 'Do not copy the HTML tree into the name: card__header__title is wrong, card__title is right. And the modifier comes together with the block class, not alone.',
    points: [['Block, element, modifier', 'block.*element.*modifier'], ['Example: card__title, card--sale', '__|--'], ['Names do not clash', 'clash|conflict|unique|collision|mixing|readab|confus|clear']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing',
  },
  {
    id: 'css-tailwind', level: 2,
    q: 'What are utility classes, as in Tailwind? What is good and bad about them?',
    a: 'Each class does one small thing: one for padding, one for the colour. I write them in the HTML and need almost no own CSS. Good: fast work, no names to invent, and the CSS file stays small. Bad: long class lists, so I put repeated parts in a component.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="st"><span class="btn">Buy now</span></div><div class="cl"><b class="k t c1">px-6 py-3<i>padding</i></b><b class="k t c2">bg-blue-600<i>background</i></b><b class="k t c3">text-white<i>text colour</i></b><b class="k t c4">rounded-lg<i>round corners</i></b><b class="k t c5">hover:bg-blue-800<i>only with the mouse on it</i></b></div></div>',
      css: S + `.st{height:112px;display:grid;place-items:center;border:2px dashed var(--l);border-radius:9px;font-size:19px;font-weight:600}.btn{outline:1px dashed var(--l);transition:padding .35s,background .35s,color .35s,border-radius .35s}.cl{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}.cl .t{font-size:13.5px;padding:5px 10px;--t:var(--b);visibility:hidden}.cl i{display:block;font:500 12.5px/1.3 system-ui,sans-serif;font-family:inherit}
@container stage (max-width:460px){.cl{gap:5px}.cl .t{font-size:12px;padding:4px 7px}.cl i{font-size:12px}.st{height:92px}}`,
      options: [
        { name: 'No class', css: '', say: 'A plain button. Now each class adds one thing.' },
        { name: 'px-6 py-3', css: '.btn{padding:12px 24px}.cl .c1{visibility:visible}', say: 'One class for the space inside.' },
        { name: 'bg-blue-600 text-white', css: '.btn{padding:12px 24px;background:#155dfc;color:#fff;outline:0}.cl :is(.c1,.c2,.c3){visibility:visible}', say: 'One class for the background, one for the text.' },
        { name: 'rounded-lg', css: '.btn{padding:12px 24px;background:#155dfc;color:#fff;border-radius:8px;outline:0}.cl :is(.c1,.c2,.c3,.c4){visibility:visible}', say: 'One class for the corners.' },
        { name: 'hover:', css: '.btn{padding:12px 24px;background:#155dfc;color:#fff;border-radius:8px;outline:0;cursor:pointer}.btn:hover{background:#193cb8}.cl .t{visibility:visible}', say: 'One class, one job. Together they make the button.' },
      ],
    },
    code: '<button class="px-6 py-3 bg-blue-600 text-white\n               rounded-lg hover:bg-blue-800">\n  Buy now\n</button>\n\n<!-- one column on phones, three from 768px -->\n<ul class="grid gap-4 md:grid-cols-3">…</ul>', lang: 'html',
    trap: 'Tailwind or SCSS? Tailwind: styles in the HTML, with fixed sizes and colours for the whole team. SCSS: your own class names in separate files. Do not build class names from pieces, such as "bg-" + color: Tailwind cannot find them.',
    points: [['One class does one thing', 'one (small )?thing|each class|single|small class|predefined|ready.?made|one property'], ['Good: fast, no names, small CSS', 'fast|small|no names|quick|consisten|speed'], ['Bad: long class lists', 'long|many class|messy|hard to read|ugly|clutter|crowd|unreadable|verbose|nois']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing',
  },
  {
    id: 'css-sass', level: 2,
    q: 'Do we still need Sass, now that CSS has variables and nesting?',
    a: 'Less than before. CSS now has variables and nesting in all browsers, and CSS variables can even change while the page runs. Sass still has mixins, loops and functions of your own, and it can join many files. But it needs a build step.',
    pic: {
      kind: 'compare', heads: ['Sass', 'CSS today'],
      rows: [['Variables', 'yes', 'yes'], ['Nesting', 'yes', 'yes'], ['Values change in the browser', 'no', 'yes'], ['Mixins and loops', 'yes', 'no'], ['Works without a build', 'no', 'yes']],
      say: ['Both have variables: $color and --color.', 'Nesting is in all browsers since December 2023.', 'Sass is finished before the page opens. CSS variables live.', 'Repeated code from one mixin: only Sass.', 'Small project: plain CSS is enough. Mixins and loops: Sass.'],
    },
    code: '/* plain CSS, no Sass */\n.card {\n  --space: 16px;\n  padding: var(--space);\n\n  & h3 { margin: 0 }\n  &:hover { background: whitesmoke }\n\n  @media (width >= 600px) { padding: 24px }\n}', lang: 'css',
    trap: 'In Sass you can write &__title to build a name. In plain CSS nesting this does not work: & stands for the whole selector, not for its text.',
    points: [['CSS has variables and nesting now', 'variable|nesting'], ['Sass still has mixins and loops', 'mixin|loop|function|extend'], ['Sass needs a build step', 'build|compil|preprocess']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/Using',
  },
  {
    id: 'css-float-clear', level: 2,
    q: 'What do float and clear do? Do we still use them?',
    a: 'float puts a box on the left or right, and the text flows around it. clear on a later element says: start below the float. In the past people made whole layouts with float. Today we use flex and grid for that, and float only for text around a picture.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="fl"><img src="${hill}" alt=""><b class="k"></b></div><p>Tea grows in the hills of Ilam. The mornings are cold.</p><div class="t nx"><b>The next part of the page</b><span class="k"></span></div></div>`,
      css: S + `.s{display:flow-root}.fl{width:min(178px,42cqi);border:3px solid var(--b);border-radius:8px;overflow:hidden;margin:0 14px 6px 0}.fl img{width:100%;display:block}.fl .k{padding:3px 8px;font-size:13px;color:var(--b)}.s p{margin:0;font-size:15.5px;line-height:1.4}.nx{margin-top:10px;padding:8px 12px;--t:var(--r)}.nx .k{font-size:13px}.s{min-height:232px}
@container stage (max-width:460px){.s p{font-size:14px}.nx{padding:6px 9px}}`,
      options: [
        { name: 'No float', css: '.fl .k::before{content:"float: none"}.nx{--t:var(--l)}', say: 'Normal: picture, then text, then the next part.' },
        { name: 'float: left', css: '.fl{float:left}.fl .k::before{content:"float: left"}.nx b::after{content:" comes too high"}', say: 'The text flows around the picture. The next part also goes up.' },
        { name: 'clear: both', css: '.fl{float:left}.fl .k::before{content:"float: left"}.nx{clear:both;--t:var(--g)}.nx .k::before{content:"clear: both"}', say: 'clear: both starts below the picture. The text still flows around.' },
      ],
    },
    code: '.photo { float: left; margin: 0 16px 8px 0 }\n.next  { clear: both }\n\n/* a parent with only floats inside has no height */\n.parent { display: flow-root }', lang: 'css',
    trap: 'A parent whose children are all floats has a height of zero. Old code fixes it with a "clearfix" (::after with clear: both). Today: display: flow-root.',
    points: [['Text flows around the box', 'around|wrap'], ['clear starts below the float', 'clear|below|stop'], ['Layouts today: flex and grid', 'flex|grid']],
    src: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Floats',
  },
  {
    id: 'css-transition-animation', level: 2,
    q: 'What is the difference between a transition and an animation?',
    a: 'A transition goes smoothly from one value to another, but only when something changes, such as a hover or a new class. An animation starts by itself, can have many steps with keyframes, and can repeat.',
    pic: {
      kind: 'live',
      html: gal(2, 2, [
        ['transition', '<div class="tr"><i class="st a">A</i><i class="st b">B</i><i class="ba"></i></div><b class="ch">2 points: start and end</b>', 'needs a change: hover, new class', 'nw'],
        ['animation', '<div class="tr"><i class="st a">0%</i><i class="st m">50%</i><i class="st b">100%</i><i class="ba"></i></div><b class="ch">many points: @keyframes</b>', 'starts alone, can repeat', 'ok'],
      ], '<div class="co">Point at the left ball</div>'),
      css: S + `.p>.k{font-size:16px}.tr{--d:38px;position:relative;height:88px;margin-bottom:6px}.st{position:absolute;width:var(--d);height:var(--d);border-radius:50%;border:2px dashed var(--l);display:grid;place-items:center;font:600 12px/1 var(--m);bottom:4px}.a{left:0}.b{right:0}.m{left:calc(50% - var(--d)/2);bottom:auto;top:2px}.ba{position:absolute;left:0;bottom:4px;width:var(--d);height:var(--d);border-radius:50%;background:var(--t)}.ch{font-size:14px}
.p:nth-child(1) .ba{transition:left 1s ease,background 1s}.p:nth-child(1) .tr:hover .ba{left:calc(100% - var(--d))!important}
@keyframes go{0%{left:0;bottom:4px}50%{left:calc(50% - var(--d)/2);bottom:calc(86px - var(--d))}100%{left:calc(100% - var(--d));bottom:4px}}
@container stage (max-width:460px){.ch{font-size:13px}.tr{--d:32px}.st{font-size:10.5px}}`,
      options: [
        { name: 'Nothing changes', css: '.p:nth-child(2){opacity:.2}', say: 'A transition waits. It does nothing alone.' },
        { name: 'transition', css: '.p:nth-child(1) .ba{left:calc(100% - var(--d))}.p:nth-child(1) .tr:hover .ba{left:0!important}.p:nth-child(2){opacity:.2}', say: 'Something changed, so it goes smoothly from A to B.' },
        { name: 'animation', css: '.p:nth-child(1) .ba{left:calc(100% - var(--d))}.p:nth-child(1) .tr:hover .ba{left:0!important}.p:nth-child(2) .ba{animation:go 2s ease-in-out infinite alternate}', say: 'An animation starts alone, has many steps, and can repeat.' },
      ],
    },
    code: '.button { transition: background-color .2s }\n.button:hover { background-color: darkblue }\n\n.dot { animation: pulse 1.5s infinite }\n@keyframes pulse {\n  50% { opacity: .4; scale: .9 }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dot { animation: none }\n}', lang: 'css',
    trap: 'A transition from display: none does not start alone. It needs @starting-style, which gives the first value. And always think of people who turned motion off.',
    points: [['Transition: from one value to another, after a change', 'change|hover|class|two (states|values)|state change|trigger|start and end'], ['Animation: starts by itself, keyframes', 'keyframe|by itself|alone|many steps|multiple (steps|stages)|without (a )?trigger|automatic'], ['An animation can repeat', 'repeat|loop|infinite|forever|iteration']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using',
  },
  {
    id: 'css-has', level: 2,
    q: 'Can CSS style a parent because of its child?',
    a: 'Yes, with :has. For example, card:has(input:checked) selects the card when the box inside is checked. Before, we needed JavaScript for this. It works in all browsers since December 2023.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="fo"><div class="cs">${[['Tea', 1], ['Milk', 0], ['Honey', 1]].map(([n, c]) => `<label class="cd"><input type="checkbox"${c ? ' checked' : ''}><b>${n}</b></label>`).join('')}</div><div class="bt">Choose something</div></div><div class="co"></div></div>`,
      css: S + `.fo{border:2px dashed var(--l);border-radius:10px;padding:12px}.cs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.cd{border:3px solid var(--l);border-radius:10px;padding:14px 12px;display:flex;gap:9px;align-items:center;font-size:17px;cursor:pointer}.cd input{width:20px;height:20px;margin:0;accent-color:var(--g);flex:none}.bt{margin-top:12px;text-align:center;font-weight:700;border-radius:8px;padding:9px;background:var(--f);font-size:16px}
@container stage (max-width:460px){.fo{padding:8px}.cs{gap:6px}.cd{padding:12px 6px;font-size:14.5px;gap:6px}}`,
      options: [
        { name: 'Without :has', css: '.co{--t:var(--l)}.co::before{content:"input:checked { … }  only the small box"}', say: 'Old CSS could style the box, but not its card.' },
        { name: '.card:has(:checked)', css: '.cd:has(:checked){border-color:var(--g);background:color-mix(in srgb,var(--g) 16%,transparent)}.co{--t:var(--g)}.co::before{content:".card:has(:checked) { … }"}', say: 'The card changes, because the box inside is checked. Click them.' },
        { name: 'form:has(:checked)', css: '.cd:has(:checked){border-color:var(--g);background:color-mix(in srgb,var(--g) 16%,transparent)}.fo:has(:checked) .bt{background:var(--g);color:var(--bg);font-size:0}.fo:has(:checked) .bt::before{content:"Buy";font-size:16px}.co{--t:var(--g)}.co::before{content:"form:has(:checked) .button { … }"}', say: 'One child can change its parent, and everything in the parent.' },
      ],
    },
    code: '.card:has(input:checked) { border-color: green }\n\n/* a label before a wrong field */\nlabel:has(+ input:user-invalid) { color: crimson }\n\n/* no scrolling behind an open dialog */\nhtml:has(dialog[open]) { overflow: hidden }', lang: 'css',
    trap: ':has takes the strength of the strongest selector inside it. So .card:has(#x) is as strong as an id.',
    points: [['Yes, with :has', ':?has\\b'], ['Example: checked box, card', 'check|card|contain|invalid|form'], ['Before: JavaScript', 'javascript|js\\b']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has',
  },
  {
    id: 'css-clamp', level: 2,
    q: 'What does clamp() do?',
    a: 'clamp has three values: the smallest, the one I want, and the biggest. For example clamp(1rem, 5vw, 2.5rem). The text grows with the window, but it is never smaller than the first value and never bigger than the last. So I need fewer media queries.',
    pic: {
      kind: 'live',
      html: `<div class="s"><svg viewBox="0 0 330 150" class="gr" role="img" aria-label="A line: flat at 16px, then up, then flat at 40px"><path d="M30 8v112h292" class="ax"/><path d="M30 104H110" class="l l1"/><path d="M110 104 230 34" class="l l2"/><path d="M230 34H318" class="l l3"/><path d="M110 104v16M230 34v86" class="ds"/><text x="4" y="108">16</text><text x="4" y="38">40</text><text x="110" y="134" text-anchor="middle">320px</text><text x="230" y="134" text-anchor="middle">800px</text><text x="318" y="147" text-anchor="end">window width →</text><text x="32" y="147">font size in px ↑</text><g class="w w1"><text x="70" y="96" text-anchor="middle" style="font-size:11px">Aa</text></g><g class="w w2"><text x="158" y="62" text-anchor="middle" style="font-size:18px">Aa</text></g><g class="w w3"><text x="276" y="28" text-anchor="middle" style="font-size:27px">Aa</text></g></svg><div class="nm k"><span>clamp(</span><b class="n1">16px</b><span>,</span><b class="n2">5vw</b><span>,</span><b class="n3">40px</b><span>)</span></div></div>`,
      css: S + `.gr{display:block;width:min(100%,430px);margin:auto}.gr text{fill:currentColor;font:600 11px/1 system-ui,sans-serif;font-family:inherit;font-size:10.5px}.ax{fill:none;stroke:var(--l);stroke-width:2}.ds{stroke:var(--l);stroke-dasharray:3 3;fill:none}.l{fill:none;stroke-width:5;stroke-linecap:round;opacity:.15}.l1{stroke:var(--w)}.l2{stroke:var(--b)}.l3{stroke:var(--g)}.w{visibility:hidden}.w text{font-weight:800}
.nm{display:flex;justify-content:center;gap:3px;font-size:clamp(17px,4cqi,22px);margin-top:4px}.nm b{opacity:.25;padding:0 5px;border-radius:5px}.n1{color:var(--w)}.n2{color:var(--b)}.n3{color:var(--g)}`,
      options: [
        { name: 'smallest', css: '.l1,.nm .n1{opacity:1}.w1{visibility:visible}', say: 'On a small window the text stops at 16px.' },
        { name: 'grows', css: '.l1,.l2,.nm .n1,.nm .n2{opacity:1}.w1,.w2{visibility:visible}', say: 'In the middle it grows with the window: 5vw.' },
        { name: 'biggest', css: '.l,.nm b{opacity:1}.w{visibility:visible}', say: 'On a big window it stops at 40px. Smallest, wish, biggest.' },
      ],
    },
    code: 'h1    { font-size: clamp(1.5rem, 1rem + 3vw, 3rem) }\n.page { padding-inline: clamp(16px, 5vw, 64px) }\n.card { width: min(100%, 400px) }  /* the smaller one */', lang: 'css',
    trap: 'For text, do not use only vw in the middle. It does not grow when a user zooms the text. Add a rem part: 1rem + 3vw.',
    points: [['Three values: smallest, wish, biggest', 'smallest|min|minimum'], ['Grows with the window', 'grow|window|viewport|preferred|fluid|scale|\\bvw\\b|screen'], ['Fewer media queries', 'media quer|never bigger|biggest|breakpoint|never goes|limit|maximum']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp',
  },
  {
    id: 'css-ellipsis', level: 2,
    q: 'How do you cut a long text and show three dots?',
    a: 'For one line I need three properties together: white-space nowrap, overflow hidden and text-overflow ellipsis. The box also needs a limited width. For two or three lines I use line-clamp, with the webkit prefix.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="gr"><section><div class="t bx one">Fresh green tea from the hills of Ilam, 500 g</div><ol class="k"><li class="c1">white-space: nowrap</li><li class="c2">overflow: hidden</li><li class="c3">text-overflow: ellipsis</li></ol></section><section class="more"><div class="t bx"><div class="two">Fresh green tea from the hills of Ilam. We pick it by hand in spring and send it to all cities of Nepal</div></div><ol class="k"><li>-webkit-line-clamp: 2</li></ol></section></div></div>',
      css: S + `.gr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px 60px;padding-top:8px}.bx{padding:8px 11px;font-size:16px;line-height:1.4;--t:var(--b)}ol{margin:12px 0 0;padding:0;list-style:none}ol li{opacity:.2;font-size:14.5px;line-height:1.8}ol li::before{content:"✓ ";color:var(--g)}.more{visibility:hidden}.more .bx{--t:var(--g)}.two{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.one{min-height:42px}
@container stage (max-width:460px){.gr{grid-template-columns:minmax(0,1fr)}.bx{width:66%;font-size:14.5px}}`,
      options: [
        { name: 'Normal', css: '', say: 'Normal: a long text makes a new line.' },
        { name: 'nowrap', css: '.one{white-space:nowrap}ol .c1{opacity:1}', say: 'nowrap: one line, but it sticks out.' },
        { name: 'overflow: hidden', css: '.one{white-space:nowrap;overflow:hidden}ol .c1,ol .c2{opacity:1}', say: 'hidden: it is cut in the middle of a letter.' },
        { name: 'ellipsis', css: '.one{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;--t:var(--g)}ol li{opacity:1}', say: 'ellipsis: now you see three dots. All three are needed.' },
        { name: 'Two lines', css: '.one{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;--t:var(--g)}ol li{opacity:1}.more{visibility:visible}', say: 'One line: three properties. More lines: line-clamp.' },
      ],
    },
    code: '.one-line {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.two-lines {\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  overflow: hidden;\n}', lang: 'css',
    trap: 'In a flex row the dots often do not appear, because the item does not get smaller than its text. Add min-width: 0 to the item.',
    points: [['white-space nowrap', 'nowrap'], ['overflow hidden', 'hidden'], ['text-overflow ellipsis', 'ellipsis'], ['More lines: line-clamp', 'clamp']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-overflow',
  },

  // ---------- hard ----------
  {
    id: 'css-stacking-context', level: 3,
    q: 'An element has z-index: 999, but another box is still on top. Why?',
    a: 'Because z-index is compared only inside the same stacking context, which is like a group. If the parent makes a group with z-index 1, the child with 999 cannot leave it. A box with z-index 2 outside is above the whole group. Opacity, transform and filter also make a group.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="st"><div class="A"><b>A</b><div class="C"><b>child</b><span class="k">z-index: 999</span></div></div><div class="B"><b>B</b><span class="k">z-index: 2</span></div></div><div class="rd"><span class="t r1"><b class="k">B</b> 2</span><span class="gt">is above</span><span class="t r2"><b class="k">child</b> 1.999</span></div></div>',
      css: S + `.st{position:relative;height:172px}.st>div,.C{position:absolute;border-radius:9px;border:2px solid;padding:7px 11px;font-size:15px}.A{left:1%;top:6px;width:50%;height:150px;border-color:var(--l)!important;background:color-mix(in srgb,currentColor 9%,var(--bg))}.C{left:38%;top:42px;width:86%;height:72px;border-color:var(--b)!important;background:color-mix(in srgb,var(--b) 22%,var(--bg));z-index:999}.B{left:57%;top:78px;width:41%;height:88px;border-color:var(--w)!important;background:color-mix(in srgb,var(--w) 24%,var(--bg));z-index:2;text-align:right}.st .k{font-size:13.5px}
.A>b::after{font:600 13.5px/1 var(--m);margin-left:8px}.rd{display:flex;gap:12px;align-items:center;justify-content:center;margin-top:8px;font-size:17px;font-weight:700;visibility:hidden}.rd .t{padding:6px 16px}.rd .k{display:inline;font-size:15px;margin-right:6px}.r1{--t:var(--w)}.r2{--t:var(--b)}.gt{font-size:15px}
@container stage (max-width:460px){.st>div,.C{padding:5px 7px;font-size:13.5px}.st .k,.A>b::after{font-size:11.5px}.A>b::after{margin-left:4px}.rd{gap:7px;font-size:15px}.rd .t{padding:5px 9px}}`,
      options: [
        { name: 'A is not a group', css: '.A>b::after{content:"no z-index"}', say: 'A has no z-index. The child with 999 is above B.' },
        { name: 'A has z-index: 1', css: '.A{z-index:1;border-color:var(--r)!important}.A>b::after{content:"z-index: 1"}', say: 'Now A is a group. The child is caught inside it.' },
        { name: 'Read it like this', css: '.A{z-index:1;border-color:var(--r)!important}.A>b::after{content:"z-index: 1"}.rd{visibility:visible}', say: 'The child is 1.999, B is 2. So B is on top.' },
      ],
    },
    code: '.modal-parent { transform: translateX(0) }  /* makes a group! */\n.modal        { position: fixed; z-index: 999 }\n\n/* make a group on purpose, with no other effect */\n.card { isolation: isolate }', lang: 'css',
    trap: 'A higher number never helps here. Give the parent a higher z-index, move the element out of the parent, or use dialog or popover: they are in the top layer, above every z-index.',
    points: [['z-index counts only inside its group', 'only inside|same (stacking )?context|group|only (works|compare|count|matter)|only within|stacking context|local'], ['The parent makes a stacking context', 'parent|ancestor|container'], ['opacity and transform make one too', 'opacity|transform|filter|will-change']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context',
  },
  {
    id: 'css-cascade-layers', level: 3,
    q: 'What are cascade layers, and which problem do they solve?',
    a: 'With @layer I put my CSS in groups and write the order of the groups. A later layer always wins, also against a stronger selector in an earlier layer. So I can change a library without important or long selectors. CSS outside of all layers is the strongest.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="two"><div class="sh">${[['no layer', 'button { brown }', 'y4'], ['utilities', '.green { green }', 'y3'], ['components', '#buy { blue }', 'y2'], ['reset', 'button { gray }', 'y1']].map(([l, r, c]) => `<div class="t ${c}"><b>${l}</b><span class="k">${r}</span></div>`).join('')}</div><div class="re"><button id="buy" class="green" type="button">Buy</button><span class="k">id="buy" class="green"</span><b class="wn"></b></div></div></div>`,
      css: S + `.two{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:20px;align-items:center}.sh{display:grid;gap:6px;position:relative}.sh .t{display:grid;grid-template-columns:7.4em minmax(0,1fr);gap:10px;align-items:center;padding:9px 12px;min-height:46px}.sh .k{font-size:14px}.y4{--t:var(--w);opacity:0}.y3{--t:var(--g)}.y2{--t:var(--b)}
.re{text-align:center;display:grid;gap:9px;justify-items:center}.re button{border:0;border-radius:9px;font-size:18px;font-weight:700;padding:13px 34px;color:#fff}.re .k{font-size:12.5px}.wn{font-size:15px}
@container stage (max-width:460px){.two{gap:9px;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}.sh .t{grid-template-columns:1fr;gap:0;padding:5px 8px;min-height:44px}.sh .k{font-size:11.5px}.re button{padding:11px 20px;font-size:16px}.re .k{font-size:11.5px}.wn{font-size:13px}.sh b{font-size:13px}}`,
      options: [
        { name: 'No layers', css: 'button{background:gray}#buy{background:#1857cc}.green{background:#0b6b3b}.y2{outline:3px solid var(--b);outline-offset:-2px}.sh b{visibility:hidden}.wn::before{content:"#buy wins: an id is stronger"}', say: 'Without layers the id wins. Your class .green does nothing.' },
        { name: '@layer', css: '@layer reset,components,utilities;@layer reset{button{background:gray}}@layer components{#buy{background:#1857cc}}@layer utilities{.green{background:#0b6b3b}}.y3{outline:3px solid var(--g);outline-offset:-2px}.wn::before{content:".green wins: later layer"}', say: 'With layers the later layer wins, also with a weaker selector.' },
        { name: 'CSS outside', css: '@layer reset,components,utilities;@layer reset{button{background:gray}}@layer components{#buy{background:#1857cc}}@layer utilities{.green{background:#0b6b3b}}button{background:#7d4b00}.y4{opacity:1;outline:3px solid var(--w);outline-offset:-2px}.wn::before{content:"no layer wins"}', say: 'The higher shelf wins. CSS without a layer is on top.' },
      ],
    },
    code: '@layer reset, library, components, utilities;  /* the order */\n\n@import url("library.css") layer(library);\n\n@layer components {\n  #buy { background: blue }\n}\n@layer utilities {\n  .green { background: green }   /* wins */\n}', lang: 'css',
    trap: 'With !important the order turns around: the first layer is the strongest, and CSS outside of layers is the weakest.',
    points: [['CSS in groups with an order', 'group|order|priorit'], ['A later layer wins, also against an id', 'later|last layer'], ['CSS outside of layers is strongest', 'outside|unlayered|(without|not in) (a |any )?layer'], ['Change a library without important', 'library|important|third.?party|override|framework|specificity']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer',
  },
  {
    id: 'css-container-queries', level: 3,
    q: 'What are container queries, and how are they different from media queries?',
    a: 'A media query asks for the size of the window. A container query asks for the size of the parent. So the same card can be small in the sidebar and wide in the main part. I write container-type inline-size on the parent, and then @container.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="wn"><span class="k ti">window</span><div class="two">${['main', 'side'].map(n => `<div class="co1 ${n}"><b class="k">${n}</b><div class="cd"><img src="${hill}" alt=""><div><b>Tea tour</b><span>A day in the hills</span></div></div></div>`).join('')}</div></div><div class="co"></div></div>`,
      css: S + `.wn{border:3px solid currentColor;border-radius:10px;padding:20px 10px 10px;position:relative}.ti{position:absolute;left:12px;top:2px}.two{display:grid;grid-template-columns:minmax(0,1fr) 128px;gap:10px;height:164px;transition:grid-template-columns .6s}.co1{border:2px dashed var(--t,var(--l));border-radius:8px;padding:5px 7px;min-width:0}.cd{border:2px solid var(--b);border-radius:8px;overflow:hidden;display:grid;grid-template-columns:44% 1fr;margin-top:5px;background:color-mix(in srgb,var(--b) 8%,transparent)}.cd img{width:100%;height:100%;object-fit:cover;min-height:92px;display:block}.cd div{padding:9px 10px;font-size:13.5px;min-width:0}.cd div b{display:block;font-size:16px}
@container stage (max-width:460px){.two{grid-template-columns:minmax(0,1fr) 92px;gap:6px}.wn{padding-inline:6px}.cd div{padding:6px;font-size:12px}.cd div b{font-size:13.5px}}`,
      options: [
        { name: '@media', css: '.co{--t:var(--r)}.co::before{content:"@media (width >= 600px) { .card { picture on the left } }"}.side .cd{border-color:var(--r)}', say: '@media sees only the window. The small place gets the wide card.' },
        { name: '@container', css: '.co1{container-type:inline-size;--t:var(--g)}@container (max-width:130px){.cd{grid-template-columns:1fr;border-color:var(--g)}.cd img{min-height:0;height:54px}}.co{--t:var(--g)}.co::before{content:"@container (width < 130px) { .card { picture on top } }"}', say: '@container sees the parent. Each card fits its own place.' },
        { name: 'The places change', css: '.two{grid-template-columns:128px minmax(0,1fr)}.co1{container-type:inline-size;--t:var(--g)}@container (max-width:130px){.cd{grid-template-columns:1fr;border-color:var(--g)}.cd img{min-height:0;height:54px}}.co{--t:var(--g)}.co::before{content:"same window, same card, other parent"}@container stage (max-width:460px){.two{grid-template-columns:92px minmax(0,1fr)}}', say: 'The window is the same. The card follows its parent.' },
      ],
    },
    code: '.main, .side { container-type: inline-size }\n\n.card { display: grid }                 /* picture on top */\n\n@container (width >= 400px) {\n  .card { grid-template-columns: 160px 1fr }\n}\n\n.card h3 { font-size: clamp(1rem, 6cqi, 2rem) }', lang: 'css',
    trap: 'An element cannot ask for its own size. The container must be a parent. And container-type: inline-size means that the content no longer makes the container wider.',
    points: [['Media: the window', 'window|screen|viewport'], ['Container: the parent', 'parent|container query asks'], ['container-type on the parent, then @container', 'container-type|@container|container.?type|inline-size'], ['The same card in different places', 'same card|sidebar|reus']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries',
  },
  {
    id: 'css-reflow-repaint', level: 3,
    q: 'What are reflow and repaint?',
    a: 'Reflow, also called layout, is when the browser calculates size and place again, for example after a new width. It is slow, because other elements can move too. Repaint is only new pixels, such as a new colour. Transform and opacity need neither. They only go through composite, so they are fast.',
    pic: {
      kind: 'compare', heads: ['Layout (reflow)', 'Paint (repaint)', 'Composite'],
      rows: [['width, margin, left, font-size', 'runs again', 'runs again', 'runs again'], ['color, background, box-shadow', 'not needed', 'runs again', 'runs again'], ['transform, opacity', 'not needed', 'not needed', 'runs again'], ['Cost of this step', 'high', 'middle', 'low']],
      say: ['New size or place: all three steps. This is reflow.', 'New colour: no layout, only paint. This is repaint.', 'transform and opacity: only the last step. Fast.', 'Fewer steps, less work, smoother page.'],
    },
    code: "// slow: write, read, write, read. Layout again each time\nfor (const el of items) el.style.width = box.offsetWidth + 'px'\n\n// fast: read one time, then write\nconst w = box.offsetWidth\nfor (const el of items) el.style.width = w + 'px'", lang: 'js',
    trap: 'Reading offsetHeight or getBoundingClientRect after a change forces the browser to calculate the layout at once. In a loop this is called layout thrashing.',
    points: [['Reflow: size and place again', 'size|place|layout|geometr|position|dimension'], ['Repaint: only new pixels', 'pixel|colou?r|background|visib|appearance|redraw|visual'], ['transform and opacity: only composite', 'transform|opacity|composit|compositor']],
    src: 'https://web.dev/articles/rendering-performance',
  },
  {
    id: 'css-smooth-animation', level: 3,
    q: 'Which CSS properties should you animate, and which not?',
    a: 'I animate transform and opacity. The browser can do them on a separate thread, the compositor, so they stay smooth when JavaScript is busy. I do not animate width, height, top or left, because each frame needs layout and paint again. That can look rough.',
    pic: {
      kind: 'live',
      html: `<div class="s">${[['left', 'left: 0 → 100%', ['Layout', 'Paint', 'Composite'], 'no'], ['tran', 'transform: translateX()', ['Composite'], 'ok']].map(([c, t, st, tone]) => `<section class="p ${tone} ${c}"><b class="k">${t}</b><div class="tk"><i></i></div><div class="ste"><span>each frame:</span>${st.map(x => `<b>${x}</b>`).join('')}</div></section>`).join('')}<div class="t bs">JavaScript is busy</div></div>`,
      css: S + `.p{margin-bottom:9px;padding:7px 12px 9px}.p>.k{font-size:15px}.tk{height:36px;border-radius:18px;background:var(--f);position:relative;overflow:hidden}.tk i{position:absolute;top:3px;width:30px;height:30px;border-radius:50%;background:var(--t)}
.left i{left:0;animation:lf 2.4s cubic-bezier(.45,0,.55,1) infinite alternate}.tran i{width:100%;border-radius:0;background:radial-gradient(circle at 15px 15px,var(--t) 14.5px,transparent 15.5px);animation:tr 2.4s cubic-bezier(.45,0,.55,1) infinite alternate}
@keyframes lf{to{left:calc(100% - 30px)}}@keyframes tr{to{transform:translateX(calc(100% - 30px))}}
.ste{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:7px;font-size:13.5px}.ste b{border:2px solid var(--t);background:color-mix(in srgb,var(--t) 14%,transparent);border-radius:5px;padding:0 9px}.bs{visibility:hidden;width:max-content;--t:var(--w);font-weight:700}
@container stage (max-width:460px){.ste b{padding:0 6px}.ste{font-size:12.5px}}`,
      options: [
        { name: 'left', css: '.tran{opacity:.15}', say: 'left: three steps for every frame.' },
        { name: 'transform', css: '', say: 'transform: only one step. The two look the same now.' },
        { name: 'The page is busy', css: '.left i{animation-timing-function:steps(6)}.bs{visibility:visible}', say: 'JavaScript is busy: left jumps, transform stays smooth.' },
      ],
    },
    code: '/* rough */\n.menu { left: -300px; transition: left .3s }\n.menu.open { left: 0 }\n\n/* smooth */\n.menu { transform: translateX(-100%);\n        transition: transform .3s }\n.menu.open { transform: none }', lang: 'css',
    trap: 'will-change: transform prepares a layer early. Do not write it on everything: each layer needs memory, and then the page gets slower.',
    points: [['Animate transform and opacity', 'transform'], ['Not width, height, top, left', 'width|left|top|margin'], ['They run on the compositor', 'compositor|separate|gpu|without layout|hardware|main thread|composit'], ['Layout and paint in each frame are slow', 'layout|reflow|repaint|expensive|jank']],
    src: 'https://web.dev/articles/animations-guide',
  },
  {
    id: 'css-scoping', level: 3,
    q: 'How do you stop the CSS of one component from changing another?',
    a: 'There are several ways. BEM uses unique names by discipline. CSS Modules make the names unique in the build. @scope says where a rule starts and stops, without a tool. Shadow DOM is the strongest: CSS from the page does not come in, and CSS from inside does not go out.',
    pic: {
      kind: 'compare', heads: ['BEM', 'CSS Modules', '@scope', 'Shadow DOM'],
      rows: [['How it works', 'naming rule', 'tool renames classes', 'start and stop', 'separate tree'], ['Works without a tool', 'yes', 'no', 'yes', 'yes'], ['My CSS cannot go out', 'if names are unique', 'yes', 'yes', 'yes'], ['Page CSS cannot come in', 'no', 'no', 'no', 'yes']],
      say: ['Four ways, from a simple rule to a real wall.', 'Only CSS Modules need a build.', 'Your styles stay in your component.', 'Only shadow DOM also keeps the page CSS out.'],
    },
    code: '/* from .card, but not inside .content */\n@scope (.card) to (.content) {\n  h3  { margin: 0 }\n  img { border-radius: 8px }\n}\n\n/* CSS Modules: in the browser it is .title_x7f2a */\n/* import s from "./Card.module.css"  → s.title */', lang: 'css',
    trap: '@scope is new: it is in all browsers only since March 2026. And also in shadow DOM, inherited values such as color and font still come in.',
    points: [['BEM: unique names', 'bem|names|naming|prefix|unique class'], ['CSS Modules: the build makes them unique', 'modules|build|css.in.js|styled|hash'], ['@scope: start and stop', 'scope'], ['Shadow DOM is the strongest', 'shadow']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope',
  },
  {
    id: 'css-bfc', level: 3,
    q: 'What is a block formatting context?',
    a: 'It is a box that keeps its layout to itself. Floats inside it stay inside, margins of its children do not go out, and it stands beside a float, not under it. I make one with display flow-root. Flex items, grid items and overflow hidden also make one.',
    pic: {
      kind: 'live',
      html: gal(3, 3, [
        ['float inside', '<div class="bx"><i class="fl">float</i></div>', '<span class="v"></span>'],
        ['margin of a child', '<div class="bx"><i class="ch">child</i></div>', '<span class="v"></span>'],
        ['beside a float', '<i class="fl">float</i><div class="bx">box</div>', '<span class="v"></span>'],
      ], '<div class="co"></div>'),
      css: S + `.p{--t:var(--r)}.d{height:112px;display:flow-root;border-top:2px solid var(--l)}.bx{border-radius:5px;background:color-mix(in srgb,var(--t) 26%,transparent);outline:2px solid var(--t);outline-offset:-2px;font-weight:600;font-size:14px}.d i{font-style:normal;font-weight:700;font-size:13.5px}.fl{float:left;width:60px;height:58px;border-radius:5px;border:2px solid var(--b);background:color-mix(in srgb,var(--b) 18%,var(--bg));display:grid;place-items:center;margin:6px}
.p:nth-child(1) .bx{min-height:14px}.p:nth-child(2) .ch{display:block;margin:34px 6px 0;height:34px;line-height:30px;text-align:center;border:2px solid var(--b);border-radius:5px;background:color-mix(in srgb,var(--b) 18%,var(--bg))}.p:nth-child(2) .bx{height:76px}.p:nth-child(3) .bx{min-height:88px;padding:6px 8px}.p:nth-child(3) .fl{margin:6px 8px 6px 6px}
.v{font-weight:700;display:block;min-height:2.6em}
.p:nth-child(1) .v::before{content:"✕ the float sticks out"}.p:nth-child(2) .v::before{content:"✕ the margin goes out"}.p:nth-child(3) .v::before{content:"✕ the box goes under it"}
@container stage (max-width:460px){.fl{width:38px;height:50px;margin:5px}.d .fl{font-size:12px}.p:nth-child(3) .fl{margin:5px}.bx{font-size:12px}.p:nth-child(3) .bx{padding:6px 3px}.p:nth-child(3) .fl{margin:5px 4px 5px 3px}.p>.k{font-size:11.5px;min-height:2.7em}.v{min-height:3.9em}}`,
      options: [
        { name: 'Normal block', css: '.co{--t:var(--r)}.co::before{content:".box { display: block }"}', say: 'Three problems with a normal block.' },
        { name: 'Keeps floats', css: '.p:nth-child(1) .bx{display:flow-root}.p:nth-child(1){--t:var(--g)}.p:nth-child(1) .v::before{content:"✓ the float is inside"}.co{--t:var(--g)}.co::before{content:".box { display: flow-root }"}', say: 'flow-root: the box is as tall as the float.' },
        { name: 'Keeps margins', css: '.p:nth-child(-n+2) .bx{display:flow-root}.p:nth-child(-n+2){--t:var(--g)}.p:nth-child(1) .v::before{content:"✓ the float is inside"}.p:nth-child(2) .v::before{content:"✓ the margin is inside"}.co{--t:var(--g)}.co::before{content:".box { display: flow-root }"}', say: 'The margin of the child stays inside.' },
        { name: 'Stands beside', css: '.bx{display:flow-root}.p{--t:var(--g)}.p:nth-child(1) .v::before{content:"✓ the float is inside"}.p:nth-child(2) .v::before{content:"✓ the margin is inside"}.p:nth-child(3) .v::before{content:"✓ it stands beside it"}.co{--t:var(--g)}.co::before{content:".box { display: flow-root }"}', say: 'A closed box: nothing goes out, nothing comes in.' },
      ],
    },
    trap: 'Older code uses overflow: hidden for this. It works, but it also cuts shadows and menus. flow-root has no other effect.',
    points: [['A box that keeps its layout to itself', 'itself|own layout|closed|separate|independent|isolat|self.?contained|own (block|context|environment)'], ['Floats and margins stay inside', 'float|margin.{0,20}collaps|contain'], ['Made with display flow-root', 'flow-root']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_formatting_context',
  },
  {
    id: 'css-subgrid', level: 3,
    q: 'What is subgrid for?',
    a: 'With it, a child uses the rows or columns of its parent grid. For example, in a row of cards the titles have different lengths. With subgrid all titles, texts and buttons line up over all cards. Without it, each card only knows itself.',
    pic: {
      kind: 'live',
      html: `<div class="s"><div class="cs">${[['Tea', 'Fresh and green.'], ['Honey from the hills of Chitwan', 'Clean.'], ['Rice', 'Red rice from Jumla, very healthy and good.']].map(([a, b]) => `<div class="cd"><b class="h">${a}</b><span class="x">${b}</span><span class="b">Buy</span></div>`).join('')}</div><div class="co"></div></div>`,
      css: S + `.cs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px;align-items:stretch}.cd{border:2px solid var(--l);border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.cd>*{border-radius:5px;padding:4px 8px}.h{font-size:15.5px;background:color-mix(in srgb,var(--b) 18%,transparent)}.x{font-size:14px;background:color-mix(in srgb,var(--w) 18%,transparent)}.b{font-weight:700;text-align:center;background:var(--g);color:var(--bg)}
@container stage (max-width:460px){.cs{gap:0 6px}.cd{padding:5px;gap:6px}.cd>*{padding:4px 5px}.h{font-size:13px}.x{font-size:12.5px}}`,
      options: [
        { name: 'Each card alone', css: '.cs{align-items:start}.co{--t:var(--r)}.co::before{content:".card { display: flex; flex-direction: column }"}', say: 'Each card has its own heights. Nothing lines up.' },
        { name: 'Card is a grid', css: '.cd{display:grid;grid-template-rows:auto 1fr auto}.co{--t:var(--w)}.co::before{content:".card { display: grid; grid-template-rows: auto 1fr auto }"}', say: 'The buttons are at the bottom, but the texts do not line up.' },
        { name: 'subgrid', css: '.cs{grid-template-rows:auto 1fr auto}.cd{display:grid;grid-row:span 3;grid-template-rows:subgrid}.co{--t:var(--g)}.co::before{content:".card { display: grid; grid-row: span 3; grid-template-rows: subgrid }"}', say: 'subgrid: titles, texts and buttons share the same rows.' },
      ],
    },
    code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}\n.card {\n  display: grid;\n  grid-row: span 3;             /* title, text, button */\n  grid-template-rows: subgrid;  /* use the rows of .cards */\n}', lang: 'css',
    trap: 'Do not forget grid-row: span 3. Without it the card has only one row, and everything lies on top of each other.',
    points: [['Uses the rows or columns of the parent', 'parent|inherit|outer grid'], ['Cards line up', 'line up|align|same (height|row|line)'], ['Without it each card only knows itself', 'itself|alone|different']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid',
  },
  {
    id: 'css-sticky-problem', level: 3,
    q: 'position: sticky does not work. What do you check?',
    a: 'Three things. First, it needs top, or another edge. Second, a parent with overflow hidden, auto or scroll: then it sticks to that parent and not to the page. Third, the height of the parent: a sticky element never leaves its parent, so in a short parent it cannot move.',
    pic: {
      kind: 'live',
      html: gal(4, 2, [
        ['top: 0', '<div class="mi"><div class="sc"><i></i><i class="h">menu</i><i></i><i class="to"></i><i></i><i></i><i></i></div></div>', '✓ it sticks', 'ok'],
        ['no top', '<div class="mi"><div class="sc"><i></i><i class="h">menu</i><i></i><i class="to"></i><i></i><i></i><i></i></div></div>', '✕ it scrolls away', 'no'],
        ['overflow', '<div class="mi"><div class="sc"><div class="ov"><i></i><i class="h">menu</i><i></i><i class="to"></i><i></i><i></i><i></i></div></div></div>', '✕ a parent has overflow: hidden', 'no'],
        ['short parent', '<div class="mi"><div class="sc"><i></i><div class="pa"><i class="h">menu</i></div><i></i><i class="to"></i><i></i><i></i><i></i></div></div>', '✕ the parent ends, and the menu goes too', 'no'],
      ]),
      css: S + SCROLL + `.p>.k{font-size:14px}.mi{height:122px;border:3px solid currentColor;border-radius:9px;padding:5px;position:relative;overflow:hidden}.mi::after{content:"↕";position:absolute;right:4px;bottom:0;font-weight:700;font-size:18px}.mi i{display:block;height:24px;border-radius:4px;background:color-mix(in srgb,currentColor 15%,transparent);margin-bottom:6px;font-style:normal}.mi .h{background:var(--t);color:var(--bg);font-weight:700;font-size:14px;line-height:24px;text-align:center;position:sticky;top:0;z-index:1}.p:nth-child(2) .h{top:auto}.ov{overflow:hidden}.pa{outline:2px dashed var(--t);outline-offset:-1px;border-radius:4px;margin-bottom:6px;height:52px;background:color-mix(in srgb,var(--t) 14%,transparent)}.pa .h{margin:0}.p:nth-child(n+2) .to{scroll-snap-align:none}.p:nth-child(2) .h,.ov,.pa{scroll-snap-align:start}.p:nth-child(2) .h{scroll-margin-top:-11px}.ov{scroll-margin-top:-41px}.pa{scroll-margin-top:-39px}.p>.note{font-weight:600}
@container stage (max-width:460px){.mi{height:92px}.mi i{height:20px;margin-bottom:5px}.mi .h{line-height:20px}.p:nth-child(2) .h{scroll-margin-top:-9px}.ov{scroll-margin-top:-34px}.pa{height:44px;scroll-margin-top:-33px}.s .p>.note{min-height:2.6em}.p>.k{font-size:12.5px}}`,
      options: [
        { name: 'It works', css: upTo(1), say: 'All four pages are scrolled down. Here the menu sticks.' },
        { name: 'top is missing', css: upTo(2), say: 'Without top it does not know where to stick.' },
        { name: 'overflow on a parent', css: upTo(3), say: 'overflow: hidden on a parent catches it.' },
        { name: 'Short parent', css: '', say: 'Check three things: top, overflow of parents, height of the parent.' },
      ],
    },
    code: "/* find a parent that catches it: run this in the console */\nlet p = document.querySelector('.menu').parentElement\nwhile (p) {\n  const o = getComputedStyle(p).overflow\n  if (o !== 'visible') console.log(o, p)\n  p = p.parentElement\n}", lang: 'js',
    trap: 'In a flex or grid row the sticky sidebar is stretched to the full height, so it has no space to move. Add align-self: start.',
    points: [['It needs top', '\\btop\\b|offset|threshold'], ['A parent with overflow', 'overflow'], ['The height of the parent', 'height|short|tall|enough (room|space)']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position',
  },
  {
    id: 'css-flex-min-width', level: 3,
    q: 'A long text breaks a flex row and pushes the button out. Why, and how do you fix it?',
    a: 'A flex item has min-width auto. That means it does not get smaller than its content, so a long line pushes everything out. I write min-width 0 on that item. Now it can shrink, and overflow with ellipsis works.',
    pic: {
      kind: 'live',
      html: '<div class="s"><div class="ro"><span class="ic t">A</span><span class="tx t">Fresh green tea from the hills</span><span class="bt">Buy</span></div><div class="co c1"></div><div class="co c2"></div></div>',
      css: S + `.s{padding-top:14px;min-height:178px}.ro{display:flex;gap:8px;align-items:center;width:58%;border:3px dashed var(--l);border-radius:10px;padding:10px;font-size:clamp(12px,2.65cqi,17px);font-weight:600}.ic{flex:none;--t:var(--l);padding:6px clamp(8px,2.4cqi,14px)}.tx{flex:1;white-space:nowrap;overflow-wrap:normal;padding:6px 8px;--t:var(--r)}.bt{flex:none;background:var(--g);color:var(--bg);border-radius:7px;padding:8px clamp(8px,2.6cqi,16px)}.co{margin-top:20px;font-size:15px}.c2{margin-top:7px;--t:var(--g)}
.tx.t{min-width:auto}
@container stage (max-width:460px){.ro{gap:5px;padding:7px}.co{font-size:13px}}`,
      options: [
        { name: 'The problem', css: '.c1{--t:var(--r)}.c1::before{content:".text { flex: 1 }"}.c2{visibility:hidden}', say: 'The text does not get smaller. The button is outside.' },
        { name: 'min-width: 0', css: '.tx.t{min-width:0;--t:var(--w)}.ro{overflow:visible}.tx{overflow:clip;text-overflow:clip}.c1{--t:var(--w)}.c1::before{content:".text { flex: 1; min-width: 0 }"}.c2{visibility:hidden}', say: 'Now the item can shrink, and the button is back.' },
        { name: 'and three dots', css: '.tx.t{min-width:0;--t:var(--g);overflow:hidden;text-overflow:ellipsis}.c1{--t:var(--g)}.c1::before{content:".text { flex: 1; min-width: 0 }"}.c2::before{content:"overflow: hidden; text-overflow: ellipsis"}', say: 'min-width: 0 lets it shrink. Then the dots work.' },
      ],
    },
    code: '.row  { display: flex; gap: 8px }\n.text {\n  flex: 1;\n  min-width: 0;            /* the fix */\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}', lang: 'css',
    trap: 'Grid has the same problem: 1fr does not go below the content. There the fix is minmax(0, 1fr). In a flex column it is min-height: 0.',
    points: [['Items have min-width auto', 'auto|smaller than|min-content|not shrink|cannot shrink|content size|refuse'], ['The fix: min-width 0', 'min-width:? 0|min-width zero|min.?width.{0,8}(0|zero)'], ['Then ellipsis works', 'ellipsis|overflow|shrink']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-width',
  },
  {
    id: 'css-modern', level: 3,
    q: 'Which new CSS features can you use in all browsers now?',
    a: 'Since 2023: :has, container queries, nesting and subgrid. Since 2024: light-dark for dark mode and text-wrap balance for headings. In 2026 came anchor positioning, for tips and menus, and scroll-driven animations. Many of them replace JavaScript. For the newest ones I check my users first.',
    pic: {
      kind: 'live',
      html: gal(3, 2, [
        [':has()', '<label class="cd"><input type="checkbox" checked> Tea</label>', '2023: style a parent', 'nw'],
        ['@container', '<div class="cq"><div><i></i><i></i></div></div><div class="cq w"><div><i></i><i></i></div></div>', '2023: size of the parent', 'nw'],
        ['text-wrap: balance', '<b class="hh">Fresh tea from the hills of Ilam</b>', '2024: good headings', 'wt'],
        ['light-dark()', '<span class="ld l">Aa</span><span class="ld k2">Aa</span>', '2024: two themes', 'wt'],
        ['position-area', '<span class="an">?</span><span class="tip">I follow the button</span>', '2026: tips and menus', 'ok'],
        ['animation-timeline', '<div class="sl"><u></u><p>Scroll here. The green line on top shows how far you are. No JavaScript, only CSS. This text is long enough to scroll.</p></div>', '2026: move with scrolling', 'ok'],
      ]),
      css: S + `.p{padding:5px 9px 6px}.p>.k{font-size:13px;margin-bottom:3px}.p>.note{margin-top:3px}.d{height:60px;position:relative;display:flex;align-items:center;gap:7px;overflow:hidden}
.cd{border:2px solid var(--l);border-radius:8px;padding:8px 14px;font-weight:700;display:flex;gap:7px;cursor:pointer}.cd input{accent-color:var(--b);width:17px;height:17px;margin:0}.cd:has(:checked){border-color:var(--b);background:color-mix(in srgb,var(--b) 18%,transparent)}
.cq{container-type:inline-size;width:34px;flex:none}.cq.w{width:auto;flex:1}.cq div{display:grid;gap:4px;border:2px solid var(--b);border-radius:6px;padding:4px}.cq i{height:15px;background:color-mix(in srgb,var(--b) 30%,transparent);border-radius:3px}@container (min-width:60px){.cq div{grid-template-columns:1fr 2fr}}
.hh{font-size:15.5px;line-height:1.25;text-wrap:balance;width:100%;text-align:center}
.ld{flex:1;text-align:center;font-weight:700;font-size:18px;border-radius:7px;padding:9px 0;background:light-dark(#fff,#14181d);color:light-dark(#14181d,#fff);border:1px solid light-dark(#c3cbd0,#46525c)}.ld.l{color-scheme:light}.k2{color-scheme:dark}
.an{anchor-name:--q;width:28px;height:28px;border-radius:50%;background:var(--g);color:var(--bg);display:grid;place-items:center;font-weight:700;margin:26px 0 0 calc(50% - 14px)}.tip{position:absolute;position-anchor:--q;position-area:top;margin-bottom:4px;border:2px solid var(--g);border-radius:6px;padding:0 7px;font-size:12.5px;font-weight:600;white-space:nowrap;background:var(--bg)}
.sl{height:58px;overflow:auto;border:2px solid var(--l);border-radius:6px;padding:0 7px 4px;font-size:12px;width:100%;scrollbar-width:thin}.sl p{margin:3px 0}.sl u{position:sticky;top:0;display:block;height:5px;background:var(--g);transform-origin:0 0;animation:gr linear;animation-timeline:scroll()}@keyframes gr{from{transform:scaleX(.06)}}
@container stage (max-width:460px){.p{padding:4px 7px}.p>.k{font-size:12px}.d{height:54px}.sl{height:52px}.hh{font-size:14px}.tip{font-size:11px;padding:0 4px}.cd{padding:7px 10px}}`,
      options: [
        { name: '2023', css: upTo(2), say: '2023: a parent can react to its child, a card to its place.' },
        { name: '2024', css: upTo(4), say: '2024: balanced headings and two themes in one line.' },
        { name: '2026', css: '', say: 'All of these are real CSS. No JavaScript in this picture.' },
      ],
    },
    code: '/* new: use it only where the browser knows it */\n@supports (position-area: top) {\n  .tip {\n    position: absolute;\n    position-anchor: --button;\n    position-area: top;\n    position-try-fallbacks: flip-block;\n  }\n}', lang: 'css',
    trap: '"In all browsers" means the newest versions. A phone from 2022 may not have them. Say that you check Baseline on MDN, and that the page still works without the feature.',
    points: [[':has and container queries (2023)', ':?has\\b|container|nesting|subgrid|layers'], ['light-dark, text-wrap balance (2024)', 'light-dark|balance|color-mix|oklch'], ['Anchor positioning, scroll animations (2026)', 'anchor|scroll-driven|view transition|popover'], ['Check your users first', 'check|baseline|support|caniuse|can i use|@supports|fallback']],
    src: 'https://web.dev/baseline',
  },
];
