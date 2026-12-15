import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Airplane Pilot: only knows how to pilot airplanes.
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
