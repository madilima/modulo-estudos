/**
 * Define qual critério a Nave deve usar para escolher a ordem de exploração
 * dos planetas.
 *
 * POSICAO: explora sempre o planeta mais próximo primeiro (ordem crescente de posição).
 * VALOR_TOTAL: explora primeiro o planeta com maior valor total de recursos.
 * VALOR_POR_PESO: explora primeiro o planeta com maior valor por peso de recursos.
 */
public enum Prioridade {
    POSICAO,
    VALOR_TOTAL,
    VALOR_POR_PESO
}
