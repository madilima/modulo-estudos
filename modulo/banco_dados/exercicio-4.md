# Exercício 4 — Quantidade de marcas distintas

> Base de prática: **Vestuário**. Praticando `COUNT` com `DISTINCT`.

---

## Enunciado

Precisamos saber a variedade do nosso catálogo. Escreva uma consulta que retorne a **quantidade de marcas diferentes** cadastradas na base, utilizando a tabela `produto`. Atenção:

- A coluna de retorno deve ter o alias **obrigatório** `qtd_marcas`.
- Retorne apenas **1 linha** com o valor total.

---

## Solução

```sql
SELECT COUNT(DISTINCT marca_id) AS qtd_marcas
FROM produto;
```

---

## Explicação

- `COUNT(DISTINCT marca_id)` → conta quantos valores **diferentes** (não repetidos) existem na coluna `marca_id`, ou seja, a quantidade de marcas distintas cadastradas.
- `AS qtd_marcas` → define o alias **obrigatório** para a coluna de retorno.
- Como `COUNT` é uma função de agregação **sem** `GROUP BY`, o resultado é sempre uma única linha com o valor total.
