import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validarTarefas } from "../src/armazenamento.js";
import { ListaDeTarefas } from "../src/tarefas.js";
import { ErroDeTarefa } from "../src/tipos.js";

// Relógio fixo: os testes não dependem do dia em que rodam.
const agora = () => new Date("2026-12-16T12:00:00Z");

function listaDeExemplo(): ListaDeTarefas {
  const lista = new ListaDeTarefas([], agora);
  lista.adicionar({ titulo: "Ler capítulo de generics", prioridade: "baixa" });
  lista.adicionar({ titulo: "Entregar trabalho", prioridade: "alta", prazo: "2026-12-10" });
  lista.adicionar({ titulo: "Revisar narrowing", prazo: "2026-12-20" });
  return lista;
}

describe("ListaDeTarefas", () => {
  it("adiciona com id sequencial, prioridade média e data de criação", () => {
    const lista = new ListaDeTarefas([], agora);
    const tarefa = lista.adicionar({ titulo: "  Estudar TS  " });
    assert.deepEqual(tarefa, {
      id: 1,
      titulo: "Estudar TS",
      prioridade: "media",
      concluida: false,
      criadaEm: "2026-12-16T12:00:00.000Z",
    });
  });

  it("continua a numeração a partir do maior id existente", () => {
    const lista = listaDeExemplo();
    lista.remover(2);
    assert.equal(lista.adicionar({ titulo: "Nova" }).id, 4);
  });

  it("recusa título vazio e prazo em formato errado", () => {
    const lista = new ListaDeTarefas([], agora);
    assert.throws(() => lista.adicionar({ titulo: "   " }), ErroDeTarefa);
    assert.throws(() => lista.adicionar({ titulo: "X", prazo: "16/12/2026" }), /prazo inválido/);
  });

  it("lista pendentes por prioridade e prazo, concluídas no fim", () => {
    const lista = listaDeExemplo();
    lista.concluir(1);
    assert.deepEqual(
      lista.listar().map((tarefa) => tarefa.id),
      [2, 3, 1],
    );
  });

  it("filtra atrasadas comparando o prazo com o relógio", () => {
    const lista = listaDeExemplo();
    assert.deepEqual(
      lista.listar("atrasadas").map((tarefa) => tarefa.titulo),
      ["Entregar trabalho"],
    );
    lista.concluir(2);
    assert.equal(lista.listar("atrasadas").length, 0);
  });

  it("avisa quando o id não existe", () => {
    assert.throws(() => listaDeExemplo().concluir(99), /não existe tarefa com id 99/);
  });

  it("resume por status e prioridade", () => {
    const lista = listaDeExemplo();
    lista.concluir(3);
    assert.deepEqual(lista.resumo(), {
      total: 3,
      pendentes: 2,
      concluidas: 1,
      porPrioridade: { alta: 1, media: 0, baixa: 1 },
    });
  });
});

describe("validarTarefas", () => {
  it("aceita o formato salvo pelo próprio programa", () => {
    const salvas = JSON.parse(JSON.stringify(listaDeExemplo().todas()));
    assert.equal(validarTarefas(salvas).length, 3);
  });

  it("recusa arquivo que não é lista ou tem campo errado", () => {
    assert.throws(() => validarTarefas({}), /não contém uma lista/);
    assert.throws(
      () => validarTarefas([{ id: 1, titulo: "x", prioridade: "urgente", concluida: false, criadaEm: "" }]),
      /posição 0/,
    );
  });
});
