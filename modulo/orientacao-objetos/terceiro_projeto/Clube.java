import java.math.BigDecimal;
/**
 * Representa um clube de futebol, com nome, reputacao historica
 * e saldo disponivel em caixa para negociacoes.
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
     * RN23: apos uma transferencia efetivada, o saldo disponivel em caixa
     * do clube deve ser atualizado (debitado do valor pago).
     */
    public void debitar(BigDecimal valor) {
        this.saldoDisponivel = this.saldoDisponivel.subtract(valor);
    }
}
