import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Base class for all mission vehicles.
 * Every vehicle has a pilot, a crew, a consumption rate (km per liter),
 * and a fuel price per liter.
 */
public abstract class Veiculo {

    protected Militar piloto;
    protected List<Militar> tripulacao;
    protected double quilometragemPorLitro;
    protected BigDecimal precoPorLitro;

    protected Veiculo(Militar piloto, List<Militar> tripulacao, double quilometragemPorLitro,
                       BigDecimal precoPorLitro) {
        this.piloto = piloto;
        this.tripulacao = tripulacao;
        this.quilometragemPorLitro = quilometragemPorLitro;
        this.precoPorLitro = precoPorLitro;
    }

    /**
     * Validates whether the crew (pilot + crew members) meets the vehicle's rules.
     */
    public abstract boolean tripulacaoValida();

    public Militar getPiloto() {
        return piloto;
    }

    public List<Militar> getTripulacao() {
        return tripulacao;
    }

    public double getQuilometragemPorLitro() {
        return quilometragemPorLitro;
    }

    public BigDecimal getPrecoPorLitro() {
        return precoPorLitro;
    }

    /**
     * Returns all occupants of the vehicle: the pilot and the crew members.
     */
    public List<Militar> getIntegrantes() {
        List<Militar> integrantes = new ArrayList<>();
        integrantes.add(piloto);
        integrantes.addAll(tripulacao);
        return integrantes;
    }

    /**
     * Calculates the fuel expenditure for the given distance:
     * distance / quilometragemPorLitro * precoPorLitro
     */
    public BigDecimal getGastoCombustivel(double distancia) {
        double litrosNecessarios = distancia / quilometragemPorLitro;
        return BigDecimal.valueOf(litrosNecessarios).multiply(precoPorLitro);
    }
}
