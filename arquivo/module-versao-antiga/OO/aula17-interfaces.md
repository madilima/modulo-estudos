
## Lesson 17 - Interfaces

### What are Interfaces?
Interfaces in Java are contracts that define a set of methods a class must implement. They allow abstraction and the implementation of specific functionality without worrying about the implementation details.

### Creating the Project

To start, we'll create a new Java project:

Open your IDE and select `File > New > Project`.
Choose Java and click `Next` until you create a project called `exemplo_interface`.
Create a `src` directory and a `teste` directory for the unit tests.

### Structure of the Celular Class

Let's create a class called Celular with the following attributes and methods:

Attributes:
`private String nome;`  
`private double nivelBateria;` (initialized at 100%)  

Methods:
`public Celular(String nome)` - Constructor to initialize the name.  
`public void chamar() `- Method that consumes 2% of the battery when making a call.  
`public String getNome()` - Method to get the phone's name.  
`public double getNivelBateria()` - Method to get the battery level.

### Example Implementation of the Celular Class

```java
public class Celular {
    private String nome;
    private double nivelBateria;
    private static final double CUSTO_ENERGIA_LIGACAO = 2;

    public Celular(String nome) {
        this.nome = nome;
        this.nivelBateria = 100;
    }

    public void chamar() {
        this.nivelBateria -= CUSTO_ENERGIA_LIGACAO;
    }

    public String getNome() {
        return nome;
    }

    public double getNivelBateria() {
        return nivelBateria;
    }
}
```

### Unit Tests
We create a test class called `CelularTeste` to validate the behavior of the `chamar` method. The scenarios to be tested are:

The battery level should decrease when making a call.
The battery level should decrease proportionally when making multiple calls.
### Unit Test Example

```java 
import static org.junit.Assert.*;
import org.junit.Test;

public class CelularTeste {
    @Test
    public void testChamar() {
        Celular nokia = new Celular("Nokia 5120");
        nokia.chamar();
        assertEquals(98, nokia.getNivelBateria(), 0.01);
    }
}
```

### Implementing the Camera Interface

Now, we'll create an interface called `Camera` that defines the methods a phone with a camera must implement:

`void ativarCamera();`  
`void desativarCamera();`  
`void capturarFoto();`

### Example Implementation of the Camera Interface

```java
public interface Camera {
    void ativarCamera();
    void desativarCamera();
    void capturarFoto();
}
```

### Nokia Class with Camera
The `Nokia6101` class will extend `Celular` and implement the `Camera` interface:

Attributes:  
`private boolean cameraAtiva;`  
`private static final double CUSTO_ENERGIA_FOTO = 1;`  

Methods:
Implementation of the `Camera` interface methods.

### Unit Tests for the Nokia6101 Class

In the test class for `Nokia6101`, we should validate:

Whether the camera is activated and deactivated correctly.
Whether the battery level is updated when capturing photos.

### Example Implementation of the Nokia6101 Class

```java
public class Nokia6101 extends Celular implements Camera {
    private boolean cameraAtiva;

    public Nokia6101(String nome) {
        super(nome);
    }

    public void ativarCamera() {
        cameraAtiva = true;
    }

    public void desativarCamera() {
        cameraAtiva = false;
    }

    public void capturarFoto() {
        if (cameraAtiva) {
            this.nivelBateria -= CUSTO_ENERGIA_FOTO;
        }
    }
}
```


### Unit Test Example for Nokia6101

```java
import static org.junit.Assert.*;
import org.junit.Test;

public class Nokia6101Teste {
    @Test
    public void testAtivarCamera() {
        Nokia6101 nokia = new Nokia6101("Nokia 6101");
        nokia.ativarCamera();
        assertTrue(nokia.isCameraAtiva());
    }
}
```

```java
public class TesteCelular {
    public static void main(String[] args) {
        Celular nokia = new Celular("Nokia 5120");
        nokia.chamar();
        System.out.println("Battery level after call: " + nokia.getNivelBateria());
    }
}
```

```java
public class TesteNokia6101 {
    public static void main(String[] args) {
        Nokia6101 nokia = new Nokia6101("Nokia 6101");
        nokia.ativarCamera();
        nokia.capturarFoto();
        System.out.println("Battery level after capturing photo: " + nokia.getNivelBateria());
    }
}
```