# Recursos SQL

> Recursos úteis do dia a dia: valores distintos com `DISTINCT`, contagem com `COUNT` e ordenação para encontrar extremos.

---

## Consultas básicas

### Tipos de imóveis

Para descobrir quais tipos de imóveis existem em uma tabela, podemos realizar uma consulta simples:

```sql
SELECT tipo_imovel FROM imovel;
```

Este comando retornará todos os tipos de imóveis, **incluindo repetições**. Para obter apenas os tipos distintos, utilizamos o recurso `DISTINCT`:

```sql
SELECT DISTINCT tipo_imovel FROM imovel;
```

### Contagem de bairros

Para saber quais bairros existem, podemos usar o `DISTINCT` novamente:

```sql
SELECT DISTINCT bairro FROM imovel;
```

Para contar quantos bairros distintos temos, combinamos com a função `COUNT`:

```sql
SELECT COUNT(DISTINCT bairro) FROM imovel;
```

---

## Funções de agregação

### Encontrar a pessoa mais velha

Para encontrar a pessoa mais velha na base de dados, podemos ordenar por data de nascimento e limitar o resultado:

```sql
SELECT id, nome, data_nascimento
FROM pessoa
ORDER BY data_nascimento ASC
LIMIT 1;
```

### Encontrar a pessoa mais nova

Da mesma forma, para encontrar a pessoa mais nova, invertemos a ordenação:

```sql
SELECT id, nome, data_nascimento
FROM pessoa
ORDER BY data_nascimento DESC
LIMIT 1;
```

---

## Documentação e recursos

Recomenda-se consultar a documentação oficial do PostgreSQL ou sites especializados para aprofundar o conhecimento sobre as funções e recursos disponíveis. Um exemplo de fonte útil é a [Documentação do PostgreSQL](https://www.postgresql.org/docs/).
