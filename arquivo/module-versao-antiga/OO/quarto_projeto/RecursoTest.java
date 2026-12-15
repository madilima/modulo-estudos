import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RecursoTest {

    @Test
    void deveCriarRecursoComNomeValorEPesoInformados() {
        // Arrange & Act
        Recurso helio3 = new Recurso("Hélio-3", 500, 40);

        // Assert
        assertEquals("Hélio-3", helio3.getNome());
        assertEquals(500, helio3.getValor());
        assertEquals(40, helio3.getPeso());
    }

    @Test
    void deveTerOsValoresCorretosParaOsRecursosPredefinidos() {
        assertEquals(180, Recurso.AGUA.getValor());
        assertEquals(10, Recurso.AGUA.getPeso());

        assertEquals(300, Recurso.OXIGENIO.getValor());
        assertEquals(2, Recurso.OXIGENIO.getPeso());

        assertEquals(60, Recurso.SILICIO.getValor());
        assertEquals(16, Recurso.SILICIO.getPeso());

        assertEquals(120, Recurso.OURO.getValor());
        assertEquals(25, Recurso.OURO.getPeso());

        assertEquals(30, Recurso.FERRO.getValor());
        assertEquals(32, Recurso.FERRO.getPeso());
    }

    @Test
    void deveExibirNomeValorEPesoNoToString() {
        // Arrange
        Recurso recurso = new Recurso("Teste", 10, 5);

        // Act
        String textoResultante = recurso.toString();

        // Assert
        assertEquals("Teste (value: 10, weight: 5)", textoResultante);
    }
}
