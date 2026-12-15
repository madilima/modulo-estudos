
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