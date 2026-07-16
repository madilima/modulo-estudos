import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

/**
 * Testes seguindo o padrão AAA (Arrange, Act, Assert) visto na Aula 04,
 * usando o mesmo formato do exemplo dado em aula (Assert com delta 0.01
 * para lidar com imprecisão de números double).
 *
 * Observação: os exemplos em aula usavam JUnit 4 (org.junit.Test /
 * org.junit.Assert), mas conforme o enunciado, aqui usamos JUnit 5
 * (org.junit.jupiter.api.Test / Assertions.assertEquals), já que os
 * métodos são muito parecidos entre as versões.
 */
public class CalculadoraTest {

    // ---------------------------------------------------------------
    // Testes obrigatórios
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
    // Teste extra (não exigido, mas cobre a operação que faltava)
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
    // Testes dos desafios opcionais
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
        // x² - 5x + 6 = 0 -> raízes 2 e 3 -> soma = 5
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
