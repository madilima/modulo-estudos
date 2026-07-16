## Aula 02 - Variáveis e Tipos Primitivos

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

### Comentários

```java
// Este é um comentário de uma linha
/* Este é um comentário
de múltiplas linhas */
```

`Tipos Primitivos em Java
int: Números inteiros.
double: Números com casas decimais.
boolean: Valores verdadeiros ou falsos.
char: Um único caractere.`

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

### Cópia de Valores entre Variáveis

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

### Conversão de Tipos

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

### Trabalhando com Strings

```java
public class Exemplo {
    public static void main(String[] args) {
        String nome = "Pablo Oliveira";
        System.out.println(nome);
    }
}


public class Exemplo {
    public static void main(String[] args) {
        // 1. Teste de Atribuição de Valores
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
        
        // 2. Teste de Conversão de Tipos (Casting)
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
        
        // 3. Teste de Cálculo com Variáveis
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```