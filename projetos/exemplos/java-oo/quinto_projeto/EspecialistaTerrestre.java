import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Especialista Terrestre: capaz de pilotar qualquer veículo terrestre (caminhão ou tanque).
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
