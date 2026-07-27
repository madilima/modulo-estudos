import java.math.BigDecimal;

/**
 * RN16 and RN17: the forward has the number of goals scored in the year, and their
 * purchase value receives a 1% increase per goal over the standard
 * calculation value (RN06).
 *
 * RN18: over the value already calculated with the increases, there is a 25% discount,
 * but only for athletes over 30 years old.
 *
 * RN19: the forward is only interested in changing clubs when the offering
 * club's historical reputation is higher than their own.
 */
public class Atacante extends Jogador {

    private final int golsFeitosNoAno;

    public Atacante(String nome, int idade, Clube clubeAtual, int reputacaoHistorica,
                    ApetiteFinanceiro apetiteFinanceiro, BigDecimal preco, int golsFeitosNoAno) {
        super(nome, idade, clubeAtual, reputacaoHistorica, apetiteFinanceiro, preco);
        this.golsFeitosNoAno = golsFeitosNoAno;
    }

    public int getGolsFeitosNoAno() {
        return golsFeitosNoAno;
    }

    @Override
    public BigDecimal calcularValorCompra() {
        BigDecimal valorPadrao = super.calcularValorCompra();
        BigDecimal percentualAcrescimo = BigDecimal.valueOf(0.01 * golsFeitosNoAno);
        BigDecimal valorComAcrescimo = valorPadrao.add(valorPadrao.multiply(percentualAcrescimo));

        if (idade > 30) {
            return valorComAcrescimo.subtract(valorComAcrescimo.multiply(BigDecimal.valueOf(0.25)));
        }
        return valorComAcrescimo;
    }

    @Override
    public boolean possuiInteresse(Clube clube) {
        return clube.getReputacaoHistorica() > reputacaoHistorica;
    }
}
