import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Piloto de Avião: só sabe pilotar aviões.
 */
public class PilotoAviao extends Militar implements PodePilotarAviao {

    private final LocalDate licencaAviao;

    public PilotoAviao(BigDecimal salario, LocalDate licencaAviao) {
        super(salario);
        this.licencaAviao = licencaAviao;
    }

    @Override
    public LocalDate getLicencaAviao() {
        return licencaAviao;
    }
}
