# What is really asked in interviews

26 December 2026. Written by the researcher. All questions with their sources are in `source/asked.js`: 644 questions, 224 from Nepal (46 pages) and 420 from other countries (135 pages). People wrote these reports themselves. Nobody checked them.

## Nepal: how it goes

- **Usual path:** CV, test or task, technical talk, then HR or team talk. Yarsa Labs: HR talk, task, final talk ([Yarsa](https://news.yarsalabs.com/how-to-land-a-job-at-yarsa/)). Leapfrog: coding test, talk about your CV, project at home, talk about that project, team talk ([Glassdoor](https://www.glassdoor.co.uk/Interview/Leapfrog-Technology-Interview-Questions-E943236.htm)).
- **Time:** about 26 days at Leapfrog (same page), about 19 at Bajra ([Glassdoor](https://www.glassdoor.ca/Interview/BajraTechnologies-Interview-Questions-E1007052.htm)), about a month at Javra ([Glassdoor](https://www.glassdoor.sg/Interview/Javra-Software-Interview-Questions-E912353.htm)).
- **Interns and juniors:** an aptitude or written test is common: Bajra and Javra (pages above), [Gurzu](https://gurzu.com/internship/). Then basics: hoisting, box model, hooks, object-oriented programming, SQL joins.
- **Tasks at home are common.** YoungInnovations: a page from a Figma design, or a report from API data ([GitHub](https://github.com/younginnovations/internship-challenges)). Gurzu: a React shop in 2 working days (GitHub). The next talk is about your own code, and you must explain every "why" (Leapfrog page).
- **Live work:** Portpro gives a practical React and Node task after the first round ([Glassdoor](https://www.glassdoor.at/Vorstellungsgespr%C3%A4ch/Portpro-Fragen-im-Vorstellungsgespr%C3%A4ch-E8085987.htm)). Clairify.ai gives a real task and no puzzle questions (LinkedIn).
- **Seniors:** system design, databases, cloud and past work. One senior role in Kathmandu had four experts in one room ([blog](https://opinionsharepoint.blogspot.com/2022/12/related-to-exceptions-disposable.html)).
- **Common mistake:** many people show the same tutorial project and cannot explain it, says one interviewer (LinkedIn).

## Other countries and remote jobs: what is different

- **"Write your own" questions:** bind, Promise.all, reduce, memoize (Arctic Wolf, Intuit). I saw none of these in Nepal.
- **Build a small part live:** tabs, timer, chat ([Moniepoint](https://medium.com/frontend-army/moniepoint-frontend-interview-experience-55-lpa-remote-0e7687e26714), Razorpay).
- **Read and fix code that is not yours:** [GitLab](https://www.glassdoor.com/Interview/GitLab-Front-End-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,25.htm), [Mercury](https://www.glassdoor.com/Interview/Mercury-Interview-Questions-E3583070.htm?filter.jobTitleExact=Sr.+Software+Engineer), [Revolut](https://www.glassdoor.co.uk/Interview/Revolut-Senior-Python-Software-Engineer-Interview-Questions-EI_IE1176471.0,7_KO8,39.htm).
- **Accessibility:** [Publicis Sapient](https://www.glassdoor.ie/Interview/Publicis-Sapient-Senior-Front-End-Developer-Interview-Questions-EI_IE1646026.0,16_KO17,43.htm), [Automattic](https://www.glassdoor.fr/Entretien/One-of-the-tasks-was-to-make-elements-accessible-to-screen-readers-QTN_4829712.htm). I saw none in Nepal.
- **Remote:** Toptal has a talk in English, a timed test, a live React app and a project ([Glassdoor](https://www.glassdoor.co.uk/Interview/Toptal-React-Developer-Interview-Questions-EI_IE882070.0,6_KO7,22.htm)). At Micro1 an AI asks the questions ([Glassdoor](https://www.glassdoor.co.in/Interview/Micro1-Python-Developer-Interview-Questions-EI_IE7558526.0,6_KO7,23.htm)).

## What comes up most

The numbers are pages in `asked.js` that ask about it: Nepal / other countries. They are small, so read them as a hint, not as a statistic. Each link is one example.

| Topic | Most seen |
|---|---|
| HTML | semantic tags 1/5 ([Groww](https://www.geeksforgeeks.org/interview-experiences/groww-interview-experience-for-sde-intern-web-off-campus/)), screen readers 0/3, storage and cookies 1/2 |
| CSS | responsive 0/7, position and z-index 0/5, build from a picture 0/5, specificity 1/4 ([Zillow](https://www.glassdoor.com/Interview/Zillow-Senior-Software-Engineer-Interview-Questions-EI_IE40802.0,6_KO7,31.htm)), box model 2/1 |
| JavaScript | hoisting 4/2, promises 1/5, types and equality 1/5 ([Kanerika](https://leetcode.com/discuss/post/7174297/kanerika-frontend-developer-september-20-bfg0/)), event loop 2/3, `this` and bind 2/3, closures 2/2, ES6 3/0 |
| TypeScript | why TypeScript 3/4, utility types 0/3 (Infosys), interface or type 0/2, generics 0/2 |
| React | build a small app 2/8, useEffect 2/5, useMemo and useCallback 1/5, speed 3/3, virtual DOM 2/3 (BlackTech, Nepal), state libraries 2/3 |
| Next.js | routing 2/4, SSR, SSG and CSR 2/2, React or Next.js 2/1, SEO 1/2 (Amoeba Labs, Nepal) |
| Python | threads and async 1/4, generators 1/4, memory 1/4, decorators 1/3, GIL 2/2 (EPAM) |
| FastAPI | build an API 0/8, Pydantic checks 0/4, login and safety 0/4, database 0/3 (CloudSEK) |
| General | object-oriented programming 4/0 ([Deerwalk, Nepal](https://www.glassdoor.co.in/Interview/Deerwalk-Interview-Questions-E539413.htm)), CORS and HTTP 2/3, JWT login 2/1, system design 1/3 |

## Questions that must be on our site

This is my choice, made from the reports.

- **HTML:** semantic tags and why not only divs; what the DOM is; async or defer; cookie, localStorage or sessionStorage; make a page work with a screen reader; form tags; doctype.
- **CSS:** box model; flexbox or grid; position values; specificity and the cascade; z-index; centre a div; responsive page and media queries; ways to hide an element; block or inline; BEM.
- **JavaScript:** hoisting and let, var, const; closures; event loop and print order; promises and Promise.all; `this`, call, apply, bind; arrow functions; == or ===; null or undefined; map or forEach; debounce; prototypes; ES6. Code: unique values, flatten an array, own bind, own Promise.all.
- **TypeScript:** why TypeScript; interface or type; any or unknown; generics; Partial, Pick, Omit, Record; what happens to types at run time.
- **React:** virtual DOM and reconciliation; useState; useEffect and its dependencies; useMemo, useCallback, React.memo; keys; refs; controlled inputs; Context or Redux; custom hooks (debounce, fetch); make an app faster; old API answers. Code: to-do list, timer, tabs.
- **Next.js:** React or Next.js; SSR, SSG, ISR, CSR; App Router or Pages Router; dynamic routes; layout or template; server and client components; metadata and SEO; middleware (its new name is [proxy](https://nextjs.org/docs/messages/middleware-to-proxy)); caching; Image and Link; server actions.
- **Python:** list, tuple, set; empty list as default value; decorators; generators; context managers; GIL; threads, processes or async; deep or shallow copy; class or static method; memory; type hints.
- **FastAPI:** why FastAPI, and FastAPI or Django; Pydantic; path of a request and middleware; dependency injection; async def or def; JWT login; database connections; page and size; error handling; tests; lifespan.
- **General:** object-oriented programming; SQL joins and second highest salary; REST methods; CORS; JWT; XSS; what happens when you type a URL; Git branch and pull request; explain your own project.

## Data Science, Machine Learning, AI and Databases

**N** = also reported in Nepal. The order is my reading of the reports, not an exact count. Every question with its source is in `asked.js` (topics `datascience`, `machinelearning`, `ai`, `databases`). The links are the best pages to read.

**How it goes in Nepal**

- **Fusemachines** has the best reports: basic Python, pandas and charts, PyTorch, transformers, then the design of a RAG system ([ML engineer](https://www.glassdoor.com/Interview/Fusemachines-ML-Engineer-Interview-Questions-EI_IE1402803.0,12_KO13,24.htm)). Its fellowship asks about statistics, PCA and your projects in 15 to 20 minutes ([AI Fellow](https://www.glassdoor.co.nz/Interview/Fusemachines-AI-Fellow-Interview-Questions-EI_IE1402803.0,12_KO13,22.htm)).
- **Leapfrog**, AI jobs in 2026: coding test, CV talk, task at home, talk about the task, team talk ([Glassdoor](https://www.glassdoor.co.uk/Interview/Leapfrog-Technology-Interview-Questions-E943236.htm)).
- **Tasks:** a support bot in English and Nepali with honest measurements (Vrit), a RAG chat API (Palm Mind), a bank loan model (Treeleaf).
- **Data jobs** are mostly SQL: [Deerwalk](https://www.glassdoor.co.in/Interview/Deerwalk-Interview-Questions-E539413.htm), [Cedar Gate](https://www.glassdoor.ie/Interview/Cedar-Gate-Technologies-Interview-Questions-E2893174.htm), a data engineer's list.

**Data Science: 28 questions**

1. Handle missing values in pandas (N)
2. Find outliers, and what to do with them
3. groupby: totals for each group (N)
4. merge, join and concat (N)
5. What is a p-value?
6. How does an A/B test work, and how long must it run?
7. Clean a messy data set (N)
8. Mean or median
9. Correlation or causation
10. loc or iloc
11. What is a DataFrame? (N)
12. Remove duplicate rows
13. Central limit theorem
14. Type I and type II errors
15. Standard deviation in simple words
16. Top or second highest value in each group, with pandas (N)
17. Explore a new data set: first steps
18. "We cannot reject the null hypothesis": what does it mean?
19. t-test or chi-squared test
20. Stop an A/B test early?
21. Types of distributions
22. Load, process and show a data set in charts (N)
23. Which chart for which data; several charts in one picture (N)
24. Sales fell: how do you find out why?
25. List or NumPy array, and broadcasting
26. Eigenvalues and eigenvectors (N)
27. Percentile: what is it, calculate it
28. Excel (VLOOKUP, pivot) and Power BI (N)

Read: BlackCoffer, EXL, [Meta](https://www.hacktherounds.com/blog/meta-data-scientist-virtual-onsite-interview-experience-2025-offer), [Apple](https://prachub.com/interview-experiences/apple-data-scientist-interview-with-pandas-in-a-three-round-loop-65), [King](https://www.glassdoor.com/Interview/King-Data-Scientist-Interview-Questions-EI_IE597128.0,4_KO5,19.htm).

**Machine Learning: 30 questions**

1. Precision, recall and F1; when to use which
2. Bias and variance
3. Overfitting: what is it, how to stop it (N)
4. Bagging or boosting; random forest or XGBoost
5. One class is very rare: what do you do?
6. L1 and L2 regularization; why L1 makes zeros (N)
7. How does logistic regression work? Linear or logistic?
8. ROC-AUC, and when PR-AUC is better
9. What is machine learning; supervised or unsupervised (N)
10. Regression or classification
11. Decision tree or random forest
12. Gradient descent (N: optimizers)
13. PCA, too many features (N)
14. Training, validation and test set (N)
15. Dropout
16. Batch or layer normalization
17. ReLU and other activation functions
18. Vanishing gradients; RNN or LSTM
19. What is a CNN; output size of a layer
20. Build a simple neural network and explain it (N)
21. PyTorch: tensors, autograd, training loop (N)
22. k-means: choose k, measure the clusters
23. What must be true for linear regression
24. SVM and the kernel
25. k-nearest neighbours and its limits
26. Training loss falls, validation loss does not
27. All weights start equal; the loss is NaN
28. Cross-validation
29. Full pipeline for customers who leave
30. Task: build a model from a CSV file and defend it (N)

Read: [Meesho](https://leetcode.com/discuss/post/6746173/), Electronic Arts, [IDfy](https://www.glassdoor.co.in/Interview/IDfy-Machine-Learning-Engineer-Interview-Questions-EI_IE758664.0,4_KO5,30.htm), [Swiggy](https://leetcode.com/discuss/post/6740564/swiggy-data-scientist-1-interview-by-kus-uba1/), Commonwealth Bank.

**AI (language models, agents, voice): 30 questions**

1. What is RAG, step by step? (N)
2. Chunking: how, and which size (N)
3. How do you measure a RAG system? (N)
4. Hallucinations: how to get fewer (N)
5. Transformer and attention (N)
6. Embeddings and similarity search (N)
7. Vector database: why, and which one (N)
8. RAG or fine-tuning
9. What is an agent; agentic or generative AI
10. How do tools (function calls) work?
11. MCP
12. Temperature, top-k, top-p; same prompt, same answer?
13. Fine-tuning, LoRA and PEFT (N: BERT)
14. Better retrieval: hybrid search, reranking (N)
15. Prompt injection
16. Lower cost and faster answers (N)
17. Few-shot and chain-of-thought prompts
18. Chat memory and context (N)
19. More than one agent: who gets the question?
20. ReAct agent
21. Tokens and tokenizers (N)
22. The answer is not in the documents: what does the bot say? (N)
23. Private data; who may see which document
24. The model API is down: what now?
25. Keep the documents up to date (N)
26. Voice bot: speech to text, model, text to speech
27. Voice: time for each step; the user interrupts
28. Voice activity detection
29. Quantization: smaller and faster models
30. Design a support assistant for a company (N)

Read: [Barclays](https://takeuforward.org/blogs/interview-experience/barclays-pune-ai-genai-engineer-interview-experience?sidebar=0), [Fidelity](https://www.jointaro.com/interviews/companies/fidelity-investments/experiences/aiml-engineer-west-lake-hills-texas-october-1-2025-no-offer-positive-012549fd/), [Accenture](https://www.geeksforgeeks.org/interview-experiences/accenture-final-interview-experience-for-llm-operations-engineer-experienced-selected/), [Avaamo](https://interviewexperiences.in/experience/avaamo/avaamo-interview-all-rounds-senior-mle-bengaluru), voice: [Sesame](https://www.screna.ai/experience/150d2859-afcc-47d5-b88b-e13ea7163498), [LiveKit](https://experiences.toptechtransition.com/e/livekit-software-engineer-interview-00f76f).

**Databases: 30 questions**

1. Second, third or nth highest salary (N)
2. Types of joins (N)
3. SQL or NoSQL; MySQL or MongoDB (N)
4. How does an index work, and when does it not help? (N)
5. ACID and transactions (N)
6. WHERE or HAVING (N)
7. Find duplicate rows (N)
8. RANK, DENSE_RANK, ROW_NUMBER
9. Second highest salary in each department
10. Isolation levels
11. Rows in table A that are not in table B (N)
12. Make a slow query faster (N)
13. Stored procedure or function (N)
14. Design the tables for a situation (N)
15. SQL injection (N)
16. UNION or UNION ALL
17. DELETE, TRUNCATE or DROP
18. Running total
19. Normal forms (N)
20. One index on two columns, or two indexes
21. NULL in counts and sums
22. Optimistic or pessimistic lock
23. Sharding or partitioning
24. CAP theorem
25. Trigger (N)
26. ORM: good and bad; N+1 (N)
27. Numbers that come 3 times one after the other (N)
28. Clustered or non-clustered index
29. MongoDB or PostgreSQL; why not only Redis
30. Connection pool

Read: Zomato, [PayPay](https://leetcode.com/discuss/post/7603671/paypay-sde-2-interview-experience-feb-20-uelh/), American Express, Honeywell, [Cotiviti, Nepal](https://opinionsharepoint.blogspot.com/2019/01/interview-experience-cotiviti-fka.html).

**What is thin here**

- Most of the machine learning and AI questions from Nepal come from **one company, Fusemachines**. The others are test tasks from Vrit, Palm Mind and Treeleaf.
- **SQLite:** nobody reported "SQLite or MySQL?" as a question. SQLite is only in tasks (YoungInnovations, Syndio). Our page on it is our own choice.
- I found no report about Ollama, Whisper or Kokoro by name. Reports ask about the idea: speech to text, text to speech, speed, quantization.
- Cross-validation, NumPy arrays and hybrid search are in lists that I read, but not in `asked.js`: the page was a prep list or did not say enough.

## What is thin or not certain

- Posts by private people are named only by their website, without a link. So a reader cannot open these sources.
- **FastAPI in Nepal: I found no report of a FastAPI question in a talk.** But people answer the test tasks of Palm Mind with FastAPI, and World Tech Solution lets you choose it. HTML, CSS and TypeScript have only five questions each from Nepal.
- Reddit does not allow our search tool to read it, so r/technepal is missing. I found no useful report in Nepali.
- Of the 135 pages from other countries, 43 are from India and 67 do not say the country (`Not stated`).
- Some LinkedIn posts do not say where the interview was. There I used the country in the writer's profile.
- Some reports are old (2017 to 2020). They are good for basics, not for React or Next.js today.
- Pay, pass rates and exact rounds change by company and year. Do not show them on the site as facts.
