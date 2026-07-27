# Exercício 8 — Adicionando uma coluna à tabela cliente

> Base de prática: **Vestuário**. Praticando `ALTER TABLE` (DDL).

---

## Enunciado

A equipe de vendas solicitou um novo campo para anotar detalhes específicos sobre os clientes. Altere a tabela `cliente` adicionando uma nova coluna chamada `observacao`. Atenção:

- A coluna deve ser do tipo texto (`VARCHAR(255)`).
- A coluna deve permitir valores nulos (`NULL`).

---

## Solução

```sql
ALTER TABLE cliente
ADD COLUMN observacao VARCHAR(255) NULL;
```

---

## Explicação

- `ALTER TABLE cliente` → indica que estamos alterando a estrutura da tabela `cliente`.
- `ADD COLUMN observacao VARCHAR(255) NULL` → adiciona a nova coluna `observacao`, do tipo texto com até 255 caracteres, permitindo valores nulos (o que já é o comportamento padrão, mas está explícito conforme solicitado).

> **Observação:** em alguns bancos, como Oracle, a sintaxe pode variar ligeiramente (`ADD (observacao VARCHAR2(255) NULL)`). Se você estiver usando um SGBD específico (MySQL, PostgreSQL, SQL Server, Oracle), confirme a sintaxe exata na documentação.
