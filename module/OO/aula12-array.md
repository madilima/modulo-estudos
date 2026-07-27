## Lesson 12 - Array and Debug

### What is an Array?

An Array is a data structure that lets you store multiple values of the same type in a single variable. The main characteristics of Arrays are:

>1. Fixed Size
The size of an Array is defined at the moment it is created and cannot be changed afterward. For example, an Array of size 5 can store 5 elements.  

>2. Positional Access
Elements are accessed through indices, which start at 0. So, for an Array of size 5, the indices go from 0 to 4.

>3. Homogeneous Type
All elements of an Array must be of the same type. For example, an Array of integers cannot contain Strings or other data types.

### *Creating an Array in Java*
To create an Array in Java, we use the following syntax:

```java 
char[] nomePablo = new char[5];
```
In this example, we are creating an Array of characters with 5 positions.

### *Assigning Values*
To assign values to an Array, we use the following syntax:
```java 
nomePablo[0] = 'P';
nomePablo[1] = 'A';
nomePablo[2] = 'B';
nomePablo[3] = 'L';
nomePablo[4] = 'O';
```

### *Printing Values*
To print the values of an Array, we use:
```java
System.out.println(nomePablo[0]); // Prints 'P'
```

### *Integer Array Example*
```java
int[] numeros = new int[5];
numeros[0] = 5;
numeros[1] = 4;
numeros[2] = 3;
numeros[3] = 2;
numeros[4] = 1;
System.out.println(numeros[0]); // Prints 5
```

### *String Array Example*
```java
String[] nomes = new String[2];
nomes[0] = "Pablo";
nomes[1] = "Oliveira";
System.out.println(nomes[0] + " " + nomes[1]); // Prints 'Pablo Oliveira'
```

### Common Errors
A common error when working with Arrays is accessing an index that does not exist:

`ArrayIndexOutOfBoundsException`: This happens when we try to access an index outside the defined size of the Array.

### Using Debug
The Debug feature lets you run your code step by step, analyzing the state of the variables at each stage. To use Debug:

`Place a breakpoint on the desired line.` 
`Run the program in Debug mode.`   
`Use the step-by-step options to navigate through the execution.`

```java
public class ExemploArray {
    public static void main(String[] args) {
        char[] nomePablo = new char[5];
        nomePablo[0] = 'P';
        nomePablo[1] = 'A';
        nomePablo[2] = 'B';
        nomePablo[3] = 'L';
        nomePablo[4] = 'O';
        System.out.println(nomePablo[0]); // Prints 'P'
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
        System.out.println(numeros[0]); // Prints 5
    }
}
```

```java
public class ExemploNomes {
    public static void main(String[] args) {
        String[] nomes = new String[2];
        nomes[0] = "Pablo";
        nomes[1] = "Oliveira";
        System.out.println(nomes[0] + " " + nomes[1]); // Prints 'Pablo Oliveira'
    }
}
```