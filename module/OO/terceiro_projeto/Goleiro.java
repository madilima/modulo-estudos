
import java.math.BigDecimal;

/**
 * RN08 and RN09: the goalkeeper has the number of penalties saved in the year,
 * and their purchase value receives a 4% increase for each penalty
 * saved over the standard calculation value (RN06).
 */
public class Goleiro extends Jogador {

    private final int penaltisDefendidosNoAno;

    public Goleiro(String nome, int idade, Clube clubeAtual, int reputacaoHistorica,
                   ApetiteFinanceiro apetiteFinanceiro, BigDecimal preco, int penaltisDefendidosNoAno) {
        super(nome, idade, clubeAtual, reputacaoHistorica, apetiteFinanceiro, preco);
        this.penaltisDefendidosNoAno = penaltisDefendidosNoAno;
    }

    public int getPenaltisDefendidosNoAno() {
        return penaltisDefendidosNoAno;
    }

    @Override
    public BigDecimal calcularValorCompra() {
        BigDecimal valorPadrao = super.calcularValorCompra();
        BigDecimal percentualAcrescimo = BigDecimal.valueOf(0.04 * penaltisDefendidosNoAno);
        return valorPadrao.add(valorPadrao.multiply(percentualAcrescimo));
    }
}
