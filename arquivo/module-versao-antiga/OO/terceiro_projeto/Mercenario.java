/**
 * RN03.3: MERCENARIO - the offer value must be at least
 * 80% above their price.
 */
public class Mercenario extends ApetiteFinanceiro {

    @Override
    public double getPercentualAcrescimo() {
        return 0.80;
    }
}
