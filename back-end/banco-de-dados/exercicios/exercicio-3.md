# Exercício 3 — Preços com valor de venda acima de 100

> Base de prática: **Vestuário**. Praticando `WHERE` com filtro numérico.

---

## Enunciado

Exiba todos os registros de preços em que o **valor de venda** do produto seja maior que 100. Atenção:

- Retorne as colunas `id`, `produto_id`, `valor_custo`, `valor_venda`, `data_inicial`, `data_final` e `ativo` da tabela `produto_preco`.
- O filtro numérico deve ser **estritamente maior** que 100.
- Ordene os resultados pelo `id` da tabela em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT id, produto_id, valor_custo, valor_venda, data_inicial, data_final, ativo
FROM produto_preco
WHERE valor_venda > 100
ORDER BY id ASC;
```

---

## Explicação

- `SELECT id, produto_id, valor_custo, valor_venda, data_inicial, data_final, ativo` → retorna exatamente as colunas solicitadas da tabela `produto_preco`.
- `WHERE valor_venda > 100` → filtra apenas os registros com valor de venda **estritamente** maior que 100. O operador `>` **não inclui** o valor 100 (para incluí-lo, seria `>=`).
- `ORDER BY id ASC` → ordena os resultados pelo `id` em ordem crescente.
