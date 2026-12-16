// localStorage só guarda texto: o objeto vira JSON na ida e volta.
const CHAVE = "lista-de-leitura:livros";

export function carregarLivros() {
  try {
    const texto = localStorage.getItem(CHAVE);
    const dados = texto ? JSON.parse(texto) : [];
    return Array.isArray(dados) ? dados : [];
  } catch {
    // JSON corrompido ou armazenamento bloqueado: começa vazio em vez de quebrar a página.
    return [];
  }
}

export function salvarLivros(livros) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(livros));
  } catch (erro) {
    console.warn("Não foi possível salvar a lista:", erro);
  }
}
