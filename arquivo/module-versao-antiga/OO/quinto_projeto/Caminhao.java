import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Truck: can only be piloted by someone who knows how to pilot trucks
 * (Elite, EspecialistaTerrestre, or PilotoCaminhao).
 * Crew rule: between 5 and 30 people in the crew.
 */
public class Caminhao extends Veiculo {

    private static final int TRIPULACAO_MINIMA = 5;
    private static final int TRIPULACAO_MAXIMA = 30;

    public <T extends Militar & PodePilotarCaminhao> Caminhao(T piloto, List<Militar> tripulacao,
                                                                double quilometragemPorLitro, BigDecimal precoPorLitro) {
        super(piloto, tripulacao, quilometragemPorLitro, precoPorLitro);
    }

    @Override
    public boolean tripulacaoValida() {
        LocalDate licenca = ((PodePilotarCaminhao) piloto).getLicencaCaminhao();
        boolean licencaValida = licenca != null && licenca.isAfter(LocalDate.now());
        boolean tamanhoValido = tripulacao.size() >= TRIPULACAO_MINIMA && tripulacao.size() <= TRIPULACAO_MAXIMA;
        return licencaValida && tamanhoValido;
    }
}
