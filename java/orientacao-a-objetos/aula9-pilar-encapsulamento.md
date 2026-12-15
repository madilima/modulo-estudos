 ## Aula 09 - Pilar de Encapsulamento, Condicionais e Construtor

### **Organização do Projeto**
É fundamental manter o projeto organizado, especialmente ao trabalhar com testes unitários. Cada classe deve ter sua própria classe de teste correspondente. Por exemplo, para a classe Conta, devemos criar uma classe de teste chamada `ContaTeste.`

### *Exemplo de Estrutura de Teste*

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

### **Encapsulamento**

O encapsulamento é um conceito que permite ocultar a implementação interna de um objeto. Por exemplo, ao realizar uma operação de saque, o que acontece internamente não deve ser visível para o usuário.

### *Exemplo de Método de Saque*

```java 
public void sacar(double valor) {
    if (saldo >= valor) {
        saldo -= valor;
    }
}
```

### **Testes Unitários**

Os testes unitários são essenciais para garantir que cada parte do código funcione como esperado. Vamos criar um teste para a operação de transferência.

### *Estrutura de Teste para Transferência*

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

### **Condicionais**
As condicionais são usadas para verificar se certas condições são atendidas antes de executar uma ação. Por exemplo, ao sacar dinheiro, devemos verificar se o saldo é suficiente.

### *Exemplo de Condicional no Método de Saque*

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
        System.out.println("--- TESTE 1: DEPÓSITO E SAQUE ---");
        Conta conta = new Conta();
        conta.depositar(1000);
        System.out.println("Saldo inicial: R$ " + conta.getSaldo());
        
        // Tentativa de saque válido
        boolean sucessoSaque = conta.sacar(300);
        System.out.println("Saque de R$ 300 autorizado? " + sucessoSaque); 
        System.out.println("Saldo após saque: R$ " + conta.getSaldo()); 
        
        // Tentativa de saque inválido (sem saldo)
        boolean falhaSaque = conta.sacar(5000);
        System.out.println("\nSaque de R$ 5000 autorizado? " + falhaSaque);
        
        System.out.println("\n--- TESTE 2: TRANSFERÊNCIA ---");
        Conta pablo = new Conta();
        Conta maria = new Conta();
        pablo.depositar(1000);
        
        System.out.println("Transferindo R$ 500 de Pablo para Maria...");
        pablo.transferir(maria, 500);
        
        System.out.println("Saldo de Pablo: R$ " + pablo.getSaldo()); // Deve ser 500
        System.out.println("Saldo de Maria: R$ " + maria.getSaldo()); // Deve ser 500
    }
}

// Implementação encapsulada da Conta
class Conta {
    // O modificador 'private' garante o Encapsulamento
    private double saldo;

    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    public boolean sacar(double valor) {
        // Condicional que protege a integridade do dado
        if (this.saldo >= valor && valor > 0) {
            this.saldo -= valor;
            return true;
        }
        return false;
    }

    public boolean transferir(Conta destino, double valor) {
        // Reutilizando as lógicas encapsuladas
        if (this.sacar(valor)) {
            destino.depositar(valor);
            return true;
        }
        return false;
    }

    // Método para leitura segura do saldo
    public double getSaldo() {
        return this.saldo;
    }
}
```

### **Criando Métodos Getters e Setters**
Para acessar e modificar atributos privados, utilizamos métodos getters e setters. Vamos ver como isso funciona na prática:

### *Exemplo de Getter*

```java 
public class Conta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }
}
```

### *Exemplo de Setter*

```java 
public class Conta {
    private int numero;

    public void setNumero(int numero) {
        this.numero = numero;
    }
}
```

### Construtores

Os construtores são métodos especiais que permitem inicializar objetos. Podemos ter múltiplos construtores para diferentes cenários. Veja um exemplo:

### *Exemplo de Construtor*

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

### Importância do Encapsulamento
O encapsulamento não apenas protege os dados, mas também melhora a legibilidade e a manutenção do código. Ao ocultar a implementação interna, garantimos que outras partes do código interajam com a classe apenas através de sua interface pública.

### Considerações Finais
Ao implementar getters e setters, use-os com sabedoria. Nem todos os atributos devem ser acessíveis ou modificáveis diretamente. O encapsulamento é uma ferramenta poderosa que, quando usada corretamente, pode levar a um design de software mais robusto e seguro.

```java 
public class TesteGettersSetters {
    public static void main(String[] args) {
        System.out.println("--- TESTE 1: CONSTRUTOR COM 1 PARÂMETRO ---");
        Conta conta1 = new Conta(123);
        System.out.println("Conta criada! Número: " + conta1.getNumero() + " | Saldo inicial: R$ " + conta1.getSaldo());

        System.out.println("\n--- TESTE 2: CONSTRUTOR COM 2 PARÂMETROS ---");
        Conta conta2 = new Conta(456, 500.0);
        System.out.println("Conta criada! Número: " + conta2.getNumero() + " | Saldo inicial: R$ " + conta2.getSaldo());

        System.out.println("\n--- TESTE 3: USO DO SETTER E GETTER ---");
        System.out.println("Número antigo da conta 1: " + conta1.getNumero());
        conta1.setNumero(999);
        System.out.println("Número da conta 1 alterado para: " + conta1.getNumero());

        System.out.println("\n--- TESTE 4: ENCAPSULAMENTO NA PRÁTICA ---");
        conta1.depositar(1000);
        System.out.println("Depósito de R$ 1000 realizado. Novo saldo: R$ " + conta1.getSaldo());
        
        conta1.depositar(-200); // Tentativa de depósito inválido
        System.out.println("Tentativa de depositar R$ -200 (ignorado). Saldo atual: R$ " + conta1.getSaldo());
    }
}

// Implementação da classe com seus métodos
class Conta {
    private int numero;
    private double saldo;

    // Construtor 1
    public Conta(int numero) {
        this.numero = numero;
        this.saldo = 0.0;
    }

    // Construtor 2 (Sobrecarga)
    public Conta(int numero, double saldoInicial) {
        this.numero = numero;
        this.saldo = saldoInicial;
    }

    // Getter para leitura do número
    public int getNumero() {
        return this.numero;
    }

    // Setter para alteração do número
    public void setNumero(int numero) {
        this.numero = numero;
    }

    // Getter para leitura do saldo
    public double getSaldo() {
        return this.saldo;
    }

    // Não criamos um setSaldo()! A alteração ocorre via regra de negócio:
    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }
}
```