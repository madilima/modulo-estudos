## Lesson 02 - Variables and Primitive Types

```java
public class Exemplo {
    public static void main(String[] args) {
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
    }
}
```

### Comments

```java
// This is a single-line comment
/* This is a
multi-line comment */
```

`Primitive Types in Java
int: Whole numbers.
double: Numbers with decimal places.
boolean: True or false values.
char: A single character.`

```java
public class Exemplo {
    public static void main(String[] args) {
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```

### Copying Values between Variables

```java
public class Exemplo {
    public static void main(String[] args) {
        int i = 2;
        int j = i;
        i = 3;
        System.out.println(i);
        System.out.println(j);
    }
}
``` 

### Type Conversion

```java
public class Exemplo {
    public static void main(String[] args) {
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
    }
}
```

### Working with Strings

```java
public class Exemplo {
    public static void main(String[] args) {
        String nome = "Pablo Oliveira";
        System.out.println(nome);
    }
}


public class Exemplo {
    public static void main(String[] args) {
        // 1. Value Assignment Test
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
        
        // 2. Type Conversion (Casting) Test
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
        
        // 3. Calculation with Variables Test
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```