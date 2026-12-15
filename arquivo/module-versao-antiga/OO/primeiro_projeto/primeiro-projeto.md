## First Project

### **Calculadora**
As an exercise for today's lesson, a calculator must be implemented. All the requested operations should take two numbers and return the result of the operation. The required operations are:

`Subtraction
Addition
Multiplication
Division`  

ATTENTION:
Except in the challenges, you should use only what has been covered in class! Don't rush; everything has its time.
For the challenges, research the Math class.

### Test Example

```Java
public class CalculadoraTest {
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
        Assert.assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }
}
```

### *Optional Challenges*

>Challenge 1 (optional) Anyone who thinks it's too easy can also implement the square root and exponentiation methods.

>Challenge 2 (optional) Anyone living in insane mode can try to develop the bhaskara method. The method should take the values of a, b, and c and return the sum of x' and x''.

### *Mandatory Classes*

The submitted solution must contain `.java files in src/main/java` with the following class names:

**Calculadora**
The CI pipeline validates the presence of these files as listed in expected_classes.txt at the root of the repository.

**Mandatory Tests**
The submitted solution must contain unit tests with the following names:

`deveSomarCorretamenteQuandoOsValoresForemInteiros`

`deveDividirCorretamenteQuandoNumerosForemInteiros`

`deveMultiplicarCorretamenteQuandoNumerosForemInteiros`

`deveDividirCorretamenteQuandoNumerosPossuemPontosFlutuantes`