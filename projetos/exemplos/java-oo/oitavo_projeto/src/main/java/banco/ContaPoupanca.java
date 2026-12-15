package banco;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

/** Poupança: não fica negativa e rende todo mês. */
public final class ContaPoupanca extends Conta {

    private final BigDecimal taxaMensal;

    public ContaPoupanca(String numero, Cliente titular, BigDecimal taxaMensal) {
        super(numero, titular);
        this.taxaMensal = taxaMensal;
    }

    @Override
    protected BigDecimal limite() {
        return Dinheiro.ZERO;   // sem cheque especial
    }

    @Override
    public List<Transacao> fecharMes(LocalDateTime quando) {
        var rendimento = saldo().multiply(taxaMensal).setScale(2, RoundingMode.HALF_EVEN);
        if (rendimento.signum() <= 0) return List.of();
        return List.of(registrar(TipoTransacao.RENDIMENTO, rendimento, "Rendimento do mês", quando));
    }

    @Override
    public String tipo() {
        return "Poupança";
    }

    public BigDecimal taxaMensal() {
        return taxaMensal;
    }
}
