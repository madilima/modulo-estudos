# Aula 2 — Ambiente de Trabalho com PostgreSQL e PgAdmin

> Primeiros passos dentro do PgAdmin: criar um banco, abrir a Query Tool e rodar os comandos SQL básicos (CREATE, INSERT, SELECT, WHERE).

---

## Acessando o PgAdmin

Com o ambiente configurado (ver [ambiente](ambiente.md)), acesse o PgAdmin em `http://localhost:5050/browser`. Ali você vê a estrutura do servidor e gerencia suas bases de dados.

---

## Criando um banco de dados

1. Clique com o **botão direito** no servidor e escolha a opção de criar um novo banco de dados.
2. Dê um nome ao banco (por exemplo, `imdb`) e salve.

### Acessando a Query Tool

Depois de criar o banco, clique com o **botão direito** sobre ele e selecione **Query Tool**. É nessa janela que você digita e executa comandos SQL.

---

## Criando uma tabela

Ao criar uma tabela, é importante definir uma **chave primária** — a coluna que identifica cada registro de forma única e impede duplicidades.

```sql
CREATE TABLE filme (
    posicao INT NOT NULL,
    titulo VARCHAR(255),
    ano INT,
    bilheteira DECIMAL,
    orcamento DECIMAL,
    PRIMARY KEY (posicao)
);
```

- `posicao INT NOT NULL` → coluna inteira que **não pode ficar vazia** (`NOT NULL`), já que será a chave primária.
- `titulo VARCHAR(255)` → texto de até 255 caracteres.
- `bilheteira DECIMAL` / `orcamento DECIMAL` → números com casas decimais (valores monetários).
- `PRIMARY KEY (posicao)` → define `posicao` como **chave primária** da tabela.

---

## Inserindo dados

```sql
INSERT INTO filme (posicao, titulo, ano, bilheteira, orcamento) VALUES
(1, 'Avatar', 2009, 2787965087, 237000000),
(2, 'Titanic', 1997, 2187463944, 200000000);
```

- `INSERT INTO filme (colunas...) VALUES (...)` → insere registros informando o valor de cada coluna na ordem declarada.
- As tuplas separadas por vírgula permitem inserir **vários filmes de uma vez**.

---

## Consultando dados

```sql
SELECT * FROM filme;
```

O `*` traz **todas as colunas** de todos os registros. Útil para explorar a tabela rapidamente (mas veja *Boas práticas* abaixo).

### Filtrando resultados com `WHERE`

```sql
SELECT * FROM filme WHERE ano = 2009;
```

A cláusula `WHERE` aplica um **filtro**: só retornam as linhas em que a condição é verdadeira — aqui, apenas os filmes de 2009.

---

## Boas práticas

- **Evite `SELECT *`** → sempre que possível, especifique só as colunas que você realmente precisa. Isso melhora a performance e deixa claro o que a consulta retorna.
- **Use chaves primárias** → toda tabela deve ter uma, para garantir a unicidade dos registros e permitir relacionamentos confiáveis.
