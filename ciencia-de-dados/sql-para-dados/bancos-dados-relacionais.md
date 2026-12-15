# Bancos de Dados Relacionais

> O que são, por que praticamente todo sistema usa um, e como as tabelas se conectam.
>
> Sequência de coleta de dados: [lendo-dados-pandas.md](../python-para-dados/resumos/lendo-dados-pandas.md) · [lendo-dados-url-api.md](../python-para-dados/resumos/lendo-dados-url-api.md) · [lendo-dados-google-drive.md](../python-para-dados/resumos/lendo-dados-google-drive.md)

---

## 1. O que é um banco de dados relacional?

- **Armazena dados em tabelas** organizadas com **linhas e colunas**
- Cada tabela representa uma **entidade**: clientes, produtos, vendas…
- As tabelas se conectam por **colunas em comum** → **relacionamento**

O nome "relacional" não vem de "relação entre tabelas" no sentido comum — vem da **álgebra relacional**, a teoria matemática de Edgar Codd (1970) que sustenta o modelo. Mas, na prática, é isso mesmo que você vai usar: tabelas que se conectam.

### A ideia em uma frase

Em vez de guardar tudo em uma planilha gigante, o modelo relacional **separa cada assunto em sua própria tabela** e as liga por colunas em comum.

```
    CLIENTES                      VENDAS
┌────┬──────────┐          ┌────┬────────────┬────────┐
│ id │ nome     │          │ id │ cliente_id │ valor  │
├────┼──────────┤          ├────┼────────────┼────────┤
│  1 │ Ana      │◄─────────│ 10 │     1      │ 250.00 │
│  2 │ Bruno    │◄────┐    │ 11 │     1      │  90.00 │
│  3 │ Carla    │     └────│ 12 │     2      │ 430.00 │
└────┴──────────┘          └────┴────────────┴────────┘
                                      ↑
                          a coluna em comum é o relacionamento
```

Ana aparece **uma vez só** na tabela de clientes, mesmo tendo feito duas compras. É essa a economia do modelo.

---

## 2. Por que não deixar tudo em uma planilha?

Imagine registrar vendas em uma tabela única:

| venda_id | cliente_nome | cliente_email | cliente_cidade | produto | valor |
|---|---|---|---|---|---|
| 1 | Ana Silva | ana@email.com | Recife | Mouse | 45,00 |
| 2 | Ana Silva | ana@email.com | Recife | Teclado | 120,00 |
| 3 | Ana Silva | ana@mail.com | Recife | Monitor | 890,00 |

Três problemas aparecem imediatamente:

**1. Redundância** — os dados da Ana estão repetidos em toda linha. Com 500 compras, são 500 cópias do mesmo e-mail.

**2. Inconsistência** — repare na linha 3: `ana@mail.com`, sem o `e`. Alguém digitou errado. Agora existem duas versões da mesma pessoa e ninguém sabe qual é a certa.

**3. Anomalias de atualização** — se a Ana mudar de e-mail, é preciso alterar **todas** as linhas. Esquecer uma já basta para corromper o dado. E se você apagar a única venda de um cliente, perde também o cadastro dele.

O modelo relacional resolve os três: o dado do cliente mora **em um lugar só**. Corrigir o e-mail é alterar **uma linha**.

---

## 3. Os elementos

| Termo | O que é | Equivalente na planilha |
|---|---|---|
| **Banco de dados** | O conjunto de tabelas | O arquivo inteiro |
| **Tabela** | Uma entidade (clientes, vendas) | Uma aba |
| **Linha / registro** | Uma ocorrência (um cliente) | Uma linha |
| **Coluna / campo / atributo** | Uma característica (nome, idade) | Uma coluna |
| **Esquema** | A estrutura: quais tabelas, colunas e tipos | O "desenho" da planilha |

### Entidade

Cada tabela representa **uma entidade** — uma coisa do mundo real sobre a qual se guarda informação:

- `clientes` → pessoas que compram
- `produtos` → itens vendidos
- `vendas` → transações
- `funcionarios`, `pedidos`, `categorias`…

> **Regra prática:** se você usa a palavra "e" para descrever o conteúdo de uma tabela ("guarda os clientes **e** as vendas deles"), provavelmente são duas tabelas.

### Tipos de dados

Diferente da planilha, no banco cada coluna tem um **tipo declarado e obrigatório** — e ele é imposto:

| Tipo | Guarda |
|---|---|
| `INTEGER` | Números inteiros |
| `REAL` / `DECIMAL` | Números decimais |
| `TEXT` / `VARCHAR` | Texto |
| `DATE` / `DATETIME` | Datas |
| `BOOLEAN` | Verdadeiro/falso |

Tentar gravar `"trinta"` numa coluna `INTEGER` dá erro. Na planilha, isso passaria despercebido — e é exatamente o problema do "teste do alinhamento" descrito em [excel-exploracao-dados.md](../fundamentos/excel-exploracao-dados.md). **O banco recusa o dado errado na entrada**, em vez de deixar você descobrir na hora da análise.

---

## 4. Chaves — o que faz o relacionamento funcionar

### Chave primária (Primary Key — PK)

A coluna que **identifica cada linha de forma única**. Não pode repetir nem ficar vazia.

```
CLIENTES
┌──────────────┬───────┬─────────────────┐
│ cliente_id   │ nome  │ email           │
│    (PK)      │       │                 │
├──────────────┼───────┼─────────────────┤
│      1       │ Ana   │ ana@email.com   │
│      2       │ Bruno │ bruno@email.com │
└──────────────┴───────┴─────────────────┘
```

Por que não usar o nome como identificador? Porque **nomes se repetem**. Duas Ana Silva existem. Por isso se cria um `id` numérico, sem significado nenhum além de identificar — e que nunca muda, mesmo que a pessoa troque de nome, e-mail ou cidade.

### Chave estrangeira (Foreign Key — FK)

A coluna que **aponta para a chave primária de outra tabela**. É o relacionamento em si.

```
VENDAS
┌──────────┬──────────────┬────────┐
│ venda_id │ cliente_id   │ valor  │
│   (PK)   │    (FK)  ────┼────────┼──→ aponta para CLIENTES.cliente_id
├──────────┼──────────────┼────────┤
│    10    │      1       │ 250.00 │
│    11    │      1       │  90.00 │
│    12    │      2       │ 430.00 │
└──────────┴──────────────┴────────┘
```

A FK também **protege o dado**: o banco recusa uma venda com `cliente_id = 99` se não existir cliente 99. É a chamada **integridade referencial** — uma garantia que a planilha simplesmente não oferece.

> **Como reconhecer:** a chave primária costuma se chamar `id` ou `<tabela>_id` e aparece **uma vez** na sua tabela. A chave estrangeira tem o nome da tabela de origem (`cliente_id` dentro de `vendas`) e **pode repetir** — Ana tem duas vendas, então `cliente_id = 1` aparece duas vezes.

---

## 5. Tipos de relacionamento (cardinalidade)

### Um para muitos (1:N) — o mais comum

Um cliente faz muitas vendas; cada venda pertence a um cliente.

```
CLIENTES ──1────────N── VENDAS
```

A FK fica **do lado do "muitos"** — `cliente_id` mora em `vendas`, não o contrário. Essa é a regra que mais confunde no começo: a tabela que tem muitos registros é a que guarda o apontamento.

### Um para um (1:1)

Um funcionário tem um crachá; um crachá pertence a um funcionário. Raro — normalmente essas informações caberiam na mesma tabela. Usa-se para separar dados sensíveis ou pouco acessados.

### Muitos para muitos (N:N)

Um produto aparece em vários pedidos; um pedido contém vários produtos. **Não é possível representar diretamente** — resolve-se com uma terceira tabela, chamada tabela de junção:

```
PEDIDOS ──1──N── ITENS_PEDIDO ──N──1── PRODUTOS
                  ┌────────────┬─────────────┬────────────┐
                  │ pedido_id  │ produto_id  │ quantidade │
                  │   (FK)     │    (FK)     │            │
                  └────────────┴─────────────┴────────────┘
```

Repare que a tabela do meio ganha um campo próprio (`quantidade`) que não pertence nem ao pedido nem ao produto — pertence à **relação entre eles**. Isso é comum e é um bom sinal de que a modelagem está certa.

---

## 6. Normalização — em poucas palavras

**Normalizar** é organizar as tabelas para eliminar redundância. As três primeiras formas normais, na prática:

| Forma | Regra | Na prática |
|---|---|---|
| **1FN** | Cada célula guarda **um valor só** | Nada de `"mouse, teclado"` numa célula |
| **2FN** | Toda coluna depende da **chave inteira** | Se `nome_cliente` está em `vendas`, ele depende do cliente, não da venda → tirar de lá |
| **3FN** | Nenhuma coluna depende de outra **não-chave** | Se `cidade` determina `estado`, separe em tabela própria |

> **O contraponto:** normalizar demais espalha o dado em muitas tabelas e exige muitos JOINs para responder perguntas simples. Em bancos analíticos (data warehouses), é comum **desnormalizar** de propósito, aceitando repetição em troca de velocidade de consulta. Normalização é para quem **grava** dados; desnormalização é para quem **lê**.

---

## 7. Como se conversa com o banco: SQL

**SQL = Structured Query Language.** É a linguagem para consultar e manipular dados relacionais — e é praticamente universal: o que você aprende no SQLite serve no PostgreSQL, MySQL, SQL Server e BigQuery, com diferenças pequenas.

```sql
-- Ver os dados de uma tabela
SELECT nome, email FROM clientes WHERE estado = 'SP';

-- Juntar duas tabelas pelo relacionamento
SELECT c.nome, v.valor
FROM vendas v
JOIN clientes c ON v.cliente_id = c.cliente_id;

-- Agrupar e somar
SELECT c.nome, SUM(v.valor) AS total
FROM vendas v
JOIN clientes c ON v.cliente_id = c.cliente_id
GROUP BY c.nome
ORDER BY total DESC;
```

O `JOIN` é onde o relacionamento vira resultado: ele usa a **coluna em comum** (`cliente_id`) para remontar, na hora da consulta, o que foi separado em tabelas.

### Paralelo com o que você já sabe

| Pergunta | Excel | Pandas | SQL |
|---|---|---|---|
| Filtrar linhas | Filtro automático | `df[df.estado == 'SP']` | `WHERE estado = 'SP'` |
| Escolher colunas | Ocultar colunas | `df[['nome','email']]` | `SELECT nome, email` |
| Ordenar | Classificar | `df.sort_values('valor')` | `ORDER BY valor` |
| Agrupar e somar | Tabela dinâmica | `df.groupby('estado').sum()` | `GROUP BY estado` |
| Juntar tabelas | PROCV | `df1.merge(df2)` | `JOIN` |

São três sintaxes para as mesmas cinco operações. Aprender uma facilita muito as outras.

---

## 8. Principais bancos relacionais

| Banco | Perfil |
|---|---|
| **SQLite** | Arquivo único, sem servidor. Ideal para aprender e para apps locais |
| **PostgreSQL** | Open source, robusto, o preferido em projetos de dados |
| **MySQL / MariaDB** | Muito usado em aplicações web |
| **SQL Server** | Microsoft, forte em ambiente corporativo |
| **Oracle** | Grandes corporações, bancos, telecom |

> **Por que se começa pelo SQLite:** não exige instalação nem servidor — o banco inteiro é **um arquivo**. E o Python já vem com ele embutido (`import sqlite3`), então funciona no Colab sem configurar nada.

---

## 9. Relacional × não relacional (NoSQL)

| | Relacional (SQL) | Não relacional (NoSQL) |
|---|---|---|
| Estrutura | Tabelas com esquema fixo | Documentos, chave-valor, grafos |
| Esquema | Definido antes | Flexível, muda a qualquer momento |
| Consulta | SQL | Varia por banco |
| Forte em | Consistência, relacionamentos | Escala horizontal, dado variável |
| Exemplos | PostgreSQL, MySQL | MongoDB, Redis, Cassandra |

**Quando usar relacional:** dados estruturados, relacionamentos claros, e quando **consistência importa** — sistema financeiro, cadastro, vendas.

**Quando usar NoSQL:** estrutura muda com frequência, volume enorme, dados semiestruturados — logs, catálogos, dados de sensores.

> Não é uma disputa: a maioria das empresas usa os dois. Ver [cloud-armazenamento.md](../fundamentos/cloud-armazenamento.md) para onde cada um se encaixa na arquitetura.

---

## 10. Por que isso importa para análise de dados

Na prática, **é do banco que vem a maior parte do dado corporativo**. O CSV que alguém te manda quase sempre nasceu de um `SELECT` que outra pessoa rodou.

Saber SQL muda três coisas:

- **Autonomia** — você extrai o que precisa, sem depender de alguém exportar
- **Volume** — o filtro acontece no banco; você traz 5 mil linhas em vez de 5 milhões
- **Entendimento** — ver o esquema revela o que existe e como as coisas se ligam

```python
import sqlite3
import pandas as pd

conexao = sqlite3.connect('loja.db')
df = pd.read_sql("SELECT * FROM clientes WHERE estado = 'SP'", conexao)
df.head()
```

Uma linha de `read_sql()` e o resultado já é um DataFrame — daí em diante, é a análise de sempre.

> **Filtre no banco, não no pandas.** `pd.read_sql("SELECT * FROM vendas", conexao)` traz a tabela inteira para a memória para só então filtrar. Colocar o `WHERE` na consulta é mais rápido e evita estourar a memória — e é o erro mais comum de quem vem do pandas para o SQL.
