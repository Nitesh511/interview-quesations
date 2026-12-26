// "Write the code" tasks for data science and machine learning. The person writes them in their own editor.
// Checked with numpy 2.5, pandas 3.1 and scikit-learn 1.10:
// DATA_PYTHON=/path/to/python node source/check.js source/tasks-data.js
module.exports = [
  // ---------- pandas and numpy ----------
  {
    id: 'task-ds-clean-table', topic: 'datascience', level: 1, title: 'Clean a messy table',
    ask: 'Write clean(df) for a table with the columns name, age and city. Remove spaces around the names. Make age a number: a value such as "abc" becomes missing. Fill missing ages with the median age. Remove rows that are exactly the same after this. Start the index at 0 again. The table that comes in must not change.',
    start: `import pandas as pd

def clean(df):
    ...`,
    hint: 'Work on df.copy(). str.strip() removes spaces. pd.to_numeric has the setting errors="coerce", which makes bad values missing.',
    solution: `import pandas as pd

def clean(df):
    df = df.copy()
    df["name"] = df["name"].str.strip()
    df["age"] = pd.to_numeric(df["age"], errors="coerce")
    df["age"] = df["age"].fillna(df["age"].median())
    return df.drop_duplicates().reset_index(drop=True)`,
    tests: [
      ['spaces are gone', 'd = pd.DataFrame({"name": [" Asha ", "Bibek"], "age": ["20", "30"], "city": ["Pokhara", "Butwal"]})\nassert clean(d)["name"].tolist() == ["Asha", "Bibek"]'],
      ['bad ages become the median', 'd = pd.DataFrame({"name": ["a", "b", "c", "d"], "age": ["20", "abc", None, "40"], "city": ["x"] * 4})\nassert clean(d)["age"].tolist() == [20, 30, 30, 40]'],
      ['duplicates are gone, index is new', 'd = pd.DataFrame({"name": ["a", " a", "b"], "age": ["20", "20", "30"], "city": ["x"] * 3})\nr = clean(d)\nassert len(r) == 2 and r.index.tolist() == [0, 1]'],
      ['the input does not change', 'd = pd.DataFrame({"name": [" a"], "age": ["20"], "city": ["x"]})\nclean(d)\nassert d["name"][0] == " a"'],
    ],
    why: 'The order matters: " a" and "a" are only duplicates after the spaces are gone. The median is better than the mean here, because one wrong age such as 999 does not move it. In a machine learning project, take the median from the training rows only.',
  },
  {
    id: 'task-ds-join-group', topic: 'datascience', level: 1, title: 'Join two tables and add up',
    ask: 'You get two tables. customers has id and city. orders has customer_id and amount. Write by_city(customers, orders). It returns a Series with the total amount for each city, the biggest first. A city without orders must be there with 0.',
    start: `import pandas as pd

def by_city(customers, orders):
    ...`,
    hint: 'Start from customers and use a left join, so that customers without orders stay. The columns have different names: left_on and right_on.',
    solution: `import pandas as pd

def by_city(customers, orders):
    both = customers.merge(orders, how="left",
                           left_on="id", right_on="customer_id")
    total = both.groupby("city")["amount"].sum()
    return total.sort_values(ascending=False)`,
    tests: [
      ['adds up for each city', 'c = pd.DataFrame({"id": [1, 2, 3], "city": ["Pokhara", "Butwal", "Pokhara"]})\no = pd.DataFrame({"customer_id": [1, 1, 2, 3], "amount": [10, 20, 5, 7]})\nassert by_city(c, o).to_dict() == {"Pokhara": 37, "Butwal": 5}'],
      ['the biggest is first', 'c = pd.DataFrame({"id": [1, 2], "city": ["A", "B"]})\no = pd.DataFrame({"customer_id": [1, 2], "amount": [1, 9]})\nassert by_city(c, o).index.tolist() == ["B", "A"]'],
      ['a city without orders has 0', 'c = pd.DataFrame({"id": [1, 2], "city": ["A", "B"]})\no = pd.DataFrame({"customer_id": [1], "amount": [4]})\nassert by_city(c, o)["B"] == 0'],
    ],
    why: 'An inner join, which is the default of merge, would lose the city without orders. After the left join its amount is missing, and sum() counts missing values as 0. This is the same as LEFT JOIN and GROUP BY in SQL.',
  },
  {
    id: 'task-ds-standardize', topic: 'datascience', level: 1, title: 'Scale the columns without a loop',
    ask: 'Write standardize(X) for a NumPy table with rows and columns. It returns a new table in which each column has mean 0 and standard deviation 1. A column where all values are equal becomes 0, not nan. Do not use a loop.',
    start: `import numpy as np

def standardize(X):
    ...`,
    hint: 'axis=0 goes down the rows and gives one number for each column. Find the columns where max equals min, and divide by 1 there.',
    solution: `import numpy as np

def standardize(X):
    X = np.asarray(X, dtype=float)
    same = X.max(axis=0) == X.min(axis=0)
    std = np.where(same, 1, X.std(axis=0))
    return (X - X.mean(axis=0)) / std`,
    tests: [
      ['mean 0 and standard deviation 1', 'r = standardize(np.array([[1, 10], [2, 20], [3, 60]]))\nassert np.allclose(r.mean(axis=0), 0) and np.allclose(r.std(axis=0), 1)'],
      ['each column by itself', 'r = standardize(np.array([[1, 100], [3, 300]]))\nassert np.allclose(r, [[-1, -1], [1, 1]])'],
      ['equal values become 0', 'r = standardize(np.array([[5, 1], [5, 3]]))\nassert np.allclose(r[:, 0], 0)'],
      ['equal decimals become 0', 'r = standardize(np.array([[0.1, 1], [0.1, 2], [0.1, 3]]))\nassert np.allclose(r[:, 0], 0) and np.allclose(r[:, 1].std(), 1)'],
    ],
    why: 'Do not test std == 0: for 0.1, 0.1, 0.1 the computer gets a std of about 1e-17, not 0. NumPy stretches the row of means over all rows by itself. This is called broadcasting: shape (rows, columns) minus shape (columns,). It is much faster than a Python loop. For a model, use the mean and std of the training data for the test data too.',
  },
  {
    id: 'task-ds-chart-numbers', topic: 'datascience', level: 2, title: 'From gaps to a bar chart',
    ask: 'Write chart_numbers(df) for a table with the columns city and sales. Some sales are missing. Fill each gap with the median of the same city. If a city has no sales at all, leave the city out. Then add up the sales of each city. Give back two lists: the names for the bars and their heights, the biggest first. The table that comes in must not change.',
    start: `import pandas as pd

def chart_numbers(df):
    ...
    # return names, heights`,
    hint: 'groupby("city")["sales"].transform("median") gives one median for each row, so you can use it in fillna. After that, dropna, groupby, sum and sort_values.',
    solution: `import pandas as pd

def chart_numbers(df):
    middle = df.groupby("city")["sales"].transform("median")
    full = df.assign(sales=df["sales"].fillna(middle))
    full = full.dropna(subset=["sales"])
    total = full.groupby("city")["sales"].sum()
    total = total.sort_values(ascending=False)
    return total.index.tolist(), total.tolist()

# names, heights = chart_numbers(df)
# plt.bar(names, heights)`,
    tests: [
      ['adds up, the biggest first', 'd = pd.DataFrame({"city": ["Pkr", "Ktm", "Ktm"], "sales": [80.0, 90.0, 110.0]})\nassert chart_numbers(d) == (["Ktm", "Pkr"], [200, 80])'],
      ['a gap gets the median of its own city', 'd = pd.DataFrame({"city": ["Ktm", "Ktm", "Ktm", "Ktm", "Pkr"], "sales": [10.0, 20.0, 90.0, None, 500.0]})\nassert chart_numbers(d) == (["Pkr", "Ktm"], [500, 140])'],
      ['a city without any sales is left out', 'd = pd.DataFrame({"city": ["Ktm", "Brt"], "sales": [10.0, None]})\nassert chart_numbers(d) == (["Ktm"], [10])'],
      ['the input does not change', 'd = pd.DataFrame({"city": ["Ktm", "Ktm"], "sales": [10.0, None]})\nchart_numbers(d)\nassert d["sales"].isna().sum() == 1'],
    ],
    why: 'The median of all cities would be wrong for a big or a small city, so use the median of the same city. A filled gap is a guess: write under the chart how many you filled. Leaving out the empty city matters, because sum() of only missing values is 0, and the bar would say "no sales", not "we do not know".',
  },
  {
    id: 'task-ds-top-per-group', topic: 'datascience', level: 2, title: 'Top N in each group',
    ask: 'The table has the columns dept, name and salary. Write top(df, n). It returns the n people with the highest salary in each department. Sort by dept, then by salary from high to low, then by name. Start the index at 0 again.',
    start: `import pandas as pd

def top(df, n):
    ...`,
    hint: 'Sort the whole table first. Then groupby("dept").head(n) takes the first n rows of each group and keeps your order.',
    solution: `import pandas as pd

def top(df, n):
    order = df.sort_values(["dept", "salary", "name"],
                           ascending=[True, False, True])
    return order.groupby("dept").head(n).reset_index(drop=True)`,
    tests: [
      ['the best two of each', 'd = pd.DataFrame({"dept": ["IT", "HR", "IT", "IT", "HR"], "name": ["a", "b", "c", "d", "e"], "salary": [50, 40, 90, 70, 60]})\nassert top(d, 2)["name"].tolist() == ["e", "b", "c", "d"]'],
      ['small groups are fine', 'd = pd.DataFrame({"dept": ["IT", "HR", "IT"], "name": ["a", "b", "c"], "salary": [1, 2, 3]})\nassert len(top(d, 5)) == 3'],
      ['same salary: by name', 'd = pd.DataFrame({"dept": ["IT", "IT"], "name": ["z", "a"], "salary": [5, 5]})\nr = top(d, 1)\nassert r["name"].tolist() == ["a"] and r.index.tolist() == [0]'],
    ],
    why: 'In SQL this is ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC, name). Ask the interviewer what to do with equal salaries. If all people with the same salary must stay, use rank(method="dense") and keep the ranks up to n.',
  },
  {
    id: 'task-ds-moving-average', topic: 'datascience', level: 2, title: 'Moving average with NumPy',
    ask: 'Write moving(values, k). It returns a NumPy array with the average of each k values that stand side by side. For [1, 2, 3, 4] and k = 2 it is [1.5, 2.5, 3.5]. It must be fast for a million values, so do not use a loop. If k is bigger than the list, return an empty array.',
    start: `import numpy as np

def moving(values, k):
    ...`,
    hint: 'np.cumsum gives the sum up to each place. The sum of a window is one cumulative sum minus an earlier one. Put a 0 in front.',
    solution: `import numpy as np

def moving(values, k):
    if k > len(values):
        return np.array([])
    total = np.cumsum(np.insert(np.asarray(values, float), 0, 0))
    return (total[k:] - total[:-k]) / k

# with pandas: pd.Series(values).rolling(k).mean().dropna()`,
    tests: [
      ['window of two', 'assert np.allclose(moving([1, 2, 3, 4], 2), [1.5, 2.5, 3.5])'],
      ['window of one and of all', 'assert np.allclose(moving([5, 7], 1), [5, 7])\nassert np.allclose(moving([1, 2, 6], 3), [3])'],
      ['window too big', 'assert len(moving([1, 2], 3)) == 0'],
      ['fast', 'import time\nt = time.perf_counter()\nassert len(moving(np.ones(1_000_000), 1000)) == 999_001\nassert time.perf_counter() - t < 1'],
    ],
    why: 'Adding up each window again costs O(n * k). With the cumulative sum it is O(n), and k does not matter. In pandas, rolling(k) puts missing values at the start, because there are not yet k values.',
  },
  {
    id: 'task-ds-outliers', topic: 'datascience', level: 2, title: 'Find the outliers',
    ask: 'Write outliers(s) for a pandas Series of numbers. Take the first quartile Q1 and the third quartile Q3. The distance between them is IQR. A value is an outlier when it is below Q1 - 1.5 * IQR or above Q3 + 1.5 * IQR. Return the outliers as a list. Missing values do not count.',
    start: `import pandas as pd

def outliers(s):
    ...`,
    hint: 's.quantile([0.25, 0.75]) gives both numbers. Make a mask with two conditions and | between them. Put each condition in brackets.',
    solution: `import pandas as pd

def outliers(s):
    q1, q3 = s.quantile([0.25, 0.75])
    far = 1.5 * (q3 - q1)
    return s[(s < q1 - far) | (s > q3 + far)].tolist()`,
    tests: [
      ['one big value', 'assert outliers(pd.Series([10, 12, 11, 13, 12, 95])) == [95]'],
      ['both sides', 'assert outliers(pd.Series([-50, 10, 12, 11, 13, 12, 95])) == [-50, 95]'],
      ['none', 'assert outliers(pd.Series([1, 2, 3, 4])) == []'],
      ['missing values', 'assert outliers(pd.Series([10, 12, None, 11, 13, 12, 95])) == [95]'],
    ],
    why: 'The quartiles hardly move when one value is extreme. The mean and the standard deviation do move, so an extreme value can hide itself. An outlier is not always a mistake: look at it before you remove it.',
  },

  // ---------- machine learning ----------
  {
    id: 'task-ml-split', topic: 'machinelearning', level: 1, title: 'Train and test split by hand',
    ask: 'Write split(X, y, test_size, seed) without scikit-learn. Mix the rows, and put the part test_size (for example 0.25) into the test set. Return X_train, X_test, y_train, y_test as NumPy arrays. Each row of X must stay with its y. The same seed must give the same split.',
    start: `import numpy as np

def split(X, y, test_size=0.25, seed=0):
    ...`,
    hint: 'Do not mix X and y. Mix the row numbers with np.random.default_rng(seed).permutation(n), and use them for both.',
    solution: `import numpy as np

def split(X, y, test_size=0.25, seed=0):
    X, y = np.asarray(X), np.asarray(y)
    order = np.random.default_rng(seed).permutation(len(X))
    n = round(len(X) * test_size)
    test, train = order[:n], order[n:]
    return X[train], X[test], y[train], y[test]`,
    tests: [
      ['the sizes', 'a, b, c, d = split(np.arange(20).reshape(20, 1), np.arange(20), 0.25, 1)\nassert len(a) == len(c) == 15 and len(b) == len(d) == 5'],
      ['rows stay with their y', 'X = np.arange(20).reshape(20, 1)\na, b, c, d = split(X, np.arange(20) * 10, 0.25, 1)\nassert (a[:, 0] * 10 == c).all() and (b[:, 0] * 10 == d).all()'],
      ['no row is lost or in both', 'a, b, c, d = split(np.arange(20).reshape(20, 1), np.arange(20), 0.25, 1)\nassert sorted([*c, *d]) == list(range(20))'],
      ['mixed, and the same seed is the same', 'X = np.arange(50).reshape(50, 1)\nr1, r2 = split(X, X[:, 0], 0.2, 3), split(X, X[:, 0], 0.2, 3)\nassert (r1[1] == r2[1]).all()\nassert r1[3].tolist() != list(range(10))'],
    ],
    why: 'Without mixing, a table that is sorted by class puts only one class into the test set. With a rare class, also use stratify in scikit-learn, so both parts have the same mix. With data over time, do not mix: the newest rows are the test.',
  },
  {
    id: 'task-ml-precision-recall', topic: 'machinelearning', level: 1, title: 'Precision, recall and F1 by hand',
    ask: 'Write scores(real, model) for two lists of 0 and 1. It returns precision, recall and F1. Precision: how many of the predicted 1s are right. Recall: how many of the real 1s are found. If you would divide by zero, the value is 0.',
    start: `def scores(real, model):
    ...`,
    hint: 'Count three things with zip: both 1 (tp), only the model says 1 (fp), only the real answer is 1 (fn). True negatives are not needed.',
    solution: `def scores(real, model):
    pairs = list(zip(real, model))
    tp = sum(r == 1 and m == 1 for r, m in pairs)
    fp = sum(r == 0 and m == 1 for r, m in pairs)
    fn = sum(r == 1 and m == 0 for r, m in pairs)
    precision = tp / (tp + fp) if tp + fp else 0
    recall = tp / (tp + fn) if tp + fn else 0
    both = precision + recall
    f1 = 2 * precision * recall / both if both else 0
    return precision, recall, f1`,
    tests: [
      ['same as scikit-learn', 'from sklearn.metrics import precision_recall_fscore_support as f\nr, m = [1, 1, 1, 1, 1, 0, 0, 0], [1, 1, 1, 0, 0, 1, 0, 0]\na, b = scores(r, m), f(r, m, average="binary")[:3]\nassert all(abs(x - y) < 1e-9 for x, y in zip(a, b))'],
      ['the model never says 1', 'assert scores([1, 1, 0], [0, 0, 0]) == (0, 0, 0)'],
      ['perfect', 'assert scores([1, 0, 1], [1, 0, 1]) == (1, 1, 1)'],
    ],
    why: 'Interviewers ask this to see if you know what is in the denominator. Precision divides by what the model marked. Recall divides by what is really there. F1 is close to the lower of the two, so a model cannot hide a bad recall.',
  },
  {
    id: 'task-ml-confusion-matrix', topic: 'machinelearning', level: 2, title: 'Confusion matrix for many classes',
    ask: 'Write matrix(real, model, k) for classes from 0 to k - 1. It returns a k by k NumPy table. The row is the real class, the column is the predicted class, and the number says how often it happened. Then write recalls(m), which returns the recall of each class. You can expect that each class is there.',
    start: `import numpy as np

def matrix(real, model, k):
    ...

def recalls(m):
    ...`,
    hint: 'Start with np.zeros((k, k), int) and add 1 for each pair. The right answers are on the diagonal: np.diag(m).',
    solution: `import numpy as np

def matrix(real, model, k):
    m = np.zeros((k, k), dtype=int)
    for r, p in zip(real, model):
        m[r, p] += 1
    return m
    # without a loop: np.add.at(m, (real, model), 1)

def recalls(m):
    return np.diag(m) / m.sum(axis=1)`,
    tests: [
      ['same as scikit-learn', 'from sklearn.metrics import confusion_matrix as cm\nr, p = [0, 1, 2, 2, 1, 0, 2], [0, 2, 2, 1, 1, 0, 2]\nassert (matrix(r, p, 3) == cm(r, p)).all()'],
      ['rows are the real class', 'assert matrix([0, 0], [1, 1], 2).tolist() == [[0, 2], [0, 0]]'],
      ['recall of each class', 'assert np.allclose(recalls(np.array([[8, 2], [5, 5]])), [0.8, 0.5])'],
    ],
    why: 'One number for all classes can hide a class that the model never finds. The recall of each class shows it. Rows and columns are the other way round in some books, so always say which side is the real class. m[real, model] += 1 with arrays is wrong: equal pairs count only once.',
  },
  {
    id: 'task-ml-knn', topic: 'machinelearning', level: 2, title: 'k-nearest neighbours from zero',
    ask: 'Write knn(X, y, new, k). X is a table with the known points, y has their classes, and new is one point. Find the k nearest points by the normal (Euclidean) distance, and return the class that most of them have. If there is a draw, take the class of the nearest point among the classes with the most votes.',
    start: `import numpy as np

def knn(X, y, new, k):
    ...`,
    hint: 'np.argsort of the distances gives the row numbers from near to far. Counter.most_common keeps the first one it saw when two counts are equal.',
    solution: `from collections import Counter
import numpy as np

def knn(X, y, new, k):
    far = np.sqrt(((np.asarray(X) - np.asarray(new)) ** 2).sum(axis=1))
    nearest = np.argsort(far, kind="stable")[:k]
    votes = Counter(y[i] for i in nearest)
    return votes.most_common(1)[0][0]`,
    tests: [
      ['the nearest group wins', 'X = [[1, 1], [2, 1], [1, 2], [8, 8], [9, 8], [8, 9]]\ny = ["a", "a", "a", "b", "b", "b"]\nassert knn(X, y, [2, 2], 3) == "a"\nassert knn(X, y, [7, 8], 3) == "b"'],
      ['k changes the answer', 'X = [[0], [2], [2.1], [9]]\ny = ["a", "b", "b", "a"]\nassert knn(X, y, [0.5], 1) == "a"\nassert knn(X, y, [0.5], 3) == "b"'],
      ['a draw: the nearest one', 'assert knn([[1], [3]], ["x", "z"], [1.5], 2) == "x"\nassert knn([[1], [3]], ["x", "z"], [2.5], 2) == "z"'],
    ],
    why: 'There is no training at all: the data is the model. Each prediction looks at every row, so it is O(rows * columns). The square root is not needed for the order, only for the real distance. Scale the features first, or the column with the biggest numbers decides alone.',
  },
  {
    id: 'task-ml-gradient-descent', topic: 'machinelearning', level: 2, title: 'Fit a line with gradient descent',
    ask: 'Write fit(x, y, rate, steps). It finds w and b for the line y = w * x + b. Start both at 0. In each step, calculate the errors, then the two gradients of the mean squared error, and move w and b against them. Return w and b. Do not use polyfit or scikit-learn.',
    start: `import numpy as np

def fit(x, y, rate=0.05, steps=2000):
    ...`,
    hint: 'error = w * x + b - y. The gradient for w is 2 * mean(error * x), and for b it is 2 * mean(error). Calculate both before you change w or b.',
    solution: `import numpy as np

def fit(x, y, rate=0.05, steps=2000):
    x, y = np.asarray(x, float), np.asarray(y, float)
    w = b = 0.0
    for _ in range(steps):
        error = w * x + b - y
        w_slope = 2 * np.mean(error * x)
        b_slope = 2 * np.mean(error)
        w -= rate * w_slope
        b -= rate * b_slope
    return w, b`,
    tests: [
      ['a perfect line', 'w, b = fit([0, 1, 2, 3], [1, 3, 5, 7])\nassert abs(w - 2) < 0.01 and abs(b - 1) < 0.01'],
      ['the same line as polyfit', 'x, y = np.array([0, 1, 2, 3, 4]), np.array([1.2, 2.7, 5.4, 6.8, 9.1])\nassert np.allclose(fit(x, y), np.polyfit(x, y, 1), atol=0.01)'],
      ['one step goes in the right direction', 'w, b = fit([1, 2], [2, 4], 0.1, 1)\nassert abs(w - 1.0) < 1e-9 and abs(b - 0.6) < 1e-9'],
    ],
    why: 'For a line there is a direct formula, so nobody needs gradient descent here. But a neural network is trained with the same loop: predict, error, gradient, step. If the numbers explode, the rate is too high or x is not scaled. Try rate=0.5 and see.',
  },
  {
    id: 'task-ml-kmeans-step', topic: 'machinelearning', level: 3, title: 'One step of k-means, then all of them',
    ask: 'Write step(X, centres). Each point gets the number of its nearest centre. Then each centre moves to the mean of its points. A centre without points stays where it is. Return the labels and the new centres. Then write kmeans(X, centres), which repeats step until the centres do not move. Do not loop over the points.',
    start: `import numpy as np

def step(X, centres):
    ...

def kmeans(X, centres):
    ...`,
    hint: 'X[:, None] - centres has the shape (points, centres, columns). Square it, add up the last axis, and argmin(axis=1) gives the nearest centre.',
    solution: `import numpy as np

def step(X, centres):
    far = ((X[:, None] - centres) ** 2).sum(axis=2)
    labels = far.argmin(axis=1)
    new = np.array([X[labels == i].mean(axis=0)
                    if (labels == i).any() else centre
                    for i, centre in enumerate(centres)])
    return labels, new

def kmeans(X, centres):
    while True:
        labels, new = step(X, centres)
        if np.allclose(new, centres):
            return labels, new
        centres = new`,
    tests: [
      ['one step', 'X = np.array([[0., 0], [0, 2], [10, 0], [10, 2]])\nlabels, c = step(X, np.array([[1., 0], [8, 0]]))\nassert labels.tolist() == [0, 0, 1, 1]\nassert np.allclose(c, [[0, 1], [10, 1]])'],
      ['an empty centre stays', 'X = np.array([[0., 0], [1, 0]])\nlabels, c = step(X, np.array([[0., 0], [50, 50]]))\nassert np.allclose(c, [[0.5, 0], [50, 50]])'],
      ['finds two groups', 'g = np.random.default_rng(0)\nX = np.vstack([g.normal(0, 1, (30, 2)), g.normal(9, 1, (30, 2))])\nlabels, c = kmeans(X, X[:2])\nassert len(set(labels[:30])) == 1 and len(set(labels[30:])) == 1\nassert labels[0] != labels[-1]'],
    ],
    why: 'Each step makes the sum of the squared distances smaller or leaves it equal, so the loop always ends. But it can end in a bad place that depends on the start. That is why scikit-learn uses k-means++ and can run it more than once with n_init.',
  },
  {
    id: 'task-ml-pipeline', topic: 'machinelearning', level: 3, title: 'A scikit-learn pipeline without leakage',
    ask: 'The table has number columns and text columns, and both have missing values. Write build(numbers, texts), two lists of column names. It returns one model: fill missing numbers with the median and scale them; fill missing texts with the most common value and make one-hot columns; then logistic regression. A new city at prediction time must not give an error.',
    start: `from sklearn.pipeline import make_pipeline

def build(numbers, texts):
    ...`,
    hint: 'Make one small pipeline for the numbers and one for the texts. make_column_transformer joins them. OneHotEncoder has the setting handle_unknown="ignore".',
    solution: `from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

def build(numbers, texts):
    number_steps = make_pipeline(SimpleImputer(strategy="median"),
                                 StandardScaler())
    text_steps = make_pipeline(
        SimpleImputer(strategy="most_frequent"),
        OneHotEncoder(handle_unknown="ignore"))
    prepare = make_column_transformer((number_steps, numbers),
                                      (text_steps, texts))
    return make_pipeline(prepare, LogisticRegression())`,
    tests: [
      ['learns with missing values', 'import numpy as np, pandas as pd\ng = np.random.default_rng(0)\nX = pd.DataFrame({"age": g.normal(40, 10, 200), "city": g.choice(["Pokhara", "Butwal"], 200)})\ny = (X["age"] > 40).astype(int)\nX.loc[:4, "age"] = np.nan\nX.loc[5:9, "city"] = np.nan\nmodel = build(["age"], ["city"]).fit(X[:150], y[:150])\nassert model.score(X[150:], y[150:]) > 0.9'],
      ['a new city is no problem', 'import pandas as pd\nX = pd.DataFrame({"age": [20, 30, 50, 60], "city": ["A", "B", "A", "B"]})\nmodel = build(["age"], ["city"]).fit(X, [0, 0, 1, 1])\nassert model.predict(pd.DataFrame({"age": [70], "city": ["Mustang"]})).tolist() == [1]'],
      ['works in cross-validation', 'import pandas as pd\nfrom sklearn.model_selection import cross_val_score\nX = pd.DataFrame({"age": [20, 25, 30, 50, 55, 60] * 5, "city": ["A", "B", None] * 10})\ns = cross_val_score(build(["age"], ["city"]), X, [0, 0, 0, 1, 1, 1] * 5)\nassert s.mean() > 0.9'],
    ],
    why: 'The median, the mean and the list of cities are learned in fit, so only from the training part. In cross-validation this happens again in each round: no leakage. And you save one object for production, so nobody forgets a step.',
  },
];
