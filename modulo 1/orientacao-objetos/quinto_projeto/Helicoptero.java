import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Helicóptero: só pode ser pilotado por quem sabe pilotar helicópteros
 * (Elite, EspecialistaDoAr ou PilotoHelicoptero).
 * Regra de tripulação: no máximo 10 pessoas na tripulação.
 */
public class Helicoptero extends Veiculo {

    private static final int TRIPULACAO_MAXIMA = 10;

    public <T extends Militar & PodePilotarHelicoptero> Helicoptero(T piloto, List<Militar> tripulacao,
                                                                      double quilometragemPorLitro, BigDecimal precoPorLitro) {
        super(piloto, tripulacao, quilometragemPorLitro, precoPorLitro);
    }

    @Override
    public boolean tripulacaoValida() {
        LocalDate licenca = ((PodePilotarHelicoptero) piloto).getLicencaHelicoptero();
        boolean licencaValida = licenca != null && licenca.isAfter(LocalDate.now());
        boolean tamanhoValido = tripulacao.size() <= TRIPULACAO_MAXIMA;
        return licencaValida && tamanhoValido;
    }
}
