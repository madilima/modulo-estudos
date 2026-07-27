## Aula 15 - Listas e Debug

### *Criando uma Lista*

Para começar, vamos criar uma lista de strings. Em Java, utilizamos a classe `ArrayList` para isso:

```java
import java.util.ArrayList;
import java.util.List;

public class ExemplosListas {
    public static void main(String[] args) {
        List<string> nomes = new ArrayList&lt;&gt;();
    }
}
```

### Adicionando Elementos
Para adicionar elementos à lista, utilizamos o método `add`:

```java
nomes.add("Pablo");
nomes.add("César");
```

Podemos verificar o tamanho da lista com o método `size`:
```java
System.out.println(nomes.size()); // Saída: 2
```
### *Imprimindo Elementos*
Para imprimir um elemento específico, usamos o método `get`, que recebe o índice do elemento:

```java
System.out.println(nomes.get(1)); // Saída: César
```

### *Usando Loop para Impressão*
Para imprimir todos os elementos da lista, podemos utilizar um loop `for`:

```java 
for (int i = 0; i &lt; nomes.size(); i++) {
    System.out.println(nomes.get(i));
}
```
Ou, de forma mais elegante, podemos usar o loop `for-each`:

```java
for (String nome : nomes) {
    System.out.println(nome);
}
```

### *Removendo Elementos*
Para remover um elemento, utilizamos o método `remove`, passando o índice do elemento a ser removido:

```java
nomes.remove(1); // Remove o elemento na posição 1
```

### *Limpando a Lista*
Podemos limpar todos os elementos da lista com o método `clear`:

```java 
nomes.clear();
```

```java
import java.util.ArrayList;
import java.util.List;

public class ExemplosListas {
    public static void main(String[] args) {
        List<string> nomes = new ArrayList&lt;&gt;();
        nomes.add("Pablo");
        nomes.add("César");
        System.out.println(nomes.size()); // Saída: 2
        System.out.println(nomes.get(1)); // Saída: César
        for (String nome : nomes) {
            System.out.println(nome);
        }
        nomes.remove(1); // Remove o elemento na posição 1
        System.out.println(nomes.size()); // Saída: 1
    }
}
```</string></string>
```