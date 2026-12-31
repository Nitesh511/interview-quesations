# Design

`assets/style.css` is the design. `source/prototype.html` shows every part with real content. Open it with `?only=home`, `topic`, `kinds`, `setup`, `ask`, `check`, `result`, `code` or `asked` to see one page; add `&wide=1` or `&theme=dark`. Copy the HTML from there.

## The idea

**This is a whiteboard in an interview room.** In a good interview you stand up and draw the answer. So the answer is on a board, the controls lie in the marker tray, and everything around the board is a quiet wall.

Four rules make every decision:

1. **White is only for what you look at or write on.** The board, code, text fields. The wall is grey, so the board is always the brightest thing on the page. In dark mode it is a black glass board in a dark room.
2. **Black writes. Four colours mean something.** Buttons, links, headings and the chosen item are black. Blue, green, red and amber appear only when they tell a state. Never use them because a page looks empty.
3. **Print is a fact. Handwriting is a person.** The marker font is for the line under the picture, notes on the picture, and the answer that the person writes. Everything else is print.
4. **One loud thing.** The board has the frame, the shadow and the movement. No other part has a shadow, a glow, a gradient or a card. Lists are lines, not boxes.

## Colour

Every token is `light-dark(light, dark)` in `:root`. The page follows the system. `<html data-theme="light">` or `"dark">` wins over it.

| Token | Light | Dark | For |
|---|---|---|---|
| `--wall`, `--wall-2` | `#e6eaec` `#dae0e3` | `#1b2125` `#262e33` | page, and hover on the page |
| `--board` | `#ffffff` | `#0b0f12` | board, code, fields |
| `--tray` | `#c8d0d5` | `#323c43` | frame and tray |
| `--ink`, `--ink-2`, `--ink-3` | `#11171b` `#424d55` `#566169` | `#eef2f4` `#b7c2c9` `#94a1a9` | text, second text, not reached yet |
| `--line`, `--edge` | `#c3cbd0` `#76828a` | `#384249` `#6d7981` | lines, and the border of a control |
| `--now` | `#1857cc` | `#84b2ff` | happening now |
| `--good` | `#0b6b3b` | `#5bd498` | right, fast, known |
| `--bad` | `#b8232b` | `#ff938b` | wrong, slow |
| `--wait` | `#7d4b00`, fill `#f0a81e` | `#f6c057` | waiting, practise again |

Each tone also has `-fill`, `-on` (text on the fill) and `-wash` (a light background).

**Colour is never alone.** People who see colours differently must get the same answer:

| Tone | Shape |
|---|---|
| no tone | thin grey line, grey text: not reached yet |
| `done` | black line |
| `now` | the only solid block |
| `good` | light green, tick |
| `bad` | light red, cross |
| `wait` | dashed line, clock (on a time line: stripes) |
| `off` | dotted line, grey text |

Contrast, calculated for every pair in use: text is at least 4.5 to 1, borders and marks at least 3 to 1, in light and dark.

## Type

| Font | Where |
|---|---|
| Atkinson Hyperlegible Next | everything in print. Made for people with weak sight: `I l 1` and `O 0` never look the same. Good for code words and for people who read English as a second language |
| Atkinson Hyperlegible Mono | code only |
| Shantell Sans | the marker: `.board-say`, notes and marks in the picture, `.answer`, `.your-answer` |

All three are free (SIL Open Font License). Files and licences are in `assets/fonts/`, 127 KB together.

Sizes in rem: home title 2.5 to 4.5, page title 2.5, question 2.125 (phone 1.5), "Say this" 1.3125, board line 1.375, text 1.0625, small text 0.9375. On the board, text is 0.875 or more; only code on a phone and the four names in the box model are 0.8125. Text lines are at most about 70 letters.

## Space and form

- Steps: 4, 8, 12, 16, 24, 32, 48, 72, 112. More space above a heading than below it.
- Corners: 8 for controls and boxes, 5 for small marks. The tray is `--lip` wider than the board on each side; text under the board starts at the same line as the board (`margin-inline: var(--lip)`).
- Every button is at least 44 high. In the picture controls of a widget, 36 to 42.
- Widths: page 1360, question 1032. The menu closes under 1260, the question list closes under 900.
- **Names of CSS variables**: `board.js` writes `--step`, `--steps`, `--step-ms`, `--at`, `--time-ms` on the figure or the picture. Do not use these names for colours.
- **Pictures react to the width of their board, not of the window** (`@container board`). The same markup works on a phone, in the two columns of `pictures.html`, and on the home page.

## Movement

Something moves only when the answer changes. Nothing fades in when you scroll, nothing moves for decoration.

| Name | Time | For |
|---|---|---|
| `--quick` | 150 ms | hover, press |
| `--turn` | 260 ms | a thing changes its tone |
| `--move` | 420 ms | a thing goes to another place, an arrow is drawn |

`--out` for things that arrive, `--glide` for things that travel. Time lines move in a straight line, because time does.

With reduced motion the CSS stops all animation and transition. JavaScript must also skip its own movement and change the step at once.

## The board

- Set `data-state="playing | paused | ended"`. The CSS changes the icon of the play button. Buttons need no icon and no visible text, only `aria-label`; anything inside them is hidden.
- `data-run` on the figure while the time really runs. Set `--step-ms: 2600ms` on the figure: the current mark in the tray fills in that time. Without `data-run` it waits.
- Marks in the tray: passed `data-done` or `data-tone="done"`, current `aria-current="step"`. Give the current mark the tone of its step (`data-tone="good"` for a good last step). Without a tone it is blue.
- `<html class="js">` must be set in the head. Without it the menu and the question list stay open, so the page works without JavaScript.

## The kinds of picture

- **flow**: one row. Five or six boxes on a middle width make a U-turn: three to the right, down, then back. On a board under 640 pixels the boxes stand under each other. The gap holds the arrow, so it has a fixed size (`--gap`, with `!important`); when words are tight, make the padding smaller, not the gap. `svg.flow-arrow` is the last thing inside its `li`; it holds the grey path and `path.ink` with `pathLength="1"`, which is drawn when `data-on` is set. Loop: `data-loop="off"`, then `"on"` when the way back is used.
- **choose**: a question has round ends, a result has corners, so the difference needs no colour. The grey lines are always there; the black line grows over the way that is taken. Under 640 pixels the result stands under its question, and the yes line leaves from the no line.
- **compare**: ticks are round, crosses are square. All cells keep their place, so nothing jumps. The row that is explained is blue until the end. A column is never narrower than its longest word, so no word breaks. On a board under 640 pixels the row name stands above its cells.
- **tree**: draw 1 to 1 in pixels, text 16. Too narrow for the names: one name on each line, with steps to the right. Never make the text smaller. In `g.node`: `rect`, `text`, `g.badge` with `circle`, `.b-yes`, `.b-no`, `.b-wait`. `g.tag` is a handwritten note under or beside the node.
- **nest**: the name sits in the corner and becomes solid with the tone. Children stand side by side; on a phone, under each other.
- **lanes**: columns with a black line under the heading. A thing without a tone is simply there (black line). Give it `now` only in the step in which it moves. The running line of code is solid blue. Four columns with code become two by two.
- **time**: set only `--at` (0 to 1) on `.time`; bars, marks and the line follow it. Time for the move: `--time-ms`. A bar has `--from`, `--to`, and `--lane` when bars in one row overlap; the track then has `--lanes`. A mark has `--x`, `--row` when labels would touch, `--drop` for the length of its line.
- **live**: base style for the shadow root is in the script at the end of the prototype. It uses `--live-*`. Pages of the site also give `--now`, `--good`, `--bad`, `--wait` and their `-wash` to the shadow root.
- **widget**: controls are `label > span.pick > select.field`, `label > output + input[type=range]`, `fieldset > legend + div.seg`, `button.btn`. Stage: `.area` and `.box` (flex, grid), `.bm` (box model), `.ticks` (debounce), `.nest` with `button.comp` (rerender).

## Pages

- **Home**: title, then a board that plays at once. The topics are a list with lines, like a course plan; the green line is what you know.
- **Topic**: the list has its own scroll bar and headings that stay. Beside the title: level as three small bars, so it needs no colour. Under the board: "Say this" and the code on the left, what a good answer says and the trap on the right.
- **Learn**: the way is a course plan with lines. The number is there because the order matters. Beside a lesson stands its line to remember, so this page is also a list to repeat.
- **Lesson**: one column, in the order you learn. The line to remember is in the marker font in a black frame: a note that you could have written yourself. It is the only framed box in the text.
- **Flash cards**: the card is the only white thing on the page. The question is in print, the answer in the marker font, because you say it. The card turns in `--move`; nothing else moves, also not the picture on it. With reduced motion it changes without turning.
- **Practice**: only the question and a big white field. After "Check": board, "Say this", code and trap on the left, your points and your answer on the right. A point that was not found is an open ring, not a red cross, because the check only looks for words.
- **Real questions**: a table. On a phone each row is a question with one line of facts.
- **Code**: code left, choices right. After the choice: the reason, then the picture. In a task: text left, editor and tests right.

## Words

Buttons say what happens: "Check my answer", "Run tests", "Start a mock interview". The same thing has the same name everywhere: "Practise again", "I know it" (topic page), "I knew it" (after an interview question). No label in small capitals above a heading.
