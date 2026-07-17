## Aula 13 - Laço For e Debug

### O que é um Laço For?
`Um laço for é uma estrutura de repetição que permite executar um bloco de código várias vezes, enquanto uma condição for verdadeira. Ele é composto por três partes principais:`

`Inicialização`: Define a variável de controle do laço.   
`Condição`: Determina quando o laço deve parar.   
`Incremento`: Atualiza a variável de controle após cada iteração.  
Estrutura do Laço For
A sintaxe básica do laço for é:

```java
for(inicialização; condição; incremento) {
    // código a ser executado
}
```

### Exemplo Básico de Laço For
Vamos criar um exemplo simples de um laço for que imprime números de 1 a 5:

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i &lt;= 5; i++) {
            System.out.println(i);
        }
    }
}
```

### Iterando sobre Arrays
Agora, vamos aplicar o laço for para percorrer um array de caracteres. Suponha que temos um array com o nome "Pablo":

```java
char[] nome = {'P', 'a', 'b', 'l', 'o'};
for(int i = 0; i &lt; nome.length; i++) {
    System.out.println(nome[i]);
}
```

### `Importante`: Acesso aos Índices
É crucial lembrar que os índices de arrays começam em 0. Portanto, ao iterar sobre um array, devemos garantir que a condição do laço não ultrapasse o tamanho do array.

### Debugging do Laço For
Utilizar o debug é uma excelente maneira de entender como o laço for funciona. Você pode adicionar breakpoints e acompanhar a execução do código passo a passo. Isso ajuda a identificar problemas, como acessar índices fora dos limites do array.

### Exemplo de Debug
Ao debugar o laço for, você pode observar:

`O valor da variável de controle em cada iteração.`  
`A condição que determina a continuidade do laço.`  
`O que acontece quando a condição não é mais verdadeira.`

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i &lt;= 5; i++) {
            System.out.println(i);
        }
    }
}
```

```java
public class IterarArray {
    public static void main(String[] args) {
        char[] nome = {'P', 'a', 'b', 'l', 'o'};
        for(int i = 0; i &lt; nome.length; i++) {
            System.out.println(nome[i]);
        }
    }
}
```