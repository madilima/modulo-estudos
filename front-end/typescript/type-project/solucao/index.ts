import type {
  Livro,
  Leitor,
  Autor,
  LivroSemAvaliacoes,
} from "./types/index.ts";
import type { GeneroDeLivro } from "./enums/index.ts";
import { calculaMedia } from "./utils/index.ts";

/**
 * Filtra os livros publicados antes de um determinado ano limite e que possuam
 * nota média de avaliações maior ou igual a 4.0, retornando apenas os seus títulos.
 *
 * @param {Livro[]} livros - Lista de livros disponíveis no acervo.
 * @param {Livro["anoPublicacao"]} anoLimite - Ano limite de publicação (exclusivo).
 * @returns {Livro["titulo"][]} Lista contendo os títulos dos livros filtrados.
 */
const MEDIA_AVALIACOES_MINIMA = 4;

export const exercicio01 = (
  livros: Livro[],
  anoLimite: Livro["anoPublicacao"],
): Livro["titulo"][] =>
  livros
    .filter(
      (livro) =>
        livro.anoPublicacao < anoLimite &&
        calculaMedia(livro.avaliacoes) >= MEDIA_AVALIACOES_MINIMA,
    )
    .map((livro) => livro.titulo);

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
): LivroSemAvaliacoes[] =>
  livros
    .filter((livro) => livro.copiasDisponiveis === copiasDisponiveis)
    .map(
      ({
        generos,
        anoPublicacao,
        copiasDisponiveis,
        autorId,
        id,
        paginas,
        titulo,
      }) => ({
        anoPublicacao: anoPublicacao,
        copiasDisponiveis,
        autorId,
        id,
        paginas,
        titulo,
        generos: [...generos, genero],
      }),
    );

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
): Record<Autor["nome"], string> =>
  autores
    .filter((autor) => livros.some((livro) => livro.autorId === autor.id))
    .toSorted((autorA, autorB) => autorA.nome.localeCompare(autorB.nome))
    .reduce((acc, { nome: nomeAutor, id: idAutor }) => {
      const anosDePublicacao = livros
        .filter((livro) => livro.autorId === idAutor)
        .map((livro) => livro.anoPublicacao)
        .toSorted((a, b) => a - b);

      return {
        ...acc,
        [nomeAutor]: `${anosDePublicacao.at(0)} - ${anosDePublicacao.at(-1)}`,
      };
    }, {});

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
): Livro[] =>
  livros.filter((livro) =>
    livro.generos.some((genero) =>
      leitores
        .find((leitor) => leitor.id === idLeitor)
        ?.generosFavoritos.includes(genero),
    ),
  );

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
): Partial<Record<GeneroDeLivro, Livro["titulo"][]>> =>
  livros
    .filter(
      (livro) =>
        !generoDeLivro ||
        livro.generos.some((genero) => generoDeLivro === genero),
    )
    .reduce<GeneroDeLivro[]>((acc, livro) => [...acc, ...livro.generos], [])
    .filter((genero, index, arr) => arr.indexOf(genero) === index)
    .reduce(
      (acc, genero) => ({
        ...acc,
        [genero]: livros
          .filter((livro) => livro.generos.includes(genero))
          .map((livro) => livro.titulo),
      }),
      {},
    );
 