# 2. Window functions

**Resposta direta:** uma *window function* calcula algo sobre um **grupo de linhas relacionadas à linha atual**, sem juntar essas linhas numa só como o `GROUP BY` faz. É o que permite, na mesma consulta, mostrar cada produto **e** o total da categoria dele, numerar um ranking, pegar o "top 3 de cada grupo", calcular o acumulado do mês ou comparar com a linha anterior.

A sintaxe é sempre `funcao() OVER (PARTITION BY ... ORDER BY ...)`.

Base: [`loja.sql`](loja.sql) e a view `venda` do [README](README.md).

## `GROUP BY` × `OVER`

- `GROUP BY categoria` → **uma linha por categoria**. Os detalhes somem.
- `SUM(...) OVER (PARTITION BY categoria)` → **todas as linhas continuam**, e cada uma ganha o total da sua categoria ao lado.

```sql
SELECT categoria, produto, SUM(valor) AS vendido,
       SUM(SUM(valor)) OVER (PARTITION BY categoria) AS total_categoria,
       ROUND(100 * SUM(valor) / SUM(SUM(valor)) OVER (PARTITION BY categoria), 1) AS pct
FROM venda
GROUP BY categoria, produto
ORDER BY categoria, vendido DESC;
```

```
  categoria  |      produto       | vendido | total_categoria | pct
-------------+--------------------+---------+-----------------+------
 Eletrônicos | Fone bluetooth     |  368.00 |          717.00 | 51.3
 Eletrônicos | Teclado mecânico   |  349.00 |          717.00 | 48.7
 Livros      | Torto Arado        |  129.80 |          249.50 | 52.0
 Livros      | Dom Casmurro       |  119.70 |          249.50 | 48.0
 Papelaria   | Caderno pontilhado |  179.40 |          252.90 | 70.9
 Papelaria   | Caneta gel (kit 6) |   73.50 |          252.90 | 29.1
```

O `SUM(SUM(valor))` assusta, mas lê-se de dentro para fora: o `SUM(valor)` de dentro é o do `GROUP BY` (total por produto); o de fora, com `OVER`, soma esses totais dentro de cada categoria. Window functions rodam **depois** do `GROUP BY`.

## As partes do `OVER`

| Parte | Faz | Sem ela |
|-------|-----|---------|
| `PARTITION BY x` | divide em grupos; o cálculo recomeça em cada grupo | uma janela só, com todas as linhas |
| `ORDER BY y` | ordena dentro do grupo (necessário para ranking, `LAG`, acumulado) | sem ordem |
| `ROWS BETWEEN ...` | quais linhas entram na conta (*frame*) | com `ORDER BY`: do início até a linha atual |

## Ranking: `ROW_NUMBER`, `RANK`, `DENSE_RANK`

```sql
SELECT cliente, COUNT(DISTINCT pedido_id) AS pedidos,
       ROW_NUMBER() OVER (ORDER BY COUNT(DISTINCT pedido_id) DESC) AS row_number,
       RANK()       OVER (ORDER BY COUNT(DISTINCT pedido_id) DESC) AS rank,
       DENSE_RANK() OVER (ORDER BY COUNT(DISTINCT pedido_id) DESC) AS dense_rank
FROM venda GROUP BY cliente ORDER BY pedidos DESC, cliente;
```

```
   cliente    | pedidos | row_number | rank | dense_rank
--------------+---------+------------+------+------------
 Ana Souza    |       3 |          1 |    1 |          1
 Carla Mendes |       2 |          2 |    2 |          2
 Bruno Lima   |       1 |          3 |    3 |          3
 Elisa Prado  |       1 |          4 |    3 |          3
```

Bruno e Elisa empataram:

| Função | Empate | Depois do empate |
|--------|--------|------------------|
| `ROW_NUMBER` | números diferentes (desempata de forma arbitrária) | segue: 3, 4, **5** |
| `RANK` | mesmo número | **pula**: 3, 3, **5** (como no pódio) |
| `DENSE_RANK` | mesmo número | não pula: 3, 3, **4** |

## Top N por grupo

Uma pergunta clássica de entrevista: **o produto mais vendido de cada categoria**. Com `GROUP BY` sozinho não dá. Com window function:

```sql
SELECT categoria, produto, vendido FROM (
  SELECT categoria, produto, SUM(valor) AS vendido,
         ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY SUM(valor) DESC) AS posicao
  FROM venda GROUP BY categoria, produto
) ranking
WHERE posicao = 1;
```

```
  categoria  |      produto       | vendido
-------------+--------------------+---------
 Eletrônicos | Fone bluetooth     |  368.00
 Livros      | Torto Arado        |  129.80
 Papelaria   | Caderno pontilhado |  179.40
```

⚠️ Não dá para filtrar uma window function direto no `WHERE` (`WHERE ROW_NUMBER() OVER (...) = 1` é erro), porque o `WHERE` roda antes dela. Por isso a subquery (ou CTE) em volta. Para "top 3", troque por `posicao <= 3`; para incluir os empates, use `RANK`.

## Acumulado, mês anterior e variação

```sql
WITH mensal AS (
  SELECT to_char(feito_em, 'YYYY-MM') AS mes, SUM(valor) AS faturamento
  FROM venda GROUP BY 1
)
SELECT mes, faturamento,
       SUM(faturamento) OVER (ORDER BY mes) AS acumulado,
       LAG(faturamento) OVER (ORDER BY mes) AS mes_anterior,
       ROUND(100 * (faturamento - LAG(faturamento) OVER (ORDER BY mes))
             / LAG(faturamento) OVER (ORDER BY mes), 1) AS variacao_pct
FROM mensal ORDER BY mes;
```

```
   mes   | faturamento | acumulado | mes_anterior | variacao_pct
---------+-------------+-----------+--------------+--------------
 2026-10 |      392.60 |    392.60 |              |
 2026-11 |      583.40 |    976.00 |       392.60 |         48.6
 2026-12 |      243.40 |   1219.40 |       583.40 |        -58.3
```

- `SUM(...) OVER (ORDER BY mes)` é o **acumulado**: com `ORDER BY`, a janela vai do começo até a linha atual.
- `LAG(coluna)` pega o valor da linha **anterior**; `LEAD(coluna)`, da **próxima**. `LAG(coluna, 2)` volta duas linhas; `LAG(coluna, 1, 0)` usa 0 quando não existe anterior.
- `GROUP BY 1` agrupa pela primeira coluna do `SELECT`.

### Intervalo entre compras de cada cliente

```sql
SELECT cliente, pedido_id, feito_em,
       feito_em - LAG(feito_em) OVER (PARTITION BY cliente ORDER BY feito_em) AS dias_desde_anterior
FROM (SELECT DISTINCT cliente, pedido_id, feito_em FROM venda) p
ORDER BY cliente, feito_em;
```

```
   cliente    | pedido_id |  feito_em  | dias_desde_anterior
--------------+-----------+------------+---------------------
 Ana Souza    |         1 | 2026-10-02 |
 Ana Souza    |         3 | 2026-10-20 |                  18
 Ana Souza    |         7 | 2026-12-01 |                  42
 Bruno Lima   |         2 | 2026-10-05 |
 Carla Mendes |         4 | 2026-11-03 |
 Carla Mendes |         6 | 2026-11-25 |                  22
 Elisa Prado  |         8 | 2026-12-08 |
```

O `PARTITION BY cliente` faz o `LAG` recomeçar em cada cliente: a primeira compra de cada um não tem anterior.

## Média móvel: o *frame*

```sql
SELECT pedido_id, feito_em, SUM(valor) AS total,
       ROUND(AVG(SUM(valor)) OVER (ORDER BY feito_em ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS media_3_pedidos
FROM venda GROUP BY pedido_id, feito_em ORDER BY feito_em;
```

```
 pedido_id |  feito_em  | total  | media_3_pedidos
-----------+------------+--------+-----------------
         1 | 2026-10-02 |  99.70 |           99.70
         2 | 2026-10-05 | 179.00 |          139.35
         3 | 2026-10-20 | 113.90 |          130.87
         4 | 2026-11-03 | 438.70 |          243.87
         6 | 2026-11-25 | 144.70 |          232.43
         7 | 2026-12-01 |  29.90 |          204.43
         8 | 2026-12-08 | 213.50 |          129.37
```

`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` = a linha atual e as duas anteriores. Suaviza picos e mostra a tendência. Outras janelas: `UNBOUNDED PRECEDING` (desde o início), `1 FOLLOWING` (a próxima).

## Funções de janela mais usadas

| Função | Devolve |
|--------|---------|
| `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()` | a posição |
| `NTILE(4)` | em qual quartil (1 a 4) a linha está |
| `LAG(x)`, `LEAD(x)` | valor da linha anterior / seguinte |
| `FIRST_VALUE(x)`, `LAST_VALUE(x)` | o primeiro / último valor da janela |
| `SUM`, `AVG`, `COUNT`, `MIN`, `MAX` com `OVER` | o agregado da janela, sem juntar as linhas |

## Exercícios

1. Para cada pedido, mostre o total e a porcentagem que ele representa do total gasto pelo cliente.
2. Mostre os 2 clientes que mais gastaram em cada mês.
3. Numere os pedidos de cada cliente (1º, 2º, 3º pedido) e mostre só os primeiros pedidos de cada um.

<details>
<summary>Ver respostas</summary>

```sql
-- 1
SELECT cliente, pedido_id, SUM(valor) AS total,
       ROUND(100 * SUM(valor) / SUM(SUM(valor)) OVER (PARTITION BY cliente), 1) AS pct_do_cliente
FROM venda GROUP BY cliente, pedido_id ORDER BY cliente, pedido_id;

-- 2
SELECT mes, cliente, gasto FROM (
  SELECT to_char(feito_em, 'YYYY-MM') AS mes, cliente, SUM(valor) AS gasto,
         RANK() OVER (PARTITION BY to_char(feito_em, 'YYYY-MM') ORDER BY SUM(valor) DESC) AS posicao
  FROM venda GROUP BY 1, cliente
) r
WHERE posicao <= 2 ORDER BY mes, gasto DESC;

-- 3
WITH numerados AS (
  SELECT DISTINCT cliente, pedido_id, feito_em,
         DENSE_RANK() OVER (PARTITION BY cliente ORDER BY feito_em, pedido_id) AS ordem
  FROM venda
)
SELECT * FROM numerados WHERE ordem = 1;
```
</details>
