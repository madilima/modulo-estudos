import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

/**
 * Tests following the AAA pattern (Arrange, Act, Assert) seen in Lesson 04,
 * using the same format as the example given in class (Assert with a 0.01
 * delta to handle the imprecision of double numbers).
 *
 * Note: the examples in class used JUnit 4 (org.junit.Test /
 * org.junit.Assert), but as stated in the assignment, here we use JUnit 5
 * (org.junit.jupiter.api.Test / Assertions.assertEquals), since the
 * methods are very similar between versions.
 */
public class CalculadoraTest {

    // ---------------------------------------------------------------
    // Mandatory tests
    // ---------------------------------------------------------------

    @Test
    public void deveSomarCorretamenteQuandoOsValoresForemInteiros(){
        //Arrange
        double valor1 = 2;
        double valor2 = 2;
        double resultadoEsperado = 4;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.soma(valor1, valor2);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    @Test
    public void deveDividirCorretamenteQuandoNumerosForemInteiros(){
        //Arrange
        double valor1 = 10;
        double valor2 = 2;
        double resultadoEsperado = 5;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.divisao(valor1, valor2);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    @Test
    public void deveMultiplicarCorretamenteQuandoNumerosForemInteiros(){
        //Arrange
        double valor1 = 3;
        double valor2 = 4;
        double resultadoEsperado = 12;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.multiplicacao(valor1, valor2);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    @Test
    public void deveDividirCorretamenteQuandoNumerosPossuemPontosFlutuantes(){
        //Arrange
        double valor1 = 5.5;
        double valor2 = 2.0;
        double resultadoEsperado = 2.75;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.divisao(valor1, valor2);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    // ---------------------------------------------------------------
    // Extra test (not required, but covers the operation that was missing)
    // ---------------------------------------------------------------

    @Test
    public void deveSubtrairCorretamenteQuandoOsValoresForemInteiros(){
        //Arrange
        double valor1 = 10;
        double valor2 = 4;
        double resultadoEsperado = 6;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.subtracao(valor1, valor2);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    // ---------------------------------------------------------------
    // Optional challenge tests
    // ---------------------------------------------------------------

    @Test
    public void deveCalcularRaizQuadradaCorretamente(){
        //Arrange
        double valor = 9;
        double resultadoEsperado = 3;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.raizQuadrada(valor);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    @Test
    public void deveCalcularExponenciacaoCorretamente(){
        //Arrange
        double base = 2;
        double expoente = 3;
        double resultadoEsperado = 8;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.exponenciacao(base, expoente);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }

    @Test
    public void deveCalcularSomaDasRaizesDeBhaskaraCorretamente(){
        //Arrange
        // x² - 5x + 6 = 0 -> roots 2 and 3 -> sum = 5
        double a = 1;
        double b = -5;
        double c = 6;
        double resultadoEsperado = 5;
        Calculadora calculadora = new Calculadora();
        //Act
        double valorCalculado = calculadora.bhaskara(a, b, c);
        //Assert
        assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }
}
