import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Especialista do Ar: capaz de pilotar qualquer veículo aéreo (avião ou helicóptero).
 */
public class EspecialistaDoAr extends Militar implements PodePilotarAviao, PodePilotarHelicoptero {

    private final LocalDate licencaAviao;
    private final LocalDate licencaHelicoptero;

    public EspecialistaDoAr(BigDecimal salario, LocalDate licencaAviao, LocalDate licencaHelicoptero) {
        super(salario);
        this.licencaAviao = licencaAviao;
        this.licencaHelicoptero = licencaHelicoptero;
    }

    @Override
    public LocalDate getLicencaAviao() {
        return licencaAviao;
    }

    @Override
    public LocalDate getLicencaHelicoptero() {
        return licencaHelicoptero;
    }
}
