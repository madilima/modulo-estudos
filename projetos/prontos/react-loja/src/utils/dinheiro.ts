const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** 12345 → "R$ 123,45" */
export function formatarMoeda(centavos: number) {
  return formatador.format(centavos / 100)
}

export const FRETE_GRATIS_A_PARTIR_DE = 29900 // R$ 299,00
export const VALOR_FRETE = 1990 // R$ 19,90

export function calcularFrete(subtotal: number): number {
  if (subtotal === 0) return 0
  return subtotal >= FRETE_GRATIS_A_PARTIR_DE ? 0 : VALOR_FRETE
}

/** Quanto falta para ganhar frete grátis (0 se já ganhou) */
export function faltaParaFreteGratis(subtotal: number): number {
  return Math.max(0, FRETE_GRATIS_A_PARTIR_DE - subtotal)
}
