// "Write the code" tasks for Python. The person writes them in their own editor. The checker runs every solution.
module.exports = [
  {
    id: 'task-py-fibonacci', level: 1, title: 'Fibonacci numbers',
    ask: 'Write fib(n). It returns a list with the first n Fibonacci numbers: 1, 1, 2, 3, 5, 8. Each number is the sum of the two numbers before it. fib(0) returns an empty list. It must also be fast for n = 1000.',
    start: `def fib(n):
    ...`,
    hint: 'Keep two numbers, a and b. In each step: a, b = b, a + b. Do not use a function that calls itself two times: it gets very slow.',
    solution: `def fib(n):
    result = []
    a, b = 1, 1
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result`,
    tests: [
      ['the first six numbers', 'assert fib(6) == [1, 1, 2, 3, 5, 8]'],
      ['zero and one', 'assert fib(0) == []\nassert fib(1) == [1]'],
      ['fast for a big n', 'assert len(fib(1000)) == 1000'],
    ],
    why: 'The loop does n steps: O(n). The simple recursive version, fib(n-1) + fib(n-2), works out the same numbers again and again: O(2 to the power n). Interviewers often ask for this difference.',
  },
  {
    id: 'task-py-unique', level: 1, title: 'Remove duplicates, keep the order',
    ask: 'Write unique(items). It returns a new list where each value appears only once. The order of the first appearance stays. The list that comes in must not change.',
    start: `def unique(items):
    ...`,
    hint: 'A set is fast for "did I see this before?", but it has no order. A dict keeps the order of its keys.',
    solution: `def unique(items):
    return list(dict.fromkeys(items))

# the same with a loop:
# seen = set()
# return [x for x in items if not (x in seen or seen.add(x))]`,
    tests: [
      ['keeps the order', 'assert unique([3, 1, 3, 2, 1]) == [3, 1, 2]'],
      ['works with text', 'assert unique(["b", "a", "b"]) == ["b", "a"]'],
      ['does not change the input', 'x = [1, 1]\nunique(x)\nassert x == [1, 1]'],
    ],
    why: 'list(set(items)) is the usual wrong answer: it loses the order. dict.fromkeys keeps the order and is O(n), because finding a key is O(1).',
  },
  {
    id: 'task-py-palindrome', level: 1, title: 'Is it a palindrome?',
    ask: 'Write is_palindrome(text). It returns True when the text is the same forwards and backwards. Big and small letters are equal. Spaces and signs such as commas do not count.',
    start: `def is_palindrome(text):
    ...`,
    hint: 'First build a clean version with only letters and numbers: str.isalnum() helps. Then compare it with its reverse.',
    solution: `def is_palindrome(text):
    clean = [c.lower() for c in text if c.isalnum()]
    return clean == clean[::-1]`,
    tests: [
      ['simple words', 'assert is_palindrome("level")\nassert not is_palindrome("python")'],
      ['ignores spaces, signs and capitals', 'assert is_palindrome("Was it a car, or a cat, I saw?")'],
      ['empty text', 'assert is_palindrome("")'],
    ],
    why: 'The reverse with [::-1] needs a second list, so O(n) memory. If the interviewer wants no extra memory, use two positions, one from each end, that move to the middle.',
  },
  {
    id: 'task-py-anagrams', level: 1, title: 'Group the anagrams',
    ask: 'Two words are anagrams when they have the same letters, such as "tea" and "eat". Write group(words). It returns a list of groups. Groups and words stay in the order in which they appear.',
    start: `def group(words):
    ...`,
    hint: 'Anagrams give the same text when you sort their letters. Use this sorted text as the key of a dict.',
    solution: `from collections import defaultdict

def group(words):
    groups = defaultdict(list)
    for word in words:
        groups["".join(sorted(word))].append(word)
    return list(groups.values())`,
    tests: [
      ['groups the words', 'assert group(["eat", "tan", "tea", "nat", "bat"]) == [["eat", "tea"], ["tan", "nat"], ["bat"]]'],
      ['empty list', 'assert group([]) == []'],
      ['one word', 'assert group(["a"]) == [["a"]]'],
    ],
    why: 'Comparing every word with every other word is O(n * n). With a key and a dict you go through the words only once. defaultdict(list) makes the empty list for a new key.',
  },
  {
    id: 'task-py-word-count', level: 1, title: 'The most common words',
    ask: 'Write top(text, n). It returns the n most common words as a list of (word, count). Big and small letters are equal. Words with the same count are sorted by the alphabet.',
    start: `def top(text, n):
    ...`,
    hint: 'collections.Counter counts for you. For the order use sorted() with a key of two parts: minus the count, then the word.',
    solution: `from collections import Counter

def top(text, n):
    counts = Counter(text.lower().split())
    return sorted(counts.items(), key=lambda p: (-p[1], p[0]))[:n]`,
    tests: [
      ['counts', 'assert top("a b a c b a", 2) == [("a", 3), ("b", 2)]'],
      ['same count: by the alphabet', 'assert top("dog cat Dog Cat ant", 3) == [("cat", 2), ("dog", 2), ("ant", 1)]'],
      ['empty text', 'assert top("", 3) == []'],
    ],
    why: 'The key (-count, word) sorts by two things at once: the biggest count first, then the word. Counter.most_common(n) is shorter, but it does not sort equal counts by the alphabet.',
  },
  {
    id: 'task-py-prefix', level: 2, title: 'Longest common start',
    ask: 'Write prefix(words). It returns the longest text with which all words begin. For "flower", "flow" and "flight" it is "fl". If there is none, or the list is empty, return an empty text.',
    start: `def prefix(words):
    ...`,
    hint: 'zip(*words) gives you all first letters, then all second letters, and it stops at the shortest word. When are all letters in such a group equal?',
    solution: `def prefix(words):
    result = ""
    for letters in zip(*words):
        if len(set(letters)) > 1:
            break
        result += letters[0]
    return result`,
    tests: [
      ['common start', 'assert prefix(["flower", "flow", "flight"]) == "fl"'],
      ['nothing in common', 'assert prefix(["dog", "car"]) == ""'],
      ['one word and no word', 'assert prefix(["pen"]) == "pen"\nassert prefix([]) == ""'],
    ],
    why: 'zip(*words) turns the words by 90 degrees, so you compare one column at a time. A set with one item means that all letters are equal. Another way: compare only min(words) and max(words).',
  },
  {
    id: 'task-py-brackets', level: 2, title: 'Are the brackets correct?',
    ask: 'Write valid(text) for the brackets ( ), [ ] and { }. It returns True when each bracket is closed by the right one in the right order. Other letters do not matter.',
    start: `def valid(text):
    ...`,
    hint: 'Use a list as a stack. Put each opening bracket on it. A closing bracket must fit the last one on the stack.',
    solution: `def valid(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in text:
        if c in pairs.values():
            stack.append(c)
        elif c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
    return not stack`,
    tests: [
      ['correct', 'assert valid("([]{})")\nassert valid("f(a[1])")'],
      ['wrong order', 'assert not valid("([)]")'],
      ['not closed, or closed too early', 'assert not valid("((")\nassert not valid(")(")'],
    ],
    why: 'The bracket that was opened last must be closed first. That is exactly what a stack does: last in, first out. Do not forget the end: if something is left on the stack, it was never closed.',
  },
  {
    id: 'task-py-linked-list', level: 2, title: 'The middle of a linked list',
    ask: 'Each Node has a value and next. Write middle(head). It returns the value of the middle node, and goes through the list only once. With an even number of nodes, take the second of the two middle ones. An empty list gives None.',
    start: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def middle(head):
    ...`,
    hint: 'Use two pointers. slow moves one step, fast moves two steps. Where is slow when fast reaches the end?',
    solution: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow.value if slow else None`,
    tests: [
      ['odd number of nodes', 'assert middle(Node(1, Node(2, Node(3)))) == 2'],
      ['even number of nodes', 'assert middle(Node(1, Node(2, Node(3, Node(4))))) == 3'],
      ['one node and no node', 'assert middle(Node(7)) == 7\nassert middle(None) is None'],
    ],
    why: 'fast moves two times as fast, so slow is in the middle when fast is at the end. The same idea finds a circle in a linked list: then fast meets slow again.',
  },
  {
    id: 'task-py-flatten', level: 2, title: 'Flatten a nested list',
    ask: 'Write flatten(items) as a generator. It gives all values of a list that can contain lists, to any depth. For [1, [2, [3, 4]], 5] it gives 1, 2, 3, 4, 5. Text must stay whole.',
    start: `def flatten(items):
    ...`,
    hint: 'If an item is a list, call flatten again for it. "yield from" passes on all values of another generator.',
    solution: `def flatten(items):
    for item in items:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item`,
    tests: [
      ['any depth', 'assert list(flatten([1, [2, [3, [4]]], 5])) == [1, 2, 3, 4, 5]'],
      ['text stays whole', 'assert list(flatten(["ab", ["cd"]])) == ["ab", "cd"]'],
      ['it is a generator', 'assert next(flatten([[7], 8])) == 7'],
    ],
    why: '"yield from x" means: for v in x: yield v. A generator gives the first value at once and does not build a second list. For a very deep list, Python stops with RecursionError at about 1000 levels; then use your own stack.',
  },
  {
    id: 'task-py-chunks', level: 2, title: 'Work in packets',
    ask: 'Write chunks(items, size) as a generator. It gives lists with at most size items. It must work with anything you can loop over, also with a generator that has no length.',
    start: `def chunks(items, size):
    ...`,
    hint: 'Collect items in a list. When the list is full, yield it and start a new one. What about the rest at the end?',
    solution: `def chunks(items, size):
    packet = []
    for item in items:
        packet.append(item)
        if len(packet) == size:
            yield packet
            packet = []
    if packet:
        yield packet`,
    tests: [
      ['the last packet is smaller', 'assert list(chunks([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]]'],
      ['works with a generator', 'assert list(chunks((n for n in range(4)), 2)) == [[0, 1], [2, 3]]'],
      ['empty', 'assert list(chunks([], 3)) == []'],
    ],
    why: 'This is used to save many rows to a database in packets. items[i:i+size] is shorter, but it needs a list in memory. Since Python 3.12 there is itertools.batched(items, size), which gives tuples.',
  },
  {
    id: 'task-py-context', level: 2, title: 'Your own context manager',
    ask: 'Write temporary(settings, key, value) for a with block. In the block settings[key] has the new value. After the block the old value is back, also after an error. If the key was not there before, it is removed again. All other changes that the block makes in settings stay.',
    start: `from contextlib import contextmanager

@contextmanager
def temporary(settings, key, value):
    ...
    yield
    ...`,
    hint: 'Remember only the old value of this one key. None can be a real value, so use an object of your own for "was not there". Put yield into try, and clean up in finally.',
    solution: `from contextlib import contextmanager

MISSING = object()                   # not the same as None

@contextmanager
def temporary(settings, key, value):
    old = settings.get(key, MISSING)
    settings[key] = value
    try:
        yield settings
    finally:
        if old is MISSING:
            settings.pop(key, None)
        else:
            settings[key] = old`,
    tests: [
      ['new value inside, old value after', 's = {"debug": False}\nwith temporary(s, "debug", True):\n    assert s["debug"] is True\nassert s == {"debug": False}'],
      ['also after an error', 's = {"a": 1}\ntry:\n    with temporary(s, "a", 2):\n        assert s["a"] == 2\n        raise ValueError\nexcept ValueError:\n    pass\nassert s == {"a": 1}'],
      ['other changes in the block stay', 's = {"debug": False, "size": 1}\nwith temporary(s, "debug", True):\n    assert s["debug"] is True\n    s["size"] = 2\n    s["name"] = "shop"\nassert s == {"debug": False, "size": 2, "name": "shop"}'],
      ['the old value can be None', 's = {"a": None}\nwith temporary(s, "a", 1):\n    assert s["a"] == 1\nassert s == {"a": None}'],
      ['a new key is removed', 's = {}\nwith temporary(s, "x", 1):\n    assert s == {"x": 1}\nassert s == {}'],
    ],
    why: 'Code before yield is __enter__, code after it is __exit__. Without try and finally, an error in the block would skip the cleaning. If you copy the whole dict and bring it back, you also lose the other changes from the block.',
  },
  {
    id: 'task-py-timer', level: 2, title: 'A timing decorator, also for recursion',
    ask: 'Write a decorator timed. After a call it prints one line: the name of the function and the seconds. The function can call itself; then only the outer call prints. The result and the name of the function must stay the same.',
    start: `import time
from functools import wraps

def timed(fn):
    ...`,
    hint: 'Count how deep you are in a variable of timed. Only the call that starts at depth 0 prints. Use try and finally, so the count is right after an error too.',
    solution: `import time
from functools import wraps

def timed(fn):
    depth = 0

    @wraps(fn)
    def wrapper(*args, **kwargs):
        nonlocal depth
        depth += 1
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            depth -= 1
            if depth == 0:
                seconds = time.perf_counter() - start
                print(f"{fn.__name__}: {seconds:.3f} s")
    return wrapper`,
    tests: [
      ['the result and the name stay', '@timed\ndef add(a, b=1):\n    return a + b\nassert add(2, b=3) == 5\nassert add.__name__ == "add"'],
      ['recursion prints one line', 'import io, contextlib\n@timed\ndef down(n):\n    return 0 if n == 0 else down(n - 1)\nout = io.StringIO()\nwith contextlib.redirect_stdout(out):\n    down(5)\nassert out.getvalue().count("down") == 1'],
    ],
    why: 'Inside the function, the name down points to the wrapper, so each inner call goes through the wrapper too. Without the counter you get six lines. Use perf_counter to measure time: time.time() can jump when the clock is changed.',
  },
  {
    id: 'task-py-retry', level: 2, title: 'Try again, and wait longer each time',
    ask: 'Write a decorator retry(times, wait). If the function raises ConnectionError, it is called again, at most times calls in total. The pause is wait, then double, then double again. After the last try the error is raised. Other errors are raised at once.',
    start: `import time

def retry(times, wait):
    ...`,
    hint: 'You need three functions inside each other. In the loop, use "raise" without a name to raise the same error again.',
    solution: `import time
from functools import wraps

def retry(times, wait):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for n in range(times):
                try:
                    return fn(*args, **kwargs)
                except ConnectionError:
                    if n == times - 1:
                        raise
                    time.sleep(wait * 2 ** n)
        return wrapper
    return decorator`,
    tests: [
      ['works at the third try', 'calls = []\n@retry(3, 0.001)\ndef get():\n    calls.append(1)\n    if len(calls) < 3:\n        raise ConnectionError\n    return "ok"\nassert get() == "ok"\nassert len(calls) == 3'],
      ['gives up after the last try', 'calls2 = []\n@retry(2, 0.001)\ndef bad():\n    calls2.append(1)\n    raise ConnectionError\ntry:\n    bad()\n    assert False, "no error"\nexcept ConnectionError:\n    pass\nassert len(calls2) == 2'],
      ['other errors are not tried again', 'calls3 = []\n@retry(5, 0.001)\ndef bug():\n    calls3.append(1)\n    raise ValueError\ntry:\n    bug()\nexcept ValueError:\n    pass\nassert len(calls3) == 1'],
      ['the pause gets longer', 'from unittest.mock import patch\n@retry(3, 1)\ndef down():\n    raise ConnectionError\nwith patch("time.sleep") as sleep:\n    try:\n        down()\n    except ConnectionError:\n        pass\nassert [c.args[0] for c in sleep.call_args_list] == [1, 2]'],
    ],
    why: 'A longer pause gives the other service time to recover. In real systems people also add a small random part, called jitter, so that not all clients come back at the same moment.',
  },
  {
    id: 'task-py-memo', level: 2, title: 'Write your own cache decorator',
    ask: 'Write a decorator cached. It remembers the result for each set of arguments. With the same arguments the function does not run again. Do not use functools.cache or lru_cache. It must also remember the result None.',
    start: `def cached(fn):
    ...`,
    hint: 'Use a dict in the outer function. The key can be args together with the sorted items of kwargs. Ask "is the key in the dict?", not "is the value true?".',
    solution: `from functools import wraps

def cached(fn):
    saved = {}

    @wraps(fn)
    def wrapper(*args, **kwargs):
        key = (args, tuple(sorted(kwargs.items())))
        if key not in saved:
            saved[key] = fn(*args, **kwargs)
        return saved[key]
    return wrapper`,
    tests: [
      ['runs once for the same arguments', 'calls = []\n@cached\ndef double(n):\n    calls.append(n)\n    return n * 2\nassert (double(2), double(2), double(3)) == (4, 4, 6)\nassert calls == [2, 3]'],
      ['remembers None', 'seen = []\n@cached\ndef nothing():\n    seen.append(1)\nnothing()\nnothing()\nassert len(seen) == 1'],
      ['makes recursion fast', '@cached\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\nassert fib(80) == 23416728348467685'],
    ],
    why: 'The dict lives on in the closure. The arguments must be hashable, so a list as an argument gives a TypeError. This cache only grows. For real code use functools.lru_cache(maxsize=...), which throws old results away.',
  },
  {
    id: 'task-py-short-links', level: 2, title: 'Make short links',
    ask: 'Write a class Shortener. shorten(link) returns "https://s.example/" and a code of at most 7 letters or digits. expand(short) returns the long link again, or None when nobody made this short link. The same long link always gets the same short link, and two different links never share one. A text that does not start with http:// or https:// gives ValueError.',
    start: `class Shortener:
    def shorten(self, link):
        ...

    def expand(self, short):
        ...`,
    hint: 'Count the links: 1, 2, 3. Write the number with 62 signs (0-9, a-z, A-Z) instead of 10. divmod(number, 62) gives the last sign and the rest.',
    solution: `from string import ascii_letters, digits

SIGNS = digits + ascii_letters               # 62 signs
START = "https://s.example/"

class Shortener:
    def __init__(self):
        self.short = {}                      # long link -> short link
        self.long = {}                       # short link -> long link

    def make_code(self, number):
        code = ""
        while number:
            number, rest = divmod(number, 62)
            code = SIGNS[rest] + code
        return code

    def shorten(self, link):
        if not link.startswith(("http://", "https://")):
            raise ValueError("this is not a web link")
        if link not in self.short:
            short = START + self.make_code(len(self.long) + 1)
            self.short[link] = short
            self.long[short] = link
        return self.short[link]

    def expand(self, short):
        return self.long.get(short)`,
    tests: [
      ['there and back', 's = Shortener()\nlong = "https://docs.python.org/3/library/string.html?a=1#x"\nshort = s.shorten(long)\nassert short.startswith("https://s.example/")\nassert s.expand(short) == long'],
      ['same link, same short link', 's = Shortener()\na = s.shorten("https://a.example/1")\ns.shorten("https://a.example/2")\nassert s.shorten("https://a.example/1") == a'],
      ['5000 links, all different and short', 's = Shortener()\nshort = [s.shorten(f"https://a.example/{i}") for i in range(5000)]\nassert len(set(short)) == 5000\nassert all(s.expand(x) == f"https://a.example/{i}" for i, x in enumerate(short))\ncodes = [x.removeprefix("https://s.example/") for x in short]\nassert all(c.isalnum() and c.isascii() and len(c) <= 7 for c in codes)'],
      ['an unknown short link', 's = Shortener()\ns.shorten("https://a.example/1")\nassert s.expand("https://s.example/zzzzzzz") is None'],
      ['not a web link', 's = Shortener()\nerrors = 0\nfor bad in ("hello", "javascript:alert(1)", ""):\n    try:\n        s.shorten(bad)\n    except ValueError:\n        errors += 1\nassert errors == 3'],
    ],
    why: 'A counter never gives the same code two times, and 7 signs are enough for about 3.5 trillion links. But people can guess the next code. If links must be secret, use random codes from the module secrets and check that the code is free. In a real service the two dicts are one database table with a unique code.',
  },
  {
    id: 'task-py-todo-store', level: 2, title: 'The core of a to-do API',
    ask: 'Write a class TodoStore. create(user, title) returns a dict with id, title and done. A title with only spaces gives ValueError. list(user) returns only the to-dos of this user. change(user, id, title=..., done=...) changes only what you send. delete(user, id) removes it. For an unknown id, and for the to-do of someone else, change and delete give KeyError. An id is never used again.',
    start: `class TodoStore:
    def create(self, user, title):
        ...

    def list(self, user):
        ...

    def change(self, user, id, **new):
        ...

    def delete(self, user, id):
        ...`,
    hint: 'Use one dict from id to (user, to-do). Write two small helpers: one cleans the title, one finds a to-do and checks the owner. Count the ids up; do not use len().',
    solution: `class TodoStore:
    def __init__(self):
        self.rows = {}                       # id -> (user, todo)
        self.last_id = 0

    def clean(self, title):
        if not title.strip():
            raise ValueError("the title is empty")
        return title.strip()

    def find(self, user, id):
        owner, todo = self.rows.get(id, (None, None))
        if todo is None or owner != user:
            raise KeyError(id)               # the same for both cases
        return todo

    def create(self, user, title):
        todo = {"id": self.last_id + 1, "title": self.clean(title), "done": False}
        self.last_id += 1
        self.rows[todo["id"]] = (user, todo)
        return todo

    def list(self, user):
        return [todo for owner, todo in self.rows.values() if owner == user]

    def change(self, user, id, **new):
        todo = self.find(user, id)
        if "title" in new:
            todo["title"] = self.clean(new["title"])
        if "done" in new:
            todo["done"] = new["done"]
        return todo

    def delete(self, user, id):
        self.find(user, id)
        del self.rows[id]`,
    tests: [
      ['create and list', 's = TodoStore()\nt = s.create("ram", " Buy milk ")\nassert (t["title"], t["done"]) == ("Buy milk", False)\nassert s.list("ram") == [t]'],
      ['an empty title is an error', 's = TodoStore()\ntry:\n    s.create("ram", "   ")\n    raised = False\nexcept ValueError:\n    raised = True\nassert raised and s.list("ram") == []'],
      ['changes only what you send', 's = TodoStore()\ni = s.create("ram", "Milk")["id"]\ns.change("ram", i, done=True)\nt = s.change("ram", i, title="Tea")\nassert (t["title"], t["done"]) == ("Tea", True)\nassert s.change("ram", i, done=False)["done"] is False'],
      ['nobody touches the to-dos of others', 's = TodoStore()\ni = s.create("ram", "Milk")["id"]\nerrors = 0\nfor f in (lambda: s.change("sita", i, done=True), lambda: s.delete("sita", i), lambda: s.delete("ram", 99)):\n    try:\n        f()\n    except KeyError:\n        errors += 1\nassert errors == 3 and s.list("sita") == []\nassert s.list("ram")[0]["done"] is False'],
      ['delete, and a new id after it', 's = TodoStore()\na = s.create("ram", "A")["id"]\nb = s.create("ram", "B")["id"]\ns.delete("ram", b)\nassert [t["id"] for t in s.list("ram")] == [a]\nassert s.create("ram", "C")["id"] not in (a, b)'],
    ],
    why: 'The rules are in one class without any web code, so you can test them fast. In the API each error gets a status code: ValueError becomes 422 and KeyError becomes 404. Someone else also gets 404, so nobody learns which ids exist. The FastAPI part is in the question about the to-do API.',
  },
  {
    id: 'task-py-lru', level: 3, title: 'LRU cache',
    ask: 'Write a class LRU(size) with get(key) and put(key, value). When it is full, it removes the key that was not used for the longest time. get and put both count as "used". get returns None for an unknown key. Both must be O(1).',
    start: `class LRU:
    def __init__(self, size):
        ...

    def get(self, key):
        ...

    def put(self, key, value):
        ...`,
    hint: 'collections.OrderedDict has move_to_end(key), and popitem(last=False) removes the oldest one.',
    solution: `from collections import OrderedDict

class LRU:
    def __init__(self, size):
        self.size = size
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return None
        self.data.move_to_end(key)          # now the newest
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.size:
            self.data.popitem(last=False)   # the oldest`,
    tests: [
      ['saves and reads', 'c = LRU(2)\nc.put("a", 1)\nassert c.get("a") == 1\nassert c.get("x") is None'],
      ['removes the oldest', 'c = LRU(2)\nc.put("a", 1)\nc.put("b", 2)\nc.put("c", 3)\nassert c.get("a") is None\nassert c.get("b") == 2'],
      ['get counts as used', 'c = LRU(2)\nc.put("a", 1)\nc.put("b", 2)\nc.get("a")\nc.put("c", 3)\nassert c.get("a") == 1\nassert c.get("b") is None'],
      ['a new value for an old key', 'c = LRU(2)\nc.put("a", 1)\nc.put("b", 2)\nc.put("a", 9)\nc.put("c", 3)\nassert c.get("a") == 9\nassert c.get("b") is None'],
    ],
    why: 'OrderedDict is a dict together with a linked list, so finding, moving and removing are all O(1). If the interviewer does not allow it, write exactly that: a dict from key to node, and a linked list for the order.',
  },
  {
    id: 'task-py-async-limit', level: 3, title: 'Async calls with a limit',
    ask: 'Write async def fetch_all(fetch, urls, limit). It calls await fetch(url) for every url and returns the results in the order of urls. At most limit calls may run at the same time.',
    start: `import asyncio

async def fetch_all(fetch, urls, limit):
    ...`,
    hint: 'An asyncio.Semaphore(limit) lets only so many tasks in: async with semaphore. asyncio.gather returns the results in the order of its arguments.',
    solution: `import asyncio

async def fetch_all(fetch, urls, limit):
    semaphore = asyncio.Semaphore(limit)

    async def one(url):
        async with semaphore:
            return await fetch(url)

    return await asyncio.gather(*(one(url) for url in urls))`,
    tests: [
      ['results in the right order', 'async def slow(n):\n    await asyncio.sleep(0.01 * (3 - n))\n    return n * 10\nassert asyncio.run(fetch_all(slow, [0, 1, 2], 3)) == [0, 10, 20]'],
      ['never more than the limit', 'now = 0\nmost = 0\nasync def count(u):\n    global now, most\n    now += 1\n    most = max(most, now)\n    await asyncio.sleep(0.005)\n    now -= 1\nasyncio.run(fetch_all(count, range(10), 3))\nassert most == 3'],
      ['really at the same time', 'import time\nasync def wait(u):\n    await asyncio.sleep(0.05)\nt = time.perf_counter()\nasyncio.run(fetch_all(wait, range(6), 6))\nassert time.perf_counter() - t < 0.2'],
    ],
    why: 'Without a limit, 10,000 urls open 10,000 connections at once, and the other server blocks you. The semaphore is a door with a fixed number of places. The order comes from gather, not from who finishes first.',
  },
];
