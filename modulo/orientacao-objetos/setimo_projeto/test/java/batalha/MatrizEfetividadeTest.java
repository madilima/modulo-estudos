package batalha;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

// Testes diretos da tabela de efetividade, conferindo alguns valores
// específicos do enunciado.
class MatrizEfetividadeTest {

    @Test
    void deveRetornarMultiplicadorDoisParaFogoContraGrama() {
        assertEquals(2.0, MatrizEfetividade.getMultiplicador(Tipo.FOGO, Tipo.GRAMA));
    }

    @Test
    void deveRetornarMultiplicadorMeioParaFogoContraAgua() {
        assertEquals(0.5, MatrizEfetividade.getMultiplicador(Tipo.FOGO, Tipo.AGUA));
    }

    // Tipo Normal precisa ser sempre neutro (1.0) contra qualquer outro tipo.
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
