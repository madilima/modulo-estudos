## Lesson 04 - Arithmetic Operators

Unit test structure
We'll use a pattern called AAA to organize our tests:

`Arrange: Preparing the necessary data.
Act: The action we want to test.
Assert: Validating the result.`

Practical example: Testing an addition
Code for the addition method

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

Test code with delta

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

// 1. PRODUCTION CLASS (Calculadora with Method Overloading)
class Calculadora {
    public int soma(int valorA, int valorB) {
        return valorA + valorB;
    }

    public double soma(double valorA, double valorB) {
        return valorA + valorB;
    }
}

// 2. MAIN EXECUTION CLASS
public class ExecutaTestes {
    public static void main(String[] args) {
        System.out.println("--- STARTING JUNIT EXECUTION ---");
        
        // Triggers the tests contained in the inner class automatically
        Result resultadoSuite = JUnitCore.runClasses(CalculadoraTest.class);
        
        System.out.println("\n--- CONSOLIDATED RESULT ---");
        System.out.println("Total tests run: " + resultadoSuite.getRunCount());
        System.out.println("Total failures: " + resultadoSuite.getFailureCount());
        
        if (resultadoSuite.wasSuccessful()) {
            System.out.println(" STATUS: All tests passed SUCCESSFULLY! (Green Bar)");
        } else {
            System.out.println(" STATUS: Failure found in the tests (Red Bar):");
            for (Failure falha : resultadoSuite.getFailures()) {
                System.out.println(" -> " + falha.toString());
            }
        }
    }
    
    // 3. UNIT TEST SUITE WITH THE AAA PATTERN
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
