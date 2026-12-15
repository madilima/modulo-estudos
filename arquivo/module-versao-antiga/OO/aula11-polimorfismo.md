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