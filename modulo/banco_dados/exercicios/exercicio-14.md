# Exercício 14 — Produtos que já foram vendidos

> Base de prática: **Vestuário**. Praticando *subqueries* com o operador `IN`.

---

## Enunciado

Existem produtos cadastrados que nunca foram vendidos. Sua missão é listar os `id` e nomes apenas dos produtos que já tiveram **pelo menos um item vendido**. Atenção:

- Use uma subquery com o operador `IN` buscando os IDs dos produtos na tabela `pedido_item`.
- Retorne as colunas `id` e `nome` da tabela `produto`.
- Ordene os resultados pelo `id` do produto em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT id, nome
FROM produto
WHERE id IN (SELECT produto_id FROM pedido_item)
ORDER BY id ASC;
```

---

## Explicação

- `(SELECT produto_id FROM pedido_item)` → subquery que retorna todos os IDs de produtos que aparecem em pelo menos um item de pedido, ou seja, que já foram vendidos.
- `WHERE id IN (subquery)` → filtra apenas os produtos da tabela `produto` cujo `id` esteja presente nessa lista.
- `ORDER BY id ASC` → ordena o resultado pelo `id` em ordem crescente.
