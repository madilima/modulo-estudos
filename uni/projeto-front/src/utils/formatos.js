export function formatarData(iso) {
  return iso ? new Date(iso).toLocaleDateString('pt-BR') : '—'
}

export function formatarDataHora(iso) {
  return iso ? new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '—'
}

export function primeiroNome(nome = '') {
  return nome.split(' ')[0]
}

const semAcentos = (valor) => valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Compara textos sem diferenciar maiúsculas nem acentos: "calculo" encontra "Cálculo". */
export function contemTexto(texto, busca) {
  return semAcentos(texto).includes(semAcentos(busca.trim()))
}
