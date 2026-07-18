
## Aula 17 - Interfaces

### O que são Interfaces?
Interfaces em Java são contratos que definem um conjunto de métodos que uma classe deve implementar. Elas permitem a abstração e a implementação de funcionalidades específicas sem se preocupar com os detalhes de implementação.

### Criando o Projeto

Para iniciar, criaremos um novo projeto Java:

Abra o seu IDE e selecione `File &gt; New &gt; Project`.
Escolha Java e clique em `Next` até criar um projeto chamado `exemplo_interface`.
Crie um diretório `src` e um diretório `teste` para os testes unitários.

### Estrutura da Classe Celular

Vamos criar uma classe chamada Celular com os seguintes atributos e métodos:

Atributos:
`private String nome;`  
`private double nivelBateria;` (inicializado em 100%)  

Métodos:
`public Celular(String nome)` - Construtor para inicializar o nome.  
`public void chamar() `- Método que consome 2% da bateria ao realizar uma chamada.  
`public String getNome()` - Método para obter o nome do celular.  
`public double getNivelBateria()` - Método para obter o nível da bateria.

### Exemplo de Implementação da Classe Celular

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

### Testes Unitários
Criamos uma classe de teste chamada `CelularTeste` para validar o comportamento do método `chamar`. Os cenários a serem testados são:

O nível da bateria deve reduzir ao realizar uma chamada.
O nível da bateria deve reduzir proporcionalmente ao realizar múltiplas chamadas.
### Exemplo de Teste Unitário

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

### Implementando a Interface Câmera

Agora, criaremos uma interface chamada `Camera` que define os métodos que um celular com câmera deve implementar:

`void ativarCamera();`  
`void desativarCamera();`  
`void capturarFoto();`

### Exemplo de Implementação da Interface Câmera

```java
public interface Camera {
    void ativarCamera();
    void desativarCamera();
    void capturarFoto();
}
```

### Classe Nokia com Câmera
A classe `Nokia6101` irá estender `Celular` e implementar a interface `Camera`:

Atributos:  
`private boolean cameraAtiva;`  
`private static final double CUSTO_ENERGIA_FOTO = 1;`  

Métodos:
Implementação dos métodos da interface `Camera`.

### Testes Unitários para a Classe Nokia6101

Na classe de teste para `Nokia6101`, devemos validar:

Se a câmera é ativada e desativada corretamente.
Se o nível da bateria é atualizado ao capturar fotos.

### Exemplo de Implementação da Classe Nokia6101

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


### Exemplo de Teste Unitário para Nokia6101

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
        System.out.println("Nível de bateria após chamada: " + nokia.getNivelBateria());
    }
}
```

```java
public class TesteNokia6101 {
    public static void main(String[] args) {
        Nokia6101 nokia = new Nokia6101("Nokia 6101");
        nokia.ativarCamera();
        nokia.capturarFoto();
        System.out.println("Nível de bateria após capturar foto: " + nokia.getNivelBateria());
    }
}
```