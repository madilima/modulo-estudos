// Dinheiro em CENTAVOS: inteiros não têm erro de arredondamento.
// Em JavaScript, 0.1 + 0.2 === 0.30000000000000004, mas 10 + 20 === 30.

const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** 123456 → "R$ 1.234,56" */
export function formatarMoeda(centavos: number): string {
  return formatador.format(centavos / 100)
}

/**
 * Converte o que a pessoa digitou em centavos.
 * Aceita "1234,56", "1.234,56", "1234.56", "R$ 10" e "10".
 * Devolve null se não for um valor válido.
 */
export function paraCentavos(texto: string): number | null {
  let limpo = texto.replace(/[R$\s]/g, '')
  if (limpo === '') return null

  if (limpo.includes(',')) {
    // formato brasileiro: ponto é milhar e vírgula é decimal
    limpo = limpo.replace(/\./g, '').replace(',', '.')
  }

  if (!/^\d+(\.\d{1,2})?$/.test(limpo)) return null
  const [inteiro, decimal = ''] = limpo.split('.')
  return Number(inteiro) * 100 + Number(decimal.padEnd(2, '0'))
}

/** 1234 → "12,34" (para preencher o campo ao editar) */
export function centavosParaTexto(centavos: number): string {
  return (centavos / 100).toFixed(2).replace('.', ',')
}
