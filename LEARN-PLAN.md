# Plan: the Learn section

Written 30 December 2026. The form was tried with 3 lessons first. Then the user asked for everything, from zero to a job in 2 months, so section 9 adds to this plan: three more courses, a quiz and a plan for 8 weeks.

## 1. In short

- A new part of the site, **Learn**, teaches each idea from zero. The part you have now, **Practise**, tests it.
- Four courses in this order: **Python (17 lessons) → FastAPI (13) → Machine Learning (16) → RAG (18)**. Together 64 lessons.
- Every lesson is one idea: a picture that plays, simple words, real code, a short memory line, two quick questions, and links to the interview questions you already have.
- **Flash cards** bring every lesson back on later days, as a short quiz: 3 cards for each lesson, 192 cards together.
- One small project grows through all four courses. At the end it is a RAG API, the same kind of task that a company in Nepal gave to applicants.

## 2. What the research says

### Is RAG the most trending job?

Not exactly. **The job is "AI engineer". RAG is one of its main skills.**

One study counts the skills in AI engineer job posts ([InterviewStack, updated November 2026](https://interviewstack.io/blog/ai-engineer-skills-companies-want-2026)):

| Skill | Share of job posts |
|---|---|
| Python | 70% |
| Language models (LLMs) | 70% |
| Machine learning | 59% |
| AI agents | 58% |
| APIs | 50% |
| **RAG** | **45%** |
| Testing AI answers ("evals") | at least 37% |

Other studies give other numbers. [One with 390 job posts](https://dev.to/ali_82f3409ed625e8ba8515b/ai-engineer-roadmap-2026-what-390-job-postings-actually-require-3jdo) from July 2026 has RAG at 26% and evals at 56%. So trust the direction, not the exact number.

**What this changes in the plan:** the RAG course also teaches evals and agents.

### In Nepal

I read three job posts from Kathmandu:

- [NEPA Works, mid level](https://www.kumarijob.com/nepa-works-pvt-ltd/70810-ai-engineering) (closed in May 2026) and its [night shift post](https://www.nepa.works/jobs/ai-engineer-night-shift-167): Python, AI or ML, FastAPI or Node.js, SQL, Docker. RAG, LangChain and vector databases are "nice to have". React is also "nice to have".
- [Kheti, AI Integration Engineer](https://kheti.farm/career/ai-integration-engineer) (May 2026): RAG with vector databases, embeddings and chunking is **required**. Python and/or TypeScript.

Three posts are few. But they agree with your order: Python and APIs first, RAG on top.

Your own page `asked.html` has reported tasks from Nepal:

- Build an API that takes PDF and text files, cuts them into chunks and saves them in a vector database (2026).
- Build a RAG chat API that remembers the conversation, without a ready-made RAG chain (2026).
- Design a RAG assistant for financial documents, from the files to the evaluation (2024).

**These three tasks are the goal of the RAG course.** They have no answer on the site yet. The course gives them one.

### One honest point about jobs

The study with 390 posts says that only about 1% were junior jobs, and the middle value was 5 years of experience. Many people move into this job from software work. You already do front end, so "front end + Python + RAG" is a more realistic first step than "AI engineer with no experience".

### How people remember

[A large review of ten ways to study](https://journals.sagepub.com/doi/10.1177/1529100612453266) (Dunlosky and others, 2013) says:

| Way to study | Rating |
|---|---|
| Test yourself | High |
| Repeat on different days | High |
| Explain it to yourself | Medium |
| Mnemonics (memory words) | Low |
| Read it again | Low |

Mnemonics help with short lists, but the memory may not last. You asked for them, so every lesson has one. But a lesson also has a **quick test**, and its **flash cards come back on later days**. That is what makes it stay.

## 3. One lesson

From top to bottom on the page:

| Part | What it is |
|---|---|
| 1. Picture | Plays at once, 3 to 7 steps. The last step is the full idea |
| 2. In simple words | At most 80 words. A new word is explained the first time |
| 3. In code | At most 14 lines, and what it really prints |
| 4. Remember | The memory line, at most 12 words |
| 5. Check yourself | Two questions. You choose, then you see why |
| 6. In the interview | Links to 1 to 4 questions on the site |

Then two buttons with the names you know: **I know it** and **Practise again**.

**Example, lesson 3 of RAG**

- **Picture:** documents are cut, turned into numbers and stored. A question comes in, finds two pieces, and the model answers from them.
- **Remember:** **Let Cats Eat Some Rice And Ghee** = **L**oad, **C**hunk, **E**mbed, **S**tore, **R**etrieve, **A**dd, **G**enerate. "Let Cats Eat Some" happens once, before anyone asks. "Rice And Ghee" happens for every question.
- **Check yourself:** "A document changed. Which steps run again?"
- **In the interview:** What is RAG?

## 4. Flash card quiz

When you finish a lesson, its 3 cards go into your box.

| Card | Front | Back |
|---|---|---|
| Word | "What is a chunk?" | One short sentence |
| Memory line | "Let Cats Eat Some Rice And Ghee. What are the 7 steps?" | Load, Chunk, Embed, Store, Retrieve, Add, Generate |
| Picture | A picture with one part hidden: "What comes here?" | The full picture |

**How a round works**

1. A round has 10 cards. You can choose one course or mix all of them.
2. You see the front. Say the answer aloud, then turn the card.
3. Press **I knew it** or **Practise again**.
4. A card that you did not know comes again in the same round, until you know it.
5. At the end you see your score, and a link to the lesson of every card you missed.

**When a card comes back:** after 1, 3, 7 and 21 days. If you did not know it, it starts at day 1 again. The Learn page shows "Today: 8 cards". (The days are my choice. Research supports the spacing, not these exact numbers.)

With the keyboard: space turns the card, 1 is "I knew it", 2 is "Practise again". With reduced motion the card changes without turning.

## 5. The courses

★ = needed for RAG. If you have an interview soon, do only these (52 lessons).

### Python: 17 lessons, all ★

| # | Lesson | Remember |
|---|---|---|
| 1 | How Python runs your file | Top to bottom, one line at a time |
| 2 | A variable is a name | A name is a label, not a box |
| 3 | Numbers, text, f-strings | `f` before the quote, `{ }` around the value |
| 4 | if, and what counts as false | Empty, zero and None are false |
| 5 | Loops and range | The stop number is not included |
| 6 | list, tuple, set, dict | List changes, tuple stays, set is unique, dict has keys |
| 7 | Slices and comprehensions | Result first, then the loop, then the if |
| 8 | Functions and their arguments | `*` packs a tuple, `**` packs a dict |
| 9 | Where Python looks for a name | **LEGB**: Local, Enclosing, Global, Built-in |
| 10 | Errors | try it, except catches, else is fine, finally always |
| 11 | Files, JSON and with | `with` closes the file for you |
| 12 | Modules, venv, pip and uv | One project, one environment |
| 13 | Classes and objects | **A PIE**: Abstraction, Polymorphism, Inheritance, Encapsulation |
| 14 | Type hints and dataclasses | Hints help people and tools. Python does not check them |
| 15 | Decorators and generators | return ends, yield pauses |
| 16 | async and await | Waiting together, not working together |
| 17 | Tests with pytest | **AAA**: Arrange, Act, Assert |

### FastAPI: 13 lessons

| # | Lesson | Remember |
|---|---|---|
| 1 ★ | Request and response | 2 fine, 3 go there, 4 your mistake, 5 the server's mistake |
| 2 ★ | Your first API and `/docs` | One function, one address |
| 3 ★ | Path, query and body | Path picks one, query filters, body brings data |
| 4 ★ | Checking data with Pydantic | Wrong data stops at the door: 422 |
| 5 ★ | What you send back | The response model hides what is not in it |
| 6 ★ | The way of one request | In through the middleware, out through the middleware |
| 7 ★ | Depends | Ask for it, do not build it |
| 8 | Database: the four actions | **CRUD**: Create, Read, Update, Delete |
| 9 | Errors and CORS | The browser enforces CORS, not the server |
| 10 | Login with a token | 401: who are you? 403: I know you, but no |
| 11 ★ | `async def` or `def`? | Can you `await` it? Then async |
| 12 | Tests | Test the address, not only the function |
| 13 ★ | Streaming, Docker, going live | Same box on every computer |

### Machine Learning: 16 lessons

| # | Lesson | Remember |
|---|---|---|
| 1 ★ | Rules or learning? | Code: rules in. ML: examples in, rules out |
| 2 ★ | NumPy and pandas | NumPy counts, pandas has names |
| 3 ★ | X, y and the kinds of learning | X is what you know, y is what you want |
| 4 ★ | Train, validation, test | Learn, tune, judge |
| 5 | Linear regression | The line with the smallest mistakes |
| 6 | Gradient descent | Guess, measure, step, repeat |
| 7 | Logistic regression | A number from 0 to 1, then a limit |
| 8 ★ | Overfitting and underfitting | Learned by heart, or learned too little |
| 9 ★ | Precision and recall | **P**recision: of what I **p**icked. **R**ecall: of the **r**eal ones |
| 10 ★ | Cross-validation and leakage | Split first, then fit |
| 11 | Prepare the data | Fill, encode, scale, in one Pipeline |
| 12 | Trees, forests, boosting | Forest: side by side. Boosting: one after another |
| 13 | Groups without answers: K-means, PCA | K-means groups, PCA makes smaller |
| 14 | Neural networks | Forward to guess, backward to learn |
| 15 ★ | From words to numbers | Near in meaning, near in space |
| 16 | A model behind an API, and drift | The world changes, the model does not |

### RAG: 18 lessons, all ★

| # | Lesson | Remember |
|---|---|---|
| 1 | What a language model does | It guesses the next token, again and again |
| 2 | Why it makes things up, and its context window | It writes what is likely, not what is true |
| 3 | RAG in one picture | **Let Cats Eat Some Rice And Ghee** |
| 4 | Load and clean documents | Bad text in, bad answer out |
| 5 | Chunks | Too small loses the sense, too big hides it |
| 6 | Embeddings | Meaning as a list of numbers |
| 7 | Find the nearest: cosine and top k | Same direction, same meaning |
| 8 | Vector database, index, filters | Filter by rights, then find by meaning |
| 9 | The prompt | Only from the text, name the source, or say "I don't know" |
| 10 | **Build:** a small RAG without a framework | Seven steps, seven functions |
| 11 | Keyword and meaning together (hybrid search) | Codes by keyword, ideas by meaning |
| 12 | Reranking | Fetch many fast, choose few well |
| 13 | Measure it (evals) | First: did it find it? Then: did it say it right? |
| 14 | Repair a wrong answer | Look at the chunks before you blame the model |
| 15 | Safety: hidden orders in documents, access rights | A document is data, never an order |
| 16 | **Build:** RAG as an API, with memory and streaming | Save the chat, send the words as they come |
| 17 | Agents, tools and MCP | The model asks, your code does |
| 18 | LangChain, LlamaIndex and the design interview | Know the step before you use the shortcut |

**The project.** Python: search words in text files. FastAPI: the same search as an API. ML: measure how good the search is. RAG: chunks, embeddings, answers with sources, memory. It works on your own computer with free tools, so it needs no paid service.

## 6. Pages and design

| Page | What it is for |
|---|---|
| `learn.html` | The way from start to end: four courses, "Go on with lesson 5", "Today: 8 cards" |
| `learn-python.html`, `learn-fastapi.html`, `learn-machinelearning.html`, `learn-rag.html` | One lesson at a time, with the list on the left, like the topic pages |
| `cards.html` | The flash card quiz |

- **The look stays.** The design tool suggested soft, colourful "clay" shapes for learning sites. I leave that out: your whiteboard design is clear, and Learn and Practise must feel like one site.
- **The memory line** is in the marker font, like a note at the edge of the board. This is a small new rule in `DESIGN.md`.
- **One new kind of picture: `choose`**, a flow chart with yes and no. For "`async def` or `def`?", "Which metric?" and "Why is this RAG answer wrong?". It plays one path at a time. All other pictures use the kinds you have.
- **Movement** only in the picture, and when a card turns. With reduced motion the steps change without movement.
- **Menu:** Learn comes first, before Topics. On a topic page, a link goes to the course.
- **Also needed:** works at 360 pixels wide, with only a keyboard, without internet, and in light and dark. Each lesson has its own address.

## 7. How we build it

| Step | What | Done when |
|---|---|---|
| 1 | The Learn page, the lesson page, `choose`, **3 real lessons** (Python 2, FastAPI 11, RAG 3), and the **flash card quiz** with their 9 cards | You open them and say if you understand them quickly |
| 2 | Python, the other 16 lessons | All code runs and prints what the page says |
| 3 | FastAPI, the other 12 | Same, and the API examples are tested |
| 4 | Machine Learning, 16 | Same, with NumPy, pandas and scikit-learn |
| 5 | RAG, the other 17, and answers for the 3 tasks from Nepal | The small RAG really runs on this computer |
| 6 | The tester tries to break it. Repairs | `check.js` and `test.js` find no mistakes |

Step 1 is small on purpose. If the form of a lesson is wrong, we change 3 lessons and not 64.

**Files.** New: `source/lessons/*.js`, one for each course. Changed: `build.js`, `check.js`, `test.js`, `app.js`, `board.js`, `style.css`, `AGENTS.md`, `DESIGN.md`, `README.md`. The questions you have now stay as they are.

**Facts** come from the official pages: [Python 3.15](https://docs.python.org/3/tutorial/), [FastAPI](https://fastapi.tiangolo.com/tutorial/), [scikit-learn 1.10](https://scikit-learn.org/stable/getting_started.html), [Google's ML course](https://developers.google.com/machine-learning/crash-course), [Sentence Transformers](https://github.com/huggingface/sentence-transformers/), [LangChain on better retrieval](https://docs.langchain.com/oss/python/langchain/retrieval-optimization) and [Claude Cookbook on RAG](https://platform.claude.com/cookbook/capabilities-retrieval-augmented-generation-guide).

## 8. Limits

- Python does not run inside the page. You copy the code and run it on your computer, as now on `code.html`.
- One lesson a day is 64 days. The ★ way is 52 days.
- Not in this plan: Kubernetes in depth, training your own language model. They can come later.

## 9. Added on 30 December 2026

- **Three more courses:** SQL (10 lessons, after Python), AI Engineer (20, after RAG), AWS Cloud (18, at the end). Together there are 7 courses with 112 lessons. The names and the order are in `source/lessons/courses.js`.
- **A new topic, AWS and cloud,** with interview questions, so the AWS lessons have something to practise.
- **`quiz.html`:** the two quick questions of each lesson, mixed. One try for each question, marks at the end, then only the mistakes again.
- **`plan.html`:** 8 weeks, about two hours a day, 104 lessons. Eight machine learning lessons are left out, because AI engineer interviews need them less. The weeks are in `source/plan.js`.
- **One honest point:** nobody can be ready for every question in 8 weeks. The plan makes the usual questions safe, and gives one real project to talk about.

## 10. Added on 31 December 2026

- **An eighth course, AI Tools and Projects** (20 lessons): terminal, Git, keys, prompts, Postgres, pgvector, LangChain, LangGraph, Langfuse, MCP, GitHub Actions, and the two projects step by step. Together there are now 8 courses with 132 lessons.
- **`ai-engineer.html`, named AI-Engineer:** 10 weeks, 6 days a week, 7 to 8 hours a day, 124 lessons, each one once. The weeks are in `source/ai-engineer.js`. It is the fast way. `plan.html` is the way for two hours a day.
- **Two projects:** a study assistant that answers from a PDF and shows the page, and a booking agent for a clinic.
- **Eight more AI questions** about these tools and projects.
- **What was not tried:** no lesson code ran against a paid model or a real AWS account.
