import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class ApetiteFinanceiroTest {

    @Test
    void oIndiferenteDeveExigirZeroPorCentoDeAcrescimoSobreOPreco() {

        // RN03.1: INDIFERENTE - the offer must be at least the same as the price.
        ApetiteFinanceiro indiferente = new Indiferente();

        assertEquals(0.0, indiferente.getPercentualAcrescimo());
    }

    @Test
    void oConservadorDeveExigirQuarentaPorCentoDeAcrescimoSobreOPreco() {

        // RN03.2: CONSERVADOR - the offer must be at least 40% above the price.
        ApetiteFinanceiro conservador = new Conservador();

        assertEquals(0.40, conservador.getPercentualAcrescimo());
    }

    @Test
    void oMercenarioDeveExigirOitentaPorCentoDeAcrescimoSobreOPreco() {

        // RN03.3: MERCENARIO - the offer must be at least 80% above the price.
        ApetiteFinanceiro mercenario = new Mercenario();

        assertEquals(0.80, mercenario.getPercentualAcrescimo());
    }
}