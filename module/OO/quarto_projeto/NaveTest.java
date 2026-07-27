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
        // [N _ _ _ _ P] -> ida: 5 * 3 = 15L, volta: 5 * 3 = 15L, total 30L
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
        // [N _ _ P1 _ _ P2] -> ida a P1: 9L, P1 a P2: 9L, volta P2 a 0: 18L, total 36L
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
        // [N _ _ P1 _ _ P2]: chega em P1 (9L), sobram 5L, não dá pra ir até P2 (precisaria de 9L)
        // com 5L consegue andar 1 posição (3L), ficando em 4, sobrando 2L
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
        // Três planetas nas posições 2, 5 e 10. Os valores dos recursos são distribuídos
        // de forma que a ordem de exploração por VALOR_TOTAL não seja a mesma ordem
        // espacial, forçando a nave a "zigue-zaguear" entre eles (backtracking),
        // o que consome mais combustível do que a rota direta usada pela prioridade POSICAO.
        Planeta perto = new Planeta(2, new ArrayList<>(List.of(Recurso.OURO)));      // valor 120
        Planeta medio = new Planeta(5, new ArrayList<>(List.of(Recurso.FERRO)));     // valor 30
        Planeta longe = new Planeta(10, new ArrayList<>(List.of(Recurso.OXIGENIO))); // valor 300

        List<Planeta> planetas = new ArrayList<>();
        planetas.add(perto);
        planetas.add(medio);
        planetas.add(longe);

        // Combustível suficiente para que AMBAS as naves completem toda a exploração
        // e retornem à posição inicial, isolando o efeito da prioridade sobre a rota.
        int combustivel = 90;
        Nave navePorPosicao = new Nave(combustivel, Prioridade.POSICAO);
        Nave navePorValorTotal = new Nave(combustivel, Prioridade.VALOR_TOTAL);

        // Act
        // Por POSICAO: rota 0 -> 2 -> 5 -> 10 -> 0 = 2+3+5+10 = 20 posições = 60L
        navePorPosicao.explorar(planetas);
        // Por VALOR_TOTAL: rota 0 -> 10(300) -> 2(120) -> 5(30) -> 0 = 10+8+3+5 = 26 posições = 78L
        navePorValorTotal.explorar(planetas);

        // Assert
        assertEquals(30, navePorPosicao.getQuantidadeDeCombustivel());
        assertEquals(12, navePorValorTotal.getQuantidadeDeCombustivel());
        assertTrue(
            navePorPosicao.getQuantidadeDeCombustivel() > navePorValorTotal.getQuantidadeDeCombustivel(),
            "Esperava que priorizar por posição deixasse mais combustível restante do que priorizar por valor total"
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
        // ida: distância 5 * 3L = 15L (sobram 3L); volta precisaria de 15L,
        // mas com 3L a nave só consegue andar 1 posição de volta (3L)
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
        Planeta perto = new Planeta(2, new ArrayList<>(List.of(Recurso.SILICIO)));   // valorPorPeso = 60/16 = 3
        Planeta medio = new Planeta(5, new ArrayList<>(List.of(Recurso.FERRO)));     // valorPorPeso = 30/32 = 0
        Planeta longe = new Planeta(10, new ArrayList<>(List.of(Recurso.OXIGENIO))); // valorPorPeso = 300/2 = 150

        List<Planeta> planetas = new ArrayList<>();
        planetas.add(perto);
        planetas.add(medio);
        planetas.add(longe);

        Nave nave = new Nave(90, Prioridade.VALOR_POR_PESO);

        // Act
        // rota: 0 -> longe(10) -> perto(2) -> medio(5) -> 0 = 10+8+3+5 = 26 posições = 78L
        List<Recurso> recursos = nave.explorar(planetas);

        // Assert
        assertEquals(3, recursos.size());
        assertEquals(0, nave.getPosicao());
        assertEquals(12, nave.getQuantidadeDeCombustivel());
    }
}
