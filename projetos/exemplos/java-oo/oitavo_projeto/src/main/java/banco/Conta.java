package banco;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;

/**
 * Uma conta bancária. "sealed": só ContaCorrente e ContaPoupanca podem herdar dela,
 * e o compilador sabe disso (útil no switch com padrões).
 *
 * O saldo é ENCAPSULADO: não existe setSaldo. Ele só muda registrando uma transação,
 * então o extrato e o saldo nunca ficam diferentes.
 */
public abstract sealed class Conta permits ContaCorrente, ContaPoupanca {

    private final String numero;
    private final Cliente titular;
    private BigDecimal saldo = Dinheiro.ZERO;
    private final List<Transacao> transacoes = new ArrayList<>();

    protected Conta(String numero, Cliente titular) {
        this.numero = numero;
        this.titular = titular;
    }

    // ---------- O que cada tipo de conta define do seu jeito (polimorfismo) ----------

    /** Quanto a conta pode ficar negativa (cheque especial). */
    protected abstract BigDecimal limite();

    /** Tarifas, juros ou rendimento do mês. Devolve as transações geradas. */
    public abstract List<Transacao> fecharMes(LocalDateTime quando);

    public abstract String tipo();

    // ---------- Operações ----------

    public void depositar(BigDecimal valor, LocalDateTime quando) {
        exigirPositivo(valor);
        registrar(TipoTransacao.DEPOSITO, valor, "Depósito", quando);
    }

    public void sacar(BigDecimal valor, LocalDateTime quando) {
        exigirDisponivel(valor);
        registrar(TipoTransacao.SAQUE, valor.negate(), "Saque", quando);
    }

    public BigDecimal disponivelParaSaque() {
        return saldo.add(limite());
    }

    // ---------- Visível só dentro do pacote "banco" (sem modificador = package-private) ----------

    void exigirDisponivel(BigDecimal valor) {
        exigirPositivo(valor);
        if (valor.compareTo(disponivelParaSaque()) > 0) {
            throw new SaldoInsuficienteException(numero, valor, disponivelParaSaque());
        }
    }

    /** O ÚNICO lugar que altera o saldo. */
    Transacao registrar(TipoTransacao tipo, BigDecimal valorComSinal, String descricao, LocalDateTime quando) {
        saldo = Dinheiro.arredondar(saldo.add(valorComSinal));
        var transacao = new Transacao(quando, tipo, Dinheiro.arredondar(valorComSinal), descricao, saldo);
        transacoes.add(transacao);
        return transacao;
    }

    /** Usado ao carregar do arquivo: recoloca uma transação que já aconteceu. */
    void restaurar(Transacao transacao) {
        transacoes.add(transacao);
        saldo = transacao.saldoApos();
    }

    private static void exigirPositivo(BigDecimal valor) {
        if (!Dinheiro.positivo(valor)) throw new ValorInvalidoException("O valor precisa ser maior que zero");
    }

    // ---------- Consultas ----------

    public String numero() {
        return numero;
    }

    public Cliente titular() {
        return titular;
    }

    public BigDecimal saldo() {
        return saldo;
    }

    /** Cópia somente leitura: quem recebe não consegue alterar o extrato. */
    public List<Transacao> extrato() {
        return List.copyOf(transacoes);
    }

    public List<Transacao> extrato(YearMonth mes) {
        return transacoes.stream()
                .filter(t -> YearMonth.from(t.dataHora()).equals(mes))
                .toList();
    }

    @Override
    public String toString() {
        return tipo() + " " + numero + " de " + titular.nome() + ": " + Dinheiro.formatar(saldo);
    }
}
