/**
 * RN03: the player's financial appetite must be of only three types:
 * Indiferente, Conservador, and Mercenario. Each type defines the minimum
 * percentage increase required over the player's price in an offer.
 */
public abstract class ApetiteFinanceiro  {

    /**
     * @return the percentage (in decimal format, e.g., 0.4 for 40%) that must
     * be added to the player's price to calculate their purchase value.
     */
    public abstract double getPercentualAcrescimo();
}
