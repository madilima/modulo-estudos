import java.math.BigDecimal;

/**
 * Militar comum: não sabe pilotar nenhum tipo de veículo.
 * É a superclasse de todos os outros tipos de militares.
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
