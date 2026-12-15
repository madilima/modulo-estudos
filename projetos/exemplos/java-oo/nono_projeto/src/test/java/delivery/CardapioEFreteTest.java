package delivery;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static delivery.Fixtures.FEIJOADA;
import static delivery.Fixtures.MOQUECA;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CardapioEFreteTest {

    @Test
    void agrupaPorCategoriaNaOrdemDoEnum() {
        var grupos = Fixtures.cardapio().porCategoria();
        assertEquals(List.of(Categoria.PRATO_PRINCIPAL, Categoria.SOBREMESA, Categoria.BEBIDA), List.copyOf(grupos.keySet()));
        assertEquals(List.of(FEIJOADA, MOQUECA), grupos.get(Categoria.PRATO_PRINCIPAL));
    }

    @Test
    void buscaPorCodigoComOptional() {
        assertEquals("Moqueca", Fixtures.cardapio().buscar("P2").map(Prato::nome).orElse("?"));
        assertTrue(Fixtures.cardapio().buscar("X9").isEmpty());
    }

    @Test
    void naoAceitaCodigoRepetidoNemPrecoInvalido() {
        assertThrows(IllegalArgumentException.class, () -> Fixtures.cardapio().adicionar(FEIJOADA));
        assertThrows(IllegalArgumentException.class,
                () -> new Prato("Z", "Grátis", Categoria.BEBIDA, BigDecimal.ZERO));
    }

    @Test
    void freteFixoPorDistanciaOuUmaLambdaQualquer() {
        var porDistancia = CalculadoraFrete.porDistancia(new BigDecimal("5"), new BigDecimal("1.50"), 2.0);
        assertEquals(new BigDecimal("0.00"), porDistancia.calcular(1.5));     // perto: grátis
        assertEquals(new BigDecimal("11.00"), porDistancia.calcular(4.0));    // 5 + 4 x 1,50

        CalculadoraFrete promocao = km -> km < 10 ? new BigDecimal("3.00") : new BigDecimal("9.00");
        assertEquals(new BigDecimal("3.00"), promocao.calcular(7));
        assertEquals(new BigDecimal("6.90"), CalculadoraFrete.fixo(new BigDecimal("6.90")).calcular(99));
    }
}
