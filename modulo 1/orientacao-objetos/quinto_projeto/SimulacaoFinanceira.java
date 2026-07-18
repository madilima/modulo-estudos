import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

/**
 * Representa a simulação financeira de uma missão militar.
 */
public class SimulacaoFinanceira {

    private final double distanciaViagem;
    private final List<Veiculo> veiculos;
    private final int duracaoMissaoEmMeses;

    public SimulacaoFinanceira(double distanciaViagem, List<Veiculo> veiculos, int duracaoMissaoEmMeses) {
        this.distanciaViagem = distanciaViagem;
        this.veiculos = veiculos;
        this.duracaoMissaoEmMeses = duracaoMissaoEmMeses;
    }

    /**
     * Custo total da missão:
     * (somatório do salário de todos os pilotos e tripulantes * duração da missão)
     * + gasto total com combustível de todos os veículos
     */
    public BigDecimal getCustoTotalMissao() {
        BigDecimal custoComSalarios = getCustoTotalComSalarios();
        BigDecimal custoComCombustivel = getCustoTotalComCombustivel();
        return custoComSalarios.add(custoComCombustivel).setScale(2, RoundingMode.HALF_UP);
    }

    /**
     * Somatório do salário de todos os pilotos e tripulantes de todos os veículos,
     * multiplicado pela duração da missão (em meses).
     */
    public BigDecimal getCustoTotalComSalarios() {
        BigDecimal somaSalarios = BigDecimal.ZERO;
        for (Veiculo veiculo : veiculos) {
            for (Militar militar : veiculo.getIntegrantes()) {
                somaSalarios = somaSalarios.add(militar.getSalario());
            }
        }
        return somaSalarios.multiply(BigDecimal.valueOf(duracaoMissaoEmMeses));
    }

    /**
     * Gasto total com combustível de todos os veículos da missão.
     */
    public BigDecimal getCustoTotalComCombustivel() {
        BigDecimal somaCombustivel = BigDecimal.ZERO;
        for (Veiculo veiculo : veiculos) {
            somaCombustivel = somaCombustivel.add(veiculo.getGastoCombustivel(distanciaViagem));
        }
        return somaCombustivel;
    }

    /**
     * Retorna verdadeiro se a tripulação de todos os veículos que compõem a missão
     * estiverem válidas.
     */
    public boolean todasTripulacoesValidas() {
        for (Veiculo veiculo : veiculos) {
            if (!veiculo.tripulacaoValida()) {
                return false;
            }
        }
        return true;
    }
}
