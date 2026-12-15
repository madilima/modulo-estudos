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
        // Pequenas diferenças de arredondamento são esperadas; ajuste este valor
        // caso o cálculo de ponto flutuante do seu ambiente gere um resultado
        // ligeiramente diferente.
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
        // Calculamos em duas etapas (litros, depois multiplicar pelo preço), na mesma
        // ordem que a implementação usa, para evitar diferenças de arredondamento de
        // ponto flutuante entre uma expressão única e o cálculo feito passo a passo.
        BigDecimal gastoAviao = BigDecimal.valueOf(1137 / 0.14).multiply(BigDecimal.valueOf(10));
        BigDecimal gastoTanque = BigDecimal.valueOf(1137 / 0.22).multiply(BigDecimal.valueOf(3.46));
        BigDecimal esperado = gastoAviao.add(gastoTanque);
        assertEquals(0, esperado.compareTo(custoCombustivel));
    }

    @Test
    void deveCalcularOCustoTotalComSalariosCorretamente() {
        // Arrange
        List<Veiculo> veiculos = new ArrayList<>();
        veiculos.add(criarAviao()); // piloto 7000 + tripulante 2500 = 9500
        veiculos.add(criarTanque()); // piloto 3000 + tripulantes 2500+600+600 = 6700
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

        // O custo com combustível não deve mudar com a duração da missão.
        assertEquals(0, umMes.getCustoTotalComCombustivel().compareTo(seisMeses.getCustoTotalComCombustivel()));

        // O custo com salários deve ser exatamente 6x maior para 6 meses.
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
        veiculos.add(criarAviao()); // avião com licença vencida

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
