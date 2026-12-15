# Lesson 2 — Working Environment with PostgreSQL and PgAdmin

> First steps inside PgAdmin: create a database, open the Query Tool, and run the basic SQL commands (CREATE, INSERT, SELECT, WHERE).

---

## Accessing PgAdmin

With the environment set up (see [ambiente](ambiente.md)), access PgAdmin at `http://localhost:5050/browser`. There you can see the server structure and manage your databases.

---

## Creating a database

1. **Right-click** the server and choose the option to create a new database.
2. Give the database a name (for example, `imdb`) and save.

### Accessing the Query Tool

After creating the database, **right-click** it and select **Query Tool**. This is the window where you type and run SQL commands.

---

## Creating a table

When creating a table, it's important to define a **primary key** — the column that uniquely identifies each record and prevents duplicates.

```sql
CREATE TABLE filme (
    posicao INT NOT NULL,
    titulo VARCHAR(255),
    ano INT,
    bilheteira DECIMAL,
    orcamento DECIMAL,
    PRIMARY KEY (posicao)
);
```

- `posicao INT NOT NULL` → integer column that **cannot be empty** (`NOT NULL`), since it will be the primary key.
- `titulo VARCHAR(255)` → text up to 255 characters.
- `bilheteira DECIMAL` / `orcamento DECIMAL` → numbers with decimal places (monetary values).
- `PRIMARY KEY (posicao)` → defines `posicao` as the table's **primary key**.

---

## Inserting data

```sql
INSERT INTO filme (posicao, titulo, ano, bilheteira, orcamento) VALUES
(1, 'Avatar', 2009, 2787965087, 237000000),
(2, 'Titanic', 1997, 2187463944, 200000000);
```

- `INSERT INTO filme (columns...) VALUES (...)` → inserts records by providing each column's value in the declared order.
- The comma-separated tuples let you insert **several movies at once**.

---

## Querying data

```sql
SELECT * FROM filme;
```

The `*` brings back **every column** of all records. Handy for exploring the table quickly (but see *Best practices* below).

### Filtering results with `WHERE`

```sql
SELECT * FROM filme WHERE ano = 2009;
```

The `WHERE` clause applies a **filter**: only the rows where the condition is true are returned — here, just the movies from 2009.

---

## Best practices

- **Avoid `SELECT *`** → whenever possible, specify only the columns you actually need. This improves performance and makes it clear what the query returns.
- **Use primary keys** → every table should have one, to guarantee the uniqueness of records and enable reliable relationships.
