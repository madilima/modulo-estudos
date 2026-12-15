# Subqueries (Subconsultas)

> Consultas dentro de outras consultas: uso na cláusula `WHERE`, o operador `IN` e a comparação com `EXISTS`.

---

## O que são subqueries

**Subqueries**, ou subconsultas, são consultas SQL que estão inseridas dentro de outras cláusulas. Elas podem ser utilizadas nas cláusulas `SELECT`, `WHERE` e `FROM`. Nesta aula, vamos focar em como utilizá-las na cláusula `WHERE` para filtrar resultados.

---

## Utilizando subqueries na cláusula WHERE

Para exemplificar, imagine que você deseja consultar todos os imóveis de uma cidade específica, como **Valíria**, e filtrar por tipos de imóveis, como comercial e residencial. Em vez de usar valores fixos, podemos usar uma subquery para dinamizar essa consulta:

```sql
SELECT * FROM imoveis
WHERE bairro IN (
    SELECT tipo_imovel
    FROM tabela_tipo_imovel
);
```

Neste exemplo, a subquery busca todos os tipos de imóveis da tabela `tabela_tipo_imovel`, permitindo que a consulta principal seja mais flexível e adaptável a mudanças na tabela.

---

## Aplicação prática

Vamos considerar que queremos saber quem são os **proprietários** dos imóveis filtrados. Para isso, relacionamos a tabela de imóveis com a tabela de pessoas:

```sql
SELECT p.id
FROM pessoa p
JOIN proprietario_imovel pi ON pi.proprietario_id = p.id
WHERE pi.imovel_id IN (
    SELECT imovel_id
    FROM imoveis
    WHERE cidade = 'Valíria' AND tipo IN ('comercial', 'residencial')
);
```

Neste caso, a subquery retorna os `id` dos imóveis que atendem aos critérios, e a consulta principal retorna os `id` dos proprietários desses imóveis.

---

## Comparação entre IN e EXISTS

Outra forma de realizar a mesma consulta é utilizando a cláusula `EXISTS`. A diferença é que `EXISTS` retorna verdadeiro se a subquery retornar **pelo menos uma linha**:

```sql
SELECT p.id
FROM pessoa p
WHERE EXISTS (
    SELECT 1
    FROM proprietario_imovel pi
    WHERE pi.proprietario_id = p.id
    AND pi.imovel_id IN (
        SELECT imovel_id
        FROM imoveis
        WHERE cidade = 'Valíria' AND tipo IN ('comercial', 'residencial')
    )
);
```

Neste exemplo, a subquery verifica se existe pelo menos um imóvel que atenda aos critérios para cada proprietário.

---

## Conclusão

As subqueries são uma ferramenta poderosa para realizar consultas mais dinâmicas e eficientes. Elas podem simplificar a lógica das suas consultas e melhorar a legibilidade do código SQL.

---

## Exemplos práticos

**Exemplo 1 — Subquery com `IN`:**

```sql
SELECT * FROM imoveis
WHERE tipo_imovel_id IN (
    SELECT id FROM tipo_imovel WHERE nome IN ('Comercial', 'Residencial')
);
```

**Exemplo 2 — Subquery com `EXISTS`:**

```sql
SELECT p.nome
FROM pessoa p
WHERE EXISTS (
    SELECT 1
    FROM proprietario_imovel pi
    WHERE pi.proprietario_id = p.id
);
```

**Exemplo 3 — Subquery com condição de filtro:**

```sql
SELECT * FROM imoveis
WHERE bairro IN (
    SELECT bairro
    FROM imoveis
    WHERE cidade = 'Valíria'
);
```
