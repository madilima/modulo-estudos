# Exercício 9 — Chave estrangeira entre produto e categoria

> Base de prática: **Vestuário**. Praticando `FOREIGN KEY` e *constraints* (DDL).

---

## Enunciado

Como cada exercício do nosso sistema roda em um **ambiente isolado**, a tabela `categoria` que você criou anteriormente não existe mais nesta sessão. Para este exercício, você precisará fazer três operações:

- Recrie a tabela `categoria` (`id INTEGER PRIMARY KEY`, `nome VARCHAR(64) NOT NULL`, `ativo CHAR(1) DEFAULT 'S'`).
- Adicione uma coluna chamada `categoria_id` do tipo inteiro (`INTEGER`) na tabela `produto`.
- Adicione uma restrição de **chave estrangeira** (`FOREIGN KEY`) na tabela `produto`, referenciando a coluna `id` da tabela `categoria`.

---

## Solução

```sql
-- 1. Recriar a tabela categoria
CREATE TABLE categoria (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(64) NOT NULL,
  ativo CHAR(1) DEFAULT 'S'
);

-- 2. Adicionar a coluna categoria_id na tabela produto
ALTER TABLE produto
ADD COLUMN categoria_id INTEGER;

-- 3. Adicionar a restrição de chave estrangeira
ALTER TABLE produto
ADD CONSTRAINT fk_produto_categoria
FOREIGN KEY (categoria_id) REFERENCES categoria(id);
```

---

## Explicação

- **Passo 1** → recria a tabela `categoria` com as mesmas colunas e regras de antes.
- **Passo 2** → adiciona a coluna `categoria_id` (tipo `INTEGER`) na tabela `produto`, que vai armazenar a referência à categoria de cada produto.
- **Passo 3** → cria a restrição `FOREIGN KEY`, nomeada `fk_produto_categoria`, garantindo que todo valor de `categoria_id` em `produto` precise existir como `id` na tabela `categoria`.
