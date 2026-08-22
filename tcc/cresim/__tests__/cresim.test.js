import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { Cresim } from "../src/cresim.js";
import { realizarTarefa } from "../src/tempo.js";
import {
  ASPIRACOES,
  CRESCELEONS_INICIAIS,
  DIA_EM_MS,
  ENERGIA_MAXIMA,
  HIGIENE_MAXIMA,
  TOTAL_DE_DIAS,
  VIDA_MAXIMA_EM_MS,
} from "../src/constantes.js";

describe("REQUISITO 01 - Regras gerais", () => {
  test("Deve conseguir criar um novo Cresim com nome, pontos de higiene e energia carregados e 1500 Cresceleons", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.GASTRONOMIA);

    assert.strictEqual(cresim.nome, "Joao");
    assert.strictEqual(cresim.energia, ENERGIA_MAXIMA);
    assert.strictEqual(cresim.higiene, HIGIENE_MAXIMA);
    assert.strictEqual(cresim.cresceleons, CRESCELEONS_INICIAIS);
    assert.strictEqual(cresim.cresceleons, 1500);
  });

  test("Deve conseguir atribuir uma aspiração ao Cresim", () => {
    const cresim = new Cresim("Sofia", ASPIRACOES.MUSICA);

    assert.strictEqual(cresim.aspiracao, ASPIRACOES.MUSICA);
    assert.strictEqual(new Cresim("Ana", "pintura").aspiracao, ASPIRACOES.PINTURA);
    assert.throws(() => new Cresim("Bia", "PROGRAMACAO"), /Aspiracao invalida/);
  });

  test("Deve exigir um nome ao criar o Cresim", () => {
    assert.throws(() => new Cresim("   ", ASPIRACOES.JOGOS), /precisa de um nome/);
  });

  test("Deve iniciar o Cresim com 3.600.000ms de vida (60 dias)", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.JOGOS);

    assert.strictEqual(cresim.vidaEmMs, 3_600_000);
    assert.strictEqual(cresim.vidaEmMs, VIDA_MAXIMA_EM_MS);
    assert.strictEqual(cresim.diaAtual, 1);
    assert.strictEqual(cresim.diasRestantes, TOTAL_DE_DIAS);
  });

  test("Deve avançar o dia do Cresim a cada 60.000ms gastos", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.JARDINAGEM);

    cresim.gastarTempoDeVida(DIA_EM_MS);
    assert.strictEqual(cresim.diaAtual, 2);

    cresim.gastarTempoDeVida(DIA_EM_MS * 2);
    assert.strictEqual(cresim.diaAtual, 4);
  });

  test("Deve descontar o tempo da ação da vida do Cresim sem deixá-la negativa", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.PINTURA);

    cresim.gastarTempoDeVida(20_000);
    assert.strictEqual(cresim.vidaEmMs, VIDA_MAXIMA_EM_MS - 20_000);

    cresim.gastarTempoDeVida(VIDA_MAXIMA_EM_MS * 2);
    assert.strictEqual(cresim.vidaEmMs, 0);
  });

  test("Não deve ser possível jogar com um Cresim sem tempo de vida", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.MUSICA);

    assert.strictEqual(cresim.podeJogar, true);

    cresim.gastarTempoDeVida(VIDA_MAXIMA_EM_MS);

    assert.strictEqual(cresim.estaVivo, false);
    assert.strictEqual(cresim.podeJogar, false);
    assert.throws(() => cresim.iniciarTarefa("dormindo"), /nao esta mais vivo/);
  });

  test("Não deve ser possível jogar com um Cresim ocupado com uma tarefa", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.JOGOS);

    cresim.iniciarTarefa("dormindo");

    assert.strictEqual(cresim.estaOcupado, true);
    assert.strictEqual(cresim.podeJogar, false);
    assert.throws(() => cresim.iniciarTarefa("trabalhando"), /esta ocupado/);

    cresim.concluirTarefa(5_000);

    assert.strictEqual(cresim.estaOcupado, false);
    assert.strictEqual(cresim.podeJogar, true);
    assert.strictEqual(cresim.vidaEmMs, VIDA_MAXIMA_EM_MS - 5_000);
  });

  test("Deve liberar o Cresim e descontar a vida ao final de uma tarefa", async () => {
    const cresim = new Cresim("Joao", ASPIRACOES.GASTRONOMIA);

    const tarefa = realizarTarefa(cresim, "dormindo", 10);
    assert.strictEqual(cresim.podeJogar, false);

    await tarefa;

    assert.strictEqual(cresim.podeJogar, true);
    assert.strictEqual(cresim.vidaEmMs, VIDA_MAXIMA_EM_MS - 10);
  });

  test("Deve permitir criar quantos Cresims o jogador quiser", () => {
    const cresims = ["Joao", "Sofia", "Ana", "Bia"].map(
      (nome) => new Cresim(nome, ASPIRACOES.JOGOS),
    );

    assert.strictEqual(cresims.length, 4);
    assert.deepStrictEqual(
      cresims.map((cresim) => cresim.vidaEmMs),
      [VIDA_MAXIMA_EM_MS, VIDA_MAXIMA_EM_MS, VIDA_MAXIMA_EM_MS, VIDA_MAXIMA_EM_MS],
    );
  });

  test("Deve salvar e recuperar o Cresim do armazenamento local", () => {
    const cresim = new Cresim("Joao", ASPIRACOES.JARDINAGEM);
    cresim.gastarTempoDeVida(120_000);

    const recuperado = Cresim.deObjeto(JSON.parse(JSON.stringify(cresim.paraObjeto())));

    assert.strictEqual(recuperado.nome, "Joao");
    assert.strictEqual(recuperado.aspiracao, ASPIRACOES.JARDINAGEM);
    assert.strictEqual(recuperado.vidaEmMs, VIDA_MAXIMA_EM_MS - 120_000);
    assert.strictEqual(recuperado.diaAtual, 3);
    assert.strictEqual(recuperado.cresceleons, CRESCELEONS_INICIAIS);
  });
});
