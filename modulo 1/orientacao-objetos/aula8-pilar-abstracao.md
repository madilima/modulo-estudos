## Aula 08 - Pilar de Abstração

### O que é Abstração?
A abstração é a capacidade de simplificar a complexidade de um problema, focando nos aspectos mais relevantes. Cada observador pode perceber a abstração de maneira diferente, como demonstrado em um exercício com um desenho que gerou diversas interpretações.

### Perguntas Centrais para Abstração
Para aplicar a abstração na programação, utilizamos três perguntas centrais:

**Qual o problema a ser resolvido?**  
**Quais são os dados necessários para resolver este problema?**  
**Quais são as funções que precisam ser implementadas com esses dados?**  

### Exemplo Prático
Vamos considerar o exemplo de cuidar de um gato. Para diferentes pessoas, a abstração desse problema pode variar:

`Uma dona de gato pode pensar em cuidados como alimentação e higiene.`

`Um veterinário pode focar na anatomia e saúde do animal.`

### *Estrutura da Classe Pessoa*

```java 
public class Pessoa {
    public String nome;
    public int idade;
    public double altura;
    public char sexo;
    public boolean possuiDeficiencia;

    public void apresentar() {
        System.out.println("Meu nome é " + nome + " e tenho " + idade + " anos.");
    }
}
```
### *Criando Objetos*

```java 
public class Exemplo {
    public static void main(String[] args) {
        Pessoa pablo = new Pessoa();
        pablo.nome = "Pablo";
        pablo.idade = 18;
        pablo.apresentar();

        Pessoa maria = new Pessoa();
        maria.nome = "Maria";
        maria.idade = 20;
        maria.apresentar();
    }
}
```

### Diferença entre Classe e Objeto
*Classe: É um molde que define a estrutura e o comportamento (atributos e métodos).*  
*Objeto: É uma instância da classe, representando dados específicos.*

### *Exemplo de Cálculo de Comissão*

```java 
public class CalculadorComissao {
    public double valorVendido;
    public double percentualComissao;

    public double calcularComissao() {
        return (valorVendido * percentualComissao) / 100;
    }
}
```

```java 
public class TesteAbstracao {
    public static void main(String[] args) {
        System.out.println("--- TESTE DE ABSTRAÇÃO: CLASSE PESSOA ---");
        
        // Criando a primeira instância (Objeto)
        Pessoa pablo = new Pessoa();
        pablo.nome = "Pablo";
        pablo.idade = 18;
        pablo.apresentar();

        // Criando a segunda instância (Objeto diferente, mesmo molde)
        Pessoa maria = new Pessoa();
        maria.nome = "Maria";
        maria.idade = 20;
        maria.apresentar();

        System.out.println("\n--- TESTE DE ABSTRAÇÃO: CÁLCULO DE COMISSÃO ---");
        
        // Criando a instância da nossa abstração de negócio
        CalculadorComissao calculador = new CalculadorComissao();
        calculador.valorVendido = 1000.0;
        calculador.percentualComissao = 10.0;
        
        double valorComissao = calculador.calcularComissao();
        
        System.out.println("Valor da Venda: R$ " + calculador.valorVendido);
        System.out.println("Percentual de Comissão: " + calculador.percentualComissao + "%");
        System.out.println("Comissão Calculada: R$ " + valorComissao);
    }
}

// Classe que abstrai uma pessoa do mundo real
class Pessoa {
    public String nome;
    public int idade;
    public double altura;
    public char sexo;
    public boolean possuiDeficiencia;

    public void apresentar() {
        System.out.println("Meu nome é " + nome + " e tenho " + idade + " anos.");
    }
}

// Classe que abstrai a regra de negócio de uma comissão
class CalculadorComissao {
    public double valorVendido;
    public double percentualComissao;

    public double calcularComissao() {
        return (valorVendido * percentualComissao) / 100.0;
    }
}
```