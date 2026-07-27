# Importação da Base — Consultas com SELECT

> Primeiros passos consultando dados: `SELECT`, `FROM`, `WHERE`, cálculos com colunas, apelidos (`AS`) e criação de bases.

---

## Comando SELECT

O comando `SELECT` é fundamental para a consulta de dados. Sua estrutura básica é a seguinte:

```sql
SELECT colunas
FROM fonte_de_dados
WHERE condicao;
```

- `SELECT` → define quais colunas serão projetadas.
- `FROM` → indica a fonte de dados.
- `WHERE` → aplica filtros opcionais.

---

## Exemplo de consulta

Vamos explorar dados de filmes, buscando entender a bilheteria e o orçamento:

```sql
SELECT posicao, titulo, ano, faturamento, orcamento, media_IMDB
FROM filmes
ORDER BY faturamento DESC;
```

---

## Cálculo do lucro

Para calcular o lucro, utilizamos uma expressão que subtrai o orçamento da bilheteria:

```sql
SELECT titulo, (faturamento - orcamento) AS lucro
FROM filmes;
```

---

## Importância dos apelidos

Usar apelidos (`AS`) para colunas facilita a leitura e a interpretação dos resultados. Por exemplo:

```sql
SELECT titulo, (faturamento - orcamento) AS lucro
FROM filmes
ORDER BY lucro DESC;
```

---

## Retorno sobre orçamento

Podemos também calcular o retorno sobre o orçamento utilizando a seguinte expressão:

```sql
SELECT titulo, (faturamento - orcamento) / orcamento AS retorno_orcamento
FROM filmes;
```

---

## Criação de novas bases de dados

Para criar uma nova base de dados, você pode seguir os passos abaixo:

```sql
-- Criar a base
CREATE DATABASE Monterjo;
```

Salve o script com um nome apropriado, como `consulta_filmes.sql`. Para restaurar a base, utilize:

```sql
RESTORE DATABASE Monterjo FROM 'caminho/para/arquivo.pack';
```
