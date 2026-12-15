# SQL — Consultas (SELECT e WHERE)

> Como perguntar ao banco exatamente o que você quer saber.
>
> Antes: [bancos-dados-relacionais.md](bancos-dados-relacionais.md) · [sqlite-python.md](sqlite-python.md)

---

## 1. Entendendo SELECT e WHERE

- **`SELECT`** = o que você quer **ver**
- **`WHERE`** = qual **condição** aplicar

**Exemplo:** *Quero ver o nome e cidade dos clientes que são de SP*

```sql
SELECT nome, cidade FROM clientes WHERE cidade = 'SP'
```

Lendo a consulta como uma frase:

```sql
SELECT nome, cidade    -- quais colunas mostrar
FROM   clientes        -- de qual tabela
WHERE  cidade = 'SP'   -- filtrando quais linhas
```

| Palavra | Pergunta que responde |
|---|---|
| `SELECT` | **O quê?** — quais colunas |
| `FROM` | **De onde?** — qual tabela |
| `WHERE` | **Quais?** — qual condição as linhas devem atender |

> **A grande diferença para o Python:** SQL é uma linguagem **declarativa**. Você descreve o *resultado que quer*, não o passo a passo para chegar nele. Não existe laço nem `if` — você diz "quero os clientes de SP" e o banco decide como buscar da forma mais rápida.

> **Detalhe do exemplo:** SP é um **estado**, não uma cidade. Se a base tiver as duas colunas, o certo seria `WHERE estado = 'SP'` — `WHERE cidade = 'SP'` retornaria zero linhas, sem dar erro nenhum. É o lembrete de sempre: **entenda o contexto dos dados antes de consultar**. Resultado vazio quase nunca significa "não existe"; costuma significar "perguntei errado".

---

## 2. SELECT — escolhendo colunas

```sql
SELECT * FROM clientes;                    -- todas as colunas
SELECT nome, email FROM clientes;          -- só essas duas
SELECT DISTINCT estado FROM clientes;      -- valores únicos, sem repetir
SELECT nome AS cliente FROM clientes;      -- renomeia a coluna no resultado
```

### `SELECT *` — útil para espiar, ruim para usar

O `*` traz **todas** as colunas. Serve para conhecer a tabela, mas em consulta de verdade é melhor listar o que precisa: menos dado trafegando, mais rápido, e o resultado não muda se alguém adicionar uma coluna na tabela.

```sql
SELECT * FROM clientes LIMIT 5;   -- o jeito certo de espiar
```

### Criando colunas no resultado

```sql
SELECT nome,
       total_gasto,
       total_gasto * 0.1 AS cashback,
       idade / 10        AS decada
FROM clientes;
```

A coluna calculada existe só no resultado — a tabela não é alterada.

---

## 3. WHERE — filtrando linhas

### Operadores de comparação

```sql
WHERE idade = 30            -- igual (um = só, diferente do Python)
WHERE idade != 30           -- diferente (ou <>)
WHERE idade > 30            -- maior
WHERE idade >= 30           -- maior ou igual
WHERE total_gasto < 100     -- menor
```

> Em SQL, **igualdade é `=`**, com um sinal só. O `==` do Python dá erro de sintaxe em vários bancos.

### Texto vai entre aspas simples

```sql
WHERE estado = 'SP'         -- ✅ aspas simples
WHERE estado = SP           -- ❌ o banco procura uma COLUNA chamada SP
```

Números não levam aspas: `WHERE idade = 30`.

### Combinando condições

```sql
WHERE estado = 'SP' AND idade > 30           -- as duas
WHERE estado = 'SP' OR estado = 'RJ'         -- qualquer uma
WHERE NOT estado = 'SP'                      -- a negação
WHERE (estado = 'SP' OR estado = 'RJ') AND idade > 30
```

> **Use parênteses ao misturar `AND` e `OR`.** O `AND` é avaliado primeiro, então `A OR B AND C` significa `A OR (B AND C)` — quase nunca o que se quer. Os parênteses tornam a intenção explícita e evitam um erro que **não gera mensagem nenhuma**, só resultado errado.

### Operadores especiais

```sql
WHERE estado IN ('SP', 'RJ', 'MG')          -- em uma lista (melhor que vários OR)
WHERE estado NOT IN ('SP', 'RJ')
WHERE idade BETWEEN 25 AND 40               -- faixa, inclusive nos extremos
WHERE email IS NULL                         -- vazio
WHERE email IS NOT NULL                     -- preenchido
```

> **`NULL` é diferente de tudo — inclusive de si mesmo.** `WHERE email = NULL` **nunca** retorna nada, mesmo havendo e-mails vazios. Tem de ser `IS NULL`. É a pegadinha nº 1 de quem está começando.

### Busca por texto com `LIKE`

```sql
WHERE nome LIKE 'Ana%'        -- começa com "Ana"
WHERE nome LIKE '%Silva'      -- termina com "Silva"
WHERE nome LIKE '%Souza%'     -- contém "Souza"
WHERE cep  LIKE '_____-___'   -- _ representa exatamente um caractere
```

- `%` → qualquer quantidade de caracteres (inclusive nenhum)
- `_` → exatamente um caractere

No SQLite, `LIKE` **ignora maiúsculas/minúsculas** para caracteres ASCII — mas não para acentuados. Em outros bancos o comportamento muda, então para garantir:

```sql
WHERE UPPER(nome) LIKE '%SILVA%'
```

---

## 4. ORDER BY e LIMIT

```sql
SELECT nome, total_gasto
FROM clientes
ORDER BY total_gasto DESC        -- DESC = maior para o menor
LIMIT 10;                        -- só os 10 primeiros
```

- `ASC` — crescente (padrão, pode omitir)
- `DESC` — decrescente
- Vários critérios: `ORDER BY estado ASC, total_gasto DESC`

> `ORDER BY ... DESC LIMIT 10` é o "top 10" do SQL — a resposta para "quem são os maiores?", que no Excel exigiria classificar a planilha inteira.

`LIMIT` também é a forma segura de testar uma consulta em tabela grande antes de rodar valendo.

---

## 5. Funções de agregação

Calculam **um valor a partir de várias linhas**:

```sql
SELECT COUNT(*)          AS qtd_clientes,     -- quantas linhas
       AVG(idade)        AS idade_media,      -- média
       SUM(total_gasto)  AS faturamento,      -- soma
       MIN(total_gasto)  AS menor_gasto,
       MAX(total_gasto)  AS maior_gasto
FROM clientes;
```

| Função | O que faz |
|---|---|
| `COUNT(*)` | Conta **linhas** |
| `COUNT(coluna)` | Conta valores **não nulos** daquela coluna |
| `COUNT(DISTINCT coluna)` | Conta valores **distintos** |
| `SUM()` | Soma |
| `AVG()` | Média |
| `MIN()` / `MAX()` | Menor / maior |

> **`COUNT(*)` × `COUNT(coluna)`:** o primeiro conta todas as linhas; o segundo ignora os `NULL`. A diferença entre os dois é exatamente **quantos vazios existem** naquela coluna — um jeito rápido de medir qualidade do dado:
>
> ```sql
> SELECT COUNT(*) AS total, COUNT(email) AS com_email FROM clientes;
> ```

---

## 6. GROUP BY — agregando por categoria

Aplica a agregação **por grupo**, em vez de na tabela inteira:

```sql
SELECT estado,
       COUNT(*)         AS qtd_clientes,
       AVG(total_gasto) AS gasto_medio
FROM clientes
GROUP BY estado
ORDER BY qtd_clientes DESC;
```

Resultado: uma linha por estado.

```
estado  qtd_clientes  gasto_medio
SP           412         1250.30
RJ           188          980.15
MG           142         1105.70
```

> **É a tabela dinâmica do Excel, em SQL** — e o `groupby()` do pandas. As três ferramentas fazem a mesma coisa: agrupar por uma categoria e calcular algo dentro de cada grupo. Ver [excel-exploracao-dados.md](../fundamentos/excel-exploracao-dados.md).

**A regra do `GROUP BY`:** toda coluna do `SELECT` que **não** está dentro de uma função de agregação precisa aparecer no `GROUP BY`.

```sql
-- ❌ nome não está agregado nem agrupado — resultado imprevisível
SELECT estado, nome, COUNT(*) FROM clientes GROUP BY estado;

-- ✅
SELECT estado, COUNT(*) FROM clientes GROUP BY estado;
```

> O SQLite é permissivo e **aceita** a primeira versão, devolvendo um nome qualquer do grupo. A maioria dos outros bancos recusa com erro. Não confie nisso.

### HAVING — filtrando grupos

```sql
SELECT estado, COUNT(*) AS qtd
FROM clientes
WHERE idade > 18            -- filtra LINHAS, antes de agrupar
GROUP BY estado
HAVING COUNT(*) > 50        -- filtra GRUPOS, depois de agregar
ORDER BY qtd DESC;
```

| | Filtra o quê | Quando | Pode usar agregação |
|---|---|---|---|
| `WHERE` | Linhas individuais | Antes do agrupamento | ❌ |
| `HAVING` | Grupos já formados | Depois do agrupamento | ✅ |

> "Estados com mais de 50 clientes" só pode ser respondido **depois** de contar — por isso `HAVING`. Já "clientes maiores de 18" é sobre cada linha, antes de agrupar — por isso `WHERE`.

---

## 7. A ordem que importa

A ordem de **escrita** é fixa:

```sql
SELECT   colunas
FROM     tabela
WHERE    condição de linha
GROUP BY agrupamento
HAVING   condição de grupo
ORDER BY ordenação
LIMIT    quantidade
```

Mas a ordem de **execução** é outra — e entender isso resolve vários erros:

```
1. FROM      → pega a tabela
2. WHERE     → descarta linhas
3. GROUP BY  → forma os grupos
4. HAVING    → descarta grupos
5. SELECT    → escolhe/calcula as colunas
6. ORDER BY  → ordena
7. LIMIT     → corta
```

Duas consequências práticas:

- **O `WHERE` não enxerga apelidos do `SELECT`.** `SELECT total_gasto * 0.1 AS cashback ... WHERE cashback > 50` dá erro: quando o `WHERE` roda, o apelido ainda não existe.
- **O `ORDER BY` enxerga.** Ele executa **depois** do `SELECT`, então `ORDER BY cashback` funciona normalmente.

---

## 8. Executando no Python

```python
import sqlite3
import pandas as pd

conexao = sqlite3.connect('loja.db')

df = pd.read_sql("""
    SELECT nome, cidade, estado, total_gasto
    FROM clientes
    WHERE estado = 'SP' AND total_gasto > 500
    ORDER BY total_gasto DESC
    LIMIT 20
""", conexao)

df.head()
```

### Parâmetros na consulta

```python
estado = 'SP'
minimo = 500

df = pd.read_sql(
    "SELECT nome, total_gasto FROM clientes WHERE estado = ? AND total_gasto > ?",
    conexao,
    params=(estado, minimo)
)
```

> Use `params` em vez de f-string. Evita **SQL injection** e funciona com valores que contêm apóstrofo — um nome como `O'Brien` quebra a f-string, mas não o `?`.

---

## 9. SQL × Pandas — as mesmas operações

| Operação | SQL | Pandas |
|---|---|---|
| Escolher colunas | `SELECT nome, email` | `df[['nome','email']]` |
| Filtrar | `WHERE estado = 'SP'` | `df[df.estado == 'SP']` |
| Ordenar | `ORDER BY valor DESC` | `df.sort_values('valor', ascending=False)` |
| Limitar | `LIMIT 10` | `df.head(10)` |
| Únicos | `SELECT DISTINCT estado` | `df.estado.unique()` |
| Contar | `COUNT(*)` | `len(df)` |
| Agrupar | `GROUP BY estado` | `df.groupby('estado')` |
| Filtrar grupo | `HAVING COUNT(*) > 50` | `.filter(lambda g: len(g) > 50)` |
| Nulos | `WHERE email IS NULL` | `df[df.email.isna()]` |

> **Quando usar cada um:** o SQL roda **no banco** e é imbatível para filtrar e agregar volume grande — traz só o resultado. O pandas roda **na sua memória** e é melhor para explorar, transformar e visualizar. O fluxo eficiente combina os dois: reduza no SQL, analise no pandas.

---

## 10. Onde o SQL entra na prática nas empresas

- 🔍 **Dashboards:** os dados vêm de SQL antes de virar gráfico
- 📊 **BI (Power BI, Tableau):** se conectam com bancos e fazem queries
- 🤖 **Automação de relatórios:** scripts em Python que usam SQL
- 🏢 **Extração de dados de sistemas:** CRM, ERP, e-commerces

### Dashboards e BI

Todo gráfico de dashboard é, no fundo, o resultado de uma consulta. O visual de "Faturamento por estado" é literalmente um `GROUP BY estado` com `SUM(valor)` — o BI só desenha o que o SQL devolveu.

Ferramentas como **Power BI**, **Tableau**, **Looker** e **Metabase** se conectam direto ao banco. Elas oferecem interface visual para montar consultas, mas:

- A interface cobre o básico; **cálculo específico exige SQL escrito à mão**
- Dashboard lento quase sempre é **consulta mal feita**, não a ferramenta
- Quem sabe SQL entende o que o dashboard está realmente contando — e percebe quando o número está errado

> É por isso que "saber Power BI" sem SQL trava rápido. A ferramenta é a vitrine; o SQL é o que sustenta.

### Automação de relatórios

O relatório que alguém monta à mão toda segunda-feira normalmente pode virar script:

```python
import sqlite3
import pandas as pd

conexao = sqlite3.connect('vendas.db')

df = pd.read_sql("""
    SELECT estado,
           COUNT(*)    AS pedidos,
           SUM(valor)  AS faturamento
    FROM vendas
    WHERE data >= date('now', '-7 days')
    GROUP BY estado
    ORDER BY faturamento DESC
""", conexao)

df.to_excel('relatorio_semanal.xlsx', index=False)
```

**SQL busca, pandas trata, Excel entrega.** É a combinação mais comum no dia a dia — e transforma uma tarefa recorrente de duas horas em um script que roda em segundos.

### Extração de dados de sistemas

Os sistemas que a empresa usa guardam tudo em bancos relacionais:

| Sistema | O que guarda |
|---|---|
| **CRM** (Salesforce, HubSpot, Pipedrive) | Clientes, contatos, funil de vendas |
| **ERP** (SAP, TOTVS, Oracle) | Estoque, financeiro, compras, notas |
| **E-commerce** (Shopify, VTEX, Magento) | Pedidos, produtos, carrinhos |
| **Sistemas internos** | O que for específico do negócio |

Muitos oferecem relatório pronto e exportação em CSV — mas o relatório pronto responde só o que alguém previu que seria perguntado. Com acesso ao banco (ou ao data warehouse que copia esses dados), você formula **sua** pergunta.

### O que muda na sua rotina

| Sem SQL | Com SQL |
|---|---|
| Pedir extração e esperar dias | Extrair na hora |
| Receber o que o outro achou relevante | Buscar exatamente o que precisa |
| Baixar CSV gigante e filtrar no Excel | Filtrar no banco e trazer só o necessário |
| Refazer o relatório toda semana | Rodar o script |
| Confiar no número do dashboard | Conferir de onde ele vem |

> **Por que SQL sobrevive há 50 anos:** é a língua franca dos dados. PostgreSQL, MySQL, SQL Server, BigQuery, Redshift, Snowflake, Databricks — todos falam SQL, com variações pequenas. Aprender uma vez serve para a carreira inteira, e é por isso que aparece em praticamente toda vaga de dados.

---

## 11. Erros comuns

| Erro | Causa | Correção |
|---|---|---|
| `no such column: SP` | Texto sem aspas | `WHERE estado = 'SP'` |
| Resultado vazio sem erro | Valor não existe como escrito | Conferir com `SELECT DISTINCT estado` |
| `WHERE email = NULL` não filtra | `NULL` não se compara com `=` | `IS NULL` |
| `AND`/`OR` com resultado estranho | Precedência | Usar parênteses |
| Apelido não funciona no `WHERE` | Ordem de execução | Repetir a expressão, ou usar subconsulta |
| Erro no `GROUP BY` | Coluna nem agregada nem agrupada | Incluir no `GROUP BY` |
| Consulta travando | Tabela grande sem filtro | `LIMIT` para testar antes |

> **O erro mais perigoso é o que não dá erro:** resultado vazio ou número errado. Antes de concluir qualquer coisa, confira se os valores existem como você escreveu — maiúsculas, acentos e espaços em branco (`'SP '` ≠ `'SP'`) derrubam o filtro silenciosamente.
