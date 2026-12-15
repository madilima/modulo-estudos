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