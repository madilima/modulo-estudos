import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

/**
 * Represents the financial simulation of a military mission.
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
     * Total mission cost:
     * (sum of the salary of all pilots and crew members * mission duration)
     * + total fuel expenditure of all vehicles
     */
    public BigDecimal getCustoTotalMissao() {
        BigDecimal custoComSalarios = getCustoTotalComSalarios();
        BigDecimal custoComCombustivel = getCustoTotalComCombustivel();
        return custoComSalarios.add(custoComCombustivel).setScale(2, RoundingMode.HALF_UP);
    }

    /**
     * Sum of the salary of all pilots and crew members of all vehicles,
     * multiplied by the mission duration (in months).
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
     * Total fuel expenditure of all mission vehicles.
     */
    public BigDecimal getCustoTotalComCombustivel() {
        BigDecimal somaCombustivel = BigDecimal.ZERO;
        for (Veiculo veiculo : veiculos) {
            somaCombustivel = somaCombustivel.add(veiculo.getGastoCombustivel(distanciaViagem));
        }
        return somaCombustivel;
    }

    /**
     * Returns true if the crews of all vehicles that make up the mission
     * are valid.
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
