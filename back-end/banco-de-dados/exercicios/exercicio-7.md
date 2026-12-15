# Exercício 7 — Criando a tabela categoria

> Base de prática: **Vestuário**. Praticando `CREATE TABLE` (DDL).

---

## Enunciado

Precisamos criar uma nova classificação para nossos produtos. Escreva o comando para criar a tabela `categoria` com as seguintes colunas e regras:

- `id`: tipo inteiro (`INTEGER`) e **chave primária** (`PRIMARY KEY`).
- `nome`: tipo texto (`VARCHAR(64)`) e **obrigatório** (`NOT NULL`).
- `ativo`: tipo caractere (`CHAR(1)`) e com **valor padrão** (`DEFAULT`) igual a `'S'`.

---

## Solução

```sql
CREATE TABLE categoria (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(64) NOT NULL,
  ativo CHAR(1) DEFAULT 'S'
);
```

---

## Explicação

- `id INTEGER PRIMARY KEY` → define a coluna `id` como número inteiro e **chave primária** da tabela.
- `nome VARCHAR(64) NOT NULL` → define a coluna `nome` como texto de até 64 caracteres, sendo **obrigatório** o preenchimento.
- `ativo CHAR(1) DEFAULT 'S'` → define a coluna `ativo` como caractere único, com valor padrão `'S'` caso nenhum valor seja informado na inserção.
