// Camada de dados do livro de visitas.
// "server-only" faz o build FALHAR se algum Client Component importar este arquivo.
import "server-only";
import { cacheLife, cacheTag } from "next/cache";

export type Recado = { id: string; nome: string; mensagem: string; criadoEm: string };

// "Banco de dados" na memória do servidor: some quando o servidor reinicia.
// (O Projeto 2 usa um banco SQLite de verdade.)
const recados: Recado[] = [
  {
    id: "1",
    nome: "Maria",
    mensagem: "Primeiro recado! Enviado por um Server Action.",
    criadoEm: "2026-10-13T12:00:00.000Z",
  },
];

export async function listarRecados(): Promise<Recado[]> {
  "use cache";
  cacheLife("max"); // só muda quando alguém escreve (updateTag)
  cacheTag("recados");
  return [...recados].reverse(); // mais recentes primeiro
}

export async function salvarRecado(dados: { nome: string; mensagem: string }) {
  recados.push({ ...dados, id: crypto.randomUUID(), criadoEm: new Date().toISOString() });
}
