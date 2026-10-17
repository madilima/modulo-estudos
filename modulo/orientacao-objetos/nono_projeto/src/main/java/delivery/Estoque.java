package delivery;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Porções disponíveis de cada prato. Vários pedidos chegam AO MESMO TEMPO (threads diferentes),
 * então a reserva precisa ser atômica: ou reserva todos os itens do pedido, ou nenhum.
 */
public class Estoque {

    private final Map<String, Integer> porcoes = new ConcurrentHashMap<>();

    public void definir(String codigoPrato, int quantidade) {
        porcoes.put(codigoPrato, quantidade);
    }

    public int disponivel(String codigoPrato) {
        return porcoes.getOrDefault(codigoPrato, 0);
    }

    /**
     * Confere e reserva tudo dentro de um bloco synchronized. Sem isso, duas threads poderiam
     * ver "1 porção disponível" ao mesmo tempo e as duas venderiam a mesma porção.
     */
    public synchronized void reservar(Map<Prato, Integer> pedido) {
        for (var item : pedido.entrySet()) {
            int disponivel = disponivel(item.getKey().codigo());
            if (item.getValue() > disponivel) {
                throw new PedidoException.SemEstoque(item.getKey().nome(), item.getValue(), disponivel);
            }
        }
        pedido.forEach((prato, quantidade) -> porcoes.merge(prato.codigo(), -quantidade, Integer::sum));
    }

    public synchronized void devolver(Map<Prato, Integer> pedido) {
        pedido.forEach((prato, quantidade) -> porcoes.merge(prato.codigo(), quantidade, Integer::sum));
    }
}
