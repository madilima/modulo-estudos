import java.math.BigDecimal;

/**
 * Regular military member: does not know how to pilot any type of vehicle.
 * It is the superclass of all other types of military personnel.
 */
public class Militar {

    protected BigDecimal salario;

    public Militar(BigDecimal salario) {
        this.salario = salario;
    }

    public BigDecimal getSalario() {
        return salario;
    }
}
