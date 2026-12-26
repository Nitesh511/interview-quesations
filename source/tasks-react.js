// "Build it" tasks for React. Every solution was run with React 19.3 (December 2026).
module.exports = [

  // ---------- Level 1 ----------

  {
    id: 'task-react-counter', level: 1,
    title: 'Build a counter and test it',
    ask: 'Build a counter with three buttons: minus, plus and Reset. It shows the number and never goes below 0. Then write two tests for it with React Testing Library.',
    must: ['The number starts at 0', 'Plus adds 1, minus takes 1 away, Reset gives 0', 'The minus button is disabled at 0', 'The tests click the buttons and check the text on the screen'],
    hint: 'One useState is enough. Use an updater function, c => c + 1. In the test, find the buttons with getByRole and their name.',
    solution: `// Counter.jsx
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button
        aria-label="Take 1 away"
        disabled={count === 0}
        onClick={() => setCount(c => c - 1)}
      >
        −
      </button>
      <output>{count}</output>
      <button aria-label="Add 1" onClick={() => setCount(c => c + 1)}>
        +
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Counter.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import '@testing-library/jest-dom/vitest';
import Counter from './Counter.jsx';

test('adds 1 for each click, and Reset gives 0', async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole('button', { name: 'Add 1' }));
  await user.click(screen.getByRole('button', { name: 'Add 1' }));
  expect(screen.getByRole('status')).toHaveTextContent('2');

  await user.click(screen.getByRole('button', { name: 'Reset' }));
  expect(screen.getByRole('status')).toHaveTextContent('0');
});

test('does not go below 0', () => {
  render(<Counter />);
  expect(screen.getByRole('button', { name: 'Take 1 away' })).toBeDisabled();
});`,
    why: 'The tests do what a user does: click a button and read the screen. They know nothing about useState, so you can change the inside later and the tests still work. The output tag has the role "status", so screen readers say the new number.',
  },

  {
    id: 'task-react-search-list', level: 1,
    title: 'Filter a list while typing',
    ask: 'You get a list of products. Show a search field above it. While the user types, show only the products whose name has this text. Big and small letters are the same. Show a message when nothing is found.',
    must: ['The input is controlled and has a label', 'Only the text is state', 'No useEffect', 'A message appears when nothing matches'],
    hint: 'The visible list is not state. You can calculate it in every render from the products and the text.',
    solution: `import { useState } from 'react';

export default function ProductSearch({ products }) {
  const [text, setText] = useState('');

  // Calculated in every render. It can never be out of date.
  const wanted = text.trim().toLowerCase();
  const visible = products.filter(p =>
    p.name.toLowerCase().includes(wanted));

  return (
    <>
      <label>
        Search{' '}
        <input
          type="search"
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </label>

      {visible.length > 0 ? (
        <ul>
          {visible.map(p => <li key={p.id}>{p.name}</li>)}
        </ul>
      ) : (
        <p>Nothing found for “{text}”.</p>
      )}
    </>
  );
}`,
    why: 'A common mistake is a second state for the filtered list and an effect that updates it. Then React renders two times, and the two states can disagree. If you can calculate a value from other values, do not put it in state.',
    pic: { kind: 'flow', loop: true,
      boxes: [['You type', 'Text: "te"'], ['setText', 'The only state'], ['filter()', 'Runs in the render'], ['List', 'Only tea']],
      steps: [
        { at: 0, say: 'You type two letters.' },
        { at: 1, say: 'Only the text is saved as state.' },
        { at: 2, say: 'The render filters the products with this text.' },
        { at: 3, tone: 'good', say: 'The list always fits the text. No effect is needed.' },
      ] },
  },

  {
    id: 'task-react-todo', level: 1,
    title: 'Build a to-do list with filters',
    ask: 'Build a to-do list. The user can add a task, mark it as done and delete it. Three buttons choose what is shown: all, active or done. Show how many tasks are still open. This is the most common live task in React interviews.',
    must: ['An empty text adds nothing', 'After adding, the input is empty again', 'Every change makes a new array', 'The id is the key, not the index', 'The visible list and the number are calculated, not state'],
    hint: 'Keep two states: todos and filter. Add with a copy, change with map, delete with filter.',
    solution: `import { useState } from 'react';

const FILTERS = {
  all: () => true,
  active: todo => !todo.done,
  done: todo => todo.done,
};

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  function add(formData) {
    const text = formData.get('text').trim();
    if (text === '') return;
    // make the id here: an updater must be pure
    const todo = { id: crypto.randomUUID(), text, done: false };
    setTodos(old => [...old, todo]);
  }
  function toggle(id) {
    setTodos(old => old.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo));
  }
  function remove(id) {
    setTodos(old => old.filter(todo => todo.id !== id));
  }

  const visible = todos.filter(FILTERS[filter]);
  const open = todos.filter(FILTERS.active).length;

  return (
    <section>
      {/* React empties the form after the action */}
      <form action={add}>
        <label>New task <input name="text" /></label>
        <button>Add</button>
      </form>

      {Object.keys(FILTERS).map(name => (
        <button
          key={name}
          aria-pressed={filter === name}
          onClick={() => setFilter(name)}
        >
          {name}
        </button>
      ))}

      <ul>
        {visible.map(todo => (
          <li key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo.id)}
              />
              {todo.text}
            </label>
            <button onClick={() => remove(todo.id)}>
              Delete {todo.text}
            </button>
          </li>
        ))}
      </ul>
      <p>{open} open</p>
    </section>
  );
}`,
    why: 'Interviewers look at three things: do you copy the array, do you use a real id as the key, and do you keep state small. The action prop needs React 19. In older code you see onSubmit with preventDefault and a controlled input.',
    pic: { kind: 'tree', tree: 'TodoApp(Form,Filter buttons,List(Task 1,Task 2))',
      steps: [
        { now: ['TodoApp'], tag: { TodoApp: 'todos, filter' }, say: 'All state is in one place: the tasks and the filter.' },
        { now: ['Form'], tag: { Form: 'add' }, say: 'The form adds: a copy with one more task.' },
        { now: ['Task 1'], tag: { 'Task 1': 'toggle, remove' }, say: 'A task calls toggle (map) or remove (filter).' },
        { now: ['Filter buttons'], tag: { 'Filter buttons': 'setFilter' }, say: 'A filter button changes only the filter.' },
        { good: ['TodoApp', 'List', 'Task 1', 'Task 2'], tag: { List: 'calculated' }, say: 'The visible list is calculated from both. It is not state.' },
      ] },
  },

  // ---------- Level 2 ----------

  {
    id: 'task-react-timer', level: 2,
    title: 'Build a timer with Start, Pause and Reset',
    ask: 'Build a stopwatch that shows seconds with one decimal. Start begins to count, Pause stops, Start goes on from the same time, and Reset gives 0.0. The time must stay right even when the browser tab was in the background.',
    must: ['Only one interval runs at a time', 'The interval is cleared on pause and when the component is removed', 'It uses the clock, not the number of ticks', 'It goes on from the paused time'],
    hint: 'Browsers slow down intervals in the background. Save the moment of the start with Date.now() and calculate the difference.',
    solution: `import { useEffect, useState } from 'react';

export default function Stopwatch() {
  const [startedAt, setStartedAt] = useState(null); // null: not running
  const [now, setNow] = useState(0);
  const [saved, setSaved] = useState(0); // time before the last pause

  const running = startedAt !== null;
  const ms = saved + (running ? now - startedAt : 0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [running]);

  function start() {
    setStartedAt(Date.now());
    setNow(Date.now());
  }
  function pause() {
    setSaved(saved + Date.now() - startedAt);
    setStartedAt(null);
  }
  function reset() {
    setSaved(0);
    setStartedAt(null);
  }

  return (
    <div>
      <p role="timer">{(Math.max(0, ms) / 1000).toFixed(1)}</p>
      <button onClick={running ? pause : start}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
    why: 'setCount(count + 1) in an interval has two problems: the old count (stale closure) and a clock that is not exact. Here the interval only asks "what time is it?", so a late tick does no harm. The cleanup stops the interval on pause and on removal.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'Interval', bars: [[0, 4, 'ticks', 'now'], [7, 10, 'ticks', 'now']] },
        { name: 'Shown time', bars: [[0, 4, '0 to 4', 'good'], [4, 7, 'stays 4', 'wait'], [7, 10, '4 to 7', 'good']] },
      ],
      marks: [[0, 'Start'], [4, 'Pause'], [7, 'Start']],
      steps: [
        { at: 4, say: 'Start: the time is now minus the start time.' },
        { at: 7, say: 'Pause: save 4 seconds and clear the interval.' },
        { at: 10, say: 'Start again: 4 saved seconds plus the new part.' },
      ] },
  },

  {
    id: 'task-react-tabs', level: 2,
    title: 'Build tabs that work with the keyboard',
    ask: 'Build a Tabs component. It gets a list of titles and contents and shows one content at a time. It must work with a screen reader and with the keyboard: the arrow keys, Home and End move between the tabs.',
    must: ['The roles tablist, tab and tabpanel', 'aria-selected shows the active tab', 'The Tab key stops only at the active tab', 'After the last tab the right arrow goes to the first one', 'The ids are unique when the component is used two times'],
    hint: 'Give only the active tab tabIndex 0 and all others -1. Keep the buttons in a ref, so that you can set the focus. useId makes the ids.',
    solution: `import { useId, useRef, useState } from 'react';

export default function Tabs({ label, tabs }) {
  const [active, setActive] = useState(0);
  const buttons = useRef([]);
  const id = useId();

  function onKeyDown(event) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next].focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.title}
            ref={node => { buttons.current[i] = node; }}
            type="button"
            role="tab"
            id={id + '-tab-' + i}
            aria-selected={i === active}
            aria-controls={id + '-panel'}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={id + '-panel'}
        aria-labelledby={id + '-tab-' + active}
        tabIndex={0}
      >
        {tabs[active].content}
      </div>
    </div>
  );
}`,
    why: 'The clicks are the easy part. In companies abroad the keyboard and the roles often decide. Ask one question before you start: must the text in a hidden tab stay? Here it is lost. If it must stay, render all panels and hide them with Activity.',
    pic: { kind: 'lanes', lanes: ['Tab 1', 'Tab 2', 'Tab 3'],
      steps: [
        { put: [['+active', 'tabIndex 0'], ['tabIndex -1'], ['tabIndex -1 ']], say: 'The Tab key stops one time, at the active tab.' },
        { put: [['tabIndex -1'], ['+active', 'tabIndex 0'], ['tabIndex -1 ']], say: 'Arrow right: tab 2 is active and gets the focus.' },
        { put: [['tabIndex -1'], ['tabIndex -1 '], ['+active', 'tabIndex 0']], say: 'End: the last tab. Arrow right from here goes to tab 1.' },
      ] },
  },

  {
    id: 'task-react-use-debounce', level: 2,
    title: 'Write a useDebounce hook for a search',
    ask: 'Write a hook useDebounce(value, ms). It gives back the value only after it did not change for ms milliseconds. Use it in a search field, so that a request goes out when the user stops typing, not for each letter.',
    must: ['The input shows every letter at once', 'The old timer is cleared when the value changes', 'The timer is cleared when the component is removed', 'Only one search for one word'],
    hint: 'Keep a second state for the late value. Set it in a timer inside an effect. The cleanup of the effect clears the timer.',
    solution: `import { useEffect, useState } from 'react';

export function useDebounce(value, ms = 400) {
  const [late, setLate] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setLate(value), ms);
    return () => clearTimeout(timer); // a new letter stops the old timer
  }, [value, ms]);

  return late;
}

export default function Search({ onSearch }) {
  const [text, setText] = useState('');
  const query = useDebounce(text, 400);

  useEffect(() => {
    if (query !== '') onSearch(query);
  }, [query, onSearch]);

  return (
    <label>
      Search{' '}
      <input value={text} onChange={e => setText(e.target.value)} />
    </label>
  );
}`,
    why: 'Each letter makes a new render. The effect starts a new timer, and the cleanup has already stopped the old one. Only the last timer reaches its end. Interviewers then ask about useDeferredValue: it helps when the render is slow, but it does not make fewer requests.',
    pic: { kind: 'time', end: 10,
      rows: [
        { name: 'You type', bars: [[0, 1, 't', 'now'], [1, 2, 'te', 'now'], [2, 3, 'tea', 'now']] },
        { name: 'Timer', bars: [[1, 2, 'stop', 'off'], [2, 3, 'stop', 'off'], [3, 7, '400 ms', 'wait']] },
        { name: 'Request', bars: [[7, 10, 'tea', 'good']] },
      ],
      steps: [
        { at: 3, say: 'Each letter stops the timer of the letter before.' },
        { at: 7, say: 'You stop typing. Now one timer reaches its end.' },
        { at: 10, say: 'Three letters, but only one request.' },
      ] },
  },

  {
    id: 'task-react-use-fetch', level: 2,
    title: 'Write a useFetch hook',
    ask: 'Write a hook useFetch(url) that gives back data, error and loading. When the url changes, it loads again. An old, slow answer must never replace a newer one. Use the hook in a small user card.',
    must: ['loading is true at once after the url changes', 'A status such as 404 is an error', 'The old request is aborted in the cleanup', 'An abort is not shown as an error'],
    hint: 'fetch does not fail for 404, so check res.ok. Save the url together with the answer. Then "loading" is only: this answer is not for the current url.',
    solution: `import { useEffect, useState } from 'react';

export function useFetch(url) {
  const [answer, setAnswer] = useState({ url: null });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('The server said ' + res.status);
        const data = await res.json();
        setAnswer({ url, data });
      } catch (error) {
        if (!controller.signal.aborted) setAnswer({ url, error });
      }
    }
    load();
    return () => controller.abort();
  }, [url]);

  // An answer for another url does not count
  if (answer.url !== url) return { loading: true };
  return { loading: false, data: answer.data, error: answer.error };
}

export default function UserCard({ id }) {
  const { data, error, loading } = useFetch('/api/users/' + id);

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <h2>{data.name}</h2>;
}`,
    why: 'Three separate states for data, error and loading are easy to mix up. Here one state holds the answer and its url, and the rest is calculated. Say also what is missing: a cache, a retry, no double requests. That is why real projects use TanStack Query or a framework.',
    pic: { kind: 'lanes', lanes: ['Current url', 'Saved answer', 'The hook gives'],
      steps: [
        { put: [['/users/1'], ['nothing yet'], ['loading: true']], say: 'There is no answer for this url yet. So it is loading.' },
        { put: [['/users/1'], ['for 1: Asha'], ['+data: Asha']], say: 'The url and the answer fit together. Show the data.' },
        { put: [['/users/2'], ['for 1: Asha'], ['loading: true']], say: 'The url changes. The old answer does not fit any more.' },
        { put: [['/users/2'], ['for 2: Bina'], ['+data: Bina']], say: 'Only an answer for the current url is ever shown.' },
      ] },
  },

  {
    id: 'task-react-cart', level: 2,
    title: 'Build a shopping cart with useReducer',
    ask: 'Show a list of products with a price and an Add button. The cart below shows each chosen product with its number, a minus and a plus button, and the total. When the number reaches 0, the product leaves the cart.',
    must: ['One reducer handles all changes', 'The reducer never changes the old state', 'The total is calculated, not saved', 'An empty cart shows a message'],
    hint: 'Keep only the numbers in state, for example { tea: 2 }. Names and prices are already in the products.',
    solution: `import { useReducer } from 'react';

// cart looks like this: { tea: 2, rice: 1 }
export function cartReducer(cart, action) {
  const count = cart[action.id] ?? 0;
  switch (action.type) {
    case 'add':
      return { ...cart, [action.id]: count + 1 };
    case 'take':
      return { ...cart, [action.id]: Math.max(0, count - 1) };
    case 'empty':
      return {};
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

export default function Shop({ products }) {
  const [cart, dispatch] = useReducer(cartReducer, {});

  const rows = products.filter(p => cart[p.id] > 0);
  const total = rows.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  return (
    <>
      <ul aria-label="Products">
        {products.map(p => (
          <li key={p.id}>
            {p.name}, Rs {p.price}{' '}
            <button onClick={() => dispatch({ type: 'add', id: p.id })}>
              Add {p.name}
            </button>
          </li>
        ))}
      </ul>

      <h2>Cart</h2>
      {rows.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <ul aria-label="Cart">
            {rows.map(p => (
              <li key={p.id}>
                {p.name}: {cart[p.id]}{' '}
                <button
                  aria-label={'One less ' + p.name}
                  onClick={() => dispatch({ type: 'take', id: p.id })}
                >−</button>
                <button
                  aria-label={'One more ' + p.name}
                  onClick={() => dispatch({ type: 'add', id: p.id })}
                >+</button>
              </li>
            ))}
          </ul>
          <p>Total: Rs {total}</p>
          <button onClick={() => dispatch({ type: 'empty' })}>
            Empty the cart
          </button>
        </>
      )}
    </>
  );
}`,
    why: 'The reducer is a plain function, so you can test it without React. The state holds only what the page cannot know: how many. If a price changes, the total is right in the next render. In a real shop the server must calculate the total again.',
    pic: { kind: 'lanes', lanes: ['Action', 'State', 'Calculated'],
      steps: [
        { put: [['none yet'], ['{ }'], ['cart is empty']], say: 'The state is an empty object.' },
        { put: [['add tea'], ['{ tea: 1 }'], ['total: Rs 50']], say: 'Add: the reducer returns a new object with tea: 1.' },
        { put: [['add tea again'], ['{ tea: 2 }'], ['total: Rs 100']], say: 'The number goes up. The total is calculated in the render.' },
        { put: [['take, take'], ['{ tea: 0 }'], ['+cart is empty']], say: 'At 0 the product is not shown. Only numbers are in the state.' },
      ] },
  },

  {
    id: 'task-react-chat', level: 2,
    title: 'Build a chat screen',
    ask: 'Build a chat screen. You get an object chat with two functions: chat.subscribe(callback) gives you new messages and returns a function to stop, and chat.send(text) sends one. Show all messages, a field and a Send button. The newest message is always visible.',
    must: ['Enter sends the message, and the field is empty after that', 'An empty message is not sent', 'The subscription stops when the component is removed', 'The list scrolls to the newest message', 'A screen reader hears new messages'],
    hint: 'Subscribe in an effect and return the stop function. A form sends on Enter without extra code. Scroll in an effect that depends on the messages.',
    solution: `import { useEffect, useRef, useState } from 'react';

export default function Chat({ chat }) {
  const [messages, setMessages] = useState([]);
  const listRef = useRef(null);

  // 1. Listen while the component is on the screen
  useEffect(() => {
    const stop = chat.subscribe(message => {
      setMessages(old => [...old, message]);
    });
    return stop;
  }, [chat]);

  // 2. After each new message go to the end of the list
  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  function send(formData) {
    const text = formData.get('text').trim();
    if (text !== '') chat.send(text);
  }

  return (
    <section>
      <div
        ref={listRef}
        role="log"
        aria-label="Messages"
        tabIndex={0}
        style={{ height: 240, overflowY: 'auto' }}
      >
        {messages.map(m => (
          <p key={m.id}><b>{m.from}:</b> {m.text}</p>
        ))}
      </div>
      <form action={send}>
        <label>Message <input name="text" autoComplete="off" /></label>
        <button>Send</button>
      </form>
    </section>
  );
}`,
    why: 'Two effects, because they do two different jobs: listen, and scroll. The updater function is needed: the callback is made one time and must not use an old list. A good next question to ask: what if the user has scrolled up to read? Then do not scroll down.',
  },

  {
    id: 'task-react-theme', level: 2,
    title: 'Share a theme with context',
    ask: 'Make a light and a dark theme that every component can read. Write a ThemeProvider, a hook useTheme and a button that changes the theme. If somebody uses useTheme outside the provider, they get a clear error.',
    must: ['No component between passes the theme on', 'useTheme gives the theme and a function to change it', 'A clear error outside the provider', 'Components in the middle do not render when the theme changes'],
    hint: 'Give createContext the default value null. In the hook, throw an error when you get null. Let the provider take children.',
    solution: `import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  function toggle() {
    setTheme(old => (old === 'light' ? 'dark' : 'light'));
  }

  return (
    <ThemeContext value={{ theme, toggle }}>
      {children}
    </ThemeContext>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (value === null) {
    throw new Error('useTheme needs a ThemeProvider above it');
  }
  return value;
}

function ThemeButton() {
  const { theme, toggle } = useTheme();
  return <button onClick={toggle}>Theme: {theme}</button>;
}

function Page() { // knows nothing about the theme
  return <main><ThemeButton /></main>;
}

export default function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  );
}`,
    why: 'Page is made in App and given to the provider as children. When the theme changes, only the provider and the readers render, not Page. If the provider itself has a parent that renders often, keep the value stable with useMemo, or use the React Compiler.',
    pic: { kind: 'tree', tree: 'App(ThemeProvider(Page(ThemeButton)))',
      steps: [
        { now: ['ThemeProvider'], tag: { ThemeProvider: 'theme: light' }, say: 'The provider holds the state.' },
        { now: ['ThemeButton'], tag: { ThemeButton: 'useTheme()' }, say: 'The button reads it with the hook. Page passes nothing on.' },
        { now: ['ThemeProvider'], good: ['ThemeButton'], off: ['App', 'Page'], tag: { ThemeProvider: 'theme: dark' }, say: 'A click changes the theme. Only the provider and the reader render.' },
      ] },
  },

  {
    id: 'task-react-modal', level: 2,
    title: 'Build a modal dialog',
    ask: 'Build a Modal with the props open, onClose, title and children. Escape, the Close button and a click next to the dialog close it. The keyboard must stay inside while it is open. After closing, the focus goes back to the button that opened it.',
    must: ['The page behind cannot be used while it is open', 'Escape, the button and a click outside call onClose once', 'The dialog has a name for screen readers', 'The focus goes back after closing'],
    hint: 'Do not write a focus trap yourself. The dialog element with showModal() does most of this work. Call it in an effect when open changes.',
    solution: `import { useEffect, useId, useRef } from 'react';

// CSS: dialog { padding: 0 }   .modal-body { padding: 24px }
export default function Modal({ open, onClose, title, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose} // runs once for every way to close
      onClick={event => {
        // the dialog itself, not its content: the click was outside
        if (event.target === ref.current) ref.current.close();
      }}
    >
      <div className="modal-body">
        <h2 id={titleId}>{title}</h2>
        {children}
        <button type="button" onClick={() => ref.current.close()}>
          Close
        </button>
      </div>
    </dialog>
  );
}`,
    why: 'The older answer is createPortal, a z-index, a key listener and a hand-made focus trap. Know it, because interviewers still ask. Today the browser does it: showModal() puts the dialog above everything, blocks the page behind, closes on Escape and gives the focus back.',
    pic: { kind: 'compare', heads: ['Portal by hand', 'dialog, showModal()'],
      rows: [['Above everything', 'portal and z-index', 'yes'], ['Escape closes it', 'your own listener', 'yes'], ['Page behind is blocked', 'your own code', 'yes'], ['Focus goes back', 'your own code', 'yes']],
      say: ['The browser puts an open dialog in the top layer.', 'Escape works. You only listen to the close event.', 'Clicks and the Tab key cannot reach the page behind.', 'The browser gives all of this. You write one effect.'] },
  },

  {
    id: 'task-react-table-modal', level: 2,
    title: 'Show API data as a table in a modal',
    ask: 'The page has a button "Show users". It opens a modal and loads users from /api/users. The modal shows a table with name and email. Show a loading text, an error and a text for an empty list. If the user closes the modal, stop the request.',
    must: ['Load only when the modal is open', 'Loading, error, empty list and table are four different views', 'Closing stops the request', 'A real table with header cells'],
    hint: 'Make two components. The table component loads its own data in an effect. Render it only while the modal is open, so its cleanup can stop the request.',
    solution: `import { useEffect, useRef, useState } from 'react';

function UserTable() {
  const [result, setResult] = useState({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch('/api/users', { signal: controller.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setResult({ status: 'ready', users: await res.json() });
      } catch {
        if (!controller.signal.aborted) setResult({ status: 'error' });
      }
    }
    load();
    return () => controller.abort(); // the modal was closed
  }, []);

  if (result.status === 'loading') return <p role="status">Loading…</p>;
  if (result.status === 'error') return <p role="alert">Could not load the users.</p>;
  if (result.users.length === 0) return <p>There are no users yet.</p>;

  return (
    <table>
      <thead>
        <tr><th scope="col">Name</th><th scope="col">Email</th></tr>
      </thead>
      <tbody>
        {result.users.map(user => (
          <tr key={user.id}><td>{user.name}</td><td>{user.email}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function UsersPage() {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);

  function show() {
    dialog.current.showModal();
    setOpen(true);
  }

  return (
    <>
      <button type="button" onClick={show}>Show users</button>
      <dialog ref={dialog} aria-labelledby="users-title" onClose={() => setOpen(false)}>
        <h2 id="users-title">Users</h2>
        {open && <UserTable />}
        <button type="button" onClick={() => dialog.current.close()}>Close</button>
      </dialog>
    </>
  );
}`,
    why: 'One status value makes impossible mixes impossible, such as loading and error together. The table exists only while the modal is open, so opening loads fresh data and closing runs the cleanup. In a bigger app say that you would use TanStack Query, so the second opening shows saved data at once.',
    pic: { kind: 'time', end: 12,
      rows: [
        { name: 'Modal', bars: [[1, 12, 'open', 'now']] },
        { name: 'Request', bars: [[1, 6, 'users', 'now']] },
        { name: 'You see', bars: [[1, 6, 'Loading…', 'wait'], [6, 12, 'table', 'good']] },
        { name: 'If it fails', bars: [[1, 6, 'Loading…', 'wait'], [6, 12, 'error text', 'bad']] },
      ],
      marks: [[1, 'Show users'], [6, 'Answer']],
      steps: [
        { at: 1, say: 'Before the click there is no request.' },
        { at: 4, say: 'The modal opens. The table part starts the request.' },
        { at: 8, say: 'The answer arrives: a table, or an error text.' },
        { at: 12, say: 'Four views: loading, error, empty, table. Closing stops the request.' },
      ] },
  },

  {
    id: 'task-react-form', level: 2,
    title: 'Build a sign-up form with errors',
    ask: 'Build a sign-up form with email and password. Check both fields when the user sends the form and show an error next to the field. While the request runs, the button is disabled. If the server says no, show its message. The email must not disappear after an error.',
    must: ['Use a form action with useActionState', 'Every error is connected to its input', 'The button is disabled while waiting', 'The email stays after an error', 'A message after success'],
    hint: 'Return the values and the errors from the action. Use the returned email as defaultValue, because React empties the form after an action.',
    solution: `import { useActionState, useId } from 'react';

function check({ email, password }) {
  const errors = {};
  if (!/^\\S+@\\S+$/.test(email)) errors.email = 'Write a full email.';
  if (password.length < 12) errors.password = 'Use 12 letters or more.';
  return errors;
}

export default function SignUp({ signUp }) {
  const [state, action, isPending] = useActionState(
    async (lastState, formData) => {
      const values = Object.fromEntries(formData);
      const errors = check(values);
      if (Object.keys(errors).length === 0) {
        try {
          await signUp(values);
          return { done: true };
        } catch (error) {
          errors.form = error.message;
        }
      }
      return { email: values.email, errors };
    },
    {}
  );

  if (state.done) return <p role="status">Your account is ready.</p>;

  return (
    <form action={action} noValidate>
      <Field label="Email" name="email" type="email"
        defaultValue={state.email} error={state.errors?.email} />
      <Field label="Password" name="password" type="password"
        error={state.errors?.password} />
      {state.errors?.form && <p role="alert">{state.errors.form}</p>}
      <button disabled={isPending}>
        {isPending ? 'Please wait…' : 'Sign up'}
      </button>
    </form>
  );
}

function Field({ label, error, ...rest }) {
  const id = useId();
  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <input {...rest} id={id} aria-invalid={Boolean(error)}
        aria-describedby={error ? id + '-error' : undefined} />
      {error && <span id={id + '-error'} role="alert">{error}</span>}
    </p>
  );
}`,
    why: 'There is no state for each field, no preventDefault and no loading flag: the action does it. For very big forms many teams use React Hook Form. And always say: the check in the browser is only for the user. The server must check again.',
    pic: { kind: 'flow',
      boxes: [['Send', 'The browser collects the fields'], ['Check', 'Is something wrong?'], ['Request', 'isPending is true'], ['Return', 'errors, or done: true'], ['Page', 'Errors next to the fields']],
      steps: [
        { at: 0, say: 'The user sends the form.' },
        { at: 1, say: 'First check the fields. With an error, stop here.' },
        { at: 2, say: 'All good: ask the server. The button is disabled.' },
        { at: 3, say: 'The action returns the errors or the success.' },
        { at: 4, tone: 'good', say: 'One returned object draws the whole result.' },
      ] },
  },

  // ---------- Level 3 ----------

  {
    id: 'task-react-infinite-scroll', level: 3,
    title: 'Build infinite scroll',
    ask: 'You get loadPage(number), which gives a promise with { items, hasMore }. Show the items. When the user comes near the end of the list, load the next page. It must also work when one page is shorter than the screen, and when a request fails.',
    must: ['Never two requests for the same page', 'It stops when there is no next page', 'After an error the user can try again', 'It works without scrolling, with the keyboard'],
    hint: 'Watch a "Load more" button at the end with IntersectionObserver. After each page, observe it again. Then a short page also loads the next one.',
    solution: `import { useEffect, useEffectEvent, useRef, useState } from 'react';

export default function PhotoList({ loadPage }) {
  const [pages, setPages] = useState([]);
  const [status, setStatus] = useState('ready'); // loading, error, end
  const buttonRef = useRef(null);

  async function loadMore() {
    setStatus('loading');
    try {
      const { items, hasMore } = await loadPage(pages.length + 1);
      setPages(old => [...old, items]);
      setStatus(hasMore ? 'ready' : 'end');
    } catch {
      setStatus('error');
    }
  }

  const onNearEnd = useEffectEvent(() => {
    if (status === 'ready') loadMore();
  });

  useEffect(() => {
    if (buttonRef.current === null) return; // the end
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) onNearEnd();
    }, { rootMargin: '300px' }); // start a little before the end
    observer.observe(buttonRef.current);
    return () => observer.disconnect();
  }, [pages.length]); // look again after each page

  return (
    <>
      <ul>
        {pages.flat().map(p => <li key={p.id}>{p.title}</li>)}
      </ul>
      {status === 'error' && <p role="alert">This did not work.</p>}
      {status === 'end' ? <p>You have seen everything.</p> : (
        <button
          ref={buttonRef}
          disabled={status === 'loading'}
          onClick={loadMore}
        >
          {status === 'loading' ? 'Loading…'
            : status === 'error' ? 'Try again' : 'Load more'}
        </button>
      )}
    </>
  );
}`,
    why: 'IntersectionObserver is better than a scroll listener: the browser tells you when the end is near, and scrolling stays smooth. The button is the thing that we watch, and it also works for the keyboard and after an error. For thousands of rows add virtualization.',
    pic: { kind: 'flow', loop: true,
      boxes: [['End is near', 'The observer sees the button'], ['Load page 2', 'status: loading'], ['Add the rows', 'The list is longer'], ['Button moves down', 'Observe it again']],
      steps: [
        { at: 0, say: 'The button comes near the screen.' },
        { at: 1, say: 'Load one page. While loading, nothing else starts.' },
        { at: 2, say: 'Put the new items at the end of the list.' },
        { at: 3, tone: 'good', say: 'The button is now lower. Watch it again, until the end.' },
      ] },
  },

  {
    id: 'task-react-autocomplete', level: 3,
    title: 'Build a search field with suggestions',
    ask: 'Build a city search. You get search(text, signal), which gives a promise with a list of names. Wait 300 ms after the last letter, then show the suggestions. The user can choose with the mouse, or with arrow keys and Enter. Escape closes the list.',
    must: ['Only the newest answer is shown', 'The arrow keys go around, Enter chooses', 'Choosing a city starts no new search', 'The roles combobox, listbox and option', 'The focus stays in the input'],
    hint: 'Timer and AbortController live in one effect, and one cleanup stops both. Mark the active option with aria-activedescendant, so the focus never leaves the input.',
    solution: `import { useEffect, useId, useState } from 'react';

// Give a stable function as search, for example one made outside React
export default function CitySearch({ search }) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(-1); // -1: no option
  const id = useId();

  useEffect(() => {
    if (!open || text.trim() === '') return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      const found = await search(text, controller.signal)
        .catch(() => []);
      if (controller.signal.aborted) return; // an old answer
      setItems(found);
      setActive(-1);
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text, open, search]);

  const shown = open && text.trim() !== '' ? items : [];

  function choose(item) {
    setText(item);
    setItems([]);
    setOpen(false);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') setOpen(false);
    if (shown.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((active + 1) % shown.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active <= 0 ? shown.length - 1 : active - 1);
    } else if (event.key === 'Enter' && active >= 0) {
      event.preventDefault();
      choose(shown[active]);
    }
  }

  return (
    <div>
      <label htmlFor={id}>City</label>
      <input
        id={id}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={shown.length > 0}
        aria-controls={id + '-list'}
        aria-activedescendant={active >= 0 && shown.length > 0
          ? id + '-' + active : undefined}
        autoComplete="off"
        value={text}
        onChange={e => {
          setText(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      />
      <ul id={id + '-list'} role="listbox" aria-label="Cities"
        hidden={shown.length === 0}>
        {shown.map((item, i) => (
          <li
            key={item}
            id={id + '-' + i}
            role="option"
            aria-selected={i === active}
            onMouseDown={e => e.preventDefault()} // keep the focus
            onClick={() => choose(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}`,
    why: 'This task joins many small topics: debounce, race conditions, keyboard and accessibility. First build it with a fixed list, then add the request, then the keys. Say aloud what you leave out, for example a message for errors or a cache.',
    pic: { kind: 'flow',
      boxes: [['Type', 'pok'], ['Wait 300 ms', 'A new letter starts again'], ['search()', 'Old requests are aborted'], ['List', 'Pokhara, Pokhariya'], ['Arrow and Enter', 'The focus stays in the input']],
      steps: [
        { at: 0, say: 'The input shows every letter at once.' },
        { at: 1, say: 'Each letter stops the old timer and starts a new one.' },
        { at: 2, say: 'One request goes out. An old answer is thrown away.' },
        { at: 3, say: 'The suggestions open below the input.' },
        { at: 4, tone: 'good', say: 'Arrow keys mark a city, Enter takes it.' },
      ] },
  },

  {
    id: 'task-react-own-hooks', level: 3,
    title: 'Write your own small useState and useMemo',
    ask: 'Without React, write a small render(Component), useState(first) and useMemo(make, deps). A component is a plain function that returns a text. The set function saves the value and renders again. Two hooks in one component must not mix their values.',
    must: ['Each hook call has its own place', 'The set function takes a value or an updater function', 'useMemo works again only when a dependency changes', 'Compare with Object.is'],
    hint: 'Keep one array for all hook values and a counter. render sets the counter to 0, and each hook call takes the next place.',
    solution: `const places = []; // one place for each hook call
let next = 0;     // the number of the next hook call
let current;      // the component to run

export let screen = '';

export function render(Component = current) {
  current = Component;
  next = 0; // start again from the first place
  screen = Component();
}

export function useState(first) {
  const place = next++;
  if (!(place in places)) {
    places[place] = typeof first === 'function' ? first() : first;
  }
  function set(value) {
    const old = places[place];
    const now = typeof value === 'function' ? value(old) : value;
    if (Object.is(old, now)) return;
    places[place] = now;
    render();
  }
  return [places[place], set];
}

export function useMemo(make, deps) {
  const place = next++;
  const old = places[place];
  if (old && deps.every((d, i) => Object.is(d, old.deps[i]))) {
    return old.value;
  }
  const value = make();
  places[place] = { deps, value };
  return value;
}`,
    why: 'Now you see why hooks may not stand in an if: only the order of the calls connects a hook with its place. Real React keeps these places for each component, not for the whole app, and it collects several updates into one render.',
    pic: { kind: 'lanes', lanes: ['Hook call', 'places', 'It gets'],
      steps: [
        { put: [['1st: useState(0)'], ['place 0: 0'], ['count = 0']], say: 'First render. The first hook takes place 0.' },
        { put: [['1st: useState(0)', '2nd: useMemo'], ['place 0: 0', 'place 1: 0'], ['count = 0', 'double = 0']], say: 'The second hook takes place 1.' },
        { put: [['set(5)'], ['place 0: 5', 'place 1: 0'], ['render()']], say: 'set changes place 0 and renders again from the start.' },
        { put: [['1st: useState(0)', '2nd: useMemo'], ['place 0: 5', 'place 1: 10'], ['+count = 5', '+double = 10']], say: 'Same order, same places. count changed, so useMemo works again.' },
      ] },
  },
];
