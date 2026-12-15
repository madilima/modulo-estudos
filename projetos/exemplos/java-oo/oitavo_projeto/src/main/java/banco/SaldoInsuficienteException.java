package banco;

import java.math.BigDecimal;

public class SaldoInsuficienteException extends OperacaoBancariaException {

    private final BigDecimal disponivel;

    public SaldoInsuficienteException(String conta, BigDecimal pedido, BigDecimal disponivel) {
        super("Saldo insuficiente na conta " + conta + ": pedido " + Dinheiro.formatar(pedido)
                + ", disponível " + Dinheiro.formatar(disponivel));
        this.disponivel = disponivel;
    }

    public BigDecimal disponivel() {
        return disponivel;
    }
}
