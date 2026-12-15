package delivery;

import java.math.BigDecimal;

public record ItemPedido(Prato prato, int quantidade, String observacao) {

    public ItemPedido {
        if (quantidade <= 0) throw new IllegalArgumentException("Quantidade precisa ser positiva");
        observacao = observacao == null ? "" : observacao.strip();
    }

    public ItemPedido(Prato prato, int quantidade) {   // construtor extra, sem observação
        this(prato, quantidade, "");
    }

    public BigDecimal subtotal() {
        return prato.preco().multiply(BigDecimal.valueOf(quantidade));
    }
}
