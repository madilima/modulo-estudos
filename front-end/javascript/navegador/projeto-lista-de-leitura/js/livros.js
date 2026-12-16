// As regras da lista, sem nenhum DOM: funções puras que recebem e devolvem dados.
// Por não tocarem na tela, podem ser testadas no Node (veja livros.test.js).

export const STATUS = ["quero-ler", "lendo", "lido"];

export function validarLivro({ titulo, autor, paginas, status }) {
  const erros = {};
  if (!titulo || titulo.trim().length < 2) erros.titulo = "O título precisa de pelo menos 2 letras.";
  if (!autor || autor.trim() === "") erros.autor = "Informe a autora ou o autor.";
  if (paginas !== "" && paginas !== undefined) {
    const numero = Number(paginas);
    if (!Number.isInteger(numero) || numero < 1 || numero > 5000) erros.paginas = "Páginas: um número de 1 a 5000.";
  }
  if (!STATUS.includes(status)) erros.status = "Status inválido.";
  return erros;
}

export function criarLivro(dados, agora = new Date()) {
  return {
    id: crypto.randomUUID(),
    titulo: dados.titulo.trim(),
    autor: dados.autor.trim(),
    paginas: dados.paginas ? Number(dados.paginas) : null,
    status: dados.status,
    criadoEm: agora.toISOString(),
  };
}

export function filtrarLivros(livros, { filtro = "todos", busca = "" } = {}) {
  const termo = normalizar(busca);
  return livros.filter(
    (livro) =>
      (filtro === "todos" || livro.status === filtro) &&
      (termo === "" || normalizar(`${livro.titulo} ${livro.autor}`).includes(termo)),
  );
}

export function resumir(livros) {
  const lidos = livros.filter((livro) => livro.status === "lido");
  const paginasLidas = lidos.reduce((total, livro) => total + (livro.paginas ?? 0), 0);
  return { total: livros.length, lidos: lidos.length, paginasLidas };
}

// "Ação" sem acento e maiúsculas: a busca acha "acao" e "AÇÃO".
export function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}
