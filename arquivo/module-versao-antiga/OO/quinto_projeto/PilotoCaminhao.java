import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Truck Pilot: only knows how to pilot trucks.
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
