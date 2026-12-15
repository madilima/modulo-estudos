# Relacionamentos (JOINs)

> Como relacionar dados de tabelas diferentes: `INNER JOIN`, `LEFT JOIN`, apelidos de tabela e integridade referencial.

---

## Introdução aos JOINs

Os relacionamentos, ou *joins*, permitem relacionar informações de diferentes tabelas em um banco de dados. O comando `SELECT` é utilizado para projetar os resultados. Os principais tipos de join são:

- **Inner Join** → retorna apenas as linhas que têm correspondência em **ambas** as tabelas.
- **Left Join** → retorna **todas** as linhas da tabela da esquerda e as linhas correspondentes da tabela da direita.

---

## Estrutura das tabelas

Vamos considerar duas tabelas: `veiculo` e `modelo_veiculo`. A tabela `veiculo` contém uma referência ao modelo ao qual pertence.

**Tabela `veiculo`**

- `id` (chave primária)
- `modelo_id` (chave estrangeira)
- `cor`
- `placa`

**Tabela `modelo_veiculo`**

- `id` (chave primária)
- `fabricante`
- `nome`

---

## Realizando um Inner Join

Para realizar um *inner join*, utilizamos a seguinte consulta:

```sql
SELECT V.id, V.cor, V.placa, MV.fabricante, MV.nome AS modelo
FROM veiculo V
INNER JOIN modelo_veiculo MV ON V.modelo_id = MV.id;
```

- `V` e `MV` são apelidos para as tabelas, facilitando a escrita.
- A cláusula `INNER JOIN` relaciona as tabelas com base na condição especificada.
- É importante referenciar a tabela antes de cada atributo para evitar ambiguidades.

---

## Realizando um Left Join

O *left join* é útil quando queremos exibir todas as linhas da tabela da esquerda, mesmo que não haja correspondência na tabela da direita. A consulta seria:

```sql
SELECT V.id, V.cor, V.placa, MV.fabricante, MV.nome AS modelo
FROM veiculo V
LEFT JOIN modelo_veiculo MV ON V.modelo_id = MV.id;
```

---

## Diferença entre Inner e Left Join

- **Inner Join** → exibe apenas registros que têm correspondência em ambas as tabelas.
- **Left Join** → exibe todos os registros da tabela da esquerda, mesmo que não haja correspondência na tabela da direita.

---

## Integridade dos dados

A relação entre as tabelas é garantida por **chaves primárias** e **chaves estrangeiras**. Se uma linha na tabela `modelo_veiculo` estiver sendo referenciada por uma linha na tabela `veiculo`, ela não poderá ser excluída, garantindo a **integridade dos dados**.
