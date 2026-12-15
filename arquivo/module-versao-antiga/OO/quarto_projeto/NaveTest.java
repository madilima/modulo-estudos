import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class NaveTest {

    @Test
    void deveFicarADerivaQuandoFaltarCombustivelParaIrAteUmPlaneta() {
        // Arrange
        int posicaoEsperada = 3;
        int combustivelEsperado = 1;
        Nave milleniumFalcon = new Nave(10);
        Planeta tatooine = new Planeta(4, new ArrayList<>());

        // Act
        List<Recurso> recursos = milleniumFalcon.explorar(tatooine);
        int posicaoResultante = milleniumFalcon.getPosicao();
        int combustivelFinal = milleniumFalcon.getQuantidadeDeCombustivel();

        // Assert
        assertTrue(recursos.isEmpty());
        assertEquals(combustivelEsperado, combustivelFinal);
        assertEquals(posicaoEsperada, posicaoResultante);
    }

    @Test
    void deveExplorarUmPlanetaEVoltarParaPosicaoInicial() {
        // Arrange
        // [N _ _ _ _ P] -> outbound: 5 * 3 = 15L, return: 5 * 3 = 15L, total 30L
        Nave nave = new Nave(30);
        List<Recurso> recursosDoPlaneta = new ArrayList<>();
        recursosDoPlaneta.add(Recurso.AGUA);
        recursosDoPlaneta.add(Recurso.SILICIO);
        Planeta planeta = new Planeta(5, recursosDoPlaneta);

        // Act
        List<Recurso> recursosColetados = nave.explorar(planeta);

        // Assert
        assertEquals(2, recursosColetados.size());
        assertTrue(recursosColetados.contains(Recurso.AGUA));
        assertTrue(recursosColetados.contains(Recurso.SILICIO));
        assertEquals(0, nave.getPosicao());
        assertEquals(0, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void deveExplorarVariosPlanetasEmOrdemDePosicaoEVoltarParaPosicaoInicial() {
        // Arrange
        // [N _ _ P1 _ _ P2] -> to P1: 9L, P1 to P2: 9L, return P2 to 0: 18L, total 36L
        Nave nave = new Nave(36);
        List<Recurso> recursosP1 = new ArrayList<>();
        recursosP1.add(Recurso.FERRO);
        Planeta p1 = new Planeta(3, recursosP1);

        List<Recurso> recursosP2 = new ArrayList<>();
        recursosP2.add(Recurso.OURO);
        Planeta p2 = new Planeta(6, recursosP2);

        List<Planeta> planetas = new ArrayList<>();
        planetas.add(p2);
        planetas.add(p1);

        // Act
        List<Recurso> recursosColetados = nave.explorar(planetas);

        // Assert
        assertEquals(2, recursosColetados.size());
        assertEquals(0, nave.getPosicao());
        assertEquals(0, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void deveFicarADerivaNoMeioDoCaminhoQuandoFaltarCombustivelParaOSegundoPlaneta() {
        // Arrange
        // [N _ _ P1 _ _ P2]: reaches P1 (9L), 5L left, not enough to reach P2 (would need 9L)
        // with 5L it can move 1 position (3L), ending at 4, with 2L left
        Nave nave = new Nave(14);
        Planeta p1 = new Planeta(3, new ArrayList<>(List.of(Recurso.FERRO)));
        Planeta p2 = new Planeta(6, new ArrayList<>(List.of(Recurso.OURO)));

        List<Planeta> planetas = new ArrayList<>();
        planetas.add(p1);
        planetas.add(p2);

        // Act
        List<Recurso> recursosColetados = nave.explorar(planetas);

        // Assert
        assertEquals(1, recursosColetados.size());
        assertTrue(recursosColetados.contains(Recurso.FERRO));
        assertEquals(4, nave.getPosicao());
        assertEquals(2, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void prioridadeDeveAlterarQuantidadeDeCombustivelRestanteAoFinalDaExploracao() {
        // Arrange
        // Three planets at positions 2, 5, and 10. The resource values are distributed
        // so that the exploration order by VALOR_TOTAL is not the same as the
        // spatial order, forcing the ship to "zig-zag" between them (backtracking),
        // which consumes more fuel than the direct route used by the POSICAO priority.
        Planeta perto = new Planeta(2, new ArrayList<>(List.of(Recurso.OURO)));      // value 120
        Planeta medio = new Planeta(5, new ArrayList<>(List.of(Recurso.FERRO)));     // value 30
        Planeta longe = new Planeta(10, new ArrayList<>(List.of(Recurso.OXIGENIO))); // value 300

        List<Planeta> planetas = new ArrayList<>();
        planetas.add(perto);
        planetas.add(medio);
        planetas.add(longe);

        // Enough fuel for BOTH ships to complete the entire exploration
        // and return to the starting position, isolating the effect of the priority on the route.
        int combustivel = 90;
        Nave navePorPosicao = new Nave(combustivel, Prioridade.POSICAO);
        Nave navePorValorTotal = new Nave(combustivel, Prioridade.VALOR_TOTAL);

        // Act
        // By POSICAO: route 0 -> 2 -> 5 -> 10 -> 0 = 2+3+5+10 = 20 positions = 60L
        navePorPosicao.explorar(planetas);
        // By VALOR_TOTAL: route 0 -> 10(300) -> 2(120) -> 5(30) -> 0 = 10+8+3+5 = 26 positions = 78L
        navePorValorTotal.explorar(planetas);

        // Assert
        assertEquals(30, navePorPosicao.getQuantidadeDeCombustivel());
        assertEquals(12, navePorValorTotal.getQuantidadeDeCombustivel());
        assertTrue(
            navePorPosicao.getQuantidadeDeCombustivel() > navePorValorTotal.getQuantidadeDeCombustivel(),
            "Expected that prioritizing by position would leave more fuel remaining than prioritizing by total value"
        );
    }

    @Test
    void deveIniciarComPosicaoZeroEComCombustivelInformado() {
        // Arrange & Act
        Nave nave = new Nave(50);

        // Assert
        assertEquals(0, nave.getPosicao());
        assertEquals(50, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void deveRetornarListaVaziaEManterEstadoQuandoNaoHouverPlanetasParaExplorar() {
        // Arrange
        Nave nave = new Nave(20);

        // Act
        List<Recurso> recursos = nave.explorar(new ArrayList<Planeta>());

        // Assert
        assertTrue(recursos.isEmpty());
        assertEquals(0, nave.getPosicao());
        assertEquals(20, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void deveColetarRecursosSemGastarCombustivelQuandoPlanetaEstaNaPosicaoAtual() {
        // Arrange
        Nave nave = new Nave(9);
        Planeta planetaNaOrigem = new Planeta(0, new ArrayList<>(List.of(Recurso.AGUA)));

        // Act
        List<Recurso> recursos = nave.explorar(planetaNaOrigem);

        // Assert
        assertEquals(1, recursos.size());
        assertTrue(recursos.contains(Recurso.AGUA));
        assertEquals(0, nave.getPosicao());
        assertEquals(9, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void deveFicarADerivaNaViagemDeVoltaQuandoFaltarCombustivelParaRetornar() {
        // Arrange
        // outbound: distance 5 * 3L = 15L (3L left); return would need 15L,
        // but with 3L the ship can only move 1 position back (3L)
        Nave nave = new Nave(18);
        Planeta planeta = new Planeta(5, new ArrayList<>(List.of(Recurso.FERRO)));

        // Act
        List<Recurso> recursos = nave.explorar(planeta);

        // Assert
        assertEquals(1, recursos.size());
        assertTrue(recursos.contains(Recurso.FERRO));
        assertEquals(4, nave.getPosicao());
        assertEquals(0, nave.getQuantidadeDeCombustivel());
    }

    @Test
    void deveUsarPrioridadePosicaoPorPadraoQuandoConstruidaComUmParametro() {
        // Arrange
        Planeta planeta = new Planeta(3, new ArrayList<>(List.of(Recurso.FERRO)));
        Nave navePadrao = new Nave(20);
        Nave naveExplicita = new Nave(20, Prioridade.POSICAO);

        // Act
        navePadrao.explorar(planeta);
        naveExplicita.explorar(planeta);

        // Assert
        assertEquals(naveExplicita.getPosicao(), navePadrao.getPosicao());
        assertEquals(naveExplicita.getQuantidadeDeCombustivel(), navePadrao.getQuantidadeDeCombustivel());
    }

    @Test
    void deveOrdenarPlanetasPorValorPorPesoQuandoPrioridadeForValorPorPeso() {
        // Arrange
        Planeta perto = new Planeta(2, new ArrayList<>(List.of(Recurso.SILICIO)));   // valuePerWeight = 60/16 = 3
        Planeta medio = new Planeta(5, new ArrayList<>(List.of(Recurso.FERRO)));     // valuePerWeight = 30/32 = 0
        Planeta longe = new Planeta(10, new ArrayList<>(List.of(Recurso.OXIGENIO))); // valuePerWeight = 300/2 = 150

        List<Planeta> planetas = new ArrayList<>();
        planetas.add(perto);
        planetas.add(medio);
        planetas.add(longe);

        Nave nave = new Nave(90, Prioridade.VALOR_POR_PESO);

        // Act
        // route: 0 -> longe(10) -> perto(2) -> medio(5) -> 0 = 10+8+3+5 = 26 positions = 78L
        List<Recurso> recursos = nave.explorar(planetas);

        // Assert
        assertEquals(3, recursos.size());
        assertEquals(0, nave.getPosicao());
        assertEquals(12, nave.getQuantidadeDeCombustivel());
    }
}
