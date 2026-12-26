// React questions, basic to hard. Checked against react.dev for React 19.3 (December 2026).
module.exports = [

  // ---------- Level 1: basic ----------

  {
    id: 'what-is-react', level: 1,
    q: 'What is React, and how does it update the page?',
    a: 'React is a JavaScript library for building user interfaces from components. I describe how the screen should look for the current data. When the data changes, React calls the component again and updates only the parts of the page that changed.',
    pic: { kind: 'flow', loop: true,
      boxes: [['Data changes', 'count: 0 becomes 1'], ['Component runs', 'It returns the new view'], ['React compares', 'New view with last view'], ['Page updates', 'Only the changed text']],
      steps: [
        { at: 0, say: 'You click. The data changes from 0 to 1.' },
        { at: 1, say: 'React calls your component again with the new data.' },
        { at: 2, say: 'React compares the new view with the last one.' },
        { at: 3, tone: 'good', say: 'Only the part that changed is updated in the page.' },
      ] },
    code: `function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}`, lang: 'jsx',
    trap: 'React is a library, not a full framework. Pages, routing and data loading come from other tools, or from a framework such as Next.js.',
    points: [['A library for user interfaces', 'librar|user interface|\\bui\\b'], ['Built from components', 'component'], ['Updates only what changed', 'only|part|chang']],
    src: 'https://react.dev/learn/render-and-commit',
  },

  {
    id: 'jsx', level: 1,
    q: 'What is JSX, and can the browser read it?',
    a: 'JSX lets me write HTML-like tags inside JavaScript. The browser cannot read it. A build tool turns each tag into a function call, the call returns a plain object, and React builds the page from these objects.',
    pic: { kind: 'lanes', lanes: ['You write', 'Build tool', 'Object', 'Page'],
      steps: [
        { put: [['<h1>Hi</h1>'], [], [], []], say: 'You write a tag inside JavaScript. This is JSX.' },
        { put: [['<h1>Hi</h1>'], ["jsx('h1', …)"], [], []], say: 'The build tool turns it into a function call.' },
        { put: [['<h1>Hi</h1>'], ["jsx('h1', …)"], ["{ type: 'h1' }"], []], say: 'The call returns a plain JavaScript object.' },
        { put: [['<h1>Hi</h1>'], ["jsx('h1', …)"], ["{ type: 'h1' }"], ['+Hi, a real h1']], say: 'React reads the object and makes the real heading.' },
      ] },
    code: `// You write
const a = <h1 className="big">Hi</h1>;

// The build tool makes
import { jsx } from 'react/jsx-runtime';
const b = jsx('h1', { className: 'big', children: 'Hi' });`, lang: 'jsx',
    trap: 'JSX is not HTML. Write className, not class, and close every tag. A component returns one parent: one tag or one Fragment.',
    points: [['Tags inside JavaScript', 'html|tag|syntax|looks like|xml'], ['The browser cannot read it', 'browser|build|babel|compil'], ['It becomes function calls and objects', 'function|object|createelement']],
    src: 'https://react.dev/learn/writing-markup-with-jsx',
  },

  {
    id: 'components-and-props', level: 1,
    q: 'What are components and props?',
    a: 'A component is a function that returns JSX. Props are the values its parent gives it, like the arguments of a function. With different props I can use the same component many times. A component only reads its props and never changes them.',
    pic: { kind: 'tree', tree: 'Shop(Header,Products(Card 1,Card 2,Card 3))',
      steps: [
        { now: ['Shop', 'Header', 'Products'], say: 'A page is a tree of components.' },
        { now: ['Card 1', 'Card 2', 'Card 3'], say: 'Products uses one Card component three times.' },
        { now: ['Products'], tag: { Products: 'gives props' }, say: 'The parent sends values down. These values are props.' },
        { good: ['Card 1', 'Card 2', 'Card 3'], tag: { Products: 'gives props', 'Card 1': 'Tea, Rs 50', 'Card 2': 'Rice, Rs 120', 'Card 3': 'Milk, Rs 90' }, say: 'One component, different props, three different cards.' },
      ] },
    code: `function Card({ name, price }) {
  return <li>{name}: Rs {price}</li>;
}

function Products() {
  return (
    <ul>
      <Card name="Tea" price={50} />
      <Card name="Rice" price={120} />
    </ul>
  );
}`, lang: 'jsx',
    trap: 'Props are read-only. If a value must change, keep it as state in the parent and give the new value down.',
    points: [['A component is a function that returns JSX', 'function|jsx|reus|piece|building block'], ['The parent gives the props', 'parent|argument|pass'], ['Props are read-only', 'read|never|immutable|not change|cannot|immutab']],
    src: 'https://react.dev/learn/passing-props-to-a-component',
  },

  {
    id: 'use-state', level: 1,
    q: 'What is state, and why is a normal variable not enough?',
    a: 'State is data that a component remembers between renders. A normal variable starts again at every render, and React does not notice when it changes. With useState, the set function saves the new value and asks React to render again.',
    pic: { kind: 'lanes', lanes: ['Variable a', 'State b', 'Screen'],
      code: `let a = 0;
const [b, setB] = useState(0);
// on click:
a = a + 1;
setB(b + 1);`,
      steps: [
        { line: [1, 2], put: [['a = 0'], ['b = 0'], ['a is 0, b is 0']], say: 'The first render. Both start from 0.' },
        { line: 4, put: [['a = 1'], ['b = 0'], ['a is 0, b is 0']], say: 'You change a. React does not notice, so the screen stays.' },
        { line: 5, put: [['a = 1'], ['saved: 1'], ['a is 0, b is 0']], say: 'setB saves 1 and asks React for a new render.' },
        { line: [1, 2], put: [['!a = 0 again'], ['+b = 1'], ['a is 0, b is 1']], say: 'New render: a starts again. Only state is remembered.' },
      ] },
    trap: 'Call useState at the top of the component. It gives two things: the value for this render, and the function that changes it.',
    points: [['Remembered between renders', 'remember|between|keep|preserv|persist|\\bstore|\\bstays?\\b|memory'], ['A variable starts again', 'variable|again|lost|reset|does not (cause|trigger|make|re-?render|survive)|not remember|recreat'], ['The set function starts a new render', 'set|render|trigger|updat']],
    src: 'https://react.dev/learn/state-a-components-memory',
  },

  {
    id: 'props-vs-state', level: 1,
    q: 'What is the difference between props and state?',
    a: 'Props come from the parent, and the component only reads them. State belongs to the component itself, and it changes it with the set function. In both cases the component renders again and shows the new value.',
    pic: { kind: 'compare', heads: ['Props', 'State'],
      rows: [['Where it comes from', 'the parent', 'itself'], ['The component can change it', 'no', 'yes'], ['A new value is shown', 'yes', 'yes'], ['It is like', 'arguments', 'memory']],
      say: ['Props come from outside. State lives inside.', 'Props are read-only. State changes with the set function.', 'New props or new state give a new render.', 'Props are given to you. State is what you remember.'] },
    trap: 'Do not copy a prop into state. The copy keeps the first value when the prop changes later. Read the prop directly.',
    points: [['Props come from the parent', 'parent|outside|passed|external'], ['State belongs to the component', 'belong|own|inside|itself|internal|\\blocal|managed'], ['Only state can be changed by the component', 'read|set|change|mutab|updat']],
    src: 'https://react.dev/learn/choosing-the-state-structure',
  },

  {
    id: 'event-handlers', level: 1,
    q: 'How do you handle a click in React? Why not write onClick={save()}?',
    a: 'I give onClick a function, and React calls it later, when the user clicks. With brackets, save() runs at once while the component renders, not on the click. When I need to send a value, I use an arrow function.',
    pic: { kind: 'compare', heads: ['onClick={save}', 'onClick={save()}', '() => save(id)'],
      rows: [['Waits for the click', 'yes', 'no', 'yes'], ['Sends your own value', 'no', 'too early', 'yes'], ['Use it for', 'a simple click', 'never', 'a click with data']],
      say: ['save() with brackets runs during the render, not on the click.', 'The arrow function waits, then calls save with your value.', 'Give a function to onClick. Do not call it.'] },
    code: `<button onClick={save}>Save</button>
<button onClick={() => remove(item.id)}>Delete</button>

function onSubmit(event) {
  event.preventDefault(); // stop the page reload
}`, lang: 'jsx',
    trap: 'Interviewers may say "synthetic event". It is the event object that React gives you: a wrapper around the browser event that hides small differences between browsers.',
    points: [['Give a function, do not call it', 'function|give|pass'], ['Brackets run it during the render', 'bracket|at once|immediate|right away|(during|while|on|in|every|each|the) render|renders|as soon as'], ['An arrow function sends a value', 'arrow|value|argument|=>|\\bwrap|param']],
    src: 'https://react.dev/learn/responding-to-events',
  },

  {
    id: 'conditional-rendering', level: 1,
    q: 'How do you show something only when a condition is true?',
    a: 'I use if, the ternary operator, or &&. With && the left side must be a real true or false, because React shows the number 0 on the page. The values false, null and undefined show nothing.',
    pic: { kind: 'lanes', lanes: ['You write', 'Value', 'On the page'],
      steps: [
        { put: [['true && <List />'], ['<List />'], ['+the list']], say: 'true gives the right side. The list is shown.' },
        { put: [['true && <List />', 'false && <List />'], ['<List />', 'false'], ['+the list', '+nothing']], say: 'false gives false. React shows nothing. Good.' },
        { put: [['true && <List />', 'false && <List />', '0 && <List />'], ['<List />', 'false', 'number 0'], ['+the list', '+nothing', '!a lonely 0']], say: 'The number 0 is shown. So write length > 0, not only length.' },
      ] },
    code: `{items.length > 0 && <List items={items} />}

{items.length > 0
  ? <List items={items} />
  : <p>Your cart is empty.</p>}`, lang: 'jsx',
    trap: 'items.length && <List /> looks right, but an empty list puts a 0 on the page. Write items.length > 0.',
    points: [['if, ternary or &&', 'if|ternary|&&|and operator|conditional operator|early return'], ['0 is shown on the page', '0|zero'], ['false and null show nothing', 'false|null|nothing|false|\\bnull|careful|shown on']],
    src: 'https://react.dev/learn/conditional-rendering',
  },

  {
    id: 'keys', level: 1,
    q: 'Why does a list need keys?',
    a: 'A key tells React which item is which between two renders. With a stable key, such as the id from the database, React keeps the right element and its state when items are added, removed or moved. Without keys, React compares items by position.',
    pic: { kind: 'lanes', lanes: ['Old list', 'New list', 'Work in the page'],
      steps: [
        { put: [['Asha', 'Bina'], [], []], say: 'The page shows two names. Chet will be added on top.' },
        { put: [['Asha', 'Bina'], ['row 1: Chet', 'row 2: Asha', 'row 3: Bina'], []], say: 'No keys: React compares row 1 with row 1.' },
        { put: [['Asha', 'Bina'], ['row 1: Chet', 'row 2: Asha', 'row 3: Bina'], ['!change row 1', '!change row 2', '!add row 3']], say: 'Every row looks different, so React does three jobs.' },
        { put: [['id 1: Asha', 'id 2: Bina'], ['id 3: Chet', 'id 1, only moved', 'id 2, only moved'], ['+add id 3']], say: 'With keys React knows ids 1 and 2. Only one job.' },
      ] },
    code: `<ul>
  {users.map(user => (
    <li key={user.id}>{user.name}</li>
  ))}
</ul>`, lang: 'jsx',
    trap: 'Do not use Math.random() as a key. It is new in every render, so React throws every row away and builds it again.',
    points: [['Shows which item is which', 'which|identif|unique|track|same item|recogni|\\bknow'], ['Use a stable id from the data', 'id|stable|unique|database'], ['Without keys React uses the position', 'position|index|order|default|\\bwrong|\\bbugs?\\b|\\bmix|warning|index|(added|moved|removed|reorder)']],
    src: 'https://react.dev/learn/rendering-lists',
  },

  {
    id: 'fragments', level: 1,
    q: 'What is a Fragment, and why not use a div?',
    a: 'A Fragment groups several elements without adding a tag to the page. An extra div can break a flex or grid layout. I write empty tags, or the full name Fragment when I need a key.',
    pic: { kind: 'live',
      html: '<div class="area row"><div class="wrap"><div class="box">Name</div><div class="box">Price</div></div><div class="box hot">Buy</div></div>',
      css: '.row{padding:10px;align-items:start}.wrap{border:2px solid var(--live-line,#69757d);border-radius:8px;padding:6px}.wrap::before{content:"extra div";display:block;font-size:14px;margin:0 0 4px 4px}',
      options: [
        { name: 'Flex, extra div', css: '.row{display:flex}', say: 'The div is one flex item. Price falls under Name.' },
        { name: 'Flex, Fragment', css: '.row{display:flex}.wrap{display:contents}.wrap::before{display:none}', say: 'No extra tag. Name, Price and Buy stand in one row.' },
        { name: 'Grid, extra div', css: '.row{display:grid;grid-template-columns:repeat(3,1fr)}', say: 'In a grid the div takes one cell. One cell stays empty.' },
        { name: 'Grid, Fragment', css: '.row{display:grid;grid-template-columns:repeat(3,1fr)}.wrap{display:contents}.wrap::before{display:none}', say: 'With a Fragment each part gets its own cell.' },
      ] },
    code: `function Cells() {
  return (
    <>
      <td>Tea</td>
      <td>Rs 50</td>
    </>
  );
}

// With a key you need the full name
<Fragment key={item.id}>…</Fragment>`, lang: 'jsx',
    trap: 'The short form with empty tags cannot take a key or a ref. Since React 19.3 a Fragment with the full name can also take a ref.',
    points: [['Groups elements', 'group|several|multiple|wrap|many|one parent|siblings'], ['No extra tag in the page', 'without|extra|no |unnecessary|\\bclean|not add|does not (add|create)'], ['Full name when you need a key', 'key']],
    src: 'https://react.dev/reference/react/Fragment',
  },

  {
    id: 'virtual-dom', level: 1,
    q: 'What is the virtual DOM?',
    a: 'It is a light copy of the page made of plain JavaScript objects. When state changes, React makes a new copy, compares it with the last one, and changes only the different parts of the real DOM. This work is called reconciliation.',
    pic: { kind: 'lanes', lanes: ['Last copy', 'New copy', 'Real page'],
      steps: [
        { put: [['h1: Cart', 'p: 1 item'], [], ['Cart', '1 item']], say: 'React keeps the last view as plain objects.' },
        { put: [['h1: Cart', 'p: 1 item'], ['new h1: Cart', 'new p: 2 items'], ['Cart', '1 item']], say: 'State changes. React makes a new copy, also only objects.' },
        { put: [['h1: Cart', '!p: 1 item'], ['new h1: Cart', '+new p: 2 items'], ['Cart', '1 item']], say: 'It compares them. Only the text of p is different.' },
        { put: [['h1: Cart', 'p: 1 item'], ['new h1: Cart', '+new p: 2 items'], ['Cart', '+2 items']], say: 'Only this one text is changed in the real page.' },
      ] },
    trap: 'Do not say "the virtual DOM is always faster". Comparing costs time too. The gain is that you describe the view and React finds the few changes.',
    points: [['A copy made of plain objects', 'copy|object|memory|lightweight|representation|\\btree'], ['Compares new with old', 'compar|diff|reconcil|\\bcheck|differen'], ['Changes only the different parts', 'only|different part|minim|necessary|real dom|needed']],
    src: 'https://legacy.reactjs.org/docs/faq-internals.html',
  },

  {
    id: 'what-are-hooks', level: 1,
    q: 'What are hooks, and why did React add them?',
    a: 'Hooks are functions that start with use, such as useState and useEffect. They give a function component state, effects, refs and context. Before React 16.8 only classes could have state. With hooks I can also share logic between components without classes and wrappers.',
    pic: { kind: 'compare', heads: ['What it gives you', 'Renders again'],
      rows: [['useState', 'keeps a value', 'yes'], ['useReducer', 'state with many actions', 'yes'], ['useContext', 'a value from above', 'yes'], ['useRef', 'a box, a DOM node', 'no'], ['useEffect', 'contact with the outside', 'no'], ['useMemo', 'keeps a slow result', 'no']],
      say: ['The first hook to learn: a value that the component remembers.', 'For state with many kinds of changes.', 'Reads a value that a parent far above provides.', 'Remembers something that is not on the screen.', 'Timers, chat servers, browser events.', 'Saves work. Your own hooks are built from these.'] },
    trap: 'Call hooks only at the top of a component or of another hook. Not in an if, not in a loop, and not in a click handler.',
    points: [['Functions that start with use', 'start with use|function'], ['State and effects in function components', 'state.*(function|component|class)|(function|component|class).*state|lifecycle|effect'], ['Before that only classes had state', 'class|before (hooks|that)|lifecycle|earlier'], ['Logic is easy to share', 'share|logic|reuse|\\bcustom|simpl']],
    src: 'https://legacy.reactjs.org/docs/hooks-intro.html',
  },

  {
    id: 'react-vs-vue-angular', level: 1,
    q: 'What is the difference between React, Vue and Angular?',
    a: 'React is a library for the view, so I choose other packages for routing and data. Vue is a framework with official packages for them. Angular is a full framework with routing and forms included, and it uses TypeScript. React uses JSX. Vue and Angular use HTML templates.',
    pic: { kind: 'compare', heads: ['React', 'Vue', 'Angular'],
      rows: [['What it is', 'a library', 'a framework', 'a full framework'], ['You write the view in', 'JSX', 'HTML templates', 'HTML templates'], ['Language', 'JS or TS', 'JS or TS', 'TypeScript'], ['Router', 'you choose', 'official package', 'included']],
      say: ['React does the view. Angular brings almost everything.', 'JSX is JavaScript with tags. Templates are HTML with extra words.', 'Angular projects are written in TypeScript.', 'React: more choice. Angular: more rules. Vue: in the middle.'] },
    trap: 'Do not say that one is the best. Say what fits: the team, the project, and what they already know. All three build pages from components.',
    points: [['React is a library for the view', 'librar|\\bui\\b|flexib'], ['Angular is a full framework', 'angular'], ['JSX or templates', 'jsx|template|two.?way|directive|\\bhtml\\b'], ['What is included, what you choose', 'rout|includ|package|choose|built.?in|everything|batteries|complete|ecosystem|opinionat']],
    src: 'https://react.dev/learn/build-a-react-app-from-scratch',
  },

  {
    id: 'controlled-inputs', level: 1,
    q: 'What is the difference between controlled and uncontrolled inputs?',
    a: 'A controlled input takes its value from React state, and onChange updates that state for every letter. An uncontrolled input keeps its own value in the page, and I read it when I need it, with FormData or a ref. I use controlled when the screen must react while the user types.',
    pic: { kind: 'lanes', lanes: ['You', 'React state', 'Input in the page'],
      steps: [
        { put: [['press key: a'], ['state: empty'], ['input: empty']], say: 'Controlled input: you press a key.' },
        { put: [['press key: a'], ['+state: a'], ['input: empty']], say: 'onChange saves the letter in React state first.' },
        { put: [['press key: a'], ['+state: a'], ['shows the state: a']], say: 'Then the input shows the state. State is the owner.' },
        { put: [['controlled', 'uncontrolled'], ['+state has the value', 'no state'], ['shows the state', '+input has the value']], say: 'Controlled: state owns the value. Uncontrolled: the input owns it.' },
      ] },
    code: `// Controlled
<input value={name} onChange={e => setName(e.target.value)} />

// Uncontrolled
<form action={data => save(data.get('name'))}>
  <input name="name" defaultValue="Asha" />
</form>`, lang: 'jsx',
    trap: 'value without onChange makes a field that nobody can type in. For a first value that the user may change, use defaultValue.',
    points: [['Controlled: value from state', 'state'], ['onChange for every letter', 'onchange|every|keystroke|on change|typing|each'], ['Uncontrolled: the page keeps the value', 'own|ref|formdata|dom|itself|browser|default ?value|\\brefs?\\b']],
    src: 'https://react.dev/reference/react-dom/components/input',
  },

  {
    id: 'lifting-state', level: 1,
    q: 'Two components need the same data. What do you do?',
    a: 'I lift the state up: I move it to their closest common parent. The parent gives the value down as a prop. It also gives down a function, so a child can ask for a change. Then there is only one source of truth.',
    pic: { kind: 'tree', tree: 'App(Header,Shop(SearchBox,ProductList))',
      steps: [
        { now: ['SearchBox'], bad: ['ProductList'], tag: { SearchBox: 'state: tea', ProductList: 'cannot see it' }, say: 'SearchBox has the text. ProductList cannot see it.' },
        { now: ['Shop'], tag: { Shop: 'state: tea', SearchBox: '', ProductList: '' }, say: 'Move the state up to the closest common parent.' },
        { now: ['Shop'], good: ['SearchBox', 'ProductList'], tag: { SearchBox: 'prop: tea', ProductList: 'prop: tea' }, say: 'The parent gives the value down to both.' },
        { now: ['SearchBox'], tag: { SearchBox: 'calls onChange(rice)' }, say: 'To change it, the child calls a function from the parent.' },
        { good: ['Shop', 'SearchBox', 'ProductList'], tag: { Shop: 'state: rice', SearchBox: 'prop: rice', ProductList: 'prop: rice' }, say: 'One state in the parent. Both children always agree.' },
      ] },
    code: `function Shop() {
  const [text, setText] = useState('');
  return (
    <>
      <SearchBox text={text} onChange={setText} />
      <ProductList text={text} />
    </>
  );
}`, lang: 'jsx',
    trap: 'Data goes only down. A child never changes the state of its parent directly. It calls a function that the parent gave it.',
    points: [['Move it to the common parent', 'parent|lift|\\bup\\b|common|shared|ancestor|context'], ['Value goes down as a prop', 'prop|down|\\bpass'], ['A function lets the child change it', 'function|callback|onchange|setter|handler|\\bset\\w+']],
    src: 'https://react.dev/learn/sharing-state-between-components',
  },

  {
    id: 'children-composition', level: 1,
    q: 'What is the children prop, and what does composition mean?',
    a: 'children is everything I put between the opening and closing tags of a component. With it a component can be a frame, such as a card or a dialog, that does not know its content. Building big components from small ones like this is composition.',
    pic: { kind: 'nest', tree: 'Dialog(Title,children(Login form))',
      steps: [
        { now: ['Dialog', 'Title'], say: 'Dialog is a frame. It draws the box and the title.' },
        { now: ['children'], say: 'It leaves one open place, called children.' },
        { now: ['children'], good: ['Login form'], say: 'You put a form there. Next time you put a picture.' },
        { now: ['Dialog', 'Title', 'children'], good: ['Login form'], say: 'The frame does not know its content. This is composition.' },
      ] },
    code: `function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Card title="Photo">
  <img src={url} alt="Phewa lake" />
</Card>`, lang: 'jsx',
    trap: 'React components do not extend each other. If the interviewer asks "composition or inheritance?", the answer is composition.',
    points: [['What stands between the tags', 'between|inside|tag|whatever|\\bpass|nested'], ['The component is a frame', 'frame|wrapper|container|content|layout|\\bcard|modal|\\bbox\\b|generic|slot|reus'], ['Small parts build big ones', 'composition|combine|small|\\bbuild|inherit|together|assembl']],
    src: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children',
  },

  {
    id: 'state-mutation', level: 1,
    q: 'Why must you not change state directly?',
    a: 'React compares the old and the new state with Object.is. If I change the same array or object, it is still the same reference, so React can skip the render. I make a copy with the change and give the copy to the set function.',
    pic: { kind: 'lanes', lanes: ['Old state', 'New state', 'React says'],
      code: `// state: list is ['tea']
// wrong
list.push('rice');
setList(list);
// right
setList([...list, 'rice']);`,
      steps: [
        { line: 1, put: [['array A: tea'], [], []], say: 'State holds one array. We call it array A.' },
        { line: [3, 4], put: [['array A: tea, rice'], ['still array A'], ['!same: no render']], say: 'push changes A itself. React sees the same array.' },
        { line: 6, put: [['array A: tea'], ['array B: tea, rice'], []], say: 'The three dots copy the items into a new array B.' },
        { line: 6, put: [['array A: tea'], ['array B: tea, rice'], ['+different: render']], say: 'B is a different array, so React updates the screen.' },
      ] },
    code: `setUser({ ...user, city: 'Pokhara' });       // change
setTodos([...todos, newTodo]);               // add
setTodos(todos.filter(t => t.id !== id));    // remove
setTodos(todos.map(t =>                      // update one
  t.id === id ? { ...t, done: true } : t));`, lang: 'jsx',
    trap: 'The three dots copy only one level. For an object inside an object, copy the inner object too.',
    points: [['React compares the reference', 'reference|object\\.is|compar|same|detect|\\bnotice|identity|\\bsee\\b'], ['Same object: no render', 'skip|no render|not render|not (update|notice|see|detect|re-?render|know)|no (update|re-?render)|bail'], ['Make a copy', 'copy|new array|new object|spread|\\bnew\\b|immer|immutab|\\.\\.\\.']],
    src: 'https://react.dev/learn/updating-arrays-in-state',
  },

  {
    id: 'use-effect', level: 1,
    q: 'What is useEffect for? What is the cleanup function?',
    a: 'useEffect connects a component to something outside React, such as a chat server, a timer or a browser API. It runs after React has updated the page. The cleanup function undoes it: it runs before the effect runs again and when the component is removed.',
    pic: { kind: 'time', end: 16,
      rows: [
        { name: 'Render', bars: [[0, 2, 'A', 'now'], [6, 8, 'B', 'now']] },
        { name: 'Effect', bars: [[2, 4, 'join A', 'good'], [10, 12, 'join B', 'good']] },
        { name: 'Cleanup', bars: [[8, 10, 'leave A', 'wait'], [14, 16, 'leave B', 'wait']] },
      ],
      marks: [[6, 'Room changes'], [14, 'Removed']],
      steps: [
        { at: 2, say: 'React renders and updates the page first.' },
        { at: 4, say: 'Then the effect runs: join room A.' },
        { at: 8, say: 'The room changes to B. React renders again.' },
        { at: 12, say: 'Cleanup first: leave A. Then the effect: join B.' },
        { at: 16, say: 'The component is removed. The cleanup leaves room B.' },
      ] },
    code: `useEffect(() => {
  const chat = connect(roomId);
  return () => chat.disconnect(); // cleanup
}, [roomId]);`, lang: 'jsx',
    trap: 'Without a cleanup, old connections, timers and listeners stay alive. That gives memory leaks and double messages.',
    points: [['Connects to something outside React', 'outside|external|server|timer|api|side effect|\\bfetch|subscri|\\bapi\\b|event listener|synchroni[sz]|sync'], ['Runs after the page is updated', 'after|after (every |the |each )?(render|paint|commit|mount)|\\bpaint|before the effect runs again|commit'], ['Cleanup undoes it', 'cleanup|clean up|undo|remov|unsubscri|\\bclear|tear|disconnect']],
    src: 'https://react.dev/reference/react/useEffect',
  },

  // ---------- Level 2: medium ----------

  {
    id: 'effect-dependencies', level: 2,
    q: 'What is the difference between no array, [ ] and [id] in useEffect?',
    a: 'With no array the effect runs after every render. With an empty array it runs only after the first render. With [id] it runs after the first render, and again when id changes.',
    pic: { kind: 'time', end: 11,
      rows: [
        { name: 'no array', bars: [[1, 3, 'runs', 'wait'], [5, 7, 'runs', 'wait'], [9, 11, 'runs', 'wait']] },
        { name: '[ ]', bars: [[1, 3, 'runs', 'good']] },
        { name: '[id]', bars: [[1, 3, 'runs', 'good'], [9, 11, 'runs', 'good']] },
      ],
      marks: [[0, 'First render'], [4, 'name changes'], [8, 'id changes']],
      steps: [
        { at: 3, say: 'After the first render all three effects run.' },
        { at: 7, say: 'Only name changed. The effect with no array runs again.' },
        { at: 11, say: 'id changed. [id] runs again. [ ] never runs again.' },
      ] },
    code: `useEffect(() => { log(name); });         // every render
useEffect(() => { startOnce(); }, []);   // first render
useEffect(() => { load(id); }, [id]);    // when id changes`, lang: 'jsx',
    trap: 'Do not leave a value out of the array to stop the effect. Then the effect works with old values. The lint tool tells you what is missing.',
    points: [['No array: after every render', 'every|each|\\ball\\b|always'], ['Empty array: only the first time', 'first|once|mount|one time|single|initial'], ['[id]: when id changes', 'id change|changes|depend|\\bid\\b.{0,40}(chang|different|updat)|whenever']],
    src: 'https://react.dev/reference/react/useEffect#examples-dependencies',
  },

  {
    id: 'effect-endless-loop', level: 2,
    q: 'An object is in the dependency array. Why does the effect run again and again?',
    a: 'The object is made in the render, so it is new every time. React compares it with Object.is and sees a change. The effect runs, sets state, and this starts the next render with one more new object. I make the object inside the effect, or I use only its id.',
    pic: { kind: 'flow', loop: true,
      boxes: [['Render', 'options = { id } is a new object'], ['React compares', 'New object, so "changed"'], ['Effect runs', 'It loads the data'], ['setData(…)', 'This starts a new render']],
      steps: [
        { at: 0, tone: 'bad', say: 'Each render makes a new object, even with the same content.' },
        { at: 1, say: 'For React two objects are never the same.' },
        { at: 2, say: 'So the effect runs again.' },
        { at: 3, tone: 'bad', say: 'It sets state, React renders, and the circle never ends.' },
      ] },
    code: `// Endless: options is new in every render
const options = { id };
useEffect(() => {
  load(options).then(setData);
}, [options]);

// Fixed: only the id is a dependency
useEffect(() => {
  load({ id }).then(setData);
}, [id]);`, lang: 'jsx',
    trap: 'The same happens with an array or a function made in the render, and with an effect that sets state and has no array at all.',
    points: [['The object is new in every render', 'new|every|recreat|different'], ['React compares the reference', 'compar|object\\.is|reference|\\brefer|\\bmemory|shallow|\\bequal|identity|==='], ['Setting state renders again', '\\bset|render again|re-?render|again|\\bloop'], ['Put it inside, or use only the id', 'inside|id|usememo|outside|primitive|\\bmove']],
    src: 'https://react.dev/reference/react/useEffect#removing-unnecessary-object-dependencies',
  },

  {
    id: 'state-snapshot', level: 2,
    q: 'Why do you see the old value when you log state right after setting it?',
    a: 'State is a snapshot. In one render, count has one fixed value, and setCount does not change it. It asks React for a new render, and only the next render sees the new value.',
    pic: { kind: 'lanes', lanes: ['This render', 'Next render', 'Console'],
      code: `// state: count is 0

function onClick() {
  setCount(count + 1);
  console.log(count);
}`,
      steps: [
        { line: 1, put: [['count is 0'], [], []], say: 'In this render count is 0. It stays 0 until the end.' },
        { line: 4, put: [['count is 0'], ['asked for: 1'], []], say: 'setCount asks for a next render with 1.' },
        { line: 5, put: [['count is 0'], ['asked for: 1'], ['!prints 0']], say: 'The log is still in this render, so it prints 0.' },
        { line: 1, put: [['count is still 0'], ['+count is 1'], ['!prints 0']], say: 'Only the next render has the new value, 1.' },
      ] },
    code: `const next = count + 1;
setCount(next);
console.log(next); // use your own variable`, lang: 'jsx',
    trap: 'Do not say only "setState is asynchronous". Waiting with await does not help. The value in this render never changes. It is a constant.',
    points: [['State is fixed in one render', 'snapshot|fixed|constant|\\bsame\\b|closure|captur|this render|that render|current render'], ['set asks for a new render', 'ask|new render|schedule|request|async|schedul|later|queue|batch|re-?render'], ['The next render sees the new value', 'next|after (the )?(render|re-?render)|useeffect|later|new render|re-?render|next']],
    src: 'https://react.dev/learn/state-as-a-snapshot',
  },

  {
    id: 'updater-function', level: 2,
    q: 'Why does setCount(count + 1) three times add only 1?',
    a: 'In one render count is always the same number, so I set the same result three times. An updater function, c => c + 1, goes into a queue, and each one gets the result of the one before. So three updaters add 3.',
    pic: { kind: 'lanes', lanes: ['set(count + 1)', 'set(c => c + 1)'],
      steps: [
        { put: [['1st: 0 + 1 = 1'], ['1st: 0 + 1 is 1']], say: 'count is 0. The first call gives 1 in both cases.' },
        { put: [['1st: 0 + 1 = 1', '2nd: 0 + 1 = 1'], ['1st: 0 + 1 is 1', '2nd: 1 + 1 is 2']], say: 'Left: count is still 0. Right: c is the last result.' },
        { put: [['1st: 0 + 1 = 1', '2nd: 0 + 1 = 1', '3rd: 0 + 1 = 1'], ['1st: 0 + 1 is 1', '2nd: 1 + 1 is 2', '3rd: 2 + 1 is 3']], say: 'The third call works in the same way.' },
        { put: [['1st: 0 + 1 = 1', '2nd: 0 + 1 = 1', '3rd: 0 + 1 = 1', '!result: 1'], ['1st: 0 + 1 is 1', '2nd: 1 + 1 is 2', '3rd: 2 + 1 is 3', '+result: 3']], say: 'The value gives 1. The updater function gives 3.' },
      ] },
    code: `function addThree() {
  setCount(c => c + 1);
  setCount(c => c + 1);
  setCount(c => c + 1);
}`, lang: 'jsx',
    trap: 'Use an updater when the new value depends on the old one and more updates can happen, for example in a timer or after await.',
    points: [['count is the same in one render', 'same|snapshot|fixed|closure|\\bstale|\\ball three'], ['An updater gets the latest result', 'before|latest|previous|queue|\\bprev|=>|newest|pending|\\blast'], ['Three updaters add 3', '3|three|\\bthree|queue']],
    src: 'https://react.dev/learn/queueing-a-series-of-state-updates',
  },

  {
    id: 'batching', level: 2,
    q: 'What is batching, and what changed in React 18?',
    a: 'Batching means that React collects several state updates and renders only once. Before React 18 this worked only inside React event handlers. Since React 18, with createRoot, it also works after await, in timers and in browser events.',
    pic: { kind: 'time', end: 9,
      rows: [
        { name: 'React 17', bars: [[0, 1, 'set', 'now'], [1, 3, 'render', 'bad'], [3, 4, 'set', 'now'], [4, 6, 'render', 'bad'], [6, 7, 'set', 'now'], [7, 9, 'render', 'bad']] },
        { name: 'React 18+', bars: [[0, 1, 'set', 'now'], [1, 2, 'set', 'now'], [2, 3, 'set', 'now'], [3, 5, 'render', 'good']] },
      ],
      steps: [
        { at: 1, say: 'A request has finished. Now three set calls follow.' },
        { at: 3, say: 'React 17 renders after the first one. React 18 collects.' },
        { at: 5, say: 'React 18 and later render once for all three.' },
        { at: 9, say: 'Three renders before, one render now.' },
      ] },
    code: `async function onSave() {
  await send(form);
  setSaved(true);
  setError(null);
  setCount(c => c + 1);
  // React renders once, after all three
}`, lang: 'jsx',
    trap: 'If you must read the updated page at once, flushSync from react-dom forces a render. It is slow, so use it very rarely.',
    points: [['Several updates, one render', 'once|one render|single|\\bgroup|together|combin|multiple|fewer'], ['Before 18: only React event handlers', 'before|event handler|\\b17\\b|only (in|inside|within)|not in|outside'], ['Now also after await and in timers', 'await|timer|promise|automatic|everywhere|\\bfetch|settimeout|asynchron|anywhere']],
    src: 'https://react.dev/blog/2022/03/29/react-v18',
  },

  {
    id: 'render-and-commit', level: 2,
    q: 'What happens in the render phase and in the commit phase?',
    a: 'In the render phase React calls my components and finds what changed. It does not touch the page. In the commit phase it makes these changes in the DOM. After that the browser paints, and normally useEffect runs last.',
    pic: { kind: 'flow',
      boxes: [['Trigger', 'First load, or a set call'], ['Render', 'React calls your components'], ['Commit', 'React changes the DOM'], ['Paint', 'The browser draws the page'], ['Effects', 'useEffect runs']],
      steps: [
        { at: 0, say: 'A set call asks for a new render.' },
        { at: 1, say: 'Render: only calculation. The page has not changed yet.' },
        { at: 2, say: 'Commit: React makes the few changes in the DOM.' },
        { at: 3, say: 'The browser draws the new page.' },
        { at: 4, tone: 'good', say: 'Render calculates, commit changes the page, effects come last.' },
      ] },
    trap: '"Render" does not mean "draw on the screen". A component can render and nothing in the page changes, because the result is the same.',
    points: [['Render calls the components', 'call|calculat|find|virtual|\\bcompar|\\bjsx\\b|\\bdiff'], ['Render does not touch the page', 'not touch|no change|pure|does not (change|update|touch)|no dom|interrupt|side effect|without (chang|touch)|\\bpure|abandon|paus'], ['Commit changes the DOM', 'commit|real dom|appl(y|ies)|mutat'], ['Effects run after that', 'effect|after']],
    src: 'https://react.dev/learn/render-and-commit',
  },

  {
    id: 'when-rerender', level: 2,
    q: 'When does a component render again?',
    a: 'A component renders again when its own state changes, when its parent renders, or when a context that it reads changes. By default all children render too, even if their props are the same. memo can skip a child with the same props.',
    pic: { kind: 'widget', name: 'rerender' },
    trap: 'Many people say "when its props change". That is not exact. A child renders because its parent rendered, also with the same props.',
    points: [['Its own state changes', 'state|\\bset'], ['Its parent renders', 'parent|children'], ['A context changes', 'context'], ['memo can skip it', 'memo|skip']],
    src: 'https://react.dev/learn/render-and-commit#step-2-react-renders-your-components',
  },

  {
    id: 'key-index', level: 2,
    q: 'Why is the array index a bad key?',
    a: 'The index is the position, not the item. When I delete or add a row at the top, every position moves, and React gives the old state to the wrong row. The index is fine only when the list never changes its order or length.',
    pic: { kind: 'lanes', lanes: ['Your rows', 'Key = index', 'Key = id'],
      steps: [
        { put: [['Asha, note: sick', 'Bina, note: here'], [], []], say: 'Two rows. You typed a note in each input.' },
        { put: [['Asha (you delete this)', 'Bina, note: here'], ['Bina is now key 0'], []], say: 'Delete Asha. With the index, Bina becomes key 0.' },
        { put: [['Asha (you delete this)', 'Bina, note: here'], ['!Bina gets: sick'], []], say: 'React keeps the input of key 0. It is the wrong note.' },
        { put: [['Asha (you delete this)', 'Bina, note: here'], ['!Bina gets: sick'], ['+Bina keeps: here']], say: 'With the id as key, Bina keeps her own note.' },
      ] },
    code: `// Risky: the key follows the position
rows.map((row, i) => <Row key={i} row={row} />)

// Safe: the key follows the item
rows.map(row => <Row key={row.id} row={row} />)`, lang: 'jsx',
    trap: 'If you give no key, React uses the index by itself and shows a warning. So key={index} only hides the warning.',
    points: [['The index is the position', 'position|\\border|place|\\btied'], ['Delete or add moves the keys', 'delete|add|move|insert|sort|remov|reorder|filter|\\bshift|new item'], ['State goes to the wrong row', 'wrong|state|\\bbug|\\bmix|incorrect|mismatch']],
    src: 'https://react.dev/learn/rendering-lists#why-does-react-need-keys',
  },

  {
    id: 'key-reset', level: 2,
    q: 'How do you reset the state of a component when the user changes?',
    a: 'I give the component a key, for example key={userId}. A new key tells React that this is a different component. React removes the old one and makes a new one with fresh state. I do not need an effect for it.',
    pic: { kind: 'tree', tree: 'Chat(Contacts,Editor)',
      steps: [
        { now: ['Editor'], tag: { Contacts: 'Asha', Editor: 'draft: Hi Asha' }, say: 'You write a draft to Asha.' },
        { now: ['Contacts'], bad: ['Editor'], tag: { Contacts: 'Bibek', Editor: 'draft: Hi Asha' }, say: 'You choose Bibek. The old draft is still there.' },
        { now: ['Editor'], tag: { Contacts: 'Bibek', Editor: 'key = person' }, say: 'Now give the editor the person as its key.' },
        { good: ['Editor'], tag: { Contacts: 'Bibek', Editor: 'new key: empty draft' }, say: 'New key, new editor, empty draft.' },
      ] },
    code: `<Editor key={person.id} person={person} />`, lang: 'jsx',
    trap: 'Many people write an effect that clears the state when the prop changes. Then the old state is shown for a moment. The key is shorter and right at once.',
    points: [['Give it a key', 'key'], ['A new key is a new component', 'different|new one|new component|remount|unmount|destroy|recreat|new instance|\\bfresh|throw'], ['The state starts again', 'fresh|reset|again|initial|\\bclean|\\bempty|start|\\bclear|discard']],
    src: 'https://react.dev/learn/preserving-and-resetting-state#option-2-resetting-state-with-a-key',
  },

  {
    id: 'use-ref', level: 2,
    q: 'What is useRef, and how is it different from state?',
    a: 'useRef gives me a box, ref.current, that stays the same between renders. Changing it does not render again. I use it for a DOM node, for example to set the focus, or for a value that the screen does not show, such as a timer id.',
    pic: { kind: 'compare', heads: ['useState', 'useRef', 'let'],
      rows: [['Stays after a render', 'yes', 'yes', 'no'], ['A change renders again', 'yes', 'no', 'no'], ['Can hold a DOM node', 'not for this', 'yes', 'no'], ['Use it for', 'what you see', 'timer id, DOM node', 'this render only']],
      say: ['State and refs are remembered. A normal variable is not.', 'Only state updates the screen.', 'React puts the DOM node into ref.current for you.', 'Shown on the screen: state. Not shown: ref.'] },
    code: `function Search() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>
        Search
      </button>
    </>
  );
}`, lang: 'jsx',
    trap: 'Do not read or write ref.current while the component renders. Do it in an event handler or in an effect.',
    points: [['Stays the same between renders', 'between|stays|keep|persist|surviv|preserv|remember|mutable|\\bcurrent\\b'], ['A change does not render', 'not render|no render|without|(does|do) not (cause|trigger|re-?render|start|lead|schedule)|no re-?render|without (causing|trigger)'], ['For DOM nodes or hidden values', 'dom|focus|timer|\\belement|interval|previous|scroll']],
    src: 'https://react.dev/learn/referencing-values-with-refs',
  },

  {
    id: 'memo', level: 2,
    q: 'What does memo do, and why does it sometimes not work?',
    a: 'memo lets React skip a component when its parent renders and its props are the same. React compares each prop with Object.is. A function or an object made in the render is new each time, so memo does not help until I keep it with useCallback or useMemo.',
    pic: { kind: 'tree', tree: 'Page(Counter,Chart(Bar,Line))',
      steps: [
        { now: ['Page', 'Counter'], bad: ['Chart', 'Bar', 'Line'], tag: { Page: 'state changes' }, say: 'State in Page changes. Everything below renders, also the slow Chart.' },
        { now: ['Page', 'Counter'], off: ['Chart', 'Bar', 'Line'], tag: { Chart: 'memo, same props' }, say: 'With memo and the same props, React skips Chart.' },
        { now: ['Page', 'Counter'], bad: ['Chart', 'Bar', 'Line'], tag: { Chart: 'new function as prop' }, say: 'A new function in every render breaks memo.' },
        { now: ['Page', 'Counter'], off: ['Chart', 'Bar', 'Line'], tag: { Page: 'useCallback', Chart: 'memo, same function' }, say: 'useCallback keeps the same function. Chart is skipped again.' },
      ] },
    code: `const Chart = memo(function Chart({ data, onPick }) {
  return <SlowDrawing data={data} onPick={onPick} />;
});

function Page({ data }) {
  const [count, setCount] = useState(0);
  const onPick = useCallback(id => console.log(id), []);
  return <Chart data={data} onPick={onPick} />;
}`, lang: 'jsx',
    trap: 'With the React Compiler you normally do not write memo at all. The compiler does the same at build time, also for functions and objects.',
    points: [['Skips a child with the same props', 'skip|same|avoid|prevent|unnecessary|unchanged|not changed|bail'], ['Compares each prop', 'compar|object\\.is|shallow|\\bequal|\\brefer|if (its |the )?props (are|have)|props have not changed|props did not|not changed'], ['A new function or object breaks it', 'new|function|object|\\barray|\\binline|\\brefer'], ['useCallback or useMemo helps', 'usecallback|usememo|stable']],
    src: 'https://react.dev/reference/react/memo',
  },

  {
    id: 'usememo-vs-usecallback', level: 2,
    q: 'What is the difference between useMemo, useCallback and memo?',
    a: 'useMemo keeps the result of a calculation. useCallback keeps the function itself. memo skips a whole component when its props are the same. They only make things faster, so the code must also work without them.',
    pic: { kind: 'compare', heads: ['useMemo', 'useCallback', 'memo'],
      rows: [['It keeps', 'a result', 'a function', 'a component'], ['You write it', 'inside', 'inside', 'around'], ['New work when', 'its array changes', 'its array changes', 'props change'], ['Use it for', 'slow work', 'a handler for memo', 'a slow child']],
      say: ['A result, a function, a component. This is the difference.', 'Two are hooks inside a component. memo goes around it.', 'Each one works again only when its input changes.', 'useCallback alone helps little. It works together with memo.'] },
    code: `const sorted = useMemo(() => sortRows(rows), [rows]);
const onBuy = useCallback(id => buy(id), []);
const Row = memo(function Row({ item, onBuy }) { … });

// These two are the same
useCallback(fn, deps);
useMemo(() => fn, deps);`, lang: 'jsx',
    trap: 'The old advice "use them everywhere" is out of date. The React Compiler, stable since October 2025, adds this for you. Write them by hand only where you need exact control.',
    points: [['useMemo keeps a result', 'result|value|calculat|comput'], ['useCallback keeps a function', 'function'], ['memo skips a component', 'component|\\bwrap|re-?render'], ['Only for speed', 'faster|speed|performance|optimi|expensive|\\bheavy|only when needed|\\bcost|measur|profil|skips?']],
    src: 'https://react.dev/reference/react/useCallback#how-is-usecallback-related-to-usememo',
  },

  {
    id: 'context', level: 2,
    q: 'What is prop drilling, and how does context help?',
    a: 'Prop drilling means passing a prop through components that do not need it. With context, a component at the top provides a value, and any component below reads it with useContext. It fits the theme, the language or the current user.',
    pic: { kind: 'tree', tree: 'App(Main(Toolbar(Avatar),Posts))',
      steps: [
        { now: ['App'], wait: ['Avatar'], tag: { App: 'has the user', Avatar: 'needs the user' }, say: 'App has the user. Avatar, far below, needs it.' },
        { now: ['App'], bad: ['Main', 'Toolbar'], good: ['Avatar'], tag: { Main: 'user', Toolbar: 'user', Avatar: 'user' }, say: 'Prop drilling: Main and Toolbar carry a value they do not use.' },
        { now: ['App'], tag: { App: 'provides the user', Main: '', Toolbar: '', Avatar: '' }, say: 'Context: App provides the value one time.' },
        { now: ['App'], good: ['Avatar'], off: ['Main', 'Toolbar', 'Posts'], tag: { Avatar: 'useContext' }, say: 'Avatar reads it directly. The parts between do nothing.' },
      ] },
    code: `const UserContext = createContext(null);

function App() {
  const [user] = useState({ name: 'Asha' });
  return <UserContext value={user}><Main /></UserContext>;
}

function Avatar() {
  const user = useContext(UserContext);
  return <b>{user.name}</b>;
}`, lang: 'jsx',
    trap: 'Before React 19 you wrote <UserContext.Provider value={user}>. Old code still has it. Also try children first: often no context is needed.',
    points: [['Prop drilling: passing through parts that do not need it', 'through|do not need|drilling|many (level|component|layer)|level|intermediate|middle|every layer'], ['The top provides the value', 'provide|top|\\bwrap|\\bglobal'], ['Any component below reads it', 'read|below|usecontext|any (component|child|descendant)|directly|access|consum|descend']],
    src: 'https://react.dev/learn/passing-data-deeply-with-context',
  },

  {
    id: 'context-outside-provider', level: 2,
    q: 'What happens if you use a context outside its provider?',
    a: 'There is no error at that place. The component gets the default value from createContext, and this is often null. Then the code fails later, when it reads a property of null. So I read the context in a custom hook that throws a clear error when the provider is missing.',
    pic: { kind: 'tree', tree: 'App(UserContext(Profile),Banner)',
      steps: [
        { now: ['UserContext'], tag: { UserContext: 'value: Asha' }, say: 'The provider gives a value to everything below it.' },
        { good: ['Profile'], now: ['UserContext'], tag: { Profile: 'gets Asha' }, say: 'Profile is inside. It gets Asha.' },
        { bad: ['Banner'], tag: { Banner: 'gets the default: null' }, say: 'Banner is outside. It gets the default value, here null.' },
        { good: ['Profile'], bad: ['Banner'], tag: { Banner: 'null.name: error' }, say: 'Inside: the value. Outside: only the default, so user.name fails.' },
      ] },
    code: `const UserContext = createContext(null);

function useUser() {
  const user = useContext(UserContext);
  if (user === null) {
    throw new Error('useUser needs a UserContext above it');
  }
  return user;
}`, lang: 'jsx',
    trap: 'The default value is used only when there is no provider at all. <UserContext value={undefined}> gives undefined, not the default.',
    points: [['You get the default value', 'default|createcontext|initial'], ['It is often null, and the code fails later', 'null|fail|error|undefined|\\bcrash|\\bbug|\\bbreak|silent'], ['A custom hook can give a clear error', 'hook|throw|clear|own hook|\\bcheck|guard|explicit']],
    src: 'https://react.dev/reference/react/useContext#specifying-a-fallback-default-value',
  },

  {
    id: 'use-reducer', level: 2,
    q: 'When do you use useReducer instead of useState?',
    a: 'I use useReducer when one state changes in many different ways, for example a cart. The component sends an action that says what happened. One pure function, the reducer, returns the next state. All the rules are in one place and are easy to test.',
    pic: { kind: 'compare', heads: ['useState', 'useReducer'],
      rows: [['Good for', 'one simple value', 'many kinds of changes'], ['Example', 'menu open or closed', 'cart: add, remove, clear'], ['A click calls', '`setOpen(true)`', "`dispatch({ type: 'add' })`"], ['The rules are in', 'each click handler', 'one reducer function'], ['Test the rules', 'with the component', 'alone, without React']],
      say: ['Simple value: useState. Many kinds of changes: useReducer.', 'A cart changes in many ways. A menu is only open or closed.', 'dispatch only says what happened.', 'The reducer gets the old state and the action, and returns the next state.', 'The reducer is a pure function, so a test is easy.'] },
    code: `function cartReducer(cart, action) {
  switch (action.type) {
    case 'add': return [...cart, action.item];
    case 'clear': return [];
    default: throw new Error('Unknown: ' + action.type);
  }
}

function Cart() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const add = () => dispatch({ type: 'add', item: 'tea' });
  return <button onClick={add}>Items: {cart.length}</button>;
}`, lang: 'jsx',
    trap: 'A reducer must be pure: no fetch, no timer, no change of the old state. It only calculates and returns the next state.',
    points: [['Many kinds of changes', 'many|complex|different ways|complicated|multiple|several|related|depends on the (previous|old)|\\btransitions?'], ['An action says what happened', 'action|dispatch|\\btype\\b|\\bevents?\\b'], ['A pure function returns the next state', 'pure|reducer|next state|one (place|function)|central|\\btest|\\bswitch|predictab']],
    src: 'https://react.dev/reference/react/useReducer',
  },

  {
    id: 'custom-hooks', level: 2,
    q: 'What is a custom hook? Do two components that use it share state?',
    a: 'A custom hook is a function that starts with use and calls other hooks. It shares logic, not state. Each component that calls it gets its own state. To share the state itself, I lift it up or use context.',
    pic: { kind: 'tree', tree: 'App(Menu,Dialog)',
      steps: [
        { wait: ['Menu', 'Dialog'], tag: { Menu: 'open or closed?', Dialog: 'open or closed?' }, say: 'Both need the same logic: open, close, toggle.' },
        { now: ['Menu', 'Dialog'], tag: { Menu: 'useToggle()', Dialog: 'useToggle()' }, say: 'Put it in one custom hook. Both call it.' },
        { now: ['Menu'], tag: { Menu: 'useToggle(): open', Dialog: 'useToggle(): closed' }, say: 'You open the menu. The dialog stays closed.' },
        { good: ['Menu', 'Dialog'], tag: { Menu: 'useToggle(): open', Dialog: 'useToggle(): closed' }, say: 'Same hook, same logic. But each component has its own state.' },
      ] },
    code: `function useToggle(first = false) {
  const [on, setOn] = useState(first);
  const toggle = () => setOn(v => !v);
  return [on, toggle];
}

function Menu() {
  const [open, toggle] = useToggle();
  return <button onClick={toggle}>{open ? 'Close' : 'Open'}</button>;
}`, lang: 'jsx',
    trap: 'The name must start with use. Then the lint tool checks the rules of hooks in it. A function that calls no hook should not start with use.',
    points: [['A function that starts with use', 'function|use |\\breus'], ['It calls other hooks', 'hook'], ['It shares logic, not state', 'logic|own state|not state|not share|separate|independent|its own|isolat']],
    src: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
  },

  {
    id: 'rules-of-hooks', level: 2,
    q: 'Why can you not call a hook inside an if or a loop?',
    a: 'React does not know the names of my hooks. It knows them only by the order of the calls, so the order must be the same in every render. Inside an if or a loop the order can change, and a hook gets the state of another one.',
    pic: { kind: 'lanes', lanes: ['React memory', 'First render', 'Next render'],
      code: `if (loggedIn) {
  const [name] = useState('Asha');
}
const [age] = useState(30);`,
      steps: [
        { line: [2, 4], put: [['place 1: Asha', 'place 2: 30'], ['1st call: name', '2nd call: age'], []], say: 'React keeps the values by order, not by name.' },
        { line: 1, put: [['place 1: Asha', 'place 2: 30'], ['1st call: name', '2nd call: age'], ['name is skipped']], say: 'Next render: loggedIn is false, so name is skipped.' },
        { line: 4, put: [['place 1: Asha', 'place 2: 30'], ['1st call: name', '2nd call: age'], ['1st call is now: age']], say: 'Now age is the first call.' },
        { line: 4, put: [['place 1: Asha', 'place 2: 30'], ['1st call: name', '2nd call: age'], ['!age reads: Asha']], say: 'It reads place 1. Wrong value. So never change the order.' },
      ] },
    code: `// Wrong
if (open) { useEffect(() => { … }); }

// Right: the hook is always called, the if is inside
useEffect(() => {
  if (!open) return;
  …
}, [open]);`, lang: 'jsx',
    trap: 'An early return above a hook is the same mistake. React then stops with "Rendered fewer hooks than expected". Only the use function may stand inside an if.',
    points: [['React uses the order of the calls', 'order|\\bindex|\\blist\\b|position|sequence'], ['The order must be the same each time', 'same|every render|always|consisten|top level|every time|not change|identical|(can|could|would) (change|shift|differ)|stable'], ['An if or loop can change it', 'if|loop|condition|\\bskip|\\bmix|wrong|mismatch|\\bbreak|\\bshift|desync']],
    src: 'https://react.dev/reference/rules/rules-of-hooks',
  },

  {
    id: 'fetch-race', level: 2,
    q: 'How do you load data in an effect? What if an old answer arrives late?',
    a: 'I start the request in the effect and save the answer in state. If the id changes quickly, a slow old answer can arrive last and replace the new one. This is a race condition. In the cleanup I set an ignore flag, or I abort the request.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Request: Asha', bars: [[0, 8, 'slow', 'wait']] },
        { name: 'Request: Bina', bars: [[2, 5, 'quick', 'now']] },
        { name: 'No cleanup', bars: [[5, 8, 'Bina', 'good'], [8, 10, 'Asha', 'bad']] },
        { name: 'With cleanup', bars: [[5, 10, 'Bina', 'good']] },
      ],
      marks: [[2, 'Click Bina']],
      steps: [
        { at: 2, say: 'You open Asha, then quickly click Bina.' },
        { at: 5, say: 'The answer for Bina arrives first. Good.' },
        { at: 8, say: 'Now the slow, old answer for Asha arrives too.' },
        { at: 10, say: 'No cleanup: wrong person. With cleanup: old answer ignored.' },
      ] },
    code: `useEffect(() => {
  let ignore = false;
  setUser(null);
  fetch('/api/users/' + id)
    .then(res => res.json())
    .then(data => {
      if (!ignore) setUser(data);
    });
  return () => { ignore = true; };
}, [id]);`, lang: 'jsx',
    trap: 'fetch does not fail for 404 or 500. Check res.ok. In real projects use a framework or TanStack Query, because an effect has no cache.',
    points: [['Request in the effect, answer in state', 'effect|state|\\bfetch|useeffect|\\bset\\w+'], ['An old answer can arrive last', 'old|slow|last|order|\\brace|newer|overwrit|\\bstale|out of order|\\blate'], ['Ignore or abort in the cleanup', 'ignore|abort|cleanup|\\bflag|cancel|controller|unmount|react query|tanstack|clean']],
    src: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects',
  },

  {
    id: 'no-effect-needed', level: 2,
    q: 'When do you not need an effect?',
    a: 'I do not need an effect to calculate a value from props or state. I calculate it while rendering. I also do not need one for something the user did: that code goes in the event handler. Effects are only for systems outside React.',
    pic: { kind: 'time', end: 8,
      rows: [
        { name: 'With an effect', bars: [[0, 3, 'old total', 'bad'], [3, 5, 'effect', 'wait'], [5, 8, 'new total', 'now']] },
        { name: 'In the render', bars: [[0, 3, 'new total', 'good']] },
      ],
      marks: [[0, 'Quantity changes']],
      steps: [
        { at: 3, say: 'The effect version first renders the old total.' },
        { at: 5, say: 'Then the effect runs and sets the total.' },
        { at: 8, say: 'Two renders with an effect. One render without it.' },
      ] },
    code: `// Not needed
const [total, setTotal] = useState(0);
useEffect(() => {
  setTotal(price * quantity);
}, [price, quantity]);

// Better: calculate it in the render
const total = price * quantity;`, lang: 'jsx',
    trap: 'Is the calculation slow? Then useMemo is right, not useEffect. useMemo works during the render and gives you the value. useEffect works after it.',
    points: [['Calculate values while rendering', 'calculat|render|deriv|comput|usememo|transform|filter'], ['User actions go in event handlers', 'event|handler|\\bclick|submit|user action|interaction'], ['Effects are for outside systems', 'outside|external|sync|\\bapi\\b|\\bbrowser|subscri|network|for things caused|only (for|when|use)']],
    src: 'https://react.dev/learn/you-might-not-need-an-effect',
  },

  {
    id: 'strict-mode', level: 2,
    q: 'What does Strict Mode do? Why does my effect run twice in development?',
    a: 'Strict Mode does this on purpose, and only in development. It runs the effect, the cleanup and the effect again, so I notice a missing cleanup. It also calls the component twice to find code that is not pure. In production everything runs once.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Dev mode', bars: [[0, 2, 'render', 'now'], [2, 4, 'render', 'now'], [4, 6, 'effect', 'now'], [6, 8, 'cleanup', 'wait'], [8, 10, 'effect', 'good']] },
        { name: 'Production', bars: [[0, 2, 'render', 'now'], [2, 4, 'effect', 'good']] },
      ],
      steps: [
        { at: 4, say: 'Development: React calls the component twice, to test it.' },
        { at: 6, say: 'The effect runs.' },
        { at: 8, say: 'Then the cleanup runs, as if you left the page.' },
        { at: 10, say: 'The effect runs again. Production does everything once.' },
      ] },
    code: `createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);`, lang: 'jsx',
    trap: 'Pure means: same props and state, same result, and no change outside. Do not switch Strict Mode off and do not block the second run. Write the cleanup.',
    points: [['Strict Mode does it on purpose', 'strict|purpose|mount|intentional|deliberate'], ['Only in development', 'development|dev|production|local'], ['It finds a missing cleanup', 'cleanup|clean up|\\bclean|\\bleak|unsub|resilien'], ['It finds code that is not pure', 'pure|twice|impure|side effect|two times|double']],
    src: 'https://react.dev/reference/react/StrictMode',
  },

  {
    id: 'effect-set-count', level: 2,
    q: 'An effect with [ ] calls setCount(count + 1). What does the page show?',
    a: 'It shows 1. The effect runs once after the first render, where count is 0, so it sets 1. In Strict Mode the effect runs twice in development, but both runs see the same 0, so the page still shows 1. With an updater function it would show 2 there.',
    pic: { kind: 'lanes', lanes: ['The effect sees', 'It sets', 'Page'],
      code: `// state: count is 0
useEffect(() => {
  setCount(count + 1);
}, []);`,
      steps: [
        { line: 1, put: [[], [], ['shows 0']], say: 'First render: the page starts with 0.' },
        { line: 3, put: [['count is 0'], ['0 + 1'], ['+shows 1']], say: 'The effect runs once and sets 1.' },
        { line: 3, put: [['count is 0', 'Strict: still 0'], ['0 + 1', '0 + 1 again'], ['+shows 1', '+still 1']], say: 'Strict Mode runs it twice, but count is 0 both times.' },
        { line: 3, put: [['count is 0', 'Strict: still 0', 'updater: real value'], ['0 + 1', '0 + 1 again', 'c + 1, twice'], ['+shows 1', '+still 1', '!shows 2']], say: 'The answer is 1. Only an updater gives 2 in Strict Mode.' },
      ] },
    code: `function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1); // 1, also in Strict Mode
    // setCount(c => c + 1); 2 in Strict Mode, 1 in production
  }, []);

  return <p>{count}</p>;
}`, lang: 'jsx',
    trap: 'The linter asks for count in the array. If you only add it, every change starts the effect again and it never stops. Start with useState(1) instead.',
    points: [['It shows 1', 'shows 1|\\b1\\b|\\bone\\b'], ['The effect runs once after the first render', 'once|first render|\\bmount|only (at|on|one)|\\bfirst|one time|initial'], ['Both Strict Mode runs see 0', 'same 0|both|closure|same (count|value|render)|0 \\+ 1|count (is|was|as|starts at) (0|zero)|captur|stale'], ['An updater would give 2', 'updater|functional|\\bprev|would (be|show|give|make it) (2|two)|\\b2\\b']],
    src: 'https://react.dev/reference/react/StrictMode',
  },

  {
    id: 'use-layout-effect', level: 2,
    q: 'What is the difference between useEffect and useLayoutEffect?',
    a: 'Both run after React changes the DOM. useLayoutEffect runs before the browser paints, so I can measure an element and move it without a flicker. useEffect normally runs after the paint and does not hold it up, so it is my normal choice.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Effect', bars: [[0, 2, 'DOM', 'now'], [2, 5, 'wrong place', 'bad'], [5, 7, 'effect', 'now'], [7, 10, 'right place', 'good']] },
        { name: 'Layout effect', bars: [[0, 2, 'DOM', 'now'], [2, 4, 'effect', 'now'], [4, 10, 'right place', 'good']] },
      ],
      steps: [
        { at: 2, say: 'React puts a tooltip in the DOM. Nothing is painted yet.' },
        { at: 5, say: 'useEffect: the browser paints first. You see the wrong place.' },
        { at: 7, say: 'Then the effect measures and moves the tooltip.' },
        { at: 10, say: 'useLayoutEffect works before the paint, so nothing jumps.' },
      ] },
    code: `const ref = useRef(null);
const [height, setHeight] = useState(0);

useLayoutEffect(() => {
  setHeight(ref.current.getBoundingClientRect().height);
}, []);`, lang: 'jsx',
    trap: 'useLayoutEffect holds up the paint, so slow code in it makes the page slow. Neither of them runs on the server.',
    points: [['useLayoutEffect: before the paint', 'before|synchron|block'], ['useEffect: normally after the paint', 'after|asynchron|later|shown|visible|\\bpaint|non.?block'], ['Use it to measure, without a flicker', 'measure|flicker|position|\\bsize|\\bheight|tooltip|scroll|\\bjump|blink|layout']],
    src: 'https://react.dev/reference/react/useLayoutEffect',
  },

  {
    id: 'react-error-boundary', level: 2,
    q: 'What is an error boundary?',
    a: 'An error boundary catches an error that happens while its children render, and shows a message in their place. Without one, React removes the whole page. It must be a class component, so many teams use the react-error-boundary package.',
    pic: { kind: 'tree', tree: 'App(Menu,ErrorBoundary(Chart),Footer)',
      steps: [
        { bad: ['Chart'], tag: { Chart: 'throws an error' }, say: 'Chart fails while it renders.' },
        { off: ['Menu', 'ErrorBoundary', 'Footer'], bad: ['App', 'Chart'], tag: { App: 'empty page', ErrorBoundary: 'if this is missing' }, say: 'Without a boundary React removes everything. The user sees nothing.' },
        { now: ['ErrorBoundary'], bad: ['Chart'], tag: { App: '', ErrorBoundary: 'catches it' }, say: 'With a boundary the error stops at the closest one above.' },
        { good: ['App', 'Menu', 'Footer', 'ErrorBoundary'], off: ['Chart'], tag: { ErrorBoundary: 'shows: Try again', Chart: '' }, say: 'Only this part shows a message. The rest still works.' },
      ] },
    code: `class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    report(error, info.componentStack);
  }
  render() {
    return this.state.failed
      ? this.props.fallback : this.props.children;
  }
}`, lang: 'jsx',
    trap: 'It does not catch errors in event handlers, in timers or on the server. Use try and catch there. Errors inside startTransition from useTransition are caught.',
    points: [['Catches errors while rendering', 'catch|render'], ['Shows a message in their place', 'message|fallback|place|fallback|\\binstead|friendly'], ['The rest of the page is saved', 'whole page|rest|not (crash|break|take)|\\bother|\\bstill|instead of (a )?(blank|white|crash|the whole)|blank|isolat|unmount|contain|blast'], ['It is a class component', 'class|componentdidcatch|getderived|react-error-boundary|librar']],
    src: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
  },

  {
    id: 'react-portal', level: 2,
    q: 'What is a portal, and when do you need it?',
    a: 'A portal puts a child in another place in the DOM, often in body, but it stays in the same place in the React tree. I use it for dialogs, menus and tooltips, so a parent with overflow: hidden does not cut them.',
    pic: { kind: 'live',
      html: '<div class="area page"><div class="card">Card with overflow: hidden<div class="menu in">Edit<br>Copy<br>Delete</div></div><div class="menu out">Edit<br>Copy<br>Delete</div></div>',
      css: '.page{position:relative;height:186px;padding:14px;box-sizing:border-box}.card{position:relative;width:230px;max-width:100%;height:84px;overflow:hidden;padding:10px 12px;box-sizing:border-box;border-radius:8px;background:var(--live-box,#d5dde1);color:var(--live-box-ink,#111)}.menu{position:absolute;width:120px;padding:8px 12px;box-sizing:border-box;line-height:1.6;background:var(--live-paper,#fff);color:var(--live-ink,#111);border:3px solid var(--live-hot,#1d5fd1);border-radius:8px}.in{left:90px;top:42px}.out{left:104px;top:56px}',
      options: [
        { name: 'No menu', css: '.menu{display:none}', say: 'This card hides everything that is outside its edge.' },
        { name: 'Menu in the card', css: '.out{display:none}', say: 'The menu is a child of the card, so it is cut.' },
        { name: 'Menu in a portal', css: '.in{display:none}', say: 'With a portal the menu is outside the card. Nothing is cut.' },
      ] },
    code: `import { createPortal } from 'react-dom';

function Menu({ children }) {
  return createPortal(
    <div className="menu">{children}</div>,
    document.body
  );
}`, lang: 'jsx',
    trap: 'Events still bubble to the React parent, not to the DOM parent. For a modal, also know the dialog element: showModal() puts it above everything without a portal.',
    points: [['Another place in the DOM', 'dom|body|place|outside|different|elsewhere|\\bnode'], ['The same place in the React tree', 'react tree|same place|parent|bubbl|context|\\bchild|props|hierarchy|still'], ['For dialogs, menus, tooltips', 'dialog|modal|menu|tooltip|\\bpopup|overflow|z-index|\\btoast|dropdown|popover']],
    src: 'https://react.dev/reference/react-dom/createPortal',
  },

  {
    id: 'ref-as-prop', level: 2,
    q: 'How do you pass a ref to your own component? What about forwardRef?',
    a: 'Since React 19, ref is a normal prop. My component takes ref from its props and puts it on the input. Before React 19 I had to wrap the component in forwardRef. That still works, but new code does not need it.',
    pic: { kind: 'tree', tree: 'Form(TextField(input),Button)',
      steps: [
        { now: ['Form'], tag: { Form: 'useRef()' }, say: 'Form wants to focus an input inside its child.' },
        { now: ['Form', 'TextField'], tag: { Form: 'ref={inputRef}', TextField: '{ label, ref }' }, say: 'It gives ref to TextField, like any other prop.' },
        { now: ['TextField', 'input'], tag: { TextField: 'gives ref on', input: 'ref={ref}' }, say: 'TextField puts the ref on the real input.' },
        { good: ['Form', 'input'], tag: { Form: 'inputRef.current.focus()', TextField: 'ref is a prop', input: 'has the focus' }, say: 'Form can focus the input. No forwardRef since React 19.' },
      ] },
    code: `// React 19 and later
function TextField({ label, ref }) {
  return <label>{label} <input ref={ref} /></label>;
}

// Older code
const OldField = forwardRef(function OldField(props, ref) {
  return <label>{props.label} <input ref={ref} /></label>;
});`, lang: 'jsx',
    trap: 'In a class component ref is still not a prop: it gives you the instance. To show only some methods to the parent, use useImperativeHandle.',
    points: [['ref is a normal prop since React 19', 'prop|like any|directly|regular'], ['Put it on the DOM element', 'input|element|dom|attach|\\bnode|forward'], ['forwardRef was needed before', 'forwardref|\\bolder|\\b18\\b|no longer|\\bwrap|deprecat']],
    src: 'https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop',
  },

  {
    id: 'code-splitting', level: 2,
    q: 'What is code splitting, and how do you do it in React?',
    a: 'Code splitting breaks one big JavaScript file into smaller files that load only when they are needed. In React I use lazy with a dynamic import, and I put the component in Suspense, which shows something while it loads. I start with one file for each page.',
    pic: { kind: 'time', end: 12,
      rows: [
        { name: 'One big file', bars: [[0, 7, 'load all pages', 'bad'], [7, 12, 'home works', 'good']] },
        { name: 'Split: home', bars: [[0, 3, 'load', 'now'], [3, 12, 'home works', 'good']] },
        { name: 'Split: settings', bars: [[9, 11, 'load', 'wait']] },
      ],
      marks: [[9, 'Open settings']],
      steps: [
        { at: 3, say: 'Split: the home page has its small file and works.' },
        { at: 7, say: 'One big file: the user waits for all pages first.' },
        { at: 9, say: 'The user opens the settings page.' },
        { at: 12, say: 'Only now its file is loaded. Each page brings its own code.' },
      ] },
    code: `import { lazy, Suspense } from 'react';

const Settings = lazy(() => import('./Settings.js'));

function App({ page }) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      {page === 'settings' ? <Settings /> : <Home />}
    </Suspense>
  );
}`, lang: 'jsx',
    trap: 'Call lazy outside the component, at the top of the file. Inside a component it makes a new component in every render and the state is lost.',
    points: [['Smaller files', 'small|split|break|chunk|\\bbundle|\\bpart|piece|divid'], ['Loaded when needed', 'need|demand|\\blater|route|only when|initial|first load|visit'], ['lazy with import', 'lazy|import|dynamic'], ['Suspense shows something while it loads', 'suspense|fallback|spinner|\\bloading|skeleton']],
    src: 'https://react.dev/reference/react/lazy',
  },

  {
    id: 'app-structure', level: 2,
    q: 'How do you structure a React app that can grow?',
    a: 'I group files by feature, not by file type. The folder of a feature has its components, hooks, requests and tests together. Parts that many features use go into a shared folder. Routes and providers go into an app folder. React has no fixed rule, so I start small and move files later.',
    pic: { kind: 'tree', tree: 'src(app,features(cart,profile),shared)',
      steps: [
        { now: ['src', 'app'], tag: { app: 'routes, providers' }, say: 'app starts everything: the routes and the providers.' },
        { now: ['features', 'cart'], tag: { cart: 'view, hook, API, test' }, say: 'Everything for the cart is in one folder.' },
        { now: ['profile'], tag: { profile: 'its own files' }, say: 'A new feature is a new folder. The cart does not change.' },
        { now: ['shared'], tag: { shared: 'Button, Modal' }, say: 'Two features need the same Button: move it to shared.' },
        { good: ['cart', 'profile', 'shared', 'app'], say: 'You find, change or delete a feature in one place.' },
      ] },
    code: `src/
  app/        routes, providers
  features/
    cart/     Cart.jsx  useCart.js  cartApi.js  Cart.test.jsx
    profile/  Profile.jsx  profileApi.js
  shared/     Button.jsx  Modal.jsx  formatPrice.js`, lang: 'bash',
    trap: 'Big folders called components, hooks and utils look tidy at first. Later one small change touches files in five places. Do not nest deeper than three or four folders.',
    points: [['Group by feature', 'feature|\\bdomain|\\bmodule'], ['Files that change together stay together', 'together|same folder|co-?locat|next to|each (feature|folder) has|its own|near|close'], ['A shared folder for common parts', 'shared|\\bcommon|\\breus|utils|\\bui\\b|generic'], ['No fixed rule, start small', 'no fixed rule|start small|\\bsimple|\\bgrow|depends|refactor|no (one|single|perfect|official)']],
    src: 'https://legacy.reactjs.org/docs/faq-structure.html',
  },

  {
    id: 'share-component', level: 2,
    q: 'How do you share one component between two apps?',
    a: 'I move it into its own package and both apps install it. If the apps are in one repository, I use workspaces. If not, I publish the package with a version number to a private registry. React must be a peer dependency, so each app has only one copy of React.',
    pic: { kind: 'lanes', lanes: ['Package', 'Shop app', 'Admin app'],
      steps: [
        { put: [['no package'], ['Button'], ['copy of Button']], say: 'Copy and paste: two Buttons that look the same today.' },
        { put: [['no package'], ['Button, fixed'], ['!copy has the bug']], say: 'You fix one. The other app still has the bug.' },
        { put: [['Button 1.0'], ['Shop has 1.0'], ['Admin has 1.0']], say: 'Now one package has the Button. Both apps install it.' },
        { put: [['Button 1.1, fixed'], ['+Shop has 1.1'], ['Admin has 1.0']], say: 'You fix it once. Each app updates when it is ready.' },
        { put: [['Button 1.1, fixed'], ['+Shop has 1.1'], ['+Admin has 1.1']], say: 'One place for the code, no copies.' },
      ] },
    code: `// packages/ui/package.json
{
  "name": "@company/ui",
  "version": "1.1.0",
  "exports": "./dist/index.js",
  "peerDependencies": { "react": "^19.0.0" }
}

// In both apps
import { Button } from '@company/ui';`, lang: 'jsx',
    trap: 'Do not put react in the dependencies of the package. An app can then get two copies of React, and hooks fail with "Invalid hook call". Keep the component free of app data: give it props.',
    points: [['Its own package', 'package|\\bnpm\\b|librar|publish'], ['Workspaces in one repository', 'workspace|mono.?repo|turbo|pnpm|\\bnx\\b'], ['A version in a registry', 'version|registry|\\bnpm\\b|publish|semver|semantic'], ['React as a peer dependency', 'peer|two (copies|react)|same react|duplicate']],
    src: 'https://react.dev/warnings/invalid-hook-call-warning',
  },

  {
    id: 'react-suspense', level: 2,
    q: 'What does Suspense do?',
    a: 'Suspense shows a fallback, such as a skeleton, while its children wait for code or data. The rest of the page is ready and usable. It works with lazy, with a promise read by use, and with frameworks. It does not see a fetch inside an effect.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Menu', bars: [[1, 10, 'ready', 'good']] },
        { name: 'Product', bars: [[1, 10, 'ready', 'good']] },
        { name: 'In Suspense', bars: [[1, 6, 'skeleton', 'wait'], [6, 10, 'reviews', 'good']] },
      ],
      marks: [[6, 'Data arrives', 'good']],
      steps: [
        { at: 2, say: 'The page is there at once. The reviews are not ready.' },
        { at: 6, say: 'Suspense shows a skeleton. You can already use the rest.' },
        { at: 10, say: 'The data arrives. React swaps the skeleton for the reviews.' },
      ] },
    code: `function Reviews({ promise }) {
  const reviews = use(promise); // waits here
  return reviews.map(r => <p key={r.id}>{r.text}</p>);
}

<Suspense fallback={<ReviewsSkeleton />}>
  <Reviews promise={reviewsPromise} />
</Suspense>`, lang: 'jsx',
    trap: 'Suspense shows the waiting state, not errors. If the promise fails, the closest error boundary shows its message. So you often use both together.',
    points: [['Shows a fallback', 'fallback|skeleton|spinner|loading|placeholder|loader'], ['While code or data is loading', 'wait|load|data|code|\\blazy|not ready|\\bready|suspend|promise|async'], ['The rest of the page works', 'rest|page|\\bother|already|not (wait|block)|independent|\\bstream|only (that|this|the)|boundar|inside it|granular|local']],
    src: 'https://react.dev/reference/react/Suspense',
  },

  {
    id: 'form-actions', level: 2,
    q: 'How do forms work in React 19 with actions and useActionState?',
    a: 'I give a function to the action prop of the form, and React calls it with the form data. useActionState gives me three things: the last result, the action for the form, and isPending. So I need no onSubmit and no extra state for loading and errors.',
    pic: { kind: 'flow',
      boxes: [['Submit', 'The user sends the form'], ['isPending: true', 'The button is disabled'], ['Action runs', 'It gets the form data'], ['Returned value', 'It becomes the new state'], ['isPending: false', 'Saved, or an error text']],
      steps: [
        { at: 0, say: 'The user sends the form. No preventDefault is needed.' },
        { at: 1, say: 'React sets isPending to true for you.' },
        { at: 2, say: 'Your action gets the last state and the form data.' },
        { at: 3, say: 'What you return is the new state.' },
        { at: 4, tone: 'good', say: 'The page shows the result. React handled the waiting.' },
      ] },
    code: `async function save(lastMessage, formData) {
  const ok = await sendEmail(formData.get('email'));
  return ok ? 'Saved' : 'Please try again';
}
function Newsletter() {
  const [message, action, isPending] = useActionState(save, '');
  return (
    <form action={action}>
      <input name="email" type="email" required />
      <button disabled={isPending}>Send</button> {message}
    </form>
  );
}`, lang: 'jsx',
    trap: 'When the action ends and throws no error, React empties the uncontrolled fields. To keep a value, return it in the state and use it as defaultValue.',
    points: [['A function in the action prop', 'action'], ['It gets the form data', 'form ?data|formdata|\\bvalues|\\bfields|submit'], ['isPending for the button', 'pending|loading|is ?pending|\\bdisabl|spinner|useformstatus'], ['The returned value is the new state', 'result|state|return|message|\\berror|previous|updat']],
    src: 'https://react.dev/reference/react/useActionState',
  },

  {
    id: 'whats-new-react-19', level: 2,
    q: 'What is new in React 19?',
    a: 'React 19 brought actions for forms, with useActionState and useOptimistic, and the use function for promises and context. ref is now a normal prop, a context is its own provider, and title tags work in any component. Later versions added Activity, useEffectEvent and ViewTransition.',
    pic: { kind: 'compare', heads: ['Before', 'React 19'],
      rows: [['Form with a request', 'onSubmit and states', 'action, useActionState'], ['Read a promise', 'effect and state', 'use(promise)'], ['Ref to a child', 'forwardRef', 'ref is a prop'], ['Give a context', '<Theme.Provider>', '<Theme>'], ['Page title', 'effect or library', '<title> anywhere'], ['Hide and keep state', 'only CSS', '<Activity> (19.2)']],
      say: ['Actions handle the waiting state and the result.', 'use waits for the promise and works with Suspense.', 'No forwardRef in new code.', 'The context itself is the provider.', 'React moves title and meta tags into the head.', '19.2 added Activity and useEffectEvent. 19.3 added ViewTransition.'] },
    trap: 'The React Compiler is not a part of React 19. It is a separate build tool, and it also works with React 17 and 18.',
    points: [['Actions and useActionState', 'action|optimistic|formstatus'], ['The use function', '\\buse\\b|\\buse\\b'], ['ref as a normal prop', 'ref|forwardref'], ['Activity or ViewTransition came later', 'activity|viewtransition|effectevent|metadata|server component|compiler|19\\.|title|document|hydration']],
    src: 'https://react.dev/blog/2024/12/05/react-19',
  },

  {
    id: 'class-lifecycle', level: 2,
    q: 'Class or function component: what is different, and what replaces the lifecycle methods?',
    a: 'A class keeps data in this.state and has lifecycle methods. componentDidMount runs after the first render, componentDidUpdate after later renders, componentWillUnmount before it is removed. In a function component useEffect does all three: setup, dependency array and cleanup.',
    pic: { kind: 'compare', heads: ['Class', 'Function'],
      rows: [['Keep data', 'this.state', 'useState'], ['After the first render', 'componentDidMount', 'useEffect with [ ]'], ['After a change', 'componentDidUpdate', 'useEffect with [id]'], ['Before it is removed', 'componentWillUnmount', 'its cleanup'], ['Skip a render', 'shouldComponentUpdate', 'memo']],
      say: ['A class keeps data in this.state.', 'Mount: the component is on the page for the first time.', 'Update: props or state have changed.', 'Unmount: close connections and stop timers.', 'Three methods in a class, one useEffect in a function.'] },
    code: `class Clock extends Component {
  state = { now: new Date() };
  componentDidMount() {
    this.id = setInterval(
      () => this.setState({ now: new Date() }), 1000);
  }
  componentWillUnmount() { clearInterval(this.id); }
  render() {
    return <p>{this.state.now.toLocaleTimeString()}</p>;
  }
}`, lang: 'jsx',
    trap: 'You cannot call hooks in a class. React still supports classes, but for new code it recommends functions. Only an error boundary still needs a class.',
    points: [['Mount: after the first render', 'didmount|first|\\bmount|\\bempty|\\bonce'], ['Update: after a change', 'didupdate|later|change|\\bupdat'], ['Unmount: before it is removed', 'unmount|removed|\\bclean'], ['useEffect does all three', 'useeffect|\\bhook|\\beffect']],
    src: 'https://react.dev/reference/react/Component',
  },

  {
    id: 'hoc-render-props', level: 2,
    q: 'What is a higher-order component? Do you still need it?',
    a: 'A higher-order component is a function that takes a component and returns a new one with more behaviour, such as withAuth(Page). It was the way to share logic before hooks. Today I write a custom hook, but I still see the old pattern in older projects.',
    pic: { kind: 'compare', heads: ['HOC', 'Render prop', 'Custom hook'],
      rows: [['How it looks', 'withUser(Page)', '<User>{u => …}</User>', 'const u = useUser()'], ['Shares logic', 'yes', 'yes', 'yes'], ['No extra component layer', 'no', 'no', 'yes'], ['Today', 'older code', 'some libraries', 'first choice']],
      say: ['HOC, higher-order component: component in, new component out.', 'All three share the same logic.', 'The two old ways put extra layers in the tree.', 'Write a hook. Know the other two when you read old code.'] },
    code: `function withUser(Page) {
  return function PageWithUser(props) {
    const user = useUser();
    return <Page {...props} user={user} />;
  };
}
const ProfilePage = withUser(Profile);`, lang: 'jsx',
    trap: 'Never call it inside a render. It makes a new component type each time, so React removes the old one and its state is lost.',
    points: [['Takes a component, returns a new one', 'takes|returns|new one|function that|\\bwrap|enhanc|receiv'], ['It shares logic', 'share|logic|behavio|\\breus|\\badd|extra|\\bauth|login|inject|cross'], ['Today a custom hook does this', 'hook|\\brarely|legacy|less|no longer']],
    src: 'https://legacy.reactjs.org/docs/higher-order-components.html',
  },

  {
    id: 'state-libraries', level: 2,
    q: 'useState, context, Redux, Zustand or TanStack Query: how do you choose?',
    a: 'I start with useState, and lift it up when two components need it. Context is for values that change rarely, such as the theme. For a lot of shared state in the browser I use Zustand or Redux Toolkit. Data from a server goes to TanStack Query, because it needs a cache.',
    pic: { kind: 'compare', heads: ['useState', 'Context', 'Redux, Zustand', 'TanStack Query'],
      rows: [['One component', 'yes', 'no', 'no', 'no'], ['Theme, language, user', 'no', 'yes', 'no', 'no'], ['Big state, many places', 'no', 'no', 'yes', 'no'], ['Data from a server', 'no', 'no', 'no', 'yes']],
      say: ['Used in one place: useState is enough.', 'Read everywhere, changes rarely: context.', 'Changes often in many places: a store.', 'It comes from a server: use a tool with a cache.'] },
    trap: 'Redux or Zustand? Redux Toolkit has more rules and strong developer tools, good for big teams. Zustand is much smaller and needs no provider.',
    points: [['Start with useState', 'usestate'], ['Context for values that change rarely', 'context|rarely|theme'], ['A store for big shared state', 'zustand|redux|store'], ['A cache for server data', 'server|query|cache']],
    src: 'https://react.dev/learn/scaling-up-with-reducer-and-context',
  },

  {
    id: 'redux-toolkit', level: 2,
    q: 'How does Redux Toolkit work?',
    a: 'The shared state is in one store. A component dispatches an action, a reducer in a slice makes the next state, and components that read this part with useSelector render again. Redux Toolkit is the official way today. createSlice makes the actions for me.',
    pic: { kind: 'flow', loop: true,
      boxes: [['Component', 'You click Add'], ['dispatch(add())', 'The action says what happened'], ['Reducer in a slice', 'Makes the next state'], ['Store', 'One place for the shared state'], ['useSelector', 'Reads only one part']],
      steps: [
        { at: 0, say: 'You click. The component does not change the store itself.' },
        { at: 1, say: 'It dispatches an action.' },
        { at: 2, say: 'The reducer makes the next state from the action.' },
        { at: 3, say: 'The store keeps the new state.' },
        { at: 4, tone: 'good', say: 'Only components that read this part render again.' },
      ] },
    code: `const counter = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    add: state => { state.value += 1; }, // Immer copies it
  },
});
const store = configureStore({
  reducer: { counter: counter.reducer },
});
// In a component
const value = useSelector(s => s.counter.value);
const dispatch = useDispatch(); // dispatch(add())`, lang: 'js',
    trap: 'state.value += 1 looks like a mutation, but inside createSlice the Immer library makes a safe copy. Outside a slice it is still wrong.',
    points: [['One store', 'store|global|central|configurestore|single'], ['Dispatch an action', 'dispatch|action|\\bevents?\\b'], ['A reducer makes the next state', 'reducer|slice|\\bpure|\\bimmer'], ['useSelector reads a part', 'selector|read|subscri']],
    src: 'https://redux.js.org/introduction/why-rtk-is-redux-today',
  },

  {
    id: 'server-state', level: 2,
    q: 'Why use TanStack Query (React Query) and not fetch inside useEffect?',
    a: 'Data from a server is only a copy, and it gets old. TanStack Query keeps it in a cache, so a second component gets it at once and no request is made twice at the same time. It also gives me loading, errors, retries and a refresh in the background.',
    pic: { kind: 'lanes', lanes: ['Components', 'Query cache', 'Server'],
      steps: [
        { put: [['Profile needs user 1'], ['empty'], []], say: 'Profile asks for user 1. The cache is empty.' },
        { put: [['Profile: loading'], ['user 1: waiting'], ['one request']], say: 'So the library sends one request.' },
        { put: [['+Profile shows user 1'], ['+user 1 saved'], []], say: 'The answer is saved in the cache and shown.' },
        { put: [['+Profile shows user 1', '+Header: at once'], ['+user 1 saved'], ['quiet refresh']], say: 'Header gets it from the cache at once. A refresh runs behind.' },
      ] },
    code: `const { data, isPending, error } = useQuery({
  queryKey: ['user', id],
  queryFn: () =>
    fetch('/api/users/' + id).then(res => {
      if (!res.ok) throw new Error('Not found');
      return res.json();
    }),
});`, lang: 'jsx',
    trap: 'By default saved data counts as old at once, so a new component also starts a refresh. Set staleTime if the data may stay fresh longer.',
    points: [['Keeps server data in a cache', 'cache|\\bstor|\\breus'], ['A second component gets it at once', 'second|twice|at once|dedup|share|duplicat|same (data|request|query)|multiple|across|instant'], ['Loading and errors for free', 'loading|error|retr|is ?(loading|pending|error)|built.?in|automatic|less code|for me|boilerplate'], ['Refresh in the background', 'refresh|background|refetch|\\bstale|\\bfocus|up.to.date|\\bfresh|invalidat|\\bsync']],
    src: 'https://tanstack.com/query/latest/docs/framework/react/guides/caching',
  },

  {
    id: 'react-testing', level: 2,
    q: 'How do you test a React component?',
    a: 'I use React Testing Library with Vitest or Jest. I render the component, find elements as a user does, by role or by label, then click or type, and check what is on the screen. I do not test the inside, such as the state.',
    pic: { kind: 'flow',
      boxes: [['Render', 'render(<Counter />)'], ['Find', "getByRole('button')"], ['Use it', 'await user.click(button)'], ['Check', 'The screen shows: 1']],
      steps: [
        { at: 0, say: 'Put the component on a test page.' },
        { at: 1, say: 'Find the button by its role, as a user would.' },
        { at: 2, say: 'Click it with user-event.' },
        { at: 3, tone: 'good', say: 'Check what the user sees, not the state inside.' },
      ] },
    code: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('counts one click', async () => {
  const user = userEvent.setup();
  render(<Counter />);
  await user.click(screen.getByRole('button'));
  expect(screen.getByRole('button')).toHaveTextContent('1');
});`, lang: 'jsx',
    trap: 'getBy fails when nothing is found, queryBy returns null, and findBy waits. Use findBy for things that appear after a request.',
    points: [['React Testing Library', 'testing library|\\bjest|vitest|\\brtl\\b'], ['Find by role or label', 'role|label|as a user|getby|\\btext\\b|accessib|like (a |the )?user'], ['Click or type', 'click|type|event|user.?event|\\bfire|simulat|interact'], ['Check the screen, not the state', 'screen|not test|expect|assert|\\bappears?|visible|behaviou?r|implementation|internal|output|outcome|what (the user|appears|is shown)']],
    src: 'https://testing-library.com/docs/react-testing-library/intro/',
  },

  {
    id: 'use-id', level: 2,
    q: 'What is useId for? Can it be the key in a list?',
    a: 'useId makes a unique id that is the same on the server and in the browser. I use it to connect a label or a hint with its input. It is not for list keys. A key must come from the data.',
    pic: { kind: 'lanes', lanes: ['Server HTML', 'Browser', 'Result'],
      steps: [
        { put: [['random id: 31'], [], []], say: 'The server makes an id with Math.random().' },
        { put: [['random id: 31'], ['random id: 87'], ['!not the same']], say: 'The browser makes another number. The two do not agree.' },
        { put: [['random id: 31', 'useId there: _R_0_'], ['random id: 87', 'useId here: _R_0_'], ['!not the same', '+the same']], say: 'useId gives the same id in both places.' },
      ] },
    code: `function PasswordField() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Password</label>
      <input id={id} type="password" aria-describedby={id + '-h'} />
      <p id={id + '-h'}>At least 12 letters</p>
    </>
  );
}`, lang: 'jsx',
    trap: 'You cannot call useId in a loop, and it knows nothing about your data. So it is the wrong tool for keys.',
    points: [['A unique id', 'unique|id'], ['The same on server and browser', 'server|same|hydrat|\\bboth\\b|mismatch|\\bssr\\b|stable'], ['For labels and hints', 'label|hint|aria|accessib|\\binput|\\bform|htmlfor|\\bfor\\b'], ['Not for list keys', 'not for list|key']],
    src: 'https://react.dev/reference/react/useId',
  },

  {
    id: 'dangerously-set-html', level: 2,
    q: 'How does React protect you from XSS, and what does dangerouslySetInnerHTML do?',
    a: 'React shows every text as text, so code in a comment does not run. dangerouslySetInnerHTML switches this off and puts raw HTML in the page. If the HTML comes from a user, it can run their code. That attack is XSS. So I clean the HTML first, for example with DOMPurify.',
    pic: { kind: 'lanes', lanes: ['A comment has code', 'React puts in', 'Result'],
      steps: [
        { put: [['{comment}'], ['plain text'], ['+you see the letters']], say: 'With curly brackets the code is only shown as text.' },
        { put: [['{comment}', 'dangerouslySetInner…'], ['plain text', 'real HTML'], ['+you see the letters', '!the code runs']], say: 'With dangerouslySetInnerHTML the attack code runs.' },
        { put: [['{comment}', 'dangerouslySetInner…', 'the same, but cleaned'], ['plain text', 'real HTML', 'HTML without code'], ['+you see the letters', '!the code runs', '+only safe tags']], say: 'If you need HTML, clean it first.' },
      ] },
    code: `// Safe: shown as text
<p>{comment}</p>

// Only with cleaned HTML
const clean = DOMPurify.sanitize(comment);
<div dangerouslySetInnerHTML={{ __html: clean }} />`, lang: 'jsx',
    trap: 'React does not check everything for you. A link from a user can also be bad. Allow only addresses that start with https: or http:.',
    points: [['React shows text as text', 'text|escape|automatic|\\bstring'], ['It puts raw HTML in the page', 'raw|html'], ['User HTML can run code: XSS', 'xss|run|\\bscript|attack|danger|inject|malicious|untrust|trusted|vulnerab|protection'], ['Clean it first', 'clean|sanitiz|purify|dompurify|never|trusted']],
    src: 'https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html',
  },

  // ---------- Level 3: hard ----------

  {
    id: 'reconciliation', level: 3,
    q: 'What is reconciliation? How does React decide to keep or to destroy a part?',
    a: 'React compares the new tree with the old one by position, type and key. The same type in the same place is kept, and its state stays. If the type or the key is different, React removes that part with everything inside it and builds a new one with new state.',
    pic: { kind: 'lanes', lanes: ['Old tree', 'New tree', 'State inside'],
      steps: [
        { put: [['<div> count 5'], ['<div className="big">'], []], say: 'Same place, same type. Only an attribute is new.' },
        { put: [['<div> count 5'], ['<div className="big">'], ['+kept: count 5']], say: 'React keeps the div. The counter inside keeps its state.' },
        { put: [['<div> count 5', '<div> count 7'], ['<div className="big">', '<section>'], ['+kept: count 5', '!lost: count 0']], say: 'div becomes section: another type. All inside is built again.' },
        { put: [['<div> count 5', '<div> count 7', 'key="a" count 9'], ['<div className="big">', '<section>', 'key="b"'], ['+kept: count 5', '!lost: count 0', '!lost too: 0']], say: 'Same type: keep. Other type or other key: start again.' },
      ] },
    code: `function Page() {
  // Wrong: a new component type in every render,
  // so the input loses its text and its focus
  function Field() {
    return <input />;
  }
  return <Field />;
}`, lang: 'jsx',
    trap: 'Never define a component inside another component. It is a new type in every render, so its state is lost each time.',
    points: [['Compares position and type', 'position|type|\\bcompar|\\bdiff'], ['Same type: state stays', 'stays|kept|keep|\\breus|preserv|updat|same (type|component)'], ['Other type or key: built again', 'remove|new state|destroy|key|unmount|rebuild|throws?|recreat|different type|replac|tears?']],
    src: 'https://react.dev/learn/preserving-and-resetting-state',
  },

  {
    id: 'render-order', level: 3,
    q: 'In which order do parent and child render, and in which order do their effects run?',
    a: 'The parent renders first, then its children. The effects run the other way: first the effect of the child, then the effect of the parent. So when the effect of a parent runs, everything below it is already in the page.',
    pic: { kind: 'lanes', lanes: ['Render', 'Effect'],
      steps: [
        { put: [['1. Parent'], []], say: 'React calls the parent first. It returns its children.' },
        { put: [['1. Parent', '2. Child'], []], say: 'Then React calls the child. Render goes down.' },
        { put: [['1. Parent', '2. Child'], ['3. Child effect']], say: 'The page is updated. The effect of the child runs first.' },
        { put: [['1. Parent', '2. Child'], ['3. Child effect', '4. Parent effect']], say: 'Render goes down: parent, child. Effects go up: child, parent.' },
      ] },
    code: `function Child() {
  console.log('render child');           // 2
  useEffect(() => { console.log('effect child'); });   // 3
  return null;
}
function Parent() {
  console.log('render parent');          // 1
  useEffect(() => { console.log('effect parent'); });  // 4
  return <Child />;
}`, lang: 'jsx',
    trap: 'With Strict Mode in development you see more lines, because React calls everything twice. Test the order without it.',
    points: [['Parent renders before child', 'parent renders|first|\\btop|\\bparent.{0,30}(first|then|before)|down'], ['The effect of the child runs first', 'child|bottom|\\binner|\\bup\\b'], ['Below the parent all is ready', 'other way|already|ready|below|\\bbecause|after (the|its|all) child|children (are |have )?(done|finish|mount|complete|run)|bottom|before the parent|children first|child.{0,20}(first|before)']],
    src: 'https://react.dev/learn/render-and-commit',
  },

  {
    id: 'stale-closure', level: 3,
    q: 'What is a stale closure in React, and how do you fix it?',
    a: 'A function keeps the values of the render in which it was made. An interval from an effect with an empty array always sees the first count. I fix it with an updater function, with the right dependencies, or with useEffectEvent.',
    pic: { kind: 'lanes', lanes: ['The timer sees', 'It sets', 'Screen'],
      code: `useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);
  }, 1000);
  return () => clearInterval(id);
}, []);`,
      steps: [
        { line: 2, put: [['count is 0'], [], ['shows 0']], say: 'The timer is made in the first render. There, count is 0.' },
        { line: 3, put: [['count is 0'], ['0 + 1'], ['shows 1']], say: 'After one second it sets 0 + 1. The screen shows 1.' },
        { line: 3, put: [['count is 0'], ['0 + 1 again'], ['!stays at 1']], say: 'It still sees the old 0, so it sets 1 again.' },
        { line: 3, put: [['count is 0', 'c is the real value'], ['0 + 1 again', 'c => c + 1'], ['!stays at 1', '+2, 3, 4 …']], say: 'Fix: an updater function gets the real value each time.' },
      ] },
    code: `// Fix 1: an updater function
setCount(c => c + 1);

// Fix 2: read the newest value (React 19.2)
const onTick = useEffectEvent(() => {
  setCount(count + step);
});
useEffect(() => {
  const id = setInterval(() => onTick(), 1000);
  return () => clearInterval(id);
}, []);`, lang: 'jsx',
    trap: 'Do not hide the problem by switching off the lint rule for dependencies. That rule finds exactly this mistake.',
    points: [['A function keeps old values', 'keeps|old|first|previous|captur|outdated|\\bsees?\\b|earlier'], ['Empty array: always the first render', 'empty|first|never|\\[ ?\\]|missing|\\binitial|omit|dependency array|earlier render|depend'], ['Fix: updater function or dependencies', 'updater|dependenc|useeffectevent|\\brefs?\\b|functional|\\bprev']],
    src: 'https://react.dev/reference/react/useEffect#updating-state-based-on-previous-state-from-an-effect',
  },

  {
    id: 'use-effect-event', level: 3,
    q: 'What problem does useEffectEvent solve?',
    a: 'Sometimes an effect needs the newest value of something but must not run again when it changes. I move that part into useEffectEvent. It always sees the latest props and state, and it is not a dependency. It is in React since 19.2.',
    pic: { kind: 'time', end: 12,
      rows: [
        { name: 'Theme in array', bars: [[0, 4, 'room A', 'good'], [4, 8, 'A again', 'bad'], [8, 12, 'room B', 'good']] },
        { name: 'Effect Event', bars: [[0, 8, 'room A', 'good'], [8, 12, 'room B', 'good']] },
      ],
      marks: [[4, 'Theme changes'], [8, 'Room changes']],
      steps: [
        { at: 3, say: 'Both versions connect to room A.' },
        { at: 7, say: 'Only the theme changed, but the first version connects again.' },
        { at: 12, say: 'With useEffectEvent only a new room makes a new connection.' },
      ] },
    code: `function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(() => {
    showMessage('Connected!', theme);
  });
  useEffect(() => {
    const chat = connect(roomId);
    chat.on('connected', () => onConnected());
    return () => chat.disconnect();
  }, [roomId]); // no theme, no onConnected
}`, lang: 'jsx',
    trap: 'Call it only from an effect in the same component. Do not put it in the array, do not pass it to a child, and do not use it only to silence the lint rule.',
    points: [['Sees the newest values', 'newest|latest|current|up.?to.?date|\\bfresh'], ['The effect does not run again', 'not run again|without|(should|does|do|would) not (make|re-?run|restart|re-?connect|trigger|re-?synchroni|cause)|re-?run|restart|reconnect|re-?synchroni'], ['It is not a dependency', 'dependenc|\\barray|separate function|not (need|list|include|add|reactive)|non.?reactive|reactive|outside']],
    src: 'https://react.dev/reference/react/useEffectEvent',
  },

  {
    id: 'context-rerender', level: 3,
    q: 'What renders again when a context value changes?',
    a: 'Every component that reads this context renders again, even inside memo. The components between them can be skipped. To avoid extra renders I keep the value stable with useMemo, split a big context into smaller ones, or use a store with selectors.',
    pic: { kind: 'tree', tree: 'Provider(Layout(UserName,CartIcon),Footer)',
      steps: [
        { now: ['Provider'], tag: { Provider: 'user and cart', UserName: 'reads user', CartIcon: 'reads cart' }, say: 'One context holds the user and the cart.' },
        { now: ['Provider'], good: ['CartIcon'], bad: ['UserName'], off: ['Layout', 'Footer'], tag: { Provider: 'cart changes' }, say: 'The cart changes. Both readers render. UserName renders for nothing.' },
        { now: ['Provider'], off: ['Layout', 'Footer'], tag: { Provider: 'two contexts', UserName: 'user context', CartIcon: 'cart context' }, say: 'Split it: one context for the user, one for the cart.' },
        { now: ['Provider'], good: ['CartIcon'], off: ['Layout', 'UserName', 'Footer'], tag: { Provider: 'cart changes' }, say: 'Now only the reader of the cart renders.' },
      ] },
    code: `// A new object in every render: all readers render
<CartContext value={{ cart, addItem }}>

// The same object until cart changes
const value = useMemo(
  () => ({ cart, addItem }), [cart, addItem]);
<CartContext value={value}>`, lang: 'jsx',
    trap: 'memo does not stop a context update. It only compares props. The React Compiler can keep the value stable, but it does not split a context for you.',
    points: [['Every reader renders', 'every|all|consum|\\beach|usecontext|\\buses?\\b'], ['memo does not stop it', 'memo'], ['Split the context or keep the value stable', 'split|usememo|stable|selector|separate|two context|zustand|multiple context|memoi[sz]']],
    src: 'https://react.dev/reference/react/useContext#caveats',
  },

  {
    id: 'move-state-down', level: 3,
    q: 'How can you avoid extra renders without memo?',
    a: 'I keep state as low as possible, close to the place that uses it. Then a change renders only a small part of the tree. If a parent must hold the state, I pass the slow part as children, because React does not render the same children element again.',
    pic: { kind: 'tree', tree: 'App(SearchBox,BigList(Row 1,Row 2,Row 3))',
      steps: [
        { now: ['App'], tag: { App: 'state: text' }, say: 'The text of the search box is state in App.' },
        { now: ['App', 'SearchBox'], bad: ['BigList', 'Row 1', 'Row 2', 'Row 3'], say: 'For each letter App renders, and the big list too.' },
        { now: ['SearchBox'], tag: { App: '', SearchBox: 'state: text' }, say: 'Move the state down to the only part that uses it.' },
        { good: ['SearchBox'], off: ['App', 'BigList', 'Row 1', 'Row 2', 'Row 3'], say: 'Now each letter renders only SearchBox. No memo needed.' },
      ] },
    code: `// The state is in Panel, the slow part comes as children
function Panel({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <section data-open={open}>
      <button onClick={() => setOpen(!open)}>Open</button>
      {children}
    </section>
  );
}
<Panel><BigList /></Panel>`, lang: 'jsx',
    trap: 'People often lift state too high. Text of one input or "is this open" does not belong at the top of the app or in a global store.',
    points: [['Keep state low', 'low|down|close|\\blocal|\\bnear|smaller|\\bmove|coloca|own component'], ['Only a small part renders', 'small|only|\\brest\\b|\\bother|not (the )?(whole|parent)|subtree|unaffected'], ['Pass the slow part as children', 'children|\\bchild|composition|as (a )?props?']],
    src: 'https://react.dev/reference/react/memo#should-you-add-memo-everywhere',
  },

  {
    id: 'concurrent-rendering', level: 3,
    q: 'What is concurrent rendering? What is Fiber?',
    a: 'Before React 18 nothing could stop a render, so a slow one blocked typing and clicks. In a concurrent render React can pause, do something urgent first, and then continue or start again. Fiber, the engine inside React since version 16, makes this possible.',
    pic: { kind: 'time', end: 11,
      rows: [
        { name: 'Normal update', bars: [[0, 7, 'big render', 'bad'], [7, 9, 'letter', 'wait']] },
        { name: 'Transition', bars: [[0, 3, 'render', 'now'], [3, 5, 'letter', 'good'], [5, 11, 'render again', 'now']] },
      ],
      marks: [[3, 'You type']],
      steps: [
        { at: 3, say: 'A big render is running. Now you press a key.' },
        { at: 5, say: 'Transition: React stops, shows the letter, and comes back later.' },
        { at: 9, say: 'Normal update: the letter waits until the big render ends.' },
        { at: 11, say: 'Concurrent: the big render can wait. You never wait.' },
      ] },
    trap: 'It is not on for everything. A normal set call still renders in one piece. You get it with startTransition, useDeferredValue and Suspense.',
    points: [['A render can be paused', 'pause|stop|interrupt|\\bresum|\\babandon|\\bcancel|yield|not block|without block'], ['Urgent work goes first', 'urgent|first|priority|important|\\binput|\\btyping|respons'], ['Fiber is the engine inside', 'fiber|architect|\\binternal|unit|reconciler|data structure']],
    src: 'https://react.dev/blog/2022/03/29/react-v18#what-is-concurrent-react',
  },

  {
    id: 'use-transition', level: 3,
    q: 'What does useTransition do, and when do you use it?',
    a: 'I use it when a state update is slow to render but not urgent, such as a new tab. I put it in startTransition. React renders the new view in the background, and the old view still answers clicks. isPending tells me that it is working.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Normal', bars: [[0, 7, 'page is frozen', 'bad'], [7, 10, 'Posts', 'good']] },
        { name: 'Transition', bars: [[0, 7, 'Home still works', 'good'], [7, 10, 'Posts', 'good']] },
        { name: 'isPending', bars: [[0, 7, 'true', 'wait']] },
      ],
      marks: [[0, 'Click on Posts']],
      steps: [
        { at: 1, say: 'You click the Posts tab. It is slow to render.' },
        { at: 4, say: 'Normal: the page is frozen. Transition: Home still works.' },
        { at: 7, say: 'isPending is true, so you can make the tab grey.' },
        { at: 10, say: 'Then Posts is shown. With a transition nothing was frozen.' },
      ] },
    code: `const [tab, setTab] = useState('home');
const [isPending, startTransition] = useTransition();

function open(next) {
  startTransition(() => {
    setTab(next);
  });
}`, lang: 'jsx',
    trap: 'Do not use it for the text of an input: that must be urgent. And after an await inside it, put the set call in a new startTransition.',
    points: [['For slow updates that are not urgent', 'urgent|slow|\\bheavy|low(er)? priority|not important|expensive|non.?urgent|big|\\bless\\b'], ['The old view still works', 'old view|answers|respons|background|not (block|freeze)|\\bblock|\\bfreez|\\btyp(e|ing)|\\bstays?|smooth|interrupt|\\binput'], ['isPending shows the waiting', 'pending|\\bloading|spinner']],
    src: 'https://react.dev/reference/react/useTransition',
  },

  {
    id: 'use-deferred-value', level: 3,
    q: 'How is useDeferredValue different from debounce?',
    a: 'useDeferredValue gives me a second copy of a value that may come later. The input updates at once, and the slow list follows in the background. There is no fixed delay, and a new letter can interrupt it. It does not reduce requests, so for a server I still debounce.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Input', bars: [[0, 1, 'r', 'good'], [1, 2, 'ri', 'good'], [2, 4, 'rice', 'good']] },
        { name: 'Deferred list', bars: [[4, 6, 'render', 'now'], [6, 10, 'list for rice', 'good']] },
        { name: 'Debounced list', bars: [[4, 7, 'fixed wait', 'wait'], [7, 9, 'render', 'now'], [9, 10, 'list', 'good']] },
      ],
      steps: [
        { at: 4, say: 'The input shows each letter at once in both cases.' },
        { at: 6, say: 'Deferred: React starts as soon as it is free.' },
        { at: 10, say: 'Debounce: it always waits first, also on a fast computer.' },
      ] },
    code: `const SlowList = memo(function SlowList({ text }) { … });

function Search() {
  const [text, setText] = useState('');
  const laterText = useDeferredValue(text);
  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <SlowList text={laterText} />
    </>
  );
}`, lang: 'jsx',
    trap: 'The slow child must be in memo, or the compiler must do it. Otherwise it renders with the old text too, and you win nothing.',
    points: [['A copy that may come later', 'later|copy|lag|\\bold|\\bbehind|low(er)? priority|\\bstale|deferred'], ['The input stays quick', 'at once|input|\\bfast\\b|immediately|\\btyping|respons|smooth|\\burgent|slow part|updates? first|heavy|expensive|with rendering'], ['No fixed delay', 'delay|interrupt|fixed|\\bdevice|\\btimer|millisecond|as soon as|adapt|no wait'], ['It does not reduce requests', 'request|network|\\bfetch|\\bapi\\b']],
    src: 'https://react.dev/reference/react/useDeferredValue',
  },

  {
    id: 'long-list', level: 3,
    q: 'How do you show 10,000 rows without making the page slow?',
    a: 'I put only the visible rows in the page, about 20 of them. This is virtualization, or windowing. When the user scrolls, new rows come in and old rows go out. I use a library such as TanStack Virtual or react-window. Often pages or a search are an even simpler answer.',
    pic: { kind: 'lanes', lanes: ['Only data, above', 'In the page', 'Only data, below'],
      steps: [
        { put: [[], ['row 1', 'row 2', 'row 3', 'row 4'], ['row 5', '… to row 10,000']], say: 'All rows are in memory. Only the visible ones are in the page.' },
        { put: [['row 1'], ['row 2', 'row 3', 'row 4', 'row 5'], ['row 6', '… to row 10,000']], say: 'You scroll. Row 1 leaves the page and row 5 comes in.' },
        { put: [['row 1', 'row 2'], ['+row 3', '+row 4', '+row 5', '+row 6'], ['row 7', '… to row 10,000']], say: 'There are always only a few rows in the page. That is fast.' },
      ] },
    trap: 'The search of the browser (Ctrl+F) cannot find rows that are not in the page. Plain CSS, content-visibility: auto, can also help and keeps the rows.',
    points: [['Only the visible rows are in the page', 'visible|only|on (the )?screen|viewport'], ['It is called virtualization or windowing', 'virtual|window|react-window|tanstack virtual|virtuoso'], ['Rows come and go while scrolling', 'scroll|replac|\\breus|recycl|position|a few extra|buffer|overscan|mount'], ['Or use pages or a search', 'pages|paginat|search|infinite|load more|filter|server']],
    src: 'https://legacy.reactjs.org/docs/optimizing-performance.html#virtualize-long-lists',
  },

  {
    id: 'use-sync-external-store', level: 3,
    q: 'What is useSyncExternalStore for? What does tearing mean?',
    a: 'It reads a value that lives outside React, such as a store or navigator.onLine, and renders when that value changes. It also stops tearing. Tearing means that two components show different values of the same store in one render. Libraries such as Zustand use it inside.',
    pic: { kind: 'tree', tree: 'Store outside React(Cart,Badge)',
      steps: [
        { now: ['Store outside React'], tag: { 'Store outside React': 'value: 1' }, say: 'Two components read one store that is not React state.' },
        { now: ['Cart'], tag: { Cart: 'shows 1' }, say: 'React renders Cart, then makes a pause.' },
        { now: ['Store outside React'], bad: ['Cart', 'Badge'], tag: { 'Store outside React': 'value: 2', Badge: 'shows 2' }, say: 'The store changes in the pause. Badge shows 2: this is tearing.' },
        { good: ['Store outside React', 'Cart', 'Badge'], tag: { Cart: 'shows 2', Badge: 'shows 2' }, say: 'With useSyncExternalStore both always show the same value.' },
      ] },
    code: `function subscribe(callback) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}
const useOnline = () => useSyncExternalStore(
  subscribe,
  () => navigator.onLine, // value in the browser
  () => true,             // value on the server
);`, lang: 'jsx',
    trap: 'The second function must return the same value while nothing changed. If it makes a new object each time, React renders in an endless loop.',
    points: [['Reads a value outside React', 'outside|external|store|\\bredux|\\bbrowser|zustand|third.?party'], ['Renders when it changes', 'render|subscrib|updat|notif|re-?render'], ['Stops tearing', 'tearing|different|inconsist|old and new|two (value|version)|mismatch|same (value|screen|snapshot)']],
    src: 'https://react.dev/reference/react/useSyncExternalStore',
  },

  {
    id: 'use-api', level: 3,
    q: 'What is use, and why can it stand inside an if?',
    a: 'use reads a promise or a context. While the promise is open, the component waits and Suspense shows its fallback. It is not a hook, so it may stand inside an if or a loop. The promise must be the same one in each render, not a new one.',
    pic: { kind: 'compare', heads: ['use', 'useContext', 'useEffect + state'],
      rows: [['Reads a context', 'yes', 'yes', 'no'], ['Reads a promise', 'yes', 'no', 'after the first render'], ['Works with Suspense', 'yes', 'no', 'no'], ['May stand in an if', 'yes', 'no', 'no']],
      say: ['use and useContext both read a context.', 'use reads the promise in the render, without extra state.', 'While it waits, Suspense shows the fallback.', 'use is not a hook, so an if is allowed.'] },
    code: `function Comments({ commentsPromise }) {
  const comments = use(commentsPromise);
  return comments.map(c => <p key={c.id}>{c.text}</p>);
}

function Title({ show }) {
  if (!show) return null;
  const theme = use(ThemeContext); // allowed after a return
  return <h1 className={theme}>News</h1>;
}`, lang: 'jsx',
    trap: 'use(fetch(url)) in a render makes a new promise each time, so it waits again and again. Take the promise from a cache, a framework or a Server Component.',
    points: [['Reads a promise or a context', 'promise|context|\\basync'], ['Suspense shows the waiting', 'suspense|fallback|wait|\\bloading|suspend|\\bpause|until it is ready|resol'], ['It is not a hook, so an if is fine', 'not a hook|if|condition|conditional|\\bloops?\\b|does not track|not (tied|track|depend|follow|bound|store)|call order|unlike|rules'], ['Keep the same promise', 'same|cache|every render|outside|new promise|stable|created again|recreat|memoi|server component']],
    src: 'https://react.dev/reference/react/use',
  },

  {
    id: 'use-optimistic', level: 3,
    q: 'What is useOptimistic?',
    a: 'It shows the expected result at once, while the request is still running. I call its set function inside an action. When the action ends, React shows the real value. If the request fails, the old value comes back without extra code.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Request', bars: [[0, 6, 'saving', 'now']] },
        { name: 'Without it', bars: [[0, 6, '0 likes', 'wait'], [6, 10, '1 like', 'good']] },
        { name: 'With it', bars: [[0, 10, '1 like at once', 'good']] },
        { name: 'If it fails', bars: [[0, 6, '1 like', 'good'], [6, 10, '0 likes again', 'bad']] },
      ],
      marks: [[0, 'Click Like'], [6, 'Answer']],
      steps: [
        { at: 1, say: 'You click Like. The new number is there at once.' },
        { at: 6, say: 'Without useOptimistic the user waits for the server.' },
        { at: 10, say: 'Success: the number stays. Failure: the old number comes back.' },
      ] },
    code: `function LikeButton({ likes, saveLike }) {
  const [shown, addLike] = useOptimistic(likes, n => n + 1);

  function like() {
    startTransition(async () => {
      addLike();        // show it now
      await saveLike(); // the parent then updates likes
    });
  }
  return <button onClick={like}>{shown} likes</button>;
}`, lang: 'jsx',
    trap: 'The optimistic value lives only as long as the action. If nothing updates the real value, the number jumps back at the end.',
    points: [['Shows the result at once', 'at once|immediately|expected|before|instant|without wait|right away|assum|temporar'], ['While the request runs', 'request|running|action|server|\\bpending|\\bwait|while|until|background'], ['The old value comes back on failure', 'fail|back|error|revert|\\broll|\\bundo|\\breset|original|automatically']],
    src: 'https://react.dev/reference/react/useOptimistic',
  },

  {
    id: 'react-hydration', level: 3,
    q: 'What is hydration, and what is a hydration mismatch?',
    a: 'The server sends ready HTML, so the user sees the page early, but the buttons do not work yet. Hydration means that React runs in the browser and connects itself to this HTML. If the first browser render gives something different, that is a mismatch.',
    pic: { kind: 'lanes', lanes: ['HTML from server', 'React in browser', 'The user gets'],
      steps: [
        { put: [['<button>Buy'], [], ['sees it, no clicks yet']], say: 'The HTML is there early, but nothing works yet.' },
        { put: [['<button>Buy'], ['renders: Buy'], ['sees it, no clicks yet']], say: 'React loads and renders the same button in the browser.' },
        { put: [['<button>Buy'], ['renders: Buy'], ['+Buy works']], say: 'It connects the click handler. This is hydration.' },
        { put: [['<button>Buy', '<p>10:00'], ['renders: Buy', 'renders: 10:01'], ['+Buy works', '!mismatch error']], say: 'Different text on both sides is a hydration mismatch.' },
      ] },
    code: `import { Suspense, use } from 'react';
import { browser } from 'react-dom'; // React 19.3

function LocalTime() {
  use(browser()); // skip this part on the server
  return <p>{new Date().toLocaleTimeString()}</p>;
}

<Suspense fallback={<p>…</p>}>
  <LocalTime />
</Suspense>`, lang: 'jsx',
    trap: 'Common reasons: Date.now(), Math.random(), typeof window, a date in the language of the user, or wrong HTML such as a div inside a p. React then renders that part again in the browser.',
    points: [['The HTML comes first', 'html|server|already|pre-?render|\\bssr\\b|static'], ['React connects itself to it', 'connect|attach|event|handler|interactive|listener|\\balive'], ['Mismatch: the browser render is different', 'different|mismatch|not (the )?(same|match|equal)|\\bdiffer|disagree']],
    src: 'https://react.dev/reference/react-dom/client/hydrateRoot',
  },

  {
    id: 'react-server-components', level: 3,
    q: 'What is a Server Component, and what does "use client" do?',
    a: 'A Server Component runs only on the server. It can read the database, and its code is not sent to the browser. It cannot use state or click handlers. "use client" at the top of a file starts client code: this file and all files it imports go to the browser.',
    pic: { kind: 'tree', tree: 'Page(Article,Comments(LikeButton))',
      steps: [
        { now: ['Page', 'Article', 'Comments'], tag: { Page: 'on the server', Article: 'reads the database' }, say: 'These run on the server and can read the database.' },
        { good: ['Page', 'Article', 'Comments'], tag: { Page: 'only the result', Article: 'only the result' }, say: 'Only their result is sent. Their code stays on the server.' },
        { now: ['LikeButton'], tag: { LikeButton: 'needs a click' }, say: 'LikeButton needs state and a click. The server cannot do that.' },
        { good: ['Page', 'Article', 'Comments'], now: ['LikeButton'], tag: { Page: 'server: no JS sent', Article: 'server: no JS sent', LikeButton: "'use client': JS sent" }, say: 'Only the file with "use client" sends JavaScript to the browser.' },
      ] },
    code: `// Comments.js, a Server Component
export default async function Comments({ postId }) {
  const list = await db.comments.find(postId);
  return list.map(c => <LikeButton key={c.id} text={c.text} />);
}

// LikeButton.js
'use client';
import { useState } from 'react';
export default function LikeButton({ text }) {
  const [on, setOn] = useState(false);
  return <button onClick={() => setOn(!on)}>{text}</button>;
}`, lang: 'jsx',
    trap: '"use client" does not mean "only in the browser". Client Components also render on the server for the first HTML. And "use server" marks functions, not components.',
    points: [['Runs only on the server', 'server'], ['Its code is not sent', 'not sent|no javascript|bundle|not (in|include|download|go|ship|reach|part|send)|smaller|less (js|javascript)|\\bzero|never|bundle size'], ['No state, no clicks', 'state|click|event|\\bhook|interact|onclick|browser api'], ['"use client|client component|boundary" starts client code', 'use client']],
    src: 'https://react.dev/reference/rsc/use-client',
  },

  {
    id: 'react-compiler', level: 3,
    q: 'What does the React Compiler do? Do we still need memo and useMemo?',
    a: 'It is a build tool that adds memoization for me. After the build, React skips the parts whose values did not change. So in new code I rarely write memo, useMemo or useCallback. It is optional, stable since October 2025, and it needs code that follows the rules of React.',
    pic: { kind: 'tree', tree: 'FriendList(Count,Friend 1,Friend 2,InviteButton)',
      steps: [
        { now: ['FriendList'], tag: { FriendList: 'online: 3 to 4' }, say: 'Only the number of online friends changes.' },
        { now: ['FriendList'], good: ['Count'], bad: ['Friend 1', 'Friend 2', 'InviteButton'], tag: { FriendList: 'no compiler' }, say: 'Without the compiler all children render again.' },
        { now: ['FriendList'], off: ['Friend 1', 'Friend 2', 'InviteButton', 'Count'], tag: { FriendList: 'compiler at build' }, say: 'The compiler finds out which part uses which value.' },
        { now: ['FriendList'], good: ['Count'], off: ['Friend 1', 'Friend 2', 'InviteButton'], tag: { FriendList: 'with compiler' }, say: 'Now only Count renders. You wrote no memo.' },
      ] },
    code: `// You write only this. No memo, no useMemo.
function FriendList({ friends }) {
  const online = useOnlineCount();
  return (
    <>
      <Count value={online} />
      {friends.map(f => <Friend key={f.id} friend={f} />)}
      <InviteButton />
    </>
  );
}`, lang: 'jsx',
    trap: 'useMemo and useCallback are not gone. They still help when you need exact control, for example for a value in the array of an effect.',
    points: [['A build tool', 'build|\\bbabel|compile.?time|\\bplugin|build time'], ['It adds memoization for you', 'memoiz|for me|automatic|\\bcach|optimi|automatically|not recalculat'], ['You rarely write memo by hand', 'rarely|no longer|less|mostly|most(ly)? (of the time)?|not (need|write|have|necessary)|do not write|no need|sometimes|escape hatch|largely|precise|exact control'], ['Code must follow the rules of React', 'rules|\\bpure|eslint|\\blint|mutat|purity|follow|bail']],
    src: 'https://react.dev/learn/react-compiler/introduction',
  },

  {
    id: 'react-activity', level: 3,
    q: 'What is Activity, and why not hide a tab with && or with CSS?',
    a: 'Activity hides a part of the page but keeps its state and its DOM. While it is hidden, its effects are cleaned up and its updates have low priority. With && the state is lost. With CSS alone the effects keep running. It is in React since 19.2.',
    pic: { kind: 'compare', heads: ['open && <Tab />', 'CSS display: none', '<Activity>'],
      rows: [['Keeps state and typed text', 'no', 'yes', 'yes'], ['Stops effects when hidden', 'yes', 'no', 'yes'], ['Hidden updates can wait', 'nothing to update', 'no', 'yes'], ['Can prepare a tab before', 'no', 'yes, but slows page', 'yes']],
      say: ['With && the tab is removed. Your text is gone.', 'With CSS a hidden timer or connection keeps running.', 'Activity works on hidden parts only when React has time.', 'Activity: state is kept, effects are stopped, low priority.'] },
    code: `<Activity mode={tab === 'home' ? 'visible' : 'hidden'}>
  <Home />
</Activity>
<Activity mode={tab === 'contact' ? 'visible' : 'hidden'}>
  <ContactForm />
</Activity>`, lang: 'jsx',
    trap: 'The hidden part stays in the DOM. A playing video does not stop by itself. Pause it in the cleanup of a layout effect.',
    points: [['Hides but keeps the state', 'keep|state|preserv|\\bstays?|\\bsave'], ['Effects are cleaned up', 'effect|unmount|\\bclean|\\bpause|subscri|timer'], ['Low priority while hidden', 'priority|background|\\bidle|low(er)? |\\bdefer|less important|pre-?render'], ['&& loses the state', 'lost|lose|remove|unmount|destroy|\\breset|\\bgone|discard|throws?|still run|keeps? running|remov']],
    src: 'https://react.dev/reference/react/Activity',
  },

  {
    id: 'view-transition', level: 3,
    q: 'How do you animate a change with ViewTransition?',
    a: 'I put the element inside ViewTransition and change the state inside startTransition. The browser keeps a picture of the old view, React updates the page, and the browser animates from old to new. It is stable since React 19.3. A normal set call does not animate.',
    pic: { kind: 'flow',
      boxes: [['startTransition', 'setOpen(true)'], ['Old picture', 'The browser takes it'], ['React updates', 'The DOM changes'], ['New view', 'The browser looks again'], ['Animation', 'A soft fade, or your CSS']],
      steps: [
        { at: 0, say: 'The state changes inside startTransition.' },
        { at: 1, say: 'The browser takes a picture of the old view.' },
        { at: 2, say: 'React changes the page.' },
        { at: 3, say: 'The browser looks at the new view.' },
        { at: 4, tone: 'good', say: 'The browser moves softly from the old picture to the new view.' },
      ] },
    code: `import { ViewTransition, startTransition } from 'react';

<button onClick={() => {
  startTransition(() => setOpen(o => !o));
}}>
  Details
</button>
{open && (
  <ViewTransition enter="slide-in">
    <Details />
  </ViewTransition>
)}`, lang: 'jsx',
    trap: 'React does not switch animations off for people who want less movement. Add a prefers-reduced-motion rule in your CSS.',
    points: [['Element inside ViewTransition', 'viewtransition'], ['Change inside startTransition', 'starttransition|transition'], ['The browser animates old to new', 'browser|old|animat|smooth|\\bfade|before and after|snapshot|\\bcss\\b|morph|cross']],
    src: 'https://react.dev/reference/react/ViewTransition',
  },

  {
    id: 'react-performance', level: 3,
    q: 'A React app is slow. How do you make it faster?',
    a: 'First I measure with the React Profiler and the browser tools, because a guess is often wrong. Then I fix the biggest problem: I move state down, skip renders, show only the visible rows of a long list, or split the code. Then I measure again.',
    pic: { kind: 'flow', loop: true,
      boxes: [['Measure', 'React Profiler, browser tools'], ['Find the reason', 'Which part is slow, and why?'], ['Fix one thing', 'Lower state, memo, fewer rows, less code'], ['Measure again', 'Is it really faster?']],
      steps: [
        { at: 0, say: 'Do not guess. Record the slow click in the Profiler.' },
        { at: 1, say: 'See which component is slow or renders too often.' },
        { at: 2, say: 'Fix the biggest problem, one thing at a time.' },
        { at: 3, tone: 'good', say: 'Measure again. Stop when the user feels no delay.' },
      ] },
    trap: 'Slow first load and slow clicks are two problems. For the load: less JavaScript, code splitting, smaller images. For clicks: fewer and cheaper renders. Measure a production build.',
    points: [['Measure first', 'measure|profil|\\bdevtools|\\bfind\\b|lighthouse'], ['Fewer renders', 'state down|skip|memo|re-?render|usememo|usecallback|compiler|unnecessary'], ['Only visible rows of a long list', 'visible|virtual|window|long list|pagina'], ['Split the code', 'split|lazy|\\bbundle|\\bchunk|dynamic|smaller']],
    src: 'https://legacy.reactjs.org/docs/optimizing-performance.html',
  },
];
