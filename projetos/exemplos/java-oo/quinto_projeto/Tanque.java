import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Tanque: só pode ser pilotado por quem sabe pilotar tanques
 * (Elite, EspecialistaTerrestre ou PilotoTanque).
 * Regra de tripulação: exatamente 3 pessoas na tripulação.
 */
public class Tanque extends Veiculo {

    private static final int TRIPULACAO_EXATA = 3;

    public <T extends Militar & PodePilotarTanque> Tanque(T piloto, List<Militar> tripulacao,
                                                            double quilometragemPorLitro, BigDecimal precoPorLitro) {
        super(piloto, tripulacao, quilometragemPorLitro, precoPorLitro);
    }

    @Override
    public boolean tripulacaoValida() {
        LocalDate licenca = ((PodePilotarTanque) piloto).getLicencaTanque();
        boolean licencaValida = licenca != null && licenca.isAfter(LocalDate.now());
        boolean tamanhoValido = tripulacao.size() == TRIPULACAO_EXATA;
        return licencaValida && tamanhoValido;
    }
}
