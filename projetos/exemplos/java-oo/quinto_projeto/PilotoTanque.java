import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Piloto de Tanque: só sabe pilotar tanques.
 */
public class PilotoTanque extends Militar implements PodePilotarTanque {

    private final LocalDate licencaTanque;

    public PilotoTanque(BigDecimal salario, LocalDate licencaTanque) {
        super(salario);
        this.licencaTanque = licencaTanque;
    }

    @Override
    public LocalDate getLicencaTanque() {
        return licencaTanque;
    }
}
