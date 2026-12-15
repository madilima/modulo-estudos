import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SimulacaoFinanceiraTest {

    @Test
    void deveCalcularOCustoTotalDaMissaoCorretamente() {
        // Arrange
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarAviao());
        veiculos.add(criarTanque());
        veiculos.add(criarTanque());
        veiculos.add(criarTanque());
        veiculos.add(criarTanque());
        veiculos.add(criarTanque());
        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(1137, veiculos, 1);

        // Act
        BigDecimal custoTotal = simulacao.getCustoTotalMissao();

        // Assert
        // Small rounding differences are expected; adjust this value
        // if your environment's floating-point calculation produces a
        // slightly different result.
        assertEquals(BigDecimal.valueOf(213623.83), custoTotal);
        assertFalse(simulacao.todasTripulacoesValidas());
    }

    @Test
    void deveCalcularOCustoTotalComCombustivelCorretamente() {
        // Arrange
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarAviao());
        veiculos.add(criarTanque());
        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(1137, veiculos, 1);

        // Act
        BigDecimal custoCombustivel = simulacao.getCustoTotalComCombustivel();

        // Assert
        // We calculate in two steps (liters, then multiply by the price), in the same
        // order the implementation uses, to avoid floating-point rounding differences
        // between a single expression and the step-by-step calculation.
        BigDecimal gastoAviao = BigDecimal.valueOf(1137 / 0.14).multiply(BigDecimal.valueOf(10));
        BigDecimal gastoTanque = BigDecimal.valueOf(1137 / 0.22).multiply(BigDecimal.valueOf(3.46));
        BigDecimal esperado = gastoAviao.add(gastoTanque);
        assertEquals(0, esperado.compareTo(custoCombustivel));
    }

    @Test
    void deveCalcularOCustoTotalComSalariosCorretamente() {
        // Arrange
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarAviao()); // pilot 7000 + crew member 2500 = 9500
        veiculos.add(criarTanque()); // pilot 3000 + crew members 2500+600+600 = 6700
        int duracao = 3;
        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(1137, veiculos, duracao);

        // Act
        BigDecimal custoSalarios = simulacao.getCustoTotalComSalarios();

        // Assert
        BigDecimal esperado = BigDecimal.valueOf(9500 + 6700).multiply(BigDecimal.valueOf(duracao));
        assertEquals(0, esperado.compareTo(custoSalarios));
    }

    @Test
    void deveRetornarZeroComoCustoTotalQuandoNaoHouverVeiculos() {
        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(1000, new ArrayList<>(), 6);

        assertEquals(0, BigDecimal.ZERO.compareTo(simulacao.getCustoTotalComSalarios()));
        assertEquals(0, BigDecimal.ZERO.compareTo(simulacao.getCustoTotalComCombustivel()));
        assertEquals(BigDecimal.valueOf(0).setScale(2), simulacao.getCustoTotalMissao());
    }

    @Test
    void deveConsiderarADuracaoDaMissaoApenasNoCustoDeSalarios() {
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarTanqueValido());

        SimulacaoFinanceira umMes = new SimulacaoFinanceira(1000, veiculos, 1);
        SimulacaoFinanceira seisMeses = new SimulacaoFinanceira(1000, veiculos, 6);

        // The fuel cost must not change with the mission duration.
        assertEquals(0, umMes.getCustoTotalComCombustivel().compareTo(seisMeses.getCustoTotalComCombustivel()));

        // The salary cost must be exactly 6x higher for 6 months.
        BigDecimal salarioUmMes = umMes.getCustoTotalComSalarios();
        BigDecimal salarioSeisMeses = seisMeses.getCustoTotalComSalarios();
        assertEquals(0, salarioUmMes.multiply(BigDecimal.valueOf(6)).compareTo(salarioSeisMeses));
    }

    @Test
    void todasTripulacoesValidasDeveSerVerdadeiroQuandoTodosOsVeiculosEstiveremValidos() {
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarTanqueValido());
        veiculos.add(criarAviaoValido());

        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(500, veiculos, 1);

        assertTrue(simulacao.todasTripulacoesValidas());
    }

    @Test
    void todasTripulacoesValidasDeveSerFalsoSeApenasUmVeiculoEstiverInvalido() {
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarTanqueValido());
        veiculos.add(criarAviao()); // airplane with an expired license

        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(500, veiculos, 1);

        assertFalse(simulacao.todasTripulacoesValidas());
    }

    @Test
    void todasTripulacoesValidasDeveSerVerdadeiroQuandoNaoHouverVeiculos() {
        SimulacaoFinanceira simulacao = new SimulacaoFinanceira(500, new ArrayList<>(), 1);

        assertTrue(simulacao.todasTripulacoesValidas());
    }

    private Tanque criarTanque() {
        Elite piloto = TestFixtures.eliteTodasLicencasValidas(3000);
        List<Militar> tripulacao = new ArrayList<>();
        tripulacao.add(TestFixtures.pilotoTanqueVencido(2500));
        tripulacao.add(TestFixtures.militar(600));
        tripulacao.add(TestFixtures.militar(600));
        return new Tanque(piloto, tripulacao, 0.22, BigDecimal.valueOf(3.46));
    }

    private Tanque criarTanqueValido() {
        Elite piloto = TestFixtures.eliteTodasLicencasValidas(3000);
        List<Militar> tripulacao = new ArrayList<>();
        tripulacao.add(TestFixtures.pilotoTanqueValido(2500));
        tripulacao.add(TestFixtures.militar(600));
        tripulacao.add(TestFixtures.militar(600));
        return new Tanque(piloto, tripulacao, 0.22, BigDecimal.valueOf(3.46));
    }

    private Aviao criarAviao() {
        EspecialistaDoAr piloto = TestFixtures.especialistaDoArLicencaAviaoVencida(7000);
        List<Militar> tripulacao = new ArrayList<>();
        tripulacao.add(TestFixtures.militar(2500));
        return new Aviao(piloto, tripulacao, 0.14, BigDecimal.valueOf(10));
    }

    private Aviao criarAviaoValido() {
        EspecialistaDoAr piloto = TestFixtures.especialistaDoArValido(7000);
        List<Militar> tripulacao = new ArrayList<>();
        tripulacao.add(TestFixtures.militar(2500));
        return new Aviao(piloto, tripulacao, 0.14, BigDecimal.valueOf(10));
    }
}
