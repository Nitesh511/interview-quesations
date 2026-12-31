# Interview Board

A website to practise developer interviews. Every answer is a picture that plays step by step.

It is plain HTML, CSS and JavaScript. It needs no internet, no account and no installation.

## Open it

Double-click `index.html`. The site opens in your browser.

| Page | What you do there |
| --- | --- |
| A topic, for example `react.html` | Read one question at a time: picture, spoken answer, code, common trap |
| `learn.html` | Learn Python, SQL, FastAPI, machine learning, RAG, AI engineering, AWS and the AI tools from zero, one small lesson at a time |
| `plan.html` | From zero to interview-ready in 8 weeks: lessons, one project and practice for each week. The weeks are in `source/plan.js` |
| `ai-engineer.html` | AI-Engineer: 10 weeks of 7 to 8 hours a day, day by day, with two projects and an exam every week. The days are in `source/ai-engineer.js` |
| `quiz.html` | A quiz from the questions of the lessons, with marks and the lesson for each mistake |
| `cards.html` | Flash card quiz. A card that you know comes back after 1, 3, 7 and 21 days |
| `practice.html` | Mock interview. Write your answer, then compare it with the picture |
| `code.html` | Guess what code prints. Write JavaScript and SQL, and run it in the page. Build with React. Write Python and data code |
| `asked.html` | Questions that people reported from real interviews, each with its source |
| `pictures.html` | All pictures on one page, to repeat quickly |

The topics are in four groups:

- **Front end:** HTML, CSS, JavaScript, TypeScript, React, Next.js
- **Back end:** Python, FastAPI
- **Data and AI:** Databases, Data Science, Machine Learning, AI
- **Every interview:** General

In the mock interview, one press on a job, for example "Data and AI", chooses its topics.

Good to know:

- The mock interview gives one mark for each point. It only looks for words in your answer and does not understand it, so the marks are not exact. You can change every tick. At the end you get a marked paper that you can print.
- Your progress stays in your browser. If you clear the browser data, it is gone.
- With the keyboard: Tab to a picture, then left and right arrow for the steps, and space for play and pause.

## Folders

```
index.html, react.html, …   the pages. Made by source/build.js: do not change them by hand
assets/style.css            the design
assets/board.js             draws and plays the pictures
assets/app.js               runs the pages
assets/find.js              looks for the points in your answer (mock interview)
assets/run.js               runs your JavaScript on code.html
assets/sql.js               runs your SQL on code.html
assets/sqlite/              SQLite itself, with its licence. It loads only when you open an SQL exercise
assets/data.js              all questions for practice.html and pictures.html. Also made by source/build.js
source/questions/           the questions, one file for each topic
source/lessons/             the lessons and their flash cards. courses.js has their order
source/print.js, print-python.js, print-data.js      "What does it print?"
source/print-sql.js                                  "What does the query return?"
source/tasks-js.js, tasks-react.js, tasks-python.js  "Write the code"
source/tasks-sql.js, tasks-data.js                   "Write SQL", "Write data and ML code"
source/asked.js             reported interview questions
source/build.js             makes the pages
source/check.js             finds mistakes in the question files
source/test.js              tests the site in a real browser
```

## Add a question

You need [Node.js](https://nodejs.org) for the next steps. There are no packages to install.

1. Open the file of the topic, for example `source/questions/react.js`.
2. Copy a question that has the kind of picture you want. Give it a new `id`. Change the text.
3. Check it: `node source/check.js`
4. Make the pages: `node source/build.js`
5. Open `react.html#your-id` in the browser and watch the picture to the end.

A small example:

```js
{
  id: 'react-fragment', level: 1,          // 1 basic, 2 medium, 3 hard
  q: 'What is a Fragment?',
  a: 'A Fragment groups elements without an extra element in the page.',
  pic: { kind: 'flow', boxes: [['Component', 'returns 2 parts'], ['Fragment', 'holds them'], ['Page', 'only the 2 parts']],
    steps: [{ at: 0, say: 'A component must return one thing.' }, { at: 1, say: 'The Fragment is that one thing.' }, { at: 2, tone: 'good', say: 'The page gets no extra div.' }] },
  points: [['Groups elements', 'group'], ['No extra element', 'without|no extra']],   // text to show, words to look for
  src: 'https://react.dev/reference/react/Fragment',
},
```

The name of a "What does it print?" exercise comes from its `id`. For a better name, give the exercise a `name`.

Text between two backticks is shown as code. `AGENTS.md` explains every kind of picture (section 6) and the code exercises (section 7).

About the pictures:

- The last step stays on the screen, so it must show the complete answer.
- In `flow`, a box that has passed keeps its colour if it was `good`, `bad` or `off`.
- In `tree` and `nest`, a `tag` stays until a later step changes it. An empty text takes it away.
- In `lanes`, a text that is in two steps moves from its old place to the new one. So write it in the same way in both steps.

## Add a lesson

Open the file of the course in `source/lessons/`, copy a lesson, and give it an `id` from `courses.js`. Section 7b of `AGENTS.md` explains every line. Then check and build as above. `check.js` runs the code of the lesson and compares what it prints.

To add a new topic, make a new file in `source/questions/` and add one line to the list `ALL` in `source/build.js`.

If a file is missing or has no items, the build leaves it out and says so. If a file is broken, the build stops and changes no page.

## Test it

```
node source/test.js                  everything, three browsers at the same time
node source/test.js player code      only these parts
```

The test needs Chrome, Chromium, Brave or Edge. It uses its own empty profile, not yours. If it does not find the browser: `BROWSER=/path/to/browser node source/test.js`

The parts are `pages`, `text`, `learn`, `lessons`, `cards`, `quiz`, `player`, `practice`, `code`, `python`, `sql`, `data`, `words`, `lists`, `fit-small`, `fit-middle` and `fit-big`.

The part `data` runs the exercises with numpy, pandas and scikit-learn. Tell it which Python has them. Without this setting it does nothing and says so:

```
DATA_PYTHON=/path/to/python node source/test.js data
DATA_PYTHON=/path/to/python node source/check.js
```

## SQL in the page

The SQL exercises run in SQLite, inside the browser. Nothing goes to a server.

`assets/sqlite/sqlite.js` is [sql.js](https://www.npmjs.com/package/sql.js) 1.17.0, the official file `dist/sql-wasm-inline.js`. It contains SQLite 3.54.1. Its code is not changed: there is only one function around it. sql.js has the MIT licence, which is in `assets/sqlite/LICENSE.txt`. SQLite is in the public domain.

To use a newer version: run `npm pack sql.js` in an empty folder, open the archive, put the new file inside the same function, and change the version here and in the first line of `sqlite.js`. Then run `node source/test.js sql`.

## Publish it later

The site is a folder of files, so every static host can show it. The host needs only the `.html` files and the folder `assets`. Nobody has to build anything there.

**Before you publish:** `asked.html` tells what other people reported. For posts by private people it names only the website, because the address holds the person's name. Read the page once and decide if you want it online. To leave it out, move `source/asked.js` out of the folder, delete `asked.html`, and build again.

- **GitHub Pages:** put the folder in a GitHub repository. Open Settings, then Pages. Choose "Deploy from a branch", your branch and the folder `/ (root)`. Add an empty file with the name `.nojekyll`, so that GitHub does not change the files.
- **Netlify:** choose "Add new site", then "Deploy manually", and drop the folder on the page.
- **Vercel:** import the repository as a new project. Choose the framework preset "Other" and leave the build command empty.

The buttons of these services can have other names later. Their own help pages are the best source.

## Who made it

Nitesh Karki, [nitesh-karki.com.np](https://nitesh-karki.com.np/), [github.com/Nitesh511](https://github.com/Nitesh511). The line at the bottom of every page comes from `MAKER` in `source/build.js`.

## Fonts

Atkinson Hyperlegible Next, Atkinson Hyperlegible Mono and Shantell Sans. Their licences are in `assets/fonts`.
