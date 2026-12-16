# 3. Integridade, transações e índices na prática

**Resposta direta:** deixe o **banco** garantir as regras que nunca podem ser quebradas (constraints: `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`). Agrupe operações que precisam acontecer juntas numa **transação** (`BEGIN` … `COMMIT`): ou tudo acontece, ou nada. Crie **índices** para as colunas usadas em `WHERE`, `JOIN` e `ORDER BY` das consultas frequentes, e confira com `EXPLAIN ANALYZE`.

Base: [`loja.sql`](loja.sql). O [resumo](../resumo.md#6-constraints) tem a sintaxe básica de cada constraint.

## Modelando a loja: as decisões

Veja o `CREATE TABLE` em [`loja.sql`](loja.sql). As decisões que valem para quase qualquer sistema:

| Decisão | Por quê |
|---------|---------|
| `id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY` | o jeito padrão SQL de id automático (substitui o antigo `SERIAL`) |
| `email ... NOT NULL UNIQUE` | dois clientes com o mesmo e-mail seria um bug: o banco impede |
| `preco NUMERIC(10, 2)` | dinheiro exato; nunca `REAL`/`FLOAT` |
| `CHECK (preco > 0)`, `CHECK (estoque >= 0)` | regras que nenhum programa pode furar |
| `status ... CHECK (status IN (...))` | só os valores válidos |
| `item_pedido.preco_unitario` | guarda o preço **na hora da compra**; se o produto mudar de preço amanhã, o pedido antigo não muda |
| `PRIMARY KEY (pedido_id, produto_id)` | chave composta: o mesmo produto não aparece duas vezes no mesmo pedido |
| `ON DELETE CASCADE` em `item_pedido` | apagar um pedido apaga os itens dele |
| sem `CASCADE` em `pedido.cliente_id` | apagar um cliente com pedidos é **bloqueado** |

## As constraints trabalhando

```sql
INSERT INTO cliente (nome, email) VALUES ('Outra Ana', 'ana@exemplo.com');
```

```
ERROR:  duplicate key value violates unique constraint "cliente_email_key"
DETAIL:  Key (email)=(ana@exemplo.com) already exists.
```

```sql
UPDATE produto SET estoque = estoque - 1 WHERE nome = 'Caneta gel (kit 6)';
```

```
ERROR:  new row for relation "produto" violates check constraint "produto_estoque_check"
DETAIL:  Failing row contains (4, Caneta gel (kit 6), 2, 24.50, -1).
```

```sql
DELETE FROM cliente WHERE id = 1;
```

```
ERROR:  update or delete on table "cliente" violates foreign key constraint "pedido_cliente_id_fkey" on table "pedido"
DETAIL:  Key (id)=(1) is still referenced from table "pedido".
```

Validar no programa é bom para dar mensagens amigáveis. Mas só a constraint garante a regra quando há **dois programas**, um script manual, uma importação ou duas requisições ao mesmo tempo.

## `RETURNING`: o que acabou de ser gravado

```sql
INSERT INTO cliente (nome, email, cidade) VALUES ('Fabi Costa', 'fabi@exemplo.com', 'Canoas')
RETURNING id, nome;
```

```
 id |    nome
----+------------
  6 | Fabi Costa
```

Sem `RETURNING`, o programa precisaria de uma segunda consulta para descobrir o `id` gerado. Funciona também com `UPDATE` e `DELETE` (PostgreSQL e SQLite; no SQL Server, `OUTPUT`).

## *Upsert*: inserir ou atualizar

"Se o cliente com esse e-mail não existe, crie; se existe, atualize a cidade":

```sql
INSERT INTO cliente (nome, email, cidade) VALUES ('Ana Souza', 'ana@exemplo.com', 'Gravataí')
ON CONFLICT (email) DO UPDATE SET cidade = EXCLUDED.cidade
RETURNING id, nome, cidade;
```

```
 id |   nome    |  cidade
----+-----------+----------
  1 | Ana Souza | Gravataí
```

- `ON CONFLICT (email)` precisa de uma constraint `UNIQUE` (ou chave primária) nessa coluna.
- `EXCLUDED` é a linha que **tentou** entrar.
- `ON CONFLICT DO NOTHING` simplesmente ignora o repetido (bom para importações).
- ❌ O jeito ingênuo, `SELECT` para ver se existe e depois `INSERT` ou `UPDATE`, falha quando duas requisições chegam ao mesmo tempo: as duas veem "não existe" e as duas inserem.

## Transações na prática

Fechar um pedido mexe em três tabelas. Se faltar estoque no meio, nada pode ficar pela metade:

```sql
BEGIN;
INSERT INTO pedido (cliente_id, feito_em) VALUES (4, '2026-12-16') RETURNING id;
INSERT INTO item_pedido (pedido_id, produto_id, quantidade, preco_unitario)
  SELECT currval(pg_get_serial_sequence('pedido', 'id')), id, 2, preco FROM produto WHERE id = 6;
UPDATE produto SET estoque = estoque - 2 WHERE id = 6 RETURNING nome, estoque;
COMMIT;
```

```
 id
----
  9

       nome       | estoque
------------------+---------
 Teclado mecânico |       1
```

Agora uma compra de 5 teclados, com só 1 no estoque:

```sql
BEGIN;
UPDATE produto SET estoque = estoque - 5 WHERE id = 6;
COMMIT;
```

```
BEGIN
ERROR:  new row for relation "produto" violates check constraint "produto_estoque_check"
DETAIL:  Failing row contains (6, Teclado mecânico, 3, 349.00, -4).
ROLLBACK
```

Depois de um erro, a transação fica "abortada": o `COMMIT` vira `ROLLBACK` e **nada** do que foi feito desde o `BEGIN` é gravado.

As garantias de uma transação têm um nome, **ACID**:

| Letra | Garantia |
|-------|----------|
| **A**tomicidade | tudo ou nada |
| **C**onsistência | as constraints valem no fim |
| **I**solamento | transações simultâneas não veem o trabalho pela metade umas das outras |
| **D**urabilidade | depois do `COMMIT`, sobrevive a uma queda de energia |

💡 O `CHECK (estoque >= 0)` + transação resolve o problema de duas pessoas comprando o último item ao mesmo tempo: a segunda transação falha, em vez de o estoque ficar negativo.

## Índices e `EXPLAIN`

Um índice é como o índice remissivo de um livro: em vez de ler todas as páginas (*Seq Scan*), o banco vai direto às linhas certas (*Index Scan*).

Para o efeito aparecer, a tabela `pedido` recebeu 200 mil pedidos de teste. Consulta: pedidos do cliente 3 a partir de novembro.

**Sem índice:**

```sql
EXPLAIN ANALYZE SELECT * FROM pedido WHERE cliente_id = 3 AND feito_em >= '2026-11-01';
```

```
 Gather  (cost=1000.00..4213.99 rows=1752 width=19) (actual time=0.119..4.495 rows=1712 loops=1)
   Workers Planned: 1
   Workers Launched: 1
   ->  Parallel Seq Scan on pedido  (cost=0.00..3038.79 rows=1031 width=19) (actual time=0.008..3.033 rows=856 loops=2)
         Filter: ((feito_em >= '2026-11-01'::date) AND (cliente_id = 3))
         Rows Removed by Filter: 99148
 Execution Time: 4.551 ms
```

**Com índice:**

```sql
CREATE INDEX idx_pedido_cliente_data ON pedido (cliente_id, feito_em);
```

```
 Bitmap Heap Scan on pedido  (cost=26.25..1393.65 rows=1752 width=19) (actual time=0.092..1.013 rows=1712 loops=1)
   Recheck Cond: ((cliente_id = 3) AND (feito_em >= '2026-11-01'::date))
   ->  Bitmap Index Scan on idx_pedido_cliente_data  (cost=0.00..25.82 rows=1752 width=0) (actual time=0.062..0.063 rows=1712 loops=1)
         Index Cond: ((cliente_id = 3) AND (feito_em >= '2026-11-01'::date))
 Execution Time: 1.088 ms
```

Como ler:

- **`Seq Scan`**: leu a tabela inteira. O `Rows Removed by Filter: 99148` (por processo) mostra o desperdício.
- **`Index Scan` / `Bitmap Index Scan`**: usou o índice.
- **`rows=`** em `cost` é a estimativa; em `actual`, o real. Estimativas muito erradas indicam estatísticas velhas: rode `ANALYZE tabela`.
- `EXPLAIN` sozinho mostra o plano **sem rodar**; `EXPLAIN ANALYZE` roda de verdade e mede. ⚠️ Cuidado com `EXPLAIN ANALYZE` em `DELETE` e `UPDATE`: eles executam.

### Quando criar índice

| Crie em | Exemplo |
|---------|---------|
| chaves estrangeiras usadas em `JOIN` | `pedido(cliente_id)`, `item_pedido(produto_id)` |
| colunas filtradas com frequência | `pedido(status)`, `pedido(feito_em)` |
| combinações frequentes, na ordem certa | `(cliente_id, feito_em)`: serve para `cliente_id = ?` e para `cliente_id = ? AND feito_em >= ?`, mas **não** para só `feito_em >= ?` |
| busca por texto sem diferenciar maiúsculas | `CREATE INDEX ... ON cliente (lower(email))` e consulte com `WHERE lower(email) = ...` |

`PRIMARY KEY` e `UNIQUE` já criam índice sozinhos. ⚠️ No PostgreSQL, `FOREIGN KEY` **não** cria: crie você.

Índice não é de graça: ocupa espaço e deixa `INSERT`, `UPDATE` e `DELETE` mais lentos, porque o índice também precisa ser atualizado. Crie a partir das consultas reais, não "em toda coluna por garantia".

### Consultas que impedem o uso do índice

```sql
WHERE EXTRACT(YEAR FROM feito_em) = 2026           -- ❌ função na coluna
WHERE feito_em >= '2026-01-01' AND feito_em < '2027-01-01'   -- ✅ intervalo

WHERE nome LIKE '%silva'                           -- ❌ curinga no começo
WHERE nome LIKE 'silva%'                           -- ✅ (com índice adequado)
```

## Exercícios

1. Crie a tabela `avaliacao` (cliente, produto, nota de 1 a 5, comentário opcional, data) em que cada cliente avalia cada produto no máximo uma vez.
2. Escreva o *upsert* que grava a avaliação ou troca a nota se o cliente já tinha avaliado.
3. Que índice você criaria para a consulta "avaliações de um produto, das mais recentes para as mais antigas"?

<details>
<summary>Ver respostas</summary>

```sql
CREATE TABLE avaliacao (
  cliente_id  INTEGER NOT NULL REFERENCES cliente (id),
  produto_id  INTEGER NOT NULL REFERENCES produto (id),
  nota        SMALLINT NOT NULL CHECK (nota BETWEEN 1 AND 5),
  comentario  TEXT,
  feita_em    TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (cliente_id, produto_id)
);

INSERT INTO avaliacao (cliente_id, produto_id, nota, comentario)
VALUES (1, 2, 5, 'Livro maravilhoso')
ON CONFLICT (cliente_id, produto_id)
DO UPDATE SET nota = EXCLUDED.nota, comentario = EXCLUDED.comentario, feita_em = now();

CREATE INDEX idx_avaliacao_produto_data ON avaliacao (produto_id, feita_em DESC);
```

A chave primária `(cliente_id, produto_id)` já garante "uma avaliação por cliente e produto" e serve de alvo para o `ON CONFLICT`. Ela não ajuda a consulta por produto, porque começa por `cliente_id`; daí o índice do exercício 3.
</details>
