# Exercício 11 — Nome do produto, cor e linha

> Base de prática: **Vestuário**. Praticando múltiplos `INNER JOIN`.

---

## Enunciado

Agora vamos buscar descrições em múltiplas tabelas. Liste o **nome do produto** junto com o **nome da sua cor** e o **nome da sua linha**. Atenção:

- Você precisará fazer `JOIN` da tabela `produto` com as tabelas `cor` e `linha`.
- Os nomes das colunas no retorno devem ser obrigatoriamente (aliases): `produto`, `cor` e `linha`.
- Ordene as linhas em ordem alfabética por `produto`, depois por `cor` e depois por `linha`.

---

## Solução

```sql
SELECT
  p.nome AS produto,
  c.nome AS cor,
  l.nome AS linha
FROM produto p
INNER JOIN cor c ON p.cor_id = c.id
INNER JOIN linha l ON p.linha_id = l.id
ORDER BY produto ASC, cor ASC, linha ASC;
```

---

## Explicação

- `FROM produto p INNER JOIN cor c ON p.cor_id = c.id` → relaciona cada produto com sua respectiva cor.
- `INNER JOIN linha l ON p.linha_id = l.id` → relaciona cada produto com sua respectiva linha.
- `SELECT p.nome AS produto, c.nome AS cor, l.nome AS linha` → retorna os três nomes com os aliases exatos solicitados.
- `ORDER BY produto ASC, cor ASC, linha ASC` → ordena os resultados alfabeticamente, primeiro pelo nome do produto, depois pela cor e por fim pela linha.
