## Aula 20 - Exceptions

### O que são Exceções?
Exceções são erros que ocorrem durante a execução de um programa. Em Java, esses erros são tratados como exceções, e o tratamento adequado é essencial para evitar o encerramento inesperado do programa.

### Exemplo de Código

Vamos criar um exemplo simples para ilustrar como as exceções funcionam:

### Criando a Classe

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Início do método 1");
        metodo2();
        System.out.println("Fim do método 1");
    }

    public static void metodo2() {
        System.out.println("Início do método 2");
        int resultado = 10 / 0; // Isso causará uma exceção
        System.out.println("Resultado: " + resultado);
    }
}
```

### Tratando Exceções com Try-Catch
Para tratar a exceção que ocorre ao tentar dividir por zero, utilizamos o bloco `try-catch`:

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Início do método 1");
        try {
            metodo2();
        } catch (ArithmeticException e) {
            System.out.println("Houve um erro ao calcular 10 / 0");
        }
        System.out.println("Fim do método 1");
    }

    public static void metodo2() {
        System.out.println("Início do método 2");
        int resultado = 10 / 0; // Isso causará uma exceção
        System.out.println("Resultado: " + resultado);
    }
}
```

### Entendendo a Pilha de Chamadas  
Quando ocorre uma exceção, o Java verifica se há um tratamento para ela na pilha de chamadas:

Se não houver tratamento, a exceção é lançada para o método que chamou o atual.

O processo continua até que um tratamento seja encontrado ou o programa seja encerrado.

### Exemplo de Pilha de Chamadas
Se o método `metodo2` lança uma exceção e não há tratamento, o controle volta para `metodo1`, e assim por diante. Se nenhum método na pilha tiver tratamento, o programa será encerrado.

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Início do método 1");
        try {
            metodo2();
        } catch (ArithmeticException e) {
            System.out.println("Houve um erro ao calcular 10 / 0");
        }
        System.out.println("Fim do método 1");
    }

    public static void metodo2() {
        System.out.println("Início do método 2");
        int resultado = 10 / 0; // Isso causará uma exceção
        System.out.println("Resultado: " + resultado);
    }
}
```