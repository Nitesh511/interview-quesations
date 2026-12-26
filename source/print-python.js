// What does it print? Python. The checker runs every item with python3.
module.exports = [
  {
    id: 'pp-same-list', level: 1, topic: 'python',
    code: `a = [1, 2]
b = a
b.append(3)
print(a)`,
    choices: ['[1, 2]', '[1, 2, 3]', '[3]', 'an error'], answer: 1,
    why: 'b = a makes no copy. a and b are two names for the same list, so a sees the new item too.',
    pic: {
      kind: 'lanes', lanes: ['Names', 'Lists in memory'], code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)',
      steps: [
        { line: 1, put: [['a → list 1'], ['list 1: [1, 2]']], say: 'One list with one name.' },
        { line: 2, put: [['a → list 1', 'b → list 1'], ['list 1: [1, 2]']], say: 'b is a second name. There is no second list.' },
        { line: [3, 4], put: [['a → list 1', 'b → list 1'], ['+list 1: [1, 2, 3]']], say: 'The one list changes. a shows [1, 2, 3].' },
      ],
    },
  },
  {
    id: 'pp-slice', level: 1, topic: 'python',
    code: `s = "nepal"
print(s[1:3])
print(s[-1])
print(s[::-1])`,
    choices: ['epa l lapen', 'ne l lapen', 'ep n lapen', 'ep l lapen'], answer: 3,
    why: 'Counting starts at 0, and the stop position is not included: s[1:3] is place 1 and 2. -1 is the last letter. A step of -1 goes backwards.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'It takes', 'You get'], code: 's = "nepal"\n#    01234',
      steps: [
        { line: [1, 2], put: [['s[1:3]'], ['place 1 and 2'], ['+ep']], say: 'Place 3 is not included.' },
        { line: [1, 2], put: [['s[1:3]', 's[-1]'], ['place 1 and 2', 'the last one'], ['+ep', '+l']], say: '-1 counts from the end.' },
        { line: [1, 2], put: [['s[1:3]', 's[-1]', 's[::-1]'], ['place 1 and 2', 'the last one', 'all, backwards'], ['+ep', '+l', '+lapen']], say: 'Step -1 turns the text around.' },
      ],
    },
  },
  {
    id: 'pp-division', level: 1, topic: 'python',
    code: `print(7 / 2)
print(7 // 2)
print(-7 // 2)
print(7 % 2)`,
    choices: ['3.5 3 -4 1', '3.5 3 -3 1', '3 3 -4 1', '3.5 3.5 -3 1'], answer: 0,
    why: '/ always gives a float. // rounds down to the smaller number, also below zero: -3.5 becomes -4, not -3. % gives the rest.',
    pic: {
      kind: 'lanes', lanes: ['You write', 'Rule', 'Result'],
      steps: [
        { put: [['7 / 2'], ['always a float'], ['+3.5']], say: 'One slash: the exact result.' },
        { put: [['7 / 2', '7 // 2'], ['always a float', 'rounds down'], ['+3.5', '+3']], say: 'Two slashes: rounded down.' },
        { put: [['7 / 2', '7 // 2', '-7 // 2'], ['always a float', 'rounds down', 'down from -3.5'], ['+3.5', '+3', '+-4']], say: 'Down means to the smaller number. That is -4.' },
        { put: [['7 / 2', '7 // 2', '-7 // 2', '7 % 2'], ['always a float', 'rounds down', 'down from -3.5', 'the rest'], ['+3.5', '+3', '+-4', '+1']], say: '// goes down, never to zero. % is the rest.' },
      ],
    },
  },
  {
    id: 'pp-float', level: 1, topic: 'python',
    code: `print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)`,
    choices: ['True True', 'False False', 'False True', 'True False'], answer: 2,
    why: 'A float is stored in base 2, and 0.1 has no exact form there. The sum is 0.30000000000000004. Round it, or use math.isclose. For money use Decimal or whole paisa.',
  },
  {
    id: 'pp-truthy', level: 1, topic: 'python',
    code: `print(0 or "empty")
print("ram" and 5)
print([] or {} or "last")
print(bool("False"))`,
    choices: ['True True True False', 'empty ram last False', '0 5 [] True', 'empty 5 last True'], answer: 3,
    why: '"or" gives the first value that counts as true, or the last one. "and" gives the first false value, or the last one. 0, "", None and empty lists count as false. "False" is text that is not empty, so it is true.',
    pic: {
      kind: 'lanes', lanes: ['Counts as false', 'Counts as true'],
      steps: [
        { put: [['0', 'None'], []], say: 'Zero and None count as false.' },
        { put: [['0', 'None', '"" empty text', '[ ] empty list'], []], say: 'Everything that is empty too.' },
        { put: [['0', 'None', '"" empty text', '[ ] empty list'], ['+5', '+"ram"', '+"False" is text', '+[0] has one item']], say: 'All other values are true. Also the text "False".' },
      ],
    },
  },
  {
    id: 'pp-tuple-comma', level: 1, topic: 'python',
    code: `a = (5)
b = (5,)
print(type(a).__name__)
print(type(b).__name__)`,
    choices: ['int tuple', 'tuple tuple', 'int int', 'tuple int'], answer: 0,
    why: 'The comma makes the tuple, not the brackets. (5) is only the number 5 in brackets. A tuple with one item needs a comma: (5,).',
  },
  {
    id: 'pp-default-list', level: 2, topic: 'python',
    code: `def add(x, items=[]):
    items.append(x)
    return items

print(add(1))
print(add(2))
print(add(3, []))`,
    choices: ['[1] [2] [3]', '[1] [1, 2] [1, 2, 3]', '[1] [1, 2] [3]', '[1] [2] [2, 3]'], answer: 2,
    why: 'The default list is made one time, when Python reads def. The first two calls share it. The third call brings its own list.',
    pic: {
      kind: 'lanes', lanes: ['Call', 'The one default list', 'Prints'], code: 'def add(x, items=[]):\n    items.append(x)\n    return items\n\nadd(1)\nadd(2)\nadd(3, [])',
      steps: [
        { line: 1, put: [[], ['items: []'], []], say: 'One default list is made here, one time.' },
        { line: 5, put: [['add(1)'], ['items: [1]'], ['+prints [1]']], say: 'The first call puts 1 into it.' },
        { line: 6, put: [['add(1)', 'add(2)'], ['!items: [1, 2]'], ['+prints [1]', '!prints [1, 2]']], say: 'The second call uses the same list.' },
        { line: 7, put: [['add(1)', 'add(2)', 'add(3, [])'], ['!items: [1, 2]'], ['+prints [1]', '!prints [1, 2]', '+prints [3]']], say: 'The third call has its own new list.' },
      ],
    },
  },
  {
    id: 'pp-late-binding', level: 2, topic: 'python',
    code: `fs = [lambda: i for i in range(3)]
print([f() for f in fs])

gs = [lambda i=i: i for i in range(3)]
print([g() for g in gs])`,
    choices: ['[2, 2, 2] [0, 1, 2]', '[0, 1, 2] [0, 1, 2]', '[2, 2, 2] [2, 2, 2]', '[0, 0, 0] [0, 1, 2]'], answer: 0,
    why: 'A lambda keeps the variable i, not its value. When you call it, the loop is over and i is 2. With i=i each lambda saves the value at the time it is made.',
    pic: {
      kind: 'lanes', lanes: ['Functions', 'What they keep', 'Result'],
      steps: [
        { put: [['f0', 'f1', 'f2'], ['the variable i, now 0'], []], say: 'Three functions are made. All keep the same variable i.' },
        { put: [['f0', 'f1', 'f2'], ['the variable i, now 2'], []], say: 'The loop goes on. At the end i is 2.' },
        { put: [['f0', 'f1', 'f2'], ['the variable i, now 2'], ['!f: 2, 2, 2']], say: 'Only now you call them. All read 2.' },
        { put: [['f0', 'f1', 'f2', 'g0, g1, g2'], ['the variable i, now 2', 'own values 0, 1, 2'], ['!f: 2, 2, 2', '+g: 0, 1, 2']], say: 'i=i saves the value at once, one for each function.' },
      ],
    },
  },
  {
    id: 'pp-dict-keys', level: 2, topic: 'python',
    code: `d = {1: "a", True: "b", 1.0: "c"}
print(len(d))
print(d)`,
    choices: ["3 {1: 'a', True: 'b', 1.0: 'c'}", "1 {1.0: 'c'}", "2 {1: 'b', 1.0: 'c'}", "1 {1: 'c'}"], answer: 3,
    why: '1, True and 1.0 are equal and have the same hash, so for a dict they are the same key. The first key stays, and the last value wins.',
    pic: {
      kind: 'lanes', lanes: ['Key', 'Same hash as 1?', 'The dict'],
      steps: [
        { put: [['key 1'], ['+yes'], ['{1: "a"}']], say: 'The key 1 is saved.' },
        { put: [['key 1', 'key True'], ['+yes', '+yes, True == 1'], ['{1: "b"}']], say: 'True equals 1. Only the value is replaced.' },
        { put: [['key 1', 'key True', 'key 1.0'], ['+yes', '+yes, True == 1', '+yes, 1.0 == 1'], ['+{1: "c"}']], say: 'One key: the first one. One value: the last one.' },
      ],
    },
  },
  {
    id: 'pp-nested-list', level: 2, topic: 'python',
    code: `grid = [[0] * 2] * 2
grid[0][0] = 9
print(grid)

ok = [[0] * 2 for _ in range(2)]
ok[0][0] = 9
print(ok)`,
    choices: ['[[9, 0], [0, 0]] [[9, 0], [0, 0]]', '[[9, 0], [9, 0]] [[9, 0], [0, 0]]', '[[9, 9], [0, 0]] [[9, 0], [0, 0]]', '[[9, 0], [9, 0]] [[9, 0], [9, 0]]'], answer: 1,
    why: '* 2 repeats the reference, not the list: both rows are the same list. The comprehension makes a new list for each row.',
    pic: {
      kind: 'lanes', lanes: ['Rows', 'Lists in memory'],
      steps: [
        { put: [['grid[0] → row A', 'grid[1] → row A'], ['row A: [0, 0]']], say: '* 2 gives two names for one row.' },
        { put: [['grid[0] → row A', 'grid[1] → row A'], ['!row A: [9, 0]']], say: 'Change one, and both rows show 9.' },
        { put: [['grid[0] → row A', 'grid[1] → row A', '+ok[0] → row B', '+ok[1] → row C'], ['!row A: [9, 0]', '+row B: [9, 0]', '+row C: [0, 0]']], say: 'With a comprehension each row is a list of its own.' },
      ],
    },
  },
  {
    id: 'pp-class-list', level: 2, topic: 'python',
    code: `class Cart:
    items = []
    count = 0

    def add(self, x):
        self.items.append(x)
        self.count += 1

a, b = Cart(), Cart()
a.add("pen")
print(b.items)
print(a.count, b.count)`,
    choices: ['[] 1 0', "['pen'] 1 1", "['pen'] 1 0", '[] 1 1'], answer: 2,
    why: 'items is one list in the class, shared by all objects, and append changes it. count += 1 makes a new number and saves it in the object a, so b still sees the 0 of the class.',
    pic: {
      kind: 'tree', tree: 'class Cart(a,b)',
      steps: [
        { now: ['class Cart'], tag: { 'class Cart': 'items [ ], count 0' }, say: 'Both values live in the class, not in the objects.' },
        { bad: ['class Cart'], now: ['a'], tag: { 'class Cart': 'items ["pen"], count 0' }, say: 'append changes the shared list.' },
        { good: ['a'], now: ['class Cart'], tag: { 'class Cart': 'items ["pen"], count 0', a: 'own count 1' }, say: 'count += 1 saves a new value in a only.' },
        { good: ['a'], now: ['class Cart'], tag: { 'class Cart': 'items ["pen"], count 0', a: 'own count 1', b: 'sees pen and 0' }, say: 'b has nothing of its own. It sees the class.' },
      ],
    },
  },
  {
    id: 'pp-generator-once', level: 2, topic: 'python',
    code: `g = (n * n for n in range(4))
print(sum(g))
print(sum(g))
print(list(g))`,
    choices: ['14 14 [0, 1, 4, 9]', '14 0 []', '14 0 [0, 1, 4, 9]', '30 30 []'], answer: 1,
    why: 'A generator can be used only once. The first sum takes all values. After that it is empty, and Python gives no error.',
    pic: {
      kind: 'lanes', lanes: ['In the generator', 'Taken by', 'Prints'],
      steps: [
        { put: [['0', '1', '4', '9'], [], []], say: 'Four values are waiting.' },
        { put: [[], ['0', '1', '4', '9'], ['+sum: 14']], say: 'The first sum takes them all.' },
        { put: [['!empty'], ['the first sum'], ['+sum: 14', '!sum again: 0', '!list: []']], say: 'The generator is used up. Nothing is left.' },
      ],
    },
  },
  {
    id: 'pp-for-else', level: 2, topic: 'python',
    code: `for n in [1, 3, 5]:
    if n % 2 == 0:
        print("found")
        break
else:
    print("none")

for n in [1, 4, 5]:
    if n % 2 == 0:
        print("found")
        break
else:
    print("none")`,
    choices: ['none found', 'none found none', 'found none', 'none none'], answer: 0,
    why: 'else after a for loop runs only when the loop ended without break. The first list has no even number, so else runs. The second loop stops with break, so else is skipped.',
    pic: {
      kind: 'compare', heads: ['[1, 3, 5]', '[1, 4, 5]'],
      rows: [
        ['Has an even number', 'no', 'yes'],
        ['break runs', 'no', 'yes'],
        ['else runs', 'yes', 'no'],
        ['Prints', 'none', 'found'],
      ],
      say: ['The first list has only odd numbers.', 'break stops the second loop at 4.', 'else runs only when there was no break.', 'No break: else prints none. break: only found.'],
    },
  },
  {
    id: 'pp-unbound', level: 2, topic: 'python',
    code: `x = 10

def show():
    try:
        print(x)
        x = 20
    except UnboundLocalError:
        print("error")

show()
print(x)`,
    choices: ['10 10', '10 20', 'error 20', 'error 10'], answer: 3,
    why: 'Because x gets a value somewhere in the function, Python treats x as local in the whole function. At print(x) this local x has no value yet. The global x does not change.',
    pic: {
      kind: 'nest', tree: 'global x = 10(function show(local x))',
      steps: [
        { now: ['function show'], say: 'Python reads the whole function first. It finds x = 20.' },
        { now: ['local x'], off: ['global x = 10'], say: 'So x is local in all of show, also in the first line.' },
        { bad: ['local x'], off: ['global x = 10'], say: 'print(x) comes before x = 20: no value yet, error.' },
        { bad: ['local x'], good: ['global x = 10'], say: 'Prints error, then 10. The global x did not change.' },
      ],
    },
  },
  {
    id: 'pp-decorator-order', level: 2, topic: 'python',
    code: `def bold(fn):
    return lambda: "<b>" + fn() + "</b>"

def italic(fn):
    return lambda: "<i>" + fn() + "</i>"

@bold
@italic
def hi():
    return "hi"

print(hi())`,
    choices: ['<i><b>hi</b></i>', '<b>hi</b><i>hi</i>', '<b><i>hi</i></b>', 'hi'], answer: 2,
    why: 'The decorator next to the function is used first. So it is hi = bold(italic(hi)): italic is inside, bold is outside.',
    pic: {
      kind: 'nest', tree: 'bold(italic(hi))',
      steps: [
        { now: ['hi'], say: 'First there is only the function hi.' },
        { now: ['italic'], say: '@italic is nearest to the function. It goes around it first.' },
        { now: ['bold'], say: '@bold goes around the result.' },
        { good: ['bold', 'italic', 'hi'], say: 'From the outside: bold, italic, hi.' },
      ],
    },
  },
  {
    id: 'pp-finally-order', level: 2, topic: 'python',
    code: `def f():
    try:
        print("try")
        return "result"
    finally:
        print("finally")

print(f())`,
    choices: ['try finally result', 'try result', 'try result finally', 'finally try result'], answer: 0,
    why: 'finally runs before the function really returns. So "finally" is printed first, and after that the caller prints the result.',
    pic: {
      kind: 'flow', boxes: [['try', 'prints try'], ['return', 'result is ready, but waits'], ['finally', 'prints finally'], ['Caller', 'prints result']],
      steps: [
        { at: 0, say: 'try runs first.' },
        { at: 1, tone: 'wait', say: 'return has the value, but it does not leave yet.' },
        { at: 2, say: 'finally must run before that.' },
        { at: 3, tone: 'good', say: 'Then the result goes out: try, finally, result.' },
      ],
    },
  },
  {
    id: 'pp-shallow-copy', level: 2, topic: 'python',
    code: `a = [1, [2, 3]]
b = a.copy()
b[0] = 9
b[1].append(4)
print(a)
print(b)`,
    choices: ['[1, [2, 3]] [9, [2, 3, 4]]', '[1, [2, 3, 4]] [9, [2, 3, 4]]', '[9, [2, 3, 4]] [9, [2, 3, 4]]', '[1, [2, 3]] [9, [2, 3]]'], answer: 1,
    why: 'copy() makes a new outer list, so b[0] = 9 does not change a. But the inner list is shared, so append is visible in both.',
    pic: {
      kind: 'lanes', lanes: ['Outer lists', 'Inner list'], code: 'a = [1, [2, 3]]\nb = a.copy()\nb[0] = 9\nb[1].append(4)',
      steps: [
        { line: 2, put: [['a: [1, inner]', 'b: [1, inner]'], ['inner: [2, 3]']], say: 'Two outer lists, but only one inner list.' },
        { line: 3, put: [['a: [1, inner]', '+b: [9, inner]'], ['inner: [2, 3]']], say: 'b[0] = 9 changes only the outer list b.' },
        { line: 4, put: [['a: [1, inner]', '+b: [9, inner]'], ['+shared: [2, 3, 4]']], say: 'The inner list is shared, so a sees the 4 too.' },
      ],
    },
  },
  {
    id: 'pp-tuple-list', level: 3, topic: 'python',
    code: `t = ([1], 2)
try:
    t[0] += [5]
except TypeError:
    print("TypeError")
print(t)`,
    choices: ['TypeError ([1], 2)', '([1, 5], 2)', '([1], 2)', 'TypeError ([1, 5], 2)'], answer: 3,
    why: '+= does two things. First it changes the list in place, and this works. Then it wants to save the result in the tuple, and this fails. So you get the error and the change. t[0].append(5) works without an error.',
    pic: {
      kind: 'lanes', lanes: ['Tuple t', 'List inside', 'What happens'], code: 't = ([1], 2)\nt[0] += [5]',
      steps: [
        { line: 1, put: [['place 0 → the list', 'place 1: 2'], ['[1]'], []], say: 'The tuple holds a list. The list can change.' },
        { line: 2, put: [['place 0 → the list', 'place 1: 2'], ['+[1, 5]'], ['+1. list is changed']], say: 'Step 1 of +=: the list gets the 5. This works.' },
        { line: 2, put: [['!place 0: no new value', 'place 1: 2'], ['+[1, 5]'], ['+1. list is changed', '!2. TypeError']], say: 'Step 2: save it in the tuple. Error, but the 5 stays.' },
      ],
    },
  },
  {
    id: 'pp-super-chain', level: 3, topic: 'python',
    code: `class A:
    def go(self): print("A")

class B(A):
    def go(self):
        print("B")
        super().go()

class C(A):
    def go(self):
        print("C")
        super().go()

class D(B, C):
    pass

D().go()`,
    choices: ['B A', 'B A C A', 'B C A', 'B C'], answer: 2,
    why: 'super() means the next class in the order of D, which is D, B, C, A. So super() in B calls C, not A.',
    pic: {
      kind: 'flow', boxes: [['D', 'has no go()'], ['B', 'prints B, then super()'], ['C', 'prints C, then super()'], ['A', 'prints A']],
      steps: [
        { at: 0, say: 'The order for D is: D, B, C, A.' },
        { at: 1, say: 'D has no go(), so B is used.' },
        { at: 2, tone: 'good', say: 'super() in B goes to the next one in the order: C.' },
        { at: 3, say: 'super() in C goes to A.' },
        { at: [1, 2, 3], tone: 'good', say: 'Each class runs once: B, C, A.' },
      ],
    },
  },
  {
    id: 'pp-asyncio-order', level: 3, topic: 'python',
    code: `import asyncio

async def job(name):
    print(name, "start")
    await asyncio.sleep(0)
    print(name, "end")

async def main():
    t = asyncio.create_task(job("A"))
    print("main")
    await job("B")
    await t

asyncio.run(main())`,
    choices: ['A start main B start A end B end', 'main B start A start B end A end', 'main A start B start A end B end', 'main B start B end A start A end'], answer: 1,
    why: 'create_task only plans A; it starts when main waits for the first time. await job("B") runs B directly. At sleep(0) B lets the loop go on, and A starts. Then they continue in turn.',
    pic: {
      kind: 'lanes', lanes: ['Running', 'Waiting', 'Printed'],
      steps: [
        { put: [['main task'], ['A is planned'], ['main']], say: 'create_task plans A. main runs on and prints.' },
        { put: [['B, inside main'], ['A is planned'], ['main', 'B start']], say: 'await job("B") runs B at once.' },
        { put: [['A'], ['B at sleep(0)'], ['main', 'B start', 'A start']], say: 'B waits for a moment. Now the loop starts A.' },
        { put: [['B again'], ['A at sleep(0)'], ['main', 'B start', 'A start', 'B end']], say: 'A waits too, so B goes on and ends.' },
        { put: [[], [], ['main', 'B start', 'A start', 'B end', 'A end']], say: 'A task starts only when the running one waits.' },
      ],
    },
  },
];
