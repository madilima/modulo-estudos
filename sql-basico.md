# SQL Básico

SQL (Structured Query Language) é a linguagem usada para interagir com bancos de dados relacionais. Aqui está um guia dos comandos essenciais.

## 1. SELECT — Consultar dados

```sql
SELECT * FROM clientes;
SELECT nome, email FROM clientes;
```

## 2. WHERE — Filtrar resultados

```sql
SELECT * FROM clientes WHERE idade > 18;
SELECT * FROM produtos WHERE preco BETWEEN 10 AND 50;
SELECT * FROM usuarios WHERE nome LIKE 'A%';
```

## 3. ORDER BY — Ordenar

```sql
SELECT * FROM clientes ORDER BY nome ASC;
SELECT * FROM produtos ORDER BY preco DESC;
```

## 4. INSERT — Inserir dados

```sql
INSERT INTO clientes (nome, email, idade)
VALUES ('João Silva', 'joao@email.com', 25);
```

## 5. UPDATE — Atualizar dados

```sql
UPDATE clientes
SET email = 'novo@email.com'
WHERE id = 1;
```

## 6. DELETE — Excluir dados

```sql
DELETE FROM clientes WHERE id = 1;
```

## 7. CREATE TABLE — Criar tabela

```sql
CREATE TABLE clientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    idade INT
);
```

## 8. JOIN — Combinar tabelas

```sql
SELECT pedidos.id, clientes.nome
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id;
```

Principais tipos:
- **INNER JOIN**: só registros que dão match nas duas tabelas
- **LEFT JOIN**: todos da tabela esquerda + matches da direita
- **RIGHT JOIN**: todos da tabela direita + matches da esquerda

## 9. Funções agregadas

```sql
SELECT COUNT(*) FROM clientes;
SELECT AVG(preco) FROM produtos;
SELECT SUM(quantidade) FROM pedidos;
SELECT MAX(idade), MIN(idade) FROM clientes;
```

## 10. GROUP BY — Agrupar

```sql
SELECT categoria, COUNT(*) as total
FROM produtos
GROUP BY categoria;
```

## 11. GROUP BY com HAVING

```sql
SELECT categoria, COUNT(*) as total
FROM produtos
GROUP BY categoria
HAVING COUNT(*) > 5;
```
