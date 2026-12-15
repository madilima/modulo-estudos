/**
 * RN03.1: INDIFERENTE - the offer value must be at least
 * the same as their price (0% increase).
 */
public class Indiferente extends ApetiteFinanceiro {

    @Override
    public double getPercentualAcrescimo() {
        return 0.0;
    }
}
