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