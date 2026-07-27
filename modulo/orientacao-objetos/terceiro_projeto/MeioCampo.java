import java.math.BigDecimal;
/**
 * RN11: o calculo do valor de compra do meio-campo tem um desconto de 30%
 * sobre o valor do calculo padrao (RN06), mas apenas para atletas com
 * mais de 30 anos.
 *
 * RN12: meio-campista so tem interesse em mudar de clube quando a reputacao
 * historica do time ofertante e, no minimo, 2 pontos menor que a sua.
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
