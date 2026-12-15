```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World");
        System.out.println("Execution test");
    }
}
```

## Lesson 02 - Variables and Primitive Types

```java
public class Exemplo {
    public static void main(String[] args) {
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
    }
}
```

### Comments

```java
// This is a single-line comment
/* This is a
multi-line comment */
```

`Primitive Types in Java
int: Whole numbers.
double: Numbers with decimal places.
boolean: True or false values.
char: A single character.`

```java
public class Exemplo {
    public static void main(String[] args) {
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```

### Copying Values between Variables

```java
public class Exemplo {
    public static void main(String[] args) {
        int i = 2;
        int j = i;
        i = 3;
        System.out.println(i);
        System.out.println(j);
    }
}
``` 

### Type Conversion

```java
public class Exemplo {
    public static void main(String[] args) {
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
    }
}
```

### Working with Strings

```java
public class Exemplo {
    public static void main(String[] args) {
        String nome = "Pablo Oliveira";
        System.out.println(nome);
    }
}


public class Exemplo {
    public static void main(String[] args) {
        // 1. Value Assignment Test
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
        
        // 2. Type Conversion (Casting) Test
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
        
        // 3. Calculation with Variables Test
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```

## Lesson 03 - Arithmetic Operators

### Constants in Java

**final double PI = 3.14;**

**PI = 2; // Error: cannot assign a value to a final variable**

Naming Conventions
By convention, constant names are written in uppercase letters, such as PI.


### Arithmetic Operators
The arithmetic operators in Java include:

`Addition (+)
Subtraction (-)
Multiplication (*)
Division (/)
Modulo (%)`

```java
public class OperadoresAritmeticos {
    public static void main(String[] args) {
        int a = 8;
        int b = 3;
        System.out.println("Addition: " + (a + b));
        System.out.println("Subtraction: " + (a - b));
        System.out.println("Multiplication: " + (a * b));
        System.out.println("Division: " + (a / b));
        System.out.println("Modulo: " + (a % b));
    }
}
```

### Working with Decimal Numbers

```java
public class OperadoresAritmeticosDouble {
    public static void main(String[] args) {
        double x = 2.1;
        double y = 3.2;
        System.out.println("Addition: " + (x + y));
        System.out.println("Subtraction: " + (x - y));
        System.out.println("Multiplication: " + (x * y));
        System.out.println("Division: " + (x / y));
        System.out.println("Modulo: " + (y % x));
    }
}


public class TesteOperadores {
    public static void main(String[] args) {
        // 1. Test with Integer Operators (int)
        System.out.println("--- TEST WITH INTEGERS (int) ---");
        int a = 8;
        int b = 3;
        System.out.println("Addition (8 + 3): " + (a + b));
        System.out.println("Subtraction (8 - 3): " + (a - b));
        System.out.println("Multiplication (8 * 3): " + (a * b));
        System.out.println("Integer Division (8 / 3): " + (a / b));
        System.out.println("Modulo/Remainder (8 % 3): " + (a % b));
        
        System.out.println(); // Blank line to separate the outputs
        
        // 2. Test with Decimal Operators (double)
        System.out.println("--- TEST WITH DECIMALS (double) ---");
        double x = 2.1;
        double y = 3.2;
        System.out.println("Addition (2.1 + 3.2): " + (x + y));
        System.out.println("Subtraction (2.1 - 3.2): " + (x - y));
        System.out.println("Multiplication (2.1 * 3.2): " + (x * y));
        System.out.println("Precise Division (2.1 / 3.2): " + (x / y));
        System.out.println("Decimal Modulo (3.2 % 2.1): " + (y % x));
    }
}
```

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


## Lesson 05 - Logical Operators with Unit Tests


Review of Boolean Variables

```java
public class ExemploBoolean {
    public static void main(String[] args) {
        boolean valor1 = true;
        boolean valor2 = false;
        System.out.println(valor1);
        System.out.println(valor2);
    }
}
```

`Truth Table of the Logical Operators
AND Operator
The AND operator is represented by && and returns true only if both conditions are true. The truth table is:`

| Condition 1	| Condition 2	| Result |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | TRUE
| TRUE	        | FALSE     	| FALSE
| FALSE	        | TRUE	        | FALSE
| FALSE	        | FALSE	        | FALSE

```java
public class ExemploAnd {
    public static void main(String[] args) {
        boolean cond1 = (1 > 0);
        boolean cond2 = (1 > -1);
        boolean resultado = cond1 && cond2;
        System.out.println(resultado); // TRUE
    }
}
```

`OR Operator
The OR operator is represented by || and returns true if at least one of the conditions is true. The truth table is:`

| Condition 1	| Condition 2	| Result |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | TRUE
| TRUE	        | FALSE     	| TRUE
| FALSE	        | TRUE	        | TRUE
| FALSE	        | FALSE	        | FALSE


```java
public class ExemploOr {
    public static void main(String[] args) {
        boolean cond1 = (2 > 1);
        boolean cond2 = (2 > 2);
        boolean resultado = cond1 || cond2;
        System.out.println(resultado); // TRUE
    }
}
```


`XOR Operator (Exclusive OR)
The XOR operator is represented by ^ and returns true if exactly one of the conditions is true. The truth table is:`

| Condition 1	| Condition 2	| Result |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | FALSE
| TRUE	        | FALSE     	| TRUE
| FALSE	        | TRUE	        | TRUE
| FALSE	        | FALSE	        | FALSE


```java
public class ExemploXor {
    public static void main(String[] args) {
        boolean cond1 = (2 > 1);
        boolean cond2 = (2 > 2);
        boolean resultado = cond1 ^ cond2;
        System.out.println(resultado); // TRUE
    }
}
```


`NOT Operator (NEGATION)
The NOT operator is represented by ! and inverts the value of the condition. The truth table is:`

| Condition	| Result |
| :--- | :--- |
|   TRUE	| FALSE     
|  FALSE	| TRUE



```java
public class ExemploNot {
    public static void main(String[] args) {
        boolean cond = (2 > 1);
        boolean resultado = !cond;
        System.out.println(resultado); // FALSE
    }
}


public class TesteOperadoresLogicos {
    public static void main(String[] args) {
        System.out.println("--- LOGICAL OPERATORS TEST ---");
        
        // Arrange (Preparing the variables)
        boolean a = true;
        boolean b = false;
        
        System.out.println("Initial Values:");
        System.out.println("Variable 'a' = " + a);
        System.out.println("Variable 'b' = " + b);
        System.out.println("-----------------------------------");
        
        // Act & Assert (Action and display)
        System.out.println("1. AND (&&) - Both must be true:");
        System.out.println("a && b -> " + (a && b)); // Expected: FALSE
        
        System.out.println("\n2. OR (||) - At least one must be true:");
        System.out.println("a || b -> " + (a || b)); // Expected: TRUE
        
        System.out.println("\n3. XOR (^) - Only one can be true (exclusive):");
        System.out.println("a ^ b -> " + (a ^ b));   // Expected: TRUE
        
        System.out.println("\n4. NOT (!) - Inverts the boolean value:");
        System.out.println("!a (negation of true)  -> " + (!a)); // Expected: FALSE
        System.out.println("!b (negation of false) -> " + (!b)); // Expected: TRUE
    }
}
```


## Lesson 06 - Relational Operators with Unit Tests

What are Relational Operators?
Relational operators are used to compare two values and return a boolean result (true or false). The main relational operators are:

> : greater than
>= : greater than or equal to
< : less than
<= : less than or equal to
== : equal to
!= : not equal to
Examples of Relational Operators
Let's look at some practical examples with relational operators. 


`Analysis of the Results`
**3 > 7 returns false because 3 is not greater than 7.
3 >= 7 returns false because 3 is neither greater than nor equal to 7.
3 < 4 returns true because 3 is less than 4.
3 <= 3 returns true because 3 is equal to 3.
4 != 5 returns true because 4 is different from 5.
4 != 4 returns false because 4 is equal to 4.
4 == 4 returns true because 4 is equal to 4.**

```java
public class OperadoresRelacionais {
    public static void main(String[] args) {
        System.out.println("--- RELATIONAL OPERATORS TEST ---");
        
        System.out.println("1. Greater than (>):");
        System.out.println("3 > 7  -> " + (3 > 7));   // false
        
        System.out.println("\n2. Greater than or equal (>=):");
        System.out.println("3 >= 7 -> " + (3 >= 7));  // false
        
        System.out.println("\n3. Less than (<):");
        System.out.println("3 < 4  -> " + (3 < 4));   // true
        
        System.out.println("\n4. Less than or equal (<=):");
        System.out.println("3 <= 3 -> " + (3 <= 3));  // true
        
        System.out.println("\n5. Not equal to (!=):");
        System.out.println("4 != 5 -> " + (4 != 5));  // true
        System.out.println("4 != 4 -> " + (4 != 4));  // false
        
        System.out.println("\n6. Equal to (==):");
        System.out.println("4 == 4 -> " + (4 == 4));  // true
    }
}
```


## Lesson 07 - Paradigm and Pillars of OO

### The Object-Oriented Paradigm

`In the context of programming, the object-oriented paradigm was defined by Alan Kay as developing systems that work like living beings. Each object is an autonomous unit that communicates with other objects through messages, allowing real-world elements to be abstracted into code.`

Examples of Abstraction
We can abstract several everyday elements, such as:

`A person: With characteristics like name and age, and behaviors like walking and speaking.
A product: Which can have attributes such as price and description.
The Four Pillars of Object Orientation
Object orientation is supported by four fundamental pillars:`

**1. Abstraction** 
`Abstraction involves thinking about the problem to be solved and defining the necessary data structures. For example, when performing a financial calculation, we must identify which data and behaviors are needed to represent accounts and transactions.`

**2. Encapsulation**
`Encapsulation refers to the organization of objects and their information, ensuring that one object does not interfere with the behavior of another, while they can still communicate through messages.`

**3. Inheritance**
`Inheritance allows the specialization of behaviors. A parent class can have child classes that inherit behaviors, but also have their own specific characteristics.`

**4. Polymorphism**
`Polymorphism allows behaviors to be changed within inheritance relationships, making it possible for different objects to respond in distinct ways to the same message.`

```java
public class ExemploAbstracao {
    public static void main(String[] args) {
        System.out.println("--- OBJECT ABSTRACTION TEST ---");
        
        // Instantiating objects based on our abstractions (Classes)
        Pessoa pessoa = new Pessoa("João", 30);
        Produto produto = new Produto("Laptop", 2500.00);
        
        System.out.println("\nDisplaying the objects created in memory:");
        System.out.println(pessoa.toString());
        System.out.println(produto.toString());
    }
}

// 1. Abstraction of the real world: Pessoa class
class Pessoa {
    // Encapsulation (private attributes)
    private String nome;
    private int idade;

    // Constructor
    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    // Behavior
    @Override
    public String toString() {
        return "Pessoa object -> Name: " + nome + " | Age: " + idade;
    }
}
```

## Lesson 08 - The Abstraction Pillar

### What is Abstraction?
Abstraction is the ability to simplify the complexity of a problem by focusing on the most relevant aspects. Each observer may perceive the abstraction differently, as shown in an exercise with a drawing that led to several interpretations.

### Core Questions for Abstraction
To apply abstraction in programming, we use three core questions:

**What is the problem to be solved?**  
**What data is needed to solve this problem?**  
**What functions need to be implemented with that data?**  

### Practical Example
Let's consider the example of taking care of a cat. For different people, the abstraction of this problem may vary:

`A cat owner might think about care such as feeding and hygiene.`

`A veterinarian might focus on the animal's anatomy and health.`

### *Structure of the Pessoa Class*

```java 
public class Pessoa {
    public String nome;
    public int idade;
    public double altura;
    public char sexo;
    public boolean possuiDeficiencia;

    public void apresentar() {
        System.out.println("My name is " + nome + " and I am " + idade + " years old.");
    }
}
```
### *Creating Objects*

```java 
public class Exemplo {
    public static void main(String[] args) {
        Pessoa pablo = new Pessoa();
        pablo.nome = "Pablo";
        pablo.idade = 18;
        pablo.apresentar();

        Pessoa maria = new Pessoa();
        maria.nome = "Maria";
        maria.idade = 20;
        maria.apresentar();
    }
}
```

### Difference between Class and Object
*Class: It is a template that defines the structure and behavior (attributes and methods).*  
*Object: It is an instance of the class, representing specific data.*

### *Commission Calculation Example*

```java 
public class CalculadorComissao {
    public double valorVendido;
    public double percentualComissao;

    public double calcularComissao() {
        return (valorVendido * percentualComissao) / 100;
    }
}
```

```java 
public class TesteAbstracao {
    public static void main(String[] args) {
        System.out.println("--- ABSTRACTION TEST: PESSOA CLASS ---");
        
        // Creating the first instance (Object)
        Pessoa pablo = new Pessoa();
        pablo.nome = "Pablo";
        pablo.idade = 18;
        pablo.apresentar();

        // Creating the second instance (a different object, same template)
        Pessoa maria = new Pessoa();
        maria.nome = "Maria";
        maria.idade = 20;
        maria.apresentar();

        System.out.println("\n--- ABSTRACTION TEST: COMMISSION CALCULATION ---");
        
        // Creating the instance of our business abstraction
        CalculadorComissao calculador = new CalculadorComissao();
        calculador.valorVendido = 1000.0;
        calculador.percentualComissao = 10.0;
        
        double valorComissao = calculador.calcularComissao();
        
        System.out.println("Sale Amount: R$ " + calculador.valorVendido);
        System.out.println("Commission Percentage: " + calculador.percentualComissao + "%");
        System.out.println("Calculated Commission: R$ " + valorComissao);
    }
}

// Class that abstracts a real-world person
class Pessoa {
    public String nome;
    public int idade;
    public double altura;
    public char sexo;
    public boolean possuiDeficiencia;

    public void apresentar() {
        System.out.println("My name is " + nome + " and I am " + idade + " years old.");
    }
}

// Class that abstracts the business rule of a commission
class CalculadorComissao {
    public double valorVendido;
    public double percentualComissao;

    public double calcularComissao() {
        return (valorVendido * percentualComissao) / 100.0;
    }
}
```

## Project Lesson
### Creating a project to implement the exercise

### *Creating the Maven Project*
**Start the IDE:** Open your development environment.  
**New Project:** Go to the File menu and select New Project.
**Select Maven:** In the window that opens, choose the Maven option, which should be selected by default. Click Next to continue.  
**Standard Structure:** Maven will create a standard project structure, which includes a file called pom.xml.

### *Project Structure*
When comparing a Maven project with a conventional project, you'll notice a few differences:

**The Maven project contains the src/main/java folder for the source code and src/test/java for the tests.**  
**The pom.xml file is crucial for managing the project's dependencies and configurations.**

## Creating Classes and Tests

**Create the Exemplo Class:** Inside the `src/main/`java folder, create a new class called Exemplo:

```java
public class Exemplo {
    public boolean getExemplo() {
        return true;
    }
}
```

**Create the Test Class:** Now, create a test class called ExemploTeste in the `src/test/java` folder:

```java
import static org.junit.Assert.assertTrue;
import org.junit.Test;

public class ExemploTeste {
    @Test
    public void deveRetornarTrueNoExemplo() {
        Exemplo exemplo = new Exemplo();
        assertTrue(exemplo.getExemplo());
    }
}
```

```java
public class Exemplo {
    public boolean getExemplo() {
        return true;
    }
}

public class ExemploTeste {
    public static void main(String[] args) {
        Exemplo exemplo = new Exemplo();
        System.out.println(exemplo.getExemplo()); // Should print true
    }
}
```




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


## Lesson 09 - The Encapsulation Pillar, Conditionals, and Constructor

### **Project Organization**
It's essential to keep the project organized, especially when working with unit tests. Each class should have its own corresponding test class. For example, for the Conta class, we should create a test class called `ContaTeste.`

### *Test Structure Example*

```java 
import org.junit.Test;
import static org.junit.Assert.assertEquals;

public class ContaTeste {
    @Test
    public void deveAtualizarSaldoQuandoOcorrerUmSaque() {
        // Arrange
        Conta pablo = new Conta();
        pablo.depositar(1000);
        // Act
        pablo.sacar(300);
        // Assert
        assertEquals(700, pablo.getSaldo(), 0.01);
    }
}
```

### **Encapsulation**

Encapsulation is a concept that lets you hide the internal implementation of an object. For example, when performing a withdrawal operation, what happens internally should not be visible to the user.

### *Withdrawal Method Example*

```java 
public void sacar(double valor) {
    if (saldo >= valor) {
        saldo -= valor;
    }
}
```

### **Unit Tests**

Unit tests are essential to ensure that each part of the code works as expected. Let's create a test for the transfer operation.

### *Test Structure for Transfer*

```java 
import org.junit.Test;
import static org.junit.Assert.assertEquals;

public class ContaTeste {
    @Test
    public void deveAtualizarSaldoQuandoOcorrerUmaTransferencia() {
        // Arrange
        Conta pablo = new Conta();
        Conta maria = new Conta();
        pablo.depositar(1000);
        // Act
        pablo.transferir(maria, 500);
        // Assert
        assertEquals(500, pablo.getSaldo(), 0.01);
    }
}
```

### **Conditionals**
Conditionals are used to check whether certain conditions are met before performing an action. For example, when withdrawing money, we must check whether the balance is sufficient.

### *Conditional Example in the Withdrawal Method*

```java
public boolean sacar(double valor) {
    if (saldo >= valor) {
        saldo -= valor;
        return true;
    }
    return false;
}
```

```java
public class TesteEncapsulamento {
    public static void main(String[] args) {
        System.out.println("--- TEST 1: DEPOSIT AND WITHDRAWAL ---");
        Conta conta = new Conta();
        conta.depositar(1000);
        System.out.println("Initial balance: R$ " + conta.getSaldo());
        
        // Valid withdrawal attempt
        boolean sucessoSaque = conta.sacar(300);
        System.out.println("Withdrawal of R$ 300 authorized? " + sucessoSaque); 
        System.out.println("Balance after withdrawal: R$ " + conta.getSaldo()); 
        
        // Invalid withdrawal attempt (insufficient balance)
        boolean falhaSaque = conta.sacar(5000);
        System.out.println("\nWithdrawal of R$ 5000 authorized? " + falhaSaque);
        
        System.out.println("\n--- TEST 2: TRANSFER ---");
        Conta pablo = new Conta();
        Conta maria = new Conta();
        pablo.depositar(1000);
        
        System.out.println("Transferring R$ 500 from Pablo to Maria...");
        pablo.transferir(maria, 500);
        
        System.out.println("Pablo's balance: R$ " + pablo.getSaldo()); // Should be 500
        System.out.println("Maria's balance: R$ " + maria.getSaldo()); // Should be 500
    }
}

// Encapsulated implementation of Conta
class Conta {
    // The 'private' modifier ensures Encapsulation
    private double saldo;

    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    public boolean sacar(double valor) {
        // Conditional that protects the integrity of the data
        if (this.saldo >= valor && valor > 0) {
            this.saldo -= valor;
            return true;
        }
        return false;
    }

    public boolean transferir(Conta destino, double valor) {
        // Reusing the encapsulated logic
        if (this.sacar(valor)) {
            destino.depositar(valor);
            return true;
        }
        return false;
    }

    // Method for safely reading the balance
    public double getSaldo() {
        return this.saldo;
    }
}
```

### **Creating Getter and Setter Methods**
To access and modify private attributes, we use getter and setter methods. Let's see how this works in practice:

### *Getter Example*

```java 
public class Conta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }
}
```

### *Setter Example*

```java 
public class Conta {
    private int numero;

    public void setNumero(int numero) {
        this.numero = numero;
    }
}
```

### Constructors

Constructors are special methods that let you initialize objects. We can have multiple constructors for different scenarios. See an example:

### *Constructor Example*

```java 
public class Conta {
    private int numero;
    private double saldo;

    public Conta(int numero) {
        this.numero = numero;
    }

    public Conta(int numero, double saldoInicial) {
        this.numero = numero;
        this.saldo = saldoInicial;
    }
}
```

### The Importance of Encapsulation
Encapsulation not only protects the data but also improves the readability and maintainability of the code. By hiding the internal implementation, we ensure that other parts of the code interact with the class only through its public interface.

### Final Considerations
When implementing getters and setters, use them wisely. Not all attributes should be directly accessible or modifiable. Encapsulation is a powerful tool that, when used correctly, can lead to a more robust and secure software design.

```java 
public class TesteGettersSetters {
    public static void main(String[] args) {
        System.out.println("--- TEST 1: CONSTRUCTOR WITH 1 PARAMETER ---");
        Conta conta1 = new Conta(123);
        System.out.println("Account created! Number: " + conta1.getNumero() + " | Initial balance: R$ " + conta1.getSaldo());

        System.out.println("\n--- TEST 2: CONSTRUCTOR WITH 2 PARAMETERS ---");
        Conta conta2 = new Conta(456, 500.0);
        System.out.println("Account created! Number: " + conta2.getNumero() + " | Initial balance: R$ " + conta2.getSaldo());

        System.out.println("\n--- TEST 3: USING THE SETTER AND GETTER ---");
        System.out.println("Old number of account 1: " + conta1.getNumero());
        conta1.setNumero(999);
        System.out.println("Number of account 1 changed to: " + conta1.getNumero());

        System.out.println("\n--- TEST 4: ENCAPSULATION IN PRACTICE ---");
        conta1.depositar(1000);
        System.out.println("Deposit of R$ 1000 made. New balance: R$ " + conta1.getSaldo());
        
        conta1.depositar(-200); // Invalid deposit attempt
        System.out.println("Attempt to deposit R$ -200 (ignored). Current balance: R$ " + conta1.getSaldo());
    }
}

// Implementation of the class with its methods
class Conta {
    private int numero;
    private double saldo;

    // Constructor 1
    public Conta(int numero) {
        this.numero = numero;
        this.saldo = 0.0;
    }

    // Constructor 2 (Overload)
    public Conta(int numero, double saldoInicial) {
        this.numero = numero;
        this.saldo = saldoInicial;
    }

    // Getter for reading the number
    public int getNumero() {
        return this.numero;
    }

    // Setter for changing the number
    public void setNumero(int numero) {
        this.numero = numero;
    }

    // Getter for reading the balance
    public double getSaldo() {
        return this.saldo;
    }

    // We do not create a setSaldo()! The change happens via business rule:
    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }
}
```
##  Second Project - Naruto - Ninja Battle

In this exercise, we will model and simulate a battle between two ninjas. Read the rules carefully and turn everything that is being requested into Java classes, respecting the OO principles we have seen so far.

## Lesson 10 - The Inheritance Pillar and the Composition Attribute

**Project Review**

Before we begin, let's quickly review our current project:

We have a `Conta` class with the attributes `numero` and `saldo`.
The `Conta` class has methods to withdraw, deposit, and transfer.

### Project Structure
### *Creating a New Project*

Go to `File > New > Project` and follow the instructions to create a new project.   
Create a directory for the test classes and mark it as such.

### *Conta Class*

The Conta class should have the following attributes:  
`private int numero;`  
`private double saldo;`  

Constructors:
One that takes only the account number.  
Another that takes the number and the initial balance.  

Methods for operations:
>sacar(), depositar(), transferir().

### Introducing the Pessoa Class

To represent the account holder, we'll create a Pessoa class:

Attributes of the Pessoa class:
>private String nome;  
private String cpf;  
private String rg;

### *Implementation of the Pessoa Class*

```java 
public class Pessoa {
    private String nome;
    private String cpf;
    private String rg;

    // Getters and Setters
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }
    public String getRg() { return rg; }
    public void setRg(String rg) { this.rg = rg; }
}
```
Updating the Conta Class

Now, let's update the Conta class to include an attribute of type Pessoa:

Add `private Pessoa titular;`.

Modify the constructors to accept a `Pessoa` object.

### Adjustments to the Tests
With the new structure, it will be necessary to adjust the unit tests of the `Conta` class to include the holder:

Create a `Pessoa` object for each test.

### Implementing the Funcionario Class

Now, let's create a `Funcionario` class that inherits from Pessoa:

### *Attributes of the Funcionario class:*
>private double salario;  
private String matricula;

### *Implementation of the Funcionario Class*

```java
public class Funcionario extends Pessoa {
    private double salario;
    private String matricula;

    public double getSalarioComBonificacao() {
        return salario * 1.1; // 10% bonus
    }
}
```

### Testing the Funcionario Class
Create tests to validate the bonus calculation:

Test Scenario:
Check whether the salary with the bonus is correct.

### Test Example
```java 
@Test
public void deveCalcularSalarioComBonificacao() {
    Funcionario funcionario = new Funcionario();
    funcionario.setSalario(1000);
    double salarioComBonificacao = funcionario.getSalarioComBonificacao();
    assertEquals(1100, salarioComBonificacao, 0.01);
}
```

```java
public class TesteFuncionario {
    public static void main(String[] args) {
        Funcionario funcionario = new Funcionario();
        funcionario.setSalario(1000);
        System.out.println("Salary with bonus: " + funcionario.getSalarioComBonificacao());
    }
}
```

## Lesson 11 - Polymorphism

### Inheritance Review
In the previous lesson, we discussed inheritance, where the Funcionario class inherits from the Pessoa class, and the Gerente and Vendedor classes inherit from Funcionario. This structure lets Gerente and Vendedor be specialized types of Funcionario.

### Static Polymorphism
Method Overloading
Static polymorphism, also known as overloading, occurs when two or more methods have the same name but different signatures. For example:

```java 
public class Funcionario {
    private double salario;

    public double getSalarioComBonus() {
        return salario + 100; // Default bonus
    }

    public double getSalarioComBonus(double percentual) {
        return salario + (salario * percentual / 100); // Dynamic bonus
    }
}
```

### Dynamic Polymorphism

Method Overriding
Dynamic polymorphism occurs when a child class overrides a method of the parent class. For example, a Gerente can have a different salary calculation:

```java
public class Gerente extends Funcionario {
    private boolean gerenteRegional;

    @Override
    public double getSalarioComBonus() {
        if (this.gerenteRegional) {
            return super.getSalarioComBonus(20); // 20% bonus for regional managers
        }
        return super.getSalarioComBonus(); // Default bonus
    }
}
```
### Usage Example in Reports

We can create a method that prints data from different types of employees:

```java 
public void imprimirDados(Funcionario funcionario) {
    System.out.println("Name: " + funcionario.getNome());
    System.out.println("Salary: " + funcionario.getSalario());
    System.out.println("Salary with Bonus: " + funcionario.getSalarioComBonus());
}
```

```java
public class PolimorfismoExemplo {
    public static void main(String[] args) {
        Funcionario funcionario = new Funcionario();
        funcionario.setSalario(1000);
        System.out.println("Salary with Default Bonus: " + funcionario.getSalarioComBonus());
        System.out.println("Salary with Dynamic Bonus (15%): " + funcionario.getSalarioComBonus(15));

        Gerente gerente = new Gerente();
        gerente.setSalario(2000);
        gerente.setGerenteRegional(true);
        System.out.println("Salary with Bonus for Regional Manager (20%): " + gerente.getSalarioComBonus());
    }
}
```

## Project - Transfer Market
>The submitted solution must contain unit tests with the following names:  
deveSerPossivelNegociarUmGoleiroComUmClubeQueTemSaldoEmCaixa  
naoDeveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMenorQueASua  
naoDeveSerPossivelNegociarPorFaltaDeCaixaDisponivel  
deveCalcularCorretamenteOPrecoDoMeioCampoComMenosDeTrintaAnos  
deveCalcularCorretamenteOPrecoDoMeioCampoComMaisDeTrintaAnos 


## Lesson 12 - Array and Debug

### What is an Array?

An Array is a data structure that lets you store multiple values of the same type in a single variable. The main characteristics of Arrays are:

>1. Fixed Size
The size of an Array is defined at the moment it is created and cannot be changed afterward. For example, an Array of size 5 can store 5 elements.  

>2. Positional Access
Elements are accessed through indices, which start at 0. So, for an Array of size 5, the indices go from 0 to 4.

>3. Homogeneous Type
All elements of an Array must be of the same type. For example, an Array of integers cannot contain Strings or other data types.

### *Creating an Array in Java*
To create an Array in Java, we use the following syntax:

```java 
char[] nomePablo = new char[5];
```
In this example, we are creating an Array of characters with 5 positions.

### *Assigning Values*
To assign values to an Array, we use the following syntax:
```java 
nomePablo[0] = 'P';
nomePablo[1] = 'A';
nomePablo[2] = 'B';
nomePablo[3] = 'L';
nomePablo[4] = 'O';
```

### *Printing Values*
To print the values of an Array, we use:
```java
System.out.println(nomePablo[0]); // Prints 'P'
```

### *Integer Array Example*
```java
int[] numeros = new int[5];
numeros[0] = 5;
numeros[1] = 4;
numeros[2] = 3;
numeros[3] = 2;
numeros[4] = 1;
System.out.println(numeros[0]); // Prints 5
```

### *String Array Example*
```java
String[] nomes = new String[2];
nomes[0] = "Pablo";
nomes[1] = "Oliveira";
System.out.println(nomes[0] + " " + nomes[1]); // Prints 'Pablo Oliveira'
```

### Common Errors
A common error when working with Arrays is accessing an index that does not exist:

`ArrayIndexOutOfBoundsException`: This happens when we try to access an index outside the defined size of the Array.

### Using Debug
The Debug feature lets you run your code step by step, analyzing the state of the variables at each stage. To use Debug:

`Place a breakpoint on the desired line.` 
`Run the program in Debug mode.`   
`Use the step-by-step options to navigate through the execution.`

```java
public class ExemploArray {
    public static void main(String[] args) {
        char[] nomePablo = new char[5];
        nomePablo[0] = 'P';
        nomePablo[1] = 'A';
        nomePablo[2] = 'B';
        nomePablo[3] = 'L';
        nomePablo[4] = 'O';
        System.out.println(nomePablo[0]); // Prints 'P'
    }
}
```

```java
public class ExemploNumeros {
    public static void main(String[] args) {
        int[] numeros = new int[5];
        numeros[0] = 5;
        numeros[1] = 4;
        numeros[2] = 3;
        numeros[3] = 2;
        numeros[4] = 1;
        System.out.println(numeros[0]); // Prints 5
    }
}
```

```java
public class ExemploNomes {
    public static void main(String[] args) {
        String[] nomes = new String[2];
        nomes[0] = "Pablo";
        nomes[1] = "Oliveira";
        System.out.println(nomes[0] + " " + nomes[1]); // Prints 'Pablo Oliveira'
    }
}
```


## Lesson 13 - For Loop and Debug

### What is a For Loop?
`A for loop is a repetition structure that lets you run a block of code several times, as long as a condition is true. It is made up of three main parts:`

`Initialization`: Defines the loop's control variable.   
`Condition`: Determines when the loop should stop.   
`Increment`: Updates the control variable after each iteration.  
Structure of the For Loop
The basic syntax of the for loop is:

```java
for(initialization; condition; increment) {
    // code to be executed
}
```

### Basic For Loop Example
Let's create a simple example of a for loop that prints numbers from 1 to 5:

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i <= 5; i++) {
            System.out.println(i);
        }
    }
}
```

### Iterating over Arrays
Now, let's apply the for loop to go through an array of characters. Suppose we have an array with the name "Pablo":

```java
char[] nome = {'P', 'a', 'b', 'l', 'o'};
for(int i = 0; i < nome.length; i++) {
    System.out.println(nome[i]);
}
```

### `Important`: Index Access
It's crucial to remember that array indices start at 0. Therefore, when iterating over an array, we must make sure the loop condition does not go beyond the array's size.

### Debugging the For Loop
Using debug is an excellent way to understand how the for loop works. You can add breakpoints and follow the code execution step by step. This helps identify problems, such as accessing indices outside the array's bounds.

### Debug Example
When debugging the for loop, you can observe:

`The value of the control variable in each iteration.`  
`The condition that determines whether the loop continues.`  
`What happens when the condition is no longer true.`

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i <= 5; i++) {
            System.out.println(i);
        }
    }
}
```

```java
public class IterarArray {
    public static void main(String[] args) {
        char[] nome = {'P', 'a', 'b', 'l', 'o'};
        for(int i = 0; i < nome.length; i++) {
            System.out.println(nome[i]);
        }
    }
}
```


## Lesson 14 - While Loop and Debug

### Determinate WHILE Loop
The WHILE loop can be used similarly to the FOR loop, but it has a different structure. Let's look at an example of a determinate WHILE:

### *Determinate WHILE Example*

```java 
int indiceWhile = 0;
while (indiceWhile < 5) {
    System.out.println(indiceWhile);
    indiceWhile++;
}
```
In this example, the WHILE loop prints the index value as long as it is less than 5. It's important to remember that if we don't increment the index, the loop will enter an infinite loop.

### Indeterminate WHILE Loop
WHILE is ideal for situations where the number of iterations is not known in advance. A classic example is generating the Fibonacci sequence.

### *Indeterminate WHILE Example*

```java 
int anterior1 = 0;
int anterior2 = 1;
int proximo = 0;
int limite = 100;

System.out.println(anterior1);
System.out.println(anterior2);

while (proximo < limite) {
    proximo = anterior1 + anterior2;
    System.out.println(proximo);
    anterior1 = anterior2;
    anterior2 = proximo;
}
```
In this code, we print the Fibonacci sequence until the next number is greater than 100. The loop continues until the condition is satisfied, demonstrating its indeterminate nature.

### Debugging

When using debug, we can follow the loop's execution and understand how the variables change in each iteration. It's an essential tool for identifying problems, such as infinite loops.

```java
public class WhileDeterminado {
    public static void main(String[] args) {
        int indiceWhile = 0;
        while (indiceWhile < 5) {
            System.out.println(indiceWhile);
            indiceWhile++;
        }
    }
}
```

```java
public class WhileIndeterminado {
    public static void main(String[] args) {
        int anterior1 = 0;
        int anterior2 = 1;
        int proximo = 0;
        int limite = 100;

        System.out.println(anterior1);
        System.out.println(anterior2);

        while (proximo < limite) {
            proximo = anterior1 + anterior2;
            System.out.println(proximo);
            anterior1 = anterior2;
            anterior2 = proximo;
        }
    }
}
```

## Lesson 15 - Lists and Debug

### *Creating a List*

To start, let's create a list of strings. In Java, we use the `ArrayList` class for this:

```java
import java.util.ArrayList;
import java.util.List;

public class ExemplosListas {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>();
    }
}
```

### Adding Elements
To add elements to the list, we use the `add` method:

```java
nomes.add("Pablo");
nomes.add("César");
```

We can check the size of the list with the `size` method:
```java
System.out.println(nomes.size()); // Output: 2
```
### *Printing Elements*
To print a specific element, we use the `get` method, which takes the element's index:

```java
System.out.println(nomes.get(1)); // Output: César
```

### *Using a Loop to Print*
To print all the elements of the list, we can use a `for` loop:

```java 
for (int i = 0; i < nomes.size(); i++) {
    System.out.println(nomes.get(i));
}
```
Or, more elegantly, we can use the `for-each` loop:

```java
for (String nome : nomes) {
    System.out.println(nome);
}
```

### *Removing Elements*
To remove an element, we use the `remove` method, passing the index of the element to be removed:

```java
nomes.remove(1); // Removes the element at position 1
```

### *Clearing the List*
We can clear all the elements of the list with the `clear` method:

```java 
nomes.clear();
```

```java
import java.util.ArrayList;
import java.util.List;

public class ExemplosListas {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>();
        nomes.add("Pablo");
        nomes.add("César");
        System.out.println(nomes.size()); // Output: 2
        System.out.println(nomes.get(1)); // Output: César
        for (String nome : nomes) {
            System.out.println(nome);
        }
        nomes.remove(1); // Removes the element at position 1
        System.out.println(nomes.size()); // Output: 1
    }
}
```

## Lesson 16 - Map and Debug

### What is a Map?

A map is a data structure that associates keys with values. In Java, the `Map` interface and its implementations, such as `HashMap`, are widely used to store key-value pairs.

### Creating a Map

To create a map, we use the following syntax:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
    }
}
```
Here, we are creating a map where the key is of type `Integer` (jersey number) and the value is of type `String` (player's name).

### *Adding Elements*
To add elements to a map, we use the `put()` method, which takes a key and a value:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");
    }
}
```

### *Fetching Elements*
To fetch an element in the map, we use the `get()` method, passing the corresponding key:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(10, "D'Alessandro");
        String nome = jogadores.get(10); // Returns "D'Alessandro"
    }
}
```

### *Fetch Example*

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(10, "D'Alessandro");
        String nomeEsperado = "D'Alessandro";
        String nomeCorrespondente = jogadores.get(10);
        assert nomeEsperado.equals(nomeCorrespondente);
    }
}
```

### *Deleting Elements*
To remove an element from the map, we use the `remove()` method:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(10, "D'Alessandro");
        jogadores.remove(10); // Removes the player with key 10
    }
}
```

### *Iterating Over a Map*
To iterate over the elements of a map, we can use a `for` loop:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");
        for (Integer chave : jogadores.keySet()) {
            System.out.println("Jersey " + chave + ", Name: " + jogadores.get(chave));
        }
    }
}
```

### *ContainsKey and ContainsValue Methods*
We can check whether a key or value exists in the map using the `containsKey()` and `containsValue()` methods:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(9, "Fernandão");
        boolean temJogador = jogadores.containsKey(9); // Returns true
        boolean temDali = jogadores.containsValue("D'Alessandro"); // Returns false
    }
}
```

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");

        // Fetching a player
        String nome = jogadores.get(10);
        System.out.println("Player with jersey 10: " + nome);

        // Iterating over the map
        for (Integer chave : jogadores.keySet()) {
            System.out.println("Jersey " + chave + ", Name: " + jogadores.get(chave));
        }
    }
}
```


## Project - Space Exploration

Due to tragic events that occurred on planet Earth, the human race faced a shortage of natural resources in its home habitat and was forced to explore other planets in search of these resources. The goal of the assignment is to simulate this chaotic scenario.

## Lesson 17 - Interfaces

### What are Interfaces?
Interfaces in Java are contracts that define a set of methods a class must implement. They allow abstraction and the implementation of specific functionality without worrying about the implementation details.

### Creating the Project

To start, we'll create a new Java project:

Open your IDE and select `File > New > Project`.
Choose Java and click `Next` until you create a project called `exemplo_interface`.
Create a `src` directory and a `teste` directory for the unit tests.

### Structure of the Celular Class

Let's create a class called Celular with the following attributes and methods:

Attributes:
`private String nome;`  
`private double nivelBateria;` (initialized at 100%)  

Methods:
`public Celular(String nome)` - Constructor to initialize the name.  
`public void chamar() `- Method that consumes 2% of the battery when making a call.  
`public String getNome()` - Method to get the phone's name.  
`public double getNivelBateria()` - Method to get the battery level.

### Example Implementation of the Celular Class

```java
public class Celular {
    private String nome;
    private double nivelBateria;
    private static final double CUSTO_ENERGIA_LIGACAO = 2;

    public Celular(String nome) {
        this.nome = nome;
        this.nivelBateria = 100;
    }

    public void chamar() {
        this.nivelBateria -= CUSTO_ENERGIA_LIGACAO;
    }

    public String getNome() {
        return nome;
    }

    public double getNivelBateria() {
        return nivelBateria;
    }
}
```

### Unit Tests
We create a test class called `CelularTeste` to validate the behavior of the `chamar` method. The scenarios to be tested are:

The battery level should decrease when making a call.
The battery level should decrease proportionally when making multiple calls.
### Unit Test Example

```java 
import static org.junit.Assert.*;
import org.junit.Test;

public class CelularTeste {
    @Test
    public void testChamar() {
        Celular nokia = new Celular("Nokia 5120");
        nokia.chamar();
        assertEquals(98, nokia.getNivelBateria(), 0.01);
    }
}
```

### Implementing the Camera Interface

Now, we'll create an interface called `Camera` that defines the methods a phone with a camera must implement:

`void ativarCamera();`  
`void desativarCamera();`  
`void capturarFoto();`

### Example Implementation of the Camera Interface

```java
public interface Camera {
    void ativarCamera();
    void desativarCamera();
    void capturarFoto();
}
```

### Nokia Class with Camera
The `Nokia6101` class will extend `Celular` and implement the `Camera` interface:

Attributes:  
`private boolean cameraAtiva;`  
`private static final double CUSTO_ENERGIA_FOTO = 1;`  

Methods:
Implementation of the `Camera` interface methods.

### Unit Tests for the Nokia6101 Class

In the test class for `Nokia6101`, we should validate:

Whether the camera is activated and deactivated correctly.
Whether the battery level is updated when capturing photos.

### Example Implementation of the Nokia6101 Class

```java
public class Nokia6101 extends Celular implements Camera {
    private boolean cameraAtiva;

    public Nokia6101(String nome) {
        super(nome);
    }

    public void ativarCamera() {
        cameraAtiva = true;
    }

    public void desativarCamera() {
        cameraAtiva = false;
    }

    public void capturarFoto() {
        if (cameraAtiva) {
            this.nivelBateria -= CUSTO_ENERGIA_FOTO;
        }
    }
}
```


### Unit Test Example for Nokia6101

```java
import static org.junit.Assert.*;
import org.junit.Test;

public class Nokia6101Teste {
    @Test
    public void testAtivarCamera() {
        Nokia6101 nokia = new Nokia6101("Nokia 6101");
        nokia.ativarCamera();
        assertTrue(nokia.isCameraAtiva());
    }
}
```

```java
public class TesteCelular {
    public static void main(String[] args) {
        Celular nokia = new Celular("Nokia 5120");
        nokia.chamar();
        System.out.println("Battery level after call: " + nokia.getNivelBateria());
    }
}
```

```java
public class TesteNokia6101 {
    public static void main(String[] args) {
        Nokia6101 nokia = new Nokia6101("Nokia 6101");
        nokia.ativarCamera();
        nokia.capturarFoto();
        System.out.println("Battery level after capturing photo: " + nokia.getNivelBateria());
    }
}
```

## Lesson 18 - Abstract Class and Abstract Method

### What is an Abstract Class?

An abstract class is a class that cannot be instantiated directly. It serves as a template for other classes, which will inherit its characteristics and behaviors. In the example we used, the `Celular` class is an abstract class, while `Galaxy S20` and `Nokia` are concrete classes that extend it.

### Abstract Class Example
To define an abstract class in Java, we use the `abstract` keyword:

```java
public abstract class Celular {
    // Common attributes and methods
}
```

### Abstract Method
An abstract method is a method that has no implementation in the abstract class. Subclasses are required to implement this method. For example, we can define an abstract method `conectarOperadora` in the `Celular` class:

### Abstract Method Example

```java
public abstract void conectarOperadora();
```

### Class Hierarchy
In the class hierarchy, `Celular` is an abstraction, and the concrete classes, such as `Galaxy` S20 and `Nokia`, must implement the abstract methods defined in the parent class. This ensures that all phones have the functionality to connect to a carrier, but each one can implement it differently.

### Implementation in Subclasses

```java 
public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        // Specific implementation for Galaxy S20
    }
}

public class Nokia extends Celular {
    @Override
    public void conectarOperadora() {
        // Specific implementation for Nokia
    }
}
```

```java
public abstract class Celular {
    public abstract void conectarOperadora();
}

public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Connecting Galaxy S20 to the carrier.");
    }
}

public class Nokia extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Connecting Nokia to the carrier.");
    }
}

public class Main {
    public static void main(String[] args) {
        Celular galaxy = new GalaxyS20();
        galaxy.conectarOperadora();
        Celular nokia = new Nokia();
        nokia.conectarOperadora();
    }
}
```


## Project - Army Manager

You will be responsible for building a system that simulates the costs of military missions, which must follow the rules below.

## Lesson 19 - Enum

### What is an Enum?

An Enum, or enumerator, is a data structure that lets you define a fixed set of constants. In Java, this is useful for representing specific types of objects, such as device types.

### Structure of the Operadora Class

The Operadora class will be responsible for connecting devices and keeping a count of how many are connected. Let's implement the class with the following methods:

`conectarAparelho(Celular celular)`: connects a device to the carrier.  
`getQuantidadeAparelhos()`: returns the number of connected devices.

### Implementation of the Operadora Class

```java
import java.util.ArrayList;
import java.util.List;

public class Operadora {
    private List<Celular> aparelhosComunsConectados;
    private List<Celular> smartphonesConectados;

    public Operadora() {
        this.aparelhosComunsConectados = new ArrayList<>();
        this.smartphonesConectados = new ArrayList<>();
    }

    public void conectarAparelho(Celular celular) {
        if (celular.getTipoAparelho() == TipoAparelho.COMUM) {
            aparelhosComunsConectados.add(celular);
        } else if (celular.getTipoAparelho() == TipoAparelho.SMARTPHONE) {
            smartphonesConectados.add(celular);
        }
    }

    public int getQuantidadeAparelhos() {
        return aparelhosComunsConectados.size() + smartphonesConectados.size();
    }
}
```

### Creating the Celular Class

The Celular class will have a method that reports the device type. Let's define a constructor that takes the device type and a `getTipoAparelho()` method that returns this type.

### Implementation of the Celular Class

```java
public class Celular {
    private TipoAparelho tipoAparelho;

    public Celular(TipoAparelho tipoAparelho) {
        this.tipoAparelho = tipoAparelho;
    }

    public TipoAparelho getTipoAparelho() {
        return tipoAparelho;
    }
}
```
### Defining the TipoAparelho Enum
Now, let's define the Enum that will represent the device types.

### Implementation of the TipoAparelho Enum

```java
public enum TipoAparelho {
    COMUM,
    SMARTPHONE
}
```

### Testing the Implementation
To make sure our implementation is working, we can create unit tests that verify whether the number of connected devices is correct after the connections.

### Test Example

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class OperadoraTest {
    @Test
    public void testConectarAparelho() {
        Operadora operadora = new Operadora();
        Celular nokia = new Celular(TipoAparelho.COMUM);
        Celular galaxy = new Celular(TipoAparelho.SMARTPHONE);

        operadora.conectarAparelho(nokia);
        operadora.conectarAparelho(galaxy);

        assertEquals(2, operadora.getQuantidadeAparelhos());
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Operadora operadora = new Operadora();
        Celular nokia = new Celular(TipoAparelho.COMUM);
        Celular galaxy = new Celular(TipoAparelho.SMARTPHONE);

        operadora.conectarAparelho(nokia);
        operadora.conectarAparelho(galaxy);

        System.out.println("Number of connected devices: " + operadora.getQuantidadeAparelhos());
    }
}
```

## Lesson 20 - Exceptions

### What are Exceptions?
Exceptions are errors that occur during the execution of a program. In Java, these errors are treated as exceptions, and proper handling is essential to avoid the unexpected termination of the program.

### Code Example

Let's create a simple example to illustrate how exceptions work:

### Creating the Class

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Start of method 1");
        metodo2();
        System.out.println("End of method 1");
    }

    public static void metodo2() {
        System.out.println("Start of method 2");
        int resultado = 10 / 0; // This will cause an exception
        System.out.println("Result: " + resultado);
    }
}
```

### Handling Exceptions with Try-Catch
To handle the exception that occurs when trying to divide by zero, we use the `try-catch` block:

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Start of method 1");
        try {
            metodo2();
        } catch (ArithmeticException e) {
            System.out.println("There was an error calculating 10 / 0");
        }
        System.out.println("End of method 1");
    }

    public static void metodo2() {
        System.out.println("Start of method 2");
        int resultado = 10 / 0; // This will cause an exception
        System.out.println("Result: " + resultado);
    }
}
```

### Understanding the Call Stack  
When an exception occurs, Java checks whether there is a handler for it in the call stack:

If there is no handler, the exception is thrown to the method that called the current one.

The process continues until a handler is found or the program is terminated.

### Call Stack Example
If the `metodo2` method throws an exception and there is no handler, control returns to `metodo1`, and so on. If no method in the stack has a handler, the program will be terminated.

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Start of method 1");
        try {
            metodo2();
        } catch (ArithmeticException e) {
            System.out.println("There was an error calculating 10 / 0");
        }
        System.out.println("End of method 1");
    }

    public static void metodo2() {
        System.out.println("Start of method 2");
        int resultado = 10 / 0; // This will cause an exception
        System.out.println("Result: " + resultado);
    }
}
```

## Project - Dictionary

In this exercise, we will model a dictionary that stores words in Portuguese and their respective translation into English, as well as words in English and their equivalent in Portuguese.
