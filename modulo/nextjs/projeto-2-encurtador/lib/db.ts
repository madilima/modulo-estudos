// Conexão com o banco SQLite. Usa o módulo node:sqlite, que já vem no Node.js
// (sem instalar nada). Ele ainda é "experimental": o Node mostra um aviso no
// terminal, que pode ser ignorado neste projeto de estudo.
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

function abrirBanco(): DatabaseSync {
  // Nos testes usamos um banco em memória (ENCURTADOR_DB=":memory:")
  const arquivo = process.env.ENCURTADOR_DB ?? path.join(process.cwd(), "dados", "encurtador.db");
  if (arquivo !== ":memory:") fs.mkdirSync(path.dirname(arquivo), { recursive: true });

  const db = new DatabaseSync(arquivo);
  db.exec(`
    CREATE TABLE IF NOT EXISTS links (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      codigo        TEXT    NOT NULL UNIQUE COLLATE NOCASE,
      url           TEXT    NOT NULL,
      criado_em     TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
      cliques       INTEGER NOT NULL DEFAULT 0,
      ultimo_clique TEXT
    )
  `);
  return db;
}

// Em desenvolvimento o Next.js recarrega os módulos a cada alteração.
// Guardar a conexão no globalThis evita abrir uma conexão nova toda vez.
const global = globalThis as unknown as { bancoEncurtador?: DatabaseSync };
export const db = global.bancoEncurtador ?? abrirBanco();
if (process.env.NODE_ENV !== "production") global.bancoEncurtador = db;
