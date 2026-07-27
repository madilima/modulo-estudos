
import java.math.BigDecimal;

/**
 * RN08 e RN09: o goleiro possui a quantidade de penaltis defendidos no ano,
 * e seu valor de compra recebe um acrescimo de 4% para cada penalti
 * defendido sobre o valor do calculo padrao (RN06).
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
