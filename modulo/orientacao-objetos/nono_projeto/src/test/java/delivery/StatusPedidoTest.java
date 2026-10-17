package delivery;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class StatusPedidoTest {

    @ParameterizedTest(name = "{0} -> {1}: {2}")
    @CsvSource({
            "RECEBIDO,          EM_PREPARO,        true",
            "RECEBIDO,          CANCELADO,         true",
            "RECEBIDO,          ENTREGUE,          false",
            "EM_PREPARO,        SAIU_PARA_ENTREGA, true",
            "SAIU_PARA_ENTREGA, CANCELADO,         false",
            "SAIU_PARA_ENTREGA, ENTREGUE,          true",
            "ENTREGUE,          RECEBIDO,          false",
    })
    void conheceAsTransicoesPermitidas(StatusPedido de, StatusPedido para, boolean permitida) {
        assertEquals(permitida, de.podeIrPara(para));   // o JUnit converte o texto para o enum sozinho
    }

    @ParameterizedTest
    @EnumSource(value = StatusPedido.class, names = {"ENTREGUE", "CANCELADO"})
    void estadosFinaisNaoTemProximo(StatusPedido status) {
        assertTrue(status.finalizado());
    }
}
