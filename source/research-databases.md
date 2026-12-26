# What interviewers ask about databases

Search on 26 December 2026. It adds to `RESEARCH.md` (part "Data Science, Machine Learning, AI and Databases") and to the 78 reported questions with topic `databases` in `asked.js`. Those are not repeated here in full.

How sure: Glassdoor pages could not be opened directly, so their lines below come from the text that the search engine shows. Guides and blogs are lists by authors, not reports from candidates.

## Nepal

| Where | What is asked | Source |
|---|---|---|
| LIS Nepal | SQL queries, second highest GPA in a table, TRUNCATE and DELETE, database and ETL questions, then your CV | [1](https://www.glassdoor.com/Interview/LIS-Nepal-Interview-E1744410-RVW96845906.htm), [2](https://www.glassdoor.co.in/Interview/LIS-Nepal-Associate-Software-Developer-Interview-Questions-EI_IE1744410.0,9_KO10,38.htm) |
| Cedar Gate, Kathmandu and Lalitpur | Joins, "how would you make this case faster?", advanced SQL written live with a shared screen | [1](https://www.glassdoor.ca/Interview/Cedar-Gate-Technologies-Interview-E2893174-RVW96028970.htm), [2](https://www.glassdoor.ca/Interview/Cedar-Gate-Technologies-Interview-Questions-E2893174.htm) |
| Bajra Technologies | ACID, one SQL question with an inner join | [1](https://www.glassdoor.ca/Interview/BajraTechnologies-Interview-Questions-E1007052.htm) |
| Nabil Bank | Mostly database and SQL questions | [1](https://www.glassdoor.com/Interview/Nabil-Bank-Interview-E540287-RVW87066561.htm) |
| Nepal Rastra Bank, Assistant Director IT (syllabus) | DDL, DML, DCL; sorting; subqueries; views and rights; set operators; ER diagram; primary, foreign, candidate and alternate keys; 1NF to 4NF and BCNF; functions, procedures, triggers; transactions at the same time | [PDF, 2023](https://www.nrb.org.np/contents/uploads/2023/09/11-Assistant-Director-IT-Open-2080.pdf) |
| Kumari Job, guide for data analysts in Nepal, August 2026 | What is SQL, WHERE or HAVING, INNER or LEFT JOIN, CTE and window functions, find duplicates | [guide](https://www.kumarijob.com/blog/career-resources/data-analyst-interview-questions) |

No reports were found for SQLite questions in Nepal interviews. It appears in take-home tasks (`asked.js`).

## Most repeated (reports first, then guides)

| Question | Nepal | Abroad | Our answer |
|---|---|---|---|
| Types of joins | many | many | `gen-sql-joins` |
| Second or Nth highest salary | several | several | `gen-second-salary`, `ts-second-salary`, `ts-nth-salary` |
| ACID, transaction | several | several | `gen-acid`, `gen-transaction` |
| WHERE or HAVING | yes | yes | `gen-group-having` |
| DELETE, TRUNCATE, DROP | yes | yes | `db-delete-truncate-drop` |
| Stored procedure, function, trigger | several | guides | `db-procedure-trigger` |
| SQL or NoSQL, MySQL or MongoDB | yes | several | `gen-sql-nosql`, `db-nosql-kinds`, `db-document-vs-rows` |
| How does an index work; which columns; why not all | yes | several | `gen-index`, `db-btree`, `db-composite-index` |
| A query is slow | yes | several | `db-slow-query`, `db-explain`, `db-index-not-used` |
| Find duplicates | yes | yes | `ts-duplicates`, `ts-delete-duplicates` |
| Normal forms, keys | exams | guides | `gen-normalisation`, `db-normal-forms`, `db-keys` |
| Design the tables for … | yes | yes | `db-design-shop`, `db-relations` |
| SQL injection | yes | guides | `db-sql-injection` |
| Isolation levels, dirty read | no | several | `gen-isolation`, `db-read-anomalies` |
| Locks: optimistic or pessimistic, deadlock | no | yes | `db-optimistic-pessimistic`, `db-deadlock` |
| Partitioning or sharding, replication, CAP | no | yes | `db-partition-shard`, `db-replication`, `db-cap` |
| Clustered index; nested loop, hash and merge join | no | yes (Agoda) | `db-clustered-index`, `db-join-algorithms` |
| Embed or reference in MongoDB | no | guides | `db-embed-reference` |
| Connection pool, Redis | yes (Redis) | yes | `db-connection-pool`, `db-redis-cache` |

Guides used for the last check of the list: [Dataquest](https://www.dataquest.io/blog/sql-interview-questions/), [100 SQL questions](https://github.com/Devinterview-io/sql-interview-questions), [Indeed](https://in.indeed.com/career-advice/interviewing/data-analyst-sql-interview-questions), [DataCamp: DBMS](https://www.datacamp.com/blog/dbms-interview-questions), [Node.js and databases](https://namastedev.com/topics/databases-sql-nosql/database-interview-questions-nodejs).

## Versions and facts checked on this day

| Product | Newest | Page |
|---|---|---|
| PostgreSQL | 19.0 (19 November 2026) | [versions](https://www.postgresql.org/support/versioning/) |
| MySQL | 9.7.4.1 (24 November 2026); 9.7 and 8.4 have long support | [notes](https://dev.mysql.com/doc/relnotes/mysql/9.7/en/), [releases](https://dev.mysql.com/doc/refman/9.7/en/mysql-releases.html) |
| SQLite | 3.55.0 (7 December 2026) | [changes](https://sqlite.org/changes.html) |
| MongoDB | 9.0 | [notes](https://www.mongodb.com/docs/manual/release-notes/) |

- MySQL: no FULL JOIN in its [syntax](https://dev.mysql.com/doc/refman/9.7/en/join.html). TRUNCATE [commits by itself](https://dev.mysql.com/doc/refman/9.7/en/truncate-table.html). Normal isolation level: [REPEATABLE READ](https://dev.mysql.com/doc/refman/9.7/en/innodb-transaction-isolation-levels.html).
- MySQL has a VECTOR type, but the [distance function](https://dev.mysql.com/doc/refman/9.7/en/vector-functions.html) is not in the free version.
- PostgreSQL: TRUNCATE [can be rolled back](https://www.postgresql.org/docs/current/sql-truncate.html). Normal level: [READ COMMITTED](https://www.postgresql.org/docs/current/transaction-iso.html). It can sometimes [skip the first column](https://www.postgresql.org/docs/current/indexes-multicolumn.html) of an index.
- SQLite: [one writer at a time](https://sqlite.org/whentouse.html); foreign keys are [off until you turn them on](https://sqlite.org/foreignkeys.html).
- MongoDB: a document has at most [16 MB](https://www.mongodb.com/docs/manual/reference/limits/), and [transactions over several documents](https://www.mongodb.com/docs/manual/core/transactions/) exist.
