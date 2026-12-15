package delivery;

import java.math.BigDecimal;

/**
 * Os três tipos de cupom. "sealed" + records: o compilador conhece todos os tipos,
 * e o switch que calcula o desconto (em Pedido) não precisa de "default".
 */
public sealed interface Cupom {

    String codigo();

    /** Valor mínimo do pedido (sem o frete) para o cupom valer. */
    BigDecimal pedidoMinimo();

    record Percentual(String codigo, int percentual, BigDecimal pedidoMinimo) implements Cupom {
        public Percentual {
            if (percentual <= 0 || percentual > 100) throw new IllegalArgumentException("Percentual inválido");
        }
    }

    record ValorFixo(String codigo, BigDecimal valor, BigDecimal pedidoMinimo) implements Cupom {
    }

    record FreteGratis(String codigo, BigDecimal pedidoMinimo) implements Cupom {
    }
}
