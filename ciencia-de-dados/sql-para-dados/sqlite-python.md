# SQLite com Python e Pandas

> O banco de dados que cabe em um arquivo — como criar, consultar e integrar ao pandas no Colab.
>
> Conceitos do modelo relacional: [bancos-dados-relacionais.md](bancos-dados-relacionais.md)

---

## 1. O que é SQLite?

- Um banco de dados **leve e embutido**
- Ideal para **testes, ensino e análises locais**
- Usa arquivos **`.db`** ou funciona direto **na memória**
- Muito usado com **Python + pandas + dashboards simples**

### O que "embutido" significa

Os bancos que você já ouviu falar — PostgreSQL, MySQL, SQL Server — funcionam como **servidores**: um programa fica rodando o tempo todo, escutando conexões, com usuário, senha e porta. Instalar e configurar dá trabalho.

O SQLite não tem nada disso. Ele é uma **biblioteca que roda dentro do seu programa**, e o banco inteiro é **um arquivo**.

| | Banco servidor (PostgreSQL) | SQLite |
|---|---|---|
| Precisa instalar | Sim | **Não** (vem com o Python) |
| Processo rodando | Sim, sempre | Não |
| Onde fica o banco | No servidor | **Um arquivo `.db`** |
| Usuário e senha | Sim | Não |
| Vários usuários simultâneos | Sim | Limitado (leitura sim, escrita não) |
| Para começar a usar | Configuração | `import sqlite3` |

> **A consequência prática:** copiar o banco é copiar um arquivo. Enviar por e-mail, subir no Drive, versionar — tudo funciona, porque é só um arquivo.

### Onde o SQLite é usado de verdade

Não é só ferramenta de ensino. É provavelmente o banco mais instalado do mundo:

- **Celulares** — Android e iOS usam SQLite em quase todo app
- **Navegadores** — histórico, favoritos e cookies do Chrome e Firefox
- **Aplicativos desktop** — configurações e dados locais
- **Análise de dados** — arquivo intermediário, mais rápido e organizado que vários CSVs

**Onde não usar:** aplicação web com muita escrita simultânea. O SQLite permite vários leitores ao mesmo tempo, mas **um escritor por vez** — para isso existe o PostgreSQL.

---

## 2. Conectando

O Python já vem com SQLite embutido — nada para instalar, nem no Colab.

```python
import sqlite3
import pandas as pd

# Cria o arquivo se não existir; abre se já existir
conexao = sqlite3.connect('loja.db')
```

> **Detalhe importante:** `connect()` **cria o arquivo** caso ele não exista, sem avisar. Se você digitar o nome errado, não dá erro — você simplesmente ganha um banco novo e vazio. Ao abrir um banco existente e encontrar zero tabelas, o nome do arquivo é o primeiro suspeito.

### Banco em memória

```python
conexao = sqlite3.connect(':memory:')
```

O banco existe só enquanto o programa roda — some ao fechar. Serve para testes rápidos e para usar SQL sobre DataFrames sem gerar arquivo.

### No Colab

```python
# Banco temporário na sessão (some quando a sessão expira)
conexao = sqlite3.connect('/content/loja.db')

# Banco salvo no Drive (persiste de verdade)
from google.colab import drive
drive.mount('/content/drive')
conexao = sqlite3.connect('/content/drive/MyDrive/dados/loja.db')
```

Ver [lendo-dados-google-drive.md](../python-para-dados/resumos/lendo-dados-google-drive.md).

### Fechando

```python
conexao.close()
```

Ou, melhor, deixando o Python fechar sozinho:

```python
with sqlite3.connect('loja.db') as conexao:
    df = pd.read_sql("SELECT * FROM clientes", conexao)
# fecha automaticamente ao sair do bloco
```

---

## 3. Do DataFrame para o banco

A ponte mais útil do pandas com SQL — `to_sql()` transforma um DataFrame em tabela:

```python
df_clientes = pd.read_csv('clientes_dataset.csv')

df_clientes.to_sql('clientes', conexao, if_exists='replace', index=False)
```

| Parâmetro | O que faz |
|---|---|
| `'clientes'` | Nome da tabela no banco |
| `conexao` | A conexão aberta |
| `if_exists='replace'` | **Apaga e recria** se a tabela já existir |
| `if_exists='append'` | Acrescenta ao que já está lá |
| `if_exists='fail'` | Dá erro se já existir (padrão) |
| `index=False` | Não grava o índice do pandas como coluna |

> **Cuidado com `replace`:** ele **apaga a tabela inteira** antes de gravar. Em notebook de estudo é o que se quer — permite rodar a célula várias vezes sem duplicar dados. Em qualquer coisa com dado real, pense duas vezes antes de usar.

Carregando vários CSVs de uma vez:

```python
pd.read_csv('clientes.csv').to_sql('clientes', conexao, if_exists='replace', index=False)
pd.read_csv('vendas.csv').to_sql('vendas', conexao, if_exists='replace', index=False)
pd.read_csv('produtos.csv').to_sql('produtos', conexao, if_exists='replace', index=False)
```

Agora existem três tabelas relacionáveis — e você pode usar `JOIN` entre elas.

---

## 4. Do banco para o DataFrame

```python
df = pd.read_sql("SELECT * FROM clientes", conexao)
df.head()
```

`pd.read_sql()` executa a consulta e devolve o resultado já como DataFrame. É o caminho normal em análise de dados: **SQL para buscar, pandas para analisar**.

```python
# Filtrando no banco
df_sp = pd.read_sql("SELECT nome, email FROM clientes WHERE estado = 'SP'", conexao)

# Agregando no banco
df_totais = pd.read_sql("""
    SELECT estado, COUNT(*) AS qtd, AVG(total_gasto) AS media
    FROM clientes
    GROUP BY estado
    ORDER BY qtd DESC
""", conexao)
```

> As aspas triplas (`"""`) permitem escrever a consulta em várias linhas, com indentação — muito mais legível que uma string gigante.

> **Filtre no banco, não depois.** `SELECT *` traz a tabela inteira para a memória. Colocar `WHERE`, `GROUP BY` e `LIMIT` na consulta é mais rápido e evita estourar a RAM — o banco foi feito exatamente para isso.

---

## 5. Criando tabelas por SQL

Quando o dado não vem de um DataFrame, cria-se a tabela na mão — e aí se define **tipos e chaves**:

```python
cursor = conexao.cursor()

cursor.execute("""
    CREATE TABLE IF NOT EXISTS clientes (
        cliente_id INTEGER PRIMARY KEY,
        nome       TEXT NOT NULL,
        email      TEXT UNIQUE,
        estado     TEXT,
        idade      INTEGER
    )
""")

cursor.execute("""
    CREATE TABLE IF NOT EXISTS vendas (
        venda_id   INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_id INTEGER,
        valor      REAL,
        data       TEXT,
        FOREIGN KEY (cliente_id) REFERENCES clientes(cliente_id)
    )
""")

conexao.commit()
```

Repare nas restrições, que são justamente o que a planilha não tem: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `FOREIGN KEY`.

### O `cursor` e o `commit`

- **`cursor`** — o objeto que executa comandos e guarda o resultado. Necessário para `CREATE`, `INSERT`, `UPDATE`, `DELETE`.
- **`commit()`** — **confirma** as alterações. Sem ele, nada é gravado de verdade no arquivo.

> Esquecer o `commit()` é o erro mais comum com `sqlite3`: o código roda sem erro nenhum, e ao reabrir o banco os dados não estão lá. `read_sql()` e `to_sql()` do pandas cuidam disso sozinhos — a pegadinha só aparece quando você usa `cursor.execute()` direto.

### Inserindo dados

```python
# Um registro
cursor.execute(
    "INSERT INTO clientes (nome, email, estado) VALUES (?, ?, ?)",
    ("Ana Silva", "ana@email.com", "PE")
)

# Vários de uma vez
clientes = [
    ("Bruno Lima", "bruno@email.com", "SP"),
    ("Carla Souza", "carla@email.com", "RJ"),
]
cursor.executemany(
    "INSERT INTO clientes (nome, email, estado) VALUES (?, ?, ?)",
    clientes
)

conexao.commit()
```

> **Sempre use `?` no lugar dos valores.** Montar a consulta com f-string (`f"... WHERE nome = '{nome}'"`) abre espaço para **SQL injection** e quebra com qualquer apóstrofo no texto — um cliente chamado `O'Brien` já é suficiente. Os `?` deixam o próprio SQLite tratar os valores com segurança.

### Tipos no SQLite

O SQLite tem só cinco tipos: `NULL`, `INTEGER`, `REAL`, `TEXT`, `BLOB`.

Duas consequências:

- **Não existe tipo de data.** Datas são guardadas como `TEXT` no formato `'AAAA-MM-DD'` — que ordena corretamente por ser texto. Ao ler no pandas, converta com `pd.to_datetime()`.
- **Tipagem flexível** — diferente de outros bancos, o SQLite aceita gravar texto numa coluna `INTEGER`. Ele *tenta* converter, mas não recusa. Vale conferir os tipos depois de carregar.

---

## 6. Explorando um banco desconhecido

Ao abrir um `.db` pela primeira vez, três perguntas: quais tabelas existem, quais colunas cada uma tem, e como se ligam.

```python
# Quais tabelas existem
pd.read_sql("SELECT name FROM sqlite_master WHERE type='table'", conexao)

# Estrutura de uma tabela: colunas, tipos, chave primária
pd.read_sql("PRAGMA table_info(clientes)", conexao)

# O comando que criou a tabela — mostra as chaves e restrições
pd.read_sql("SELECT sql FROM sqlite_master WHERE name='vendas'", conexao)

# Espiar o conteúdo sem trazer tudo
pd.read_sql("SELECT * FROM clientes LIMIT 5", conexao)

# Quantas linhas
pd.read_sql("SELECT COUNT(*) AS total FROM vendas", conexao)
```

> `sqlite_master` é a tabela que o SQLite mantém sobre ele mesmo — o catálogo do banco. É por ela que se descobre o que existe ali dentro.

---

## 7. Fluxo completo no Colab

```python
import sqlite3
import pandas as pd

# 1. Conectar (cria o arquivo se não existir)
conexao = sqlite3.connect('/content/loja.db')

# 2. Carregar CSVs como tabelas
pd.read_csv('clientes.csv').to_sql('clientes', conexao, if_exists='replace', index=False)
pd.read_csv('vendas.csv').to_sql('vendas', conexao, if_exists='replace', index=False)

# 3. Conferir o que existe
pd.read_sql("SELECT name FROM sqlite_master WHERE type='table'", conexao)

# 4. Consultar juntando as tabelas
df = pd.read_sql("""
    SELECT c.nome,
           c.estado,
           COUNT(v.venda_id) AS qtd_compras,
           SUM(v.valor)      AS total_gasto
    FROM clientes c
    JOIN vendas v ON c.cliente_id = v.cliente_id
    GROUP BY c.nome, c.estado
    ORDER BY total_gasto DESC
    LIMIT 10
""", conexao)

# 5. Analisar no pandas
df.head(10)

# 6. Fechar
conexao.close()
```

---

## 8. Erros comuns

| Erro | Causa | Solução |
|---|---|---|
| `no such table: clientes` | Tabela não criada, ou banco errado | Listar tabelas em `sqlite_master` |
| Dados somem ao reabrir | Faltou `commit()` | `conexao.commit()` após escrever |
| `database is locked` | Outra conexão aberta escrevendo | Fechar conexões; evitar `.db` no Drive montado |
| `table already exists` | `if_exists` padrão é `fail` | `if_exists='replace'` ou `'append'` |
| Coluna `index` extra | Índice do pandas gravado | `index=False` no `to_sql()` |
| Data não ordena/filtra | Guardada como texto fora do padrão | Usar `'AAAA-MM-DD'` |
| Banco vazio inesperado | `connect()` criou arquivo novo | Conferir o caminho |

---

## 9. Quando usar SQLite na análise

**Vale a pena quando:**

- Há **várias tabelas que se relacionam** — mais organizado que vários CSVs soltos
- Os dados **não cabem confortavelmente na memória** — o SQL filtra antes de trazer
- Você quer **praticar SQL** sem instalar servidor
- Precisa de um **formato intermediário** entre etapas do projeto

**Não vale quando:**

- É uma tabela só, pequena → o CSV resolve
- Vários processos vão escrever ao mesmo tempo → PostgreSQL
- Precisa de acesso remoto por várias pessoas → banco servidor

> **A ideia central:** SQL e pandas não competem. O padrão que funciona é **SQL para buscar e reduzir** — filtrar, juntar, agregar no banco — e **pandas para explorar e visualizar** o resultado já enxuto.
