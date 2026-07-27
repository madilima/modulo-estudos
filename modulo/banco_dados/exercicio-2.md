# Exercício 2 — Produtos criados a partir de 2020

> Base de prática: **Vestuário**. Praticando `WHERE` com filtro de datas.

---

## Enunciado

Precisamos identificar os produtos mais novos do catálogo. Selecione todos os produtos criados **a partir do ano de 2020 (inclusive)**. Atenção:

- Retorne as colunas `id`, `nome`, `marca_id`, `linha_id`, `cor_id`, `data_criacao` e `data_exclusao`.
- O filtro deve considerar datas **maiores ou iguais** a `'2020-01-01'`.
- Ordene os resultados pelo `id` do produto em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT id, nome, marca_id, linha_id, cor_id, data_criacao, data_exclusao
FROM produto
WHERE data_criacao >= '2020-01-01'
ORDER BY id ASC;
```

---

## Explicação

- `SELECT id, nome, marca_id, linha_id, cor_id, data_criacao, data_exclusao` → retorna exatamente as colunas pedidas.
- `WHERE data_criacao >= '2020-01-01'` → filtra os produtos criados a partir de 1º de janeiro de 2020. O operador `>=` **inclui** a própria data limite.
- `ORDER BY id ASC` → ordena os resultados pelo `id` em ordem crescente.

> **Observação:** se `data_criacao` for do tipo `DATETIME`/`TIMESTAMP` em vez de `DATE`, a comparação com `'2020-01-01'` continua funcionando, pois o banco a interpreta como `'2020-01-01 00:00:00'`.
