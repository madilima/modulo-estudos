// Capítulo 10 — dados que chegam de fora (JSON, API, formulário) não têm tipo
// garantido: valide na fronteira e trabalhe tipado do lado de dentro.

interface Produto {
  id: number;
  nome: string;
  preco: number;
  tags: string[];
}

type Validacao<T> = { ok: true; valor: T } | { ok: false; erros: string[] };

function validarProduto(entrada: unknown): Validacao<Produto> {
  const erros: string[] = [];
  if (typeof entrada !== "object" || entrada === null) return { ok: false, erros: ["não é um objeto"] };

  const dados = entrada as Record<string, unknown>;
  if (typeof dados.id !== "number" || !Number.isInteger(dados.id)) erros.push("id precisa ser inteiro");
  if (typeof dados.nome !== "string" || dados.nome.trim() === "") erros.push("nome é obrigatório");
  if (typeof dados.preco !== "number" || dados.preco < 0) erros.push("preço inválido");
  if (!Array.isArray(dados.tags) || !dados.tags.every((tag) => typeof tag === "string")) {
    erros.push("tags precisa ser uma lista de textos");
  }

  if (erros.length > 0) return { ok: false, erros };
  return { ok: true, valor: dados as unknown as Produto };
}

// Uma "API" falsa: devolve texto JSON depois de um tempo, como um fetch faria.
function buscarJson(caminho: string): Promise<string> {
  const respostas: Record<string, string> = {
    "/produtos/1": '{"id":1,"nome":"Caderno","preco":24.9,"tags":["papelaria"]}',
    "/produtos/2": '{"id":"2","nome":"","preco":-1}',
  };
  return new Promise((resolver, rejeitar) => {
    setTimeout(() => {
      const corpo = respostas[caminho];
      if (corpo === undefined) rejeitar(new Error(`404 em ${caminho}`));
      else resolver(corpo);
    }, 10);
  });
}

async function carregarProduto(id: number): Promise<Produto | null> {
  try {
    const texto = await buscarJson(`/produtos/${id}`);
    const json: unknown = JSON.parse(texto); // JSON.parse devolve any: guarde como unknown
    const resultado = validarProduto(json);
    if (!resultado.ok) {
      console.log(`produto ${id} inválido:`, resultado.erros.join("; "));
      return null;
    }
    return resultado.valor;
  } catch (erro) {
    console.log(`falha ao buscar ${id}:`, erro instanceof Error ? erro.message : erro);
    return null;
  }
}

const produtos = await Promise.all([1, 2, 3].map(carregarProduto));
const validos = produtos.filter((produto): produto is Produto => produto !== null);
console.log("válidos:", validos.map((produto) => `${produto.nome} R$ ${produto.preco}`));
