// Python questions, basic to hard. Checked with Python 3.14 and 3.15 (December 2026).
module.exports = [
  // ---------- 1 basic ----------
  {
    id: 'py-how-it-runs', level: 1,
    q: 'How does Python run your code? Is it compiled or interpreted?',
    a: 'Both. Python first compiles the file to bytecode, which is a list of small instructions. Then the interpreter runs the bytecode one instruction at a time. For imported files, Python saves the bytecode in the __pycache__ folder, so the next start is faster.',
    pic: {
      kind: 'flow',
      boxes: [['app.py', 'the text you write'], ['Bytecode', 'small instructions'], ['Interpreter', 'runs them one by one'], ['Result']],
      steps: [
        { at: 0, say: 'You write normal text in a .py file.' },
        { at: 1, say: 'Python compiles it to bytecode. This happens by itself.' },
        { at: 2, say: 'The interpreter runs the bytecode.' },
        { at: 3, tone: 'good', say: 'So: first compiled to bytecode, then interpreted.' },
      ],
    },
    code: `import dis

def add(a, b):
    return a + b

dis.dis(add)   # shows the bytecode of the function`, lang: 'python',
    trap: 'Python compiles the file, but it does not check types. A wrong type is an error only when that line runs.',
    points: [['It is compiled to bytecode', 'bytecode|byte.?code|\\.pyc'], ['The interpreter runs the bytecode', 'interpret|virtual machine|\\bpvm\\b|line by line|execut'], ['Bytecode of imports is saved', 'pycache|saves|cache|\\.pyc|next time|stored']],
    src: 'https://docs.python.org/3/glossary.html#term-bytecode',
  },
  {
    id: 'py-types', level: 1,
    q: 'Which built-in types do you know, and which of them can change?',
    a: 'Numbers, strings, tuples, booleans and None are immutable: they cannot change after they are made. Lists, dicts and sets are mutable: you can add, remove and replace things inside the same object.',
    pic: {
      kind: 'tree', tree: 'Value(Cannot change(int,str,tuple),Can change(list,dict))',
      steps: [
        { now: ['Value'], say: 'Every value in Python has a type.' },
        { off: ['int', 'str', 'tuple'], now: ['Cannot change'], tag: { int: '42', str: '"hi"', tuple: '(1, 2)' }, say: 'Numbers, text and tuples are immutable: they cannot change.' },
        { good: ['Can change', 'list', 'dict'], tag: { list: '[1, 2]', dict: '{"a": 1}' }, say: 'Lists and dicts are mutable. Sets too.' },
        { good: ['Can change', 'list', 'dict'], bad: ['Cannot change', 'int', 'str', 'tuple'], tag: { int: '42', str: '"hi"', tuple: '(1, 2)', list: '[1, 2]', dict: '{"a": 1}' }, say: 'Green can change in place. Red cannot.' },
      ],
    },
    code: `nums = [1, 2]
nums[0] = 9        # works: a list can change
print(nums)        # [9, 2]

word = "cat"
try:
    word[0] = "b"
except TypeError:
    print("a string cannot change")`, lang: 'python',
    trap: 'A tuple cannot change, but a list inside the tuple still can.',
    points: [['Strings, numbers and tuples are immutable', 'immutable|cannot change|immutab|(string|tuple|number|int|str).{0,60}(cannot|not) (be )?(chang|modif)'], ['Lists, dicts and sets are mutable', '(list|dict|set).*mutable|\\bmutable|(list|dict|set).{0,60}can (be )?(chang|modif)|(list|dict|set).{0,60}mutab'], ['Mutable means the same object changes', 'same object|in place|inside|can (be )?(chang|modif)|without (creating|making) a new|modify']],
    src: 'https://docs.python.org/3/reference/datamodel.html#objects-values-and-types',
  },
  {
    id: 'py-mutable', level: 1,
    q: 'What happens in memory when you change a string, and when you change a list?',
    a: 'A string is immutable, so Python makes a new string and the name points to the new one. A list is mutable, so the same list changes. Every other name that points to this list sees the change too.',
    pic: {
      kind: 'lanes', lanes: ['Names', 'Objects in memory'],
      code: 'a = "hi"\nb = a\nb += "!"\n\nx = [1]\ny = x\ny.append(2)',
      steps: [
        { line: 1, put: [['a → text 1'], ['text 1: "hi"']], say: 'A name points to an object. It is not a box.' },
        { line: 2, put: [['a → text 1', 'b → text 1'], ['text 1: "hi"']], say: 'Two names, one string.' },
        { line: 3, put: [['a → text 1', '+b → text 2'], ['text 1: "hi"', '+text 2: "hi!"']], say: 'A string cannot change, so Python makes a new one for b.' },
        { line: [5, 6], put: [['a → text 1', 'b → text 2', 'x → list 1', 'y → list 1'], ['text 1: "hi"', 'text 2: "hi!"', 'list 1: [1]']], say: 'Now two names for one list.' },
        { line: 7, put: [['a → text 1', '+b → text 2', 'x → list 1', 'y → list 1'], ['text 1: "hi"', '+new: text 2: "hi!"', '+same list 1: [1, 2]']], say: 'Text: a new object. List: the same object, so x changes too.' },
      ],
    },
    code: `a = "hi"
b = a
b += "!"
print(a, b)     # hi hi!

x = [1]
y = x
y.append(2)
print(x, y)     # [1, 2] [1, 2]`, lang: 'python',
    trap: 'y = x never copies a list. It only gives the same list a second name.',
    points: [['A string gives a new object', 'new string|new object|new one|creat\\w* (a )?(completely |brand |whole )?new|another object'], ['A list changes in place', 'same list|in place|same (object|memory|address|place)|modif\\w* (it|the)|itself|directly'], ['All names see the change', 'other name|both names|sees the change|all (names|variables|references)|also (see|change)|every (name|variable|reference)|shar|other (variable|reference)|point']],
    src: 'https://docs.python.org/3/faq/programming.html#why-did-changing-list-y-also-change-list-x',
  },
  {
    id: 'py-is-vs-equals', level: 1,
    q: 'What is the difference between "is" and "=="?',
    a: '== asks: do the two objects have the same value? "is" asks: are they the very same object in memory? I use == for values, and "is" only for None, True and False or special single objects, for example "if x is None".',
    pic: {
      kind: 'lanes', lanes: ['Names', 'Objects in memory', 'Answer'],
      code: 'a = [1, 2]\nb = [1, 2]\nc = a\n\na == b\na is b\na is c',
      steps: [
        { line: [1, 2], put: [['a → list 1', 'b → list 2'], ['list 1: [1, 2]', 'list 2: [1, 2]'], []], say: 'Two lists with equal values, at two places in memory.' },
        { line: 3, put: [['a → list 1', 'b → list 2', 'c → list 1'], ['list 1: [1, 2]', 'list 2: [1, 2]'], []], say: 'c is a second name for list 1.' },
        { line: 5, put: [['a → list 1', 'b → list 2', 'c → list 1'], ['list 1: [1, 2]', 'list 2: [1, 2]'], ['+a == b: True']], say: '== compares the values. They are equal.' },
        { line: 6, put: [['a → list 1', 'b → list 2', 'c → list 1'], ['list 1: [1, 2]', 'list 2: [1, 2]'], ['+a == b: True', '!a is b: False']], say: '"is" compares the place. List 1 is not list 2.' },
        { line: 7, put: [['a → list 1', 'b → list 2', 'c → list 1'], ['list 1: [1, 2]', 'list 2: [1, 2]'], ['+a == b: True', '!a is b: False', '+a is c: True']], say: '== means equal value. "is" means the same object.' },
      ],
    },
    code: `a = [1, 2]
b = [1, 2]
c = a

print(a == b)     # True
print(a is b)     # False
print(a is c)     # True`, lang: 'python',
    trap: '"is" can look right with small numbers and short strings, because Python reuses them. Never use it to compare numbers or text.',
    points: [['== compares the value', 'value|equal|content'], ['"is" compares the object itself', 'same object|memory|identity|same (place|memory|address|thing)|identical'], ['Use "is" with None', 'none']],
    src: 'https://docs.python.org/3/reference/expressions.html#is-not',
  },
  {
    id: 'py-collections', level: 1,
    q: 'What is the difference between a list, a tuple, a set and a dict?',
    a: 'A list keeps the order and can change. A tuple keeps the order and cannot change. A set has no order and keeps each value only once. A dict maps a key to a value and keeps the order in which you added the keys.',
    pic: {
      kind: 'compare', heads: ['list', 'tuple', 'set', 'dict'],
      rows: [
        ['Looks like', '[1, 2]', '(1, 2)', '{1, 2}', '{"a": 1}'],
        ['Keeps the order', 'yes', 'yes', 'no', 'yes'],
        ['Can change', 'yes', 'no', 'yes', 'yes'],
        ['Same thing two times', 'yes', 'yes', 'no', 'values only'],
        ['Finding is fast', 'no', 'no', 'yes', 'yes, by key'],
      ],
      say: ['The brackets show which one it is.', 'Only a set has no order.', 'Only a tuple cannot change.', 'A set removes copies. A dict has each key once.', 'Need fast search? Use a set or a dict.'],
    },
    code: `cart = ["pen", "book", "pen"]     # order, copies allowed
point = (27.7, 85.3)              # fixed group
tags = {"new", "sale", "new"}     # each value once
prices = {"pen": 5, "book": 90}   # key and value

print(len(cart), len(tags))       # 3 2
print(prices["book"])             # 90`, lang: 'python',
    trap: '{} is an empty dict, not an empty set. An empty set is set().',
    points: [['A list keeps order and can change', 'list.*change|list.{0,60}(order|mutab|modif|duplicat|append)|ordered'], ['A tuple cannot change', 'tuple.*(cannot|not) change|immutable|tuple.{0,60}(immut|fixed|cannot|not )'], ['A set keeps each value once', 'once|unique|duplicate|distinct|repeat'], ['A dict maps keys to values', 'key|pairs?|\\bmaps?\\b']],
    src: 'https://docs.python.org/3/tutorial/datastructures.html',
  },
  {
    id: 'py-methods', level: 1,
    q: 'Which list and dict methods do you use every day?',
    a: 'For a list: append adds one item, extend adds many, pop takes one out and gives it to me, and remove deletes a value. For a dict: get reads a key without an error, items gives keys and values for a loop, and update adds many keys. With d[key] a missing key is a KeyError.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'You get'],
      code: 'a = [1, 2]\nd = {"x": 1}',
      steps: [
        { line: 1, put: [['a.append(3)'], ['+a is [1, 2, 3]']], say: 'append adds one item at the end.' },
        { line: 1, put: [['a.append(3)', 'a.extend([4, 5])'], ['+a is [1, 2, 3]', '+a is [1, 2, 3, 4, 5]']], say: 'extend adds each item of another list.' },
        { line: 1, put: [['a.append(3)', 'a.extend([4, 5])', 'a.pop()'], ['+a is [1, 2, 3]', '+a is [1, 2, 3, 4, 5]', '+gives 5, removes it']], say: 'pop takes the last item out and gives it to you.' },
        { line: 2, put: [['a.append(3)', 'a.extend([4, 5])', 'a.pop()', 'd.get("y", 0)'], ['+a is [1, 2, 3]', '+a is [1, 2, 3, 4, 5]', '+gives 5, removes it', '+gives 0, no error']], say: 'get reads a key. If it is missing, you get your default.' },
        { line: 2, put: [['a.append(3)', 'a.extend([4, 5])', 'a.pop()', 'd.get("y", 0)', 'd["y"]'], ['+a is [1, 2, 3]', '+a is [1, 2, 3, 4, 5]', '+gives 5, removes it', '+gives 0, no error', '!KeyError']], say: 'List: append, extend, pop. Dict: get is safe, d["y"] is not.' },
      ],
    },
    code: `cart = ["pen"]
cart.append("book")
cart.extend(["bag", "cup"])
cart.remove("pen")
last = cart.pop()
print(cart, last)             # ['book', 'bag'] cup

price = {"book": 5}
price.update(bag=20)
print(price.get("cup", 0))    # 0
print(list(price.items()))    # [('book', 5), ('bag', 20)]`, lang: 'python',
    trap: 'append and extend change the list and return None, so a = a.append(3) loses your list. And append([4, 5]) adds one item: the whole list.',
    points: [['append adds one, extend adds many', 'append.*extend|append|extend'], ['pop takes an item out', 'pop|remove'], ['get reads without an error', 'get.*without an error|get.{0,70}(none|default|missing|not (exist|raise|fail|crash)|safe|without|keyerror)'], ['items for a loop', 'items|\\bkeys\\b|\\bvalues\\b']],
    src: 'https://docs.python.org/3/tutorial/datastructures.html#more-on-lists',
  },
  {
    id: 'py-slicing', level: 1,
    q: 'How does slicing work? How do you reverse a string?',
    a: 'A slice is s[start:stop:step]. It begins at start and ends before stop, so the stop position is not included. A negative number counts from the end. To reverse a string, use step minus one: s[::-1].',
    pic: {
      kind: 'lanes', lanes: ['You write', 'It takes', 'You get'],
      code: 's = "python"\n#    012345',
      steps: [
        { line: [1, 2], put: [['s[0]'], ['place 0'], ['"p"']], say: 'Counting starts at 0.' },
        { line: [1, 2], put: [['s[0]', 's[1:4]'], ['place 0', '1, 2, 3 but not 4'], ['"p"', '+"yth"']], say: 'The stop place is not included.' },
        { line: [1, 2], put: [['s[0]', 's[1:4]', 's[-2:]'], ['place 0', '1, 2, 3 but not 4', 'the last two'], ['"p"', '+"yth"', '"on"']], say: 'A negative number counts from the end.' },
        { line: [1, 2], put: [['s[0]', 's[1:4]', 's[-2:]', 's[::-1]'], ['place 0', '1, 2, 3 but not 4', 'the last two', 'all, backwards'], ['"p"', '+"yth"', '"on"', '+"nohtyp"']], say: 'Start, stop (not included), step. Step -1 goes backwards.' },
      ],
    },
    code: `s = "python"
print(s[1:4])      # yth
print(s[-2:])      # on
print(s[::-1])     # nohtyp

nums = [1, 2, 3, 4, 5, 6]
print(nums[::2])   # [1, 3, 5]`, lang: 'python',
    trap: 's[10] is an IndexError, but s[2:10] is fine. A slice that is too long just stops at the end.',
    points: [['start, stop and step', 'start.*stop|\\[.*:.*\\]|begin'], ['The stop is not included', 'not included|before stop|exclu|not (be )?(count|part|taken)|one before|up to'], ['[::-1] reverses', '::-1|minus one|reverse|-1|backward']],
    src: 'https://docs.python.org/3/builtins/stdtypes.html#common-sequence-operations',
  },
  {
    id: 'py-args-kwargs', level: 1,
    q: 'What are *args and **kwargs?',
    a: 'They let a function take any number of arguments. *args collects the extra arguments without a name into a tuple. **kwargs collects the extra arguments with a name into a dict. The names args and kwargs are only a habit; the stars do the work.',
    pic: {
      kind: 'lanes', lanes: ['The call', 'a', 'args', 'kwargs'],
      code: 'def order(a, *args, **kwargs):\n    ...\n\norder(1, 2, 3, tip=5)',
      steps: [
        { line: 4, put: [['1', '2', '3', 'tip=5'], [], [], []], say: 'You call the function with four arguments.' },
        { line: 1, put: [['2', '3', 'tip=5'], ['1'], [], []], say: 'The first one goes to the normal parameter a.' },
        { line: 1, put: [['tip=5'], ['1'], ['2', '3'], []], say: 'More values without a name go into args.' },
        { line: 1, put: [[], ['1'], ['2', '3'], ['tip=5']], say: 'Values with a name go into kwargs.' },
        { line: 2, put: [['order(1, 2, 3, tip=5)'], ['+a = 1'], ['+args = (2, 3)'], ['+kwargs = {"tip": 5}']], say: 'args is a tuple. kwargs is a dict.' },
      ],
    },
    code: `def order(first, *args, **kwargs):
    print(first, args, kwargs)

order(1, 2, 3, tip=5)     # 1 (2, 3) {'tip': 5}

nums = [1, 2, 3]
opts = {"tip": 5}
order(*nums, **opts)      # 1 (2, 3) {'tip': 5}`, lang: 'python',
    trap: 'In a call the stars do the opposite: *nums unpacks a list, and **opts unpacks a dict.',
    points: [['*args is a tuple of extra values', 'tuple|position'], ['**kwargs is a dict of named values', 'dict|keyword'], ['Any number of arguments', 'any number|extra|many|unlimited|variable number|flexib|arbitrary']],
    src: 'https://docs.python.org/3/tutorial/controlflow.html#arbitrary-argument-lists',
  },
  {
    id: 'py-comprehension', level: 1,
    q: 'What is a list comprehension?',
    a: 'It is a short way to build a new list from another one, in a single line. It has three parts: what to make, the loop, and an optional condition. For example, the squares of the even numbers. There are also dict and set comprehensions.',
    pic: {
      kind: 'lanes', lanes: ['nums', 'if n % 2 == 0', 'New list'],
      code: '[n * n for n in nums if n % 2 == 0]',
      steps: [
        { line: 1, put: [['1', '2', '3', '4'], [], []], say: 'The loop takes one number after the other.' },
        { line: 1, put: [['2', '3', '4'], ['!1: no'], []], say: '1 is odd. It is left out.' },
        { line: 1, put: [['3', '4'], ['!1: no', '+2: yes'], ['+2 * 2 = 4']], say: '2 is even. Its square goes into the new list.' },
        { line: 1, put: [['4'], ['!1: no', '+2: yes', '!3: no'], ['+2 * 2 = 4']], say: '3 is left out.' },
        { line: 1, put: [['1, 2, 3, 4'], ['!1: no', '+2: yes', '!3: no', '+4: yes'], ['+2 * 2 = 4', '+4 * 4 = 16']], say: 'Loop, test, make. The result is [4, 16].' },
      ],
    },
    code: `nums = [1, 2, 3, 4]

squares = [n * n for n in nums if n % 2 == 0]
print(squares)                       # [4, 16]

print({n: n * n for n in nums[:2]})  # {1: 1, 2: 4}
print({n % 2 for n in nums} == {0, 1})  # True`, lang: 'python',
    trap: 'With two loops and two conditions in one line it becomes hard to read. Then use a normal for loop.',
    points: [['Builds a new list', 'new list|(build|creat|mak)\\w* (a |an? new )?list|one.?line|concise|short'], ['Has a loop', 'loop|for|iterat|another sequence|for each|expression'], ['Can have a condition', 'condition|\\bif\\b|filter|only the']],
    src: 'https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions',
  },
  {
    id: 'py-lambda', level: 1,
    q: 'What is a lambda? What do map(), filter(), enumerate() and zip() do?',
    a: 'A lambda is a small function without a name, with one expression. map() calls a function for every item, and filter() keeps the items that pass a test. enumerate() adds the position to each item. zip() puts the items of two lists together in pairs.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'What you get'],
      code: 'names = ["ram", "sita"]\nages = [25, 31]\nlong = lambda n: len(n) > 3',
      steps: [
        { line: 3, put: [['long("sita")'], ['+True']], say: 'A lambda is a small function in one line.' },
        { line: 1, put: [['long("sita")', 'map(str.upper, names)'], ['+True', '+"RAM", "SITA"']], say: 'map: do the same with every item.' },
        { line: [1, 3], put: [['long("sita")', 'map(str.upper, names)', 'filter(long, names)'], ['+True', '+"RAM", "SITA"', '+only "sita"']], say: 'filter: keep only what passes the test.' },
        { line: 1, put: [['long("sita")', 'map(str.upper, names)', 'filter(long, names)', 'enumerate(names)'], ['+True', '+"RAM", "SITA"', '+only "sita"', '+0 "ram", 1 "sita"']], say: 'enumerate: the position and the item.' },
        { line: [1, 2], put: [['long("sita")', 'map(str.upper, names)', 'filter(long, names)', 'enumerate(names)', 'zip(names, ages)'], ['+True', '+"RAM", "SITA"', '+only "sita"', '+0 "ram", 1 "sita"', '+"ram" 25, "sita" 31']], say: 'map changes, filter keeps, enumerate counts, zip makes pairs.' },
      ],
    },
    code: `users = [{"name": "Sita", "age": 31},
         {"name": "Ram", "age": 25}]

users.sort(key=lambda u: u["age"])
print(users[0]["name"])                    # Ram

for i, u in enumerate(users, start=1):
    print(i, u["name"])                    # 1 Ram, 2 Sita

print(list(map(str.upper, ["a", "b"])))    # ['A', 'B']`, lang: 'python',
    trap: 'map() and filter() work only when you read them: they give an iterator, not a list. A comprehension is often easier to read.',
    points: [['A lambda has no name and one expression', 'without a name|no name|anonym|one (line|expression)|single (line|expression)|small|short'], ['map calls a function for every item', 'map|each|every'], ['filter keeps items', 'filter|keeps|condition|\\btrue\\b'], ['enumerate adds the position', 'enumerate|index']],
    src: 'https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions',
  },
  {
    id: 'py-exceptions', level: 1,
    q: 'When do try, except, else and finally run?',
    a: 'try runs first. If there is an error, Python jumps to the matching except. else runs only when there was no error. finally always runs, with or without an error, so I use it to clean up.',
    pic: {
      kind: 'compare', heads: ['No error', 'With an error'],
      rows: [
        ['try', 'runs to the end', 'stops at the error'],
        ['except', 'no', 'yes'],
        ['else', 'yes', 'no'],
        ['finally', 'yes', 'yes'],
      ],
      say: ['Put as little code as possible in try.', 'except runs only for an error of its type.', 'else runs only when nothing went wrong.', 'finally runs every time.'],
    },
    code: `def read_age(text):
    try:
        age = int(text)
    except ValueError:
        return "not a number"
    else:
        return age
    finally:
        print("done")

print(read_age("30"))    # done, then 30
print(read_age("abc"))   # done, then not a number`, lang: 'python',
    trap: 'A return inside finally hides the error and replaces the other return. Since Python 3.14 you get a warning for it.',
    points: [['except runs on an error', 'except|catch|handles?'], ['else runs without an error', 'else.*no error|no error.*else|else.{0,60}(no |not|without|success|nothing)|no exception|if (nothing|everything|no)'], ['finally always runs', 'finally always|always|finally.{0,50}(every|no matter|either|even|any|clean|whatever|regardless)']],
    src: 'https://docs.python.org/3/tutorial/errors.html#defining-clean-up-actions',
  },
  {
    id: 'py-file-count', level: 1,
    q: 'How do you read a file, count something with a dictionary and write the result?',
    a: 'I open the file using with, so it is always closed, and I give the encoding. I read line by line and count in a dictionary: the name is the key, the number is the value. Counter does this for me. Then I open the second file with mode "w" and write the lines. For small files pathlib is shorter.',
    pic: {
      kind: 'lanes', lanes: ['names.txt', 'count (dict)', 'out.txt'],
      code: 'count = {}\nwith open("names.txt",\n          encoding="utf-8") as f:\n    for line in f:\n        name = line.strip()\n        count[name] = count.get(name, 0) + 1\n\nwith open("out.txt", "w",\n          encoding="utf-8") as f:\n    for name, n in count.items():\n        f.write(f"{name} {n}\\n")',
      steps: [
        { line: [1, 2, 3], put: [['line 1: ram', 'line 2: sita', 'line 3: ram'], ['empty'], []], say: 'Open the file. with closes it at the end.' },
        { line: [4, 5, 6], put: [['line 1: ram', 'line 2: sita', 'line 3: ram'], ['ram: 1'], []], say: 'Line 1: ram is new. get gives 0, plus 1 is 1.' },
        { line: [4, 5, 6], put: [['line 1: ram', 'line 2: sita', 'line 3: ram'], ['ram: 1', 'sita: 1'], []], say: 'Line 2: sita is new too.' },
        { line: [4, 5, 6], put: [['line 1: ram', 'line 2: sita', 'line 3: ram'], ['+ram: 2', 'sita: 1'], []], say: 'Line 3: ram again. get gives 1, plus 1 is 2.' },
        { line: [8, 9, 10, 11], put: [['line 1: ram', 'line 2: sita', 'line 3: ram'], ['+ram: 2', '+sita: 1'], ['+ram 2', '+sita 1']], say: 'Read line by line, count in the dict, write the result.' },
      ],
    },
    code: `from collections import Counter
from pathlib import Path

names = Path("names.txt")              # a small test file
names.write_text("ram\\nsita\\nram\\n", encoding="utf-8")

with names.open(encoding="utf-8") as f:
    count = Counter(line.strip() for line in f)

lines = [f"{name} {n}" for name, n in count.most_common()]
Path("out.txt").write_text("\\n".join(lines), encoding="utf-8")
print(lines)                           # ['ram 2', 'sita 1']`, lang: 'python',
    trap: 'Mode "w" deletes the old content at once; "a" adds at the end. Always write the encoding: before Python 3.15 the default depends on the computer.',
    points: [['with closes the file', 'with.*closed|\\bwith\\b.{0,20}(statement|open)|automatic|context manager'], ['Count in a dict or with Counter', 'dictionary|counter|\\bdict|counts?\\[|\\.get\\('], ['Mode "w" to write', 'mode "w"|write mode|\\bw\\b|mode'], ['Give the encoding', 'encoding|utf']],
    src: 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files',
  },
  {
    id: 'py-main', level: 1,
    q: 'What does if __name__ == "__main__" do?',
    a: 'Python gives every file a variable called __name__. When you run the file directly, it is "__main__". When another file imports it, it is the name of the module. So code under this line runs only when the file is started directly, not on import.',
    pic: {
      kind: 'compare', heads: ['python shop.py', 'import shop'],
      rows: [
        ['__name__ is', '"__main__"', '"shop"'],
        ['Functions are created', 'yes', 'yes'],
        ['The if block runs', 'yes', 'no'],
      ],
      say: ['The value depends on how the file is started.', 'The file runs from top to bottom both times.', 'The block runs only when you start the file yourself.'],
    },
    code: `# shop.py
def total(prices):
    return sum(prices)

if __name__ == "__main__":
    print(total([5, 7]))   # 12`, lang: 'python',
    trap: 'Without this line, a test that imports your file also starts your program.',
    points: [['Run directly: "__main__|directly|\\bscript\\b"', '__main__'], ['Imported: the module name', 'import'], ['The block runs only when started directly', 'only when|directly|not (run|when|execute)|directly|prevent']],
    src: 'https://docs.python.org/3/library/__main__.html',
  },
  {
    id: 'py-class-object', level: 1,
    q: 'What is a class, what is an object, and what is self?',
    a: 'A class is a plan. An object, also called an instance, is one real thing made from this plan. __init__ runs when the object is made and stores its values. self is the object on which the method was called.',
    pic: {
      kind: 'tree', tree: 'class Dog(rex,bella)',
      steps: [
        { now: ['class Dog'], say: 'The class is the plan. There is no dog yet.' },
        { good: ['rex'], tag: { rex: 'name = "Rex"' }, say: 'Dog("Rex") makes an object. __init__ stores the name.' },
        { good: ['rex', 'bella'], tag: { rex: 'name = "Rex"', bella: 'name = "Bella"' }, say: 'Each object has its own values.' },
        { good: ['rex', 'bella'], now: ['class Dog'], tag: { 'class Dog': 'legs = 4, bark()', rex: 'name = "Rex"', bella: 'name = "Bella"' }, say: 'Methods and class values live once, in the class.' },
        { now: ['class Dog'], good: ['rex'], tag: { 'class Dog': 'legs = 4, bark()', rex: 'self in rex.bark()', bella: 'name = "Bella"' }, say: 'In rex.bark(), self is rex.' },
      ],
    },
    code: `class Dog:
    legs = 4                  # one for all dogs

    def __init__(self, name):
        self.name = name      # one for each dog

    def bark(self):
        return f"{self.name}: woof"

rex = Dog("Rex")
print(rex.bark(), rex.legs)   # Rex: woof 4`, lang: 'python',
    trap: 'A list written directly in the class is shared by all objects. Create it in __init__ instead.',
    points: [['A class is a plan', 'plan|blueprint|template|design|describ|definition'], ['An object is made from it', 'instance|object|creat|\\breal\\b|made'], ['__init__ stores the values', '__init__|constructor|initiali|own (data|state|values|attribut)|attribut'], ['self is the current object', 'self|itself|refers']],
    src: 'https://docs.python.org/3/tutorial/classes.html#class-objects',
  },
  {
    id: 'py-inheritance', level: 1,
    q: 'How does inheritance work, and what does super() do?',
    a: 'A child class gets all methods of its parent class. If the child writes a method with the same name, its own version is used. This is called overriding. super() calls the parent version from inside the child.',
    pic: {
      kind: 'tree', tree: 'Animal(Dog(Puppy),Cat)',
      steps: [
        { now: ['Animal'], tag: { Animal: 'eat(), speak()' }, say: 'The parent has two methods.' },
        { now: ['Dog', 'Cat'], tag: { Animal: 'eat(), speak()', Dog: 'its own speak()' }, say: 'Children get both. Dog writes its own speak().' },
        { now: ['Puppy'], tag: { Animal: 'eat(), speak()', Dog: 'its own speak()', Puppy: 'speak()?' }, say: 'puppy.speak(): Python looks in Puppy first. Not there.' },
        { good: ['Dog'], now: ['Puppy'], off: ['Animal', 'Cat'], tag: { Dog: 'speak() found' }, say: 'Then one level up. Dog has it, so the search stops.' },
        { good: ['Dog', 'Animal'], now: ['Puppy'], tag: { Puppy: 'nothing of its own', Dog: 'gives speak()', Animal: 'gives eat()' }, say: 'Python goes up and uses the nearest method.' },
      ],
    },
    code: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)      # the parent part
        self.breed = breed

d = Dog("Rex", "Husky")
print(d.name, d.breed)              # Rex Husky
print(isinstance(d, Animal))        # True`, lang: 'python',
    trap: 'If the child has its own __init__ and forgets super().__init__(), the values of the parent are missing.',
    points: [['The child gets the methods of the parent', 'gets|inherit|reus|take|child class|share'], ['The child can override', 'overrid|own version|chang|replac|redefin|extend'], ['super() calls the parent version', 'super|parent.{0,30}(constructor|init|method|version|class)|next class']],
    src: 'https://docs.python.org/3/tutorial/classes.html#inheritance',
  },
  {
    id: 'py-private', level: 1,
    q: 'Does Python have private attributes? What do _name and __name mean?',
    a: 'Not really. One underscore is only a sign between programmers: please do not use this from outside. Two underscores make Python rename the attribute, for example to _Account__pin. This is called name mangling. It avoids clashes in child classes, but it is not security.',
    pic: {
      kind: 'lanes', lanes: ['In class Account', 'Real name', 'From outside'],
      steps: [
        { put: [['self.name'], ['name'], ['+free to use']], say: 'No underscore: public.' },
        { put: [['self.name', 'self._tries'], ['name', '_tries'], ['+free to use', 'works, but please not']], say: 'One underscore: a polite sign. Nothing is blocked.' },
        { put: [['self.name', 'self._tries', 'self.__pin'], ['name', '_tries', '_Account__pin'], ['+free to use', 'works, but please not', '!acc.__pin: error']], say: 'Two underscores: Python changes the name.' },
      ],
    },
    code: `class Account:
    def __init__(self):
        self._tries = 0
        self.__pin = "1234"

acc = Account()
print(acc._tries)             # 0
print(hasattr(acc, "__pin"))  # False
print(acc._Account__pin)      # 1234`, lang: 'python',
    trap: 'Names such as __init__, with two underscores at both ends, are not private. They are special methods of Python.',
    points: [['One underscore is only a sign', 'one underscore|sign|convention|internal|\\bhint|agree|should not|please'], ['Two underscores rename it', 'rename|mangl|_class|class name|collision|clash'], ['It is not real protection', 'not security|not really|not private|not (have )?(true|truly|strict|enforce|real)|no (real|true)|can (still )?(access|reach|be)|still (access|reach)|does not (have|enforce)']],
    src: 'https://docs.python.org/3/tutorial/classes.html#private-variables',
  },
  {
    id: 'py-sort', level: 1,
    q: 'What is the difference between sort() and sorted()? How do you sort by a field?',
    a: 'list.sort() changes the list itself and returns None. sorted() leaves the original alone and returns a new list, and it works with anything you can loop over. To sort by a field, pass a key function, often a lambda: a small function without a name.',
    pic: {
      kind: 'lanes', lanes: ['Names', 'Lists in memory'],
      code: 'a = [3, 1, 2]\nb = sorted(a)\nc = a.sort()',
      steps: [
        { line: 1, put: [['a → list 1'], ['list 1: [3, 1, 2]']], say: 'One list, not sorted.' },
        { line: 2, put: [['a → list 1', '+b → list 2'], ['list 1: [3, 1, 2]', '+list 2: [1, 2, 3]']], say: 'sorted() makes a new list. The old one stays the same.' },
        { line: 3, put: [['a → list 1', '+b → list 2', '!c → None'], ['list 1: now [1, 2, 3]', '+list 2: [1, 2, 3]']], say: 'sort() changes list 1 itself and gives back None.' },
      ],
    },
    code: `users = [("Sita", 31), ("Ram", 25), ("Hari", 31)]

by_age = sorted(users, key=lambda u: u[1])
print(by_age[0])        # ('Ram', 25)

# oldest first, then by name
users.sort(key=lambda u: (-u[1], u[0]))
print(users[0])         # ('Hari', 31)`, lang: 'python',
    trap: 'nums = nums.sort() destroys your list: nums is now None. Sorting is stable, so equal items keep their order.',
    points: [['sort() changes the list, returns None', 'none|itself|in.?place|original|modif'], ['sorted() gives a new list', 'new list|returns? (a )?(new|copy|sorted)|any iterable|\\bnew\\b'], ['key tells what to sort by', 'key|lambda|itemgetter']],
    src: 'https://docs.python.org/3/howto/sorting.html',
  },
  {
    id: 'py-venv', level: 1,
    q: 'What is a virtual environment, and why do you need it?',
    a: 'It is a folder with its own Python and its own packages for one project. Two projects can then use different versions of the same package without a conflict. I make it with python -m venv or with uv, and I write the packages in pyproject.toml or requirements.txt.',
    pic: {
      kind: 'nest', tree: 'Your computer(Project A(.venv of A(fastapi 0.168)),Project B(.venv of B(fastapi 0.95)))',
      steps: [
        { now: ['Your computer'], say: 'One computer, two projects.' },
        { now: ['Project A', 'Project B'], bad: ['fastapi 0.168', 'fastapi 0.95'], say: 'They need different versions of the same package.' },
        { good: ['.venv of A', '.venv of B'], say: 'So each project gets its own .venv folder.' },
        { good: ['.venv of A', 'fastapi 0.168', '.venv of B', 'fastapi 0.95'], say: 'Each project has its own packages. No conflict.' },
      ],
    },
    code: `# with the tools of Python
python3 -m venv .venv
source .venv/bin/activate
pip install fastapi

# with uv: makes .venv, pyproject.toml and a lock file
uv init shop
cd shop
uv add fastapi`, lang: 'bash',
    trap: 'Do not put .venv in git. Commit pyproject.toml and the lock file. Everyone can build the same environment from them.',
    points: [['Own packages for each project', 'own packages|its own|isolat|separate|each project|for one project|independent'], ['Different versions without conflict', 'version|conflict|clash|different|breaking|global|system'], ['A file lists the packages', 'pyproject|requirements|freeze|\\block|\\buv\\b|poetry|install with pip|reproduc|\\bpip\\b']],
    src: 'https://docs.python.org/3/library/venv.html',
  },
  {
    id: 'py-type-hints', level: 1,
    q: 'Does Python check type hints when the program runs?',
    a: 'No. Python stores the type hints but does not check them. A type checker such as mypy or Pyright, or your editor, finds the mistakes before you run the code. Some libraries, such as Pydantic and FastAPI, read the hints and check data at run time.',
    pic: {
      kind: 'lanes', lanes: ['Your code', 'Type checker', 'python3'],
      code: 'def double(n: int) -> int:\n    return n * 2\n\ndouble("ab")',
      steps: [
        { line: 1, put: [['n should be an int'], [], []], say: 'The hint says: n is a whole number.' },
        { line: 4, put: [['n should be an int', '"ab" is a str'], [], []], say: 'But you pass text.' },
        { line: 4, put: [['n should be an int', '"ab" is a str'], ['!error: str, not int'], []], say: 'The type checker finds it before you run the code.' },
        { line: 2, put: [['n should be an int', '"ab" is a str'], ['!error: str, not int'], ['+runs, gives "abab"']], say: 'Python itself does not check. It just runs.' },
      ],
    },
    code: `def find(name: str, limit: int | None = None) -> list[str]:
    return [name] * (limit or 1)

print(find("pen", 2))    # ['pen', 'pen']
print(find(5))           # [5]  no error at run time`, lang: 'python',
    trap: 'Write list[str] and int | None. Older code uses List[str] and Optional[int] from typing. It means the same.',
    points: [['Python does not check them', 'does not check|not check|not (enforc|valid)|\\bno\\b|ignor|no effect|only hints'], ['A type checker or editor does', 'mypy|pyright|checker|editor|\\bide\\b|vs ?code|\\btool|static|linter|autocomplete'], ['Pydantic and FastAPI use them', 'pydantic|fastapi|librar']],
    src: 'https://docs.python.org/3/library/typing.html',
  },

  // ---------- 2 medium ----------
  {
    id: 'py-pass-by', level: 2,
    q: 'Does Python pass arguments by value or by reference?',
    a: 'Neither word fits exactly. Python passes the object itself: the parameter becomes a new name for the same object. If the function changes a mutable object, the caller sees it. If the function gives the name a new value, the caller does not see it.',
    pic: {
      kind: 'lanes', lanes: ['Outside', 'Inside the function', 'Objects in memory'],
      code: 'def f(x):\n    x.append(3)\n    x = [9]\n\nnums = [1, 2]\nf(nums)\nprint(nums)',
      steps: [
        { line: 5, put: [['nums → list 1'], [], ['list 1: [1, 2]']], say: 'nums points to a list.' },
        { line: [6, 1], put: [['nums → list 1'], ['x → list 1'], ['list 1: [1, 2]']], say: 'In the call, x becomes a second name for the same list.' },
        { line: 2, put: [['nums → list 1'], ['x → list 1'], ['+list 1: [1, 2, 3]']], say: 'append changes the list. Outside sees it.' },
        { line: 3, put: [['nums → list 1'], ['x → list 2'], ['+list 1: [1, 2, 3]', 'list 2: [9]']], say: 'x = [9] only moves the name x.' },
        { line: 7, put: [['+nums is [1, 2, 3]'], ['+append: seen outside', '!x = [9]: not seen'], ['+list 1: [1, 2, 3]']], say: 'Change the object: outside sees it. Move the name: outside does not.' },
      ],
    },
    code: `def f(x):
    x.append(3)    # changes the object
    x = [9]        # only moves the name x

nums = [1, 2]
f(nums)
print(nums)        # [1, 2, 3]`, lang: 'python',
    trap: 'The official name in the Python docs is "pass by assignment".',
    points: [['The parameter is a name for the same object', 'same object|object reference|assignment|same thing|neither|sharing|points? to'], ['Changing it is visible outside', 'caller sees|affects?|(change|modif|append|mutat)\\w*.{0,60}(outside|original|caller|visible|see)|outside'], ['A new value for the name is not visible', 'does not see|not see|new value|reassign|rebind|not (affect|change the|visible)|local|only inside']],
    src: 'https://docs.python.org/3/faq/programming.html#how-do-i-write-a-function-with-output-parameters-call-by-reference',
  },
  {
    id: 'py-copy', level: 2,
    q: 'What is the difference between assignment, a shallow copy and a deep copy?',
    a: 'Assignment only makes a new name for the same object. A shallow copy makes a new outer object, but the objects inside are still shared. A deep copy also copies everything inside, so nothing is shared.',
    pic: {
      kind: 'lanes', lanes: ['Names', 'Outer lists', 'Inner lists'],
      code: 'import copy\na = [1, [2]]\nb = a\nc = a.copy()\nd = copy.deepcopy(a)\na[1].append(3)',
      steps: [
        { line: 2, put: [['a → A'], ['A = [1, x]'], ['x = [2]']], say: 'List A has another list, x, inside.' },
        { line: 3, put: [['a → A', 'b → A'], ['A = [1, x]'], ['x = [2]']], say: 'b = a: no copy, only a second name.' },
        { line: 4, put: [['a → A', 'b → A', 'c → B'], ['A = [1, x]', 'B = [1, x]'], ['x = [2]']], say: 'Shallow copy: a new outer list B, but the same x inside.' },
        { line: 5, put: [['a → A', 'b → A', 'c → B', '+d → C'], ['A = [1, x]', 'B = [1, x]', '+C = [1, y]'], ['x = [2]', '+y = [2]']], say: 'Deep copy: the inner list is new too.' },
        { line: 6, put: [['a → A', '!b → A: changed', '!c → B: changed', '+d → C: safe'], ['A = [1, x]', '!B = [1, x]', '+C = [1, y]'], ['!x = [2, 3]', '+y = [2]']], say: 'b and c see the change in a. Only the deep copy is safe.' },
      ],
    },
    code: `import copy

a = [1, [2]]
b = a                    # same list
c = a.copy()             # shallow: also a[:] or list(a)
d = copy.deepcopy(a)     # deep
a[1].append(3)

print(b)     # [1, [2, 3]]
print(c)     # [1, [2, 3]]
print(d)     # [1, [2]]`, lang: 'python',
    trap: 'A deep copy is slow for big data. If the list holds only numbers or text, a shallow copy is enough.',
    points: [['Assignment copies nothing', 'assignment.*(name|same)|assignment.{0,60}(refer|point|both|no |not|another)|same object|no (new )?copy'], ['Shallow: the inner objects are shared', 'shallow.*(shared|inside)|shallow.{0,80}(same|refer|first|top|outer|one level|only|nested|inner|still)'], ['Deep: everything is copied', 'deep|recurs']],
    src: 'https://docs.python.org/3/library/copy.html',
  },
  {
    id: 'py-default-argument', level: 2,
    q: 'Why is a list as a default argument dangerous?',
    a: 'Python makes the default value only one time, when it reads the def line. All calls share this same list, so old items stay in it. The fix is to use None as the default and make a new list inside the function.',
    pic: {
      kind: 'lanes', lanes: ['Call', 'The one default list', 'Returns'],
      code: 'def add(x, items=[]):\n    items.append(x)\n    return items\n\nadd("a")\nadd("b")',
      steps: [
        { line: 1, put: [[], ['items: []'], []], say: 'The def line runs once. It makes one list.' },
        { line: 5, put: [['add("a")'], ['items: ["a"]'], ['+["a"]']], say: 'The first call looks right.' },
        { line: 6, put: [['add("a")', 'add("b")'], ['!items: ["a", "b"]'], ['+["a"]', '!["a", "b"]']], say: 'The second call uses the same list. "a" is still there.' },
      ],
    },
    code: `def add(x, items=None):
    if items is None:
        items = []          # a new list for each call
    items.append(x)
    return items

print(add("a"))     # ['a']
print(add("b"))     # ['b']`, lang: 'python',
    trap: 'The same happens with {} and with datetime.now(): a default is worked out once, not for each call.',
    points: [['The default is made only once', 'one time|once|only one|single|when the function is defined|evaluat|definition|at def'], ['All calls share it', 'share|same list|same (list|object|one)|remember|between calls|previous|next call|accumulat|persist'], ['Fix: None and a new list inside', 'none']],
    src: 'https://docs.python.org/3/faq/programming.html#why-are-default-values-shared-between-objects',
  },
  {
    id: 'py-scope', level: 2,
    q: 'How does Python find a variable? What is the LEGB rule?',
    a: 'Python looks in four places, from the inside out: Local, Enclosing, Global, Built-in. It takes the first match. If you assign to a name in a function, it is local there. To change an outer one, you need global or nonlocal.',
    pic: {
      kind: 'nest', tree: '4 Built-in(3 Global(2 Enclosing(1 Local)))',
      steps: [
        { now: ['1 Local'], say: 'L: first in the function that is running.' },
        { now: ['2 Enclosing'], off: ['1 Local'], say: 'E: then in the function around it.' },
        { now: ['3 Global'], off: ['1 Local', '2 Enclosing'], say: 'G: then at the top level of the file.' },
        { now: ['4 Built-in'], off: ['1 Local', '2 Enclosing', '3 Global'], say: 'B: last, names of Python such as len and print.' },
        { good: ['1 Local', '2 Enclosing', '3 Global', '4 Built-in'], say: 'From the inside out: L, E, G, B. The first match wins.' },
      ],
    },
    code: `count = 0                # global

def outer():
    step = 2             # enclosing
    def inner():
        global count
        count += step    # step is found outside
        return len("ab") # len is built in
    return inner()

print(outer(), count)    # 2 2`, lang: 'python',
    trap: 'if and for do not make a new scope in Python. A variable made inside them is still there afterwards.',
    points: [['Local, enclosing, global, built-in', 'local.*enclosing.*global.*built|local.*(global|built)|enclosing'], ['From the inside out, first match', 'inside out|first match|order|\\bfirst\\b.*(then|outer|last)|inside'], ['global or nonlocal to change it', 'nonlocal|global or|non ?local|global']],
    src: 'https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces',
  },
  {
    id: 'py-closure', level: 2,
    q: 'What is a closure?',
    a: 'A closure is a function that remembers variables from the function around it, even after that outer function has finished. Each call of the outer function makes its own separate variables. I use it for counters, settings and decorators.',
    pic: {
      kind: 'lanes', lanes: ['Functions', 'Variable that is kept', 'Result'],
      code: 'def counter():\n    n = 0\n    def add():\n        nonlocal n\n        n += 1\n        return n\n    return add\n\nc = counter()\nc()\nc()',
      steps: [
        { line: [1, 2], put: [['counter() runs'], ['n = 0'], []], say: 'counter() starts and makes n.' },
        { line: [3, 7], put: [['counter() finished', '+c = add'], ['+n = 0, still here'], []], say: 'counter() is finished, but add still needs n. So n stays.' },
        { line: 10, put: [['counter() finished', '+c = add'], ['+n = 1'], ['+c() gives 1']], say: 'The call changes the kept n.' },
        { line: 11, put: [['counter() finished', '+c = add'], ['+n = 2'], ['+c() gives 1', '+c() now gives 2']], say: 'The function remembers n between calls. That is a closure.' },
      ],
    },
    code: `def counter():
    n = 0
    def add():
        nonlocal n
        n += 1
        return n
    return add

c = counter()
c()
print(c())           # 2
print(counter()())   # 1: a new counter has its own n`, lang: 'python',
    trap: 'A closure keeps the variable, not its value at that time. Functions made in a loop all see the last value.',
    points: [['A function that remembers outer variables', 'remember|captur|access|enclos|outer (function|scope|variable)'], ['Even after the outer function has finished', 'finished|ended|returned|after|still|even'], ['Each call has its own variables', 'own|separate|independent|\\bnew\\b|private|each|counter|own']],
    src: 'https://docs.python.org/3/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result',
  },
  {
    id: 'py-decorator', level: 2,
    q: 'What is a decorator, and how does it work?',
    a: 'A decorator is a function that takes a function and returns a new one, usually a wrapper that does something before or after the original. @log above a function means the same as hello = log(hello). I use it for logging, caching, login checks and retries.',
    pic: {
      kind: 'lanes', lanes: ['The name', 'Functions', 'Output'],
      code: 'def log(fn):\n    def wrapper():\n        print("before")\n        fn()\n        print("after")\n    return wrapper\n\n@log\ndef hello():\n    print("hi")\n\nhello()',
      steps: [
        { line: [9, 10], put: [['hello → original'], ['original'], []], say: 'First Python makes the normal function.' },
        { line: 8, put: [['+hello → wrapper'], ['original', '+wrapper around it'], []], say: '@log puts a wrapper around it. The name now points to the wrapper.' },
        { line: [12, 3], put: [['+hello → wrapper'], ['original', '+wrapper around it'], ['before']], say: 'hello() starts the wrapper.' },
        { line: [4, 10], put: [['+hello → wrapper'], ['original', '+wrapper around it'], ['before', 'hi']], say: 'The wrapper calls the original.' },
        { line: 5, put: [['+hello → wrapper'], ['original', '+wrapper around it'], ['before', 'hi', 'after']], say: 'The original did not change. The wrapper works around it.' },
      ],
    },
    code: `from functools import wraps

def log(fn):
    @wraps(fn)                    # keeps name and docs
    def wrapper(*args, **kwargs):
        print("call", fn.__name__)
        return fn(*args, **kwargs)
    return wrapper

@log
def add(a, b):
    return a + b

print(add(2, 3))     # call add, then 5`, lang: 'python',
    trap: 'Two usual mistakes: the wrapper forgets to return the result, and @wraps is missing, so add.__name__ becomes "wrapper".',
    points: [['Takes a function, returns a function', 'takes a function|returns a new|wrap|takes another function|another function'], ['A wrapper adds work before or after', 'wrapper|before|after|around|extra|\\badd(s|ing)?\\b|without chang|extend'], ['@log means hello = log(hello)', 'same as|= ?log|@\\w+|syntax|sugar|shorthand'], ['Uses: logging, caching, login check', 'logging|cach|login|retr|tim(e|ing)\\b|\\bauth|permission|valid|route|measur|\\blog']],
    src: 'https://docs.python.org/3/glossary.html#term-decorator',
  },
  {
    id: 'py-iterator', level: 2,
    q: 'What is the difference between an iterable, an iterator and a generator?',
    a: 'An iterable is something you can loop over, such as a list. iter() gives you an iterator from it. The iterator remembers the position, and next() gives the next item. At the end it raises StopIteration. A generator is the easiest way to write an iterator: a function with yield.',
    pic: {
      kind: 'lanes', lanes: ['Iterable', 'Iterator', 'You get'],
      code: 'nums = [10, 20]\nit = iter(nums)\nnext(it)\nnext(it)\nnext(it)',
      steps: [
        { line: 1, put: [['nums: [10, 20]'], [], []], say: 'A list is iterable: you can loop over it.' },
        { line: 2, put: [['nums: [10, 20]'], ['it: at place 0'], []], say: 'iter() makes an iterator. It remembers the place.' },
        { line: 3, put: [['nums: [10, 20]'], ['it: at place 1'], ['+10']], say: 'next() gives one item and moves forward.' },
        { line: 4, put: [['nums: [10, 20]'], ['it: at the end'], ['+10', '+20']], say: 'Again next().' },
        { line: 5, put: [['+nums: can start again'], ['!it: used up'], ['+10', '+20', '!StopIteration']], say: 'The iterator is used up. The list can give a new one.' },
      ],
    },
    code: `class Countdown:
    def __init__(self, n):
        self.n = n
    def __iter__(self):
        return self
    def __next__(self):
        if self.n == 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

print(list(Countdown(3)))    # [3, 2, 1]`, lang: 'python',
    trap: 'You can loop over an iterator only once. The second loop gets nothing, and there is no error.',
    points: [['An iterable can be looped over', 'loop over|iterable|\\bloop|\\blist\\b|__iter__'], ['An iterator remembers the position', 'position|remember|one (by one|at a time)|next item|\\bstate\\b|each time|next value|__next__'], ['next() and StopIteration', 'next|stopiteration'], ['A generator is a simple way to write one', 'generator|yield|easy way|simple']],
    src: 'https://docs.python.org/3/glossary.html#term-iterator',
  },
  {
    id: 'py-generator', level: 2,
    q: 'What is a generator, and when do you use one?',
    a: 'A generator is a function with yield. It gives one value, pauses, and continues from the same place when you ask for the next one. It makes values only when needed, so it uses very little memory. I use it for big files and long streams of data.',
    pic: {
      kind: 'lanes', lanes: ['Generator', 'You get', 'Memory'],
      code: 'def count(n):\n    for i in range(n):\n        yield i\n\ng = count(1_000_000)\nnext(g)\nnext(g)',
      steps: [
        { line: 5, put: [['created, not started'], [], ['+200 bytes']], say: 'The call runs no code yet. It only gives a generator.' },
        { line: [6, 3], put: [['paused at yield, i=0'], ['0'], ['+200 bytes']], say: 'next() runs the code to yield. Then it pauses.' },
        { line: [7, 3], put: [['paused at yield, i=1'], ['0', '1'], ['+200 bytes']], say: 'It continues from the same place and pauses again.' },
        { line: 5, put: [['one value at a time'], ['0', '1', 'and so on'], ['+generator: 200 bytes', '!list: 8,000,000 bytes']], say: 'One value at a time, so almost no memory. A list keeps all.' },
      ],
    },
    code: `def big_orders(lines):
    for line in lines:           # one line in memory
        name, amount = line.split(",")
        if int(amount) > 100:
            yield name

lines = ["Ram,50", "Sita,300", "Hari,120"]
print(list(big_orders(lines)))   # ['Sita', 'Hari']

print(sum(n * n for n in range(4)))   # 14`, lang: 'python',
    trap: 'A generator has no length and no index, and you can use it only once. If you need the data twice, make a list.',
    points: [['A function with yield', 'yield'], ['It pauses and continues', 'pause|continue|resum|paus|stops?\\b|suspend|where it left|lazi|one (by one|at a time)|on demand'], ['It uses little memory', 'memory|large|\\bbig\\b|\\bram\\b|infinite|endless|stream']],
    src: 'https://docs.python.org/3/howto/functional.html#generators',
  },
  {
    id: 'py-big-file', level: 2,
    q: 'How do you read a 10 GB file without filling the memory?',
    a: 'I do not use read() or readlines(), because they load the whole file. A file object is an iterator, so "for line in file" keeps only one line in memory. I work on this line, keep only the small result, and go to the next one.',
    pic: {
      kind: 'lanes', lanes: ['File on disk: 10 GB', 'Memory', 'Result'],
      code: 'text = f.read()        # bad\n\nfor line in f:         # good\n    if "ERROR" in line:\n        errors += 1',
      steps: [
        { line: 1, put: [['line 1: ok', 'line 2: ERROR', 'line 3: ok'], ['!all 10 GB'], ['!the program crashes']], say: 'read() takes the whole file at once.' },
        { line: 3, put: [['line 2: ERROR', 'line 3: ok'], ['line 1: ok'], ['errors = 0']], say: 'A for loop takes one line.' },
        { line: [4, 5], put: [['line 3: ok'], ['line 2: ERROR'], ['errors = 1']], say: 'The next line replaces it. The first line is gone.' },
        { line: 3, put: [['10 GB, all read'], ['!read(): 10 GB', '+for: 1 line'], ['!read(): crash', '+for: errors = 1']], say: 'Only one line is in memory. The size of the file does not matter.' },
      ],
    },
    code: `with open("app.log", "w", encoding="utf-8") as f:
    f.write("ok\\nERROR disk\\nok\\nERROR net\\n")   # a test file

errors = 0
with open("app.log", encoding="utf-8") as f:
    for line in f:                 # one line at a time
        if "ERROR" in line:
            errors += 1

print(errors)                      # 2`, lang: 'python',
    trap: 'A file without line breaks is one huge line. Then read pieces of a fixed size: while chunk := f.read(65536).',
    points: [['Not read() or readlines()', 'read\\(\\)|whole file|not (read|load)|all at once|never|whole|entire|readlines|at once'], ['Loop over the file, one line at a time', 'one line|for line|line by line|each line|chunk|iterat|lazily'], ['Keep only the small result', 'result|each part|let it go|\\bcount|only (keep|store|hold)|aggregat|process|constant']],
    src: 'https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects',
  },
  {
    id: 'py-with', level: 2,
    q: 'What is a context manager? What does the with statement do?',
    a: 'A context manager opens something and always closes it again. with calls __enter__ at the start and __exit__ at the end, also when there is an error. I use it for files, database connections and locks. A short way to write one is @contextmanager with yield.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'with open(…)', bars: [[0, 2, 'open', 'now'], [2, 5, 'your code', 'now'], [5, 6.8, 'error', 'bad'], [6.8, 9, 'close', 'good']] },
        { name: 'without with', bars: [[0, 2, 'open', 'now'], [2, 5, 'your code', 'now'], [5, 6.8, 'error', 'bad'], [6.8, 10, 'stays open', 'bad']] },
      ],
      steps: [
        { at: 2, say: '__enter__ opens the file.' },
        { at: 5, say: 'Your code in the block runs.' },
        { at: 6.8, say: 'Something goes wrong in the block.' },
        { at: 10, say: 'with always closes the file. Without it, the file stays open.' },
      ],
    },
    code: `from contextlib import contextmanager

@contextmanager
def opened(name):
    print("open", name)        # like __enter__
    try:
        yield name.upper()
    finally:
        print("close", name)   # like __exit__

with opened("a.txt") as f:
    print("use", f)
# open a.txt, use A.TXT, close a.txt`, lang: 'python',
    trap: 'With @contextmanager you need try and finally around yield. Without them, an error skips the closing part.',
    points: [['Always closes, also after an error', 'always|also when|automatic|even (if|when)|clean|no matter|guarante|releas'], ['__enter__ and __exit__', '__enter__|__exit__|\\benter\\b|\\bexit\\b|contextmanager|setup'], ['Files, connections, locks', 'file|connection|lock|database|\\bopen|resource']],
    src: 'https://docs.python.org/3/reference/datamodel.html#context-managers',
  },
  {
    id: 'py-method-types', level: 2,
    q: 'What is the difference between an instance method, a class method and a static method?',
    a: 'An instance method gets self, so it works with one object. A class method gets cls, the class itself; I use it for other ways to create an object, such as User.from_json. A static method gets neither. It is a normal function that lives in the class.',
    pic: {
      kind: 'compare', heads: ['instance method', 'class method', 'static method'],
      rows: [
        ['First argument', 'self', 'cls', 'nothing'],
        ['Sees one object', 'yes', 'no', 'no'],
        ['Sees the class', 'yes', 'yes', 'no'],
        ['Good for', 'work with the object', 'making objects', 'small helpers'],
      ],
      say: ['The first argument is the whole difference.', 'Only an instance method knows the object.', 'A static method knows nothing about the class.', 'Most methods are instance methods.'],
    },
    code: `class User:
    def __init__(self, name):
        self.name = name
    def hello(self):
        return f"Hi {self.name}"
    @classmethod
    def from_email(cls, email):
        return cls(email.split("@")[0])
    @staticmethod
    def is_email(text):
        return "@" in text

print(User.from_email("ram@x.com").hello())   # Hi ram
print(User.is_email("ram"))                   # False`, lang: 'python',
    trap: 'In a class method write cls(...), not User(...). Then it also makes the right object in a child class.',
    points: [['An instance method gets self', 'self|instance method.{0,60}(object|instance)'], ['A class method gets cls', 'cls|class itself|alternative|factory|whole class'], ['A static method gets neither', 'static.*(neither|nothing|no)|static.{0,80}(self|utility|helper|does not|without|normal|just|only|plain)|utility|helper']],
    src: 'https://docs.python.org/3/builtins/functions.html#classmethod',
  },
  {
    id: 'py-dunder', level: 2,
    q: 'What are dunder (magic) methods? What is operator overloading?',
    a: 'They are special methods with two underscores on both sides. Python calls them for you when you use normal syntax: len(x) calls __len__, and x + y calls __add__. So my own class works like a built-in type. Giving + or == a meaning for my class is called operator overloading.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'Python calls'],
      steps: [
        { put: [['print(cart)'], ['+cart.__str__()']], say: 'print needs text, so Python calls __str__.' },
        { put: [['print(cart)', 'len(cart)'], ['+cart.__str__()', '+cart.__len__()']], say: 'len() calls __len__.' },
        { put: [['print(cart)', 'len(cart)', 'cart[0]'], ['+cart.__str__()', '+cart.__len__()', '+cart.__getitem__(0)']], say: 'Square brackets call __getitem__.' },
        { put: [['print(cart)', 'len(cart)', 'cart[0]', 'cart + other'], ['+cart.__str__()', '+cart.__len__()', '+cart.__getitem__(0)', '+cart.__add__(other)']], say: 'Plus calls __add__.' },
        { put: [['print(cart)', 'len(cart)', 'cart[0]', 'cart + other', 'cart == other'], ['+cart.__str__()', '+cart.__len__()', '+cart.__getitem__(0)', '+cart.__add__(other)', '+cart.__eq__(other)']], say: 'Normal syntax on the left calls a dunder method on the right.' },
      ],
    },
    code: `class Cart:
    def __init__(self, items):
        self.items = items
    def __len__(self):
        return len(self.items)
    def __add__(self, other):
        return Cart(self.items + other.items)
    def __repr__(self):
        return f"Cart({self.items})"

c = Cart(["pen"]) + Cart(["book"])
print(len(c), c)     # 2 Cart(['pen', 'book'])`, lang: 'python',
    trap: '__str__ is text for users, __repr__ is text for developers. If you write only one, write __repr__: print uses it too.',
    points: [['Two underscores on both sides', 'two underscores|double|underscore|__\\w+__'], ['Python calls them for you', 'python calls|calls them|automatic|behind|when (you|we|i|python)|implicit|hook'], ['Your class works like a built-in type', 'built-in|own class|\\blen\\b|\\bprint\\b|behave|\\blike\\b|\\bown\\b'], ['Operator overloading: + or == for your class', 'operator|overload|__add__|__eq__|\\+|\\bplus\\b']],
    src: 'https://docs.python.org/3/reference/datamodel.html#special-method-names',
  },
  {
    id: 'py-property', level: 2,
    q: 'What does @property do, and why use it?',
    a: 'It turns a method into something you read like a normal attribute, without brackets. So I can work out a value when it is read, or check a value when it is set, and the code that uses my class does not have to change.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'Python runs', 'In the object'],
      code: 'class Temp:\n    def __init__(self, c):\n        self.c = c\n    @property\n    def f(self):\n        return self.c * 9 / 5 + 32\n\nt = Temp(100)\nt.f\nt.c = 0\nt.f',
      steps: [
        { line: [8, 3], put: [['t = Temp(100)'], ['__init__'], ['c = 100']], say: 'The object stores only c.' },
        { line: [9, 5, 6], put: [['t.f'], ['+the method f'], ['c = 100', '+f gives 212.0']], say: 't.f has no brackets, but it runs the method.' },
        { line: 10, put: [['t.c = 0'], ['a normal set'], ['c = 0']], say: 'Now c changes.' },
        { line: [11, 5, 6], put: [['t.f  (no brackets)'], ['+the method f, again'], ['c = 0', '+f gives 32.0']], say: 'Reads like a value, runs like a method. Always up to date.' },
      ],
    },
    code: `class Account:
    def __init__(self):
        self._balance = 0
    @property
    def balance(self):
        return self._balance
    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("below zero")
        self._balance = value

a = Account(); a.balance = 50
print(a.balance)     # 50`, lang: 'python',
    trap: 'Do not hide slow work, such as a database query, in a property. It looks like a cheap read.',
    points: [['A method read like an attribute', 'attribute|without brackets|like a (normal )?(field|variable|attribute)|parenthes|getter'], ['Can work out or check a value', 'check|work out|calculat|valid|setter|control|comput|logic|encapsul'], ['Other code does not change', 'not have to change|does not change|not (need to )?(chang|break)|not need|same (interface|way)|without (chang|break)|public (api|interface)|later']],
    src: 'https://docs.python.org/3/builtins/functions.html#property',
  },
  {
    id: 'py-dataclass', level: 2,
    q: 'What is a dataclass, and when do you use it?',
    a: 'A dataclass is a class for storing data. You write only the fields with types, and @dataclass writes __init__, __repr__ and __eq__ for you. With frozen=True it cannot change. It does not check types; for data from outside I use Pydantic.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'Python writes for you'],
      code: '@dataclass\nclass User:\n    name: str\n    age: int = 0',
      steps: [
        { line: [3, 4], put: [['name: str', 'age: int = 0'], []], say: 'You write only the fields.' },
        { line: 1, put: [['name: str', 'age: int = 0'], ['+__init__(name, age=0)']], say: '@dataclass writes __init__ for you.' },
        { line: 1, put: [['name: str', 'age: int = 0'], ['+__init__(name, age=0)', '+__repr__: nice print']], say: 'And __repr__, so print shows the values.' },
        { line: 1, put: [['name: str', 'age: int = 0'], ['+__init__(name, age=0)', '+__repr__: nice print', '+__eq__: compare values', '!no type check']], say: 'And __eq__. But it does not check the types.' },
      ],
    },
    code: `from dataclasses import dataclass, field

@dataclass(frozen=True, slots=True)
class User:
    name: str
    age: int = 0
    tags: list[str] = field(default_factory=list)

print(User("Ram", 25))
# User(name='Ram', age=25, tags=[])
print(User("Ram") == User("Ram"))   # True`, lang: 'python',
    trap: 'tags: list = [] is an error in a dataclass. Use field(default_factory=list), so each object gets its own list.',
    points: [['For storing data', 'stor|data|\\bholds?\\b|\\bmodel\\b|fields'], ['Writes __init__, __repr__, __eq__', '__init__|boilerplate|automatic|generat|constructor'], ['Does not check types', 'not check|not (valid|enforc|check)|no (runtime )?valid|pydantic']],
    src: 'https://docs.python.org/3/library/dataclasses.html',
  },
  {
    id: 'py-exception-tree', level: 2,
    q: 'Which exceptions does "except Exception" catch? Why is a bare except bad?',
    a: 'It catches all normal errors, such as ValueError and KeyError, and your own ones, because they are all children of Exception. A bare except also catches KeyboardInterrupt and SystemExit, so you cannot stop the program. It is best to catch only the error you expect.',
    pic: {
      kind: 'tree', tree: 'BaseException(KeyboardInterrupt,Exception(ValueError,LookupError(KeyError,IndexError),Your own error))',
      steps: [
        { now: ['BaseException'], say: 'All exceptions are in one family tree.' },
        { good: ['KeyError'], say: 'except KeyError catches only this one. Best when you know the error.' },
        { good: ['LookupError', 'KeyError', 'IndexError'], say: 'A parent catches all of its children.' },
        { good: ['Exception', 'ValueError', 'LookupError', 'KeyError', 'IndexError', 'Your own error'], off: ['BaseException', 'KeyboardInterrupt'], say: 'except Exception catches every normal error.' },
        { good: ['Exception', 'ValueError', 'LookupError', 'KeyError', 'IndexError', 'Your own error'], bad: ['BaseException', 'KeyboardInterrupt'], tag: { KeyboardInterrupt: 'Ctrl+C', BaseException: 'bare except' }, say: 'A bare except takes the red part too: Ctrl+C stops working.' },
      ],
    },
    code: `class OutOfStock(Exception):
    """Our own error."""

def buy(stock, name):
    try:
        return stock[name]
    except KeyError as e:
        raise OutOfStock(name) from e   # keeps the cause

try:
    buy({}, "pen")
except OutOfStock as e:
    print("sold out:", e)    # sold out: pen`, lang: 'python',
    trap: 'except Exception: pass hides real bugs. At least write the error to the log, or raise it again.',
    points: [['Exception covers all normal errors', 'normal errors|children of exception|almost (all|every)|most|every|value ?error|subclass|inherit'], ['A bare except also stops Ctrl+C', 'keyboardinterrupt|systemexit|ctrl|base ?exception|keyboard|system ?exit|everything'], ['Catch only what you expect', 'expect|specific|exact|\\bknow|only (what|the)|particular|narrow']],
    src: 'https://docs.python.org/3/builtins/exceptions.html#exception-hierarchy',
  },
  {
    id: 'py-import', level: 2,
    q: 'What happens when you import a module? What happens the second time?',
    a: 'Python first looks in sys.modules, the list of modules that are already loaded. If it is not there, Python finds the file through sys.path, runs it once from top to bottom, and saves it. The second import only takes the saved module.',
    pic: {
      kind: 'flow',
      boxes: [['import shop'], ['Already loaded?', 'yes: go to the end. no: go on'], ['Find the file', 'looks in sys.path'], ['Run it once', 'top to bottom'], ['shop is ready', 'saved in sys.modules']],
      steps: [
        { at: 0, say: 'You import a module.' },
        { at: 1, tone: 'wait', say: 'First import: it is not loaded yet.' },
        { at: [2, 3], say: 'Python finds the file and runs all of it, one time.' },
        { at: 4, tone: 'good', say: 'The module is saved and the name is ready.' },
        { at: [0, 1, 4], tone: 'good', say: 'Second import: already loaded. The file does not run again.' },
      ],
    },
    code: `import sys
import json

print("json" in sys.modules)          # True

import json as again                  # not loaded again
print(again is json)                  # True`, lang: 'python',
    trap: 'If a.py imports b.py and b.py imports a.py, one of them is only half ready. This is a circular import. Move the shared code to a third file.',
    points: [['Looks in sys.modules first', 'sys\\.modules|already loaded|\\bcache|already (loaded|imported)|\\bmodules\\b'], ['Runs the file once', 'once|one time|(runs?|execut\\w*) (its|the|all|the whole)|first time|top to bottom'], ['The second import takes the saved one', 'second|saved|\\bcach|not (run|execut|load)|reus|again']],
    src: 'https://docs.python.org/3/reference/import.html#the-module-cache',
  },
  {
    id: 'py-hashable', level: 2,
    q: 'Why is finding a key in a dict so fast? Why can a list not be a key?',
    a: 'A dict uses a hash table. hash(key) gives a number, and the number says where the value is stored, so Python does not search through all items. The hash must never change. A list can change, so it has no hash. Strings, numbers and tuples of those work.',
    pic: {
      kind: 'lanes', lanes: ['Key', 'hash(key)', 'Place in the table'],
      steps: [
        { put: [['"ram"'], [], ['place 1: empty', 'place 2: empty', 'place 3: empty']], say: 'You save a value under the key "ram".' },
        { put: [['"ram"'], ['a number → place 3'], ['place 1: empty', 'place 2: empty', '+place 3: ram, 25']], say: 'The hash number says: place 3.' },
        { put: [['"ram"'], ['+again → place 3'], ['place 1: empty', 'place 2: empty', '+place 3: ram, 25']], say: 'Reading: same hash, same place. No search.' },
        { put: [['+"ram"', '+(27, 85) tuple', '![27, 85] list'], ['+again → place 3', '+a tuple has a hash', '!TypeError: no hash'], ['place 1: empty', 'place 2: empty', '+place 3: ram, 25']], say: 'Straight to the right place. A list can change, so no hash.' },
      ],
    },
    code: `places = {(27.7, 85.3): "Kathmandu"}    # a tuple works
print(places[(27.7, 85.3)])            # Kathmandu

try:
    places[[1, 2]] = "x"
except TypeError:
    print("a list cannot be a key")`, lang: 'python',
    trap: 'If your class has its own __eq__, Python removes its hash. Write __hash__ too, or use @dataclass(frozen=True).',
    points: [['It uses a hash table', 'hash'], ['It goes straight to the place', 'where the value|not search|directly|direct|immediate|constant|\\bjump|bucket|o\\(1\\)|straight'], ['A list can change, so it has no hash', 'list can change|no hash|mutable|mutab|unhash|can (be )?chang']],
    src: 'https://docs.python.org/3/glossary.html#term-hashable',
  },
  {
    id: 'py-big-o', level: 2,
    q: 'How fast are the usual operations of list, dict, set and deque?',
    a: 'A list is fast by position and at the end: O(1). But searching it, or adding at the start, is O(n), because Python goes through all items. A dict or a set finds a key in O(1) on average. A deque is fast at both ends.',
    pic: {
      kind: 'compare', heads: ['list', 'dict or set', 'deque'],
      rows: [
        ['Find a value: x in …', 'O(n) slow', 'O(1) fast', 'O(n) slow'],
        ['Add at the end', 'O(1) fast', 'O(1) fast', 'O(1) fast'],
        ['Add at the start', 'O(n) slow', 'no positions', 'O(1) fast'],
        ['Read by position', 'O(1) fast', 'no positions', 'O(n) in the middle'],
      ],
      say: ['Search a lot? Use a set or a dict.', 'The end is fast everywhere.', 'A queue? Use a deque.', 'Read by number? Use a list.'],
    },
    code: `from collections import deque

wanted = [3, 5, 9]
allowed = set(range(100_000))        # not a list
print([n for n in wanted if n in allowed])   # [3, 5, 9]

queue = deque(["a", "b"])
queue.append("c")
print(queue.popleft())               # a`, lang: 'python',
    trap: '"x in list" inside a loop is O(n * n). Turn the list into a set before the loop. sorted() is O(n log n).',
    points: [['Searching a list is O(n)', 'O\\(n\\)|linear|list.{0,60}(slow|every|each|one by one)'], ['A dict or set finds in O(1)', '(dict|set).*O\\(1\\)|(dict|set).{0,80}(constant|\\bfast|o ?\\(1|instant)|constant'], ['A deque is fast at both ends', 'deque|both (end|side)|append ?left|popleft|either end']],
    src: 'https://docs.python.org/3/library/collections.html#collections.deque',
  },
  {
    id: 'py-array', level: 2,
    q: 'Does Python have arrays? How are they different from lists?',
    a: 'Normally we use a list, which can hold values of any type. The array module has a real array: all values have one number type, so it needs less memory. For calculations with many numbers people use NumPy arrays, which work on all values at once and are much faster.',
    pic: {
      kind: 'compare', heads: ['list', 'array module', 'NumPy array'],
      rows: [
        ['Mixed types', 'yes', 'no', 'not normally'],
        ['Part of Python', 'yes', 'yes', 'no, install it'],
        ['Memory', 'most', 'little', 'little'],
        ['a * 2 gives', 'the list twice', 'the array twice', 'each value doubled'],
        ['Good for', 'everything', 'many plain numbers', 'fast calculation'],
      ],
      say: ['A list takes anything.', 'NumPy is a package that you install.', 'One fixed type needs less memory.', 'Only NumPy calculates with every value.', 'Start with a list. Need fast maths? NumPy.'],
    },
    code: `from array import array
import sys

nums = array("i", [1, 2, 3])     # "i" means whole numbers
nums.append(4)
print(nums[0], len(nums))        # 1 4

try:
    nums.append("x")
except TypeError:
    print("numbers only")        # numbers only`, lang: 'python',
    trap: 'When an interviewer in a Python interview says "array", they usually mean a list. Say this first, then name array and NumPy.',
    points: [['A list holds any type', 'any type|different type|mixed|anything|any (object|kind|value)|unlike lists|references|heterogen'], ['An array has one type and needs less memory', 'one number type|less memory|same type|one type|single type|less memory|compact|homogen'], ['NumPy for calculations', 'numpy|\\bmaths?\\b|pandas|matrix|vector']],
    src: 'https://docs.python.org/3/library/array.html',
  },
  {
    id: 'py-gil', level: 2,
    q: 'What is the GIL?',
    a: 'The GIL, global interpreter lock, is a lock in the normal Python build. Only the thread that holds it can run Python code. So threads do not make heavy calculation faster. They do help with waiting, because a thread gives the lock back while it waits for the network or a file.',
    pic: {
      kind: 'time', end: 10,
      rows: [
        { name: 'GIL: thread 1', bars: [[0, 2, 'runs', 'now'], [2, 4, 'waits', 'wait'], [4, 6, 'runs', 'now'], [6, 8, 'waits', 'wait']] },
        { name: 'GIL: thread 2', bars: [[0, 2, 'waits', 'wait'], [2, 4, 'runs', 'now'], [4, 6, 'waits', 'wait'], [6, 8, 'runs', 'now']] },
        { name: 'No GIL: thread 1', bars: [[0, 4, 'calculates', 'good']] },
        { name: 'No GIL: thread 2', bars: [[0, 4, 'calculates', 'good']] },
      ],
      steps: [
        { at: 2, say: 'With the GIL, one thread runs and the other one waits.' },
        { at: 4, say: 'They take turns with the lock.' },
        { at: 8, say: 'Two jobs take as long as one after the other.' },
        { at: 10, say: 'With the GIL, calculation in threads is not faster.' },
      ],
    },
    code: `import sys, threading, time

print(sys._is_gil_enabled())      # True

def wait():
    time.sleep(0.2)               # gives the GIL back

start = time.perf_counter()
ts = [threading.Thread(target=wait) for _ in range(5)]
[t.start() for t in ts]; [t.join() for t in ts]
print(time.perf_counter() - start < 0.5)    # True`, lang: 'python',
    trap: 'The GIL does not make your code thread-safe. A thread can lose the lock in the middle of your work, so shared data still needs a Lock.',
    points: [['Only one thread runs Python code at a time', 'only the thread|only one thread|one thread|single.?thread|one at a time|a time|\\block\\b|mutex'], ['No help for heavy calculation', 'calculation|cpu|heavy|parallel|\\bcores?\\b|process'], ['It is given back while waiting', 'wait|network|i/o|releas|\\bio\\b|input|\\bfile|download|sleep']],
    src: 'https://docs.python.org/3/glossary.html#term-global-interpreter-lock',
  },
  {
    id: 'py-threads-processes-async', level: 2,
    q: 'When do you use threads, processes or asyncio?',
    a: 'It depends on what the program waits for. For network and files I use asyncio when the libraries support it, because it handles thousands of connections in one thread. With blocking libraries I use threads. For heavy calculation I use processes, because each one has its own GIL and its own CPU core.',
    pic: {
      kind: 'time', end: 8,
      rows: [
        { name: 'Waiting, one by one', bars: [[0, 2, 'A', 'bad'], [2, 4, 'B', 'bad'], [4, 6, 'C', 'bad'], [6, 8, 'D', 'bad']] },
        { name: 'Waiting, asyncio', bars: [[0, 2, 'A B C D', 'good']] },
        { name: 'Waiting, threads', bars: [[0, 2, 'A B C D', 'good']] },
        { name: 'Calculating, threads', bars: [[0, 8, 'A B C D share one GIL', 'bad']] },
        { name: 'Calculating, processes', bars: [[0, 2, 'A B C D', 'good']] },
      ],
      steps: [
        { at: 2, say: 'Four jobs that wait: asyncio and threads finish together.' },
        { at: 5, say: 'One by one is slow. So is calculating in threads.' },
        { at: 8, say: 'Waiting: asyncio or threads. Calculating: processes.' },
      ],
    },
    code: `from concurrent.futures import ProcessPoolExecutor
from concurrent.futures import ThreadPoolExecutor
import time

def wait(n):
    time.sleep(0.2)
    return n * 2

with ThreadPoolExecutor(4) as pool:      # waiting
    print(list(pool.map(wait, [1, 2])))  # [2, 4]

# calculating: the same code with ProcessPoolExecutor(4),
# under if __name__ == "__main__":`, lang: 'python',
    trap: 'Processes do not share memory. Data is copied between them, so many small jobs can be slower than no processes at all.',
    points: [['asyncio for network and files', 'asyncio|\\basync|i/?o'], ['Threads for blocking libraries', 'thread'], ['Processes for heavy calculation', 'calculation.*process|cpu.*process|process\\w*.{0,60}(cpu|heavy|calculat|core|comput)|(cpu|heavy|comput|core)\\S*.{0,60}process']],
    src: 'https://docs.python.org/3/library/concurrent.futures.html',
  },
  {
    id: 'py-asyncio', level: 2,
    q: 'How does asyncio run many things in one thread?',
    a: 'It has an event loop in one thread. When a task reaches await and has to wait, it gives control back to the loop, and the loop runs another task. When the wait is over, the task continues. So the tasks take turns; they never run at the same moment.',
    pic: {
      kind: 'lanes', lanes: ['Running (only one)', 'Waiting', 'Done'],
      code: 'async def job(name, s):\n    await asyncio.sleep(s)\n    print(name)\n\nasync def main():\n    async with asyncio.TaskGroup() as tg:\n        tg.create_task(job("A", 2))\n        tg.create_task(job("B", 1))\n\nasyncio.run(main())',
      steps: [
        { line: [7, 8], put: [['main'], ['A', 'B'], []], say: 'main makes two tasks. They have not started yet.' },
        { line: 2, put: [['A'], ['B', 'main'], []], say: 'main waits, so the loop starts A.' },
        { line: 2, put: [['B'], ['main', 'A, 2 seconds'], []], say: 'A reaches await. The loop starts B at once.' },
        { line: 2, put: [[], ['main', 'A, 2 seconds', 'B, 1 second'], []], say: 'Both wait. The thread is free for other work.' },
        { line: 3, put: [[], ['main', 'A, 2 seconds'], ['+B after 1 second']], say: 'B is ready first and finishes first.' },
        { line: 3, put: [['1 task at a time'], ['the others, at await'], ['+B after 1 second', '+A after 2 seconds']], say: 'One runs, the others wait. 2 seconds in total, not 3.' },
      ],
    },
    code: `import asyncio

async def job(name, s):
    await asyncio.sleep(s)
    print(name)

async def main():
    async with asyncio.TaskGroup() as tg:
        tg.create_task(job("A", 0.2))
        tg.create_task(job("B", 0.1))

asyncio.run(main())     # B, then A`, lang: 'python',
    trap: 'time.sleep() or a heavy loop without await blocks every task. Use asyncio.sleep(), or asyncio.to_thread() for blocking code.',
    points: [['An event loop in one thread', 'event loop|one thread|single thread|\\bloop\\b'], ['await gives control back', 'await.*(control|back|loop)|await.{0,70}(paus|wait|give|let|releas|other|switch|stop|suspend|yield)|cooperativ'], ['Another task runs meanwhile', 'another task|take turns|(runs?|start|to) another|other (tasks?|coroutine|work|code)|meanwhile|while (one|it|that|the)|switch|concurren|many tasks']],
    src: 'https://docs.python.org/3/library/asyncio-task.html',
  },
  {
    id: 'py-async-together', level: 2,
    q: 'You have two async calls. How do you run them at the same time?',
    a: 'Two awaits, one below the other, run one after the other. To run them together, I start both as tasks in an asyncio.TaskGroup, or use asyncio.gather. Then the total time is the time of the slowest call, not the sum.',
    pic: {
      kind: 'time', end: 7,
      rows: [
        { name: 'await, then await', bars: [[0, 3, 'user', 'now'], [3, 7, 'orders', 'bad']] },
        { name: 'TaskGroup', bars: [[0, 3, 'user', 'good'], [0, 4, 'orders', 'good']] },
      ],
      marks: [[4, 'Together: done', 'good']],
      steps: [
        { at: 3, say: 'Above, orders has not even started.' },
        { at: 4, say: 'Together: finished after the slowest call.' },
        { at: 7, say: 'One by one: 3 + 4 = 7. Together: only 4.' },
      ],
    },
    code: `import asyncio

async def get(what, s):
    await asyncio.sleep(s)
    return what

async def main():
    async with asyncio.TaskGroup() as tg:
        user = tg.create_task(get("user", 0.1))
        orders = tg.create_task(get("orders", 0.2))
    print(user.result(), orders.result())

asyncio.run(main())     # user orders`, lang: 'python',
    trap: 'Calling an async function without await runs nothing. You only get a coroutine object and a warning.',
    points: [['Two awaits run one after the other', 'one after the other|sequential|wait for (the first|each)|not the sum|sum of both|first.*then|await(ing)? (them |each )?(separately|sequentially|one)|instead of'], ['TaskGroup or gather runs them together', 'taskgroup|gather|create_task|together|concurrent'], ['Total time is the slowest call', 'slowest|slower|long(est|er)|total time|max']],
    src: 'https://docs.python.org/3/library/asyncio-task.html#task-groups',
  },
  {
    id: 'py-pytest', level: 2,
    q: 'How do you test with pytest? What is a fixture?',
    a: 'I write functions that start with test_ and check the result with assert. A fixture prepares something that a test needs, for example a database. The test asks for it by name. Code after yield in the fixture cleans up, also when the test fails.',
    pic: {
      kind: 'lanes', lanes: ['Fixture db', 'Test', 'Result'],
      code: '@pytest.fixture\ndef db():\n    conn = connect()\n    yield conn\n    conn.close()\n\ndef test_add(db):\n    db.add("pen")\n    assert db.count() == 1',
      steps: [
        { line: 7, put: [[], ['test_add needs db'], []], say: 'The test has a parameter db. pytest looks for this fixture.' },
        { line: [3, 4], put: [['1. connect'], ['test_add gets conn'], []], say: 'The fixture runs up to yield and gives the connection.' },
        { line: [8, 9], put: [['1. connect'], ['2. add, then assert'], ['+passed']], say: 'The test runs with the prepared database.' },
        { line: 5, put: [['1. connect', '+3. close'], ['2. add, then assert'], ['+passed']], say: 'Prepare, test, clean up. The cleaning always runs.' },
      ],
    },
    code: `import pytest

def discount(price, percent):
    if percent > 100:
        raise ValueError("too much")
    return price - price * percent / 100

@pytest.mark.parametrize("p, want", [(0, 200), (50, 100)])
def test_discount(p, want):
    assert discount(200, p) == want

def test_too_much():
    with pytest.raises(ValueError):
        discount(200, 101)`, lang: 'python',
    trap: 'Each test must work alone. If test B needs test A to run first, the tests break when the order changes.',
    points: [['Functions with test_ and assert', 'assert|test_|expect|function'], ['A fixture prepares what a test needs', 'fixture|setup|prepar|reus|inject'], ['Cleaning after yield', 'clean|yield|teardown|\\bclos|delete|remov|\\bscope']],
    src: 'https://docs.pytest.org/en/stable/how-to/fixtures.html',
  },
  {
    id: 'py-security', level: 2,
    q: 'Which security mistakes are common in Python code?',
    a: 'The biggest is SQL injection: building a query with an f-string from user input. I always pass values as parameters. Others are pickle or eval on data from outside, shell=True with user text, random for tokens, and secret keys in the code.',
    pic: {
      kind: 'compare', heads: ['Unsafe', 'Safe'],
      rows: [
        ['SQL', 'f-string', 'parameters'],
        ['Data from outside', 'pickle, eval', 'json, Pydantic'],
        ['Run a command', 'shell=True', 'a list of words'],
        ['Token or code', 'random', 'secrets'],
        ['Password', 'plain text, md5', 'Argon2 hash'],
        ['Secret key', 'in the code', 'environment variable'],
      ],
      say: ['With an f-string, user text can become a command.', 'pickle and eval can run any code.', 'A list keeps user text as plain text.', 'random can be guessed. secrets cannot.', 'A slow hash protects stolen passwords.', 'Everyone who sees the code sees the key.'],
    },
    code: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("create table users(name)")
db.execute("insert into users values ('ram'), ('sita')")

name = "x' OR '1'='1"      # typed by an attacker

bad = f"select * from users where name = '{name}'"
print(len(db.execute(bad).fetchall()))       # 2: all users!

good = "select * from users where name = ?"
print(len(db.execute(good, [name]).fetchall()))   # 0`, lang: 'python',
    trap: 'Do not try to clean SQL text yourself. Parameters or an ORM do it correctly.',
    points: [['SQL injection: use parameters', 'sql|parameter|inject|placeholder|prepared'], ['No pickle or eval on outside data', 'pickle|eval|\\bexec\\b|untrust|deserial|yaml'], ['No secrets in the code', 'secret|key|password|\\benv|hard.?cod|credential']],
    src: 'https://docs.python.org/3/library/security_warnings.html',
  },
  {
    id: 'py-whats-new', level: 2,
    q: 'What is new in the last Python versions?',
    a: 'Python 3.14 made the free-threaded build official, added t-strings, and type annotations are now read only when needed. Python 3.15, from October 2026, added lazy imports for a faster start, a frozendict type, unpacking in comprehensions, and UTF-8 as the default for files.',
    pic: {
      kind: 'lanes', lanes: ['3.13', '3.14', '3.15 (newest)'],
      steps: [
        { put: [['no GIL: only a test', 'better Python shell'], [], []], say: '3.13: the first test build without the GIL.' },
        { put: [['no GIL: only a test', 'better Python shell'], ['+no GIL: official', '+t"Hi {name}"', '+lazy annotations'], []], say: '3.14: the build without the GIL is official, but still optional.' },
        { put: [['no GIL: only a test', 'better Python shell'], ['+no GIL: official', '+t"Hi {name}"', '+lazy annotations'], ['+lazy import json', '+frozendict(a=1)', '+[*x for x in lists]', '+UTF-8 for all files']], say: '3.15: lazy imports, frozendict and UTF-8 by default.' },
      ],
    },
    code: `# Python 3.15 or newer
lazy import json                # loaded at first use

config = frozendict(debug=True) # a dict that cannot change

lists = [[1, 2], [3]]
print([*x for x in lists])      # [1, 2, 3]`, lang: 'python',
    trap: 'New versions come every October. Check that your packages support a version before you use it at work.',
    points: [['Free-threaded build is official since 3.14', 'free-threaded|gil|no.?gil|without the gil|thread'], ['Lazy imports in 3.15', 'lazy import|\\blazy\\b.{0,30}import|lazy'], ['frozendict or t-strings', 'frozendict|t-string|frozen ?dict|template string|t.?strings?']],
    src: 'https://docs.python.org/3/whatsnew/3.15.html',
  },

  // ---------- 3 hard ----------
  {
    id: 'py-mro', level: 3,
    q: 'A class has two parents with the same method. Which one is used?',
    a: 'Python follows the method resolution order, the MRO. It goes from the class itself to its parents, from left to right, and a shared grandparent comes only after all of its children. You can see the order with D.__mro__. super() also follows this order.',
    pic: {
      kind: 'lanes', lanes: ['Order of the search', 'hi in this class?'],
      code: 'class A:       hi = "from A"\nclass B(A):    pass\nclass C(A):    hi = "from C"\nclass D(B, C): pass\n\nD().hi',
      steps: [
        { line: 4, put: [['1. D'], ['!D: no']], say: 'Python starts in D itself. Nothing there.' },
        { line: 2, put: [['1. D', '2. B'], ['!D: no', '!B: no']], say: 'Then the left parent, B. Nothing there.' },
        { line: 3, put: [['1. D', '2. B', '3. C'], ['!D: no', '!B: no', '+C: yes, "from C"']], say: 'Then C, not A: A waits until all its children were asked.' },
        { line: [3, 6], put: [['1. D', '2. B', '3. C', '4. A'], ['!D: no', '!B: no', '+C: yes, "from C"', 'A: not asked']], say: 'Order: D, B, C, A. The first match wins: "from C".' },
      ],
    },
    code: `class A:
    def hi(self): return ["A"]
class B(A):
    def hi(self): return ["B"] + super().hi()
class C(A):
    def hi(self): return ["C"] + super().hi()
class D(B, C):
    def hi(self): return ["D"] + super().hi()

print(D().hi())                         # ['D', 'B', 'C', 'A']
print([k.__name__ for k in D.__mro__][:4])
# ['D', 'B', 'C', 'A']`, lang: 'python',
    trap: 'super() means "the next class in the MRO", not "my parent". In the code above, super() in B calls C.',
    points: [['It is called the MRO', 'mro|method resolution|__mro__|\\bc3\\b|linear|resolution order'], ['The class first, then parents left to right', 'left to right|(listed |the )?first (parent|one|class|in)|listed first|itself|leftmost|before'], ['A shared grandparent comes last', 'grandparent|after all|last|diamond|\\bonce\\b|common|\\bbase\\b|order with'], ['super() follows it too', 'super|super|mro\\(\\)']],
    src: 'https://docs.python.org/3/howto/mro.html',
  },
  {
    id: 'py-decorator-arguments', level: 3,
    q: 'How do you write a decorator that takes arguments, such as @retry(3)?',
    a: 'You need three functions inside each other. The outer one takes the arguments, the middle one takes the function, and the inner one is the wrapper that runs at each call. @retry(3) first calls retry(3), and the result is the real decorator.',
    pic: {
      kind: 'nest', tree: 'retry(decorator(wrapper(your function)))',
      steps: [
        { now: ['retry'], say: '1. retry(3) runs first. It takes the number.' },
        { now: ['decorator'], say: '2. The result is a decorator. It takes your function.' },
        { now: ['wrapper'], say: '3. The wrapper gets the name of your function.' },
        { good: ['wrapper', 'your function'], say: 'At each call only the wrapper runs. It can call yours 3 times.' },
        { now: ['retry', 'decorator'], good: ['wrapper', 'your function'], say: 'Three levels: the arguments, the function, the call.' },
      ],
    },
    code: `from functools import wraps

def retry(times):                      # 1. the arguments
    def decorator(fn):                 # 2. the function
        @wraps(fn)
        def wrapper(*args, **kwargs):  # 3. each call
            for left in range(times - 1, -1, -1):
                try:
                    return fn(*args, **kwargs)
                except ConnectionError:
                    if left == 0:
                        raise
        return wrapper
    return decorator`, lang: 'python',
    trap: 'With this version @retry without brackets does not work: your function would be taken as the number.',
    points: [['Three functions inside each other', 'three|\\b3\\b|nested|level|extra layer|inside|one more'], ['The outer one takes the arguments', 'outer.*argument|outer|takes? the (argument|setting|param|number|config)|returns? (the|a) (real |actual )?decorator|factory'], ['The inner wrapper runs at each call', 'wrapper|inner|\\*args|innermost|each call']],
    src: 'https://docs.python.org/3/reference/compound_stmts.html#function-definitions',
  },
  {
    id: 'py-garbage-collection', level: 3,
    q: 'How does Python free memory? What about objects that point to each other?',
    a: 'Python counts how many references each object has. When the count is zero, the object is freed at once. Objects that point to each other never reach zero, so a second system, the garbage collector, runs from time to time, finds such cycles and frees them.',
    pic: {
      kind: 'lanes', lanes: ['Names', 'Objects', 'Freed'],
      code: 'a = [1]\nb = a\ndel a\ndel b\n\nx = []\nx.append(x)\ndel x\ngc.collect()',
      steps: [
        { line: [1, 2], put: [['a → list 1', 'b → list 1'], ['list 1, count 2'], []], say: 'Two names point to the list. Its count is 2.' },
        { line: 3, put: [['b → list 1'], ['list 1, count 1'], []], say: 'del removes one name, not the object.' },
        { line: 4, put: [[], [], ['+list 1: count 0']], say: 'Count 0: freed at once.' },
        { line: [6, 7], put: [['x → list 2'], ['list 2, count 2'], ['+list 1: count 0']], say: 'This list contains itself. That counts too.' },
        { line: 8, put: [[], ['!list 2, count 1'], ['+list 1: count 0']], say: 'No name is left, but the count is still 1. A cycle.' },
        { line: 9, put: [['a, b deleted', 'x deleted'], ['list 1 had count 0', 'list 2 was a cycle'], ['+list 1: at once', '+list 2: by the gc']], say: 'Count 0 is freed at once. The gc finds the cycles.' },
      ],
    },
    code: `import gc, weakref

class Node:
    pass

n = Node()
n.me = n                  # a cycle
seen = weakref.ref(n)     # watches, does not count

del n
print(seen() is None)     # False: still in memory
gc.collect()
print(seen() is None)     # True: freed now`, lang: 'python',
    trap: 'Most memory leaks in Python are not cycles. They are global lists, dicts and caches that only grow. tracemalloc shows where the memory was made.',
    points: [['It counts the references', 'count|referenc|counter'], ['Zero: freed at once', 'zero|\\b0\\b|no (more |other )?referenc|immediate|nobody|right away|drops?'], ['The garbage collector finds cycles', 'garbage collector|cycle|\\bgc\\b|circular|cyclic|garbage']],
    src: 'https://docs.python.org/3/library/gc.html',
  },
  {
    id: 'py-free-threaded', level: 3,
    q: 'Can Python run without the GIL today?',
    a: 'Yes, with a separate build called free-threaded Python. It started as a test in 3.13 and is officially supported since 3.14, but it is still optional; the normal build has the GIL. Threads then really use several cores, while a single thread is a little slower.',
    pic: {
      kind: 'compare', heads: ['Normal build', 'Free-threaded build'],
      rows: [
        ['Has the GIL', 'yes', 'no'],
        ['Threads calculate together', 'no', 'yes'],
        ['Speed of one thread', 'full', '1 to 8% slower'],
        ['Used by default', 'yes', 'no'],
        ['Officially supported', 'yes', 'since 3.14'],
      ],
      say: ['Two builds of the same Python.', 'Without the GIL, threads use all cores.', 'The price: one thread alone is a little slower.', 'You must choose it, for example python3.14t.', 'It was only a test in 3.13. Now it is supported.'],
    },
    code: `import sys, sysconfig

# can this build run without the GIL?
print(sysconfig.get_config_var("Py_GIL_DISABLED"))

# is the GIL on right now?
print(sys._is_gil_enabled())

# try it:  uv run --python 3.15t app.py`, lang: 'python',
    trap: 'If you import a C package that is not ready for it, Python turns the GIL on again and shows a warning.',
    points: [['A separate, optional build', 'separate|optional|special|different (build|version)|not (the )?default|\\bbuild\\b|python3\\.\\d+t|opt.?in'], ['Officially supported since 3.14', '3\\.14|3\\.1[345]|official'], ['Threads use several cores', 'cores|parallel|multi.?core|truly|real(ly)?|\\bcpu'], ['One thread is a little slower', 'slower|\\bslow|overhead|\\bcost|penalty|not (still )?(be )?ready|compatib|extension']],
    src: 'https://docs.python.org/3/howto/free-threading-python.html',
  },
  {
    id: 'py-race', level: 3,
    q: 'What is a race condition? How do you prevent it?',
    a: 'Two threads read the same value, both change it, and both write it back. One change is lost. It happens because "read, add, write" is not one single step, also with the GIL. I protect this part with a threading.Lock, so only one thread is inside at a time.',
    pic: {
      kind: 'lanes', lanes: ['Thread 1', 'count', 'Thread 2'],
      code: 'count += 1     # read, add, write\n\nwith lock:\n    count += 1',
      steps: [
        { line: 1, put: [['T1 reads 5'], ['count is 5'], []], say: 'Thread 1 reads 5.' },
        { line: 1, put: [['T1 reads 5'], ['count is 5'], ['T2 reads 5']], say: 'Before it writes, thread 2 also reads 5.' },
        { line: 1, put: [['T1 reads 5', 'T1 writes 6'], ['!count is 6'], ['T2 reads 5', '!T2 writes 6 too']], say: 'Both write 6. It should be 7. One change is lost.' },
        { line: [3, 4], put: [['T1: 5 → 6'], ['+lock: T1 is inside'], ['T2 waits']], say: 'With a lock, thread 2 waits outside.' },
        { line: [3, 4], put: [['!no lock: 5 → 6', '+with lock: 5 → 6'], ['!6: one is lost', '+7: right'], ['!also 5 → 6', '+then 6 → 7']], say: 'No lock: one change is lost. With a lock: one after the other.' },
      ],
    },
    code: `import threading

count = 0
lock = threading.Lock()

def work():
    global count
    for _ in range(10_000):
        with lock:            # one thread at a time
            count += 1

ts = [threading.Thread(target=work) for _ in range(4)]
[t.start() for t in ts]; [t.join() for t in ts]
print(count)                  # 40000`, lang: 'python',
    trap: 'Two locks taken in different order can wait for each other forever. This is a deadlock. Take locks always in the same order. In async code use asyncio.Lock, never threading.Lock.',
    points: [['Two threads change the same value', 'two threads|(two|multiple|several|more).{0,30}(thread|task|process)|same (value|data|variable|state)'], ['One change is lost', 'lost|wrong|overwrit|incorrect|unexpect|unpredict|depends? on (the )?timing|timing|corrupt|inconsist'], ['A Lock prevents it', 'lock|mutex|\\bqueue|semaphore|atomic|synchron|transaction']],
    src: 'https://docs.python.org/3/library/threading.html#lock-objects',
  },
  {
    id: 'py-async-error', level: 3,
    q: 'Three async tasks run together and one fails. What happens to the others?',
    a: 'In a TaskGroup the other tasks are cancelled, the group waits for them to end, and then raises an ExceptionGroup, which I catch with except*. With asyncio.gather the first error is raised at once, but the other tasks continue to run in the background.',
    pic: {
      kind: 'time', end: 9,
      rows: [
        { name: 'TaskGroup: A', bars: [[0, 3, 'fails', 'bad']] },
        { name: 'TaskGroup: B', bars: [[0, 3, 'works', 'now'], [3, 4, 'stop', 'good']] },
        { name: 'gather: A', bars: [[0, 3, 'fails', 'bad']] },
        { name: 'gather: B', bars: [[0, 3, 'works', 'now'], [3, 9, 'still runs, nobody waits', 'bad']] },
      ],
      marks: [[3, 'A fails', 'bad']],
      steps: [
        { at: 3, say: 'Task A fails in both cases.' },
        { at: 4, say: 'The TaskGroup cancels B and waits until it has stopped.' },
        { at: 9, say: 'TaskGroup stops the others. gather lets them run on.' },
      ],
    },
    code: `import asyncio

async def fail():
    raise ValueError("no")

async def main():
    try:
        async with asyncio.TaskGroup() as tg:
            tg.create_task(fail())
            tg.create_task(asyncio.sleep(60))
    except* ValueError as group:
        print(len(group.exceptions))    # 1

asyncio.run(main())    # ends at once, not after 60 s`, lang: 'python',
    trap: 'Never catch CancelledError and ignore it. Then the task cannot be stopped. Clean up in finally instead.',
    points: [['TaskGroup cancels the others', 'cancel|stops? the (other|rest)|task ?group'], ['It raises an ExceptionGroup', 'exceptiongroup|except\\*|\\bgroup|raise'], ['gather lets the others run on', 'gather.*(continue|run)|gather.{0,120}(other|keep|still|not (cancel|stop)|finish|return_exceptions)|return_exceptions']],
    src: 'https://docs.python.org/3/library/asyncio-task.html#task-groups',
  },
  {
    id: 'py-new', level: 3,
    q: 'What is the difference between __new__ and __init__? How do you write a singleton?',
    a: '__new__ creates the object and returns it. After that, __init__ fills it with values. For a singleton, a class with only one object, __new__ keeps the first object and always returns it. In Python a module with a variable is usually simpler.',
    pic: {
      kind: 'lanes', lanes: ['Names', 'What runs', 'Objects in memory'],
      code: 'class Config:\n    one = None\n    def __new__(cls):\n        if cls.one is None:\n            cls.one = super().__new__(cls)\n        return cls.one\n\na = Config()\nb = Config()',
      steps: [
        { line: [8, 3], put: [[], ['1. __new__'], []], say: 'Config() first calls __new__, not __init__.' },
        { line: [4, 5], put: [[], ['1. __new__ makes it'], ['+object 1']], say: 'There is no object yet, so __new__ creates one.' },
        { line: [6, 8], put: [['a → object 1'], ['1. __new__ makes it', '2. __init__ fills it'], ['+object 1']], say: '__new__ returns the object. Then __init__ would fill it.' },
        { line: [9, 4, 6], put: [['a → object 1', 'b → object 1'], ['1. __new__ makes it', '2. __init__ fills it', '+b: gives the old one'], ['+object 1, the only one']], say: '__new__ makes, __init__ fills. Same object again: a singleton.' },
      ],
    },
    code: `class Config:
    one = None
    def __new__(cls):
        if cls.one is None:
            cls.one = super().__new__(cls)
        return cls.one

a = Config()
b = Config()
print(a is b)        # True`, lang: 'python',
    trap: '__init__ still runs at every call, also for a singleton. If it sets values, it sets them again.',
    points: [['__new__ creates the object', '__new__ creates|creat|memory|\\bmakes?\\b|allocat|returns?'], ['__init__ fills it', '__init__|initiali|sets? up|attribut|then'], ['Singleton: always the same object', 'only one|always returns|one (object|instance)|single (object|instance)|same (object|instance)|first instance|already (exist|creat)|cached|return it every']],
    src: 'https://docs.python.org/3/reference/datamodel.html#object.__new__',
  },
  {
    id: 'py-metaclass', level: 3,
    q: 'What is a metaclass?',
    a: 'In Python a class is also an object, so something must make it. That is the metaclass; normally it is type. An object is made by its class, and a class is made by its metaclass. With an own metaclass you can change or check classes when they are created.',
    pic: {
      kind: 'tree', tree: 'type(class Dog(rex,bella),class Cat(tom))',
      steps: [
        { now: ['rex', 'bella', 'tom'], say: 'These are objects.' },
        { now: ['class Dog', 'class Cat'], tag: { rex: 'type(rex) is Dog' }, say: 'A class makes objects.' },
        { good: ['type'], tag: { 'class Dog': 'type(Dog) is type' }, say: 'But who makes the class? type does.' },
        { good: ['type'], now: ['class Dog', 'class Cat'], tag: { type: 'metaclass', 'class Dog': 'made by type', rex: 'made by Dog' }, say: 'Metaclass makes class. Class makes object.' },
      ],
    },
    code: `class Plugin:
    found = []
    def __init_subclass__(cls):     # simpler than a metaclass
        Plugin.found.append(cls.__name__)

class Pdf(Plugin): pass
class Excel(Plugin): pass

print(Plugin.found)             # ['Pdf', 'Excel']
print(type(Pdf), type(Pdf()) is Pdf)   # <class 'type'> True`, lang: 'python',
    trap: 'You almost never need your own metaclass. __init_subclass__ or a class decorator is simpler. Libraries such as Pydantic and SQLAlchemy use metaclasses.',
    points: [['A class is an object too', 'class is also an object|class is an object|class.{0,20}object|class of (a )?class|everything is'], ['The metaclass makes the class', 'metaclass|creat|control|class factory'], ['Normally it is type', '\\btype\\b|type\\(']],
    src: 'https://docs.python.org/3/reference/datamodel.html#metaclasses',
  },
  {
    id: 'py-slots', level: 3,
    q: 'What does __slots__ do?',
    a: 'A normal object keeps its attributes in a dict, which needs memory. With __slots__ you list the attributes in advance, and Python stores them without this dict. The object is smaller, but you cannot add other attributes later. It is useful when you have very many objects.',
    pic: {
      kind: 'compare', heads: ['Normal class', 'With __slots__'],
      rows: [
        ['Has a __dict__', 'yes', 'no'],
        ['Memory: 2 values', 'about 96 bytes', 'about 56 bytes'],
        ['Add new attributes later', 'yes', 'no'],
        ['Good for', 'almost everything', 'very many objects'],
      ],
      say: ['Normally the attributes live in a dict.', 'Without the dict, each object is smaller.', 'A wrong name is an error at once.', 'Use it only when memory is a real problem.'],
    },
    code: `class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(1, 2)
try:
    p.z = 3
except AttributeError:
    print("no place for z")   # no place for z`, lang: 'python',
    trap: 'If the parent class has no __slots__, the objects still have a __dict__ and you save almost nothing.',
    points: [['No dict in each object', 'dict|__dict__|\\bfixed|fixes|only (these|the|those|certain)|restrict'], ['Less memory', 'smaller|memory|\\bram\\b|\\blight|\\bsave|many (small )?(object|instance)|\\bless\\b'], ['No new attributes later', 'cannot add|cannot|no (new|other|extra|more|arbitrary|dynamic)|not (add|allow)|which attributes|dynamic|restrict|fixed']],
    src: 'https://docs.python.org/3/reference/datamodel.html#slots',
  },
  {
    id: 'py-protocol', level: 3,
    q: 'What is duck typing? What is the difference between an ABC and a Protocol?',
    a: 'Duck typing means: only the methods of an object matter, not its class. An ABC is a parent class with methods that every child must write; without them you cannot make an object. A Protocol only describes the methods. A class fits it without inheritance, and the type checker checks it.',
    pic: {
      kind: 'compare', heads: ['ABC', 'Protocol'],
      rows: [
        ['Must inherit from it', 'yes', 'no'],
        ['What counts', 'the parent class', 'the methods'],
        ['Checked by', 'Python, creating objects', 'the type checker'],
        ['Good for', 'your own family', 'classes of others'],
      ],
      say: ['A Protocol needs no parent class.', 'Protocol is duck typing with type hints.', 'An ABC stops you when the program runs.', 'With a Protocol, also foreign classes fit.'],
    },
    code: `from typing import Protocol

class CanSend(Protocol):
    def send(self, text: str) -> str: ...

class Sms:                       # no parent class
    def send(self, text: str) -> str:
        return f"sms: {text}"

def notify(channel: CanSend) -> str:
    return channel.send("hi")

print(notify(Sms()))             # sms: hi`, lang: 'python',
    trap: 'isinstance() works with a Protocol only with @runtime_checkable, and then it checks only that the method names exist.',
    points: [['Duck typing: only the methods matter', 'only the methods|quack|behav|what (an object|it) can|not (its|the|their) (class|type)|has the (right|needed|method)|walks'], ['ABC: a parent class with required methods', 'abc.*parent|must write|abstract|inherit|subclass|\\bnominal|must implement'], ['Protocol: no inheritance needed', 'without inherit|protocol|without|not (need|have|inherit)|structur|matching methods|static']],
    src: 'https://docs.python.org/3/library/typing.html#typing.Protocol',
  },
  {
    id: 'py-mock', level: 3,
    q: 'You mock a function, but the test still calls the real one. Why?',
    a: 'Because the wrong name was replaced. "from rates import get_rate" makes a second name in my module. patch must replace the name where it is used, not where it is defined: so patch("shop.get_rate"), not patch("rates.get_rate").',
    pic: {
      kind: 'lanes', lanes: ['You replace', 'Name in shop.py', 'The test calls'],
      code: '# shop.py\nfrom rates import get_rate\n\n# test: wrong, then right\npatch("rates.get_rate")\npatch("shop.get_rate")',
      steps: [
        { line: 2, put: [['nothing yet'], ['get_rate → real'], []], say: 'The import makes a second name in shop.py.' },
        { line: 5, put: [['rates.get_rate'], ['!still → real'], ['!the real function']], say: 'You replaced the name in rates. shop still has the real one.' },
        { line: 6, put: [['rates.get_rate', 'shop.get_rate'], ['!still → real', '+now → fake'], ['!the real function', '+the fake']], say: 'Replace the name in the module that uses it.' },
      ],
    },
    code: `from unittest.mock import Mock, patch

send = Mock(return_value="ok")
print(send("hi"))                  # ok
send.assert_called_once_with("hi")

# in a real test:
# with patch("shop.get_rate", return_value=2) as fake:
#     assert shop.price(5) == 10
#     fake.assert_called_once()`, lang: 'python',
    trap: 'Too many mocks test only the mocks. Mock what is outside your program: network, time, payment. Use autospec=True to catch wrong arguments.',
    points: [['The import makes a second name', 'second name|import|from .{0,20}import|\\bcopy|own (name|reference)|already|reference|binding|bound'], ['Patch where it is used', 'where it is used|where.{0,30}(used|import|call|look)|under test|module that (use|import)|uses it'], ['Not where it is defined', 'defined|original|not (where|the)|defin|wrong (path|place|module)|source']],
    src: 'https://docs.python.org/3/library/unittest.mock.html#where-to-patch',
  },
  {
    id: 'py-slow-program', level: 3,
    q: 'A Python program is too slow. What do you do?',
    a: 'First I measure with a profiler; I do not guess. Usually one place needs most of the time. Then I fix this place: a better data structure, fewer database queries, a cache, or a library such as NumPy. Then I measure again.',
    pic: {
      kind: 'flow', loop: true,
      boxes: [['Measure', 'with a profiler'], ['Find the slow place', 'often one function'], ['Fix only this', 'set, cache, fewer queries'], ['Measure again', 'is it really faster?']],
      steps: [
        { at: 0, say: 'Do not guess. A profiler shows where the time goes.' },
        { at: 1, tone: 'bad', say: 'Most of the time is often in one place.' },
        { at: 2, say: 'Change only this place: algorithm first, then cache.' },
        { at: [0, 1, 2, 3], tone: 'good', say: 'Measure, find, fix, measure again. Stop when fast enough.' },
      ],
    },
    code: `# which function needs the time?
python3 -m cProfile -s cumtime app.py

# which of two lines is faster?
python3 -m timeit -s "a = list(range(9999))" "9998 in a"
python3 -m timeit -s "a = set(range(9999))" "9998 in a"

# Python 3.15: watch a program that is already running
python3 -m profiling.sampling attach 1234`, lang: 'bash',
    trap: 'More threads do not help heavy calculation in the normal build, because of the GIL. Use processes, NumPy or a queue with workers.',
    points: [['Measure first with a profiler', 'measure|profil|cprofile|py-spy|find the slow|bottleneck'], ['Fix the one slow place', 'one place|this place|slow(est)? (part|function|place|line)|that (part|function)|bottleneck|hot ?spot|hot path'], ['Better data structure, cache, fewer queries', 'data structure|cache|quer|algorithm|numpy|async|vectori|generator|parallel|library'], ['Measure again', 'measure again|again|compare|verify|benchmark']],
    src: 'https://docs.python.org/3/library/profile.html',
  },
];
