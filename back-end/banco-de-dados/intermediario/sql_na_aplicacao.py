"""Capítulo 4 — SQL dentro de um programa: injeção de SQL, parâmetros e transação.

Usa o sqlite3 (vem com o Python) para rodar em qualquer máquina, sem servidor.
No PostgreSQL com psycopg a ideia é a mesma; só o marcador muda de ? para %s.
"""

import sqlite3

conexao = sqlite3.connect(":memory:")
conexao.row_factory = sqlite3.Row  # linhas acessíveis por nome: linha["email"]
conexao.executescript(
    """
    CREATE TABLE usuario (
      id INTEGER PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      senha_hash TEXT NOT NULL,
      admin INTEGER NOT NULL DEFAULT 0
    );
    INSERT INTO usuario (email, senha_hash, admin) VALUES
      ('ana@exemplo.com', 'hash-da-ana', 1),
      ('bruno@exemplo.com', 'hash-do-bruno', 0);

    CREATE TABLE conta (id INTEGER PRIMARY KEY, titular TEXT, saldo INTEGER CHECK (saldo >= 0));
    INSERT INTO conta VALUES (1, 'Ana', 100), (2, 'Bruno', 50);
    """
)


def buscar_inseguro(email: str) -> list[sqlite3.Row]:
    # ❌ NUNCA: o texto digitado vira parte do comando SQL
    sql = f"SELECT id, email FROM usuario WHERE email = '{email}'"
    print("  SQL montado:", sql)
    return conexao.execute(sql).fetchall()


def buscar_seguro(email: str) -> list[sqlite3.Row]:
    # ✅ SEMPRE: o valor vai separado; o banco trata como dado, nunca como comando
    return conexao.execute("SELECT id, email FROM usuario WHERE email = ?", (email,)).fetchall()


def transferir(origem: int, destino: int, centavos: int) -> None:
    # "with conexao" abre uma transação: COMMIT se o bloco terminar, ROLLBACK se der erro
    with conexao:
        conexao.execute("UPDATE conta SET saldo = saldo + ? WHERE id = ?", (centavos, destino))
        conexao.execute("UPDATE conta SET saldo = saldo - ? WHERE id = ?", (centavos, origem))


def saldos() -> dict[str, int]:
    return {linha["titular"]: linha["saldo"] for linha in conexao.execute("SELECT titular, saldo FROM conta")}


ataque = "qualquer' OR '1'='1"

print("busca normal (inseguro):", [dict(l) for l in buscar_inseguro("bruno@exemplo.com")])
print("ataque (inseguro):")
print("  devolveu:", [dict(l) for l in buscar_inseguro(ataque)])
print("ataque (seguro):", [dict(l) for l in buscar_seguro(ataque)])

transferir(1, 2, 30)
print("depois de transferir 30:", saldos())
try:
    transferir(2, 1, 500)  # Bruno não tem 500: o CHECK falha no segundo UPDATE
except sqlite3.IntegrityError as erro:
    print("transferência recusada:", erro)
print("saldos intactos:", saldos())
