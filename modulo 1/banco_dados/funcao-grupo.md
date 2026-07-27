# Aula 4 — Funções de Grupo (Agregação)

> Funções que fazem cálculos sobre um conjunto de linhas: `COUNT`, `MIN`, `MAX`, `SUM`, e como agrupar com `GROUP BY` e filtrar grupos com `HAVING`.

---

## O que são funções de grupo

As **funções de grupo** (ou de agregação) realizam um cálculo sobre um **conjunto de linhas** e devolvem um único valor. As mais comuns são `COUNT` (contar), `MIN` (menor), `MAX` (maior) e `SUM` (somar).

---

## Contagem de registros — `COUNT`

```sql
SELECT COUNT(id) FROM tabela;
```

- `COUNT(id)` → conta quantas linhas existem, olhando a coluna `id`.
- **Atenção:** não use uma coluna que aceite valores **nulos** (`NULL`), pois linhas com `NULL` naquela coluna **não são contadas**.

Uma prática comum é usar `COUNT(1)` no lugar de `COUNT(*)`: ambos contam **todas** as linhas, mas o `1` é um valor fixo que evita depender de qualquer coluna.

```sql
SELECT COUNT(1) FROM tabela;
```

---

## Menor e maior valor — `MIN` e `MAX`

```sql
SELECT MIN(faturamento) FROM EMPRESA;
SELECT MAX(faturamento) FROM EMPRESA;
```

- `MIN(faturamento)` → retorna o **menor** faturamento da tabela.
- `MAX(faturamento)` → retorna o **maior** faturamento da tabela.

---

## Somatório — `SUM`

```sql
SELECT SUM(faturamento) FROM EMPRESA;
```

`SUM(faturamento)` **soma** o valor da coluna em todos os registros — aqui, o faturamento total de todas as empresas.

---

## Agrupamento — `GROUP BY`

O `GROUP BY` divide as linhas em **grupos** e aplica a função de agregação a cada grupo separadamente.

```sql
SELECT ramo_atuacao, SUM(faturamento)
FROM EMPRESA
GROUP BY ramo_atuacao;
```

- Agrupa as empresas por `ramo_atuacao` e soma o faturamento **dentro de cada ramo**.
- **Regra importante:** toda coluna que aparece na projeção (o `SELECT`) e **não** está dentro de uma função de agregação precisa também estar no `GROUP BY`.

---

## Filtrando grupos — `HAVING`

O `WHERE` filtra **linhas**; o `HAVING` filtra **grupos** (o resultado das funções de agregação).

```sql
SELECT proprietario_id, COUNT(telefone)
FROM TELEFONE
GROUP BY proprietario_id
HAVING COUNT(telefone) > 2;
```

- Agrupa por `proprietario_id` e conta os telefones de cada proprietário.
- `HAVING COUNT(telefone) > 2` → mantém apenas os proprietários com **mais de dois** telefones. Esse filtro não poderia estar no `WHERE`, porque depende do resultado de uma função de grupo.

---

## Exemplos extras

**Contagem de imóveis por bairro:**

```sql
SELECT bairro, COUNT(*)
FROM IMOVEIS
GROUP BY bairro;
```

**Faturamento por ramo de atuação:**

```sql
SELECT ramo_atuacao, SUM(faturamento)
FROM EMPRESA
GROUP BY ramo_atuacao;
```
