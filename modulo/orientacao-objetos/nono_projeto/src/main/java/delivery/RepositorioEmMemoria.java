package delivery;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/** Guarda os pedidos num mapa seguro para várias threads. */
public class RepositorioEmMemoria implements RepositorioPedidos {

    private final Map<Long, Pedido> pedidos = new ConcurrentHashMap<>();
    private final AtomicLong sequencia = new AtomicLong();   // gera ids sem repetir, mesmo com várias threads

    @Override
    public long proximoId() {
        return sequencia.incrementAndGet();
    }

    @Override
    public void salvar(Pedido pedido) {
        pedidos.put(pedido.id(), pedido);
    }

    @Override
    public Optional<Pedido> buscar(long id) {
        return Optional.ofNullable(pedidos.get(id));
    }

    @Override
    public List<Pedido> todos() {
        return pedidos.values().stream().sorted(Comparator.comparingLong(Pedido::id)).toList();
    }
}
