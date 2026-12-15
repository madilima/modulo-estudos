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