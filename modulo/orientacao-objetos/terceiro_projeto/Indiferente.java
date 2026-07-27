/**
 * RN03.1: INDIFERENTE - o valor da oferta deve ser de, no minimo,
 * o mesmo valor do seu preco (0% de acrescimo).
 */
public class Indiferente extends ApetiteFinanceiro {

    @Override
    public double getPercentualAcrescimo() {
        return 0.0;
    }
}
