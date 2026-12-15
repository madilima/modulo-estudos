import java.math.BigDecimal;
/**
 * RN11: the calculation of the midfielder's purchase value has a 30% discount
 * over the standard calculation value (RN06), but only for athletes over
 * 30 years old.
 *
 * RN12: the midfielder is only interested in changing clubs when the offering
 * team's historical reputation is at least 2 points lower than their own.
 */
public class MeioCampo extends Jogador {

    public MeioCampo(String nome, int idade, Clube clubeAtual, int reputacaoHistorica,
                     ApetiteFinanceiro apetiteFinanceiro, BigDecimal preco) {
        super(nome, idade, clubeAtual, reputacaoHistorica, apetiteFinanceiro, preco);
    }

    @Override
    public BigDecimal calcularValorCompra() {
        BigDecimal valorPadrao = super.calcularValorCompra();
        if (idade > 30) {
            return valorPadrao.subtract(valorPadrao.multiply(BigDecimal.valueOf(0.30)));
        }
        return valorPadrao;
    }

    @Override
    public boolean possuiInteresse(Clube clube) {
        return clube.getReputacaoHistorica() <= (reputacaoHistorica - 2);
    }
}
