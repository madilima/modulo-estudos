#!/usr/bin/env node
import { parseArgs } from "node:util";
import { carregar, salvar } from "./armazenamento.js";
import { ehPrioridade, ListaDeTarefas } from "./tarefas.js";
import { ErroDeTarefa, type Filtro, type Tarefa } from "./tipos.js";

const AJUDA = `uso: tarefas <comando> [opções]

  adicionar <título> [--prioridade baixa|media|alta] [--prazo AAAA-MM-DD]
  listar [--filtro todas|pendentes|concluidas|atrasadas]
  concluir <id>
  remover <id>
  resumo

O arquivo usado é ./tarefas.json (ou o da variável TAREFAS_ARQUIVO).`;

const FILTROS: readonly Filtro[] = ["todas", "pendentes", "concluidas", "atrasadas"];
const MARCA = { alta: "!!!", media: "!! ", baixa: "!  " } as const;

function linha(tarefa: Tarefa): string {
  const caixa = tarefa.concluida ? "[x]" : "[ ]";
  const prazo = tarefa.prazo ? `  (até ${tarefa.prazo})` : "";
  return `${caixa} #${tarefa.id} ${MARCA[tarefa.prioridade]} ${tarefa.titulo}${prazo}`;
}

function lerId(texto: string | undefined): number {
  const id = Number(texto);
  if (!Number.isInteger(id) || id <= 0) throw new ErroDeTarefa(`id inválido: ${texto ?? "(vazio)"}`);
  return id;
}

async function main(argumentos: string[]): Promise<number> {
  const { positionals, values } = parseArgs({
    args: argumentos,
    allowPositionals: true,
    options: {
      prioridade: { type: "string", short: "p" },
      prazo: { type: "string" },
      filtro: { type: "string", short: "f" },
      ajuda: { type: "boolean", short: "h" },
    },
  });
  const [comando, ...resto] = positionals;
  if (!comando || values.ajuda) {
    console.log(AJUDA);
    return 0;
  }

  const arquivo = process.env.TAREFAS_ARQUIVO ?? "tarefas.json";
  const lista = new ListaDeTarefas(await carregar(arquivo));

  switch (comando) {
    case "adicionar": {
      const { prioridade, prazo } = values;
      if (prioridade !== undefined && !ehPrioridade(prioridade)) {
        throw new ErroDeTarefa(`prioridade inválida: ${prioridade}`);
      }
      const tarefa = lista.adicionar({
        titulo: resto.join(" "),
        ...(prioridade && { prioridade }),
        ...(prazo && { prazo }),
      });
      await salvar(arquivo, lista.todas());
      console.log(`adicionada: ${linha(tarefa)}`);
      break;
    }
    case "listar": {
      const filtro = (values.filtro ?? "todas") as Filtro;
      if (!FILTROS.includes(filtro)) throw new ErroDeTarefa(`filtro inválido: ${values.filtro}`);
      const tarefas = lista.listar(filtro);
      console.log(tarefas.length === 0 ? "nenhuma tarefa" : tarefas.map(linha).join("\n"));
      break;
    }
    case "concluir": {
      const tarefa = lista.concluir(lerId(resto[0]));
      await salvar(arquivo, lista.todas());
      console.log(`concluída: ${linha(tarefa)}`);
      break;
    }
    case "remover": {
      const tarefa = lista.remover(lerId(resto[0]));
      await salvar(arquivo, lista.todas());
      console.log(`removida: #${tarefa.id} ${tarefa.titulo}`);
      break;
    }
    case "resumo": {
      const r = lista.resumo();
      console.log(`total: ${r.total} | pendentes: ${r.pendentes} | concluídas: ${r.concluidas}`);
      console.log(`pendentes por prioridade: alta ${r.porPrioridade.alta}, média ${r.porPrioridade.media}, baixa ${r.porPrioridade.baixa}`);
      break;
    }
    default:
      throw new ErroDeTarefa(`comando desconhecido: ${comando}\n\n${AJUDA}`);
  }
  return 0;
}

main(process.argv.slice(2)).then(
  (codigo) => process.exit(codigo),
  (erro: unknown) => {
    if (erro instanceof ErroDeTarefa || (erro instanceof Error && "code" in erro && String(erro.code).startsWith("ERR_PARSE_ARGS"))) {
      console.error(`erro: ${erro.message}`);
      process.exit(1);
    }
    throw erro;
  },
);
