## Lesson 16 - Map and Debug

### What is a Map?

A map is a data structure that associates keys with values. In Java, the `Map` interface and its implementations, such as `HashMap`, are widely used to store key-value pairs.

### Creating a Map

To create a map, we use the following syntax:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
    }
}
```
Here, we are creating a map where the key is of type `Integer` (jersey number) and the value is of type `String` (player's name).

### *Adding Elements*
To add elements to a map, we use the `put()` method, which takes a key and a value:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");
    }
}
```

### *Fetching Elements*
To fetch an element in the map, we use the `get()` method, passing the corresponding key:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(10, "D'Alessandro");
        String nome = jogadores.get(10); // Returns "D'Alessandro"
    }
}
```

### *Fetch Example*

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(10, "D'Alessandro");
        String nomeEsperado = "D'Alessandro";
        String nomeCorrespondente = jogadores.get(10);
        assert nomeEsperado.equals(nomeCorrespondente);
    }
}
```

### *Deleting Elements*
To remove an element from the map, we use the `remove()` method:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(10, "D'Alessandro");
        jogadores.remove(10); // Removes the player with key 10
    }
}
```

### *Iterating Over a Map*
To iterate over the elements of a map, we can use a `for` loop:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");
        for (Integer chave : jogadores.keySet()) {
            System.out.println("Jersey " + chave + ", Name: " + jogadores.get(chave));
        }
    }
}
```

### *ContainsKey and ContainsValue Methods*
We can check whether a key or value exists in the map using the `containsKey()` and `containsValue()` methods:

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(9, "Fernandão");
        boolean temJogador = jogadores.containsKey(9); // Returns true
        boolean temDali = jogadores.containsValue("D'Alessandro"); // Returns false
    }
}
```

```java
import java.util.HashMap;
import java.util.Map;

public class ExemploMapa {
    public static void main(String[] args) {
        Map<Integer, String> jogadores = new HashMap<>();
        jogadores.put(1, "Tafarel");
        jogadores.put(10, "D'Alessandro");
        jogadores.put(9, "Fernandão");

        // Fetching a player
        String nome = jogadores.get(10);
        System.out.println("Player with jersey 10: " + nome);

        // Iterating over the map
        for (Integer chave : jogadores.keySet()) {
            System.out.println("Jersey " + chave + ", Name: " + jogadores.get(chave));
        }
    }
}
```