# Exercício 1 — Nomes e telefones dos clientes

> Base de prática: **Vestuário**. Praticando `SELECT` e `ORDER BY`.

---

## Enunciado

Escreva uma consulta que retorne os **nomes e telefones** de todos os clientes cadastrados. Atenção:

- Retorne apenas as colunas `nome` e `telefone` (exatamente com esses nomes).
- Ordene as linhas pelo `id` do cliente em ordem **crescente** (`ASC`).

---

## Solução

```sql
SELECT nome, telefone
FROM cliente
ORDER BY id ASC;
```

---

## Explicação

- `SELECT nome, telefone` → seleciona **apenas** as duas colunas pedidas, com exatamente esses nomes (evitando `SELECT *`).
- `FROM cliente` → indica a tabela de origem dos dados.
- `ORDER BY id ASC` → ordena o resultado pelo `id` do cliente em ordem **crescente**. O `ASC` é opcional (é o padrão), mas deixa a intenção explícita.
