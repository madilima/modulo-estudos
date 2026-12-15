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