import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Avião: só pode ser pilotado por quem sabe pilotar aviões
 * (Elite, EspecialistaDoAr ou PilotoAviao).
 * Regra de tripulação: no máximo 1 pessoa na tripulação.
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
