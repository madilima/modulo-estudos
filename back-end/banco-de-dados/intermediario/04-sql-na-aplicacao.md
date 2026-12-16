# 4. SQL dentro de um programa

**Resposta direta:** um programa nunca monta SQL juntando texto com o que o usuário digitou: isso abre a porta para a **injeção de SQL**. Use **consultas parametrizadas**, em que o comando e os valores vão separados para o banco. Agrupe as operações relacionadas numa transação **no código**, e versione a estrutura do banco com **migrations**.

Exemplo do capítulo: [`sql_na_aplicacao.py`](sql_na_aplicacao.py). Ele usa o `sqlite3`, que vem com o Python, para rodar em qualquer máquina sem servidor:

```bash
python3 back-end/banco-de-dados/intermediario/sql_na_aplicacao.py
```

## Injeção de SQL

Uma busca de usuário por e-mail, montada com f-string:

```python
def buscar_inseguro(email: str):
    sql = f"SELECT id, email FROM usuario WHERE email = '{email}'"  # ❌
    return conexao.execute(sql).fetchall()
```

Com um e-mail normal, funciona. Agora alguém digita no campo de e-mail:

```
qualquer' OR '1'='1
```

O SQL que chega ao banco:

```
SELECT id, email FROM usuario WHERE email = 'qualquer' OR '1'='1'
```

A aspa digitada **fechou** o texto, e o resto virou parte do comando. `'1'='1'` é sempre verdade: a consulta devolve **todos** os usuários.

```
ataque (inseguro):
  SQL montado: SELECT id, email FROM usuario WHERE email = 'qualquer' OR '1'='1'
  devolveu: [{'id': 1, 'email': 'ana@exemplo.com'}, {'id': 2, 'email': 'bruno@exemplo.com'}]
```

Num login, isso entra sem senha. Com `'; DROP TABLE usuario; --`, em bancos que aceitam vários comandos de uma vez, apaga a tabela. Injeção de SQL está há décadas entre as falhas de segurança mais exploradas da web.

## A solução: parâmetros

```python
def buscar_seguro(email: str):
    return conexao.execute("SELECT id, email FROM usuario WHERE email = ?", (email,)).fetchall()  # ✅
```

```
ataque (seguro): []
```

O comando (`... WHERE email = ?`) e o valor viajam **separados**. O banco já sabe que ali vai um **dado**; por mais aspas que o texto tenha, ele nunca vira comando. Procurou um usuário com aquele e-mail esquisito, não achou nenhum.

### O marcador em cada biblioteca

| Linguagem / biblioteca | Marcador | Exemplo |
|------------------------|----------|---------|
| Python `sqlite3` | `?` | `execute("... WHERE id = ?", (id,))` |
| Python `psycopg` (PostgreSQL) | `%s` | `execute("... WHERE id = %s", (id,))` |
| Node `pg` | `$1, $2` | `query("... WHERE id = $1", [id])` |
| Java JDBC | `?` | `PreparedStatement` + `setInt(1, id)` |
| Go `database/sql` | `$1` (Postgres) ou `?` | `db.Query("... WHERE id = $1", id)` |
| C# / .NET | `@nome` | `cmd.Parameters.AddWithValue("@id", id)` |

```python
# psycopg 3 (PostgreSQL)
with psycopg.connect("postgresql://postgres:senha@localhost/loja") as conexao:
    cliente = conexao.execute("SELECT nome FROM cliente WHERE email = %s", (email,)).fetchone()
```

```js
// Node com a biblioteca pg
const { rows } = await pool.query("SELECT nome FROM cliente WHERE email = $1", [email]);
```

⚠️ O `%s` do psycopg **não** é o `%` de formatação do Python. `execute("... = %s" % email)` (com `%` fora da chamada) volta a ser concatenação insegura. O valor vai sempre como **segundo argumento** de `execute`.

⚠️ Parâmetro só substitui **valores**. Nome de tabela, nome de coluna e `ASC`/`DESC` não podem ser parâmetros. Se precisar escolhê-los dinamicamente (uma ordenação escolhida pelo usuário, por exemplo), compare com uma **lista fixa** de opções permitidas:

```python
COLUNAS_ORDENAVEIS = {"nome": "nome", "cidade": "cidade", "cadastro": "criado_em"}
coluna = COLUNAS_ORDENAVEIS.get(ordem_pedida, "nome")  # o que não está na lista vira o padrão
sql = f"SELECT nome, cidade FROM cliente ORDER BY {coluna}"  # seguro: só valores da lista entram
```

ORMs (SQLAlchemy, Prisma, Hibernate, Django ORM) usam parâmetros por baixo. A proteção some quando você escreve SQL "cru" dentro deles concatenando texto.

## Transação no código

Transferir dinheiro: tirar de uma conta e pôr na outra. Se o segundo passo falhar, o primeiro precisa ser desfeito.

```python
def transferir(origem: int, destino: int, centavos: int) -> None:
    with conexao:  # COMMIT se o bloco terminar; ROLLBACK se der exceção
        conexao.execute("UPDATE conta SET saldo = saldo + ? WHERE id = ?", (centavos, destino))
        conexao.execute("UPDATE conta SET saldo = saldo - ? WHERE id = ?", (centavos, origem))
```

```
depois de transferir 30: {'Ana': 70, 'Bruno': 80}
transferência recusada: CHECK constraint failed: saldo >= 0
saldos intactos: {'Ana': 70, 'Bruno': 80}
```

Na transferência recusada, o primeiro `UPDATE` (somar 500 à Ana) **chegou a rodar**. Quando o segundo falhou no `CHECK`, o `with` desfez tudo. Sem a transação, a Ana teria ganhado R$ 5 de graça.

O mesmo padrão em outras linguagens: `with conexao.transaction():` no psycopg, `BEGIN`/`COMMIT`/`ROLLBACK` com um `client` do pool no Node, `@Transactional` no Spring.

## Outras boas práticas

- **Pool de conexões:** abrir conexão com o banco é caro. Aplicações web mantêm um *pool* de conexões abertas e reaproveitam (`pg.Pool`, `psycopg_pool`, HikariCP no Spring).
- **Credenciais fora do código:** a URL do banco vem de variável de ambiente (`DATABASE_URL`), nunca escrita no repositório.
- **Usuário com o mínimo de permissão:** a aplicação não precisa ser dona do banco. Um usuário que só faz `SELECT`/`INSERT`/`UPDATE`/`DELETE` nas tabelas dela limita o estrago de qualquer falha.
- **N+1:** buscar 50 pedidos e depois, num laço, fazer uma consulta por pedido para buscar o cliente são 51 idas ao banco. Um `JOIN` resolve em uma. É o problema de desempenho mais comum com ORMs.
- **Paginação:** nunca devolva "todos" os registros de uma tabela que cresce. `LIMIT 20 OFFSET 40` para páginas simples; para listas enormes, paginação por chave (`WHERE id > ultimo_id ORDER BY id LIMIT 20`), que não fica lenta nas últimas páginas.

## Migrations: versionando a estrutura do banco

O código está no Git, com histórico. E a estrutura do banco? Se você adicionar uma coluna direto no PgAdmin, o banco da sua colega, o de testes e o de produção ficam diferentes.

**Migrations** são arquivos numerados com as mudanças da estrutura, guardados no repositório e aplicados em ordem:

```
migrations/
├── 001_cria_cliente_e_produto.sql
├── 002_cria_pedido.sql
├── 003_adiciona_cidade_ao_cliente.sql
└── 004_cria_indice_pedido_cliente_data.sql
```

```sql
-- 003_adiciona_cidade_ao_cliente.sql
ALTER TABLE cliente ADD COLUMN cidade VARCHAR(80);
```

Uma ferramenta registra no próprio banco quais migrations já rodaram e aplica só as novas. Ferramentas comuns: **Flyway** e **Liquibase** (Java/Spring), **Alembic** (Python/SQLAlchemy), **Prisma Migrate** e **Knex** (Node), as migrations do **Django** e do **Rails**.

Regras de ouro:

- Uma migration que já foi aplicada em algum lugar **não se edita**. Errou? Crie outra corrigindo.
- Mudanças que apagam dados (`DROP COLUMN`) merecem cuidado em dobro e backup.
- Toda mudança de estrutura passa por migration, inclusive índices.

## Resumo

- Nunca monte SQL com texto do usuário. Use parâmetros (`?`, `%s`, `$1`).
- Nomes de coluna e tabela dinâmicos: só a partir de uma lista fixa.
- Operações que precisam acontecer juntas: transação no código.
- Credenciais em variáveis de ambiente; pool de conexões; cuidado com N+1.
- Estrutura do banco versionada com migrations.

## Próximos passos

Para ver SQL dentro de sistemas completos, estude os projetos da trilha Spring Boot + Angular (como o [Lê+](../../../projetos/prontos/spring-angular-biblioteca-lemais/README.md), que usa PostgreSQL, JPA e migrations com Flyway) e a [API REST em Go](../../go/11-web-e-apis.md).
