// What does it print? NumPy and pandas. The checker runs every item with DATA_PYTHON.
module.exports = [
  {
    id: 'print-ds-list-array', level: 1, topic: 'datascience',
    code: `import numpy as np

a = [1, 2, 3]
b = np.array([1, 2, 3])
print(a * 2)
print(b * 2)`,
    choices: ['[2, 4, 6] [2 4 6]', '[1, 2, 3, 1, 2, 3] [2 4 6]', '[1, 2, 3, 1, 2, 3] [1 2 3 1 2 3]', '[2, 4, 6] [1 2 3 1 2 3]'], answer: 1,
    why: 'A list times 2 repeats the list. An array times 2 multiplies every value. NumPy also prints without commas.',
    pic: { kind: 'lanes', lanes: ['You write', 'It means', 'You get'], steps: [
      { put: [['list * 2'], ['put it there 2 times'], ['1 2 3 1 2 3']], say: 'A list is only a row of things. It is repeated.' },
      { put: [['list * 2', 'array * 2'], ['put it there 2 times', 'multiply each value'], ['1 2 3 1 2 3', '+2 4 6']], say: 'An array is for maths. Each value is multiplied.' }] },
  },
  {
    id: 'print-ds-one-type', level: 1, topic: 'datascience',
    code: `import numpy as np

print(np.array([1, 2, 3.5]).tolist())
print(np.array([1, "2"]).dtype.kind)`,
    choices: ['[1, 2, 3.5] i', '[1.0, 2.0, 3.5] i', '[1.0, 2.0, 3.5] U', '[1, 2, 3.5] U'], answer: 2,
    why: 'An array has one type for all values. With one float, all become floats. With one text, all become text: kind U means Unicode text.',
  },
  {
    id: 'print-ds-axis', level: 1, topic: 'datascience',
    code: `import numpy as np

a = np.array([[1, 2, 3],
              [4, 5, 6]])
print(a.shape)
print(a.sum(axis=0).tolist())
print(a.sum(axis=1).tolist())`,
    choices: ['(2, 3) [5, 7, 9] [6, 15]', '(3, 2) [6, 15] [5, 7, 9]', '(2, 3) [6, 15] [5, 7, 9]', '(3, 2) [5, 7, 9] [6, 15]'], answer: 0,
    why: 'The shape is rows, then columns. axis=0 goes down the rows, so you get one sum for each column. axis=1 goes to the right, so you get one sum for each row.',
    pic: {
      kind: 'live', html: '<table class="x"><tr><td>1</td><td>2</td><td>3</td><th class="b">→ 6</th></tr><tr><td>4</td><td>5</td><td>6</td><th class="b">→ 15</th></tr><tr><th class="g">↓ 5</th><th class="g">↓ 7</th><th class="g">↓ 9</th><th></th></tr></table>',
      css: '.x{border-collapse:separate;border-spacing:6px;margin:0 auto;font:700 18px/1 var(--mono)}.x td{border:2px solid var(--ink-3);border-radius:6px;padding:11px 18px}.x th{padding:9px 6px;opacity:.12;transition:opacity .35s}.g{color:var(--good)}.b{color:var(--now)}',
      options: [{ name: 'shape', css: '', say: 'Two rows, three columns: (2, 3).' }, { name: 'axis=0', css: '.x .g{opacity:1}', say: 'axis=0 goes down: one sum for each column.' }, { name: 'axis=1', css: '.x .g,.x .b{opacity:1}', say: 'axis=0 goes down, axis=1 goes to the right.' }],
    },
  },
  {
    id: 'print-ds-mask', level: 1, topic: 'datascience',
    code: `import numpy as np

age = np.array([15, 22, 17, 40])
print((age > 18).tolist())
print(age[age > 18].tolist())
print((age > 18).sum())`,
    choices: ['[False, True, False, True] [22, 40] 62', '[22, 40] [22, 40] 2', '[False, True, False, True] [22, 40] 2', '[False, True, False, True] [1, 3] 2'], answer: 2,
    why: 'The comparison gives True or False for each value. In square brackets it keeps the True places. True counts as 1, so sum() counts how many there are.',
    pic: { kind: 'lanes', lanes: ['age', 'age > 18', 'age[age > 18]'], steps: [
      { put: [['15', '22', '17', '40'], [], []], say: 'Four ages.' },
      { put: [['15', '22', '17', '40'], ['!15: False', '+22: True', '!17: False', '+40: True'], []], say: 'Each age gets True or False.' },
      { put: [['15', '22', '17', '40'], ['!15: False', '+22: True', '!17: False', '+40: True'], ['+22 stays', '+40 stays']], say: 'Only the True places stay. There are 2.' }] },
  },
  {
    id: 'print-ds-slice-view', level: 2, topic: 'datascience',
    code: `import numpy as np

a = np.array([1, 2, 3, 4])
b = a[1:3]
b[0] = 99
print(a.tolist())

c = a[[0, 1]]
c[0] = -1
print(a.tolist())`,
    choices: ['[1, 2, 3, 4] [1, 2, 3, 4]', '[1, 99, 3, 4] [1, 99, 3, 4]', '[1, 99, 3, 4] [-1, 99, 3, 4]', '[1, 2, 3, 4] [-1, 2, 3, 4]'], answer: 1,
    why: 'A slice such as a[1:3] is a view: it looks at the same memory, so a changes. A list of positions, a[[0, 1]], makes a copy, so a stays the same.',
    pic: { kind: 'lanes', lanes: ['Name', 'Memory'], code: 'b = a[1:3]\nb[0] = 99\nc = a[[0, 1]]\nc[0] = -1', steps: [
      { line: 1, put: [['a → block 1', 'b → block 1'], ['block 1: 1 2 3 4']], say: 'A slice is a view of the same memory.' },
      { line: 2, put: [['a → block 1', 'b → block 1'], ['!block 1: 1 99 3 4']], say: 'You change b, so a changes too.' },
      { line: [3, 4], put: [['a → block 1', 'b → block 1', '+c → block 2'], ['!block 1: 1 99 3 4', '+block 2: -1 99']], say: 'A list of positions makes a copy. a is safe.' }] },
  },
  {
    id: 'print-ds-broadcast', level: 2, topic: 'datascience',
    code: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([[10], [20]])
print((a + b).shape)
print((a + b)[1])`,
    choices: ['(3,) [11 22 23]', '(2, 1) [21]', 'an error', '(2, 3) [21 22 23]'], answer: 3,
    why: 'The shapes are (3,) and (2, 1). From the right: 3 and 1 fit, and the missing side fits 2. Both are stretched to (2, 3). Row 1 is 20 plus 1, 2, 3.',
  },
  {
    id: 'print-ds-nan', level: 1, topic: 'datascience',
    code: `import numpy as np
import pandas as pd

print(np.nan == np.nan)
s = pd.Series([1, np.nan, 3])
print(s.mean())
print(np.mean([1, np.nan, 3]))`,
    choices: ['False 2.0 nan', 'True 2.0 2.0', 'False nan nan', 'True 1.3333333333333333 nan'], answer: 0,
    why: 'NaN is not equal to anything, also not to itself. So use isna(). pandas leaves out NaN when it calculates. NumPy does not: one NaN makes the result NaN.',
    pic: { kind: 'compare', heads: ['pandas', 'NumPy'], rows: [['mean of 1, NaN, 3', '2.0', 'nan'], ['Leaves out NaN', 'yes', 'no'], ['How to skip it', 'by itself', 'np.nanmean']], say: ['Same numbers, different results.', 'pandas skips the gap. NumPy does not.', 'In NumPy use nanmean, nansum and so on.'] },
  },
  {
    id: 'print-ds-count', level: 1, topic: 'datascience',
    code: `import pandas as pd

df = pd.DataFrame({"city": ["Ktm", None, "Ktm", "Pkr"]})
print(len(df))
print(df["city"].count())
print(df["city"].nunique())`,
    choices: ['4 4 3', '4 3 3', '4 3 2', '3 3 2'], answer: 2,
    why: 'len counts all rows. count() leaves out missing values. nunique() counts the different values, also without the missing one.',
  },
  {
    id: 'print-ds-loc-iloc', level: 1, topic: 'datascience',
    code: `import pandas as pd

s = pd.Series([10, 20, 30, 40], index=[3, 2, 1, 0])
print(s.loc[0])
print(s.iloc[0])
print(s.iloc[0:2].tolist())`,
    choices: ['10 40 [10, 20]', '40 10 [10, 20]', '40 10 [10, 20, 30]', '10 10 [10, 20]'], answer: 1,
    why: 'loc[0] looks for the label 0, which is on the last row. iloc[0] takes the first row. A slice with iloc does not include the end.',
    pic: { kind: 'lanes', lanes: ['Position', 'Label', 'Value'], steps: [
      { put: [['position 0', 'position 1', 'position 2', 'position 3'], ['label 3', 'label 2', 'label 1', 'label 0'], ['10', '20', '30', '40']], say: 'Labels and positions are not the same here.' },
      { put: [['position 0', 'position 1', 'position 2', 'position 3'], ['label 3', 'label 2', 'label 1', '+label 0'], ['10', '20', '30', '+40 is loc[0]']], say: 'loc[0]: the row with the label 0.' },
      { put: [['+position 0', 'position 1', 'position 2', 'position 3'], ['label 3', 'label 2', 'label 1', '+label 0'], ['+10 is iloc[0]', '20', '30', '+40 is loc[0]']], say: 'iloc[0]: the first row. loc[0]: the label 0.' }] },
  },
  {
    id: 'print-ds-align', level: 2, topic: 'datascience',
    code: `import pandas as pd

a = pd.Series([1, 2], index=["x", "y"])
b = pd.Series([10, 20], index=["y", "z"])
print((a + b).to_dict())`,
    choices: ["{'x': 11, 'y': 22}", "{'y': 12}", "{'x': 1.0, 'y': 12.0, 'z': 20.0}", "{'x': nan, 'y': 12.0, 'z': nan}"], answer: 3,
    why: 'pandas adds by label, not by position. Only y is in both. x and z have no partner, so they become NaN. Use a.add(b, fill_value=0) to count a missing one as 0.',
    pic: { kind: 'lanes', lanes: ['a', 'b', 'a + b'], steps: [
      { put: [['x: 1', 'y: 2'], ['y: 10', 'z: 20'], []], say: 'The labels are not the same.' },
      { put: [['x: 1', 'y: 2'], ['y: 10', 'z: 20'], ['+y: 12']], say: 'y is in both: 2 + 10.' },
      { put: [['x: 1', 'y: 2'], ['y: 10', 'z: 20'], ['+y: 12', '!x: NaN', '!z: NaN']], say: 'x and z have no partner: NaN.' }] },
  },
  {
    id: 'print-ds-int-nan', level: 2, topic: 'datascience',
    code: `import pandas as pd

print(pd.Series([1, 2, 3]).dtype)
print(pd.Series([1, 2, None]).dtype)
print(pd.Series([1, 2, None], dtype="Int64").dtype)`,
    choices: ['int64 float64 Int64', 'int64 int64 Int64', 'int64 object Int64', 'int64 float64 float64'], answer: 0,
    why: 'A normal int column cannot hold a missing value, so pandas makes it float and 1 becomes 1.0. The type Int64 with a big I can hold whole numbers and gaps.',
  },
  {
    id: 'print-ds-str-dtype', level: 2, topic: 'datascience',
    code: `import pandas as pd

s = pd.Series(["tea", "rice"])
print(s.dtype)
print(s.dtype == object)
print(s.str.len().tolist())`,
    choices: ['object True [3, 4]', 'str False [3, 4]', 'str True [3, 4]', 'object False [2]'], answer: 1,
    why: 'Since pandas 3, text gets its own type, str. In older versions it was object. Old code that checks dtype == object to find text columns does not work any more.',
    pic: { kind: 'compare', heads: ['pandas 2', 'pandas 3'], rows: [['Type of a text column', 'object', 'str'], ['Can hold a number too', 'yes', 'no'], ['dtype == object', 'yes', 'no']], say: ['Text now has its own type.', 'A str column takes only text and gaps.', 'So this old check does not find text any more.'] },
  },
  {
    id: 'print-ds-copy', level: 2, topic: 'datascience',
    code: `import pandas as pd

df = pd.DataFrame({"price": [50, 90]})
p = df["price"]
p.iloc[0] = 0
print(df["price"].tolist())

df.loc[0, "price"] = 1
print(df["price"].tolist(), p.tolist())`,
    choices: ['[0, 90] [1, 90] [1, 90]', '[50, 90] [1, 90] [1, 90]', '[50, 90] [1, 90] [0, 90]', '[0, 90] [1, 90] [0, 90]'], answer: 2,
    why: 'In pandas 3, p behaves like a copy. When you write to p, df does not change. When you write to df with loc, p does not change.',
    pic: { kind: 'lanes', lanes: ['df', 'p'], code: 'p = df["price"]\np.iloc[0] = 0\ndf.loc[0, "price"] = 1', steps: [
      { line: 1, put: [['df: 50, 90'], ['p: 50, 90']], say: 'p behaves like a copy.' },
      { line: 2, put: [['df: 50, 90'], ['+p: 0, 90']], say: 'Only p changes.' },
      { line: 3, put: [['+df: 1, 90'], ['+p: 0, 90']], say: 'Only df changes. They are two separate things.' }] },
  },
  {
    id: 'print-ds-groupby-nan', level: 2, topic: 'datascience',
    code: `import pandas as pd

df = pd.DataFrame({"city": ["Ktm", "Pkr", None, "Ktm"],
                   "sales": [10, 5, 7, 20]})
print(df["sales"].sum())
print(df.groupby("city")["sales"].sum().sum())
print(df.groupby("city", dropna=False)["sales"].sum().sum())`,
    choices: ['42 42 42', '35 35 42', '42 35 35', '42 35 42'], answer: 3,
    why: 'groupby leaves out rows where the key is missing. So 7 is lost, and nobody tells you. With dropna=False the missing key gets its own group.',
    pic: { kind: 'lanes', lanes: ['Rows', 'groupby("city")', 'dropna=False'], steps: [
      { put: [['Ktm 10', 'Pkr 5', '!no city 7', 'Ktm 20'], [], []], say: 'One row has no city. The sum is 42.' },
      { put: [['Ktm 10', 'Pkr 5', '!no city 7', 'Ktm 20'], ['Ktm: 30', 'Pkr: 5', '!sum 35'], []], say: 'The row without a city is lost: 35.' },
      { put: [['Ktm 10', 'Pkr 5', '!no city 7', 'Ktm 20'], ['Ktm: 30', 'Pkr: 5', '!sum 35'], ['Ktm is 30', 'Pkr is 5', '+NaN is 7', '+sum 42']], say: 'dropna=False keeps it as its own group: 42.' }] },
  },
  {
    id: 'print-ds-agg-transform', level: 2, topic: 'datascience',
    code: `import pandas as pd

df = pd.DataFrame({"shop": ["A", "A", "B"], "sales": [10, 30, 5]})
g = df.groupby("shop")["sales"]
print(g.sum().tolist())
print(g.transform("sum").tolist())`,
    choices: ['[40, 5] [40, 40, 5]', '[40, 5] [40, 5]', '[40, 40, 5] [40, 5]', '[10, 30, 5] [40, 40, 5]'], answer: 0,
    why: 'sum() gives one value for each group. transform("sum") gives the group value back to every row, so you can add it as a new column.',
    pic: { kind: 'lanes', lanes: ['Rows', 'sum()', 'transform("sum")'], steps: [
      { put: [['A 10', 'A 30', 'B 5'], [], []], say: 'Three rows, two groups.' },
      { put: [['A 10', 'A 30', 'B 5'], ['+A: 40', '+B: 5'], []], say: 'sum: one value for each group.' },
      { put: [['A 10', 'A 30', 'B 5'], ['+A: 40', '+B: 5'], ['+row 1: 40', '+row 2: 40', '+row 3: 5']], say: 'transform: one value for each row.' }] },
  },
  {
    id: 'print-ds-merge-rows', level: 2, topic: 'datascience',
    code: `import pandas as pd

people = pd.DataFrame({"id": [1, 2, 3],
                       "name": ["Ram", "Sita", "Hari"]})
orders = pd.DataFrame({"id": [1, 1, 2],
                       "item": ["Tea", "Rice", "Salt"]})
print(len(people.merge(orders, on="id")))
print(len(people.merge(orders, on="id", how="left")))`,
    choices: ['2 3', '3 3', '3 4', '2 4'], answer: 2,
    why: 'Ram has two orders, so he comes two times. Inner: Ram, Ram, Sita. Left also keeps Hari, who has no order. A left merge can have more rows than the left table.',
    pic: { kind: 'lanes', lanes: ['People', 'Orders', 'Left merge'], steps: [
      { put: [['1 Ram', '2 Sita', '3 Hari'], ['1 Tea', '1 Rice', '2 Salt'], []], say: 'Ram has two orders. Hari has none.' },
      { put: [['1 Ram', '2 Sita', '3 Hari'], ['1 Tea', '1 Rice', '2 Salt'], ['Ram, Tea', 'Ram, Rice', 'Sita, Salt']], say: 'Inner merge: 3 rows. Ram is there two times.' },
      { put: [['1 Ram', '2 Sita', '3 Hari'], ['1 Tea', '1 Rice', '2 Salt'], ['Ram, Tea', 'Ram, Rice', 'Sita, Salt', '!Hari, NaN']], say: 'Left merge: also Hari. 4 rows from 3 people.' }] },
  },
  {
    id: 'print-ds-std', level: 3, topic: 'datascience',
    code: `import numpy as np
import pandas as pd

x = [2, 4, 6]
print(round(float(np.std(x)), 2))
print(round(float(pd.Series(x).std()), 2))`,
    choices: ['2.0 2.0', '2.0 1.63', '1.63 1.63', '1.63 2.0'], answer: 3,
    why: 'NumPy divides by n: the data is everyone. pandas divides by n − 1: the data is a sample. The squared distances sum to 8, so it is the root of 8/3 or of 8/2.',
    pic: { kind: 'compare', heads: ['np.std', 'Series.std'], rows: [['Divides by', 'n = 3', 'n − 1 = 2'], ['Calculation', '√(8 / 3)', '√(8 / 2)'], ['Result', '1.63', '2.0'], ['To change it', 'ddof=1', 'ddof=0']], say: ['The normal setting is different.', 'The squared distances are 4, 0 and 4: together 8.', 'So the same data gives two results.', 'Say ddof yourself, then both agree.'] },
  },
  {
    id: 'print-ds-and', level: 3, topic: 'datascience',
    code: `import pandas as pd

df = pd.DataFrame({"age": [15, 22, 40],
                   "city": ["Ktm", "Ktm", "Pkr"]})
try:
    print(len(df[(df["age"] > 18) and (df["city"] == "Ktm")]))
except ValueError:
    print("ValueError")
print(len(df[(df["age"] > 18) & (df["city"] == "Ktm")]))`,
    choices: ['1 1', 'ValueError 1', '2 1', 'ValueError 2'], answer: 1,
    why: '"and" needs one True or False, but a Series has many. pandas gives a ValueError: the truth value is ambiguous. Use & for each row, and put brackets around each condition.',
    pic: { kind: 'lanes', lanes: ['age > 18', 'city is Ktm', 'both, with &'], steps: [
      { put: [['row 0: no', '+row 1: yes', '+row 2: yes'], [], []], say: 'The first condition has three answers, not one.' },
      { put: [['row 0: no', '+row 1: yes', '+row 2: yes'], ['+row 0 yes', '+row 1 yes', 'row 2 no'], []], say: '"and" does not know which one to take: an error.' },
      { put: [['row 0: no', '+row 1: yes', '+row 2: yes'], ['+row 0 yes', '+row 1 yes', 'row 2 no'], ['0 no', '+1 stays', '2 no']], say: '& compares row by row. Only row 1 stays.' }] },
  },
];
