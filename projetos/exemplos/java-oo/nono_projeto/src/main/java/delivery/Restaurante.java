package delivery;

import java.time.Clock;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * O serviço principal. Recebe as peças de que precisa no construtor ("injeção de dependência"
 * feita à mão): assim, nos testes, dá para passar um relógio parado e um frete fixo.
 */
public class Restaurante {

    private final Cardapio cardapio;
    private final Estoque estoque;
    private final RepositorioPedidos repositorio;
    private final CalculadoraFrete frete;
    private final Clock relogio;
    private final Map<String, Cupom> cupons = new LinkedHashMap<>();

    public Restaurante(Cardapio cardapio, Estoque estoque, RepositorioPedidos repositorio,
                       CalculadoraFrete frete, Clock relogio) {
        this.cardapio = cardapio;
        this.estoque = estoque;
        this.repositorio = repositorio;
        this.frete = frete;
        this.relogio = relogio;
    }

    public Restaurante cadastrarCupom(Cupom cupom) {
        cupons.put(cupom.codigo().toUpperCase(), cupom);
        return this;
    }

    /**
     * Faz um pedido a partir de "código do prato -> quantidade".
     * Ordem: valida tudo, reserva o estoque (atômico) e só então cria e salva o pedido.
     */
    public Pedido fazerPedido(String cliente, double distanciaKm, Map<String, Integer> itens, String codigoCupom) {
        var pratos = new LinkedHashMap<Prato, Integer>();
        itens.forEach((codigo, quantidade) -> pratos.merge(
                cardapio.buscar(codigo).orElseThrow(() -> new PedidoException.PratoNaoEncontrado(codigo)),
                quantidade, Integer::sum));

        Cupom cupom = null;
        if (codigoCupom != null && !codigoCupom.isBlank()) {
            cupom = cupons.get(codigoCupom.strip().toUpperCase());
            if (cupom == null) throw new PedidoException.CupomInvalido(codigoCupom);
        }

        estoque.reservar(pratos);   // pode lançar SemEstoque: aí nada foi criado

        var listaItens = new ArrayList<ItemPedido>();
        pratos.forEach((prato, quantidade) -> listaItens.add(new ItemPedido(prato, quantidade)));
        var pedido = new Pedido(repositorio.proximoId(), cliente, listaItens, cupom,
                frete.calcular(distanciaKm), agora());
        repositorio.salvar(pedido);
        return pedido;
    }

    public Pedido buscar(long id) {
        return repositorio.buscar(id).orElseThrow(() -> new PedidoException.NaoEncontrado(id));
    }

    public Pedido mudarStatus(long id, StatusPedido novo) {
        var pedido = buscar(id);
        pedido.mudarStatus(novo, agora());
        return pedido;
    }

    /** Cancela e devolve as porções ao estoque. */
    public Pedido cancelar(long id) {
        var pedido = mudarStatus(id, StatusPedido.CANCELADO);
        var porcoes = new LinkedHashMap<Prato, Integer>();
        pedido.itens().forEach(item -> porcoes.put(item.prato(), item.quantidade()));
        estoque.devolver(porcoes);
        return pedido;
    }

    public List<Pedido> pedidos() {
        return repositorio.todos();
    }

    public Cardapio cardapio() {
        return cardapio;
    }

    private LocalDateTime agora() {
        return LocalDateTime.now(relogio).truncatedTo(ChronoUnit.SECONDS);
    }
}
