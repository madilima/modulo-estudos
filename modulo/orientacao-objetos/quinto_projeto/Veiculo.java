import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Classe base para todos os veículos da missão.
 * Todo veículo tem um piloto, uma tripulação, um consumo (km por litro)
 * e um preço do litro do combustível.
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
     * Valida se a tripulação (piloto + tripulantes) atende às regras do veículo.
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
     * Retorna todos os ocupantes do veículo: o piloto e os tripulantes.
     */
    public List<Militar> getIntegrantes() {
        List<Militar> integrantes = new ArrayList<>();
        integrantes.add(piloto);
        integrantes.addAll(tripulacao);
        return integrantes;
    }

    /**
     * Calcula o gasto com combustível para a distância informada:
     * distancia / quilometragemPorLitro * precoPorLitro
     */
    public BigDecimal getGastoCombustivel(double distancia) {
        double litrosNecessarios = distancia / quilometragemPorLitro;
        return BigDecimal.valueOf(litrosNecessarios).multiply(precoPorLitro);
    }
}
