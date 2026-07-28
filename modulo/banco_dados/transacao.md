# Transações em Banco de Dados

> Como garantir a integridade dos dados em operações críticas: `BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK` e a importância do `WHERE`.

---

## O que são transações

**Transações** são operações que garantem a integridade dos dados em um banco de dados durante a manipulação de informações. Elas são essenciais para assegurar que as operações de inserção, atualização e exclusão sejam realizadas de forma **segura e consistente**.

---

## Manipulação de dados

Manipulação de dados refere-se a comandos que alteram informações nas tabelas, incluindo:

- `INSERT` → adiciona novas linhas a uma tabela.
- `UPDATE` → modifica dados existentes.
- `DELETE` → remove linhas de uma tabela.

---

## Importância da cláusula WHERE

Ao utilizar os comandos `UPDATE` e `DELETE`, é **crucial** incluir a cláusula `WHERE` para evitar alterações indesejadas em múltiplas linhas. Isso ajuda a preservar a integridade dos dados.

---

## Estrutura de uma transação

Uma transação deve ser iniciada com o comando `BEGIN TRANSACTION` e finalizada com `COMMIT` ou `ROLLBACK`. Isso garante que todas as operações dentro da transação sejam tratadas como uma **única unidade de trabalho**.

Considere a seguinte sequência de comandos para transferir valores entre contas:

```sql
BEGIN TRANSACTION;
UPDATE conta SET saldo = saldo - 100 WHERE id = 1; -- Deduzindo 100 da conta da Maria
UPDATE conta SET saldo = saldo + 100 WHERE id = 2; -- Adicionando 100 à conta do Pierre
COMMIT;
```

Se algo falhar durante a execução, o comando `ROLLBACK` pode ser utilizado para desfazer as alterações:

```sql
ROLLBACK;
```

---

## Dicas para uso de transações

- Sempre inicie uma transação ao realizar operações críticas.
- Use `ROLLBACK` para cancelar alterações em caso de erro.
- Evite o uso de chaves naturais como chaves primárias para prevenir problemas futuros.

---

## Exemplo de transação em Java

Usando JDBC, desativamos o *auto-commit* para controlar manualmente a confirmação da transação:

```java
class TransacaoExemplo {
    public static void main(String[] args) {
        // Simulação de uma transação com JDBC
        Connection conn = DriverManager.getConnection("jdbc:postgresql://localhost:5432/imdb", "user", "password");
        try {
            conn.setAutoCommit(false); // Desativa o auto-commit
            Statement stmt = conn.createStatement();
            stmt.executeUpdate("UPDATE conta SET saldo = saldo - 100 WHERE id = 1");
            stmt.executeUpdate("UPDATE conta SET saldo = saldo + 100 WHERE id = 2");
            conn.commit(); // Confirma a transação
        } catch (SQLException e) {
            conn.rollback(); // Desfaz alterações em caso de erro
        } finally {
            conn.close();
        }
    }
}
```

---

## Exemplo de ROLLBACK

```sql
BEGIN TRANSACTION;
UPDATE conta SET saldo = saldo - 100 WHERE id = 1;
ROLLBACK; -- Cancela a transação
```
