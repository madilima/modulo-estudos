package batalha;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

// Direct tests of the effectiveness table, checking some
// specific values from the statement.
class MatrizEfetividadeTest {

    @Test
    void deveRetornarMultiplicadorDoisParaFogoContraGrama() {
        assertEquals(2.0, MatrizEfetividade.getMultiplicador(Tipo.FOGO, Tipo.GRAMA));
    }

    @Test
    void deveRetornarMultiplicadorMeioParaFogoContraAgua() {
        assertEquals(0.5, MatrizEfetividade.getMultiplicador(Tipo.FOGO, Tipo.AGUA));
    }

    // The Normal type must always be neutral (1.0) against any other type.
    @Test
    void deveRetornarMultiplicadorNeutroParaNormalContraQualquerTipo() {
        for (Tipo tipo : Tipo.values()) {
            assertEquals(1.0, MatrizEfetividade.getMultiplicador(Tipo.NORMAL, tipo));
        }
    }

    @Test
    void deveRetornarMultiplicadorMeioParaEletricoContraSiMesmo() {
        assertEquals(0.5, MatrizEfetividade.getMultiplicador(Tipo.ELETRICO, Tipo.ELETRICO));
    }

    @Test
    void deveRetornarMultiplicadorDoisParaEletricoContraAgua() {
        assertEquals(2.0, MatrizEfetividade.getMultiplicador(Tipo.ELETRICO, Tipo.AGUA));
    }
}
