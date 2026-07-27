/**
 * RN03.3: MERCENARIO - o valor da oferta deve ser de, no minimo,
 * 80% acima do seu preco.
 */
public class Mercenario extends ApetiteFinanceiro {

    @Override
    public double getPercentualAcrescimo() {
        return 0.80;
    }
}
