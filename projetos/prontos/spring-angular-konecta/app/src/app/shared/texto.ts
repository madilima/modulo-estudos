import { UsuarioResumo } from '../models/usuario';

/** Mostra "@apelido" se a pessoa tiver apelido, senão o nome completo. */
export function nomeDeExibicao(usuario: UsuarioResumo): string {
  if (usuario.apelido) {
    return '@' + usuario.apelido;
  }
  return usuario.nomeCompleto;
}

/** Tira os espaços das pontas. Se sobrar texto vazio, devolve null. */
export function textoOuNulo(valor: string | null): string | null {
  const limpo = (valor ?? '').trim();
  if (limpo === '') {
    return null;
  }
  return limpo;
}

/** Recebe "2000-05-20" e devolve a idade em anos. */
export function calcularIdade(dataNascimento: string): number {
  const nascimento = new Date(dataNascimento + 'T00:00:00');
  const hoje = new Date();

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const aindaNaoFezAniversario =
    hoje.getMonth() < nascimento.getMonth() ||
    (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());

  if (aindaNaoFezAniversario) {
    idade = idade - 1;
  }
  return idade;
}

/** "#Café, vinil  #café" vira ["café", "vinil"]. */
export function separarTags(texto: string): string[] {
  const tags: string[] = [];
  for (const parte of texto.split(/[\s,]+/)) {
    const tag = parte.replace(/^#/, '').toLowerCase();
    if (tag && !tags.includes(tag)) {
      tags.push(tag);
    }
  }
  return tags;
}
