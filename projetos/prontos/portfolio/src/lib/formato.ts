/** Formatações pequenas usadas em vários cantos do site. */

const RELATIVO = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" })
const DATA_CURTA = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" })

const ESCALAS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 60 * 60 * 1000],
  ["month", 30 * 24 * 60 * 60 * 1000],
  ["week", 7 * 24 * 60 * 60 * 1000],
  ["day", 24 * 60 * 60 * 1000],
  ["hour", 60 * 60 * 1000],
  ["minute", 60 * 1000],
]

/** "há 3 dias", "há 2 meses" — como num feed. */
export function tempoRelativo(iso: string): string {
  if (!iso) return ""

  const quando = new Date(iso).getTime()
  if (Number.isNaN(quando)) return ""

  const diferenca = quando - Date.now()
  const modulo = Math.abs(diferenca)

  for (const [unidade, tamanho] of ESCALAS) {
    if (modulo >= tamanho) return RELATIVO.format(Math.round(diferenca / tamanho), unidade)
  }

  return "agora"
}

export function dataCurta(iso: string): string {
  if (!iso) return ""
  const data = new Date(iso)
  return Number.isNaN(data.getTime()) ? "" : DATA_CURTA.format(data)
}

export function numero(valor: number): string {
  return valor.toLocaleString("pt-BR")
}

/** Tempo de leitura somado, em horas quando passa de 60 minutos. */
export function duracao(minutos: number): string {
  if (minutos < 60) return `${minutos} min`

  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60

  return resto ? `${horas}h ${resto}min` : `${horas}h`
}

/** As cores de linguagem do GitHub, só para as que aparecem por aqui. */
export const CORES_LINGUAGEM: Record<string, string> = {
  javascript: "#f1e05a",
  typescript: "#3178c6",
  java: "#b07219",
  python: "#3572A5",
  sql: "#e38c00",
  html: "#e34c26",
  css: "#563d7c",
  "c++": "#f34b7d",
  cpp: "#f34b7d",
  texto: "#8b8b95",
  saida: "#8b8b95",
  json: "#8b8b95",
}

export function corDaLinguagem(linguagem: string): string {
  return CORES_LINGUAGEM[linguagem.toLowerCase()] ?? "#8b8b95"
}
