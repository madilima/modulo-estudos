import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CaminhaoTest {

    private static Militar[] militares(int quantidade) {
        Militar[] militares = new Militar[quantidade];
        for (int i = 0; i < quantidade; i++) {
            militares[i] = TestFixtures.militar(600);
        }
        return militares;
    }

    @Test
    void deveSerValidoComOMinimoDeCincoTripulantes() {
        Caminhao caminhao = new Caminhao(TestFixtures.pilotoCaminhaoValido(3500),
                TestFixtures.tripulacao(militares(5)), 0.1, BigDecimal.valueOf(5));

        assertTrue(caminhao.tripulacaoValida());
    }

    @Test
    void deveSerValidoComOMaximoDeTrintaTripulantes() {
        Caminhao caminhao = new Caminhao(TestFixtures.pilotoCaminhaoValido(3500),
                TestFixtures.tripulacao(militares(30)), 0.1, BigDecimal.valueOf(5));

        assertTrue(caminhao.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoComMenosDeCincoTripulantes() {
        Caminhao caminhao = new Caminhao(TestFixtures.pilotoCaminhaoValido(3500),
                TestFixtures.tripulacao(militares(4)), 0.1, BigDecimal.valueOf(5));

        assertFalse(caminhao.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoComMaisDeTrintaTripulantes() {
        Caminhao caminhao = new Caminhao(TestFixtures.pilotoCaminhaoValido(3500),
                TestFixtures.tripulacao(militares(31)), 0.1, BigDecimal.valueOf(5));

        assertFalse(caminhao.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoQuandoALicencaDoPilotoEstiverVencidaMesmoComTripulacaoCorreta() {
        Caminhao caminhao = new Caminhao(TestFixtures.pilotoCaminhaoVencido(3500),
                TestFixtures.tripulacao(militares(10)), 0.1, BigDecimal.valueOf(5));

        assertFalse(caminhao.tripulacaoValida());
    }

    @Test
    void deveAceitarPilotoEspecialistaTerrestreComLicencaDeCaminhaoEmDia() {
        Caminhao caminhao = new Caminhao(TestFixtures.especialistaTerrestreValido(6500),
                TestFixtures.tripulacao(militares(10)), 0.1, BigDecimal.valueOf(5));

        assertTrue(caminhao.tripulacaoValida());
    }

    @Test
    void deveRecusarEliteComLicencaDeCaminhaoVencidaAindaQueOutrasLicencasEstejamValidas() {
        Caminhao caminhao = new Caminhao(TestFixtures.eliteLicencaTanqueEmDiaCaminhaoVencida(3000),
                TestFixtures.tripulacao(militares(10)), 0.1, BigDecimal.valueOf(5));

        assertFalse(caminhao.tripulacaoValida());
    }

    @Test
    void deveCalcularOGastoComCombustivelCorretamente() {
        Caminhao caminhao = new Caminhao(TestFixtures.pilotoCaminhaoValido(3500),
                TestFixtures.tripulacao(militares(10)), 0.1, BigDecimal.valueOf(5));

        BigDecimal esperado = BigDecimal.valueOf(500 / 0.1).multiply(BigDecimal.valueOf(5));
        assertEquals(0, esperado.compareTo(caminhao.getGastoCombustivel(500)));
    }
}
