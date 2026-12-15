## Aula 12 - Array e Debug

### O que é um Array?

Um Array é uma estrutura de dados que permite armazenar múltiplos valores do mesmo tipo em uma única variável. As principais características dos Arrays são:

>1. Tamanho Fixo
O tamanho de um Array é definido no momento de sua criação e não pode ser alterado posteriormente. Por exemplo, um Array de tamanho 5 pode armazenar 5 elementos.  

>2. Acesso Posicional
Os elementos são acessados por meio de índices, que começam em 0. Assim, para um Array de tamanho 5, os índices vão de 0 a 4.

>3. Tipo Homogêneo
Todos os elementos de um Array devem ser do mesmo tipo. Por exemplo, um Array de inteiros não pode conter Strings ou outros tipos de dados.

### *Criando um Array em Java*
Para criar um Array em Java, utilizamos a seguinte sintaxe:

```java 
char[] nomePablo = new char[5];
```
Neste exemplo, estamos criando um Array de caracteres com 5 posições.

### *Atribuindo Valores*
Para atribuir valores a um Array, utilizamos a seguinte sintaxe:
```java 
nomePablo[0] = 'P';
nomePablo[1] = 'A';
nomePablo[2] = 'B';
nomePablo[3] = 'L';
nomePablo[4] = 'O';
```

### *Imprimindo Valores*
Para imprimir os valores de um Array, utilizamos:
```java
System.out.println(nomePablo[0]); // Imprime 'P'
```

### *Exemplo de Array de Inteiros*
```java
int[] numeros = new int[5];
numeros[0] = 5;
numeros[1] = 4;
numeros[2] = 3;
numeros[3] = 2;
numeros[4] = 1;
System.out.println(numeros[0]); // Imprime 5
```

### *Exemplo de Array de Strings*
```java
String[] nomes = new String[2];
nomes[0] = "Pablo";
nomes[1] = "Oliveira";
System.out.println(nomes[0] + " " + nomes[1]); // Imprime 'Pablo Oliveira'
```

### Erros Comuns
Um erro comum ao trabalhar com Arrays é acessar um índice que não existe:

`ArrayIndexOutOfBoundsException`: Isso ocorre quando tentamos acessar um índice fora do tamanho definido do Array.

### Utilizando Debug
A funcionalidade de Debug permite que você execute seu código passo a passo, analisando o estado das variáveis em cada etapa. Para usar o Debug:

`Coloque um breakpoint na linha desejada.` 
`Execute o programa em modo Debug.`   
`Utilize as opções de passo a passo para navegar pela execução.`

```java
public class ExemploArray {
    public static void main(String[] args) {
        char[] nomePablo = new char[5];
        nomePablo[0] = 'P';
        nomePablo[1] = 'A';
        nomePablo[2] = 'B';
        nomePablo[3] = 'L';
        nomePablo[4] = 'O';
        System.out.println(nomePablo[0]); // Imprime 'P'
    }
}
```

```java
public class ExemploNumeros {
    public static void main(String[] args) {
        int[] numeros = new int[5];
        numeros[0] = 5;
        numeros[1] = 4;
        numeros[2] = 3;
        numeros[3] = 2;
        numeros[4] = 1;
        System.out.println(numeros[0]); // Imprime 5
    }
}
```

```java
public class ExemploNomes {
    public static void main(String[] args) {
        String[] nomes = new String[2];
        nomes[0] = "Pablo";
        nomes[1] = "Oliveira";
        System.out.println(nomes[0] + " " + nomes[1]); // Imprime 'Pablo Oliveira'
    }
}
```