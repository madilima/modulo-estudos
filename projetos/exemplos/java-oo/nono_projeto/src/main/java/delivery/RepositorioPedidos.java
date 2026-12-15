package delivery;

import java.util.List;
import java.util.Optional;

/**
 * Onde os pedidos ficam guardados. O Restaurante depende desta INTERFACE, e não de uma
 * implementação: hoje é memória; amanhã pode ser um banco de dados, sem mudar o Restaurante.
 */
public interface RepositorioPedidos {

    long proximoId();

    void salvar(Pedido pedido);

    Optional<Pedido> buscar(long id);

    List<Pedido> todos();
}
