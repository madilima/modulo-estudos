import java.math.BigDecimal;

/**
 * Classe central da solucao, responsavel por todas as verificacoes e
 * tramites necessarios para negociar a transferencia de um jogador
 * entre clubes.
 *
 * RN24: o unico metodo publico da classe e negociar(Clube, Jogador).
 */
public class Negociacao {

    /**
     * RN20: verifica se o jogador possui interesse em jogar pelo clube ofertante.
     * RN21: verifica se o clube tem como pagar o valor de compra do jogador.
     * RN22: se ambas as verificacoes forem positivas, efetiva a transferencia.
     * RN23: apos a transferencia, o saldo em caixa do clube e atualizado.
     * RN25: retorna true se a transferencia foi realizada, false caso contrario.
     */
    public boolean negociar(Clube clubeInteressado, Jogador jogadorDeInteresse) {
        boolean jogadorTemInteresse = jogadorDeInteresse.possuiInteresse(clubeInteressado); // RN20

        BigDecimal valorDeCompra = jogadorDeInteresse.calcularValorCompra();
        boolean clubeTemSaldo = clubeInteressado.getSaldoDisponivel().compareTo(valorDeCompra) >= 0; // RN21

        if (jogadorTemInteresse && clubeTemSaldo) {
            jogadorDeInteresse.transferir(clubeInteressado); // RN22
            clubeInteressado.debitar(valorDeCompra); // RN23
            return true;
        }

        return false;
    }
}
