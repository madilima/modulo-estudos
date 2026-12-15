import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class AviaoTest {

    @Test
    void deveSerValidoComLicencaEmDiaESemTripulantes() {
        Aviao aviao = new Aviao(TestFixtures.especialistaDoArValido(7000),
                TestFixtures.tripulacao(), 0.14, BigDecimal.valueOf(10));

        assertTrue(aviao.tripulacaoValida());
    }

    @Test
    void deveSerValidoComLicencaEmDiaEUmTripulante() {
        Aviao aviao = new Aviao(TestFixtures.especialistaDoArValido(7000),
                TestFixtures.tripulacao(TestFixtures.militar(2500)), 0.14, BigDecimal.valueOf(10));

        assertTrue(aviao.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoComMaisDeUmTripulante() {
        Aviao aviao = new Aviao(TestFixtures.especialistaDoArValido(7000),
                TestFixtures.tripulacao(TestFixtures.militar(2500), TestFixtures.militar(2500)),
                0.14, BigDecimal.valueOf(10));

        assertFalse(aviao.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoQuandoALicencaDoPilotoEstiverVencida() {
        Aviao aviao = new Aviao(TestFixtures.especialistaDoArLicencaAviaoVencida(7000),
                TestFixtures.tripulacao(), 0.14, BigDecimal.valueOf(10));

        assertFalse(aviao.tripulacaoValida());
    }

    @Test
    void deveAceitarPilotoDeEliteComLicencaDeAviaoEmDia() {
        Aviao aviao = new Aviao(TestFixtures.eliteTodasLicencasValidas(9000),
                TestFixtures.tripulacao(), 0.14, BigDecimal.valueOf(10));

        assertTrue(aviao.tripulacaoValida());
    }

    @Test
    void deveAceitarPilotoDeAviaoDedicadoComLicencaEmDia() {
        Aviao aviao = new Aviao(TestFixtures.pilotoAviaoValido(4000),
                TestFixtures.tripulacao(), 0.14, BigDecimal.valueOf(10));

        assertTrue(aviao.tripulacaoValida());
    }

    @Test
    void deveCalcularOGastoComCombustivelCorretamente() {
        Aviao aviao = new Aviao(TestFixtures.especialistaDoArValido(7000),
                TestFixtures.tripulacao(), 0.14, BigDecimal.valueOf(10));

        BigDecimal esperado = BigDecimal.valueOf(1137 / 0.14).multiply(BigDecimal.valueOf(10));
        assertEquals(0, esperado.compareTo(aviao.getGastoCombustivel(1137)));
    }

    @Test
    void getIntegrantesDeveRetornarPilotoETodosOsTripulantes() {
        Militar tripulante1 = TestFixtures.militar(2000);
        Militar tripulante2 = TestFixtures.militar(2200);
        var piloto = TestFixtures.especialistaDoArValido(7000);

        Aviao aviao = new Aviao(piloto, TestFixtures.tripulacao(tripulante1, tripulante2), 0.14,
                BigDecimal.valueOf(10));

        List<Militar> integrantes = aviao.getIntegrantes();
        assertEquals(3, integrantes.size());
        assertTrue(integrantes.contains(piloto));
        assertTrue(integrantes.contains(tripulante1));
        assertTrue(integrantes.contains(tripulante2));
    }
}
