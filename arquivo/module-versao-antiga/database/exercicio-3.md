# Exercise 3 — Prices with a sale value above 100

> Practice database: **Vestuário**. Practicing `WHERE` with a numeric filter.

---

## Problem statement

Display all price records where the product's **sale value** is greater than 100. Note:

- Return the columns `id`, `produto_id`, `valor_custo`, `valor_venda`, `data_inicial`, `data_final`, and `ativo` from the `produto_preco` table.
- The numeric filter must be **strictly greater** than 100.
- Sort the results by the table's `id` in **ascending** order (`ASC`).

---

## Solution

```sql
SELECT id, produto_id, valor_custo, valor_venda, data_inicial, data_final, ativo
FROM produto_preco
WHERE valor_venda > 100
ORDER BY id ASC;
```

---

## Explanation

- `SELECT id, produto_id, valor_custo, valor_venda, data_inicial, data_final, ativo` → returns exactly the requested columns from the `produto_preco` table.
- `WHERE valor_venda > 100` → filters only the records with a sale value **strictly** greater than 100. The `>` operator **does not include** the value 100 (to include it, you'd use `>=`).
- `ORDER BY id ASC` → sorts the results by `id` in ascending order.
