
## Aula 03 - Operadores Aritméticos

### Constantes em Java

**final double PI = 3.14;**

**PI = 2; // Erro: não é possível atribuir um valor a uma variável final**

Convenções de Nomenclatura
Por convenção, nomes de constantes são escritos em letras maiúsculas, como PI.


### Operadores Aritméticos
Os operadores aritméticos em Java incluem:

`Soma (+)
Subtração (-)
Multiplicação (*)
Divisão (/)
Módulo (%)`

```java
public class OperadoresAritmeticos {
    public static void main(String[] args) {
        int a = 8;
        int b = 3;
        System.out.println("Soma: " + (a + b));
        System.out.println("Subtração: " + (a - b));
        System.out.println("Multiplicação: " + (a * b));
        System.out.println("Divisão: " + (a / b));
        System.out.println("Módulo: " + (a % b));
    }
}
```

### Trabalhando com Números Decimais

```java
public class OperadoresAritmeticosDouble {
    public static void main(String[] args) {
        double x = 2.1;
        double y = 3.2;
        System.out.println("Soma: " + (x + y));
        System.out.println("Subtração: " + (x - y));
        System.out.println("Multiplicação: " + (x * y));
        System.out.println("Divisão: " + (x / y));
        System.out.println("Módulo: " + (y % x));
    }
}


public class TesteOperadores {
    public static void main(String[] args) {
        // 1. Teste com Operadores Inteiros (int)
        System.out.println("--- TESTE COM INTEIROS (int) ---");
        int a = 8;
        int b = 3;
        System.out.println("Soma (8 + 3): " + (a + b));
        System.out.println("Subtração (8 - 3): " + (a - b));
        System.out.println("Multiplicação (8 * 3): " + (a * b));
        System.out.println("Divisão Inteira (8 / 3): " + (a / b));
        System.out.println("Módulo/Resto (8 % 3): " + (a % b));
        
        System.out.println(); // Linha em branco para separar as saídas
        
        // 2. Teste com Operadores Decimais (double)
        System.out.println("--- TESTE COM DECIMAIS (double) ---");
        double x = 2.1;
        double y = 3.2;
        System.out.println("Soma (2.1 + 3.2): " + (x + y));
        System.out.println("Subtração (2.1 - 3.2): " + (x - y));
        System.out.println("Multiplicação (2.1 * 3.2): " + (x * y));
        System.out.println("Divisão Precisa (2.1 / 3.2): " + (x / y));
        System.out.println("Módulo Decimal (3.2 % 2.1): " + (y % x));
    }
}
```