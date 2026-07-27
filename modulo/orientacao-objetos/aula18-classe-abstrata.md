## Aula 18 - Classe Abstrata e Método Abstrato

### O que é uma Classe Abstrata?

Uma classe abstrata é uma classe que não pode ser instanciada diretamente. Ela serve como um modelo para outras classes, que herdarão suas características e comportamentos. No exemplo que utilizamos, a classe `Celular` é uma classe abstrata, enquanto `Galaxy S20` e `Nokia` são classes concretas que a estendem.

### Exemplo de Classe Abstrata
Para definir uma classe abstrata em Java, utilizamos a palavra-chave `abstract`:

```java
public abstract class Celular {
    // Atributos e métodos comuns
}
```

### Método Abstrato
Um método abstrato é um método que não possui implementação na classe abstrata. As subclasses são obrigadas a implementar esse método. Por exemplo, podemos definir um método abstrato `conectarOperadora` na classe `Celular`:

### Exemplo de Método Abstrato

```java
public abstract void conectarOperadora();
```

### Hierarquia de Classes
Na hierarquia de classes, `Celular` é uma abstração, e as classes concretas, como `Galaxy` S20 e `Nokia`, devem implementar os métodos abstratos definidos na classe pai. Isso garante que todos os celulares tenham a funcionalidade de se conectar a uma operadora, mas cada um pode implementar isso de forma diferente.

### Implementação em Subclasses

```java 
public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        // Implementação específica para Galaxy S20
    }
}

public class Nokia extends Celular {
    @Override
    public void conectarOperadora() {
        // Implementação específica para Nokia
    }
}
```

```java
public abstract class Celular {
    public abstract void conectarOperadora();
}

public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Conectando Galaxy S20 à operadora.");
    }
}

public class Nokia extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Conectando Nokia à operadora.");
    }
}

public class Main {
    public static void main(String[] args) {
        Celular galaxy = new GalaxyS20();
        galaxy.conectarOperadora();
        Celular nokia = new Nokia();
        nokia.conectarOperadora();
    }
}
```