# Exercício 13 — Preços acima da média de venda

> Base de prática: **Vestuário**. Praticando *subqueries* na cláusula `WHERE`.

---

## Enunciado

Vamos usar uma subquery para calcular um valor dinâmico. Exiba os registros de preços em que o **valor de venda** seja maior que a **média geral** de todos os valores de venda cadastrados. Atenção:

- Consulte a tabela `produto_preco`.
- Retorne as colunas: `id`, `produto_id`, `valor_custo`, `valor_venda`, `data_inicial`, `data_final` e `ativo`.
- Adicione também mais duas condições no `WHERE`: o custo deve ocupar mais de 25% do valor de venda (`valor_custo / valor_venda > 0.25`) e o registro deve estar ativo (`ativo = 'S'`).
- Ordene pelo `id` da tabela em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT
  id, produto_id, valor_custo, valor_venda, data_inicial, data_final, ativo
FROM produto_preco
WHERE
  valor_venda > (SELECT AVG(valor_venda) FROM produto_preco)
  AND (valor_custo / valor_venda) > 0.25
  AND ativo = 'S'
ORDER BY id ASC;
```

---

## Explicação

- `(SELECT AVG(valor_venda) FROM produto_preco)` → subquery que calcula a **média geral** de todos os valores de venda cadastrados na tabela.
- `WHERE valor_venda > (subquery)` → filtra apenas os registros cujo valor de venda é **maior** que essa média.
- `AND (valor_custo / valor_venda) > 0.25` → garante que o custo represente **mais de 25%** do valor de venda.
- `AND ativo = 'S'` → garante que apenas registros ativos sejam retornados.
- `ORDER BY id ASC` → ordena o resultado pelo `id` em ordem crescente.
