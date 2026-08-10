export function criarCorredor(personagem, { aliado = null, inimigo = null } = {}) {
  if (!personagem?.nome) {
    throw new Error("É necessário informar um personagem com nome");
  }

  validarRelacao(personagem, aliado, "aliado");
  validarRelacao(personagem, inimigo, "inimigo");

  if (aliado && inimigo && aliado === inimigo) {
    throw new Error(
      `${personagem.nome} não pode ter ${aliado} como aliado e inimigo ao mesmo tempo`,
    );
  }

  return Object.freeze({ ...personagem, aliado, inimigo });
}

function validarRelacao(personagem, nomeDoAlvo, tipoDeRelacao) {
  if (nomeDoAlvo === null || nomeDoAlvo === undefined) {
    return;
  }

  if (typeof nomeDoAlvo !== "string" || nomeDoAlvo.trim() === "") {
    throw new Error(`O ${tipoDeRelacao} deve ser o nome de outro corredor`);
  }

  if (nomeDoAlvo === personagem.nome) {
    throw new Error(
      `${personagem.nome} não pode ser ${tipoDeRelacao} de si mesmo`,
    );
  }
}
