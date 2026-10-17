package delivery;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class RestauranteTest {

    private Estoque estoque;
    private RelogioAjustavel relogio;
    private Restaurante restaurante;

    @BeforeEach
    void preparar() {
        estoque = new Estoque();
        estoque.definir("P1", 5);
        estoque.definir("P2", 1);
        estoque.definir("B1", 100);
        relogio = Fixtures.relogio();
        restaurante = new Restaurante(Fixtures.cardapio(), estoque, new RepositorioEmMemoria(),
                CalculadoraFrete.fixo(new BigDecimal("7.00")), relogio)
                .cadastrarCupom(new Cupom.Percentual("bemvindo10", 10, BigDecimal.ZERO));
    }

    @Test
    void fazPedidoReservandoOEstoque() {
        var pedido = restaurante.fazerPedido("Ana", 3, Map.of("P1", 2, "B1", 2), "BemVindo10");

        assertEquals(1, pedido.id());
        assertEquals(new BigDecimal("120.00"), pedido.subtotal());
        assertEquals(new BigDecimal("115.00"), pedido.total());   // 120 - 12 + 7
        assertEquals(3, estoque.disponivel("P1"));
        assertEquals(StatusPedido.RECEBIDO, pedido.status());
    }

    @Test
    void semEstoqueNaoCriaPedidoNemReservaNada() {
        assertThrows(PedidoException.SemEstoque.class,
                () -> restaurante.fazerPedido("Ana", 1, Map.of("P1", 1, "P2", 2), null));

        assertEquals(5, estoque.disponivel("P1"));   // a feijoada NÃO ficou reservada
        assertEquals(0, restaurante.pedidos().size());
    }

    @Test
    void recusaPratoInexistenteECupomInvalido() {
        assertThrows(PedidoException.PratoNaoEncontrado.class,
                () -> restaurante.fazerPedido("Ana", 1, Map.of("X9", 1), null));
        assertThrows(PedidoException.CupomInvalido.class,
                () -> restaurante.fazerPedido("Ana", 1, Map.of("P1", 1), "NAOEXISTE"));
    }

    @Test
    void cancelarDevolveOEstoque() {
        var pedido = restaurante.fazerPedido("Ana", 1, Map.of("P2", 1), null);
        assertEquals(0, estoque.disponivel("P2"));

        restaurante.cancelar(pedido.id());

        assertEquals(1, estoque.disponivel("P2"));
        assertEquals(StatusPedido.CANCELADO, restaurante.buscar(pedido.id()).status());
    }

    @Test
    void usaORelogioParaDataDosStatus() {
        var pedido = restaurante.fazerPedido("Ana", 1, Map.of("P1", 1), null);
        relogio.avancar(Duration.ofMinutes(40));
        restaurante.mudarStatus(pedido.id(), StatusPedido.EM_PREPARO);

        assertEquals(Duration.ofMinutes(40),
                Duration.between(pedido.criadoEm(), pedido.historico().getLast().quando()));
    }

    @Test
    void cemPedidosAoMesmoTempoNaoVendemMaisDoQueOEstoque() {
        estoque.definir("P1", 10);
        var aceitos = new AtomicInteger();
        var recusados = new AtomicInteger();

        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 100; i++) {
                executor.submit(() -> {
                    try {
                        restaurante.fazerPedido("Cliente", 1, Map.of("P1", 1), null);
                        aceitos.incrementAndGet();
                    } catch (PedidoException.SemEstoque e) {
                        recusados.incrementAndGet();
                    }
                });
            }
        }

        assertEquals(10, aceitos.get());
        assertEquals(90, recusados.get());
        assertEquals(0, estoque.disponivel("P1"));
        assertEquals(10, restaurante.pedidos().size());
        // Os ids não se repetem mesmo com várias threads (AtomicLong)
        assertEquals(10, restaurante.pedidos().stream().map(Pedido::id).distinct().count());
    }
}
