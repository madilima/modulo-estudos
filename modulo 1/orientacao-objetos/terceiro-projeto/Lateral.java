
import java.math.BigDecimal;
/**
 * RN13 e RN14: o lateral possui a quantidade de cruzamentos certeiros no ano,
 * e seu valor de compra recebe um acrescimo de 2% para cada cruzamento
 * certeiro sobre o valor do calculo padrao (RN06).
 *
 * RN15: sobre o valor ja calculado com os acrescimos da RN14, ha um desconto
 * de 30%, mas apenas para atletas com mais de 28 anos.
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
