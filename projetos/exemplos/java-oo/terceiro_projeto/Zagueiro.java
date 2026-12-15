
import java.math.BigDecimal;

/**
 * RN10: o calculo do valor de compra do zagueiro tem um desconto de 20%
 * sobre o valor do calculo padrao (RN06), mas apenas para atletas com
 * mais de 30 anos.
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
