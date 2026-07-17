import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class ApetiteFinanceiroTest {

    @Test
    public void oIndiferenteDeveExigirZeroPorCentoDeAcrescimoSobreOPreco() {

        // RN03.1: INDIFERENTE - a oferta deve ser de, no minimo, o mesmo valor do preco.
        ApetiteFinanceiro indiferente = new Indiferente();

        assertEquals(0.0, indiferente.getPercentualAcrescimo());
    }

    @Test
    public void oConservadorDeveExigirQuarentaPorCentoDeAcrescimoSobreOPreco() {

        // RN03.2: CONSERVADOR - a oferta deve ser de, no minimo, 40% acima do preco.
        ApetiteFinanceiro conservador = new Conservador();

        assertEquals(0.40, conservador.getPercentualAcrescimo());
    }

    @Test
    public void oMercenarioDeveExigirOitentaPorCentoDeAcrescimoSobreOPreco() {

        // RN03.3: MERCENARIO - a oferta deve ser de, no minimo, 80% acima do preco.
        ApetiteFinanceiro mercenario = new Mercenario();

        assertEquals(0.80, mercenario.getPercentualAcrescimo());
    }
}