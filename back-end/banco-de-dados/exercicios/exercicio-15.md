# Exercício 15 — Estados sem cidades cadastradas

> Base de prática: **Vestuário**. Praticando *subqueries* com o operador `NOT IN`.

---

## Enunciado

Agora vamos usar uma subquery com `NOT IN` em uma situação mais controlada. Liste os estados que **não possuem nenhuma cidade** cadastrada. Atenção:

- Use a tabela `estado`.
- Compare a coluna `uf` da tabela `estado` com os valores de `uf` da tabela `cidade`.
- Na subquery, filtre `NULL` com `WHERE uf IS NOT NULL`.
- Retorne as colunas `id`, `nome` e `uf`.
- Ordene os resultados pelo `id` em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT id, nome, uf
FROM estado
WHERE uf NOT IN (SELECT uf FROM cidade WHERE uf IS NOT NULL)
ORDER BY id ASC;
```

---

## Explicação

- `(SELECT uf FROM cidade WHERE uf IS NOT NULL)` → subquery que retorna todas as UFs que possuem ao menos uma cidade cadastrada, excluindo valores nulos. O `WHERE uf IS NOT NULL` é importante porque `NOT IN` com `NULL` na lista faz a consulta **não retornar nenhuma linha**.
- `WHERE uf NOT IN (subquery)` → filtra apenas os estados cuja `uf` **não** aparece nessa lista, ou seja, estados sem nenhuma cidade cadastrada.
- `ORDER BY id ASC` → ordena o resultado pelo `id` em ordem crescente.
