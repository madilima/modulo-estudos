import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class MeioCampoTest {

    @Test
    public void deveCalcularCorretamenteOPrecoDoMeioCampoComMenosDeTrintaAnos() {

        // Age <= 30: there is no discount (RN11), the purchase value must be
        // equal to the standard calculation (RN06). With Indiferente appetite (0%),
        // the purchase value must be equal to the price itself.
        MeioCampo meioCampo = new MeioCampo("Jovem Meia", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000));

        BigDecimal valorEsperado = BigDecimal.valueOf(1000);
        BigDecimal valorCalculado = meioCampo.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void deveCalcularCorretamenteOPrecoDoMeioCampoComMaisDeTrintaAnos() {

        // Age > 30: the 30% discount (RN11) applies over the standard calculation (RN06).
        // With Indiferente appetite (0%), the standard calculation equals the price (1000),
        // so the expected value with the discount is 1000 - 30% = 700.
        MeioCampo meioCampo = new MeioCampo("Meia Veterano", 31, null, 5, new Indiferente(), BigDecimal.valueOf(1000));

        BigDecimal valorEsperado = BigDecimal.valueOf(700);
        BigDecimal valorCalculado = meioCampo.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void deveCalcularCorretamenteOPrecoDoMeioCampoComApetiteConservador() {

        // RN06 + RN03 (Conservador = +40%): the standard calculation must already reflect
        // the financial appetite percentage before any age-based discount.
        // Age <= 30, so no RN11 discount is applied.
        MeioCampo meioCampo = new MeioCampo("Meia Conservador", 28, null, 5, new Conservador(), BigDecimal.valueOf(1000));

        BigDecimal valorEsperado = BigDecimal.valueOf(1400); // 1000 + 40%
        BigDecimal valorCalculado = meioCampo.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void naoDeveTerInteresseEmClubeComReputacaoMenosDeDoisPontosMenorQueASua() {

        // RN12: the midfielder is only interested in changing clubs when the
        // offering team's historical reputation is at least 2 points lower
        // than their own. Here the difference is only 1 point, so there is no interest.
        MeioCampo meioCampo = new MeioCampo("Meia Cobicado", 27, null, 8, new Indiferente(), BigDecimal.valueOf(1000));
        Clube clube = new Clube("Time Quase Pior", 7, BigDecimal.valueOf(100000));

        assertFalse(meioCampo.possuiInteresse(clube));
    }

    @Test
    public void deveTerInteresseEmClubeComReputacaoAoMenosDoisPontosMenorQueASua() {

        // RN12: when the reputation difference is exactly 2 points (or more),
        // the midfielder becomes interested in transferring.
        MeioCampo meioCampo = new MeioCampo("Meia Cobicado", 27, null, 8, new Indiferente(), BigDecimal.valueOf(1000));
        Clube clube = new Clube("Time Bem Pior", 6, BigDecimal.valueOf(100000));

        assertTrue(meioCampo.possuiInteresse(clube));
    }
}