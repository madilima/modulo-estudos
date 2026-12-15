# Introduction — SQL and Databases

> Summary of the introductory lesson: what SQL is, why it matters, and how the course is organized.

---

## Why learn SQL

SQL proficiency is essential for virtually every data-related role, because it is the language used to **query** and **manipulate** data stored in databases. Two areas stand out:

- **Backend Development** → SQL is the bridge between the application and the data it needs to read and write.
- **Data Roles** → Data Analyst, Data Engineer, and Data Scientist use SQL all the time to extract and transform information.

---

## Recommended technical skills

For effective learning in databases, a few skills help you understand the data flow and the importance of information to the business:

- **Analytical ability** → interpret numbers and see what they mean.
- **Investigative curiosity** → ask questions of the data and look for answers.
- **Comfort with calculations** → at ease with sums, averages, and proportions.
- **Storytelling with data** → turn results into a clear narrative.
- **Relating datasets (tables)** → connect information that lives in different tables.
- **Methodology and note-taking** → organize your reasoning and record the path taken.

---

## Course structure

The course is hands-on and covers, in the following order:

1. Concepts about **DBMS** (Database Management System) and **relational** databases.
2. Setting up the **working environment**.
3. SQL commands — queries, data manipulation, and group functions.
4. **JOINs** and relationships between datasets.
5. **DDL** and *constraint* concepts (primary key and foreign key).
6. **Data modeling**.
7. **Subqueries** and hands-on exercises.

---

## First SQL commands

Three essential commands that appear right from the start:

```sql
-- Creating a table
CREATE TABLE usuarios (
    id INT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100)
);

-- Inserting data
INSERT INTO usuarios (id, nome, email)
VALUES (1, 'André Nunes', 'andre@example.com');

-- Querying data
SELECT * FROM usuarios;
```

- `CREATE TABLE usuarios (...)` → **creates** the table structure, defining each column and its type. `id INT PRIMARY KEY` says `id` is an integer and the **primary key** (the unique identifier of each record); `VARCHAR(100)` stores text up to 100 characters.
- `INSERT INTO usuarios (...) VALUES (...)` → **inserts** a new record (a row) into the table, matching each value to its corresponding column.
- `SELECT * FROM usuarios;` → **queries** the data; the `*` brings back every column of every record in the table.
