import { readFile, writeFile } from "node:fs/promises";
import { ehPrioridade } from "./tarefas.js";
import { ErroDeTarefa, type Tarefa } from "./tipos.js";

/** O arquivo vem de fora: confere cada campo antes de confiar nele. */
export function validarTarefas(dados: unknown): Tarefa[] {
  if (!Array.isArray(dados)) throw new ErroDeTarefa("o arquivo de tarefas não contém uma lista");

  return dados.map((item: unknown, posicao) => {
    const t = item as Record<string, unknown>;
    const valida =
      typeof t === "object" &&
      t !== null &&
      typeof t.id === "number" &&
      typeof t.titulo === "string" &&
      typeof t.prioridade === "string" &&
      ehPrioridade(t.prioridade) &&
      typeof t.concluida === "boolean" &&
      typeof t.criadaEm === "string" &&
      (t.prazo === undefined || typeof t.prazo === "string");
    if (!valida) throw new ErroDeTarefa(`tarefa na posição ${posicao} está com o formato errado`);
    return t as unknown as Tarefa;
  });
}

export async function carregar(caminho: string): Promise<Tarefa[]> {
  try {
    const texto = await readFile(caminho, "utf8");
    return validarTarefas(JSON.parse(texto));
  } catch (erro) {
    // Primeira execução: o arquivo ainda não existe.
    if (erro instanceof Error && "code" in erro && erro.code === "ENOENT") return [];
    if (erro instanceof SyntaxError) throw new ErroDeTarefa(`${caminho} não é um JSON válido`);
    throw erro;
  }
}

export async function salvar(caminho: string, tarefas: readonly Tarefa[]): Promise<void> {
  await writeFile(caminho, JSON.stringify(tarefas, null, 2) + "\n", "utf8");
}
