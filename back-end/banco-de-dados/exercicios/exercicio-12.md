# Exercício 12 — Quantidade de cidades por estado

> Base de prática: **Vestuário**. Praticando `LEFT JOIN` com `GROUP BY`.

---

## Enunciado

Nem sempre temos todas as relações preenchidas, e o `LEFT JOIN` é perfeito para descobrirmos isso. Liste os nomes dos estados e **quantas cidades** estão registradas em cada um. Atenção:

- Relacione `cidade` com `estado` utilizando a coluna de UF (`cidade.uf = estado.uf`).
- É **obrigatório** incluir estados que não possuem nenhuma cidade cadastrada na base (estes devem aparecer com o valor `0`).
- Retorne as colunas com os aliases: `estado` (nome do estado) e `qtd_cidades`.
- Ordene as linhas alfabeticamente pelo nome do estado (`ASC`).

---

## Solução

```sql
SELECT
  e.nome AS estado,
  COUNT(c.uf) AS qtd_cidades
FROM estado e
LEFT JOIN cidade c ON c.uf = e.uf
GROUP BY e.nome
ORDER BY estado ASC;
```

---

## Explicação

- `FROM estado e LEFT JOIN cidade c ON c.uf = e.uf` → parte da tabela `estado` (que fica à esquerda) e traz as cidades correspondentes; estados sem cidades ainda aparecem, mas com valores nulos do lado de `cidade`.
- `COUNT(c.uf)` → conta apenas as linhas onde `c.uf` **não** é nulo, ou seja, conta as cidades de fato relacionadas. Isso garante que estados sem cidades tenham o resultado `0` (diferente de `COUNT(*)`, que contaria erroneamente `1` mesmo sem cidade).
- `GROUP BY e.nome` → agrupa o resultado por estado, para contar as cidades de cada um separadamente.
- `ORDER BY estado ASC` → ordena o resultado alfabeticamente pelo nome do estado.
