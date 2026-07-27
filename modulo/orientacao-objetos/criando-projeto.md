## Aula de Projeto
### Criando um projeto para implementar o exercício

### *Criando o Projeto Maven*
**Inicie o IDE:** Abra seu ambiente de desenvolvimento.  
**Novo Projeto:** Vá até o menu File e selecione New Project.
**Selecione Maven:** Na janela que se abre, escolha a opção Maven, que deve estar marcada por padrão. Clique em Next para avançar.  
**Estrutura Padrão:** O Maven criará uma estrutura de projeto padrão, que inclui um arquivo chamado pom.xml.

### *Estrutura do Projeto*
Ao comparar um projeto Maven com um projeto convencional, você notará algumas diferenças:

**O projeto Maven contém a pasta src/main/java para o código-fonte e src/test/java para os testes.**  
**O arquivo pom.xml é crucial para gerenciar dependências e configurações do projeto.**

## Criando Classes e Testes

**Criar Classe Exemplo:** Dentro da pasta `src/main/`java, crie uma nova classe chamada Exemplo:

```java
public class Exemplo {
    public boolean getExemplo() {
        return true;
    }
}
```

**Criar Classe de Teste:** Agora, crie uma classe de teste chamada ExemploTeste na pasta `src/test/java`:

```java
import static org.junit.Assert.assertTrue;
import org.junit.Test;

public class ExemploTeste {
    @Test
    public void deveRetornarTrueNoExemplo() {
        Exemplo exemplo = new Exemplo();
        assertTrue(exemplo.getExemplo());
    }
}
```

```java
public class Exemplo {
    public boolean getExemplo() {
        return true;
    }
}

public class ExemploTeste {
    public static void main(String[] args) {
        Exemplo exemplo = new Exemplo();
        System.out.println(exemplo.getExemplo()); // Deve imprimir true
    }
}
```