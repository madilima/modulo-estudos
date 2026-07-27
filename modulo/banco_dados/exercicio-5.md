# Exercício 5 — Total de produtos por ano de criação

> Base de prática: **Vestuário**. Praticando `GROUP BY` com funções de data.

---

## Enunciado

A diretoria quer entender o volume de lançamentos. Mostre o **total de produtos** cadastrados agrupados por **ano de criação**. Atenção:

- Retorne duas colunas: `ano` (extraído da `data_criacao`) e `total` (quantidade de produtos).
- Ordene as linhas pelo `ano` em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT
  EXTRACT(YEAR FROM data_criacao) AS ano,
  COUNT(*) AS total
FROM produto
GROUP BY EXTRACT(YEAR FROM data_criacao)
ORDER BY ano ASC;
```

---

## Explicação

- `EXTRACT(YEAR FROM data_criacao) AS ano` → extrai apenas o **ano** da data de criação do produto.
- `COUNT(*) AS total` → conta quantos produtos existem em cada grupo (cada ano).
- `GROUP BY EXTRACT(YEAR FROM data_criacao)` → agrupa os registros pelo ano extraído.
- `ORDER BY ano ASC` → ordena o resultado pelo ano em ordem crescente.

> **Observação:** se o seu banco for MySQL, você também pode usar `YEAR(data_criacao)` no lugar de `EXTRACT(YEAR FROM data_criacao)`, que é mais direto:
>
> ```sql
> SELECT
>   YEAR(data_criacao) AS ano,
>   COUNT(*) AS total
> FROM produto
> GROUP BY YEAR(data_criacao)
> ORDER BY ano ASC;
> ```
