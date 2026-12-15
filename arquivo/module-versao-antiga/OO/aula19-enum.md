## Lesson 19 - Enum

### What is an Enum?

An Enum, or enumerator, is a data structure that lets you define a fixed set of constants. In Java, this is useful for representing specific types of objects, such as device types.

### Structure of the Operadora Class

The Operadora class will be responsible for connecting devices and keeping a count of how many are connected. Let's implement the class with the following methods:

`conectarAparelho(Celular celular)`: connects a device to the carrier.  
`getQuantidadeAparelhos()`: returns the number of connected devices.

### Implementation of the Operadora Class

```java
import java.util.ArrayList;
import java.util.List;

public class Operadora {
    private List<Celular> aparelhosComunsConectados;
    private List<Celular> smartphonesConectados;

    public Operadora() {
        this.aparelhosComunsConectados = new ArrayList<>();
        this.smartphonesConectados = new ArrayList<>();
    }

    public void conectarAparelho(Celular celular) {
        if (celular.getTipoAparelho() == TipoAparelho.COMUM) {
            aparelhosComunsConectados.add(celular);
        } else if (celular.getTipoAparelho() == TipoAparelho.SMARTPHONE) {
            smartphonesConectados.add(celular);
        }
    }

    public int getQuantidadeAparelhos() {
        return aparelhosComunsConectados.size() + smartphonesConectados.size();
    }
}
```

### Creating the Celular Class

The Celular class will have a method that reports the device type. Let's define a constructor that takes the device type and a `getTipoAparelho()` method that returns this type.

### Implementation of the Celular Class

```java
public class Celular {
    private TipoAparelho tipoAparelho;

    public Celular(TipoAparelho tipoAparelho) {
        this.tipoAparelho = tipoAparelho;
    }

    public TipoAparelho getTipoAparelho() {
        return tipoAparelho;
    }
}
```
### Defining the TipoAparelho Enum
Now, let's define the Enum that will represent the device types.

### Implementation of the TipoAparelho Enum

```java
public enum TipoAparelho {
    COMUM,
    SMARTPHONE
}
```

### Testing the Implementation
To make sure our implementation is working, we can create unit tests that verify whether the number of connected devices is correct after the connections.

### Test Example

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class OperadoraTest {
    @Test
    public void testConectarAparelho() {
        Operadora operadora = new Operadora();
        Celular nokia = new Celular(TipoAparelho.COMUM);
        Celular galaxy = new Celular(TipoAparelho.SMARTPHONE);

        operadora.conectarAparelho(nokia);
        operadora.conectarAparelho(galaxy);

        assertEquals(2, operadora.getQuantidadeAparelhos());
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Operadora operadora = new Operadora();
        Celular nokia = new Celular(TipoAparelho.COMUM);
        Celular galaxy = new Celular(TipoAparelho.SMARTPHONE);

        operadora.conectarAparelho(nokia);
        operadora.conectarAparelho(galaxy);

        System.out.println("Number of connected devices: " + operadora.getQuantidadeAparelhos());
    }
}
```