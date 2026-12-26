// What does this query return? SQL. It runs on SQLite, in the check and in the page. Every value here is invented.
const USERS = "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, city TEXT, email TEXT);\nINSERT INTO users VALUES (1,'Asha','Patan','asha@mail.test'),(2,'Bibek','Pokhara',NULL),(3,'Chandra',NULL,'chandra@mail.test');";
const ORDERS = "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO users VALUES (1,'Asha'),(2,'Bibek'),(3,'Chandra');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, item TEXT);\nINSERT INTO orders VALUES (51,1,'Phone'),(52,1,'Lamp'),(53,2,'Lamp');";
const STAFF = "CREATE TABLE staff (name TEXT, pay INTEGER);\nINSERT INTO staff VALUES ('Asha',900),('Bibek',900),('Chandra',700),('Dipa',600);";

module.exports = [
  // ---------- basic ----------
  {
    id: 'ps-left-join', level: 1, topic: 'databases', setup: ORDERS,
    code: "SELECT u.name, o.item\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id, o.id;",
    choices: ['Asha, Phone / Bibek, Lamp', 'Asha, Phone / Asha, Lamp / Bibek, Lamp', 'Asha, Phone / Asha, Lamp / Bibek, Lamp / Chandra, NULL', 'Asha, Phone / Bibek, Lamp / Chandra, NULL'], answer: 2,
    why: 'Asha has two orders, so she is there two times. Chandra has no order. LEFT JOIN keeps him, with NULL.',
    pic: { kind: 'lanes', lanes: ['users', 'orders', 'Result'], steps: [
      { put: [['1 Asha', '2 Bibek', '3 Chandra'], ['user 1: Phone', 'user 1: Lamp', 'user 2: Lamp'], []], say: 'Look for the partner of each user.' },
      { put: [['+1 Asha', '2 Bibek', '3 Chandra'], ['+user 1: Phone', '+user 1: Lamp', 'user 2: Lamp'], ['Asha, Phone', 'Asha, Lamp']], say: 'Two partners make two rows.' },
      { put: [['+1 Asha', '+2 Bibek', '+3 Chandra'], ['+user 1: Phone', '+user 1: Lamp', '+user 2: Lamp'], ['Asha, Phone', 'Asha, Lamp', 'Bibek, Lamp', 'Chandra, NULL']], say: 'No partner: the user stays, with NULL.' },
    ] },
  },
  {
    id: 'ps-count-null', level: 1, topic: 'databases', setup: USERS,
    code: 'SELECT COUNT(*), COUNT(email)\nFROM users;',
    choices: ['3, 3', '2, 2', '3, 2', '3, NULL'], answer: 2,
    why: 'COUNT(*) counts the rows. COUNT(email) counts only the rows where email is not NULL. Bibek has no email.',
  },
  {
    id: 'ps-not-equal-null', level: 1, topic: 'databases', setup: USERS,
    code: "SELECT name\nFROM users\nWHERE city <> 'Patan'\nORDER BY id;",
    choices: ['Bibek / Chandra', 'Bibek', 'Asha / Bibek / Chandra', 'no rows'], answer: 1,
    why: 'The city of Chandra is NULL. NULL <> \'Patan\' gives NULL, and that is not true, so the row is not shown. Add OR city IS NULL to get him.',
    pic: { kind: 'lanes', lanes: ['Row', "city <> 'Patan'", 'Result'], steps: [
      { put: [['Asha, Patan', 'Bibek, Pokhara', 'Chandra, NULL'], ['!false'], []], say: 'Patan is not different from Patan.' },
      { put: [['Asha, Patan', 'Bibek, Pokhara', 'Chandra, NULL'], ['!false', '+true'], ['+Bibek']], say: 'Pokhara is different. Bibek is in.' },
      { put: [['Asha, Patan', 'Bibek, Pokhara', 'Chandra, NULL'], ['!false', '+true', '!unknown (NULL)'], ['+Bibek']], say: 'WHERE keeps only "true". Unknown is not enough.' },
    ] },
  },
  {
    id: 'ps-null-plus', level: 1, topic: 'databases',
    setup: "CREATE TABLE prices (item TEXT, price INTEGER);\nINSERT INTO prices VALUES ('Pen',NULL);",
    code: 'SELECT price + 9, COALESCE(price, 0) + 9\nFROM prices;',
    choices: ['9, 9', 'NULL, 9', '0, 9', 'NULL, NULL'], answer: 1,
    why: 'Unknown plus 9 is still unknown, so the result is NULL. COALESCE gives the first value that is not NULL, here 0.',
  },
  {
    id: 'ps-and-or', level: 1, topic: 'databases',
    setup: "CREATE TABLE products (name TEXT, color TEXT, price INTEGER);\nINSERT INTO products VALUES ('Pen','red',50),('Lamp','blue',900),('Bag','red',1500),('Cup','blue',200);",
    code: "SELECT name\nFROM products\nWHERE color = 'red' OR color = 'blue' AND price < 500\nORDER BY name;",
    choices: ['Cup / Pen', 'Bag / Cup / Pen', 'Bag / Pen', 'Bag / Cup / Lamp / Pen'], answer: 1,
    why: 'AND is stronger than OR. So it means: red, or (blue and cheaper than 500). The red bag for 1500 is in. Use brackets to say what you mean.',
  },
  {
    id: 'ps-union', level: 1, topic: 'databases',
    setup: "CREATE TABLE a (city TEXT);\nCREATE TABLE b (city TEXT);\nINSERT INTO a VALUES ('Patan'),('Patan'),('Butwal');\nINSERT INTO b VALUES ('Butwal'),('Pokhara');",
    code: 'SELECT city FROM a\nUNION\nSELECT city FROM b\nORDER BY city;',
    choices: ['Butwal / Patan / Patan / Pokhara', 'Butwal / Butwal / Patan / Patan / Pokhara', 'Butwal / Patan / Pokhara', 'Butwal'], answer: 2,
    why: 'UNION removes every duplicate, also the two Patan rows inside the first table. UNION ALL gives 5 rows.',
  },
  {
    id: 'ps-distinct-pair', level: 1, topic: 'databases',
    setup: "CREATE TABLE visits (name TEXT, page TEXT);\nINSERT INTO visits VALUES ('Asha','home'),('Asha','home'),('Asha','cart'),('Bibek','home');",
    code: 'SELECT DISTINCT name, page\nFROM visits\nORDER BY name, page;',
    choices: ['Asha, cart / Asha, home / Bibek, home', 'Asha, cart / Bibek, home', 'Asha, home / Bibek, home', 'Asha, cart / Asha, home / Asha, home / Bibek, home'], answer: 0,
    why: 'DISTINCT works on the whole row, not on the first column. The pair Asha and home is there once, but Asha and cart is another pair.',
  },
  {
    id: 'ps-case', level: 1, topic: 'databases',
    setup: "CREATE TABLE marks (name TEXT, mark INTEGER);\nINSERT INTO marks VALUES ('Asha',92),('Bibek',65),('Chandra',NULL);",
    code: "SELECT name,\n       CASE WHEN mark >= 40 THEN 'pass'\n            WHEN mark >= 80 THEN 'very good'\n            ELSE 'fail' END AS result\nFROM marks\nORDER BY name;",
    choices: ['Asha, very good / Bibek, pass / Chandra, fail', 'Asha, pass / Bibek, pass / Chandra, fail', 'Asha, pass / Bibek, pass / Chandra, NULL', 'Asha, very good / Bibek, pass / Chandra, NULL'], answer: 1,
    why: 'CASE stops at the first condition that is true. 92 is already more than 40, so "very good" is never reached. NULL >= 40 is not true, so ELSE is used.',
  },
  // ---------- medium ----------
  {
    id: 'ps-left-join-where', level: 2, topic: 'databases', setup: ORDERS,
    code: "SELECT u.name, o.item\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.item = 'Phone';",
    choices: ['Asha, Phone', 'Asha, Phone / Bibek, NULL / Chandra, NULL', 'Asha, Phone / Chandra, NULL', 'no rows'], answer: 0,
    why: "WHERE runs after the join. For Chandra, item is NULL, and NULL = 'Phone' is not true. So this LEFT JOIN works like an INNER JOIN.",
    pic: { kind: 'lanes', lanes: ['After LEFT JOIN', "WHERE item = 'Phone'", 'Result'], steps: [
      { put: [['Asha, Phone', 'Asha, Lamp', 'Bibek, Lamp', 'Chandra, NULL'], [], []], say: 'First the join. All users are here.' },
      { put: [['+Asha, Phone', 'Asha, Lamp', 'Bibek, Lamp', 'Chandra, NULL'], ['+true'], ['+Asha gets Phone']], say: 'Then WHERE looks at each row.' },
      { put: [['+Asha, Phone', '!Asha, Lamp', '!Bibek, Lamp', '!Chandra, NULL'], ['+true', '!false: Lamp', '!unknown: NULL'], ['+Asha gets Phone']], say: 'WHERE throws the NULL rows away again.' },
    ] },
  },
  {
    id: 'ps-left-join-on', level: 2, topic: 'databases', setup: ORDERS,
    code: "SELECT u.name, o.item\nFROM users u\nLEFT JOIN orders o\n  ON o.user_id = u.id AND o.item = 'Phone'\nORDER BY u.id;",
    choices: ['Asha, Phone', 'Asha, Phone / Bibek, NULL / Chandra, NULL', 'Asha, Phone / Bibek, Lamp / Chandra, NULL', 'Asha, Phone / Asha, NULL / Bibek, NULL / Chandra, NULL'], answer: 1,
    why: 'In ON, the condition only decides which orders are partners. Every user stays. In WHERE, the same condition would remove Bibek and Chandra.',
  },
  {
    id: 'ps-group-having', level: 2, topic: 'databases',
    setup: "CREATE TABLE orders (city TEXT, amount INTEGER, paid INTEGER);\nINSERT INTO orders VALUES ('Patan',300,1),('Patan',200,1),('Pokhara',900,1),('Pokhara',100,0),('Butwal',400,0),('Butwal',500,0);",
    code: 'SELECT city, SUM(amount)\nFROM orders\nWHERE paid = 1\nGROUP BY city\nHAVING COUNT(*) > 1;',
    choices: ['Patan, 500 / Pokhara, 1000 / Butwal, 900', 'Patan, 500', 'Patan, 500 / Pokhara, 900', 'Patan, 500 / Pokhara, 1000'], answer: 1,
    why: 'WHERE first removes the orders that are not paid. Then Pokhara has only one order left, and Butwal has none. Only Patan has more than one.',
  },
  {
    id: 'ps-not-in-null', level: 2, topic: 'databases',
    setup: "CREATE TABLE users (id INTEGER, name TEXT);\nINSERT INTO users VALUES (1,'Asha'),(2,'Bibek'),(3,'Chandra');\nCREATE TABLE orders (id INTEGER, user_id INTEGER);\nINSERT INTO orders VALUES (51,1),(52,NULL);",
    code: 'SELECT name\nFROM users\nWHERE id NOT IN (SELECT user_id FROM orders);',
    choices: ['Bibek / Chandra', 'Asha', 'no rows', 'an error'], answer: 2,
    why: 'The list is (1, NULL). For Bibek the database asks: is 2 different from 1 and from NULL? The second part is unknown, so nobody is shown. Use NOT EXISTS.',
    pic: { kind: 'lanes', lanes: ['User', 'id <> 1', 'id <> NULL', 'Result'], steps: [
      { put: [['1 Asha'], ['!false'], ['unknown'], ['!out: Asha']], say: '1 is in the list. Out.' },
      { put: [['1 Asha', '2 Bibek'], ['!false', '+true: 2'], ['unknown', '!unknown for 2'], ['!out: Asha', '!out: Bibek']], say: 'True AND unknown is unknown. Out too.' },
      { put: [['1 Asha', '2 Bibek', '3 Chandra'], ['!false', '+true: 2', '+true: 3'], ['unknown', '!unknown for 2', '!unknown for 3'], ['!out: Asha', '!out: Bibek', '!out: Chandra']], say: 'One NULL in the list, and nobody is left.' },
    ] },
  },
  {
    id: 'ps-ranks', level: 2, topic: 'databases', setup: STAFF,
    code: 'SELECT name,\n       RANK() OVER (ORDER BY pay DESC),\n       DENSE_RANK() OVER (ORDER BY pay DESC)\nFROM staff\nORDER BY pay DESC, name;',
    choices: ['Asha, 1, 1 / Bibek, 1, 1 / Chandra, 3, 2 / Dipa, 4, 3', 'Asha, 1, 1 / Bibek, 2, 1 / Chandra, 3, 2 / Dipa, 4, 3', 'Asha, 1, 1 / Bibek, 1, 1 / Chandra, 2, 3 / Dipa, 3, 4', 'Asha, 1, 1 / Bibek, 1, 1 / Chandra, 2, 2 / Dipa, 3, 3'], answer: 0,
    why: 'Two people share place 1. RANK then leaves out place 2, like in sport. DENSE_RANK has no gap.',
    pic: { kind: 'lanes', lanes: ['Sorted', 'RANK', 'DENSE_RANK'], steps: [
      { put: [['Asha 900', 'Bibek 900'], ['1', '1 again'], ['one', 'one again']], say: 'The same pay gets the same place.' },
      { put: [['Asha 900', 'Bibek 900', 'Chandra 700'], ['1', '1 again', '3'], ['one', 'one again', 'two']], say: 'RANK jumps to 3. DENSE_RANK goes to 2.' },
      { put: [['Asha 900', 'Bibek 900', 'Chandra 700', 'Dipa 600'], ['1', '1 again', '3', '4'], ['one', 'one again', 'two', 'three']], say: 'RANK: 1, 1, 3, 4. DENSE_RANK: 1, 1, 2, 3.' },
    ] },
  },
  {
    id: 'ps-avg-null', level: 2, topic: 'databases',
    setup: "CREATE TABLE marks (name TEXT, mark INTEGER);\nINSERT INTO marks VALUES ('Asha',90),('Bibek',60),('Chandra',NULL);",
    code: 'SELECT SUM(mark) / COUNT(mark),\n       SUM(mark) / COUNT(*)\nFROM marks;',
    choices: ['75, 75', '50, 50', 'NULL, NULL', '75, 50'], answer: 3,
    why: 'SUM and COUNT(mark) skip NULL: 150 / 2 = 75. COUNT(*) counts Chandra too: 150 / 3 = 50. AVG(mark) works like the first one.',
  },
  {
    id: 'ps-integer-division', level: 2, topic: 'databases',
    setup: 'CREATE TABLE t (won INTEGER, played INTEGER);\nINSERT INTO t VALUES (3,4);',
    code: 'SELECT won / played, won * 1.0 / played\nFROM t;',
    choices: ['0.75, 0.75', '0, 0.75', '1, 0.75', '0, 0'], answer: 1,
    why: 'In SQLite and PostgreSQL, a whole number divided by a whole number gives a whole number: 0. Multiply by 1.0 first. MySQL gives 0.75 for both.',
  },
  {
    id: 'ps-self-join-pairs', level: 2, topic: 'databases',
    setup: "CREATE TABLE players (id INTEGER, name TEXT);\nINSERT INTO players VALUES (1,'Asha'),(2,'Bibek'),(3,'Chandra');",
    code: 'SELECT a.name, b.name\nFROM players a\nJOIN players b ON a.id < b.id\nORDER BY a.id, b.id;',
    choices: ['Asha, Bibek / Bibek, Chandra', 'Asha, Bibek / Asha, Chandra / Bibek, Asha / Bibek, Chandra / Chandra, Asha / Chandra, Bibek', 'Asha, Asha / Bibek, Bibek / Chandra, Chandra', 'Asha, Bibek / Asha, Chandra / Bibek, Chandra'], answer: 3,
    why: 'The table is joined with itself. a.id < b.id gives each pair one time: nobody plays against himself, and Bibek and Asha is not repeated.',
  },
  {
    id: 'ps-rollback', level: 2, topic: 'databases',
    setup: "CREATE TABLE accounts (name TEXT, money INTEGER);\nINSERT INTO accounts VALUES ('Asha',500),('Bibek',200);",
    code: "BEGIN;\nUPDATE accounts SET money = money - 100 WHERE name = 'Asha';\nUPDATE accounts SET money = money + 100 WHERE name = 'Bibek';\nROLLBACK;\nSELECT name, money FROM accounts ORDER BY name;",
    choices: ['Asha, 400 / Bibek, 300', 'Asha, 400 / Bibek, 200', 'Asha, 500 / Bibek, 200', 'no rows'], answer: 2,
    why: 'ROLLBACK takes back every change since BEGIN. With COMMIT, the result is 400 and 300.',
  },
  {
    id: 'ps-join-double', level: 2, topic: 'databases',
    setup: "CREATE TABLE orders (id INTEGER, delivery INTEGER);\nINSERT INTO orders VALUES (51,100),(52,50);\nCREATE TABLE items (order_id INTEGER, item TEXT);\nINSERT INTO items VALUES (51,'Pen'),(51,'Lamp'),(51,'Cup'),(52,'Bag');",
    code: 'SELECT SUM(o.delivery)\nFROM orders o\nJOIN items i ON i.order_id = o.id;',
    choices: ['150', '350', '100', '600'], answer: 1,
    why: 'Order 51 has three items, so the join repeats it three times: 100 + 100 + 100 + 50. Add up the orders before the join, or in a subquery.',
    pic: { kind: 'lanes', lanes: ['orders', 'After the join', 'SUM'], steps: [
      { put: [['51: 100', '52: 50'], [], ['you want 150']], say: 'Two orders. The delivery costs 150 in total.' },
      { put: [['51: 100', '52: 50'], ['51, 100, Pen', '51, 100, Lamp', '51, 100, Cup', '52, 50, Bag'], ['you want 150']], say: 'The join repeats order 51, one time for each item.' },
      { put: [['51: 100', '52: 50'], ['!51, 100, Pen', '!51, 100, Lamp', '!51, 100, Cup', '52, 50, Bag'], ['you want 150', '!you get 350']], say: '100 is counted three times.' },
    ] },
  },
  // ---------- hard ----------
  {
    id: 'ps-running-ties', level: 3, topic: 'databases',
    setup: 'CREATE TABLE sales (day INTEGER, amount INTEGER);\nINSERT INTO sales VALUES (1,10),(2,20),(2,30),(3,40);',
    code: 'SELECT day, amount,\n       SUM(amount) OVER (ORDER BY day)\nFROM sales\nORDER BY day, amount;',
    choices: ['1, 10, 10 / 2, 20, 30 / 2, 30, 60 / 3, 40, 100', '1, 10, 10 / 2, 20, 60 / 2, 30, 60 / 3, 40, 100', '1, 10, 100 / 2, 20, 100 / 2, 30, 100 / 3, 40, 100', '1, 10, 10 / 2, 20, 20 / 2, 30, 30 / 3, 40, 40'], answer: 1,
    why: 'Rows with the same day are added together, because the normal frame is RANGE. For a sum row by row, write ORDER BY day, amount or ROWS UNBOUNDED PRECEDING.',
    pic: { kind: 'lanes', lanes: ['Row', 'Added until now', 'Running total'], steps: [
      { put: [['day 1: 10'], ['only day 1'], ['10']], say: 'Day 1: 10.' },
      { put: [['day 1: 10', 'day 2: 20', 'day 2: 30'], ['only day 1', 'day 1 and all of day 2'], ['10', '60', '60 again']], say: 'Both rows of day 2 are equal, so both are added.' },
      { put: [['day 1: 10', 'day 2: 20', 'day 2: 30', 'day 3: 40'], ['only day 1', 'day 1 and all of day 2', 'all days'], ['10', '60', '60 again', '100']], say: 'Equal days get the same total: 10, 60, 60, 100.' },
    ] },
  },
  {
    id: 'ps-correlated', level: 3, topic: 'databases',
    setup: "CREATE TABLE staff (name TEXT, team TEXT, pay INTEGER);\nINSERT INTO staff VALUES ('Asha','Sales',900),('Bibek','Sales',500),('Chandra','Web',800),('Dipa','Web',700),('Eka','Web',600);",
    code: 'SELECT s.name\nFROM staff s\nWHERE s.pay > (SELECT AVG(x.pay)\n               FROM staff x\n               WHERE x.team = s.team)\nORDER BY s.name;',
    choices: ['Asha / Chandra', 'Asha / Chandra / Dipa', 'Asha', 'Chandra'], answer: 0,
    why: 'The inner query runs for the team of each person. Sales has an average of 700, Web has 700. Dipa has exactly 700, and that is not more.',
  },
  {
    id: 'ps-cascade', level: 3, topic: 'databases',
    setup: 'PRAGMA foreign_keys = ON;\nCREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users(id) ON DELETE CASCADE);\nCREATE TABLE likes (id INTEGER PRIMARY KEY, post_id INTEGER REFERENCES posts(id) ON DELETE SET NULL);\nINSERT INTO users VALUES (1,\'Asha\'),(2,\'Bibek\');\nINSERT INTO posts VALUES (71,1),(72,1),(73,2);\nINSERT INTO likes VALUES (91,71),(92,73);',
    code: 'DELETE FROM users WHERE id = 1;\nSELECT (SELECT COUNT(*) FROM posts),\n       (SELECT COUNT(*) FROM likes),\n       (SELECT COUNT(post_id) FROM likes);',
    choices: ['3, 2, 2', '1, 1, 1', '1, 2, 1', '1, 2, 2'], answer: 2,
    why: 'CASCADE deletes both posts of Asha. SET NULL keeps the like of post 71, but its post_id becomes NULL, so COUNT(post_id) skips it.',
  },
];
