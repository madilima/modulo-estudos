import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Helicopter Pilot: only knows how to pilot helicopters.
 */
public class PilotoHelicoptero extends Militar implements PodePilotarHelicoptero {

    private final LocalDate licencaHelicoptero;

    public PilotoHelicoptero(BigDecimal salario, LocalDate licencaHelicoptero) {
        super(salario);
        this.licencaHelicoptero = licencaHelicoptero;
    }

    @Override
    public LocalDate getLicencaHelicoptero() {
        return licencaHelicoptero;
    }
}
