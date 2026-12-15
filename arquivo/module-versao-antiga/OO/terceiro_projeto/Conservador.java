/**
 * RN03.2: CONSERVADOR - the offer value must be at least
 * 40% above their price.
 */
public class Conservador extends ApetiteFinanceiro {

    @Override
    public double getPercentualAcrescimo() {
        return 0.40;
    }
}
