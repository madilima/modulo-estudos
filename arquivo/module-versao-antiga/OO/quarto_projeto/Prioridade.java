/**
 * Defines which criterion the Nave should use to choose the exploration order
 * of the planets.
 *
 * POSICAO: always explores the nearest planet first (ascending order of position).
 * VALOR_TOTAL: explores the planet with the highest total resource value first.
 * VALOR_POR_PESO: explores the planet with the highest resource value-per-weight first.
 */
public enum Prioridade {
    POSICAO,
    VALOR_TOTAL,
    VALOR_POR_PESO
}
