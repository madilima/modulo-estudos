
import java.math.BigDecimal;

/**
 * RN10: the calculation of the defender's purchase value has a 20% discount
 * over the standard calculation value (RN06), but only for athletes over
 * 30 years old.
 */
public class Zagueiro extends Jogador {

    public Zagueiro(String nome, int idade, Clube clubeAtual, int reputacaoHistorica,
                    ApetiteFinanceiro apetiteFinanceiro, BigDecimal preco) {
        super(nome, idade, clubeAtual, reputacaoHistorica, apetiteFinanceiro, preco);
    }

    @Override
    public BigDecimal calcularValorCompra() {
        BigDecimal valorPadrao = super.calcularValorCompra();
        if (idade > 30) {
            return valorPadrao.subtract(valorPadrao.multiply(BigDecimal.valueOf(0.20)));
        }
        return valorPadrao;
    }
}
