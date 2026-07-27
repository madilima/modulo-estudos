## Aula 19 - Enum

### O que é Enum?

Enum, ou enumerador, é uma estrutura de dados que permite definir um conjunto fixo de constantes. Em Java, isso é útil para representar tipos específicos de objetos, como tipos de aparelhos.

### Estrutura da Classe Operadora

A classe Operadora será responsável por conectar aparelhos e manter uma lista de quantos estão conectados. Vamos implementar a classe com os seguintes métodos:

`conectarAparelho(Celular celular)`: conecta um aparelho à operadora.  
`getQuantidadeAparelhos()`: retorna a quantidade de aparelhos conectados.

### Implementação da Classe Operadora

```java
import java.util.ArrayList;
import java.util.List;

public class Operadora {
    private List<celular> aparelhosComunsConectados;
    private List<celular> smartphonesConectados;

    public Operadora() {
        this.aparelhosComunsConectados = new ArrayList&lt;&gt;();
        this.smartphonesConectados = new ArrayList&lt;&gt;();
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

### Criando a Classe Celular

A classe Celular terá um método que informa o tipo do aparelho. Vamos definir um construtor que recebe o tipo do aparelho e um método `getTipoAparelho() `que retorna esse tipo.

### Implementação da Classe Celular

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
### Definindo o Enum TipoAparelho
Agora, vamos definir o Enum que representará os tipos de aparelhos.

### Implementação do Enum TipoAparelho

```java
public enum TipoAparelho {
    COMUM,
    SMARTPHONE
}
```

### Testando a Implementação
Para garantir que nossa implementação está funcionando, podemos criar testes unitários que verifiquem se a quantidade de aparelhos conectados está correta após as conexões.

### Exemplo de Teste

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

        System.out.println("Quantidade de aparelhos conectados: " + operadora.getQuantidadeAparelhos());
    }
}
```</celular></celular>
```