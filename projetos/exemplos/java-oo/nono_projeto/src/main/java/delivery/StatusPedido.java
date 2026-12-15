package delivery;

import java.util.Set;

/**
 * Os estados de um pedido e para onde cada um pode ir (uma "máquina de estados").
 *
 *   RECEBIDO -> EM_PREPARO -> SAIU_PARA_ENTREGA -> ENTREGUE
 *       \            \
 *        +------------+--> CANCELADO
 */
public enum StatusPedido {
    RECEBIDO, EM_PREPARO, SAIU_PARA_ENTREGA, ENTREGUE, CANCELADO;

    public Set<StatusPedido> proximos() {
        return switch (this) {
            case RECEBIDO -> Set.of(EM_PREPARO, CANCELADO);
            case EM_PREPARO -> Set.of(SAIU_PARA_ENTREGA, CANCELADO);
            case SAIU_PARA_ENTREGA -> Set.of(ENTREGUE);
            case ENTREGUE, CANCELADO -> Set.of();   // estados finais
        };
    }

    public boolean podeIrPara(StatusPedido novo) {
        return proximos().contains(novo);
    }

    public boolean finalizado() {
        return proximos().isEmpty();
    }
}
