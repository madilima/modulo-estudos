# Exercise 2 — Products created from 2020 onward

> Practice database: **Vestuário**. Practicing `WHERE` with a date filter.

---

## Problem statement

We need to identify the newest products in the catalog. Select all products created **from the year 2020 onward (inclusive)**. Note:

- Return the columns `id`, `nome`, `marca_id`, `linha_id`, `cor_id`, `data_criacao`, and `data_exclusao`.
- The filter must consider dates **greater than or equal to** `'2020-01-01'`.
- Sort the results by the product's `id` in **ascending** order (`ASC`).

---

## Solution

```sql
SELECT id, nome, marca_id, linha_id, cor_id, data_criacao, data_exclusao
FROM produto
WHERE data_criacao >= '2020-01-01'
ORDER BY id ASC;
```

---

## Explanation

- `SELECT id, nome, marca_id, linha_id, cor_id, data_criacao, data_exclusao` → returns exactly the requested columns.
- `WHERE data_criacao >= '2020-01-01'` → filters products created from January 1st, 2020 onward. The `>=` operator **includes** the boundary date itself.
- `ORDER BY id ASC` → sorts the results by `id` in ascending order.

> **Note:** if `data_criacao` is of type `DATETIME`/`TIMESTAMP` rather than `DATE`, the comparison with `'2020-01-01'` still works, since the database interprets it as `'2020-01-01 00:00:00'`.
