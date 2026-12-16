import { carregarLivros, salvarLivros } from "./armazenamento.js";
import { criarLivro, filtrarLivros, resumir, validarLivro } from "./livros.js";
import { debounce, sugerirTitulos } from "./open-library.js";

// --- estado: a única fonte da verdade. A tela é sempre desenhada a partir dele.
const estado = {
  livros: carregarLivros(),
  filtro: "todos",
  busca: "",
  sugestoes: [],
};

// --- elementos
const formulario = document.querySelector("#formulario");
const erroFormulario = document.querySelector("#erro-formulario");
const lista = document.querySelector("#livros");
const vazio = document.querySelector("#vazio");
const resumo = document.querySelector("#resumo");
const busca = document.querySelector("#busca");
const filtros = document.querySelector(".filtros");
const datalist = document.querySelector("#sugestoes");
const modelo = document.querySelector("#modelo-livro");

// --- desenhar
function desenhar() {
  const visiveis = filtrarLivros(estado.livros, estado);

  lista.replaceChildren(...visiveis.map(criarItem));
  vazio.hidden = visiveis.length > 0;

  const { total, lidos, paginasLidas } = resumir(estado.livros);
  resumo.textContent = `${total} ${total === 1 ? "livro" : "livros"} · ${lidos} ${lidos === 1 ? "lido" : "lidos"} · ${paginasLidas.toLocaleString("pt-BR")} páginas lidas`;

  filtros.querySelectorAll("button").forEach((botao) => {
    botao.setAttribute("aria-pressed", String(botao.dataset.filtro === estado.filtro));
  });
}

function criarItem(livro) {
  const item = modelo.content.firstElementChild.cloneNode(true);
  item.dataset.id = livro.id;
  item.classList.toggle("livro--lido", livro.status === "lido");
  // textContent, nunca innerHTML com dado digitado: evita injeção de HTML (XSS).
  item.querySelector(".livro__titulo").textContent = livro.titulo;
  item.querySelector(".livro__autor").textContent = livro.autor;
  item.querySelector(".livro__paginas").textContent = livro.paginas ? `${livro.paginas} páginas` : "";
  item.querySelector(".livro__status").value = livro.status;
  return item;
}

function atualizar(mudanca) {
  mudanca();
  salvarLivros(estado.livros);
  desenhar();
}

// --- formulário
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // sem isso o navegador recarrega a página
  const dados = Object.fromEntries(new FormData(formulario));
  const erros = validarLivro(dados);

  for (const campo of formulario.elements) {
    if (campo.name) campo.setAttribute("aria-invalid", String(campo.name in erros));
  }
  erroFormulario.textContent = Object.values(erros).join(" ");
  if (Object.keys(erros).length > 0) {
    formulario.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  atualizar(() => estado.livros.unshift(criarLivro(dados)));
  formulario.reset();
  formulario.elements.titulo.focus();
});

// --- delegação de eventos: um ouvinte na lista atende todos os itens, até os que ainda não existem
lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest('[data-acao="remover"]');
  if (!botao) return;
  const id = botao.closest(".livro").dataset.id;
  const livro = estado.livros.find((outro) => outro.id === id);
  if (livro && confirm(`Remover "${livro.titulo}"?`)) {
    atualizar(() => (estado.livros = estado.livros.filter((outro) => outro.id !== id)));
  }
});

lista.addEventListener("change", (evento) => {
  if (!evento.target.matches(".livro__status")) return;
  const id = evento.target.closest(".livro").dataset.id;
  atualizar(() => {
    const livro = estado.livros.find((outro) => outro.id === id);
    if (livro) livro.status = evento.target.value;
  });
});

// --- filtros e busca
filtros.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-filtro]");
  if (!botao) return;
  estado.filtro = botao.dataset.filtro;
  desenhar();
});

busca.addEventListener("input", () => {
  estado.busca = busca.value;
  desenhar();
});

// --- sugestões da Open Library
const buscarSugestoes = debounce(async (termo) => {
  try {
    estado.sugestoes = await sugerirTitulos(termo);
    datalist.replaceChildren(
      ...estado.sugestoes.map((sugestao) => {
        const opcao = document.createElement("option");
        opcao.value = sugestao.titulo;
        opcao.label = sugestao.autor;
        return opcao;
      }),
    );
  } catch (erro) {
    if (erro.name !== "AbortError") console.warn("Sem sugestões:", erro.message);
  }
}, 400);

formulario.elements.titulo.addEventListener("input", (evento) => {
  const termo = evento.target.value.trim();
  const escolhida = estado.sugestoes.find((sugestao) => sugestao.titulo === termo);
  if (escolhida) {
    // escolheu uma sugestão: preenche autor e páginas
    formulario.elements.autor.value ||= escolhida.autor;
    formulario.elements.paginas.value ||= escolhida.paginas;
    return;
  }
  if (termo.length >= 3) buscarSugestoes(termo);
});

desenhar();
