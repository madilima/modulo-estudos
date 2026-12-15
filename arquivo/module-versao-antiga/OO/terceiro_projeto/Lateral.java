
import java.math.BigDecimal;
/**
 * RN13 and RN14: the full-back has the number of accurate crosses in the year,
 * and their purchase value receives a 2% increase for each accurate
 * cross over the standard calculation value (RN06).
 *
 * RN15: over the value already calculated with the RN14 increases, there is a
 * 30% discount, but only for athletes over 28 years old.
 */
public class Lateral extends Jogador {

    private final int cruzamentosCertosNoAno;

    public Lateral(String nome, int idade, Clube clubeAtual, int reputacaoHistorica,
                   ApetiteFinanceiro apetiteFinanceiro, BigDecimal preco, int cruzamentosCertosNoAno) {
        super(nome, idade, clubeAtual, reputacaoHistorica, apetiteFinanceiro, preco);
        this.cruzamentosCertosNoAno = cruzamentosCertosNoAno;
    }

    public int getCruzamentosCertosNoAno() {
        return cruzamentosCertosNoAno;
    }

    @Override
    public BigDecimal calcularValorCompra() {
        BigDecimal valorPadrao = super.calcularValorCompra();
        BigDecimal percentualAcrescimo = BigDecimal.valueOf(0.02 * cruzamentosCertosNoAno);
        BigDecimal valorComAcrescimo = valorPadrao.add(valorPadrao.multiply(percentualAcrescimo));

        if (idade > 28) {
            return valorComAcrescimo.subtract(valorComAcrescimo.multiply(BigDecimal.valueOf(0.30)));
        }
        return valorComAcrescimo;
    }
}
