## Aula 04 - Operadores Aritméticos

Estrutura do teste unitário
Vamos utilizar um padrão chamado AAA para organizar nossos testes:

`Arrange: Preparação dos dados necessários.
Act: Ação que queremos testar.
Assert: Validação do resultado.`

Exemplo prático: Testando uma soma
Código do método de soma

```java
public class Calculadora {
    public int soma(int valorA, int valorB) {
        return valorA + valorB;
    }
}

import org.junit.Assert;
import org.junit.Test;

public class CalculadoraTest {
    @Test
    public void deveSomarCorretamenteQuandoNumerosInteiros() {
        // Arrange
        Calculadora calculadora = new Calculadora();
        int valorA = 2;
        int valorB = 2;
        int resultadoEsperado = 4;

        // Act
        int soma = calculadora.soma(valorA, valorB);

        // Assert
        Assert.assertEquals(resultadoEsperado, soma);
    }
}

Código de teste com delta

import org.junit.Assert;
import org.junit.Test;

public class CalculadoraTest {
    @Test
    public void deveSomarCorretamenteQuandoNumerosDecimais() {
        // Arrange
        Calculadora calculadora = new Calculadora();
        double valorA = 1.5;
        double valorB = 2.0;
        double resultadoEsperado = 3.5;
        double delta = 0.01;

        // Act
        double soma = calculadora.soma(valorA, valorB);

        // Assert
        Assert.assertEquals(resultadoEsperado, soma, delta);
    }
}


import org.junit.Assert;
import org.junit.Test;
import org.junit.runner.JUnitCore;
import org.junit.runner.Result;
import org.junit.runner.notification.Failure;

// 1. CLASSE DE PRODUÇÃO (Calculadora com Sobrecarga de Métodos)
class Calculadora {
    public int soma(int valorA, int valorB) {
        return valorA + valorB;
    }

    public double soma(double valorA, double valorB) {
        return valorA + valorB;
    }
}

// 2. CLASSE DE EXECUÇÃO PRINCIPAL
public class ExecutaTestes {
    public static void main(String[] args) {
        System.out.println("--- INICIANDO EXECUÇÃO DO JUNIT ---");
        
        // Dispara os testes contidos na classe interna de forma automatizada
        Result resultadoSuite = JUnitCore.runClasses(CalculadoraTest.class);
        
        System.out.println("\n--- RESULTADO CONSOLIDADO ---");
        System.out.println("Total de testes rodados: " + resultadoSuite.getRunCount());
        System.out.println("Total de falhas: " + resultadoSuite.getFailureCount());
        
        if (resultadoSuite.wasSuccessful()) {
            System.out.println(" STATUS: Todos os testes passaram com SUCESSO! (Green Bar)");
        } else {
            System.out.println(" STATUS: Falha encontrada nos testes (Red Bar):");
            for (Failure falha : resultadoSuite.getFailures()) {
                System.out.println(" -> " + falha.toString());
            }
        }
    }
    
    // 3. SUÍTE DE TESTES UNITÁRIOS COM PADRÃO AAA
    public static class CalculadoraTest {
        
        @Test
        public void deveSomarCorretamenteQuandoNumerosInteiros() {
            // Arrange
            Calculadora calculadora = new Calculadora();
            int valorA = 2;
            int valorB = 2;
            int resultadoEsperado = 4;

            // Act
            int soma = calculadora.soma(valorA, valorB);

            // Assert
            Assert.assertEquals(resultadoEsperado, soma);
        }

        @Test
        public void deveSomarCorretamenteQuandoNumerosDecimais() {
            // Arrange
            Calculadora calculadora = new Calculadora();
            double valorA = 1.5;
            double valorB = 2.0;
            double resultadoEsperado = 3.5;
            double delta = 0.01;

            // Act
            double soma = calculadora.soma(valorA, valorB);

            // Assert
            Assert.assertEquals(resultadoEsperado, soma, delta);
        }
    }
}
```
