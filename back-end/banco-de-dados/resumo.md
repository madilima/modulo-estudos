# Resumo Banco de Dados / SQL — Respostas Diretas

Guia de consulta rápida. Cada tópico responde três perguntas: **O que é**, **Como usa**, **Por que usa**.
Exemplos em **PostgreSQL**, o SGBD usado no módulo.

---

## Sumário

1. [Fundamentos](#1-fundamentos)
2. [Ambiente: Docker, Postgres e PgAdmin](#2-ambiente-docker-postgres-e-pgadmin)
3. [Categorias de comandos SQL](#3-categorias-de-comandos-sql)
4. [Tipos de dados](#4-tipos-de-dados)
5. [Criando tabelas (DDL)](#5-criando-tabelas-ddl)
6. [Constraints](#6-constraints)
7. [Alterando e removendo estruturas](#7-alterando-e-removendo-estruturas)
8. [INSERT, UPDATE e DELETE (DML)](#8-insert-update-e-delete-dml)
9. [SELECT — a consulta](#9-select--a-consulta)
10. [WHERE e operadores](#10-where-e-operadores)
11. [Trabalhando com NULL](#11-trabalhando-com-null)
12. [ORDER BY, LIMIT e DISTINCT](#12-order-by-limit-e-distinct)
13. [Funções de agregação](#13-funções-de-agregação)
14. [GROUP BY e HAVING](#14-group-by-e-having)
15. [Ordem de execução de uma query](#15-ordem-de-execução-de-uma-query)
16. [JOINs — relacionamentos](#16-joins--relacionamentos)
17. [Subqueries](#17-subqueries)
18. [Views](#18-views)
19. [Transações](#19-transações)
20. [Índices](#20-índices)
21. [Modelagem e normalização](#21-modelagem-e-normalização)
22. [Funções úteis](#22-funções-úteis)
23. [Boas práticas e erros comuns](#23-boas-práticas-e-erros-comuns)
24. [Cola rápida](#24-cola-rápida)
25. [Checklist final](#25-checklist-final)

---

## 1. Fundamentos

### Banco de dados

- **O que é:** coleção organizada de dados armazenados de forma persistente e estruturada.
- **Por que usa:** um arquivo `.txt` ou planilha não garante consistência, não controla acesso simultâneo, não escala e não permite consultas complexas. Banco de dados resolve os quatro problemas.

### SGBD

- **O que é:** *Sistema Gerenciador de Banco de Dados* — o software que administra o banco (PostgreSQL, MySQL, Oracle, SQL Server, SQLite).
- **Por que usa:** ele cuida de armazenamento, concorrência, backup, segurança e otimização das consultas. Você descreve **o que** quer; o SGBD decide **como** buscar.

### SQL

- **O que é:** *Structured Query Language* — a linguagem padrão para conversar com bancos relacionais.
- **Por que usa:** é **declarativa** — você diz o resultado desejado, não o passo a passo. E é praticamente universal: o que você aprende no Postgres funciona, com pequenas variações, em qualquer banco relacional.

### Modelo relacional

- **O que é:** dados organizados em **tabelas** que se relacionam entre si.

| Conceito | O que é | Analogia com planilha |
|---|---|---|
| **Tabela** (relação) | Conjunto de dados de um mesmo tipo | A aba/planilha |
| **Coluna** (atributo/campo) | Uma característica | A coluna |
| **Linha** (registro/tupla) | Uma ocorrência | A linha |
| **Chave primária** | Identificador único da linha | — |
| **Chave estrangeira** | Referência a outra tabela | — |

- **Por que usa:** evita repetir a mesma informação em vários lugares. Em vez de gravar o nome do fabricante em cada veículo, você grava o `modelo_id` e o nome fica em uma tabela só — se ele mudar, muda em um lugar.

### Bases usadas no módulo

- **Montergio** — base de exemplo das aulas (pessoas, imóveis, veículos, empresas).
- **Vestuário** — base dos 15 exercícios (clientes, produtos, marcas, categorias, pedidos).

---

## 2. Ambiente: Docker, Postgres e PgAdmin

### Docker

- **O que é:** ferramenta que roda aplicações em **containers** — ambientes isolados com tudo que a aplicação precisa.
- **Como usa:** um arquivo `docker-compose.yml` descreve os serviços; `docker-compose up -d` sobe tudo.
- **Por que usa:** evita instalar o Postgres direto na máquina, garante que todo mundo do time use a mesma versão, e apagar tudo é `docker-compose down`.

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:latest
    environment:
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: senha
    ports:
      - "5432:5432"
  pgadmin:
    image: dpage/pgadmin4
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@admin.com
      PGADMIN_DEFAULT_PASSWORD: senha
    ports:
      - "5050:80"
```

```bash
docker-compose up -d      # sobe os containers em segundo plano
docker ps                 # lista o que está rodando
docker-compose down       # derruba tudo
```

### PostgreSQL

- **O que é:** SGBD relacional open source, robusto e muito usado no mercado.
- **Como usa:** roda na porta **5432** por padrão.

### PgAdmin

- **O que é:** interface gráfica para administrar o Postgres.
- **Como usa:** acesse `http://localhost:5050/browser`, conecte ao servidor, clique com o botão direito no banco → **Query Tool**.
- **Por que usa:** é onde você escreve e executa as queries, vê a estrutura das tabelas e o resultado das consultas.
- **⚠️ Detalhe do Docker:** ao conectar o PgAdmin ao Postgres, o *host* **não** é `localhost` — é o nome do serviço no `docker-compose.yml` (ex.: `postgres`), porque os dois estão em containers diferentes.

---

## 3. Categorias de comandos SQL

- **O que é:** os comandos SQL se dividem em cinco grupos pelo que fazem.

| Sigla | Nome | Comandos | Para que serve |
|---|---|---|---|
| **DDL** | *Data Definition Language* | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | Define a **estrutura** (tabelas, colunas, índices) |
| **DML** | *Data Manipulation Language* | `INSERT`, `UPDATE`, `DELETE` | Manipula os **dados** |
| **DQL** | *Data Query Language* | `SELECT` | **Consulta** os dados |
| **TCL** | *Transaction Control Language* | `BEGIN`, `COMMIT`, `ROLLBACK` | Controla **transações** |
| **DCL** | *Data Control Language* | `GRANT`, `REVOKE` | Controla **permissões** |

- **Por que importa:** DDL e DML se comportam diferente em transação. Em muitos bancos, DDL faz *commit* implícito — não dá para desfazer um `DROP TABLE` com `ROLLBACK`. (O PostgreSQL é uma exceção: ele aceita DDL transacional.)

---

## 4. Tipos de dados

- **O que é:** cada coluna tem um tipo, que define o que pode ser armazenado nela.

| Tipo | Guarda | Quando usar |
|---|---|---|
| `INT` / `INTEGER` | Inteiro | Idade, quantidade, id |
| `BIGINT` | Inteiro grande | Ids de tabelas enormes |
| `SERIAL` / `BIGSERIAL` | Inteiro **auto-incremento** | Chave primária gerada pelo banco |
| `DECIMAL(p,s)` / `NUMERIC` | Decimal **exato** | **Dinheiro**, valores monetários |
| `REAL` / `DOUBLE PRECISION` | Decimal aproximado | Medidas científicas — **nunca** dinheiro |
| `VARCHAR(n)` | Texto até `n` caracteres | Nome, email, título |
| `CHAR(n)` | Texto de tamanho **fixo** | Siglas (`UF CHAR(2)`) |
| `TEXT` | Texto sem limite | Descrição, comentário |
| `BOOLEAN` | `TRUE` / `FALSE` / `NULL` | Flags (ativo, pago) |
| `DATE` | Data (sem hora) | Nascimento, vencimento |
| `TIME` | Hora | Horário de expediente |
| `TIMESTAMP` | Data + hora | Data de criação, log |
| `JSON` / `JSONB` | Estrutura JSON | Dados semiestruturados |

- **Por que escolher certo:**
  - **`DECIMAL` para dinheiro, sempre.** `REAL`/`FLOAT` são aproximados e acumulam erro de arredondamento.
  - `VARCHAR(n)` documenta o limite esperado e evita lixo no banco.
  - `SERIAL` faz o banco gerar o id sozinho, sem risco de duas inserções pegarem o mesmo número.

---

## 5. Criando tabelas (DDL)

```sql
CREATE TABLE filme (
    posicao     INT NOT NULL,
    titulo      VARCHAR(255),
    ano         INT,
    bilheteira  DECIMAL,
    orcamento   DECIMAL,
    PRIMARY KEY (posicao)
);
```

- **`posicao INT NOT NULL`** → coluna inteira que não pode ficar vazia.
- **`PRIMARY KEY (posicao)`** → define a chave primária.

### Versão mais comum no dia a dia

```sql
CREATE TABLE cliente (
    id          SERIAL PRIMARY KEY,
    nome        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) UNIQUE NOT NULL,
    ativo       BOOLEAN DEFAULT TRUE,
    criado_em   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Chave primária (PK)

- **O que é:** a coluna (ou conjunto de colunas) que identifica cada linha de forma **única**.
- **Como usa:** `id SERIAL PRIMARY KEY`.
- **Por que usa:** impede duplicidade, permite referenciar a linha de outras tabelas e o banco cria um índice nela automaticamente. **Toda tabela deve ter uma.**
- **Chave natural vs artificial:** evite usar dado do mundo real (CPF, email, matrícula) como PK — ele pode mudar, pode ser digitado errado e vaza informação para outras tabelas. Prefira um `SERIAL` sem significado de negócio.

### Chave estrangeira (FK)

- **O que é:** coluna que aponta para a chave primária de outra tabela.

```sql
CREATE TABLE produto (
    id           SERIAL PRIMARY KEY,
    nome         VARCHAR(100),
    categoria_id INT REFERENCES categoria(id)
);
```

- **Por que usa:** garante **integridade referencial** — não é possível cadastrar um produto com `categoria_id` que não existe, nem apagar uma categoria que ainda tem produtos. É o banco protegendo os dados de você.

---

## 6. Constraints

- **O que é:** regras que o banco aplica sozinho para impedir dado inválido.

| Constraint | O que garante |
|---|---|
| `PRIMARY KEY` | Único **e** não nulo |
| `FOREIGN KEY` | O valor existe na tabela referenciada |
| `NOT NULL` | Não aceita vazio |
| `UNIQUE` | Não aceita repetido (mas aceita `NULL`) |
| `CHECK` | Condição personalizada |
| `DEFAULT` | Valor automático quando não informado |

```sql
CREATE TABLE funcionario (
    id       SERIAL PRIMARY KEY,
    nome     VARCHAR(100) NOT NULL,
    cpf      VARCHAR(11) UNIQUE,
    salario  DECIMAL CHECK (salario > 0),
    ativo    BOOLEAN DEFAULT TRUE
);
```

- **Por que usa:** validação na aplicação pode ser burlada — por outro sistema, por um script, por um `UPDATE` manual. A constraint é a **última linha de defesa** e vale para todo mundo.

---

## 7. Alterando e removendo estruturas

```sql
-- Adicionar coluna
ALTER TABLE cliente ADD COLUMN telefone VARCHAR(20);

-- Remover coluna
ALTER TABLE cliente DROP COLUMN telefone;

-- Mudar o tipo
ALTER TABLE cliente ALTER COLUMN nome TYPE VARCHAR(200);

-- Renomear
ALTER TABLE cliente RENAME COLUMN nome TO nome_completo;

-- Adicionar chave estrangeira depois da criação
ALTER TABLE produto
ADD CONSTRAINT fk_produto_categoria
FOREIGN KEY (categoria_id) REFERENCES categoria(id);
```

### `DROP` vs `TRUNCATE` vs `DELETE`

| Comando | O que remove | Estrutura sobrevive? | Dá para desfazer? |
|---|---|---|---|
| `DELETE FROM t WHERE ...` | Linhas escolhidas | Sim | Sim (dentro de transação) |
| `TRUNCATE TABLE t` | **Todas** as linhas | Sim | Depende do banco |
| `DROP TABLE t` | A tabela inteira | **Não** | Normalmente não |

- **Por que importa:** `TRUNCATE` é muito mais rápido que `DELETE` sem `WHERE` porque não registra linha por linha — mas por isso mesmo não dá para recuperar. **Sempre confira o banco em que você está antes de rodar qualquer um dos três.**

---

## 8. INSERT, UPDATE e DELETE (DML)

### INSERT

```sql
INSERT INTO filme (posicao, titulo, ano, bilheteira, orcamento) VALUES
(1, 'Avatar', 2009, 2787965087, 237000000),
(2, 'Titanic', 1997, 2187463944, 200000000);
```

- **Por que listar as colunas:** sem a lista, o `INSERT` depende da ordem física das colunas — se alguém adicionar uma coluna no meio, seu comando quebra silenciosamente.
- Várias tuplas separadas por vírgula inserem tudo de uma vez, o que é bem mais rápido que vários `INSERT`.

### UPDATE

```sql
UPDATE conta
SET saldo = saldo - 100
WHERE id = 1;
```

### DELETE

```sql
DELETE FROM cliente WHERE id = 42;
```

### ⚠️ A regra mais importante do módulo

**`UPDATE` e `DELETE` sem `WHERE` afetam a tabela INTEIRA.**

```sql
UPDATE cliente SET ativo = FALSE;   -- desativa TODOS os clientes
DELETE FROM cliente;                -- apaga TODOS os clientes
```

**Como se proteger:**

1. Escreva o `SELECT` primeiro com o mesmo `WHERE` e confira o que volta.
2. Só então troque o `SELECT ... ` por `UPDATE ... SET` ou `DELETE`.
3. Em operação crítica, rode dentro de `BEGIN` para poder dar `ROLLBACK`.

```sql
-- 1. Confere
SELECT * FROM cliente WHERE id = 42;
-- 2. Executa
DELETE FROM cliente WHERE id = 42;
```

---

## 9. SELECT — a consulta

- **O que é:** o comando que lê dados. É o mais usado de todos.

```sql
SELECT coluna1, coluna2
FROM tabela
WHERE condicao
GROUP BY coluna1
HAVING condicao_de_grupo
ORDER BY coluna1
LIMIT 10;
```

### Projeção

```sql
SELECT * FROM filme;                    -- todas as colunas
SELECT titulo, ano FROM filme;          -- só o necessário
```

- **Por que evitar `SELECT *`:** traz dados que você não vai usar (mais tráfego e memória), impede o banco de usar certos índices e quebra o código da aplicação se alguém adicionar ou reordenar colunas. Use em exploração; nunca em código de produção.

### Apelidos (`AS`)

```sql
SELECT
    titulo AS nome_do_filme,
    bilheteira - orcamento AS lucro
FROM filme;
```

- **Por que usa:** dá nome legível para colunas calculadas — sem `AS`, o resultado vem com um cabeçalho como `?column?`. Também simplifica a escrita de queries com join.

### Apelido de tabela

```sql
SELECT V.id, V.cor, MV.nome AS modelo
FROM veiculo V
INNER JOIN modelo_veiculo MV ON V.modelo_id = MV.id;
```

- **Por que usa:** quando duas tabelas têm colunas de mesmo nome (`id`, `nome`), o prefixo elimina a ambiguidade — sem ele o banco retorna erro de coluna ambígua.

### Cálculos na projeção

```sql
SELECT
    titulo,
    bilheteira - orcamento AS lucro,
    (bilheteira - orcamento) / orcamento * 100 AS retorno_percentual
FROM filme;
```

---

## 10. WHERE e operadores

- **O que é:** filtra **linhas** — só passam as que tornam a condição verdadeira.

### Comparação

```sql
WHERE ano = 2009
WHERE ano <> 2009        -- diferente (também vale !=)
WHERE preco > 100
WHERE preco >= 100        -- inclui o 100
WHERE data_criacao >= '2020-01-01'
```

### Lógicos

```sql
WHERE ano = 2009 AND genero = 'Ação'
WHERE ano = 2009 OR ano = 2010
WHERE NOT ativo
WHERE (a = 1 OR b = 2) AND c = 3     -- parênteses definem a precedência
```

- **⚠️ `AND` tem precedência sobre `OR`.** Sem parênteses, `a = 1 OR b = 2 AND c = 3` é lido como `a = 1 OR (b = 2 AND c = 3)`. Use parênteses sempre que misturar os dois.

### `IN` e `BETWEEN`

```sql
WHERE tipo IN ('comercial', 'residencial')       -- em vez de vários OR
WHERE tipo NOT IN ('comercial')
WHERE ano BETWEEN 2000 AND 2010                  -- inclui os dois extremos
```

### `LIKE` — busca por padrão

```sql
WHERE nome LIKE 'Ma%'      -- começa com "Ma"
WHERE nome LIKE '%silva'   -- termina com "silva"
WHERE nome LIKE '%ana%'    -- contém "ana"
WHERE nome LIKE '_ria'     -- _ = exatamente um caractere
WHERE nome ILIKE '%ANA%'   -- ILIKE ignora maiúsc./minúsc. (PostgreSQL)
```

- `%` = qualquer quantidade de caracteres; `_` = exatamente um.
- **Cuidado com performance:** um padrão que começa com `%` (`'%ana%'`) impede o uso de índice — o banco varre a tabela inteira.

---

## 11. Trabalhando com NULL

- **O que é:** `NULL` significa **desconhecido / ausente**. Não é zero, não é string vazia, não é `FALSE`.
- **Como usa:**

```sql
WHERE telefone IS NULL
WHERE telefone IS NOT NULL
```

- **⚠️ `= NULL` nunca funciona.** Qualquer comparação com `NULL` resulta em "desconhecido", nunca em verdadeiro. `WHERE telefone = NULL` retorna zero linhas, sempre. Use `IS NULL`.

### Os três efeitos colaterais que mais pegam

```sql
-- 1. Agregações IGNORAM NULL
SELECT COUNT(telefone) FROM pessoa;  -- não conta as linhas com telefone nulo
SELECT COUNT(*) FROM pessoa;         -- conta todas as linhas

-- 2. Concatenação/aritmética com NULL resulta em NULL
SELECT preco + desconto FROM produto;  -- NULL se desconto for NULL

-- 3. NOT IN com NULL na lista retorna VAZIO
SELECT * FROM produto
WHERE id NOT IN (SELECT produto_id FROM pedido);  -- 0 linhas se algum produto_id for NULL
```

- **Solução:** `COALESCE(coluna, valor_padrao)` devolve o primeiro valor não nulo.

```sql
SELECT nome, COALESCE(telefone, 'Não informado') FROM pessoa;
SELECT preco + COALESCE(desconto, 0) FROM produto;
```

---

## 12. ORDER BY, LIMIT e DISTINCT

### `ORDER BY`

```sql
SELECT * FROM cliente ORDER BY id ASC;              -- crescente (padrão)
SELECT * FROM cliente ORDER BY nome DESC;           -- decrescente
SELECT * FROM produto ORDER BY produto ASC, cor ASC, linha ASC;  -- múltiplos critérios
```

- **Por que usa:** **sem `ORDER BY` a ordem do resultado não é garantida** — pode mudar entre execuções. Se a ordem importa, declare.
- Com vários critérios, o segundo só desempata o primeiro.
- `ASC` é o padrão, mas escrever deixa a intenção explícita.

### `LIMIT` e `OFFSET`

```sql
SELECT * FROM produto ORDER BY preco DESC LIMIT 10;            -- top 10
SELECT * FROM produto ORDER BY id LIMIT 10 OFFSET 20;          -- página 3
```

- **Por que usa:** paginação e amostragem. **Sempre com `ORDER BY`** — sem ordenação definida, "os 10 primeiros" não significa nada.

### `DISTINCT`

```sql
SELECT DISTINCT bairro FROM imoveis;                 -- valores únicos
SELECT COUNT(DISTINCT marca_id) AS qtd_marcas FROM produto;   -- quantos diferentes
```

- **Por que usa:** remove duplicatas do resultado. Se apareceram duplicatas inesperadas, desconfie do `JOIN` antes de tapar o buraco com `DISTINCT` — normalmente a duplicação vem de um relacionamento 1:N mal filtrado.

---

## 13. Funções de agregação

- **O que é:** funções que calculam sobre um **conjunto de linhas** e devolvem **um único valor**.

```sql
SELECT COUNT(1)          FROM tabela;      -- quantas linhas
SELECT MIN(faturamento)  FROM empresa;     -- menor valor
SELECT MAX(faturamento)  FROM empresa;     -- maior valor
SELECT SUM(faturamento)  FROM empresa;     -- soma
SELECT AVG(faturamento)  FROM empresa;     -- média
```

### `COUNT` — as três formas

| Forma | Conta |
|---|---|
| `COUNT(*)` | Todas as linhas |
| `COUNT(1)` | Todas as linhas (idêntico ao `*`) |
| `COUNT(coluna)` | Só as linhas em que a coluna **não é NULL** |
| `COUNT(DISTINCT coluna)` | Valores diferentes e não nulos |

- **Por que `COUNT(1)`:** é a convenção do módulo — o `1` é um valor fixo que não depende de nenhuma coluna, então não corre o risco de ignorar linhas por causa de `NULL`. `COUNT(*)` faz exatamente a mesma coisa.
- **⚠️ Nunca use `COUNT(coluna_que_aceita_null)` achando que conta linhas** — esse é o erro clássico.

### Exemplos

```sql
-- Pessoa mais velha (menor data de nascimento)
SELECT MIN(data_nascimento) FROM pessoa;

-- Pessoa mais nova
SELECT MAX(data_nascimento) FROM pessoa;
```

---

## 14. GROUP BY e HAVING

### `GROUP BY`

- **O que é:** divide as linhas em grupos e aplica a agregação **a cada grupo**.

```sql
SELECT ramo_atuacao, SUM(faturamento)
FROM empresa
GROUP BY ramo_atuacao;
```

```sql
SELECT bairro, COUNT(*)
FROM imoveis
GROUP BY bairro;
```

- **🔑 Regra de ouro:** toda coluna que aparece no `SELECT` e **não** está dentro de uma função de agregação **precisa** estar no `GROUP BY`. É a origem do erro `column must appear in the GROUP BY clause or be used in an aggregate function`.

### `HAVING`

- **O que é:** filtra **grupos**, com base no resultado da agregação.

```sql
SELECT proprietario_id, COUNT(telefone)
FROM telefone
GROUP BY proprietario_id
HAVING COUNT(telefone) > 2;
```

### `WHERE` vs `HAVING`

| | `WHERE` | `HAVING` |
|---|---|---|
| Filtra | **Linhas** | **Grupos** |
| Executa | **Antes** do agrupamento | **Depois** do agrupamento |
| Aceita função de agregação? | ❌ Não | ✅ Sim |

- **Por que a ordem importa:** `WHERE` reduz as linhas antes de agrupar — é mais eficiente. Use `HAVING` **apenas** quando o filtro depende do resultado da agregação. Filtrar `WHERE ativo = TRUE` no `HAVING` funcionaria, mas processaria linhas à toa.

```sql
SELECT categoria_id, COUNT(*)
FROM produto
WHERE ativo = TRUE          -- filtra linhas ANTES (eficiente)
GROUP BY categoria_id
HAVING COUNT(*) > 5;        -- filtra grupos DEPOIS (só isso é possível aqui)
```

---

## 15. Ordem de execução de uma query

- **O que é:** o SQL **não** executa na ordem em que você escreve.

| Você escreve | O banco executa |
|---|---|
| 1. `SELECT` | 5. `SELECT` |
| 2. `FROM` / `JOIN` | 1. `FROM` / `JOIN` |
| 3. `WHERE` | 2. `WHERE` |
| 4. `GROUP BY` | 3. `GROUP BY` |
| 5. `HAVING` | 4. `HAVING` |
| 6. `ORDER BY` | 6. `ORDER BY` |
| 7. `LIMIT` | 7. `LIMIT` |

- **Por que isso explica tudo:**
  - **`WHERE` não aceita agregação** — ele roda antes do `GROUP BY`, quando `COUNT()` ainda não existe.
  - **`WHERE` não enxerga o apelido do `SELECT`** — o `SELECT` roda depois. `WHERE lucro > 0` dá erro; repita a expressão ou use subquery.
  - **`ORDER BY` enxerga o apelido** — ele roda depois do `SELECT`. `ORDER BY lucro DESC` funciona.

```sql
SELECT titulo, bilheteira - orcamento AS lucro
FROM filme
WHERE bilheteira - orcamento > 0    -- ✅ expressão repetida
ORDER BY lucro DESC;                -- ✅ apelido funciona aqui
```

---

## 16. JOINs — relacionamentos

- **O que é:** combina linhas de duas ou mais tabelas com base em uma condição de relacionamento.
- **Por que usa:** os dados ficam normalizados em tabelas separadas; o `JOIN` os reúne na hora da consulta.

### `INNER JOIN`

Retorna **apenas** as linhas com correspondência nas **duas** tabelas.

```sql
SELECT V.id, V.cor, V.placa, MV.fabricante, MV.nome AS modelo
FROM veiculo V
INNER JOIN modelo_veiculo MV ON V.modelo_id = MV.id;
```

### `LEFT JOIN`

Retorna **todas** as linhas da tabela da esquerda, com ou sem correspondência. Quando não há par, as colunas da direita vêm `NULL`.

```sql
SELECT V.id, V.cor, MV.nome AS modelo
FROM veiculo V
LEFT JOIN modelo_veiculo MV ON V.modelo_id = MV.id;
```

### Todos os tipos

| Tipo | Retorna |
|---|---|
| `INNER JOIN` | Só o que tem correspondência nas duas |
| `LEFT JOIN` | Tudo da esquerda + o que casar da direita |
| `RIGHT JOIN` | Tudo da direita + o que casar da esquerda |
| `FULL OUTER JOIN` | Tudo das duas |
| `CROSS JOIN` | Produto cartesiano (cada linha com cada linha) |

### Quando usar cada um

- **`INNER JOIN`** — o caso padrão: você quer só os registros completos.
- **`LEFT JOIN`** — quando a ausência é informação. "Todos os clientes **e**, se tiver, seus pedidos" — inclusive quem nunca comprou.
- **`LEFT JOIN` + `IS NULL`** — o truque para achar órfãos:

```sql
-- Clientes que nunca fizeram pedido
SELECT C.nome
FROM cliente C
LEFT JOIN pedido P ON P.cliente_id = C.id
WHERE P.id IS NULL;
```

### Múltiplos JOINs

```sql
SELECT P.nome AS produto, M.nome AS marca, C.nome AS categoria
FROM produto P
INNER JOIN marca M     ON P.marca_id = M.id
INNER JOIN categoria C ON P.categoria_id = C.id
ORDER BY P.nome;
```

### `JOIN` com `GROUP BY`

```sql
-- Quantos pedidos cada cliente fez (inclusive quem fez zero)
SELECT C.nome, COUNT(P.id) AS total_pedidos
FROM cliente C
LEFT JOIN pedido P ON P.cliente_id = C.id
GROUP BY C.id, C.nome
ORDER BY total_pedidos DESC;
```

- **Por que `COUNT(P.id)` e não `COUNT(*)`:** no `LEFT JOIN`, quem não tem pedido gera uma linha com `P.id` nulo. `COUNT(*)` contaria essa linha e devolveria 1; `COUNT(P.id)` ignora o `NULL` e devolve 0 — que é a resposta certa.

### ⚠️ Erros comuns em JOIN

- **Esquecer o `ON`** → produto cartesiano: 1.000 × 1.000 = 1 milhão de linhas.
- **Filtrar a tabela da direita no `WHERE` de um `LEFT JOIN`** → o `WHERE` descarta as linhas com `NULL` e o `LEFT JOIN` vira `INNER JOIN` na prática. A condição deve ir no `ON`:

```sql
-- ❌ vira INNER JOIN
LEFT JOIN pedido P ON P.cliente_id = C.id
WHERE P.status = 'pago'

-- ✅ mantém o comportamento de LEFT
LEFT JOIN pedido P ON P.cliente_id = C.id AND P.status = 'pago'
```

### Integridade referencial

A relação é garantida por chaves primárias e estrangeiras: se uma linha de `modelo_veiculo` está sendo referenciada por alguma linha de `veiculo`, ela **não pode ser excluída**. O banco recusa a operação — e isso é proteção, não obstáculo.

---

## 17. Subqueries

- **O que é:** uma consulta dentro de outra. Pode aparecer no `WHERE`, no `SELECT` ou no `FROM`.
- **Por que usa:** quando o filtro depende do resultado de outra consulta, deixando a query dinâmica em vez de depender de valores fixos.

### No `WHERE` com `IN`

```sql
SELECT * FROM imoveis
WHERE tipo_imovel_id IN (
    SELECT id FROM tipo_imovel WHERE nome IN ('Comercial', 'Residencial')
);
```

```sql
SELECT p.id
FROM pessoa p
JOIN proprietario_imovel pi ON pi.proprietario_id = p.id
WHERE pi.imovel_id IN (
    SELECT imovel_id
    FROM imoveis
    WHERE cidade = 'Valíria' AND tipo IN ('comercial', 'residencial')
);
```

### Com `EXISTS`

Retorna verdadeiro se a subquery devolver **pelo menos uma linha**.

```sql
SELECT p.nome
FROM pessoa p
WHERE EXISTS (
    SELECT 1
    FROM proprietario_imovel pi
    WHERE pi.proprietario_id = p.id
);
```

- **Por que `SELECT 1`:** o `EXISTS` só verifica se veio alguma linha — o conteúdo é irrelevante, então não faz sentido projetar colunas.

### `IN` vs `EXISTS`

| | `IN` | `EXISTS` |
|---|---|---|
| Como funciona | Compara com a lista de valores retornada | Verifica se existe ao menos uma linha |
| Correlacionada? | Normalmente não | Sim — referencia a query externa |
| Legibilidade | Melhor para listas pequenas e fixas | Melhor para verificar existência |
| `NULL` na lista | **`NOT IN` retorna vazio** | Sem esse problema |

- **⚠️ A pegadinha do `NOT IN`:** se a subquery devolver **qualquer** `NULL`, o `NOT IN` retorna **zero linhas**, sem erro nenhum. Prefira `NOT EXISTS` — ou filtre o `NULL`:

```sql
-- ❌ perigoso
WHERE id NOT IN (SELECT cliente_id FROM pedido)

-- ✅ seguro
WHERE NOT EXISTS (SELECT 1 FROM pedido P WHERE P.cliente_id = C.id)
```

### No `FROM` (tabela derivada)

```sql
SELECT categoria, media
FROM (
    SELECT categoria_id AS categoria, AVG(preco) AS media
    FROM produto
    GROUP BY categoria_id
) AS resumo
WHERE media > 100;
```

- **Por que usa:** é a forma de filtrar pelo resultado de uma agregação quando `HAVING` não dá conta, ou de encadear transformações.

---

## 18. Views

- **O que é:** uma consulta salva com um nome, que se comporta como uma tabela virtual. Não armazena dados — executa a query toda vez que é usada.

```sql
CREATE VIEW vw_produtos_completos AS
SELECT P.id, P.nome, M.nome AS marca, C.nome AS categoria
FROM produto P
INNER JOIN marca M     ON P.marca_id = M.id
INNER JOIN categoria C ON P.categoria_id = C.id;

SELECT * FROM vw_produtos_completos WHERE marca = 'Nike';

DROP VIEW vw_produtos_completos;
```

- **Por que usa:**
  1. Encapsula uma query complexa que se repete.
  2. Padroniza a regra — todo mundo consulta a mesma definição.
  3. Controle de acesso: dá permissão na view sem expor as colunas sensíveis da tabela.

---

## 19. Transações

- **O que é:** um conjunto de operações tratado como **uma única unidade de trabalho** — ou tudo é confirmado, ou nada é.

```sql
BEGIN TRANSACTION;

UPDATE conta SET saldo = saldo - 100 WHERE id = 1;  -- Deduz 100 da Maria
UPDATE conta SET saldo = saldo + 100 WHERE id = 2;  -- Adiciona 100 ao Pierre

COMMIT;   -- confirma as duas
```

Se algo falhar no meio:

```sql
ROLLBACK;   -- desfaz tudo desde o BEGIN
```

- **Por que usa:** no exemplo acima, se o sistema cair entre os dois `UPDATE`, os R$ 100 simplesmente desaparecem. A transação garante que ou as duas operações valem, ou nenhuma vale.

### Comandos

| Comando | O que faz |
|---|---|
| `BEGIN` / `BEGIN TRANSACTION` | Inicia |
| `COMMIT` | Confirma tudo permanentemente |
| `ROLLBACK` | Desfaz tudo desde o `BEGIN` |
| `SAVEPOINT nome` | Marca um ponto intermediário |
| `ROLLBACK TO nome` | Volta até o savepoint, sem descartar o resto |

### ACID

As quatro garantias de uma transação:

| Propriedade | O que garante |
|---|---|
| **A**tomicidade | Tudo ou nada |
| **C**onsistência | O banco sai de um estado válido para outro válido (constraints respeitadas) |
| **I**solamento | Transações simultâneas não interferem entre si |
| **D**urabilidade | Depois do `COMMIT`, os dados sobrevivem a queda de energia |

### Dicas

- Sempre inicie uma transação em operações críticas.
- Use `ROLLBACK` ao perceber erro **antes** do `COMMIT`.
- Transações curtas: enquanto abertas, elas seguram bloqueios e travam outros usuários.
- Evite chaves naturais como PK.

### Exemplo com JDBC (Java)

```java
class TransacaoExemplo {
    public static void main(String[] args) {
        Connection conn = DriverManager.getConnection(
            "jdbc:postgresql://localhost:5432/imdb", "user", "password");
        try {
            conn.setAutoCommit(false); // Desativa o auto-commit
            Statement stmt = conn.createStatement();
            stmt.executeUpdate("UPDATE conta SET saldo = saldo - 100 WHERE id = 1");
            stmt.executeUpdate("UPDATE conta SET saldo = saldo + 100 WHERE id = 2");
            conn.commit(); // Confirma a transação
        } catch (SQLException e) {
            conn.rollback(); // Desfaz alterações em caso de erro
        } finally {
            conn.close();
        }
    }
}
```

- **Detalhe:** por padrão o JDBC roda em *auto-commit* — cada comando é uma transação isolada. `setAutoCommit(false)` é o que permite agrupar.

---

## 20. Índices

- **O que é:** estrutura auxiliar que acelera a busca em uma coluna — como o índice remissivo de um livro.

```sql
CREATE INDEX idx_cliente_email ON cliente(email);
DROP INDEX idx_cliente_email;
```

- **Por que usa:** sem índice, o banco faz *full table scan* — lê a tabela inteira. Com índice, vai direto.
- **Quando criar:** em colunas usadas em `WHERE`, `JOIN` e `ORDER BY` com frequência.
- **Custo:** todo índice ocupa espaço e **deixa `INSERT`, `UPDATE` e `DELETE` mais lentos**, porque precisa ser atualizado junto. Não indexe tudo — indexe o que é consultado.
- **De graça:** `PRIMARY KEY` e `UNIQUE` já criam índice automaticamente.

### `EXPLAIN`

```sql
EXPLAIN ANALYZE SELECT * FROM cliente WHERE email = 'a@b.com';
```

- **Por que usa:** mostra o plano de execução — se apareceu *Seq Scan* em uma tabela grande, provavelmente falta índice.

---

## 21. Modelagem e normalização

### Cardinalidade dos relacionamentos

| Tipo | Exemplo | Como implementa |
|---|---|---|
| **1:1** | Pessoa ↔ CPF | FK com `UNIQUE` em uma das tabelas |
| **1:N** | Categoria → Produtos | FK na tabela do lado "N" |
| **N:N** | Produtos ↔ Pedidos | **Tabela associativa** com as duas FKs |

```sql
-- 1:N — a FK fica no lado "muitos"
CREATE TABLE produto (
    id           SERIAL PRIMARY KEY,
    categoria_id INT REFERENCES categoria(id)
);

-- N:N — precisa de tabela intermediária
CREATE TABLE pedido_produto (
    pedido_id  INT REFERENCES pedido(id),
    produto_id INT REFERENCES produto(id),
    quantidade INT,
    PRIMARY KEY (pedido_id, produto_id)
);
```

- **Por que N:N precisa de tabela associativa:** não existe como uma coluna guardar várias referências. A tabela do meio transforma um N:N em dois 1:N — e ainda é o lugar natural para atributos do relacionamento (quantidade, preço na data da compra).

### Normalização

- **O que é:** organizar as tabelas para eliminar redundância.

| Forma normal | Regra |
|---|---|
| **1FN** | Valores atômicos — nada de `"azul, verde, vermelho"` em uma coluna, nem colunas `telefone1`, `telefone2` |
| **2FN** | 1FN + toda coluna depende da chave primária **inteira** |
| **3FN** | 2FN + nenhuma coluna depende de outra coluna não-chave |

- **Por que usa:** dado repetido é dado que vai ficar inconsistente. Se o nome da categoria estiver escrito em 5.000 produtos, corrigir um erro de digitação vira um `UPDATE` arriscado em 5.000 linhas — e basta um escapar.
- **Contraponto:** normalizar demais exige muitos `JOIN`. Em relatórios e BI, é comum **desnormalizar** de propósito para ganhar performance. A regra prática: normalize por padrão, desnormalize com motivo medido.

---

## 22. Funções úteis

### Texto

```sql
UPPER(nome)                    -- MAIÚSCULA
LOWER(nome)                    -- minúscula
LENGTH(nome)                   -- quantidade de caracteres
TRIM(nome)                     -- remove espaços das pontas
CONCAT(nome, ' ', sobrenome)   -- junta
nome || ' ' || sobrenome       -- junta (operador do PostgreSQL)
SUBSTRING(nome FROM 1 FOR 3)   -- recorte
```

### Data

```sql
CURRENT_DATE                          -- data de hoje
CURRENT_TIMESTAMP                     -- data e hora agora
EXTRACT(YEAR FROM data_criacao)       -- extrai o ano
EXTRACT(MONTH FROM data_criacao)      -- extrai o mês
AGE(data_nascimento)                  -- intervalo até hoje
data_criacao + INTERVAL '30 days'     -- soma de período
```

```sql
-- Quantidade de produtos criados por ano
SELECT EXTRACT(YEAR FROM data_criacao) AS ano, COUNT(1)
FROM produto
GROUP BY ano
ORDER BY ano ASC;
```

### Números e nulos

```sql
ROUND(valor, 2)              -- arredonda
CEIL(valor) / FLOOR(valor)   -- para cima / para baixo
ABS(valor)                   -- valor absoluto
COALESCE(a, b, 'padrao')     -- primeiro valor não nulo
NULLIF(a, b)                 -- NULL se a = b (evita divisão por zero)
```

### `CASE` — condicional

```sql
SELECT
    nome,
    CASE
        WHEN preco < 50  THEN 'Barato'
        WHEN preco < 200 THEN 'Médio'
        ELSE 'Caro'
    END AS faixa_preco
FROM produto;
```

---

## 23. Boas práticas e erros comuns

### Boas práticas

- Palavras-chave SQL em **MAIÚSCULAS**, nomes de tabelas e colunas em minúsculas.
- Uma cláusula por linha (`SELECT` / `FROM` / `WHERE` / `ORDER BY`) — facilita ler e comentar trechos.
- Nomes de tabela no **singular** e consistentes (`cliente`, `produto`).
- Toda tabela com chave primária.
- Evite `SELECT *` em código de produção.
- Use apelidos de tabela em toda query com `JOIN`.
- Sempre teste `UPDATE`/`DELETE` com um `SELECT` antes.
- Operação crítica dentro de `BEGIN` / `COMMIT`.
- `DECIMAL` para dinheiro, nunca `FLOAT`.
- Comente a **intenção** da query, não a sintaxe.

### Erros comuns

| Erro | Consequência | Correção |
|---|---|---|
| `UPDATE`/`DELETE` sem `WHERE` | Altera a tabela inteira | Teste com `SELECT` antes |
| `WHERE coluna = NULL` | Retorna zero linhas, sem erro | `IS NULL` |
| `NOT IN` com `NULL` na subquery | Retorna vazio silenciosamente | `NOT EXISTS` |
| Coluna fora do `GROUP BY` | `column must appear in the GROUP BY clause` | Inclua no `GROUP BY` ou agregue |
| Agregação no `WHERE` | Erro de sintaxe | Use `HAVING` |
| Apelido do `SELECT` no `WHERE` | `column does not exist` | Repita a expressão ou use subquery |
| Filtrar tabela da direita no `WHERE` de `LEFT JOIN` | Vira `INNER JOIN` | Mova a condição para o `ON` |
| `JOIN` sem `ON` | Produto cartesiano | Sempre declare a condição |
| `COUNT(coluna_nullable)` | Conta menos do que deveria | `COUNT(1)` ou `COUNT(*)` |
| `LIMIT` sem `ORDER BY` | Resultado imprevisível | Sempre ordene |
| `FLOAT` para dinheiro | Erro de arredondamento acumulado | `DECIMAL` |
| Tabela sem chave primária | Duplicatas e impossibilidade de relacionar | `SERIAL PRIMARY KEY` |
| Esquecer o `COMMIT` | Alterações não persistem e travam outros | `COMMIT` ao finalizar |

---

## 24. Cola rápida

```sql
-- ESTRUTURA (DDL)
CREATE TABLE t (id SERIAL PRIMARY KEY, nome VARCHAR(100) NOT NULL);
ALTER TABLE t ADD COLUMN x INT;
ALTER TABLE t ADD CONSTRAINT fk_nome FOREIGN KEY (y_id) REFERENCES y(id);
DROP TABLE t;

-- DADOS (DML)
INSERT INTO t (nome) VALUES ('a'), ('b');
UPDATE t SET nome = 'c' WHERE id = 1;
DELETE FROM t WHERE id = 1;

-- CONSULTA (DQL)
SELECT c1, COUNT(1) AS total
FROM tabela_a A
INNER JOIN tabela_b B ON A.b_id = B.id
WHERE A.ativo = TRUE
GROUP BY c1
HAVING COUNT(1) > 5
ORDER BY total DESC
LIMIT 10;

-- SUBQUERY
SELECT * FROM t WHERE id IN (SELECT t_id FROM outra);
SELECT * FROM t A WHERE EXISTS (SELECT 1 FROM outra B WHERE B.t_id = A.id);

-- TRANSAÇÃO (TCL)
BEGIN;
  UPDATE conta SET saldo = saldo - 100 WHERE id = 1;
  UPDATE conta SET saldo = saldo + 100 WHERE id = 2;
COMMIT;   -- ou ROLLBACK;
```

---

## 25. Checklist final

Antes de rodar uma query em ambiente real:

- [ ] Confirmei em **qual banco** estou conectada
- [ ] `UPDATE`/`DELETE` têm `WHERE` — e testei com `SELECT` antes
- [ ] Operação crítica está dentro de `BEGIN`
- [ ] Sem `SELECT *` (listei as colunas)
- [ ] Todo `JOIN` tem `ON`
- [ ] Colunas não agregadas estão no `GROUP BY`
- [ ] `LIMIT` acompanhado de `ORDER BY`
- [ ] Comparações com nulo usam `IS NULL`, não `= NULL`
- [ ] Nenhum `NOT IN` sobre subquery que pode conter `NULL`
- [ ] Tabelas novas têm chave primária e as FKs necessárias
- [ ] Valores monetários em `DECIMAL`
- [ ] Fiz `COMMIT` (ou `ROLLBACK`) — a transação não ficou aberta

---

## Regra de ouro

**`SELECT` antes de `DELETE`. `WHERE` sempre. `BEGIN` no que importa.**

O SQL faz exatamente o que você pediu, instantaneamente e em todas as linhas — ele não pergunta se você tem certeza.
