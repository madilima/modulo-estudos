# Lesson 4 — Group Functions (Aggregation)

> Functions that compute over a set of rows: `COUNT`, `MIN`, `MAX`, `SUM`, and how to group with `GROUP BY` and filter groups with `HAVING`.

---

## What group functions are

**Group functions** (or aggregate functions) perform a calculation over a **set of rows** and return a single value. The most common are `COUNT` (count), `MIN` (minimum), `MAX` (maximum), and `SUM` (sum).

---

## Counting records — `COUNT`

```sql
SELECT COUNT(id) FROM tabela;
```

- `COUNT(id)` → counts how many rows exist, looking at the `id` column.
- **Warning:** don't use a column that allows **null** values (`NULL`), because rows with `NULL` in that column are **not counted**.

A common practice is to use `COUNT(1)` instead of `COUNT(*)`: both count **all** rows, but `1` is a fixed value that avoids depending on any particular column.

```sql
SELECT COUNT(1) FROM tabela;
```

---

## Minimum and maximum — `MIN` and `MAX`

```sql
SELECT MIN(faturamento) FROM EMPRESA;
SELECT MAX(faturamento) FROM EMPRESA;
```

- `MIN(faturamento)` → returns the **lowest** revenue in the table.
- `MAX(faturamento)` → returns the **highest** revenue in the table.

---

## Sum — `SUM`

```sql
SELECT SUM(faturamento) FROM EMPRESA;
```

`SUM(faturamento)` **adds up** the column value across all records — here, the total revenue of all companies.

---

## Grouping — `GROUP BY`

`GROUP BY` splits the rows into **groups** and applies the aggregate function to each group separately.

```sql
SELECT ramo_atuacao, SUM(faturamento)
FROM EMPRESA
GROUP BY ramo_atuacao;
```

- Groups the companies by `ramo_atuacao` (line of business) and sums the revenue **within each line of business**.
- **Important rule:** every column that appears in the projection (the `SELECT`) and is **not** inside an aggregate function must also be in the `GROUP BY`.

---

## Filtering groups — `HAVING`

`WHERE` filters **rows**; `HAVING` filters **groups** (the result of the aggregate functions).

```sql
SELECT proprietario_id, COUNT(telefone)
FROM TELEFONE
GROUP BY proprietario_id
HAVING COUNT(telefone) > 2;
```

- Groups by `proprietario_id` and counts each owner's phone numbers.
- `HAVING COUNT(telefone) > 2` → keeps only the owners with **more than two** phone numbers. This filter couldn't be in the `WHERE`, because it depends on the result of a group function.

---

## Extra examples

**Count of properties by neighborhood:**

```sql
SELECT bairro, COUNT(*)
FROM IMOVEIS
GROUP BY bairro;
```

**Revenue by line of business:**

```sql
SELECT ramo_atuacao, SUM(faturamento)
FROM EMPRESA
GROUP BY ramo_atuacao;
```
