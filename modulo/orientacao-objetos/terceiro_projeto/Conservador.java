/**
 * RN03.2: CONSERVADOR - o valor da oferta deve ser de, no minimo,
 * 40% acima do seu preco.
 */
public class Conservador extends ApetiteFinanceiro {

    @Override
    public double getPercentualAcrescimo() {
        return 0.40;
    }
}
