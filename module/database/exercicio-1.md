# Exercise 1 — Customer names and phone numbers

> Practice database: **Vestuário**. Practicing `SELECT` and `ORDER BY`.

---

## Problem statement

Write a query that returns the **names and phone numbers** of all registered customers. Note:

- Return only the `nome` and `telefone` columns (exactly with those names).
- Sort the rows by the customer's `id` in **ascending** order (`ASC`).

---

## Solution

```sql
SELECT nome, telefone
FROM cliente
ORDER BY id ASC;
```

---

## Explanation

- `SELECT nome, telefone` → selects **only** the two requested columns, with exactly those names (avoiding `SELECT *`).
- `FROM cliente` → indicates the source table for the data.
- `ORDER BY id ASC` → sorts the result by the customer's `id` in **ascending** order. `ASC` is optional (it's the default), but it makes the intent explicit.
