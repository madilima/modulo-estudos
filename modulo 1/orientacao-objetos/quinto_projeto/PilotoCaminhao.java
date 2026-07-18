import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Piloto de Caminhão: só sabe pilotar caminhões.
 */
public class PilotoCaminhao extends Militar implements PodePilotarCaminhao {

    private final LocalDate licencaCaminhao;

    public PilotoCaminhao(BigDecimal salario, LocalDate licencaCaminhao) {
        super(salario);
        this.licencaCaminhao = licencaCaminhao;
    }

    @Override
    public LocalDate getLicencaCaminhao() {
        return licencaCaminhao;
    }
}
