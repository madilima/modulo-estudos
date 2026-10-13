# Aula 4 — Banco de Dados

## O que é um Banco de Dados?

É um sistema organizado para **armazenar, consultar e gerenciar dados** de forma persistente — ou seja, os dados continuam existindo mesmo depois que a aplicação é desligada.

**Resposta direta:** sem banco de dados, todo dado da sua aplicação (usuários, produtos, pedidos) seria perdido a cada vez que o servidor reiniciasse.

---

## 1. SQL vs NoSQL

Existem dois grandes grupos de bancos de dados:

| Critério | SQL (relacional) | NoSQL (não relacional) |
|---|---|---|
| Estrutura | Tabelas com colunas e linhas fixas | Documentos, chave-valor, grafos, etc. |
| Esquema | Rígido (schema definido antes) | Flexível (schema pode variar) |
| Exemplos | PostgreSQL, MySQL, SQL Server | MongoDB, Redis, Cassandra |
| Relacionamentos | Fortes, via chaves estrangeiras | Geralmente mais simples ou embutidos |
| Quando usar | Dados estruturados, com relações claras (ex: sistema financeiro) | Dados variáveis, grande volume, alta velocidade (ex: cache, logs) |

**Resposta direta:** para quem está começando, o caminho recomendado é aprender **SQL primeiro** — é o mais cobrado no mercado e ensina a base de modelagem de dados que ajuda a entender qualquer outro banco depois.

---

## 2. Conceitos básicos de banco relacional (SQL)

### Tabela

Uma tabela é como uma planilha: linhas (registros) e colunas (atributos).

**Exemplo — tabela `produtos`:**

| id | nome | preco | estoque |
|---|---|---|---|
| 1 | Tênis Azul | 199.90 | 15 |
| 2 | Camiseta Branca | 49.90 | 40 |

### Chave Primária (Primary Key)

É a coluna que identifica **unicamente** cada linha da tabela. Nunca se repete.

```sql
CREATE TABLE produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    estoque INT DEFAULT 0
);
```

### Chave Estrangeira (Foreign Key)

É a coluna que **relaciona** uma tabela com outra.

**Exemplo:** um pedido pertence a um cliente.

```sql
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE pedidos (
    id SERIAL PRIMARY KEY,
    cliente_id INT REFERENCES clientes(id),
    data_pedido DATE NOT NULL,
    total DECIMAL(10, 2)
);
```

**Resposta direta:** `cliente_id` na tabela `pedidos` é uma chave estrangeira — ela aponta para o `id` na tabela `clientes`, criando o relacionamento entre as duas.

---

## 3. Os comandos SQL essenciais (CRUD)

CRUD = **C**reate, **R**ead, **U**pdate, **D**elete — as quatro operações básicas com dados.

### CREATE — inserir dados

```sql
INSERT INTO produtos (nome, preco, estoque)
VALUES ('Tênis Azul', 199.90, 15);
```

### READ — consultar dados

```sql
-- Buscar todos os produtos
SELECT * FROM produtos;

-- Buscar produtos com preço acima de 100
SELECT nome, preco FROM produtos WHERE preco > 100;

-- Ordenar por preço, do maior para o menor
SELECT * FROM produtos ORDER BY preco DESC;

-- Contar quantos produtos existem
SELECT COUNT(*) FROM produtos;
```

### UPDATE — atualizar dados

```sql
UPDATE produtos
SET preco = 179.90
WHERE id = 1;
```

### DELETE — remover dados

```sql
DELETE FROM produtos
WHERE id = 1;
```

**Atenção:** sempre use `WHERE` em `UPDATE` e `DELETE` — sem ele, o comando afeta **todas as linhas da tabela**.

---

## 4. JOIN — combinando dados de tabelas relacionadas

`JOIN` é usado para buscar dados que estão espalhados em tabelas diferentes, mas relacionadas.

```sql
SELECT pedidos.id, clientes.nome, pedidos.total
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id;
```

**Resposta direta:** isso retorna os pedidos junto com o nome do cliente correspondente, mesmo os dados estando em tabelas separadas.

---

## 5. Modelagem básica de dados

Modelar dados é decidir **quais tabelas existem** e **como elas se relacionam**. Os tipos de relacionamento mais comuns:

| Tipo | Exemplo |
|---|---|
| Um para um (1:1) | Um usuário tem um perfil |
| Um para muitos (1:N) | Um cliente tem vários pedidos |
| Muitos para muitos (N:N) | Um produto pode estar em vários pedidos, e um pedido pode ter vários produtos |

### Exemplo de relacionamento muitos-para-muitos (usa tabela intermediária)

```sql
CREATE TABLE pedido_produtos (
    pedido_id INT REFERENCES pedidos(id),
    produto_id INT REFERENCES produtos(id),
    quantidade INT NOT NULL,
    PRIMARY KEY (pedido_id, produto_id)
);
```

---

## 6. Conectando o banco de dados ao Back-end

### Em Java + Spring (usando JPA/Hibernate — visto na aula anterior)

O Spring já faz a tradução entre objetos Java e tabelas do banco automaticamente através do **JPA** (Java Persistence API):

```java
@Entity
public class Produto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private Double preco;
}
```

Configuração da conexão em `application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/minha_loja
spring.datasource.username=postgres
spring.datasource.password=senha123
spring.jpa.hibernate.ddl-auto=update
```

### Em Python + Flask (usando SQLAlchemy)

```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://usuario:senha@localhost:5432/minha_loja'

class Produto(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False)
    preco = db.Column(db.Float, nullable=False)
```

**Resposta direta:** tanto o JPA (Java) quanto o SQLAlchemy (Python) são chamados de **ORM** (Object-Relational Mapping) — eles permitem trabalhar com o banco usando objetos da linguagem, sem escrever SQL manualmente na maior parte do tempo.

---

## 7. Noções de NoSQL (MongoDB como exemplo)

Em vez de tabelas, o MongoDB guarda **documentos** em formato parecido com JSON:

```json
{
  "_id": "64f1a2b3c4d5e6f7890",
  "nome": "Tênis Azul",
  "preco": 199.90,
  "tags": ["esporte", "corrida", "azul"]
}
```

**Quando usar NoSQL:**
- Dados que não têm estrutura fixa (cada "produto" pode ter campos diferentes)
- Alto volume de escrita/leitura (ex: logs, feeds de rede social)
- Prototipagem rápida sem definir esquema

**Resposta direta:** NoSQL não é "melhor" que SQL — é uma ferramenta diferente, para problemas diferentes. A maioria dos sistemas do dia a dia (e-commerce, sistemas de gestão) ainda usa SQL como base principal.

---

## Resumo rápido (perguntas e respostas diretas)

**Qual a diferença entre SQL e NoSQL?**
SQL usa tabelas com estrutura fixa e forte relacionamento; NoSQL usa formatos mais flexíveis (documentos, chave-valor) sem esquema rígido.

**O que é uma chave primária?**
A coluna que identifica unicamente cada linha de uma tabela.

**O que é uma chave estrangeira?**
Uma coluna que relaciona uma tabela a outra, referenciando a chave primária dela.

**O que significa CRUD?**
Create, Read, Update, Delete — as quatro operações básicas de manipulação de dados.

**O que é um ORM?**
Uma ferramenta que traduz objetos da linguagem de programação em registros do banco de dados, evitando escrever SQL manualmente na maior parte das vezes.

---

## Próximos passos

Com front-end, back-end e banco de dados entendidos, a próxima aula (Git e GitHub) mostra como **versionar e compartilhar seu código** — algo essencial em qualquer projeto, sozinho ou em equipe.
