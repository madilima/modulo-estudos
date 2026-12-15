package delivery;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import static delivery.Fixtures.FEIJOADA;
import static delivery.Fixtures.PUDIM;
import static delivery.Fixtures.SUCO;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RelatoriosTest {

    private static final LocalDateTime INICIO = LocalDateTime.of(2026, 10, 17, 12, 0);
    private List<Pedido> pedidos;

    private static Pedido entregue(long id, String cliente, int minutos, ItemPedido... itens) {
        var pedido = new Pedido(id, cliente, List.of(itens), null, BigDecimal.ZERO, INICIO);
        pedido.mudarStatus(StatusPedido.EM_PREPARO, INICIO.plusMinutes(1));
        pedido.mudarStatus(StatusPedido.SAIU_PARA_ENTREGA, INICIO.plusMinutes(minutos - 10));
        pedido.mudarStatus(StatusPedido.ENTREGUE, INICIO.plusMinutes(minutos));
        return pedido;
    }

    @BeforeEach
    void preparar() {
        var cancelado = new Pedido(4, "Bia", List.of(new ItemPedido(PUDIM, 10)), null, BigDecimal.ZERO, INICIO);
        cancelado.mudarStatus(StatusPedido.CANCELADO, INICIO);
        pedidos = List.of(
                entregue(1, "Ana", 30, new ItemPedido(FEIJOADA, 1), new ItemPedido(SUCO, 2)),   // 70
                entregue(2, "Ana", 50, new ItemPedido(PUDIM, 2)),                                // 30
                entregue(3, "Caio", 40, new ItemPedido(FEIJOADA, 2)),                            // 100
                cancelado,
                new Pedido(5, "Caio", List.of(new ItemPedido(SUCO, 1)), null, BigDecimal.ZERO, INICIO));   // ainda RECEBIDO
    }

    @Test
    void faturamentoETicketMedioSoContamEntregues() {
        assertEquals(new BigDecimal("200.00"), Relatorios.faturamento(pedidos));
        assertEquals(new BigDecimal("66.67"), Relatorios.ticketMedio(pedidos).orElseThrow());
        assertEquals(Map.of(LocalDate.of(2026, 10, 17), new BigDecimal("200.00")), Relatorios.faturamentoPorDia(pedidos));
        assertTrue(Relatorios.ticketMedio(List.of()).isEmpty());
    }

    @Test
    void contaPorStatus() {
        var porStatus = Relatorios.pedidosPorStatus(pedidos);
        assertEquals(3L, porStatus.get(StatusPedido.ENTREGUE));
        assertEquals(1L, porStatus.get(StatusPedido.CANCELADO));
        assertEquals(1L, porStatus.get(StatusPedido.RECEBIDO));
    }

    @Test
    void maisVendidosIgnoraCancelados() {
        assertEquals(List.of(new Relatorios.PratoVendido("Feijoada", 3), new Relatorios.PratoVendido("Suco", 3)),
                Relatorios.maisVendidos(pedidos, 2));   // os 10 pudins cancelados não contam
    }

    @Test
    void tempoMedioEClientesFieis() {
        assertEquals(Duration.ofMinutes(40), Relatorios.tempoMedioDeEntrega(pedidos).orElseThrow());
        assertEquals(List.of("Ana"), Relatorios.clientesFieis(pedidos, 2));
    }
}
