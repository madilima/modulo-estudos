# Caso Prático — Resolvendo uma Investigação

> Aplicando filtros (`WHERE`, `BETWEEN`, `AND`) e `INNER JOIN` para afunilar uma lista de suspeitos até identificar os responsáveis.

---

## Estrutura das tabelas

- **Tabela `pessoa`** → contém informações básicas sobre as pessoas, como `id` e `data_nascimento`.
- **Tabela `pessoa_caracteristicas`** → armazena características específicas, como cor da pele e cor do cabelo, além de uma referência ao `id` da pessoa (`pessoa_id`).

---

## Realizando a consulta

Vamos começar identificando pessoas com idade **entre 17 e 20 anos**. Para isso, utilizamos a seguinte instrução SQL:

```sql
SELECT COUNT(*)
FROM pessoa
WHERE YEAR(CURDATE()) - YEAR(data_nascimento) BETWEEN 17 AND 20;
```

Essa consulta retornou **2.095 pessoas**. Agora, vamos adicionar mais filtros para restringir nossa busca.

---

## Adicionando características

A próxima etapa é filtrar por características específicas. Vamos buscar pessoas com:

- Cor da pele igual a **azul**.
- Cor do cabelo igual a **branco**.

A consulta SQL para isso seria:

```sql
SELECT COUNT(*)
FROM pessoa_caracteristicas
WHERE cor_pele = 'azul' AND cor_cabelo = 'branco';
```

Essa consulta retornou **2.018 pessoas**. Agora, vamos incluir a **profissão** como mais um filtro, considerando que a profissão provável é `artesão`:

```sql
SELECT COUNT(*)
FROM pessoa
JOIN pessoa_caracteristicas ON pessoa.id = pessoa_caracteristicas.pessoa_id
WHERE cor_pele = 'azul' AND cor_cabelo = 'branco' AND profissao = 'artesao';
```

Após adicionar a profissão, a lista de suspeitos caiu para **43**.

---

## Utilizando INNER JOIN

Para obter informações detalhadas, utilizamos o `INNER JOIN` entre as tabelas `pessoa` e `pessoa_caracteristicas`:

```sql
SELECT *
FROM pessoa
INNER JOIN pessoa_caracteristicas ON pessoa.id = pessoa_caracteristicas.pessoa_id
WHERE cor_pele = 'azul' AND cor_cabelo = 'branco' AND profissao = 'artesao';
```

Essa consulta nos permite visualizar todos os dados relevantes e, após a execução, a lista de suspeitos foi reduzida para apenas **duas pessoas**.

---

## Conclusão

Utilizando `INNER JOIN` e filtros, conseguimos refinar nossa busca e identificar possíveis suspeitos. Se tivermos mais perguntas — como características adicionais (barba, formato do cabelo, altura, peso) — poderemos afunilar ainda mais nossa lista.

---

## Consulta completa

Reunindo todos os filtros em uma única consulta:

```sql
SELECT *
FROM pessoa
INNER JOIN pessoa_caracteristicas ON pessoa.id = pessoa_caracteristicas.pessoa_id
WHERE YEAR(CURDATE()) - YEAR(data_nascimento) BETWEEN 17 AND 20
  AND cor_pele = 'azul'
  AND cor_cabelo = 'branco'
  AND profissao = 'artesao';
```
