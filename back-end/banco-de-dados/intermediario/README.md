# SQL intermediário

O [resumo de banco de dados](../resumo.md) e as aulas cobrem o básico: criar tabelas, constraints, `SELECT`, `WHERE`, `GROUP BY`, `JOIN`, subqueries, views, transações e índices. Este módulo vai além, para o que aparece todo dia num sistema de verdade e em entrevistas:

| # | Tema | Arquivo |
|---|------|---------|
| 1 | `CASE`, `COALESCE`, `NULLIF`, `FILTER`, **CTEs** (`WITH`), CTE recursiva, `UNION` | [01-case-coalesce-e-cte.md](01-case-coalesce-e-cte.md) |
| 2 | **Window functions**: `OVER`, `PARTITION BY`, ranking, top N por grupo, acumulado, `LAG`, média móvel | [02-window-functions.md](02-window-functions.md) |
| 3 | Integridade, `RETURNING`, *upsert* (`ON CONFLICT`), transações na prática, índices e `EXPLAIN` | [03-integridade-transacoes-e-indices.md](03-integridade-transacoes-e-indices.md) |
| 4 | SQL dentro de um programa: **injeção de SQL**, consultas parametrizadas, transação no código, migrations | [04-sql-na-aplicacao.md](04-sql-na-aplicacao.md) |

Banco usado: **PostgreSQL 17**. Todas as consultas foram executadas e as saídas mostradas são reais. Nada aqui exige uma versão nova: tudo funciona também no PostgreSQL 13 do ambiente da disciplina. CTEs, window functions, `ON CONFLICT` e `RETURNING` também existem no SQLite e, com pequenas diferenças de escrita, no MySQL 8 e no SQL Server.

## A base de exemplo

Uma pequena loja virtual: clientes, categorias, produtos, pedidos e itens de pedido, mais uma tabela de funcionários para o exemplo de hierarquia. O script [`loja.sql`](loja.sql) cria tudo e pode ser rodado de novo quantas vezes quiser.

```
cliente 1───N pedido 1───N item_pedido N───1 produto N───1 categoria
```

Com o Postgres do [ambiente da disciplina](../ambiente.md) rodando no Docker:

```bash
docker exec -i postgres-estudos psql -U postgres < back-end/banco-de-dados/intermediario/loja.sql
```

`postgres-estudos` é o `container_name` do [docker-compose da disciplina](../ambiente.md); troque se o seu for outro. No PgAdmin ou no DBeaver, abra o arquivo e execute tudo.

Os capítulos 1 e 2 usam também esta view, que junta as tabelas e ignora os pedidos cancelados:

```sql
CREATE VIEW venda AS
SELECT p.id AS pedido_id, p.feito_em, c.nome AS cliente, cat.nome AS categoria,
       pr.nome AS produto, i.quantidade * i.preco_unitario AS valor
FROM pedido p
JOIN cliente c       ON c.id = p.cliente_id
JOIN item_pedido i   ON i.pedido_id = p.id
JOIN produto pr      ON pr.id = i.produto_id
JOIN categoria cat   ON cat.id = pr.categoria_id
WHERE p.status <> 'cancelado';
```
