// Busca títulos na API pública da Open Library (sem chave).
// AbortController cancela a busca anterior quando a pessoa continua digitando.
let controleAtual = null;

export async function sugerirTitulos(termo) {
  controleAtual?.abort();
  controleAtual = new AbortController();

  const url = new URL("https://openlibrary.org/search.json");
  url.searchParams.set("title", termo);
  url.searchParams.set("limit", "5");
  url.searchParams.set("fields", "title,author_name,number_of_pages_median");

  const resposta = await fetch(url, { signal: controleAtual.signal });
  if (!resposta.ok) throw new Error(`Open Library respondeu ${resposta.status}`);

  const dados = await resposta.json();
  const sugestoes = (dados.docs ?? []).map((doc) => ({
    titulo: doc.title.trim(),
    autor: doc.author_name?.[0] ?? "",
    paginas: doc.number_of_pages_median ?? "",
  }));
  // A mesma obra costuma vir repetida (edições diferentes): fica a primeira de cada título.
  const vistos = new Set();
  return sugestoes.filter((sugestao) => {
    const chave = sugestao.titulo.toLowerCase();
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

// Espera a pessoa parar de digitar antes de chamar a função.
export function debounce(funcao, esperaMs) {
  let temporizador;
  return (...argumentos) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcao(...argumentos), esperaMs);
  };
}
