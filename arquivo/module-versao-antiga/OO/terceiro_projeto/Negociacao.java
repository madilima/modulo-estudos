import java.math.BigDecimal;

/**
 * Central class of the solution, responsible for all the checks and
 * procedures necessary to negotiate the transfer of a player
 * between clubs.
 *
 * RN24: the only public method of the class is negociar(Clube, Jogador).
 */
public class Negociacao {

    /**
     * RN20: checks whether the player is interested in playing for the offering club.
     * RN21: checks whether the club can afford the player's purchase value.
     * RN22: if both checks are positive, completes the transfer.
     * RN23: after the transfer, the club's cash balance is updated.
     * RN25: returns true if the transfer was completed, false otherwise.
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
