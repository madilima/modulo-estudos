// Testes das regras puras. Rode com: node --test
import assert from "node:assert/strict";
import { test } from "node:test";
import { criarLivro, filtrarLivros, normalizar, resumir, validarLivro } from "./js/livros.js";

const livros = [
  { id: "1", titulo: "Dom Casmurro", autor: "Machado de Assis", paginas: 256, status: "lido" },
  { id: "2", titulo: "A Hora da Estrela", autor: "Clarice Lispector", paginas: 88, status: "lendo" },
  { id: "3", titulo: "Torto Arado", autor: "Itamar Vieira Junior", paginas: null, status: "quero-ler" },
];

test("validarLivro aponta cada campo com problema", () => {
  assert.deepEqual(validarLivro({ titulo: "A", autor: " ", paginas: "0", status: "lido" }), {
    titulo: "O título precisa de pelo menos 2 letras.",
    autor: "Informe a autora ou o autor.",
    paginas: "Páginas: um número de 1 a 5000.",
  });
  assert.deepEqual(validarLivro({ titulo: "Ok", autor: "Eu", paginas: "", status: "lendo" }), {});
});

test("criarLivro limpa espaços e converte páginas", () => {
  const livro = criarLivro({ titulo: " Torto Arado ", autor: "Itamar", paginas: "264", status: "lendo" }, new Date("2026-12-16T00:00:00Z"));
  assert.equal(livro.titulo, "Torto Arado");
  assert.equal(livro.paginas, 264);
  assert.equal(livro.criadoEm, "2026-12-16T00:00:00.000Z");
  assert.match(livro.id, /^[0-9a-f-]{36}$/);
});

test("filtrarLivros combina status e busca sem acento", () => {
  assert.deepEqual(filtrarLivros(livros, { filtro: "lendo" }).map((l) => l.id), ["2"]);
  assert.deepEqual(filtrarLivros(livros, { busca: "CLARICE" }).map((l) => l.id), ["2"]);
  assert.deepEqual(filtrarLivros(livros, { busca: "machado", filtro: "lendo" }), []);
});

test("resumir conta lidos e páginas lidas", () => {
  assert.deepEqual(resumir(livros), { total: 3, lidos: 1, paginasLidas: 256 });
});

test("normalizar tira acentos e caixa", () => {
  assert.equal(normalizar("  AÇÃO Lírica "), "acao lirica");
});
