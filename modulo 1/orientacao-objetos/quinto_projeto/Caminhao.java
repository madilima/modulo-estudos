import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Caminhão: só pode ser pilotado por quem sabe pilotar caminhões
 * (Elite, EspecialistaTerrestre ou PilotoCaminhao).
 * Regra de tripulação: entre 5 e 30 pessoas na tripulação.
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
