import java.math.BigDecimal;
/**
 * Represents a football club, with a name, historical reputation,
 * and available cash balance for negotiations.
 */
public class Clube {

    private final String nome;
    private final int reputacaoHistorica;
    private BigDecimal saldoDisponivel;

    public Clube(String nome, int reputacaoHistorica, BigDecimal saldoDisponivel) {
        this.nome = nome;
        this.reputacaoHistorica = reputacaoHistorica;
        this.saldoDisponivel = saldoDisponivel;
    }

    public String getNome() {
        return nome;
    }

    public int getReputacaoHistorica() {
        return reputacaoHistorica;
    }

    public BigDecimal getSaldoDisponivel() {
        return saldoDisponivel;
    }

    /**
     * RN23: after a completed transfer, the club's available cash balance
     * must be updated (debited by the amount paid).
     */
    public void debitar(BigDecimal valor) {
        this.saldoDisponivel = this.saldoDisponivel.subtract(valor);
    }
}
