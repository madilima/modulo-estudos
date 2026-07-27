# Lesson 3 — Getting to Know the Databases

> The two databases used in the course: **Montergio** (lesson examples) and **Vestuário** (hands-on challenges), and how the exercises work.

---

## Example database: Montergio

The **Montergio** database is fictional and is used to demonstrate the concepts during the lessons. It contains several tables representing real-world information. Two stand out:

- **Pessoa** → first name, last name, nickname, occupation, CPF (tax ID), sex, date of birth, and living status.
- **Empresa** → trade name, line of business, opening date, closing status, and annual revenue.

### `Pessoa` table

- Has **about 45 thousand records**.
- Each record is identified by a **unique ID** (primary key), ensuring there are no duplicates.
- The data is **synthetic** — it does not correspond to real people, being used for learning purposes only.

### `Pessoa Característica` table

Complements the `Pessoa` table with additional data:

- Whether the person wears glasses
- Hair color
- Height
- Weight

Keeping this information in a separate table preserves the **organization of the data** and gives more flexibility in queries and analyses.

### Relationships between tables

The tables were structured to simulate real-world relationships. For example:

- A company can have **several owners**.
- An owner can be either an **individual or a legal entity**.

These relationships are what allow you to **connect data** across different tables (the basis for the upcoming JOINs).

---

## Practice database: Vestuário

For the hands-on challenges, we use a database that simulates the system of a **clothing store**. The idea is to apply the concepts in a new scenario and practice exploring unfamiliar tables.

### The data model

| Table | What it stores |
|---|---|
| `cliente` | Customer data (name, CPF, phone, city, status) |
| `produto` | Product catalog (creation/deletion dates and references) |
| `marca` / `linha` / `cor` | Product characteristics and attributes |
| `produto_preco` | Price history (cost, sale price, and validity period) |
| `pedido` / `pedido_item` | Record of sales and which products were purchased |
| `canal_venda` | Where the sale happened (physical store, website, app, etc.) |
| `cidade` / `estado` / `municipio` | Geographic data |

---

## How the exercises work

After the theory modules, you'll find **practice blocks**, where you must write the SQL command that solves the proposed problem.

- The validation system (*test case*) expects the query to return **exactly** the requested result.
- Because of that, pay attention to the **column names**, the **required filters**, and the **ordering** (`ORDER BY`) — the platform verifies the exactness of the data.

See the first solved challenges in [exercicio-1](exercicio-1.md), [exercicio-2](exercicio-2.md), and [exercicio-3](exercicio-3.md).
