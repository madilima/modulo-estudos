import type {
  Livro,
  Leitor,
  Autor,
  LivroSemAvaliacoes,
} from "./types/index.ts";
import type { GeneroDeLivro } from "./enums/index.ts";
import { calculaMedia } from "./utils/index.ts";


//livro - callback - filter - map - reduce


/**
 * Filtra os livros publicados antes de um determinado ano limite e que possuam
 * nota média de avaliações maior ou igual a 4.0, retornando apenas os seus títulos.
 *
 * @param {Livro[]} livros - Lista de livros disponíveis no acervo.
 * @param {Livro["anoPublicacao"]} anoLimite - Ano limite de publicação (exclusivo).
 * @returns {Livro["titulo"][]} Lista contendo os títulos dos livros filtrados.
 */
export const exercicio01 = (
  livros: Livro[],
  anoLimite: Livro["anoPublicacao"],
): Livro["titulo"][] => { // força o retorno para ser do tipo Livro["titulo"][] mesmo que o map retorne string[]
  return livros
      //livros
      // .filter((livro) => livro.anoPublicacao < anoLimite && calculaMedia(livro.avaliacoes) >= 4.0) // poderia fazer assim, mas fica menos legivel

    .filter((livro) => livro.anoPublicacao < anoLimite)
    .filter((livro) => calculaMedia(livro.avaliacoes) >= 4.0) // filtra os livros que possuem nota média de avaliações maior ou igual a 4.0
    // calculaMedia esta calculando a media por .reduce e dividdindo pelo numero de avaliaçoes.
    .map((livro) => livro.titulo);
};

/**
 * Filtra os livros que possuem exatamente a quantidade de cópias disponíveis informada,
 * removendo a propriedade de avaliações e adicionando o gênero informado à lista de gêneros de cada livro.
 *
 * @param {Livro[]} livros - Lista de livros disponíveis no acervo.
 * @param {Livro["copiasDisponiveis"]} copiasDisponiveis - Quantidade exata de cópias disponíveis para filtro.
 * @param {GeneroDeLivro} genero - Novo gênero a ser acrescentado à lista de gêneros do livro.
 * @returns {LivroSemAvaliacoes[]} Lista de livros sem as avaliações e com o novo gênero incluído.
 */
export const exercicio02 = (
  livros: Livro[],
  copiasDisponiveis: Livro["copiasDisponiveis"],
  genero: GeneroDeLivro,
): LivroSemAvaliacoes[] => {
  return livros
    .filter((livro) => livro.copiasDisponiveis === copiasDisponiveis)
    .map((livro) => { //retorna um novo array com os livros filtrados, mas sem as avaliacoes e com o genero adicionado
      // monto um objeto novo sem as avaliacoes, assim o livro original nao muda
      return { // retorna um novo objeto com as propriedades do livro original, mas sem as avaliacoes e com o genero adicionado
        id: livro.id,
        titulo: livro.titulo,
        autorId: livro.autorId,
        paginas: livro.paginas,
        generos: [...livro.generos, genero],
        copiasDisponiveis: livro.copiasDisponiveis,
        anoPublicacao: livro.anoPublicacao,
      };
    });
};

/**
 * Mapeia os autores que possuem livros publicados para o intervalo entre o seu primeiro
 * e último ano de publicação, ordenando as chaves pelo nome do autor de forma crescente.
 * Autores sem livros publicados não devem ser incluídos no objeto de retorno.
 *
 * @param {Livro[]} livros - Lista de livros disponíveis no acervo.
 * @param {Autor[]} autores - Lista de usuários do tipo autor.
 * @returns {Record<Autor["nome"], string>} Objeto em que a chave é o nome do autor e o valor é o período no formato "primeiro ano - último ano".
 */
export const exercicio03 = (
  livros: Livro[],
  autores: Autor[],
): Record<Autor["nome"], string> => {
  return autores
    .filter((autor) => livros.some((livro) => livro.autorId === autor.id)) // filtra apenas os autores que possuem livros publicados
    //usa .some para verificar se existe algum livro com o autorId igual ao id do autor,se sim, ele é incluído no array de autores que possuem livros publicados
   // Poderia usar o .find para retornar o item do livro, mas como não precisamos do livro, apenas da existencia dele, o .some é mais performatico
    .sort((autorA, autorB) => autorA.nome.localeCompare(autorB.nome))
    // .sort para ordenar os autores pelo nome de forma crescente, usando localeCompare para considerar acentos e caracteres especiais
    // localeCompare retorna um numero negativo se o autorA vem antes do autorB, positivo se vem depois e 0 se são iguais

    .reduce(
      (resultado, autor) => {
        // pego so os anos dos livros desse autor
        const anos = livros
          .filter((livro) => livro.autorId === autor.id) // filtra os livros do autor atual
          .map((livro) => livro.anoPublicacao); // mapeia para pegar apenas o ano de publicação dos livros do autor atual

        const primeiroAno = Math.min(...anos); // Retorna o menor valor do array de anos, que é o primeiro ano de publicação do autor
        const ultimoAno = Math.max(...anos); //Retorna o maior valor 
        // Retorna o período de publicação do autor no formato "primeiro ano - último ano"

        return { ...resultado, [autor.nome]: `${primeiroAno} - ${ultimoAno}` };
      }, // spreed operator para criar um novo objeto com os resultados anteriores e adicionar o novo autor com seu período de publicação
      {} as Record<Autor["nome"], string>, // força o retorno de um objeto com chaves do tipo Autor["nome"] e valores do tipo string
    );
};

/**
 * Retorna a lista de livros recomendados para um determinado leitor de acordo
 * com os seus gêneros favoritos.
 *
 * @param {Livro[]} livros - Lista de livros disponíveis no acervo.
 * @param {Leitor[]} leitores - Lista de usuários do tipo leitor.
 * @param {Leitor["id"]} idLeitor - Identificador do leitor para buscar suas preferências.
 * @returns {Livro[]} Lista de livros que possuem ao menos um dos gêneros favoritos do leitor.
 */
export const exercicio04 = (
  livros: Livro[],
  leitores: Leitor[],
  idLeitor: Leitor["id"],
): Livro[] => {
  const leitor = leitores.find((usuario) => usuario.id === idLeitor); // Retorna o leitor com o id informado, ou undefined se não encontrar

  if (!leitor) {
    return [];
  }

  return livros.filter((livro) =>
    livro.generos.some((genero) => leitor.generosFavoritos.includes(genero)), // Retorna apenas os livros que possuem ao menos um dos gêneros favoritos do leitor
  );
};

/**
 * Agrupa os títulos dos livros por gênero. Caso um gênero específico seja informado como filtro,
 * retorna apenas o agrupamento referente a esse gênero.
 *
 * @param {Livro[]} livros - Lista de livros disponíveis no acervo.
 * @param {GeneroDeLivro} [generoDeLivro] - Gênero opcional para filtrar o agrupamento.
 * @returns {Partial<Record<GeneroDeLivro, Livro["titulo"][]>>} Objeto em que a chave é o gênero e o valor é a lista de títulos dos livros daquele gênero.
 */
export const exercicio05 = (
  livros: Livro[],
  generoDeLivro?: GeneroDeLivro,
): Partial<Record<GeneroDeLivro, Livro["titulo"][]>> => {
  if (generoDeLivro) {
    const titulos = livros
      .filter((livro) => livro.generos.includes(generoDeLivro))
      .map((livro) => livro.titulo);

    return { [generoDeLivro]: titulos };
  }

  // junto os generos de todos os livros, tiro os repetidos e monto o objeto

  return livros
    .map((livro) => livro.generos)
    .flat() // Pega todos os arrays de generos dos livros e transforma em um unico array
    .filter((genero, index, lista) => lista.indexOf(genero) === index) // filtra os generos repetidos, retornando apenas os generos unicos
      // Neste caso .filter((tipo, posiçao, propria lista) - pq a lista não foi declarada
      // .indexOf = retorna a primeira posição do elemento no array. Evita duplicaçoes, pois ela retorna só a primeira apariçao

    .reduce(
      (resultado, genero) => {
        const titulos = livros
          .filter((livro) => livro.generos.includes(genero))
          .map((livro) => livro.titulo);

        return { ...resultado, [genero]: titulos }; // Retorna um novo objeto com os resultados anteriores e adiciona o novo genero com seus titulos
      },
      {} as Partial<Record<GeneroDeLivro, Livro["titulo"][]>>, // Força a retornar um objeto com chaves do tipo GeneroDeLivro e valor do tipo Livro["titulo"][], mas como é Partial, não é necessário ter todos os generos no objeto de retorno
    ); // Partial = permite que o objeto de retorno tenha apenas algumas das chaves do tipo Record<GeneroDeLivro, Livro["titulo"][]>, ou seja, não é necessário ter todos os generos no objeto de retorno
};



// import type { Livro } from "../types/index.ts";

/* 

export const calculaMedia = (avaliacoes: Livro["avaliacoes"]): number =>
  avaliacoes.reduce((acc, avaliacao) => acc + avaliacao.nota, 0) /
  (avaliacoes.length || 1); // evita divisao por 0, caso nao tenha avaliaçoes, retorna 0

//. / avaliaçoes.lenght - esta dividindo a soma das notas pelo numero de avaliaçoes, para calcular a media

*/