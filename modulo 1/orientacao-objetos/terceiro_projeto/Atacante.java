import java.math.BigDecimal;

/**
 * RN16 e RN17: o atacante possui a quantidade de gols feitos no ano, e seu
 * valor de compra recebe um acrescimo de 1% por gol sobre o valor do
 * calculo padrao (RN06).
 *
 * RN18: sobre o valor ja calculado com os acrescimos, ha um desconto de 25%,
 * mas apenas para atletas com mais de 30 anos.
 *
 * RN19: o atacante so tem interesse em mudar de clube quando a reputacao
 * historica do clube ofertante e maior que a sua.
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
