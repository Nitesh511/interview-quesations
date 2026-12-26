// FastAPI questions, basic to hard. Checked with FastAPI 0.168.5, Pydantic 2.14.4, SQLAlchemy 2.1 (December 2026).
module.exports = [
  // ---------- 1 basic ----------
  {
    id: 'fa-what', level: 1,
    q: 'What is FastAPI, and why would you choose it?',
    a: 'FastAPI is a Python framework for building APIs. I write a normal function with type hints. From these types FastAPI checks the input, converts it, turns the answer into JSON, and makes the documentation at /docs. So I write less code and get fewer bugs.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'FastAPI gives you'],
      code: '@app.get("/items/{item_id}")\ndef read(item_id: int, q: str = ""):\n    return {"id": item_id, "q": q}',
      steps: [
        { line: 1, put: [['method and path'], ['+a working address']], say: 'One line connects the address with your function.' },
        { line: 2, put: [['method and path', 'types: int, str'], ['+a working address', '+input is checked']], say: 'From the types FastAPI checks and converts the input.' },
        { line: 2, put: [['method and path', 'types: int, str'], ['+a working address', '+input is checked', '+docs page at /docs']], say: 'The same types make the documentation.' },
        { line: 3, put: [['method and path', 'types: int, str', 'return a dict'], ['+a working address', '+input is checked', '+docs page at /docs', '+JSON answer']], say: 'You write types once. FastAPI does the rest.' },
      ],
    },
    code: `from fastapi import FastAPI

app = FastAPI()

@app.get("/items/{item_id}")
def read(item_id: int, q: str = ""):
    return {"id": item_id, "q": q}

# start it:   fastapi dev main.py
# open:       http://127.0.0.1:8000/docs`, lang: 'python',
    trap: 'FastAPI is not a full website framework. It has no admin page and no database of its own. You choose these parts.',
    points: [['A Python framework for APIs', 'api|backend|\\bweb\\b|\\brest\\b'], ['Types check the input', 'type.*check|checks the input|valid|type hint'], ['Automatic documentation', 'doc|swagger|openapi|redoc']],
    src: 'https://fastapi.tiangolo.com/features/',
  },
  {
    id: 'fa-vs-django-flask', level: 1,
    q: 'FastAPI, Django or Flask: what is the difference, and when do you use which?',
    a: 'FastAPI is made for APIs: checks, docs and async are built in. Django is made for full websites and comes with a database layer, login and an admin page. Flask is small, and you add the parts yourself. For an API or an AI service I take FastAPI; for a shop with an admin page, Django.',
    pic: {
      kind: 'compare', heads: ['FastAPI', 'Django', 'Flask'],
      rows: [
        ['Best for', 'APIs', 'full websites', 'small apps'],
        ['Input checks by types', 'yes', 'no', 'no'],
        ['API docs by itself', 'yes', 'no', 'no'],
        ['Database layer inside', 'no', 'yes', 'no'],
        ['Admin page inside', 'no', 'yes', 'no'],
        ['Async', 'from the start', 'partly', 'partly'],
      ],
      say: ['Choose by what you build.', 'Django uses forms or serializers instead.', 'The others need an extra package for this.', 'With FastAPI you add SQLAlchemy or SQLModel.', 'The admin page is a big reason for Django.', 'FastAPI was built on async from the start.'],
    },
    trap: 'Do not say "FastAPI is always better, because it is fast". In most apps the database is the slow part. Choose by the needs of the project.',
    points: [['FastAPI: APIs with checks, docs, async', 'fastapi.*api|fastapi.{0,80}(async|modern|doc|fast|type|valid|rest|micro)'], ['Django: database layer, login, admin page', 'django.*(admin|database|login)|django.{0,90}(full|batter|\\borm\\b|everything|built|complete|template|website|include)'], ['Flask: small, add parts yourself', 'flask.*(small|add)|flask.{0,80}(micro|simpl|light|minimal|flexib|little|prototype|basic|choose)']],
    src: 'https://fastapi.tiangolo.com/alternatives/',
  },
  {
    id: 'fa-params', level: 1,
    q: 'How does FastAPI know what is a path, a query and a body parameter?',
    a: 'It looks at the function. A name that is also in the path is a path parameter. A simple type such as int or str that is not in the path is a query parameter. A Pydantic model comes from the JSON body. A parameter with a default value is optional.',
    pic: {
      kind: 'lanes', lanes: ['The request', 'From the path', 'From the query', 'From the body'],
      code: '# PUT /items/7?q=new  {"name": "Pen"}\n@app.put("/items/{item_id}")\ndef update(item_id: int, q: str,\n           item: Item):\n    ...',
      steps: [
        { line: 1, put: [['/items/7', '?q=new', '{"name": "Pen"}'], [], [], []], say: 'One request brings three pieces of data.' },
        { line: [2, 3], put: [['?q=new', '{"name": "Pen"}'], ['/items/7'], [], []], say: 'item_id is also in the path, so it comes from the path.' },
        { line: 3, put: [['{"name": "Pen"}'], ['/items/7'], ['?q=new'], []], say: 'q is a simple type and not in the path: query.' },
        { line: 4, put: [[], ['/items/7'], ['?q=new'], ['{"name": "Pen"}']], say: 'item is a Pydantic model: JSON body.' },
        { line: [3, 4], put: [['PUT /items/7?q=new', 'with JSON'], ['+item_id = 7'], ['+q = "new"'], ['+item.name = "Pen"']], say: 'In the path: path. Simple type: query. Model: body.' },
      ],
    },
    code: `class Item(BaseModel):
    name: str

@app.put("/items/{item_id}")
def update(
    item_id: int,                              # path
    item: Item,                                # body
    q: str | None = None,                      # query, optional
    limit: Annotated[int, Query(le=100)] = 20, # with a rule
):
    return {"id": item_id, "name": item.name, "limit": limit}`, lang: 'python',
    trap: 'The order of routes matters. Put /users/me before /users/{user_id}, or "me" is taken as a user id.',
    points: [['Name in the path: path parameter', 'path'], ['Simple type: query parameter', 'query'], ['Pydantic model: body', 'model.*body|body|pydantic|basemodel']],
    src: 'https://fastapi.tiangolo.com/tutorial/body/#request-body-path-query-parameters',
  },
  {
    id: 'fa-pydantic', level: 1,
    q: 'How does FastAPI check input data? What does Pydantic do?',
    a: 'I describe the data as a Pydantic model: a class with typed fields and rules. Before my function runs, Pydantic checks the JSON and converts values, for example "2.5" to a number. If something is wrong, the client gets a 422 answer that names the field, and my function does not run.',
    pic: {
      kind: 'lanes', lanes: ['JSON that comes in', 'Rule in the model', 'Result'],
      code: 'class Item(BaseModel):\n    name: Name        # 2 letters or more\n    price: float = Field(gt=0)',
      steps: [
        { line: 2, put: [['"name": "Pen"'], ['str, 2 letters or more'], ['+name = "Pen"']], say: 'The name fits the rule.' },
        { line: 3, put: [['"name": "Pen"', '"price": "2.5"'], ['str, 2 letters or more', 'float, more than 0'], ['+name = "Pen"', '+price = 2.5']], say: 'Text "2.5" is converted to a number.' },
        { line: 3, put: [['"name": "Pen"', '"price": "2.5"', '"price": -1'], ['str, 2 letters or more', 'float, more than 0', 'not more than 0'], ['+name = "Pen"', '+price = 2.5', '!error 422: price']], say: 'Good data reaches your function. Bad data gets a 422 error.' },
      ],
    },
    code: `Name = Annotated[str, StringConstraints(
    strip_whitespace=True, min_length=2)]   # "   " is an error

class Item(BaseModel):
    name: Name
    price: float = Field(gt=0)

@app.post("/items", status_code=201)
def create(item: Item):        # item is already checked
    return item`, lang: 'python',
    trap: 'By default Pydantic ignores unknown fields and converts "5" to 5. Use extra="forbid" and strict=True in model_config if you do not want this.',
    points: [['A model with types and rules', 'model|typed fields|basemodel|\\bclass|schema'], ['It checks and converts', 'convert|\\bpars|valid|cast|coerc'], ['Wrong data gives 422', '422|unprocess|clear error|error (message|response|with|detail)|reject']],
    src: 'https://fastapi.tiangolo.com/tutorial/body-fields/',
  },
  {
    id: 'fa-response-model', level: 1,
    q: 'What is a response model, and why is it important?',
    a: 'It is a Pydantic model for the answer. FastAPI sends only the fields of this model. So a password hash that is in the database object does not go to the client by mistake. The model is also shown in the docs.',
    pic: {
      kind: 'lanes', lanes: ['Your function returns', 'UserOut has', 'The client gets'],
      code: 'class UserOut(BaseModel):\n    id: int\n    name: str\n\n@app.post("/users", response_model=UserOut)',
      steps: [
        { line: 5, put: [['id: 1', 'name: Ana', '!password: x9f2'], ['id', 'name'], []], say: 'The database object has everything, also the password hash.' },
        { line: 2, put: [['name: Ana', '!password: x9f2'], ['id', 'name'], ['id: 1']], say: 'id is in the model, so it goes out.' },
        { line: 3, put: [['!password: x9f2'], ['id', 'name'], ['id: 1', 'name: Ana']], say: 'name too.' },
        { line: 5, put: [['!password stays here'], ['id', 'name'], ['+id: 1', '+name: Ana']], say: 'The password is not in the model, so it never leaves the server.' },
      ],
    },
    code: `class UserIn(BaseModel):
    name: str
    password: str

class UserOut(BaseModel):
    id: int
    name: str

@app.post("/users", response_model=UserOut, status_code=201)
def create(user: UserIn):
    saved = {"id": 1, "name": user.name, "password": "x9f2"}
    return saved        # the client gets only id and name`, lang: 'python',
    trap: 'If your function returns data that does not fit the model, the client gets a 500, not a 422: it is a mistake of the server.',
    points: [['Only the fields of the model are sent', 'only the fields|filter|remov|extra fields|not (include|sent|returned)|exclude|strip|only'], ['It protects secret fields', 'password|secret|sensitive|\\bhash|\\bleak|private|internal|secur'], ['It is shown in the docs', 'docs|swagger|openapi|\\bdocument|contract']],
    src: 'https://fastapi.tiangolo.com/tutorial/response-model/',
  },
  {
    id: 'fa-status-codes', level: 1,
    q: 'Which status codes should your API return?',
    a: '200 for a normal answer, 201 when something was created, and 204 for success with no content. 4xx means the client made a mistake: 401 not logged in, 403 not allowed, 404 not found, 422 wrong data. 500 means my code has a bug.',
    pic: {
      kind: 'compare', heads: ['Code', 'Whose mistake?'],
      rows: [
        ['Created something', '201', 'nobody'],
        ['Deleted, nothing to send', '204', 'nobody'],
        ['Not logged in', '401', 'the client'],
        ['Does not exist', '404', 'the client'],
        ['Data breaks a rule', '422', 'the client'],
        ['Your code crashed', '500', 'the server'],
      ],
      say: ['2xx: it worked.', '204 has no body.', '4xx: the client must change something.', 'You raise 404 yourself.', '422 comes from FastAPI by itself.', '5xx: you must fix something.'],
    },
    code: `@app.get("/items/{item_id}")
def read(item_id: int):
    if item_id not in items:
        raise HTTPException(404, "No such item")
    return items[item_id]

@app.delete("/items/{item_id}", status_code=204)
def remove(item_id: int):
    items.pop(item_id, None)`, lang: 'python',
    trap: 'Do not return 200 with {"error": "..."} inside. Clients, caches and monitoring look at the code.',
    points: [['2xx success, 201 created', '201|2xx|\\b200\\b|success'], ['4xx: mistake of the client', '4xx|client made|40[0-9]|client (error|mistake|problem)|bad request'], ['422: wrong data', '422|unprocess|validation'], ['5xx: mistake of the server', '500|5xx|\\bserver\\b']],
    src: 'https://fastapi.tiangolo.com/tutorial/response-status-code/',
  },
  {
    id: 'fa-401-403', level: 1,
    q: 'What is the difference between authentication and authorization, and between 401 and 403?',
    a: 'Authentication asks: who are you? If the token is missing or wrong, the answer is 401. Authorization asks: may you do this? If I know the user but the user has no right, the answer is 403. In FastAPI both checks are usually dependencies.',
    pic: {
      kind: 'flow',
      boxes: [['Request', 'with a token'], ['Who are you?', 'token missing or wrong: 401'], ['May you do this?', 'no right: 403'], ['Your function', 'answer: 200']],
      steps: [
        { at: 0, say: 'A request to a protected address.' },
        { at: 1, tone: 'bad', say: 'Authentication. No valid token: stop with 401.' },
        { at: 2, tone: 'bad', say: 'Authorization. Known user without the right: stop with 403.' },
        { at: [1, 2], tone: 'bad', say: '401: I do not know you. 403: I know you, but no.' },
      ],
    },
    code: `def current_user(token: Annotated[str, Depends(oauth2)]):
    user = users.get(token)
    if user is None:
        raise HTTPException(401, "Please log in")
    return user

def admin(user: Annotated[dict, Depends(current_user)]):
    if user["role"] != "admin":
        raise HTTPException(403, "Only for admins")
    return user

@app.delete("/users/{user_id}", dependencies=[Depends(admin)])
def remove(user_id: int): ...`, lang: 'python',
    trap: 'Also check the owner. A logged-in user must not read /orders/8 when order 8 belongs to another person. This is one of the most common holes in APIs.',
    points: [['Authentication: who are you', 'who are you|identity|who (the|they|someone|is|i|a) |login|log in|proves?|verif|who you'], ['401: token missing or wrong', '401|not (logged|authentic)|unauth|no token|invalid'], ['Authorization: may you do this', 'may you|permission|allowed|access|\\broles?\\b|\\brights?\\b|what (you|they|the user|that)'], ['403: known, but not allowed', '403|forbid|no (permission|access|right)']],
    src: 'https://fastapi.tiangolo.com/how-to/authentication-error-status-code/',
  },
  {
    id: 'fa-why-fast', level: 1,
    q: 'Why is FastAPI fast? What is it built on?',
    a: 'FastAPI stands on Starlette, a light async web framework, and Pydantic, whose core is written in Rust. Uvicorn is the server. While one request waits for the database, the same process can handle other requests. This matters more than the pure speed of the code.',
    pic: {
      kind: 'nest', tree: 'Uvicorn(Starlette(FastAPI and Pydantic(Your function)))',
      steps: [
        { now: ['Uvicorn'], say: 'Uvicorn is the server. It takes the request from the network.' },
        { now: ['Starlette'], say: 'Starlette does the web part: routes, middleware, WebSockets.' },
        { now: ['FastAPI and Pydantic'], say: 'FastAPI adds types. Pydantic checks data, with a Rust core.' },
        { good: ['Your function'], say: 'Then your function runs.' },
        { good: ['Uvicorn', 'Starlette', 'FastAPI and Pydantic', 'Your function'], say: 'Light, async layers. Waiting requests do not block the others.' },
      ],
    },
    code: `# development: starts again after each change
fastapi dev main.py

# production
fastapi run main.py --workers 4

# the same with the server directly
uvicorn main:app --workers 4`, lang: 'bash',
    trap: 'FastAPI does not make slow code fast. A slow query stays slow, and heavy calculation blocks the process.',
    points: [['Built on Starlette', 'starlette|uvicorn|\\basgi\\b'], ['Pydantic has a Rust core', 'pydantic|\\brust\\b'], ['Async: others run while one waits', 'waits|async|non.?block|concurren|event loop|asynchron']],
    src: 'https://fastapi.tiangolo.com/benchmarks/',
  },
  {
    id: 'fa-asgi-wsgi', level: 1,
    q: 'What is the difference between WSGI and ASGI?',
    a: 'Both are rules for how a Python server talks to a Python app. WSGI is the old one: one worker handles one request at a time, start to end. ASGI is async: one worker can handle many requests while they wait, and it supports WebSockets. FastAPI uses ASGI; Flask uses WSGI.',
    pic: {
      kind: 'time', end: 9,
      rows: [
        { name: 'WSGI, one worker', bars: [[0, 3, 'request A', 'wait'], [3, 6, 'request B', 'bad'], [6, 9, 'request C', 'bad']] },
        { name: 'ASGI, one worker', bars: [[0, 3, 'request A', 'good'], [0, 3, 'request B', 'good'], [0, 3, 'request C', 'good']] },
      ],
      marks: [[3, 'ASGI is done', 'good']],
      steps: [
        { at: 1.5, say: 'Three requests come. Each one waits for the database.' },
        { at: 3, say: 'ASGI starts the next one during the waiting. All are done.' },
        { at: 9, say: 'WSGI: one after the other. ASGI: many at a time.' },
      ],
    },
    code: `# the smallest ASGI app, without any framework
async def app(scope, receive, send):
    if scope["type"] != "http":
        return
    await send({"type": "http.response.start", "status": 200,
                "headers": [(b"content-type", b"text/plain")]})
    await send({"type": "http.response.body", "body": b"hi"})

# start it:  uvicorn main:app`, lang: 'python',
    trap: 'WSGI servers can also handle several requests, but with more threads or processes, not with one event loop.',
    points: [['Rules between server and app', 'server|interface|standard|specification|gateway|protocol'], ['WSGI: one request at a time', 'one request at a time|wsgi|synchron|\\bblock'], ['ASGI: many while they wait', 'asgi.*(many|async)|asgi.{0,90}(concurr|asynchron|multiple|same time|together|await)|asynchron'], ['ASGI supports WebSockets', 'websocket|real.?time|long.?lived|socket']],
    src: 'https://fastapi.tiangolo.com/deployment/manually/',
  },
  {
    id: 'fa-routers', level: 1,
    q: 'How do you organise a bigger FastAPI project?',
    a: 'I split it with APIRouter: one file for users, one for items, each with its own prefix and tags. The main file only includes the routers. Checks for a whole group, such as login, are dependencies of the router. Database code goes into its own files.',
    pic: {
      kind: 'tree', tree: 'main.py(routers/users.py(GET /users,POST /users),routers/items.py(GET /items,POST /items))',
      steps: [
        { now: ['main.py'], say: 'main.py creates the app. It has almost no code.' },
        { now: ['routers/users.py', 'routers/items.py'], tag: { 'routers/users.py': 'prefix /users', 'routers/items.py': 'prefix /items' }, say: 'One router for each subject, with its own prefix.' },
        { good: ['GET /users', 'POST /users', 'GET /items', 'POST /items'], tag: { 'routers/users.py': 'prefix /users', 'routers/items.py': 'prefix /items' }, say: 'Each router has its own addresses.' },
        { good: ['main.py', 'routers/users.py', 'routers/items.py'], now: ['GET /items', 'POST /items'], tag: { 'main.py': 'include_router', 'routers/items.py': 'login for all of these' }, say: 'main.py puts them together. A rule can protect a whole router.' },
      ],
    },
    code: `# routers/items.py
router = APIRouter(
    prefix="/items",
    tags=["items"],
    dependencies=[Depends(current_user)],   # login for all
)

@router.get("")
def list_items():
    return ["pen"]

# main.py
app = FastAPI()
app.include_router(router)`, lang: 'python',
    trap: 'A file must not import main.py to get the app. This makes a circular import. Routers know nothing about the app.',
    points: [['APIRouter for each subject', 'apirouter|router|separate files?|by (feature|domain|module)|split|modules?'], ['Prefix and tags', 'prefix|\\btags?\\b|include'], ['The main file includes them', 'include|include_router|main app|regist|combin|\\bmount'], ['Dependencies for a whole router', 'dependenc|\\bdepend|\\bauth|service|schema|shared']],
    src: 'https://fastapi.tiangolo.com/tutorial/bigger-applications/',
  },
  {
    id: 'fa-settings', level: 1,
    q: 'Where do you keep settings and secret keys?',
    a: 'In environment variables, never in the code. pydantic-settings reads them into a class with types. I read them when the app starts, so a missing or wrong value stops it at once. On my computer I use a .env file that is not in git. The endpoint gets the settings as a dependency.',
    pic: {
      kind: 'lanes', lanes: ['Environment or .env', 'class Settings', 'Your app'],
      code: 'class Settings(BaseSettings):\n    db_url: str\n    debug: bool = False',
      steps: [
        { line: 1, put: [['DB_URL=postgres…', 'DEBUG=1'], [], []], say: 'The values live outside the code.' },
        { line: [2, 3], put: [['DB_URL=postgres…', 'DEBUG=1'], ['db_url: str', 'debug: bool'], []], say: 'The class says which values you need, with types.' },
        { line: [2, 3], put: [['DB_URL=postgres…', 'DEBUG=1'], ['db_url: str', 'debug: bool'], ['+settings.db_url', '+settings.debug = True']], say: 'Text is converted: "1" becomes True.' },
        { line: 2, put: [['DB_URL=postgres…', 'DEBUG=1', '!DB_URL is missing'], ['db_url: str', 'debug: bool'], ['+settings.db_url', '+settings.debug = True', '!app does not start']], say: 'Keys stay out of the code. A missing value stops the start.' },
      ],
    },
    code: `from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    db_url: str
    debug: bool = False

@lru_cache                # read only once
def get_settings():
    return Settings()

get_settings()            # now, not at the first request
SettingsDep = Annotated[Settings, Depends(get_settings)]`, lang: 'python',
    trap: 'A key that was in git once is not secret any more, also when you delete the line. Make a new key.',
    points: [['Environment variables, not code', 'environment|\\benv|not in (the )?code|never|hard.?cod'], ['pydantic-settings reads and checks them', 'pydantic-settings|settings|base ?settings|pydantic|valid'], ['.env is not in git', '\\.env|git|ignore|commit|vault|secret(s)? manager|repo']],
    src: 'https://fastapi.tiangolo.com/advanced/settings/',
  },

  // ---------- 2 medium ----------
  {
    id: 'fa-request-path', level: 2,
    q: 'What happens with a request inside FastAPI, from start to answer?',
    a: 'Uvicorn receives it and calls the app. It goes through the middleware, then the router finds the right function. FastAPI runs the dependencies and checks the input. Then my function runs. The answer is filtered by the response model, turned into JSON, and goes back through the middleware.',
    pic: {
      kind: 'flow',
      boxes: [['Uvicorn', 'takes it from the network'], ['Middleware', 'on the way in and out'], ['Router', 'finds the function, or 404'], ['Check', 'dependencies, input, or 422'], ['Your function'], ['Response model', 'filter, then JSON']],
      steps: [
        { at: 0, say: 'The server receives the request.' },
        { at: 1, say: 'Middleware sees every request first.' },
        { at: 2, say: 'The router looks for method and path. Nothing found: 404.' },
        { at: 3, say: 'Dependencies run, input is checked. Wrong input: 422.' },
        { at: 4, tone: 'good', say: 'Only now your function runs.' },
        { at: 5, say: 'The answer is filtered and becomes JSON.' },
        { at: [0, 1, 2, 3, 4, 5], tone: 'good', say: 'In: all steps in this order. Out: back through the middleware.' },
      ],
    },
    trap: 'With wrong input your function never runs. So a print in the function shows nothing when the client gets a 422.',
    points: [['Middleware first', 'middleware|\\bcors\\b|\\blogg?'], ['The router finds the function', 'router|rout(e|er|ing)|match|path operation'], ['Dependencies and input checks', 'dependenc|check|valid|depends|\\bauth'], ['Response model and JSON at the end', 'response model|json|serial|turned into|convert|\\bjson']],
    src: 'https://fastapi.tiangolo.com/tutorial/middleware/',
  },
  {
    id: 'fa-pydantic-v2', level: 2,
    q: 'What changed between Pydantic version 1 and version 2?',
    a: 'The core was written again in Rust, so it is much faster, and the methods got new names that start with model_. For example dict() is now model_dump(), and parse_obj() is model_validate(). @validator became @field_validator, and class Config became model_config. FastAPI now needs version 2.',
    pic: {
      kind: 'compare', heads: ['Old: version 1', 'Now: version 2'],
      rows: [
        ['Object to dict', 'dict', 'model_dump'],
        ['Object to JSON', 'json', 'model_dump_json'],
        ['Dict to object', 'parse_obj', 'model_validate'],
        ['Check one field', '@validator', '@field_validator'],
        ['Settings of the model', 'class Config', 'model_config'],
        ['Read a database object', 'orm_mode', 'from_attributes'],
      ],
      say: ['Methods of a model now start with model_.', 'The same for JSON.', 'validate instead of parse.', 'There is also @model_validator for several fields.', 'model_config = ConfigDict(...).', 'For objects from SQLAlchemy.'],
    },
    code: `class User(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    name: str
    email: str

    @field_validator("email")
    @classmethod
    def small(cls, value: str) -> str:
        return value.lower()

user = User.model_validate({"name": "Ana", "email": "A@X.COM"})
print(user.model_dump())
# {'name': 'Ana', 'email': 'a@x.com'}`, lang: 'python',
    trap: 'In version 2, "x: str | None" without a default is required. Write "= None" to make it optional.',
    points: [['The core is in Rust and faster', 'rust|faster|perform|speed|quick|pydantic-core|rewrit'], ['model_dump, model_validate', 'model_dump|model_validate|\\bdump|\\.dict|renam'], ['field_validator and model_config', 'field_validator|model_config|validator|config ?dict|computed']],
    src: 'https://docs.pydantic.dev/latest/migration/',
  },
  {
    id: 'fa-patch', level: 2,
    q: 'What is the difference between PUT and PATCH? How do you update only some fields?',
    a: 'PUT replaces the whole object. PATCH changes only the fields that were sent. In FastAPI all fields of the update model are optional, and I call model_dump(exclude_unset=True). It returns only the fields that the client really sent, so the others are not replaced by None.',
    pic: {
      kind: 'lanes', lanes: ['In the database', 'The client sends', 'Result'],
      code: 'data = patch.model_dump()\ndata = patch.model_dump(\n    exclude_unset=True)',
      steps: [
        { put: [['name is "Pen"', 'price is 5'], ['only: price 7'], []], say: 'The client sends only the new price.' },
        { put: [['name is "Pen"', 'price is 5'], ['only: price 7'], ['!PUT: name is lost']], say: 'PUT replaces everything. What was not sent is lost.' },
        { line: 1, put: [['name is "Pen"', 'price is 5'], ['only: price 7'], ['!PUT: name is lost', '!PATCH: name is None']], say: 'PATCH, but wrong: the name that was not sent becomes None.' },
        { line: [2, 3], put: [['name is "Pen"', 'price is 5'], ['only: price 7'], ['!PUT: name is lost', '+PATCH: Pen, price 7']], say: 'PUT replaces everything. PATCH with exclude_unset changes only what was sent.' },
      ],
    },
    code: `class ItemPatch(BaseModel):
    name: str | None = None
    price: float | None = None

@app.patch("/items/{item_id}")
def change(item_id: int, patch: ItemPatch):
    item = items[item_id]                       # a dict
    item.update(patch.model_dump(exclude_unset=True))
    return item`, lang: 'python',
    trap: 'exclude_none is not the same. With it, a client can never set a field to null on purpose.',
    points: [['PUT replaces everything', 'put replaces|whole|replac|entire|\\bfull|complete|all (the )?field|everything'], ['PATCH changes only some fields', 'patch.*only|partial|\\bpart\\b|one field|\\bfew\\b|only (the|some|what|change)|specific'], ['exclude_unset=True', 'exclude_unset|exclude.?unset|model_dump|only (the )?(sent|given|provided|set) |unset|not sent|actually sent']],
    src: 'https://fastapi.tiangolo.com/tutorial/body-updates/',
  },
  {
    id: 'fa-depends', level: 2,
    q: 'How does dependency injection work in FastAPI? Why is it useful?',
    a: 'I write a function that gives something, for example the current user, and ask for it with Depends. FastAPI runs it before the endpoint and passes the result in. A dependency can need other ones. The same one runs only once per request. In tests I can replace it.',
    pic: {
      kind: 'tree', tree: 'endpoint(get_user(read_token),get_settings,get_db)',
      steps: [
        { now: ['endpoint'], say: 'The endpoint says what it needs. It does not create it.' },
        { now: ['get_user', 'get_settings', 'get_db'], say: 'It needs a user, the settings and a database session.' },
        { now: ['read_token'], tag: { get_user: 'needs a token' }, say: 'get_user needs a token first. So that runs before it.' },
        { good: ['read_token', 'get_user', 'get_settings', 'get_db'], tag: { get_db: '1 time per request' }, say: 'FastAPI runs all of them from the bottom to the top.' },
        { good: ['endpoint', 'read_token', 'get_user', 'get_settings', 'get_db'], tag: { endpoint: 'gets all results', get_db: '1 time per request' }, say: 'You ask, FastAPI delivers. In tests you replace any part.' },
      ],
    },
    code: `Limit = Annotated[int, Query(le=100)]

def page(skip: int = 0, limit: Limit = 20):
    return {"skip": skip, "limit": limit}

Page = Annotated[dict, Depends(page)]

@app.get("/items")
def list_items(p: Page):       # the same rules
    return p

@app.get("/users")
def list_users(p: Page):       # used again
    return p`, lang: 'python',
    trap: 'Write Depends(get_db), not Depends(get_db()). FastAPI must call the function itself.',
    points: [['A function gives what the endpoint needs', 'function|\\bclass|\\bcallable|reus|shared|provides?'], ['Depends: FastAPI runs it first', 'depends|inject|automatic'], ['Runs once per request', 'once|\\bcach|per request|one time|same request|once'], ['Easy to replace in tests', 'test|overrid|\\bmock|replac|\\bfake|swap']],
    src: 'https://fastapi.tiangolo.com/tutorial/dependencies/',
  },
  {
    id: 'fa-yield', level: 2,
    q: 'What does a dependency with yield do? When does the code after yield run?',
    a: 'Code before yield prepares something, for example a database session. The endpoint uses it. Code after yield cleans up, also after an error. By default it runs after the answer was sent. With scope="function" it runs before that, and with scope="lifespan" only when the app stops.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'function', bars: [[0, 2, 'open', 'now'], [2, 4, 'work', 'now'], [4, 6, 'close', 'good'], [6, 8, 'send', 'now']] },
        { name: 'request (normal)', bars: [[0, 2, 'open', 'now'], [2, 4, 'work', 'now'], [4, 6, 'send', 'now'], [6, 8, 'close', 'good']] },
        { name: 'lifespan', bars: [[0, 8, 'open for all requests', 'now'], [8, 10, 'close', 'good']] },
      ],
      steps: [
        { at: 2, say: 'Before yield: open the session.' },
        { at: 4, say: 'The endpoint works with it.' },
        { at: 6, say: 'function: closed before the answer is sent.' },
        { at: 8, say: 'request, the normal way: closed after the answer was sent.' },
        { at: 10, say: 'function: before the answer. request: after it. lifespan: when the app stops.' },
      ],
    },
    code: `def get_db():
    db = SessionLocal()
    try:
        yield db              # the endpoint uses it
    except Exception:
        db.rollback()
        raise                 # always raise it again
    finally:
        db.close()            # always runs

DB = Annotated[Session, Depends(get_db)]`, lang: 'python',
    trap: 'If you catch an exception in the dependency and do not raise it again, the error is hidden. Always raise it.',
    points: [['Before yield: prepare', 'before yield|set(s|ting)? ?(something |things |it )?up|\\bopen|before (the )?(endpoint|request|yield)|creat'], ['After yield: clean up, also after errors', 'clean|\\bclos|tear|finally|releas|after yield'], ['Normally after the answer was sent', 'after the answer|after the (respon|request|endpoint)|response (is|was|has been) sent|finish'], ['The scope can change this', 'scope|earlier|\\bscope\\b|before the response']],
    src: 'https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/#early-exit-and-scope',
  },
  {
    id: 'fa-async-def', level: 2,
    q: 'When do you write async def, and when a normal def?',
    a: 'async def runs in the event loop, so it must never block: I use it with libraries that have await. A normal def runs in a thread pool, so blocking code is safe there. The worst case is async def with blocking code: then all other requests have to wait.',
    pic: {
      kind: 'time', end: 9,
      rows: [
        { name: 'async def + sleep', bars: [[0, 3, 'A blocks', 'bad'], [3, 6, 'B blocks', 'bad'], [6, 9, 'C blocks', 'bad']] },
        { name: 'def + sleep', bars: [[0, 3, 'A in a thread', 'good'], [0, 3, 'B in a thread', 'good'], [0, 3, 'C in a thread', 'good']] },
        { name: 'async def + await', bars: [[0, 3, 'A waits', 'good'], [0, 3, 'B waits', 'good'], [0, 3, 'C waits', 'good']] },
      ],
      steps: [
        { at: 1.5, say: 'Three requests come. Each one needs 3 seconds of waiting.' },
        { at: 3, say: 'def and await: all three are done.' },
        { at: 9, say: 'Blocking code in async def: one after the other.' },
      ],
    },
    code: `@app.get("/bad")
async def bad():
    time.sleep(1)              # blocks the whole server!

@app.get("/ok")
def ok():
    time.sleep(1)              # runs in a thread

@app.get("/good")
async def good():
    await asyncio.sleep(1)     # the loop is free`, lang: 'python',
    trap: 'requests.get() and a normal SQLAlchemy session block. Use them only in def. In async def use an async HTTP client and AsyncSession.',
    points: [['async def runs in the event loop', 'event loop|\\bawait|non.?block|async (lib|driver|client)'], ['def runs in a thread pool', 'thread|\\bpool|separate thread|worker thread|synchron'], ['Blocking code in async def stops everything', 'block|freez|\\bstops?\\b|whole|everything|stall|\\bhang|starv']],
    src: 'https://fastapi.tiangolo.com/async/',
  },
  {
    id: 'fa-background', level: 2,
    q: 'How do you send an email without letting the user wait?',
    a: 'With BackgroundTasks. I add the function to the background tasks and return the answer. FastAPI sends the answer first and then runs the task in the same process. It is only for small jobs. If the server stops, the task is lost. For important or long jobs I use a queue such as Celery.',
    pic: {
      kind: 'time', end: 8,
      rows: [
        { name: 'Without', bars: [[0, 2, 'save', 'now'], [2, 6, 'send email', 'bad'], [6, 8, 'answer', 'now']] },
        { name: 'BackgroundTasks', bars: [[0, 2, 'save', 'now'], [2, 4, 'answer', 'good'], [4, 8, 'send email', 'wait']] },
      ],
      steps: [
        { at: 2, say: 'Both save the order first.' },
        { at: 4, say: 'With a background task the user has the answer now.' },
        { at: 8, say: 'The email is sent after the answer. The user does not wait.' },
      ],
    },
    code: `def send_email(to: str):
    print("email to", to)

@app.post("/orders", status_code=201)
def order(email: str, tasks: BackgroundTasks):
    # 1. save the order
    tasks.add_task(send_email, email)   # no brackets here
    return {"status": "saved"}          # 2. sent first`, lang: 'python',
    trap: 'A task gets only one try. If it fails, the user does not see it, so write errors to the log. A queue can try again.',
    points: [['BackgroundTasks runs after the answer', 'backgroundtasks|answer first|background|after the (respon|answer|return)|later|immediately'], ['Only for small jobs', 'small|\\bsimple|\\bshort|\\blight|\\bquick'], ['Lost when the server stops', 'lost|crash|restart|\\blos[et]|\\bgone|no retr|not (durable|persist|guarante|survive)|dies?\\b|in.?process|memory'], ['A queue for long or important jobs', 'queue|celery|redis|rabbit|\\barq\\b|\\brq\\b|dramatiq|\\bworker|broker']],
    src: 'https://fastapi.tiangolo.com/tutorial/background-tasks/',
  },
  {
    id: 'fa-middleware', level: 2,
    q: 'What is middleware, and in which order does it run?',
    a: 'Middleware is code around every request. It sees the request on the way in and the response on the way out. I use it for logging, timing and request ids. The middleware that was added last is the outer one: it runs first on the way in and last on the way out.',
    pic: {
      kind: 'nest', tree: 'B: added last(A: added first(Your function))',
      steps: [
        { now: ['B: added last'], say: 'In: the outer one runs first. It was added last.' },
        { now: ['A: added first'], say: 'In: then the inner one.' },
        { good: ['Your function'], say: 'Then your function makes the answer.' },
        { now: ['A: added first'], say: 'Out: the answer goes through A first.' },
        { now: ['B: added last', 'A: added first'], good: ['Your function'], say: 'In: B, A, function. Out: A, B. Like the layers of an onion.' },
      ],
    },
    code: `@app.middleware("http")
async def timing(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)      # go inside
    seconds = time.perf_counter() - start
    response.headers["X-Process-Time"] = f"{seconds:.4f}"
    return response`, lang: 'python',
    trap: 'Use a dependency, not middleware, for things that only some addresses need, such as login. Middleware runs for every request.',
    points: [['Runs around every request', 'every request|each request|all requests|every (single )?request|around|before and after|wraps?'], ['Uses: logging, timing', 'logging|timing|\\blog|\\btim|\\bcors\\b|\\bauth|header|compress'], ['The last added is the outer one', 'added last|last (one )?added|outermost|outer|revers|onion|\\blifo\\b']],
    src: 'https://fastapi.tiangolo.com/tutorial/middleware/#multiple-middleware-execution-order',
  },
  {
    id: 'fa-cors', level: 2,
    q: 'The front end gets a CORS error. What is it, and how do you fix it in FastAPI?',
    a: 'A browser does not let a page read data from another origin, unless the server allows it. The origin is protocol, domain and port. I add CORSMiddleware with the exact address of the front end in allow_origins. The browser reads this from the response headers.',
    pic: {
      kind: 'lanes', lanes: ['Web page', 'Browser', 'FastAPI'],
      steps: [
        { put: [['shop.com wants data'], [], ['api.com']], say: 'The page and the API have different addresses.' },
        { put: [['shop.com wants data'], ['asks: may shop.com?'], ['api.com']], say: 'For PUT or JSON the browser asks first, with OPTIONS.' },
        { put: [['shop.com wants data'], ['asks: may shop.com?'], ['+allowed: shop.com']], say: 'CORSMiddleware answers with the allowed address.' },
        { put: [['+shop.com gets the data', '!evil.com gets nothing'], ['compares the address'], ['+allowed: shop.com']], say: 'The server makes the list. The browser obeys it.' },
      ],
    },
    code: `from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://shop.example"],  # no / at the end
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
    allow_credentials=True,                  # for cookies
)`, lang: 'python',
    trap: 'CORS protects users in a browser, not your server. curl and other programs ignore it, so you still need login checks.',
    points: [['The browser blocks other origins', 'browser|different (origin|domain|port|address)|another (origin|domain)|same.origin'], ['The server must allow the origin', 'server allows|allow|permi|header|backend|configur'], ['CORSMiddleware with exact addresses', 'corsmiddleware|middleware|allow_origins|exact origin|specific origin|not (use )?\\*']],
    src: 'https://fastapi.tiangolo.com/tutorial/cors/',
  },
  {
    id: 'fa-errors', level: 2,
    q: 'How do you handle errors in FastAPI?',
    a: 'For expected errors I raise HTTPException with a status code. My business code raises its own exceptions, such as OutOfStock, and one exception handler turns them into an answer. FastAPI makes 422 for wrong input by itself. Everything else becomes a 500, which I write to the log.',
    pic: {
      kind: 'lanes', lanes: ['Your code raises', 'Who catches it', 'The client gets'],
      steps: [
        { put: [['HTTPException'], ['FastAPI'], ['+404 with your text']], say: 'You raise it, FastAPI makes the answer.' },
        { put: [['HTTPException', 'wrong input'], ['FastAPI', 'FastAPI, by itself'], ['+404 with your text', '+422 with the field']], say: 'Wrong input: your function does not even run.' },
        { put: [['HTTPException', 'wrong input', 'OutOfStock'], ['FastAPI', 'FastAPI, by itself', 'your handler'], ['+404 with your text', '+422 with the field', '+409 sold out']], say: 'Your own error: one handler for the whole app.' },
        { put: [['HTTPException', 'wrong input', 'OutOfStock', '!a bug: KeyError'], ['FastAPI', 'FastAPI, by itself', 'your handler', '!nobody'], ['+404 with your text', '+422 with the field', '+409 sold out', '!500, no details']], say: 'Expected errors get a clear code. Bugs become 500.' },
      ],
    },
    code: `class OutOfStock(Exception):
    pass

@app.exception_handler(OutOfStock)
async def sold_out(request: Request, exc: OutOfStock):
    return JSONResponse({"detail": "Sold out"}, status_code=409)

@app.post("/buy/{item_id}")
def buy(item_id: int):
    if item_id == 1:
        raise OutOfStock      # no HTTP in the business code
    return {"ok": True}`, lang: 'python',
    trap: 'Never send the text of a real exception to the client. It can show table names, file paths or secrets.',
    points: [['HTTPException with a status code', 'httpexception|http ?exception|\\braise\\b'], ['An exception handler for own errors', 'handler|custom|global|exception_handler'], ['422 comes by itself', '422|valid(ation)?|automatic|requestvalidation'], ['Bugs become 500 and go to the log', '500|internal|\\blog|unexpect|unhandled|sentry']],
    src: 'https://fastapi.tiangolo.com/tutorial/handling-errors/',
  },
  {
    id: 'fa-jwt', level: 2,
    q: 'How does login with OAuth2 and JWT work in FastAPI?',
    a: 'The user sends name and password once. I compare the password with the stored hash, then return a signed token with the user id and a short expiry time. The client sends this token with every request. A dependency checks signature and time, and gives the user to the endpoint.',
    pic: {
      kind: 'lanes', lanes: ['Browser', 'FastAPI', 'Database'],
      steps: [
        { put: [['name and password'], [], ['password hash']], say: 'The user logs in one time.' },
        { put: [[], ['name and password', 'compare with the hash'], ['password hash']], say: 'FastAPI compares the password with the Argon2 hash.' },
        { put: [['+token: user 7, 15 min'], ['signs with secret key'], ['password hash']], say: 'It signs a token with the user id and an end time.' },
        { put: [['Bearer token'], ['signature right?', 'still in time?'], ['password hash']], say: 'Every request brings the token. FastAPI checks it.' },
        { put: [['+password sent 1 time', '+token sent every time'], ['+signature is right', '+time is not over', '+user = 7'], ['only a hash is stored']], say: 'One login, then a signed token. Wrong or old token: 401.' },
      ],
    },
    code: `oauth2 = OAuth2PasswordBearer(tokenUrl="token")

def make_token(user_id: int) -> str:
    end = datetime.now(UTC) + timedelta(minutes=15)
    data = {"sub": str(user_id), "exp": end}
    return jwt.encode(data, KEY, "HS256")

def current_user(token: Annotated[str, Depends(oauth2)]) -> int:
    try:
        data = jwt.decode(token, KEY, algorithms=["HS256"])
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Please log in again")
    return int(data["sub"])`, lang: 'python',
    trap: 'A JWT is signed, not encrypted: everyone can read it. Put no secrets in it. And you cannot easily take it back, so keep the time short.',
    points: [['Password is compared with a hash', 'hash|bcrypt|argon|verif\\w* (the )?(password|credential|username)|check (the )?(password|credential)'], ['The server returns a signed token', 'signed|\\bsign|access token|\\bissue|creat\\w* (a )?(jwt|token)'], ['Sent with every request', 'every request|header|bearer|each request|authorization'], ['A dependency checks signature and time', 'dependency|expiry|\\bdepend|expir|verif|decod|current.?user']],
    src: 'https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/',
  },
  {
    id: 'fa-db-session', level: 2,
    q: 'How do you handle database connections when many people use the API?',
    a: 'One engine for the whole app. It holds a pool of open connections. Each request gets its own session from a dependency with yield, takes a connection from the pool, and gives it back at the end. I never share one session between requests.',
    pic: {
      kind: 'lanes', lanes: ['Pool in the engine', 'Request 1', 'Request 2', 'Request 3'],
      steps: [
        { put: [['connection 1', 'connection 2'], [], [], []], say: 'The app starts with one engine. It keeps connections open.' },
        { put: [['connection 2'], ['connection 1'], [], []], say: 'Request 1 opens a session and borrows a connection.' },
        { put: [[], ['connection 1'], ['connection 2'], ['waits']], say: 'Request 2 takes the other one. Request 3 has to wait.' },
        { put: [[], ['+finished'], ['connection 2'], ['connection 1']], say: 'Request 1 ends and gives it back. Request 3 can start.' },
        { put: [['+connection 1', '+connection 2'], ['+own session'], ['+own session, too'], ['+own session as well']], say: 'One pool for the app. One session for each request.' },
      ],
    },
    code: `engine = create_engine(DB_URL, pool_size=5, max_overflow=10)

def get_session():
    with Session(engine) as session:
        yield session              # closed after the request

SessionDep = Annotated[Session, Depends(get_session)]

@app.get("/heroes/{hero_id}")
def read_hero(hero_id: int, session: SessionDep):
    hero = session.get(Hero, hero_id)
    if hero is None:
        raise HTTPException(404, "Hero not found")
    return hero`, lang: 'python',
    trap: 'Each worker process has its own pool. 8 workers with 15 connections can open 120, and PostgreSQL allows 100 by default. Use small pools or PgBouncer.',
    points: [['One engine with a pool', 'pool|\\bpool|\\breus|open connections'], ['One session for each request', 'own session|each request|per request|every request|one session|\\bown\\b|new session'], ['A dependency with yield closes it', 'yield|gives it back|\\bclos|finally|get_db|dependency|return\\w* (it|the)']],
    src: 'https://fastapi.tiangolo.com/tutorial/sql-databases/#create-a-session-dependency',
  },
  {
    id: 'fa-migrations', level: 2,
    q: 'What are database migrations? How do you add a column in production?',
    a: 'A migration is a small file that changes the tables step by step, and it is in git. With Alembic I change the model, let it create the migration, read the file, and run upgrade before the new version of the app starts. create_all only creates missing tables; it never changes one.',
    pic: {
      kind: 'lanes', lanes: ['Python model', 'Migration file', 'Table in the database'],
      steps: [
        { put: [['id, name'], [], ['id, name, 5000 rows']], say: 'Model and table are the same.' },
        { put: [['+id, name, phone'], [], ['!no phone column']], say: 'You add a field to the model. The table does not know it.' },
        { put: [['+id, name, phone'], ['+003: add phone'], ['!no phone column']], say: 'Alembic compares both and writes a file. You read it.' },
        { put: [['+id, name, phone'], ['+003: add phone', '+upgrade head'], ['+phone added', '+5000 rows are kept']], say: 'upgrade changes the table. The data stays.' },
      ],
    },
    code: `# compare models and tables, write a migration file
alembic revision --autogenerate -m "add phone"

# read the file in migrations/versions, then
alembic upgrade head

# go one step back
alembic downgrade -1`, lang: 'bash',
    trap: 'If you rename a column, Alembic sees "one removed, one added", and the data is lost. Always read the file before you run it.',
    points: [['A file that changes the tables', 'changes the tables|file|schema|\\bstructure|version(ed|s)?\\b|script'], ['Alembic creates it from the models', 'alembic|autogenerat|revision|upgrade'], ['Run it before the new version starts', 'before|nullable|default|backup|compat|two steps|expand|\\bfirst\\b|backfill|before'], ['create_all does not change tables', 'create_all|create_all|not (change|alter)']],
    src: 'https://alembic.sqlalchemy.org/en/latest/tutorial.html',
  },
  {
    id: 'fa-pagination', level: 2,
    q: 'How do you return a long list page by page? What do you do with wrong values?',
    a: 'With limit and offset as query parameters. Query(ge=1, le=100) stops wrong values with a 422, so nobody can ask for a million rows. Offset gets slow on late pages, because the database reads and drops all earlier rows. For big tables I use a cursor: give me 20 rows after id 5000.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'offset, page 1', bars: [[0, 1, '20 rows', 'good']] },
        { name: 'offset, page 5000', bars: [[0, 9, 'reads 100,000 rows, drops them', 'bad'], [9, 10, '20', 'now']] },
        { name: 'cursor, page 1', bars: [[0, 1, '20 rows', 'good']] },
        { name: 'cursor, page 5000', bars: [[0, 1, '20 rows', 'good']] },
      ],
      steps: [
        { at: 1, say: 'The first page is fast in both ways.' },
        { at: 9, say: 'A late page with offset: the database reads everything before it.' },
        { at: 10, say: 'A cursor starts at the last id. Every page is fast.' },
      ],
    },
    code: `Limit = Annotated[int, Query(ge=1, le=100)]

@app.get("/items")
def list_items(db: DB, limit: Limit = 20, after: int = 0):
    query = (
        select(Item).limit(limit)
        .where(Item.id > after)      # the cursor
        .order_by(Item.id)           # always sort
    )
    rows = db.scalars(query).all()
    last = rows[-1].id if rows else None
    return {"items": rows, "next": last}`, lang: 'python',
    trap: 'With a cursor you cannot jump to page 57. For an admin table with page numbers, offset is fine.',
    points: [['limit and offset as query parameters', 'limit|offset|\\bskip|page (size|number)|\\bquery\\b'], ['Rules stop wrong values', '422|query\\(|valid|\\bge\\b|\\ble\\b|maximum|\\bmax|between 1|reject'], ['Offset is slow on late pages', 'offset gets slow|slow|offset.{0,60}(slow|scan|skip|expensive|deep|large|big)|deep page'], ['A cursor is fast for big tables', 'cursor|last (seen )?id|key.?set']],
    src: 'https://fastapi.tiangolo.com/tutorial/query-params-str-validations/',
  },
  {
    id: 'fa-testing', level: 2,
    q: 'How do you test a FastAPI app without the real database?',
    a: 'With pytest and TestClient, which calls the app directly, without a running server. In app.dependency_overrides I replace get_db with a function that gives a test database. The endpoint does not notice it. After the test I clear the overrides.',
    pic: {
      kind: 'lanes', lanes: ['Endpoint asks for', 'Overrides', 'Endpoint gets'],
      code: 'app.dependency_overrides[get_db] = \\\n    test_db',
      steps: [
        { put: [['Depends(get_db)'], ['empty'], ['!the real database']], say: 'Normally the endpoint gets the real database.' },
        { line: [1, 2], put: [['Depends(get_db)'], ['+get_db → test_db'], []], say: 'The test writes a replacement into this dict.' },
        { line: [1, 2], put: [['Depends(get_db)'], ['+get_db → test_db'], ['+the test database']], say: 'Same endpoint, same code, but a test database.' },
      ],
    },
    code: `from fastapi.testclient import TestClient

@pytest.fixture
def client():
    app.dependency_overrides[get_db] = lambda: {1: "pen"}
    with TestClient(app) as c:       # also runs the lifespan
        yield c
    app.dependency_overrides.clear()

def test_read(client):
    answer = client.get("/items/1")
    assert answer.status_code == 200
    assert client.get("/items/9").status_code == 404`, lang: 'python',
    trap: 'TestClient(app) without "with" does not run the startup part. TestClient uses the package httpx2; with the older httpx you get a warning.',
    points: [['TestClient calls the app directly', 'testclient|test ?client|httpx|asyncclient'], ['dependency_overrides replaces parts', 'dependency_overrides|replace|overrid|\\bfake|\\bmock|swap'], ['A test database, not the real one', 'test database|sqlite|separate|in.?memory|temporary|\\bdocker|roll(ed)? ?back|testcontainer|throwaway']],
    src: 'https://fastapi.tiangolo.com/advanced/testing-dependencies/',
  },
  {
    id: 'fa-lifespan', level: 2,
    q: 'What is the lifespan of an app? Where do you load an AI model or open a client?',
    a: 'Lifespan means: code that runs once at the start and once at the stop of the app. There I open connection pools or load an AI model, so requests do not wait for it. Today I use a dependency with scope="lifespan". Older code has a lifespan function, or on_event, which is deprecated.',
    pic: {
      kind: 'time', end: 12,
      rows: [
        { name: 'Lifespan', bars: [[0, 3, 'load', 'now'], [11, 12, 'close', 'now']] },
        { name: 'Model in memory', bars: [[3, 11, 'one for all requests', 'good']] },
        { name: 'Requests', bars: [[3.5, 5, 'A', 'good'], [5.5, 7, 'B', 'good'], [7.5, 9, 'C', 'good']] },
      ],
      marks: [[3, 'App is ready', 'good']],
      steps: [
        { at: 3, say: 'Start: the slow work is done once, before the first request.' },
        { at: 9, say: 'All requests use the same model. Nobody waits for loading.' },
        { at: 12, say: 'Stop: code after yield closes everything.' },
      ],
    },
    code: `def load_model():
    model = {"answer": 42}       # slow: only once
    yield model
    model.clear()                # when the app stops

Model = Annotated[dict, Depends(load_model, scope="lifespan")]

@app.get("/predict")
def predict(model: Model):
    return model["answer"]

# older way, still works: FastAPI(lifespan=my_function)`, lang: 'python',
    trap: 'It runs once in each worker process. With 4 workers, a model of 2 GB needs 8 GB of memory.',
    points: [['Runs once at start and once at stop', 'once at the start|start|startup|shut ?down|starts? and (stops?|shut)|begin'], ['For pools, clients, AI models', 'pool|model|connection|\\bclient|load|\\bpool'], ['Dependency with scope="lifespan"', 'scope|app\\.state|\\bstate\\b|\\bdepend'], ['on_event is deprecated', 'deprecated|on_event|\\bold|startup event|instead of|replac|before yield|events']],
    src: 'https://fastapi.tiangolo.com/advanced/lifespan/',
  },
  {
    id: 'fa-upload', level: 2,
    q: 'How do you accept a file upload? What is the difference between bytes and UploadFile?',
    a: 'With bytes the whole file is in memory. With UploadFile only the first megabyte stays in memory; the rest goes to a temporary file on disk, so big files are safe. UploadFile also gives name, type and size. I set a size limit and never trust the file name.',
    pic: {
      kind: 'lanes', lanes: ['You use', 'In memory', 'On the disk'],
      steps: [
        { put: [['video, 500 MB'], [], []], say: 'A user uploads a big file.' },
        { put: [['bytes'], ['!all 500 MB'], ['nothing']], say: 'With bytes everything goes into memory. Ten users: 5 GB.' },
        { put: [['bytes', 'UploadFile'], ['!all 500 MB', '+only 1 MB'], ['nothing', '+the other 499 MB']], say: 'bytes: all in memory. UploadFile: the big part goes to disk.' },
      ],
    },
    code: `app = FastAPI(max_body_size=20 * 1024 * 1024)   # 20 MB

@app.post("/photos")
async def upload(file: UploadFile):
    if file.content_type not in {"image/png", "image/jpeg"}:
        raise HTTPException(415, "Only PNG or JPEG")
    size = 0
    while chunk := await file.read(64 * 1024):  # small pieces
        size += len(chunk)
    return {"name": f"{uuid4()}", "size": size} # own name`, lang: 'python',
    trap: 'The client can lie about content_type and file name. Check the real content, and make your own file name. A name like ../../app.py is an attack.',
    points: [['bytes: all in memory', 'bytes.*memory|memory|\\bwhole\\b|entire|all at once'], ['UploadFile: big part on disk', 'disk|temporary|spool|\\btemp|\\bdisk|chunk|stream|file.?like'], ['Limit the size', 'limit|size|\\bmax|\\bmb\\b|large files|small files|size|limit'], ['Do not trust the file name', 'trust|name|path|rename|uuid|content type|sanit|filename|extension|magic']],
    src: 'https://fastapi.tiangolo.com/tutorial/request-files/',
  },
  {
    id: 'fa-stream', level: 2,
    q: 'How do you send an answer piece by piece, for example text from an AI model?',
    a: 'With streaming. The endpoint uses yield instead of return, and each piece is sent at once. For a browser I use server-sent events with EventSourceResponse. The user sees the first words early, and the server does not keep the whole answer in memory.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'Normal answer', bars: [[0, 8, 'make the whole text', 'wait'], [8, 10, 'show', 'bad']] },
        { name: 'Streaming', bars: [[0, 2, 'part 1', 'good'], [2, 4, 'part 2', 'good'], [4, 6, 'part 3', 'good'], [6, 8, 'part 4', 'good']] },
      ],
      marks: [[2, 'first words', 'good']],
      steps: [
        { at: 2, say: 'With streaming the user already reads the first words.' },
        { at: 6, say: 'Each new part is sent at once.' },
        { at: 10, say: 'Same total time, but the first words come much earlier.' },
      ],
    },
    code: `from collections.abc import AsyncIterable
from fastapi.sse import EventSourceResponse

class Part(BaseModel):
    text: str

@app.get("/chat", response_class=EventSourceResponse)
async def chat() -> AsyncIterable[Part]:
    for word in ["Hello", "from", "the", "model"]:
        await asyncio.sleep(0.1)
        yield Part(text=word)

# in the browser:  new EventSource("/chat")`, lang: 'python',
    trap: 'After the first piece is sent, the status code is fixed. If an error comes later, you cannot change it to 500. Send an error event instead.',
    points: [['yield instead of return', 'yield|generator|streaming ?response|chunk|yields?'], ['Server-sent events for the browser', 'server-sent|eventsource|\\bsse\\b|event.?stream|websocket|stream'], ['First words come early', 'early|first words|immediately|\\bfast|as (they|it|soon) |step by step|not (wait|have)|time.to.first|while|perceived|progress'], ['Little memory', 'memory|\\bram\\b|not (load|keep|store|hold|buffer)|buffer|all at once']],
    src: 'https://fastapi.tiangolo.com/tutorial/server-sent-events/',
  },
  {
    id: 'fa-websocket', level: 2,
    q: 'When do you use WebSockets, and how do they work in FastAPI?',
    a: 'A WebSocket is one connection that stays open, and both sides can send at any time. I use it for chat, games or live editing. In FastAPI I accept the connection, then receive and send in a loop. If only the server sends, server-sent events are simpler.',
    pic: {
      kind: 'lanes', lanes: ['Browser', 'Open connection', 'FastAPI'],
      code: 'await ws.accept()\nwhile True:\n    text = await ws.receive_text()\n    await ws.send_text("got " + text)',
      steps: [
        { line: 1, put: [['new WebSocket(…)'], ['+stays open'], ['accept()']], say: 'The browser asks once. The connection stays open.' },
        { line: 3, put: [[], ['+stays open', 'hi →'], ['receive_text()']], say: 'The browser sends a message.' },
        { line: 4, put: [[], ['+stays open', '← got hi'], ['send_text()']], say: 'The server sends back, with no new request.' },
        { line: 4, put: [['+can send any time'], ['+stays open', '↔ both ways'], ['+can send at any time']], say: 'One open connection. Both sides send when they want.' },
      ],
    },
    code: `@app.websocket("/ws")
async def chat(ws: WebSocket):
    await ws.accept()
    try:
        while True:
            text = await ws.receive_text()
            await ws.send_text(f"got {text}")
    except WebSocketDisconnect:
        print("the user is gone")`, lang: 'python',
    trap: 'A list of connections in memory works only with one worker. With more workers, send the messages through Redis, so that everyone gets them.',
    points: [['One connection that stays open', 'stays open|persist|long.?lived|kept? open|open connection|full.?duplex|\\bloop\\b|continuous|any time'], ['Both sides can send', 'both|two.?way|bidirect|duplex|client and server|both'], ['For chat, games, live editing', 'chat|game|live|notif|real.?time|dashboard|collab'], ['Only the server sends: SSE is simpler', 'server-sent|\\bsse\\b|event.?source|one.?way|one direction|only (the )?server|server.sent']],
    src: 'https://fastapi.tiangolo.com/advanced/websockets/',
  },

  {
    id: 'fa-todo-api', level: 2,
    q: 'How would you build a small to-do API with a login and tests in an interview?',
    a: 'First I ask what is needed and write down the endpoints. Then I make three models: for the table, for the input and for the output. The login gives a signed token, and a dependency finds the user. Each user can use only their own to-dos. Then I test the good case and the errors of every endpoint.',
    pic: {
      kind: 'lanes', lanes: ['Endpoint', 'Good answer', 'Error'],
      steps: [
        { put: [['POST /token'], ['+200, a token'], ['!bad login: 401']], say: 'First the login. It gives a signed token.' },
        { put: [['POST /token', 'POST /todos'], ['+200, a token', '+201, created'], ['!bad login: 401', '!empty title: 422']], say: 'Create: check the title and save it for this user.' },
        { put: [['POST /token', 'POST /todos', 'GET /todos'], ['+200, a token', '+201, created', '+200, my list'], ['!bad login: 401', '!empty title: 422', '!no token: 401']], say: 'Read: only my own to-dos, and only with a token.' },
        { put: [['POST /token', 'POST /todos', 'GET /todos', 'PATCH /todos/1'], ['+200, a token', '+201, created', '+200, my list', '+200, changed'], ['!bad login: 401', '!empty title: 422', '!no token: 401', '!not mine: 404']], say: 'Change: another user gets 404, as if it does not exist.' },
        { put: [['POST /token', 'POST /todos', 'GET /todos', 'PATCH /todos/1', 'DELETE /todos/1'], ['+200, a token', '+201, created', '+200, my list', '+200, changed', '+204, deleted'], ['!bad login: 401', '!empty title: 422', '!no token: 401', '!not mine: 404', '!again: 404']], say: 'Five endpoints. Each green box and each red box is one test.' },
      ],
    },
    code: `def my_todo(todo_id: int, user: Me, db: DB) -> Todo:
    todo = db.get(Todo, todo_id)
    if todo is None or todo.user_id != user.id:
        raise HTTPException(404, "No such to-do")
    return todo

Mine = Annotated[Todo, Depends(my_todo)]  # also for DELETE
@app.patch("/todos/{todo_id}", response_model=TodoOut)
def change(todo: Mine, new: TodoChange, db: DB):
    sent = new.model_dump(exclude_unset=True)
    for name in sent:
        setattr(todo, name, sent[name])
    db.commit()
    return todo`, lang: 'python',
    trap: 'Do not forget the owner. If the endpoint looks only at the id, every user who is logged in can change the to-dos of all others.',
    points: [['Write down the endpoints first', 'endpoints|endpoint|\\broutes?\\b|\\bcrud\\b|requirement|scope'], ['Models for table, input and output', 'models|\\bmodels?\\b|schema|pydantic|\\btable'], ['A dependency finds the user', 'dependency|token|\\bjwt\\b|current.?user|\\bdepend|owner|\\bauth'], ['Test the good case and the errors', 'test|pytest|test ?client|\\b40[14]\\b|another (user)?|edge']],
    src: 'https://fastapi.tiangolo.com/tutorial/sql-databases/#update-the-app-with-multiple-models',
  },
  // ---------- 3 hard ----------
  {
    id: 'fa-many-users', level: 3,
    q: 'How do you keep an API fast and safe when many people use it?',
    a: 'I measure first and fix the slowest part. For speed: an index and small pages in the database, a cache, slow jobs in a queue, and then more workers. For safety: HTTPS, a login check on every private endpoint, checked input, queries with parameters, and a limit for each user.',
    pic: {
      kind: 'lanes', lanes: ['Place', 'Fast', 'Safe'],
      steps: [
        { put: [['API', 'Database'], ['!1 worker, full', '!reads all rows'], ['!no checks', '!SQL as text']], say: 'Many users come. One worker, big queries, no checks.' },
        { put: [['API', 'Database'], ['!1 worker, full', '+index, pages'], ['!no checks', '+SQL parameters']], say: 'Measure. Often the database is slow: add an index and small pages.' },
        { put: [['API', 'Redis', 'Database'], ['!1 worker, full', '+cache, queue', '+index, pages'], ['!no checks', '+user limit', '+SQL parameters']], say: 'Redis: a cache, a queue for slow jobs, a limit for each user.' },
        { put: [['API', 'Redis', 'Database'], ['+more workers', '+cache, queue', '+index, pages'], ['+login, checks', '+user limit', '+SQL parameters']], say: 'API: more workers. Each one checks the login and the input.' },
        { put: [['Proxy', 'API', 'Redis', 'Database'], ['+shares load', '+more workers', '+cache, queue', '+index, pages'], ['+HTTPS', '+login, checks', '+user limit', '+SQL parameters']], say: 'Every place does one thing for speed and one thing for safety.' },
      ],
    },
    code: `class Order(Base):
    __tablename__ = "orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(index=True)  # index

Size = Annotated[int, Query(ge=1, le=100)]     # checked input

@app.get("/orders", dependencies=[Depends(limit)])  # user limit
def my_orders(me: Me, db: DB, last: int = 0, size: Size = 20):
    query = select(Order).where(Order.user_id == me.id)
    query = query.where(Order.id > last)
    query = query.order_by(Order.id).limit(size)   # small page
    return db.scalars(query).all()`, lang: 'python',
    trap: 'Do not start with more servers. If one query is slow, ten workers only send the same slow query ten times.',
    points: [['Measure first', 'measure|monitor|profil|load test|metric|\\bwatch|observ'], ['Less work for the database', 'index|pages|cache|quer|n\\+1|redis|\\bpool|pagina|cach'], ['Slow jobs in a queue, more workers', 'queue|workers|celery|background|load balanc|\\bscal|several workers|replica|instance|stateless'], ['Login, checked input and limits', 'login|input|limit|\\brate|\\bauth|valid|https|throttl|timeout']],
    src: 'https://fastapi.tiangolo.com/deployment/concepts/',
  },
  {
    id: 'fa-n-plus-1', level: 3,
    q: 'What is the N+1 query problem, and how do you fix it?',
    a: 'I load a list with one query, and then the ORM runs one more query for each item to load related data. 100 authors make 101 queries. I fix it by loading the related data together: selectinload makes only two queries, joinedload makes one. I find the problem by logging the SQL.',
    pic: {
      kind: 'time', end: 12,
      rows: [
        { name: 'Lazy: 1 + N', bars: [[0, 3.2, 'authors', 'now'], [3.2, 6.4, 'books 1', 'bad'], [6.4, 9.6, 'books 2', 'bad'], [9.6, 12, '… 100', 'bad']] },
        { name: 'selectinload', bars: [[0, 3.2, 'authors', 'now'], [3.2, 6.8, 'all books', 'good']] },
      ],
      marks: [[6.8, 'done', 'good']],
      steps: [
        { at: 3.2, say: 'Query 1 loads the authors. Same in both ways.' },
        { at: 6.8, say: 'selectinload gets all books with one more query. Done.' },
        { at: 12, say: 'Lazy: one more query for each author. 100 authors, 101 queries.' },
      ],
    },
    code: `# bad: 1 query, then 1 more for each author
for author in db.scalars(select(Author)):
    print(author.name, len(author.books))

# good: 2 queries, for any number of authors
query = select(Author).options(selectinload(Author.books))
for author in db.scalars(query):
    print(author.name, len(author.books))

# show the SQL:  create_engine(url, echo=True)`, lang: 'python',
    trap: 'The response model can start it too: if UserOut has a list of orders, reading this list loads them one by one. With AsyncSession you get an error instead.',
    points: [['One query more for each item', 'each item|101|(one|a|separate|extra|another|n) (more |extra |additional |separate )?quer.{0,30}(each|every|per|item|row)|in a loop'], ['Load the related data together', 'together|selectinload|joinedload|\\bjoin|eager|one query|two quer|prefetch|\\bin\\b clause|batch'], ['Find it by logging the SQL', 'log|\\becho\\b|debug|monitor|profil|\\btool|spot|detect|trac']],
    src: 'https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html',
  },
  {
    id: 'fa-workers', level: 3,
    q: 'How do you run FastAPI in production? How many workers do you need?',
    a: 'With fastapi run behind a proxy that does HTTPS. One worker is one process and uses one CPU core, so on one server I start about one worker per core. In Kubernetes I run one process per container and add containers. Workers share no memory, so shared data goes to Redis or the database.',
    pic: {
      kind: 'tree', tree: 'HTTPS proxy(Worker 1,Worker 2,Worker 3)',
      steps: [
        { now: ['HTTPS proxy'], say: 'Users reach only the proxy. It does HTTPS.' },
        { good: ['Worker 1', 'Worker 2', 'Worker 3'], tag: { 'Worker 1': 'core 1', 'Worker 2': 'core 2', 'Worker 3': 'core 3' }, say: 'Each worker is a process of its own, on its own core.' },
        { bad: ['Worker 1', 'Worker 2', 'Worker 3'], tag: { 'Worker 1': 'visits = 5', 'Worker 2': 'visits = 2', 'Worker 3': 'visits = 9' }, say: 'A counter in memory is wrong: each worker has its own.' },
        { now: ['HTTPS proxy'], good: ['Worker 1', 'Worker 2', 'Worker 3'], tag: { 'HTTPS proxy': 'shares out requests', 'Worker 1': 'no shared memory', 'Worker 2': 'use Redis for that', 'Worker 3': 'one for each core' }, say: 'About one worker per core. Shared data lives outside.' },
      ],
    },
    code: `# one server, 4 cores
fastapi run app/main.py --workers 4

# Dockerfile for Kubernetes: one process in each container
# FROM python:3.14-slim
# WORKDIR /code
# COPY requirements.txt .
# RUN pip install -r requirements.txt
# COPY app app
# CMD ["fastapi", "run", "app/main.py", "--port", "80"]`, lang: 'bash',
    trap: 'Never use fastapi dev or --reload in production. Run migrations once before the start, not in each worker.',
    points: [['A proxy does HTTPS', 'proxy|https|nginx|\\btls\\b|\\bssl\\b|traefik|caddy|load balanc|reverse'], ['About one worker per core', 'per core|cpu core|\\bcores?\\b|\\bcpus?\\b|2.?n'], ['Kubernetes: one process per container', 'container|\\bpods?\\b|replica|\\bdocker|kubernetes|orchestrat'], ['Workers share no memory', 'share no memory|redis|own (memory|process|copy)|separate (memory|process)|each worker|independent|own (connection|pool)|per worker|in.?memory|stateless|redis']],
    src: 'https://fastapi.tiangolo.com/deployment/docker/#one-process-per-container',
  },
  {
    id: 'fa-long-job', level: 3,
    q: 'A request starts a job that needs five minutes. How do you build this?',
    a: 'I do not let the request wait. The API saves the job, puts it in a queue and answers 202 with a job id at once. A worker, which is a separate process, takes the job and does the work. The client asks for the status with the id, or gets a message at the end.',
    pic: {
      kind: 'lanes', lanes: ['Client', 'API', 'Queue', 'Worker'],
      steps: [
        { put: [['make a report'], [], [], []], say: 'The client asks for a big report.' },
        { put: [['+202, job 7'], [], ['job 7'], []], say: 'The API puts the job in a queue and answers at once.' },
        { put: [['+202, job 7'], ['+free for others'], [], ['job 7']], say: 'A worker takes the job. The API is free.' },
        { put: [['GET /reports/7'], ['status: "running"'], [], ['job 7']], say: 'The client asks how far it is.' },
        { put: [['+gets the report'], ['+answers fast: 202'], ['+keeps the jobs'], ['+does the slow work']], say: 'Fast answer, slow work somewhere else.' },
      ],
    },
    code: `@app.post("/reports", status_code=202)
def start(db: DB):
    job = Job(status="waiting")
    db.add(job)
    db.commit()
    queue.enqueue("make_report", job.id)    # RQ, Celery, ...
    return {"job": job.id, "status": f"/reports/{job.id}"}

@app.get("/reports/{job_id}")
def status(job_id: int, db: DB):
    if (job := db.get(Job, job_id)) is None:
        raise HTTPException(404)
    return {"status": job.status}`, lang: 'python',
    trap: 'A queue can deliver the same job two times. The worker must handle this: check first if the job is already done.',
    points: [['Answer 202 at once with an id', '202|(job|task).?id|immediately|at once|accept|right away|\\bid\\b'], ['Put the job in a queue', 'queue|celery|redis|rabbit|\\barq\\b|broker|\\bsqs\\b|\\brq\\b'], ['A separate worker does it', 'worker|celery|background process|separate process|consumer'], ['The client asks for the status', 'status|\\bpoll|\\bcheck|websocket|notif|webhook|progress|\\bsse\\b']],
    src: 'https://fastapi.tiangolo.com/tutorial/background-tasks/#caveat',
  },
  {
    id: 'fa-call-services', level: 3,
    q: 'Your endpoint calls two other services. How do you make it fast and safe?',
    a: 'I call both at the same time with one shared async client, so the user waits only for the slower one. Each call has a time limit. If there is no answer or a 5xx error, I try again, with a longer pause each time. If it still fails, I answer without this part or with 503.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'One by one', bars: [[0, 3, 'prices', 'now'], [3, 7, 'stock', 'bad']] },
        { name: 'Together', bars: [[0, 3, 'prices', 'good'], [0, 4, 'stock', 'good']] },
        { name: 'No time limit', bars: [[0, 10, 'stock does not answer: user waits', 'bad']] },
        { name: 'Limit and retry', bars: [[0, 2, 'stop', 'bad'], [3, 5, 'stop', 'bad'], [7, 8.5, 'ok', 'good']] },
      ],
      steps: [
        { at: 4, say: 'Together: finished after the slower call, not after both.' },
        { at: 7, say: 'With a limit you stop, wait a little, and try again.' },
        { at: 10, say: 'Together, with a limit, and a longer pause before each retry.' },
      ],
    },
    code: `async def get(client, url):
    for pause in (0, 0.2, 0.4):         # 3 tries
        await asyncio.sleep(pause)
        try:
            r = await client.get(url, timeout=2)
            if r.status_code < 500:
                return r                # a 404 too: no retry
        except httpx.TransportError:
            pass                        # no answer: try again
    raise HTTPException(503, "Please try later")

# in the endpoint, both at the same time:
# a, b = await asyncio.gather(get(c, "/a"), get(c, "/b"))`, lang: 'python',
    trap: 'Retry only what is safe to do twice. A GET is fine. A payment needs an idempotency key. Do not retry a 400 or 404: it will not change. httpx.HTTPError is too wide: with raise_for_status it catches a 404 too.',
    points: [['Call them at the same time', 'same time|parallel|concurren|gather|together|at once|task ?group|simultan'], ['A time limit for each call', 'time limit|time.?out|too long'], ['Try again with a longer pause', 'try again|longer pause|retr(y|ies)|back.?off|jitter|attempt'], ['A plan for when it still fails', 'still fails|503|fall.?back|circuit|degrad|default|partial|\\b50[234]\\b|handle errors']],
    src: 'https://fastapi.tiangolo.com/advanced/lifespan/#share-an-http-client-across-requests',
  },
  {
    id: 'fa-rate-limit', level: 3,
    q: 'How do you limit how many requests one user can send?',
    a: 'I count the requests of each user in a time window, for example 100 per minute. Over the limit the answer is 429 with a Retry-After header. The counter must be in Redis, because every worker has its own memory. Often the proxy or API gateway does this before FastAPI.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'Requests', bars: [[0, 1, '1', 'good'], [1, 2, '2', 'good'], [2, 3, '3', 'good'], [3.1, 4.4, '429', 'bad'], [4.5, 5.8, '429', 'bad'], [6.5, 7.5, '1', 'good'], [7.5, 8.5, '2', 'good']] },
        { name: 'Limit: 3', bars: [[0, 6, 'minute 1', 'now'], [6, 10, 'minute 2', 'now']] },
      ],
      marks: [[6, 'new minute', 'now']],
      steps: [
        { at: 3, say: 'The limit is 3 in one minute. Three requests are fine.' },
        { at: 5.8, say: 'Request 4 and 5 are too many: 429, try later.' },
        { at: 10, say: 'In the next minute the count starts again from 0.' },
      ],
    },
    code: `async def limit(me: Me, redis: Redis):  # Me: who is logged in
    now = int(time.time())
    key = f"limit:{me.id}:{now // 60}"  # user and minute
    count = await redis.incr(key)        # one safe step
    if count == 1:
        await redis.expire(key, 60)      # clean up
    if count > 100:
        wait = 60 - now % 60             # until the next minute
        raise HTTPException(429, "Too many requests",
                            headers={"Retry-After": str(wait)})

@app.get("/search", dependencies=[Depends(limit)])
async def search(q: str):
    return {"q": q}`, lang: 'python',
    trap: 'Without a login, count by IP address. But behind a proxy, request.client.host can be the proxy, and all users share one limit. Then start with --forwarded-allow-ips and the address of the proxy. A fixed minute also allows 200 requests around its end.',
    points: [['Count requests in a time window', 'count|window|per (minute|second|hour|user|ip)|token bucket|bucket|sliding|slowapi|requests? (each|every)|counter'], ['Answer 429 with Retry-After', '429|too many|retry.after'], ['The counter is in Redis', 'redis|shared|central|\\bstore'], ['Often done in the proxy', 'proxy|gateway|nginx|cloudflare|\\bwaf\\b|load balanc|in front|\\bedge\\b|gateway']],
    src: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429',
  },
  {
    id: 'fa-cache', level: 3,
    q: 'A database query is slow, but the data does not change often. What do you do?',
    a: 'I put the result in a cache such as Redis, with an end time. The endpoint looks in the cache first. If the data is there, it does not ask the database. If not, it reads the database and saves the result. When the data changes, I delete the key.',
    pic: {
      kind: 'lanes', lanes: ['Request', 'Redis (fast)', 'Database (slow)'],
      steps: [
        { put: [['A: top products'], ['empty'], ['has the data']], say: 'Request A looks in the cache first. Nothing there.' },
        { put: [['A: top products'], ['empty'], ['!A waits 800 ms']], say: 'So it asks the database. This is slow.' },
        { put: [['A gets the answer'], ['+top products, 60 s'], ['has the data']], say: 'The result is saved in the cache for 60 seconds.' },
        { put: [['+B gets it in 2 ms'], ['+top products, 60 s'], ['has a rest']], say: 'Request B gets it from the cache. The database does nothing.' },
        { put: [['A: first time', 'B: later'], ['A: not here', '+B: found, 2 ms'], ['!A: slow, 800 ms', '+B: no work']], say: 'First look in the cache. Only if it is empty, ask the database.' },
      ],
    },
    code: `@app.get("/top")
async def top(redis: Redis, db: AsyncDB):
    if saved := await redis.get("top"):
        return json.loads(saved)                  # fast
    rows = await load_top_products(db)            # slow
    await redis.set("top", json.dumps(rows), ex=60)
    return rows

@app.post("/products", status_code=201)
async def add(redis: Redis, product: Product):
    ...                                           # save it
    await redis.delete("top")                     # now old`, lang: 'python',
    trap: 'Try an index and a better query first. And put the user id in the key for personal data, or one user sees the data of another.',
    points: [['Look in the cache first', 'cache first|in the cache|cache.?aside|check (the )?(cache|redis)|\\bhit\\b|\\bmiss\\b|cache the (result|answer|response)|i cache|serve'], ['Save the result with an end time', 'end time|expire|\\bttl\\b|expir|minutes?\\b|\\bhour|seconds'], ['Delete the key when data changes', 'delete|invalid|remov|\\bclear|updat|refresh|evict'], ['Redis', 'redis|memcache|in.?memory|\\blru\\b']],
    src: 'https://developer.mozilla.org/en-US/docs/Glossary/Cache',
  },
  {
    id: 'fa-idempotency', level: 3,
    q: 'A user presses "Pay" two times, or the network repeats the request. How do you avoid paying twice?',
    a: 'With an idempotency key. The client makes a random key for each payment and sends it in a header. The server saves the key with a unique rule in the database. If the same key comes again, it does not pay again; it returns the saved answer.',
    pic: {
      kind: 'lanes', lanes: ['Client', 'Saved keys', 'Payments'],
      steps: [
        { put: [['Pay, key abc'], [], []], say: 'The client sends the payment with a random key.' },
        { put: [['no answer: network'], ['abc: paid, answer 1'], ['+payment of 500']], say: 'The server pays and saves key and answer. The answer gets lost.' },
        { put: [['Pay again, key abc'], ['abc: paid, answer 1'], ['+payment of 500']], say: 'The client tries again with the same key.' },
        { put: [['+gets answer 1'], ['+abc is known: stop'], ['+only one payment']], say: 'Known key: no new payment, only the saved answer.' },
      ],
    },
    code: `Key = Annotated[str, Header(alias="Idempotency-Key")]

@app.post("/payments", status_code=201)
def pay(amount: int, key: Key, db: DB):
    new = Payment(key=key, amount=amount)     # key is unique
    db.add(new)
    try:
        db.commit()
        return {"id": new.id}
    except IntegrityError:                    # key is known
        db.rollback()
        same = select(Payment).where(Payment.key == key)
        return {"id": db.scalars(same).one().id}`, lang: 'python',
    trap: 'First "is the key there?", then insert, is not safe: two requests at the same moment both see nothing. The unique rule in the database decides. Save the user id with the key, or one user can get the payment of another.',
    points: [['The client sends a key', 'key|idempot|\\buuid|unique (id|token)|header'], ['The server saves it, unique', 'unique|saves|\\bstor|record|constraint|database'], ['Same key: return the saved answer', 'saved answer|same key|same (answer|response|result)|(return|send|give)\\w* .{0,20}(first|original|old|saved|stored|previous|same)|already|replay']],
    src: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
  },
  {
    id: 'fa-last-item', level: 3,
    q: 'Two users buy the last item at the same moment. How do you prevent selling it twice?',
    a: 'Reading the stock and then writing it are two steps, and another request can come between them. I do it in one step: UPDATE stock minus one WHERE stock is more than zero. If no row was changed, the item is sold out. The other way is to lock the row with SELECT FOR UPDATE.',
    pic: {
      kind: 'lanes', lanes: ['User A', 'Stock in database', 'User B'],
      code: 'UPDATE items\nSET stock = stock - 1\nWHERE id = 1 AND stock > 0',
      steps: [
        { put: [['A reads: 1'], ['stock: 1'], ['B reads: 1']], say: 'Wrong way: both read the stock first. Both see 1.' },
        { put: [['A buys'], ['!stock: -1'], ['!B buys too']], say: 'Both buy. One item is sold two times.' },
        { line: [1, 2, 3], put: [['A: UPDATE'], ['stock is 1, then 0'], ['B has to wait']], say: 'Right way: check and change in one step. A is first.' },
        { line: 3, put: [['+A: 1 row changed'], ['+stock: 0'], ['+B: 0 rows, sold out']], say: 'B changes no row, because stock > 0 is false now.' },
      ],
    },
    code: `@app.post("/buy/{item_id}")
def buy(item_id: int, db: DB):
    query = (
        update(Item)
        .where(Item.id == item_id, Item.stock > 0)
        .values(stock=Item.stock - 1)
    )
    result = db.execute(query)
    db.commit()
    if result.rowcount == 0:
        raise HTTPException(409, "Sold out")
    return {"status": "yours"}`, lang: 'python',
    trap: 'A Python Lock does not help here. It works only inside one process, and you have several workers. The database must decide.',
    points: [['Read, then write is not safe', 'two steps|between|\\brace|(read|check).{0,30}(then|and) (write|update|reduce)|not in python|at the same (time|moment)|both|concurren|one (update|statement)'], ['One UPDATE with a condition', 'update|atomic|conditional|\\bwhere\\b|single statement'], ['No row changed: sold out', 'no row|sold out|zero rows|\\b0 rows|affected|row(s)? (was |were )?(changed|updated|affected)|rowcount|out of stock|409'], ['Or lock the row', 'lock|for update|for.?update|pessimis|optimis|locking']],
    src: 'https://docs.sqlalchemy.org/en/21/orm/queryguide/dml.html',
  },
];
