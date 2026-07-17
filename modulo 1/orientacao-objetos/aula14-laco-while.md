## Aula 14 - Laço while e Debug

### Laço WHILE Determinado
O laço WHILE pode ser utilizado de forma semelhante ao FOR, mas possui uma estrutura diferente. Vamos ver um exemplo de um WHILE determinado:

### *Exemplo de WHILE Determinado*

```java 
int indiceWhile = 0;
while (indiceWhile &lt; 5) {
    System.out.println(indiceWhile);
    indiceWhile++;
}
```
Neste exemplo, o laço WHILE imprime o valor do índice enquanto ele for menor que 5. É importante lembrar que, se não incrementarmos o índice, o laço entrará em um loop infinito.

### Laço WHILE Indeterminado
O WHILE é ideal para situações onde o número de iterações não é conhecido previamente. Um exemplo clássico é a geração da sequência Fibonacci.

### *Exemplo de WHILE Indeterminado*

```java 
int anterior1 = 0;
int anterior2 = 1;
int proximo = 0;
int limite = 100;

System.out.println(anterior1);
System.out.println(anterior2);

while (proximo &lt; limite) {
    proximo = anterior1 + anterior2;
    System.out.println(proximo);
    anterior1 = anterior2;
    anterior2 = proximo;
}
```
Neste código, imprimimos a sequência Fibonacci até que o próximo número seja maior que 100. O laço continua até que a condição seja satisfeita, demonstrando sua natureza indeterminada.

### Debugging

Ao utilizar debug, podemos acompanhar a execução do laço e entender como as variáveis mudam em cada iteração. É uma ferramenta essencial para identificar problemas, como loops infinitos.

```jav
public class WhileDeterminado {
    public static void main(String[] args) {
        int indiceWhile = 0;
        while (indiceWhile &lt; 5) {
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

        while (proximo &lt; limite) {
            proximo = anterior1 + anterior2;
            System.out.println(proximo);
            anterior1 = anterior2;
            anterior2 = proximo;
        }
    }
}
```