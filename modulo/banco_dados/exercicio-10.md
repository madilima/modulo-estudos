# Exercício 10 — Produtos da linha "Feminina"

> Base de prática: **Vestuário**. Praticando `INNER JOIN`.

---

## Enunciado

Vamos descobrir quais produtos pertencem a uma linha específica. Exiba todos os produtos da linha **"Feminina"**. Atenção:

- Faça um `INNER JOIN` entre as tabelas `produto` e `linha`.
- O filtro deve ser pelo nome da linha (`nome = 'Feminina'`). O banco diferencia maiúsculas de minúsculas.
- Retorne apenas as colunas da tabela de produtos (`id`, `nome`, `marca_id`, `linha_id`, `cor_id`, `data_criacao`, `data_exclusao`). Não retorne as colunas da tabela de linha.
- Ordene as linhas pelo `id` do produto em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT
  p.id, p.nome, p.marca_id, p.linha_id, p.cor_id, p.data_criacao, p.data_exclusao
FROM produto p
INNER JOIN linha l ON p.linha_id = l.id
WHERE l.nome = 'Feminina'
ORDER BY p.id ASC;
```

---

## Explicação

- `FROM produto p INNER JOIN linha l ON p.linha_id = l.id` → combina as tabelas `produto` e `linha`, relacionando cada produto com sua linha através de `linha_id = id`.
- `WHERE l.nome = 'Feminina'` → filtra apenas os registros cuja linha tenha exatamente o nome `'Feminina'` (respeitando maiúsculas/minúsculas).
- `SELECT p.id, p.nome, ...` → retorna somente as colunas da tabela `produto`, usando o alias `p` para deixar claro de qual tabela vêm os dados.
- `ORDER BY p.id ASC` → ordena o resultado pelo `id` do produto em ordem crescente.
