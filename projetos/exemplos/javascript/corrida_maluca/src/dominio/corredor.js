/**
 * Transforma um personagem da API em um corredor inscrito na corrida,
 * juntando a ele o nome do aliado e do inimigo.
 *
 * O personagem original nunca é alterado: o retorno é um objeto novo e
 * congelado (Object.freeze), então ninguém consegue mudá-lo depois.
 *
 * @param {{nome: string}} personagem dados vindos da API
 * @param {{aliado?: string|null, inimigo?: string|null}} relacoes nomes dos outros corredores
 * @returns {Object} corredor pronto para correr
 * @throws {Error} quando o personagem ou as relações são inválidos
 */
export function criarCorredor(personagem, { aliado = null, inimigo = null } = {}) {
  // `?.` evita erro quando `personagem` vem undefined.
  if (!personagem?.nome) {
    throw new Error("É necessário informar um personagem com nome");
  }

  validarRelacao(personagem, aliado, "aliado");
  validarRelacao(personagem, inimigo, "inimigo");

  // A mesma pessoa não pode ocupar os dois papéis ao mesmo tempo.
  if (aliado && inimigo && aliado === inimigo) {
    throw new Error(
      `${personagem.nome} não pode ter ${aliado} como aliado e inimigo ao mesmo tempo`,
    );
  }

  // Espalha os dados do personagem e acrescenta as relações.
  return Object.freeze({ ...personagem, aliado, inimigo });
}

/**
 * Confere se um aliado/inimigo foi informado de forma válida.
 * Não devolve nada: ou passa em silêncio, ou lança um erro explicando o motivo.
 */
function validarRelacao(personagem, nomeDoAlvo, tipoDeRelacao) {
  // Não informar a relação é permitido: o corredor simplesmente corre sozinho.
  if (nomeDoAlvo === null || nomeDoAlvo === undefined) {
    return;
  }

  // trim() pega o caso de string só com espaços, que também não é um nome.
  if (typeof nomeDoAlvo !== "string" || nomeDoAlvo.trim() === "") {
    throw new Error(`O ${tipoDeRelacao} deve ser o nome de outro corredor`);
  }

  if (nomeDoAlvo === personagem.nome) {
    throw new Error(
      `${personagem.nome} não pode ser ${tipoDeRelacao} de si mesmo`,
    );
  }
}
