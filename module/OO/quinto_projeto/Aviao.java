import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Airplane: can only be piloted by someone who knows how to pilot airplanes
 * (Elite, EspecialistaDoAr, or PilotoAviao).
 * Crew rule: at most 1 person in the crew.
 */
public class Aviao extends Veiculo {

    public <T extends Militar & PodePilotarAviao> Aviao(T piloto, List<Militar> tripulacao,
                                                          double quilometragemPorLitro, BigDecimal precoPorLitro) {
        super(piloto, tripulacao, quilometragemPorLitro, precoPorLitro);
    }

    @Override
    public boolean tripulacaoValida() {
        LocalDate licenca = ((PodePilotarAviao) piloto).getLicencaAviao();
        boolean licencaValida = licenca != null && licenca.isAfter(LocalDate.now());
        boolean tamanhoValido = tripulacao.size() <= 1;
        return licencaValida && tamanhoValido;
    }
}
