package banco;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/** Conta com cheque especial, tarifa mensal e juros quando fica negativa. */
public final class ContaCorrente extends Conta {

    public static final BigDecimal TARIFA_MENSAL = new BigDecimal("19.90");
    public static final BigDecimal JUROS_CHEQUE_ESPECIAL = new BigDecimal("0.08");   // 8% ao mês

    private final BigDecimal limiteChequeEspecial;

    public ContaCorrente(String numero, Cliente titular, BigDecimal limiteChequeEspecial) {
        super(numero, titular);
        if (limiteChequeEspecial.signum() < 0) throw new ValorInvalidoException("Limite não pode ser negativo");
        this.limiteChequeEspecial = Dinheiro.arredondar(limiteChequeEspecial);
    }

    @Override
    protected BigDecimal limite() {
        return limiteChequeEspecial;
    }

    @Override
    public List<Transacao> fecharMes(LocalDateTime quando) {
        var geradas = new ArrayList<Transacao>();
        if (saldo().signum() < 0) {
            var juros = saldo().abs().multiply(JUROS_CHEQUE_ESPECIAL).setScale(2, RoundingMode.HALF_EVEN);
            geradas.add(registrar(TipoTransacao.JUROS, juros.negate(), "Juros do cheque especial", quando));
        }
        // A tarifa é cobrada mesmo que passe do limite: é o banco cobrando, não um saque
        geradas.add(registrar(TipoTransacao.TARIFA, TARIFA_MENSAL.negate(), "Tarifa mensal", quando));
        return geradas;
    }

    @Override
    public String tipo() {
        return "Conta corrente";
    }

    public BigDecimal limiteChequeEspecial() {
        return limiteChequeEspecial;
    }
}
