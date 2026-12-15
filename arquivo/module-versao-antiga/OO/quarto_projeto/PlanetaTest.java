import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

public class PlanetaTest {

    @Test
    void deveManterAPosicaoInformadaNaCriacao() {
        // Arrange
        Planeta planeta = new Planeta(7, new ArrayList<>());

        // Act
        int posicao = planeta.getPosicao();

        // Assert
        assertEquals(7, posicao);
    }

    @Test
    void deveRetornarListaDeRecursosImutavel() {
        // Arrange
        Planeta planeta = new Planeta(1, new ArrayList<>(List.of(Recurso.AGUA)));
        List<Recurso> recursos = planeta.getRecursos();

        // Act & Assert
        assertThrows(UnsupportedOperationException.class, () -> recursos.add(Recurso.OURO));
    }

    @Test
    void naoDeveSerAfetadoPorAlteracoesNaListaOriginalAposCriacao() {
        // Arrange
        List<Recurso> listaOriginal = new ArrayList<>();
        listaOriginal.add(Recurso.AGUA);
        Planeta planeta = new Planeta(1, listaOriginal);

        // Act
        listaOriginal.add(Recurso.OURO); // changing the original list must not affect the planet

        // Assert
        assertEquals(1, planeta.getRecursos().size());
        assertEquals(Recurso.AGUA, planeta.getRecursos().get(0));
    }

    @Test
    void deveTerValorTotalZeradoQuandoNaoExistirNenhumRecurso() {
        // Arrange
        Planeta planeta = new Planeta(5, new ArrayList<>());

        // Act
        int valorTotal = planeta.getValorTotal();

        // Assert
        assertEquals(0, valorTotal);
    }

    @Test
    void deveTerValorTotalQuandoExistirRecursosNoPlaneta() {
        // Arrange
        List<Recurso> recursos = new ArrayList<>();
        recursos.add(Recurso.AGUA);       // value 180
        recursos.add(Recurso.OXIGENIO);   // value 300
        recursos.add(Recurso.OURO);       // value 120
        Planeta planeta = new Planeta(5, recursos);
        int valorTotalEsperado = 180 + 300 + 120;

        // Act
        int valorTotal = planeta.getValorTotal();

        // Assert
        assertEquals(valorTotalEsperado, valorTotal);
    }

    @Test
    void deveTerValorPorPesoZeradoQuandoNaoExistirNenhumRecurso() {
        // Arrange
        Planeta planeta = new Planeta(5, new ArrayList<>());

        // Act
        int valorPorPeso = planeta.getValorPorPeso();

        // Assert
        assertEquals(0, valorPorPeso);
    }

    @Test
    void deveTerValorPorPesoQuandoExistirRecursosNoPlaneta() {
        // Arrange
        List<Recurso> recursos = new ArrayList<>();
        recursos.add(Recurso.AGUA);       // 180 / 10 = 18
        recursos.add(Recurso.OXIGENIO);   // 300 / 2  = 150
        recursos.add(Recurso.OURO);       // 120 / 25 = 4
        Planeta planeta = new Planeta(5, recursos);
        int valorPorPesoEsperado = (180 / 10) + (300 / 2) + (120 / 25);

        // Act
        int valorPorPeso = planeta.getValorPorPeso();

        // Assert
        assertEquals(valorPorPesoEsperado, valorPorPeso);
    }
}
