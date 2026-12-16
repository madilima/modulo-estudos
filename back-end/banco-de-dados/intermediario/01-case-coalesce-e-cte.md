# 1. CASE, COALESCE e CTEs

**Resposta direta:** `CASE` é o `if` do SQL, dentro de uma consulta. `COALESCE(a, b)` devolve o primeiro valor que não é `NULL`. Uma **CTE** (`WITH nome AS (...)`) dá nome a uma consulta intermediária, para a consulta final ficar legível como uma sequência de passos. Uma CTE **recursiva** percorre hierarquias (organograma, categorias dentro de categorias, comentários com respostas).

Base: [`loja.sql`](loja.sql) e a view `venda` do [README](README.md).

## `CASE`

```sql
SELECT nome, preco,
       CASE
         WHEN preco < 30  THEN 'barato'
         WHEN preco < 100 THEN 'médio'
         ELSE 'caro'
       END AS faixa,
       CASE WHEN estoque = 0 THEN 'esgotado' ELSE estoque::text END AS estoque
FROM produto ORDER BY preco;
```

```
        nome        | preco  | faixa  | estoque
--------------------+--------+--------+----------
 Caneta gel (kit 6) |  24.50 | barato | esgotado
 Caderno pontilhado |  29.90 | barato | 40
 Dom Casmurro       |  39.90 | médio  | 12
 Torto Arado        |  64.90 | médio  | 5
 Fone bluetooth     | 189.00 | caro   | 7
 Teclado mecânico   | 349.00 | caro   | 3
```

- As condições são testadas **em ordem**; vale a primeira verdadeira. Por isso o `preco < 100` não precisa de `preco >= 30`.
- Sem `ELSE`, o que não cair em nenhum `WHEN` vira `NULL`.
- Todos os ramos precisam devolver o **mesmo tipo**. Por isso `estoque::text`: misturar `'esgotado'` (texto) com `estoque` (número) dá erro.
- `CASE` funciona em qualquer lugar onde cabe um valor: `SELECT`, `WHERE`, `ORDER BY`, `GROUP BY`, dentro de `SUM`.

### Contar por condição: `CASE` dentro do agregado e `FILTER`

```sql
SELECT COUNT(*) AS pedidos,
       COUNT(*) FILTER (WHERE status = 'cancelado') AS cancelados,
       SUM(CASE WHEN status IN ('pago', 'enviado') THEN 1 ELSE 0 END) AS validos
FROM pedido;
```

```
 pedidos | cancelados | validos
---------+------------+---------
       8 |          1 |       6
```

Um relatório com várias contagens em **uma** passada pela tabela, em vez de três consultas. `FILTER` é do PostgreSQL e do SQLite; o `SUM(CASE ...)` funciona em qualquer banco.

## `COALESCE` e `NULLIF`

```sql
SELECT nome, COALESCE(cidade, 'não informada') AS cidade FROM cliente WHERE id IN (3, 4);
```

```
     nome     |    cidade
--------------+---------------
 Carla Mendes | Porto Alegre
 Diego Rocha  | não informada
```

`NULLIF(a, b)` faz o contrário: devolve `NULL` se `a = b`. O uso clássico é evitar divisão por zero:

```sql
SELECT vendas / NULLIF(visitas, 0) AS conversao FROM ...;  -- visitas = 0 → NULL em vez de erro
```

Combinando os dois: `COALESCE(vendas / NULLIF(visitas, 0), 0)`.

## CTE: `WITH`

Pergunta: **quais clientes gastaram acima da média dos clientes?** (sem contar pedidos cancelados)

Com subqueries, ficaria uma consulta dentro da outra dentro da outra. Com CTE, vira uma receita em passos:

```sql
WITH totais AS (                                   -- passo 1: total de cada pedido
  SELECT p.id, p.cliente_id, SUM(i.quantidade * i.preco_unitario) AS total
  FROM pedido p JOIN item_pedido i ON i.pedido_id = p.id
  WHERE p.status <> 'cancelado'
  GROUP BY p.id, p.cliente_id
),
por_cliente AS (                                   -- passo 2: soma por cliente
  SELECT cliente_id, COUNT(*) AS pedidos, SUM(total) AS gasto
  FROM totais GROUP BY cliente_id
)
SELECT c.nome, pc.pedidos, pc.gasto                -- passo 3: acima da média
FROM por_cliente pc JOIN cliente c ON c.id = pc.cliente_id
WHERE pc.gasto > (SELECT AVG(gasto) FROM por_cliente)
ORDER BY pc.gasto DESC;
```

```
     nome     | pedidos | gasto
--------------+---------+--------
 Carla Mendes |       2 | 583.40
```

- Várias CTEs separadas por vírgula; cada uma pode usar as anteriores.
- A CTE existe **só** durante aquela consulta. Para reaproveitar em outras consultas, crie uma `VIEW`.
- Para depurar, troque o `SELECT` final por `SELECT * FROM totais` e veja o passo intermediário.

💡 CTE × subquery × view: o resultado é o mesmo; a diferença é **legibilidade** e **reuso**. Subquery para algo pequeno e de uso único; CTE para consultas em etapas; view para algo que várias consultas usam.

## CTE recursiva: hierarquias

A tabela `funcionario` guarda o chefe de cada pessoa (`chefe_id`). Para montar o organograma inteiro:

```sql
WITH RECURSIVE hierarquia AS (
  -- ponto de partida: quem não tem chefe
  SELECT id, nome, chefe_id, 1 AS nivel, nome::text AS caminho
  FROM funcionario WHERE chefe_id IS NULL

  UNION ALL

  -- passo: quem tem como chefe alguém que já está no resultado
  SELECT f.id, f.nome, f.chefe_id, h.nivel + 1, h.caminho || ' > ' || f.nome
  FROM funcionario f JOIN hierarquia h ON f.chefe_id = h.id
)
SELECT nivel, caminho FROM hierarquia ORDER BY caminho;
```

```
 nivel |                                caminho
-------+-----------------------------------------------------------------------
     1 | Marta (diretora)
     2 | Marta (diretora) > Paulo (vendas)
     3 | Marta (diretora) > Paulo (vendas) > Sofia (vendas)
     2 | Marta (diretora) > Rita (tecnologia)
     3 | Marta (diretora) > Rita (tecnologia) > Téo (suporte)
     4 | Marta (diretora) > Rita (tecnologia) > Téo (suporte) > Vera (suporte)
```

O banco roda a primeira parte, depois aplica a segunda parte sobre o que acabou de encontrar, de novo e de novo, até uma rodada não trazer ninguém novo.

⚠️ Se os dados tiverem um ciclo (A chefe de B, B chefe de A), a recursão não para. Limite com uma condição como `WHERE h.nivel < 20`.

## Encontrando o que **não** existe: `LEFT JOIN ... IS NULL`

Clientes que nunca compraram:

```sql
SELECT c.nome
FROM cliente c LEFT JOIN pedido p ON p.cliente_id = c.id
WHERE p.id IS NULL;
```

```
    nome
-------------
 Diego Rocha
```

O `LEFT JOIN` mantém todos os clientes; quem não tem pedido fica com as colunas de `pedido` em `NULL`. O mesmo resultado sai com `WHERE NOT EXISTS (SELECT 1 FROM pedido p WHERE p.cliente_id = c.id)`.

## `UNION` e `UNION ALL`

Empilha resultados de consultas com as **mesmas colunas**:

```sql
SELECT nome, 'cliente' AS tipo FROM cliente WHERE cidade = 'Porto Alegre'
UNION ALL
SELECT nome, 'funcionário' FROM funcionario WHERE chefe_id = 1;
```

```
       nome        |    tipo
-------------------+-------------
 Ana Souza         | cliente
 Carla Mendes      | cliente
 Paulo (vendas)    | funcionário
 Rita (tecnologia) | funcionário
```

`UNION` remove linhas repetidas (e por isso é mais lento); `UNION ALL` mantém tudo. Use `UNION ALL` a não ser que precise tirar duplicatas.

## Exercícios

1. Liste os pedidos com uma coluna `situacao`: "concluído" para enviado, "em andamento" para aberto ou pago, "cancelado" para cancelado.
2. Com uma CTE, mostre o ticket médio (valor médio por pedido) de cada categoria de produto.
3. Liste os produtos que nunca foram vendidos.

<details>
<summary>Ver respostas</summary>

```sql
-- 1
SELECT id, status,
       CASE status
         WHEN 'enviado'   THEN 'concluído'
         WHEN 'cancelado' THEN 'cancelado'
         ELSE 'em andamento'
       END AS situacao
FROM pedido;

-- 2
WITH por_pedido_categoria AS (
  SELECT pedido_id, categoria, SUM(valor) AS valor
  FROM venda GROUP BY pedido_id, categoria
)
SELECT categoria, ROUND(AVG(valor), 2) AS ticket_medio
FROM por_pedido_categoria GROUP BY categoria;

-- 3
SELECT pr.nome
FROM produto pr
WHERE NOT EXISTS (SELECT 1 FROM item_pedido i WHERE i.produto_id = pr.id);
```

O `CASE status WHEN ...` (forma "simples") compara uma coluna com valores; a forma com `CASE WHEN condição` aceita qualquer condição. Na base de exemplo, todos os produtos já foram vendidos: o exercício 3 devolve zero linhas.
</details>
