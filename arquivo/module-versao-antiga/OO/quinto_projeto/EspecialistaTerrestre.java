import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Ground Specialist: capable of piloting any ground vehicle (truck or tank).
 */
public class EspecialistaTerrestre extends Militar implements PodePilotarCaminhao, PodePilotarTanque {

    private final LocalDate licencaCaminhao;
    private final LocalDate licencaTanque;

    public EspecialistaTerrestre(BigDecimal salario, LocalDate licencaCaminhao, LocalDate licencaTanque) {
        super(salario);
        this.licencaCaminhao = licencaCaminhao;
        this.licencaTanque = licencaTanque;
    }

    @Override
    public LocalDate getLicencaCaminhao() {
        return licencaCaminhao;
    }

    @Override
    public LocalDate getLicencaTanque() {
        return licencaTanque;
    }
}
