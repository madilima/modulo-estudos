## Aula 16 - Map e Debug

### O que é um Mapa?

Um mapa é uma estrutura de dados que associa chaves a valores. Em Java, a interface `Map` e suas implementações, como `HashMap`, são amplamente utilizadas para armazenar pares chave-valor.

### Criando um Mapa

Para criar um mapa, utilizamos a seguinte sintaxe:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
    }
}
```
Aqui, estamos criando um mapa onde a chave é do tipo `Integer` (número da camiseta) e o valor é do tipo `String` (nome do jogador).

### *Adicionando Elementos*
Para adicionar elementos a um mapa, usamos o método `put()`, que recebe uma chave e um valor:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");
    }
}
```

### *Buscando Elementos*
Para buscar um elemento no mapa, utilizamos o método `get()`, passando a chave correspondente:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(10, "D'Alessandro");
        String nome = jogadores.get(10); // Retorna "D'Alessandro"
    }
}
```

### *Exemplo de Busca*

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(10, "D'Alessandro");
        String nomeEsperado = "D'Alessandro";
        String nomeCorrespondente = jogadores.get(10);
        assert nomeEsperado.equals(nomeCorrespondente);
    }
}
```

### *Excluindo Elementos*
Para remover um elemento do mapa, utilizamos o método `remove()`:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(10, "D'Alessandro");
        jogadores.remove(10); // Remove o jogador com a chave 10
    }
}
```

### *Iterando Sobre um Mapa*
Para iterar sobre os elementos de um mapa, podemos usar um loop `for`:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");
        for (Integer chave : jogadores.keySet()) {
            System.out.println("Camisa " + chave + ", Nome: " + jogadores.get(chave));
        }
    }
}
```

### *Métodos ContainsKey e ContainsValue*
Podemos verificar se uma chave ou valor existe no mapa usando os métodos `containsKey()` e `containsValue()`:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(9, "Fernandão");
        boolean temJogador = jogadores.containsKey(9); // Retorna true
        boolean temDali = jogadores.containsValue("D'Alessandro"); // Retorna false
    }
}
```

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<integer, string=""> jogadores = new HashMap&lt;&gt;();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");

        // Buscando um jogador
        String nome = jogadores.get(10);
        System.out.println("Jogador da camisa 10: " + nome);

        // Iterando sobre o mapa
        for (Integer chave : jogadores.keySet()) {
            System.out.println("Camisa " + chave + ", Nome: " + jogadores.get(chave));
        }
    }
}
```</integer,></integer,></integer,></integer,></integer,></integer,></integer,></integer,>
```