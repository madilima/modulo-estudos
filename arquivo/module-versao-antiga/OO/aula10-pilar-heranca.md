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