import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class HelicopteroTest {

    private static Militar[] militares(int quantidade) {
        Militar[] militares = new Militar[quantidade];
        for (int i = 0; i < quantidade; i++) {
            militares[i] = TestFixtures.militar(700);
        }
        return militares;
    }

    @Test
    void deveSerValidoSemTripulantesAlemDoPiloto() {
        Helicoptero helicoptero = new Helicoptero(TestFixtures.pilotoHelicopteroValido(4200),
                TestFixtures.tripulacao(), 0.2, BigDecimal.valueOf(6));

        assertTrue(helicoptero.tripulacaoValida());
    }

    @Test
    void deveSerValidoComOMaximoDeDezTripulantes() {
        Helicoptero helicoptero = new Helicoptero(TestFixtures.pilotoHelicopteroValido(4200),
                TestFixtures.tripulacao(militares(10)), 0.2, BigDecimal.valueOf(6));

        assertTrue(helicoptero.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoComMaisDeDezTripulantes() {
        Helicoptero helicoptero = new Helicoptero(TestFixtures.pilotoHelicopteroValido(4200),
                TestFixtures.tripulacao(militares(11)), 0.2, BigDecimal.valueOf(6));

        assertFalse(helicoptero.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoQuandoALicencaDoPilotoEstiverVencida() {
        Helicoptero helicoptero = new Helicoptero(TestFixtures.pilotoHelicopteroVencido(4200),
                TestFixtures.tripulacao(militares(3)), 0.2, BigDecimal.valueOf(6));

        assertFalse(helicoptero.tripulacaoValida());
    }

    @Test
    void deveAceitarPilotoDeEspecialistaDoArComLicencaDeHelicopteroEmDia() {
        Helicoptero helicoptero = new Helicoptero(TestFixtures.especialistaDoArValido(7000),
                TestFixtures.tripulacao(militares(3)), 0.2, BigDecimal.valueOf(6));

        assertTrue(helicoptero.tripulacaoValida());
    }

    @Test
    void deveCalcularOGastoComCombustivelCorretamente() {
        Helicoptero helicoptero = new Helicoptero(TestFixtures.pilotoHelicopteroValido(4200),
                TestFixtures.tripulacao(), 0.2, BigDecimal.valueOf(6));

        BigDecimal esperado = BigDecimal.valueOf(300 / 0.2).multiply(BigDecimal.valueOf(6));
        assertEquals(0, esperado.compareTo(helicoptero.getGastoCombustivel(300)));
    }
}
