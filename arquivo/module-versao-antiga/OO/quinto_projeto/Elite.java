import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Elite military member: capable of piloting any vehicle (aerial or ground).
 */
public class Elite extends Militar
        implements PodePilotarAviao, PodePilotarCaminhao, PodePilotarHelicoptero, PodePilotarTanque {

    private final LocalDate licencaAviao;
    private final LocalDate licencaCaminhao;
    private final LocalDate licencaHelicoptero;
    private final LocalDate licencaTanque;

    public Elite(BigDecimal salario, LocalDate licencaAviao, LocalDate licencaCaminhao,
                 LocalDate licencaHelicoptero, LocalDate licencaTanque) {
        super(salario);
        this.licencaAviao = licencaAviao;
        this.licencaCaminhao = licencaCaminhao;
        this.licencaHelicoptero = licencaHelicoptero;
        this.licencaTanque = licencaTanque;
    }

    @Override
    public LocalDate getLicencaAviao() {
        return licencaAviao;
    }

    @Override
    public LocalDate getLicencaCaminhao() {
        return licencaCaminhao;
    }

    @Override
    public LocalDate getLicencaHelicoptero() {
        return licencaHelicoptero;
    }

    @Override
    public LocalDate getLicencaTanque() {
        return licencaTanque;
    }
}
