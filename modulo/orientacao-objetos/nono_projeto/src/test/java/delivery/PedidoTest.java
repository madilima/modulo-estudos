package delivery;

import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

import static delivery.Fixtures.FEIJOADA;
import static delivery.Fixtures.PUDIM;
import static delivery.Fixtures.SUCO;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PedidoTest {

    private static final LocalDateTime AGORA = LocalDateTime.of(2026, 10, 17, 12, 0);
    private static final BigDecimal FRETE = new BigDecimal("8.00");

    /** Feijoada (50) + 2 sucos (20) = subtotal 70 */
    private static Pedido pedido(Cupom cupom) {
        return new Pedido(1, "Ana", List.of(new ItemPedido(FEIJOADA, 1), new ItemPedido(SUCO, 2, "sem gelo")),
                cupom, FRETE, AGORA);
    }

    private static BigDecimal reais(String valor) {
        return new BigDecimal(valor);
    }

    @Test
    void calculaSubtotalEFreteSemCupom() {
        var pedido = pedido(null);
        assertEquals(reais("70.00"), pedido.subtotal());
        assertEquals(reais("0.00"), pedido.desconto());
        assertEquals(reais("78.00"), pedido.total());
        assertEquals("sem gelo", pedido.itens().get(1).observacao());
    }

    @Test
    void naoAceitaPedidoVazioNemAlteracaoDosItensPorFora() {
        assertThrows(PedidoException.class, () -> new Pedido(1, "Ana", List.of(), null, FRETE, AGORA));
        assertThrows(UnsupportedOperationException.class, () -> pedido(null).itens().add(new ItemPedido(PUDIM, 1)));
    }

    @Nested
    class Cupons {

        @Test
        void percentualSobreOSubtotal() {
            var pedido = pedido(new Cupom.Percentual("DEZ", 10, reais("50")));
            assertEquals(reais("7.00"), pedido.desconto());
            assertEquals(reais("71.00"), pedido.total());
        }

        @Test
        void valorFixoNuncaPassaDoSubtotal() {
            assertEquals(reais("15.00"), pedido(new Cupom.ValorFixo("MENOS15", reais("15"), reais("0"))).desconto());
            assertEquals(reais("70.00"), pedido(new Cupom.ValorFixo("TUDO", reais("500"), reais("0"))).desconto());
        }

        @Test
        void freteGratisZeraOFrete() {
            var pedido = pedido(new Cupom.FreteGratis("FRETEZERO", reais("60")));
            assertEquals(reais("0.00"), pedido.frete());
            assertEquals(reais("70.00"), pedido.total());
        }

        @Test
        void abaixoDoPedidoMinimoOCupomNaoVale() {
            assertEquals(reais("0.00"), pedido(new Cupom.Percentual("DEZ", 10, reais("100"))).desconto());
            assertEquals(FRETE, pedido(new Cupom.FreteGratis("FRETEZERO", reais("100"))).frete());
        }
    }

    @Nested
    class Status {

        @Test
        void guardaOHistoricoEOTempoDeEntrega() {
            var pedido = pedido(null);
            pedido.mudarStatus(StatusPedido.EM_PREPARO, AGORA.plusMinutes(5));
            pedido.mudarStatus(StatusPedido.SAIU_PARA_ENTREGA, AGORA.plusMinutes(30));
            pedido.mudarStatus(StatusPedido.ENTREGUE, AGORA.plusMinutes(52));

            assertEquals(4, pedido.historico().size());
            assertEquals(Duration.ofMinutes(52), pedido.tempoDeEntrega().orElseThrow());
        }

        @Test
        void recusaTransicaoInvalida() {
            var pedido = pedido(null);
            var erro = assertThrows(PedidoException.TransicaoInvalida.class,
                    () -> pedido.mudarStatus(StatusPedido.ENTREGUE, AGORA));
            assertTrue(erro.getMessage().contains("RECEBIDO para ENTREGUE"));
            assertTrue(pedido.tempoDeEntrega().isEmpty());
        }
    }
}
