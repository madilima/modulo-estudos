import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TanqueTest {

    @Test
    void deveSerValidoComExatamenteTresTripulantesELicencaEmDia() {
        Tanque tanque = new Tanque(TestFixtures.eliteTodasLicencasValidas(3000),
                TestFixtures.tripulacao(TestFixtures.pilotoTanqueValido(2500), TestFixtures.militar(600),
                        TestFixtures.militar(600)),
                0.22, BigDecimal.valueOf(3.46));

        assertTrue(tanque.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoComMenosDeTresTripulantes() {
        Tanque tanque = new Tanque(TestFixtures.eliteTodasLicencasValidas(3000),
                TestFixtures.tripulacao(TestFixtures.militar(600), TestFixtures.militar(600)),
                0.22, BigDecimal.valueOf(3.46));

        assertFalse(tanque.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoComMaisDeTresTripulantes() {
        Tanque tanque = new Tanque(TestFixtures.eliteTodasLicencasValidas(3000),
                TestFixtures.tripulacao(TestFixtures.militar(600), TestFixtures.militar(600),
                        TestFixtures.militar(600), TestFixtures.militar(600)),
                0.22, BigDecimal.valueOf(3.46));

        assertFalse(tanque.tripulacaoValida());
    }

    @Test
    void deveSerInvalidoQuandoALicencaDoPilotoEstiverVencidaMesmoComTresTripulantes() {
        Tanque tanque = new Tanque(TestFixtures.eliteTodasLicencasVencidas(3000),
                TestFixtures.tripulacao(TestFixtures.militar(600), TestFixtures.militar(600),
                        TestFixtures.militar(600)),
                0.22, BigDecimal.valueOf(3.46));

        assertFalse(tanque.tripulacaoValida());
    }

    @Test
    void deveAceitarPilotoEspecialistaTerrestreComLicencaDeTanqueEmDia() {
        Tanque tanque = new Tanque(TestFixtures.especialistaTerrestreValido(6500),
                TestFixtures.tripulacao(TestFixtures.militar(600), TestFixtures.militar(600),
                        TestFixtures.militar(600)),
                0.22, BigDecimal.valueOf(3.46));

        assertTrue(tanque.tripulacaoValida());
    }

    @Test
    void deveCalcularOGastoComCombustivelCorretamente() {
        Tanque tanque = new Tanque(TestFixtures.eliteTodasLicencasValidas(3000),
                TestFixtures.tripulacao(TestFixtures.militar(600), TestFixtures.militar(600),
                        TestFixtures.militar(600)),
                0.22, BigDecimal.valueOf(3.46));

        // Importante: calcular em duas etapas (litros, depois multiplicar pelo preço),
        // exatamente como a implementação faz, para evitar diferenças de arredondamento
        // de ponto flutuante de uma expressão única (distancia / kmL * preco).
        BigDecimal litros = BigDecimal.valueOf(1137 / 0.22);
        BigDecimal esperado = litros.multiply(BigDecimal.valueOf(3.46));
        assertEquals(0, esperado.compareTo(tanque.getGastoCombustivel(1137)));
    }
}
