/**
 * RN03: o apetite financeiro do jogador deve ser, somente, de tres tipos:
 * Indiferente, Conservador e Mercenario. Cada tipo define o percentual
 * minimo de acrescimo exigido sobre o preco do jogador em uma proposta.
 */
public abstract class ApetiteFinanceiro  {

    /**
     * @return o percentual (em formato decimal, ex: 0.4 para 40%) que deve
     * ser acrescido ao preco do jogador para o calculo do seu valor de compra.
     */
    public abstract double getPercentualAcrescimo();
}
