```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World");
        System.out.println("Teste de execução");
    }
}
```

## Aula 02 - Variáveis e Tipos Primitivos

```java
public class Exemplo {
    public static void main(String[] args) {
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
    }
}
```

### Comentários

```java
// Este é um comentário de uma linha
/* Este é um comentário
de múltiplas linhas */
```

`Tipos Primitivos em Java
int: Números inteiros.
double: Números com casas decimais.
boolean: Valores verdadeiros ou falsos.
char: Um único caractere.`

```java
public class Exemplo {
    public static void main(String[] args) {
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```

### Cópia de Valores entre Variáveis

```java
public class Exemplo {
    public static void main(String[] args) {
        int i = 2;
        int j = i;
        i = 3;
        System.out.println(i);
        System.out.println(j);
    }
}
``` 

### Conversão de Tipos

```java
public class Exemplo {
    public static void main(String[] args) {
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
    }
}
```

### Trabalhando com Strings

```java
public class Exemplo {
    public static void main(String[] args) {
        String nome = "Pablo Oliveira";
        System.out.println(nome);
    }
}


public class Exemplo {
    public static void main(String[] args) {
        // 1. Teste de Atribuição de Valores
        int idade = 25;
        System.out.println(idade);
        idade = 29;
        System.out.println(idade);
        
        // 2. Teste de Conversão de Tipos (Casting)
        double pi = 3.14159;
        int piInteiro = (int) pi;
        System.out.println(pi);
        System.out.println(piInteiro);
        
        // 3. Teste de Cálculo com Variáveis
        int ladoA = 2;
        int ladoB = 3;
        int area = ladoA * ladoB;
        System.out.println(area);
    }
}
```

## Aula 03 - Operadores Aritméticos

### Constantes em Java

**final double PI = 3.14;**

**PI = 2; // Erro: não é possível atribuir um valor a uma variável final**

Convenções de Nomenclatura
Por convenção, nomes de constantes são escritos em letras maiúsculas, como PI.


### Operadores Aritméticos
Os operadores aritméticos em Java incluem:

`Soma (+)
Subtração (-)
Multiplicação (*)
Divisão (/)
Módulo (%)`

```java
public class OperadoresAritmeticos {
    public static void main(String[] args) {
        int a = 8;
        int b = 3;
        System.out.println("Soma: " + (a + b));
        System.out.println("Subtração: " + (a - b));
        System.out.println("Multiplicação: " + (a * b));
        System.out.println("Divisão: " + (a / b));
        System.out.println("Módulo: " + (a % b));
    }
}
```

### Trabalhando com Números Decimais

```java
public class OperadoresAritmeticosDouble {
    public static void main(String[] args) {
        double x = 2.1;
        double y = 3.2;
        System.out.println("Soma: " + (x + y));
        System.out.println("Subtração: " + (x - y));
        System.out.println("Multiplicação: " + (x * y));
        System.out.println("Divisão: " + (x / y));
        System.out.println("Módulo: " + (y % x));
    }
}


public class TesteOperadores {
    public static void main(String[] args) {
        // 1. Teste com Operadores Inteiros (int)
        System.out.println("--- TESTE COM INTEIROS (int) ---");
        int a = 8;
        int b = 3;
        System.out.println("Soma (8 + 3): " + (a + b));
        System.out.println("Subtração (8 - 3): " + (a - b));
        System.out.println("Multiplicação (8 * 3): " + (a * b));
        System.out.println("Divisão Inteira (8 / 3): " + (a / b));
        System.out.println("Módulo/Resto (8 % 3): " + (a % b));
        
        System.out.println(); // Linha em branco para separar as saídas
        
        // 2. Teste com Operadores Decimais (double)
        System.out.println("--- TESTE COM DECIMAIS (double) ---");
        double x = 2.1;
        double y = 3.2;
        System.out.println("Soma (2.1 + 3.2): " + (x + y));
        System.out.println("Subtração (2.1 - 3.2): " + (x - y));
        System.out.println("Multiplicação (2.1 * 3.2): " + (x * y));
        System.out.println("Divisão Precisa (2.1 / 3.2): " + (x / y));
        System.out.println("Módulo Decimal (3.2 % 2.1): " + (y % x));
    }
}
```

## Aula 04 - Operadores Aritméticos

Estrutura do teste unitário
Vamos utilizar um padrão chamado AAA para organizar nossos testes:

`Arrange: Preparação dos dados necessários.
Act: Ação que queremos testar.
Assert: Validação do resultado.`

Exemplo prático: Testando uma soma
Código do método de soma

```java
public class Calculadora {
    public int soma(int valorA, int valorB) {
        return valorA + valorB;
    }
}

import org.junit.Assert;
import org.junit.Test;

public class CalculadoraTest {
    @Test
    public void deveSomarCorretamenteQuandoNumerosInteiros() {
        // Arrange
        Calculadora calculadora = new Calculadora();
        int valorA = 2;
        int valorB = 2;
        int resultadoEsperado = 4;

        // Act
        int soma = calculadora.soma(valorA, valorB);

        // Assert
        Assert.assertEquals(resultadoEsperado, soma);
    }
}

Código de teste com delta

import org.junit.Assert;
import org.junit.Test;

public class CalculadoraTest {
    @Test
    public void deveSomarCorretamenteQuandoNumerosDecimais() {
        // Arrange
        Calculadora calculadora = new Calculadora();
        double valorA = 1.5;
        double valorB = 2.0;
        double resultadoEsperado = 3.5;
        double delta = 0.01;

        // Act
        double soma = calculadora.soma(valorA, valorB);

        // Assert
        Assert.assertEquals(resultadoEsperado, soma, delta);
    }
}


import org.junit.Assert;
import org.junit.Test;
import org.junit.runner.JUnitCore;
import org.junit.runner.Result;
import org.junit.runner.notification.Failure;

// 1. CLASSE DE PRODUÇÃO (Calculadora com Sobrecarga de Métodos)
class Calculadora {
    public int soma(int valorA, int valorB) {
        return valorA + valorB;
    }

    public double soma(double valorA, double valorB) {
        return valorA + valorB;
    }
}

// 2. CLASSE DE EXECUÇÃO PRINCIPAL
public class ExecutaTestes {
    public static void main(String[] args) {
        System.out.println("--- INICIANDO EXECUÇÃO DO JUNIT ---");
        
        // Dispara os testes contidos na classe interna de forma automatizada
        Result resultadoSuite = JUnitCore.runClasses(CalculadoraTest.class);
        
        System.out.println("\n--- RESULTADO CONSOLIDADO ---");
        System.out.println("Total de testes rodados: " + resultadoSuite.getRunCount());
        System.out.println("Total de falhas: " + resultadoSuite.getFailureCount());
        
        if (resultadoSuite.wasSuccessful()) {
            System.out.println(" STATUS: Todos os testes passaram com SUCESSO! (Green Bar)");
        } else {
            System.out.println(" STATUS: Falha encontrada nos testes (Red Bar):");
            for (Failure falha : resultadoSuite.getFailures()) {
                System.out.println(" -> " + falha.toString());
            }
        }
    }
    
    // 3. SUÍTE DE TESTES UNITÁRIOS COM PADRÃO AAA
    public static class CalculadoraTest {
        
        @Test
        public void deveSomarCorretamenteQuandoNumerosInteiros() {
            // Arrange
            Calculadora calculadora = new Calculadora();
            int valorA = 2;
            int valorB = 2;
            int resultadoEsperado = 4;

            // Act
            int soma = calculadora.soma(valorA, valorB);

            // Assert
            Assert.assertEquals(resultadoEsperado, soma);
        }

        @Test
        public void deveSomarCorretamenteQuandoNumerosDecimais() {
            // Arrange
            Calculadora calculadora = new Calculadora();
            double valorA = 1.5;
            double valorB = 2.0;
            double resultadoEsperado = 3.5;
            double delta = 0.01;

            // Act
            double soma = calculadora.soma(valorA, valorB);

            // Assert
            Assert.assertEquals(resultadoEsperado, soma, delta);
        }
    }
}
```


## Aula 05 - Operadores Lógicos com Testes Unitários


Revisão de Variáveis Booleanas

```java
public class ExemploBoolean {
    public static void main(String[] args) {
        boolean valor1 = true;
        boolean valor2 = false;
        System.out.println(valor1);
        System.out.println(valor2);
    }
}
```

`Tabela Verdade dos Operadores Lógicos
Operador AND (E)
O operador AND é representado por && e retorna true somente se ambas as condições forem verdadeiras. A tabela verdade é:`

| Condição 1	| Condição 2	| Resultado |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | TRUE
| TRUE	        | FALSE     	| FALSE
| FALSE	        | TRUE	        | FALSE
| FALSE	        | FALSE	        | FALSE

```java
public class ExemploAnd {
    public static void main(String[] args) {
        boolean cond1 = (1 > 0);
        boolean cond2 = (1 > -1);
        boolean resultado = cond1 && cond2;
        System.out.println(resultado); // TRUE
    }
}
```

`Operador OR (OU)
O operador OR é representado por || e retorna true se pelo menos uma das condições for verdadeira. A tabela verdade é:`

| Condição 1	| Condição 2	| Resultado |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | TRUE
| TRUE	        | FALSE     	| TRUE
| FALSE	        | TRUE	        | TRUE
| FALSE	        | FALSE	        | FALSE


```java
public class ExemploOr {
    public static void main(String[] args) {
        boolean cond1 = (2 > 1);
        boolean cond2 = (2 > 2);
        boolean resultado = cond1 || cond2;
        System.out.println(resultado); // TRUE
    }
}
```


`Operador XOR (OU Exclusivo)
O operador XOR é representado por ^ e retorna true se exatamente uma das condições for verdadeira. A tabela verdade é:`

| Condição 1	| Condição 2	| Resultado |
| :--- | :--- | :--- |
| TRUE	        | TRUE	        | FALSE
| TRUE	        | FALSE     	| TRUE
| FALSE	        | TRUE	        | TRUE
| FALSE	        | FALSE	        | FALSE


```java
public class ExemploXor {
    public static void main(String[] args) {
        boolean cond1 = (2 > 1);
        boolean cond2 = (2 > 2);
        boolean resultado = cond1 ^ cond2;
        System.out.println(resultado); // TRUE
    }
}
```


`Operador NOT (NEGAÇÃO)
O operador NOT é representado por ! e inverte o valor da condição. A tabela verdade é:`

| Condição	| Resultado |
| :--- | :--- |
|   TRUE	| FALSE     
|  FALSE	| TRUE



```java
public class ExemploNot {
    public static void main(String[] args) {
        boolean cond = (2 > 1);
        boolean resultado = !cond;
        System.out.println(resultado); // FALSE
    }
}


public class TesteOperadoresLogicos {
    public static void main(String[] args) {
        System.out.println("--- TESTE DE OPERADORES LÓGICOS ---");
        
        // Arrange (Preparação das variáveis)
        boolean a = true;
        boolean b = false;
        
        System.out.println("Valores Iniciais:");
        System.out.println("Variável 'a' = " + a);
        System.out.println("Variável 'b' = " + b);
        System.out.println("-----------------------------------");
        
        // Act & Assert (Ação e exibição)
        System.out.println("1. AND (&&) - Ambos precisam ser verdadeiros:");
        System.out.println("a && b -> " + (a && b)); // Esperado: FALSE
        
        System.out.println("\n2. OR (||) - Pelo menos um precisa ser verdadeiro:");
        System.out.println("a || b -> " + (a || b)); // Esperado: TRUE
        
        System.out.println("\n3. XOR (^) - Apenas um pode ser verdadeiro (exclusivo):");
        System.out.println("a ^ b -> " + (a ^ b));   // Esperado: TRUE
        
        System.out.println("\n4. NOT (!) - Inverte o valor booleano:");
        System.out.println("!a (negação de true)  -> " + (!a)); // Esperado: FALSE
        System.out.println("!b (negação de false) -> " + (!b)); // Esperado: TRUE
    }
}
```


## Aula 06 - Operadores Relacionais com Testes Unitários

O que são Operadores Relacionais?
Os operadores relacionais são utilizados para comparar dois valores e retornar um resultado booleano (verdadeiro ou falso). Os principais operadores relacionais são:

> : maior que
>= : maior ou igual a
< : menor que
<= : menor ou igual a
== : igual a
!= : diferente de
Exemplos de Operadores Relacionais
Vamos ver alguns exemplos práticos com operadores relacionais. 


`Análise dos Resultados`
**3 > 7 retorna false porque 3 não é maior que 7.
3 >= 7 retorna false porque 3 não é maior nem igual a 7.
3 < 4 retorna true porque 3 é menor que 4.
3 <= 3 retorna true porque 3 é igual a 3.
4 != 5 retorna true porque 4 é diferente de 5.
4 != 4 retorna false porque 4 é igual a 4.
4 == 4 retorna true porque 4 é igual a 4.**

```java
public class OperadoresRelacionais {
    public static void main(String[] args) {
        System.out.println("--- TESTE DE OPERADORES RELACIONAIS ---");
        
        System.out.println("1. Maior que (>):");
        System.out.println("3 > 7  -> " + (3 > 7));   // false
        
        System.out.println("\n2. Maior ou igual (>=):");
        System.out.println("3 >= 7 -> " + (3 >= 7));  // false
        
        System.out.println("\n3. Menor que (<):");
        System.out.println("3 < 4  -> " + (3 < 4));   // true
        
        System.out.println("\n4. Menor ou igual (<=):");
        System.out.println("3 <= 3 -> " + (3 <= 3));  // true
        
        System.out.println("\n5. Diferente de (!=):");
        System.out.println("4 != 5 -> " + (4 != 5));  // true
        System.out.println("4 != 4 -> " + (4 != 4));  // false
        
        System.out.println("\n6. Igual a (==):");
        System.out.println("4 == 4 -> " + (4 == 4));  // true
    }
}
```


## Aula 07 - Paradigma e Pilares de OO

### O Paradigma de Orientação a Objetos

`No contexto da programação, o paradigma de orientação a objetos foi definido por Alan Kay como o desenvolvimento de sistemas que funcionam como seres vivos. Cada objeto é uma unidade autônoma que se comunica com outros objetos através de mensagens, permitindo a abstração de elementos do mundo real em código.`

Exemplos de Abstração
Podemos abstrair diversos elementos do cotidiano, como:

`Uma pessoa: Com características como nome, idade e comportamentos como caminhar e falar.
Um produto: Que pode ter atributos como preço e descrição.
Os Quatro Pilares da Orientação a Objetos
A orientação a objetos é sustentada por quatro pilares fundamentais:`

**1. Abstração8** 
`A abstração envolve pensar sobre o problema a ser resolvido e definir as estruturas de dados necessárias. Por exemplo, ao realizar um cálculo financeiro, devemos identificar quais dados e comportamentos são necessários para representar contas e transações.`

**2. Encapsulamento**
`O encapsulamento refere-se à organização de objetos e suas informações, garantindo que um objeto não interfira no comportamento de outro, mas que ainda possam se comunicar através de mensagens.`

**3. Herança**
`A herança permite a especialização de comportamentos. Uma classe pai pode ter classes filhas que herdam comportamentos, mas também possuem características específicas.`

**4. Polimorfismo**
`O polimorfismo permite a alteração de comportamentos dentro das relações de herança, possibilitando que objetos diferentes respondam de maneira distinta a uma mesma mensagem.`

```java
public class ExemploAbstracao {
    public static void main(String[] args) {
        System.out.println("--- TESTE DE ABSTRAÇÃO DE OBJETOS ---");
        
        // Instanciando objetos baseados nas nossas abstrações (Classes)
        Pessoa pessoa = new Pessoa("João", 30);
        Produto produto = new Produto("Laptop", 2500.00);
        
        System.out.println("\nExibindo os objetos criados na memória:");
        System.out.println(pessoa.toString());
        System.out.println(produto.toString());
    }
}

// 1. Abstração do mundo real: Classe Pessoa
class Pessoa {
    // Encapsulamento (atributos privados)
    private String nome;
    private int idade;

    // Construtor
    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    // Comportamento
    @Override
    public String toString() {
        return "Objeto Pessoa -> Nome: " + nome + " | Idade: " + idade;
    }
}
```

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




## Primeiro Projeto

### **Calculadora**
Como exercício para a aula de hoje deve ser implementado uma calculadora. Todas as operações pedidas devem receber dois números e retornar o resultado da operação. As operações necessárias serão:

`Subtração
Soma
Multiplicação
Divisão`  

ATENÇÃO:
Exceto nos desafios, deve ser utilizado apenas o que foi visto em aula! Não se apressem, tudo terá seu tempo.
Para os desafios, pesquisar sobre a classe Math.

### Exemplo de Teste

```Java
public class CalculadoraTest {
    @Test
    public void deveSomarCorretamenteQuandoOsValoresForemInteiros(){
        //Arrange
        double valor1 = 2;
        double valor2 = 2;
        double resultadoEsperado = 4;
        Calculadora calculadora = new Calculadora();

        //Act
        double valorCalculado = calculadora.soma(valor1, valor2);

        //Assert
        Assert.assertEquals(resultadoEsperado, valorCalculado, 0.01);
    }
}
```

### *Desafios Opcionais*

>Desafio 1 (opcional) Quem achar que está muito fácil pode fazer também os métodos de raiz quadrada e exponenciação.

>Desafio 2 (opcional) Quem tá vivendo no modo insane pode tentar desenvolver o método de bhaskara. O método deve receber os valores de a, b e c e retornar a soma de x' e x''.

### *Classes Obrigatórias*

Devem existir obrigatoriamente na solução entregue `arquivos .java em src/main/java` com os seguintes nomes de classe:

**Calculadora**
A pipeline de CI valida a presença desses arquivos conforme listado em expected_classes.txt na raiz do repositório.

**Testes Obrigatórios**
Devem existir obrigatóriamente na solução entregue testes unitários com os seguintes nomes:

`deveSomarCorretamenteQuandoOsValoresForemInteiros`

`deveDividirCorretamenteQuandoNumerosForemInteiros`

`deveMultiplicarCorretamenteQuandoNumerosForemInteiros`

`deveDividirCorretamenteQuandoNumerosPossuemPontosFlutuantes`


## Aula 09 - Pilar de Encapsulamento, Condicionais e Construtor

### **Organização do Projeto**
É fundamental manter o projeto organizado, especialmente ao trabalhar com testes unitários. Cada classe deve ter sua própria classe de teste correspondente. Por exemplo, para a classe Conta, devemos criar uma classe de teste chamada `ContaTeste.`

### *Exemplo de Estrutura de Teste*

```java 
import org.junit.Test;
import static org.junit.Assert.assertEquals;

public class ContaTeste {
    @Test
    public void deveAtualizarSaldoQuandoOcorrerUmSaque() {
        // Arrange
        Conta pablo = new Conta();
        pablo.depositar(1000);
        // Act
        pablo.sacar(300);
        // Assert
        assertEquals(700, pablo.getSaldo(), 0.01);
    }
}
```

### **Encapsulamento**

O encapsulamento é um conceito que permite ocultar a implementação interna de um objeto. Por exemplo, ao realizar uma operação de saque, o que acontece internamente não deve ser visível para o usuário.

### *Exemplo de Método de Saque*

```java 
public void sacar(double valor) {
    if (saldo >= valor) {
        saldo -= valor;
    }
}
```

### **Testes Unitários**

Os testes unitários são essenciais para garantir que cada parte do código funcione como esperado. Vamos criar um teste para a operação de transferência.

### *Estrutura de Teste para Transferência*

```java 
import org.junit.Test;
import static org.junit.Assert.assertEquals;

public class ContaTeste {
    @Test
    public void deveAtualizarSaldoQuandoOcorrerUmaTransferencia() {
        // Arrange
        Conta pablo = new Conta();
        Conta maria = new Conta();
        pablo.depositar(1000);
        // Act
        pablo.transferir(maria, 500);
        // Assert
        assertEquals(500, pablo.getSaldo(), 0.01);
    }
}
```

### **Condicionais**
As condicionais são usadas para verificar se certas condições são atendidas antes de executar uma ação. Por exemplo, ao sacar dinheiro, devemos verificar se o saldo é suficiente.

### *Exemplo de Condicional no Método de Saque*

```java
public boolean sacar(double valor) {
    if (saldo >= valor) {
        saldo -= valor;
        return true;
    }
    return false;
}
```

```java
public class TesteEncapsulamento {
    public static void main(String[] args) {
        System.out.println("--- TESTE 1: DEPÓSITO E SAQUE ---");
        Conta conta = new Conta();
        conta.depositar(1000);
        System.out.println("Saldo inicial: R$ " + conta.getSaldo());
        
        // Tentativa de saque válido
        boolean sucessoSaque = conta.sacar(300);
        System.out.println("Saque de R$ 300 autorizado? " + sucessoSaque); 
        System.out.println("Saldo após saque: R$ " + conta.getSaldo()); 
        
        // Tentativa de saque inválido (sem saldo)
        boolean falhaSaque = conta.sacar(5000);
        System.out.println("\nSaque de R$ 5000 autorizado? " + falhaSaque);
        
        System.out.println("\n--- TESTE 2: TRANSFERÊNCIA ---");
        Conta pablo = new Conta();
        Conta maria = new Conta();
        pablo.depositar(1000);
        
        System.out.println("Transferindo R$ 500 de Pablo para Maria...");
        pablo.transferir(maria, 500);
        
        System.out.println("Saldo de Pablo: R$ " + pablo.getSaldo()); // Deve ser 500
        System.out.println("Saldo de Maria: R$ " + maria.getSaldo()); // Deve ser 500
    }
}

// Implementação encapsulada da Conta
class Conta {
    // O modificador 'private' garante o Encapsulamento
    private double saldo;

    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    public boolean sacar(double valor) {
        // Condicional que protege a integridade do dado
        if (this.saldo >= valor && valor > 0) {
            this.saldo -= valor;
            return true;
        }
        return false;
    }

    public boolean transferir(Conta destino, double valor) {
        // Reutilizando as lógicas encapsuladas
        if (this.sacar(valor)) {
            destino.depositar(valor);
            return true;
        }
        return false;
    }

    // Método para leitura segura do saldo
    public double getSaldo() {
        return this.saldo;
    }
}
```

### **Criando Métodos Getters e Setters**
Para acessar e modificar atributos privados, utilizamos métodos getters e setters. Vamos ver como isso funciona na prática:

### *Exemplo de Getter*

```java 
public class Conta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }
}
```

### *Exemplo de Setter*

```java 
public class Conta {
    private int numero;

    public void setNumero(int numero) {
        this.numero = numero;
    }
}
```

### Construtores

Os construtores são métodos especiais que permitem inicializar objetos. Podemos ter múltiplos construtores para diferentes cenários. Veja um exemplo:

### *Exemplo de Construtor*

```java 
public class Conta {
    private int numero;
    private double saldo;

    public Conta(int numero) {
        this.numero = numero;
    }

    public Conta(int numero, double saldoInicial) {
        this.numero = numero;
        this.saldo = saldoInicial;
    }
}
```

### Importância do Encapsulamento
O encapsulamento não apenas protege os dados, mas também melhora a legibilidade e a manutenção do código. Ao ocultar a implementação interna, garantimos que outras partes do código interajam com a classe apenas através de sua interface pública.

### Considerações Finais
Ao implementar getters e setters, use-os com sabedoria. Nem todos os atributos devem ser acessíveis ou modificáveis diretamente. O encapsulamento é uma ferramenta poderosa que, quando usada corretamente, pode levar a um design de software mais robusto e seguro.

```java 
public class TesteGettersSetters {
    public static void main(String[] args) {
        System.out.println("--- TESTE 1: CONSTRUTOR COM 1 PARÂMETRO ---");
        Conta conta1 = new Conta(123);
        System.out.println("Conta criada! Número: " + conta1.getNumero() + " | Saldo inicial: R$ " + conta1.getSaldo());

        System.out.println("\n--- TESTE 2: CONSTRUTOR COM 2 PARÂMETROS ---");
        Conta conta2 = new Conta(456, 500.0);
        System.out.println("Conta criada! Número: " + conta2.getNumero() + " | Saldo inicial: R$ " + conta2.getSaldo());

        System.out.println("\n--- TESTE 3: USO DO SETTER E GETTER ---");
        System.out.println("Número antigo da conta 1: " + conta1.getNumero());
        conta1.setNumero(999);
        System.out.println("Número da conta 1 alterado para: " + conta1.getNumero());

        System.out.println("\n--- TESTE 4: ENCAPSULAMENTO NA PRÁTICA ---");
        conta1.depositar(1000);
        System.out.println("Depósito de R$ 1000 realizado. Novo saldo: R$ " + conta1.getSaldo());
        
        conta1.depositar(-200); // Tentativa de depósito inválido
        System.out.println("Tentativa de depositar R$ -200 (ignorado). Saldo atual: R$ " + conta1.getSaldo());
    }
}

// Implementação da classe com seus métodos
class Conta {
    private int numero;
    private double saldo;

    // Construtor 1
    public Conta(int numero) {
        this.numero = numero;
        this.saldo = 0.0;
    }

    // Construtor 2 (Sobrecarga)
    public Conta(int numero, double saldoInicial) {
        this.numero = numero;
        this.saldo = saldoInicial;
    }

    // Getter para leitura do número
    public int getNumero() {
        return this.numero;
    }

    // Setter para alteração do número
    public void setNumero(int numero) {
        this.numero = numero;
    }

    // Getter para leitura do saldo
    public double getSaldo() {
        return this.saldo;
    }

    // Não criamos um setSaldo()! A alteração ocorre via regra de negócio:
    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }
}
```
##  Segundo Projeto - Naruto - Batalha Ninja

Neste exercício, vamos modelar e simular uma batalha entre dois nijas. Leia atentamente as regras e transforme tudo o que está sendo solicitado em classes Java respeitando os princípios da OO que vimos até aqui.

## Aula 10 - Pilar de Herança e Atributo de Composição

**Revisão do Projeto**

Antes de começarmos, vamos revisar rapidamente nosso projeto atual:

Temos uma classe `Conta` com os atributos `número` e `saldo`.
A classe `Conta` possui métodos para sacar, depositar e transferir.

### Estrutura do Projeto
### *Criando um Novo Projeto*

Vá em `File > New > Project` e siga as instruções para criar um novo projeto.   
Crie um diretório para as classes de teste e marque-o como tal.

### *Classe Conta*

A classe Conta deve ter os seguintes atributos:  
`private int numero;`  
`private double saldo;`  

Construtores:
Um que recebe apenas o número da conta.  
Outro que recebe o número e o saldo inicial.  

Métodos para operações:
>sacar(), depositar(), transferir().

### Introduzindo a Classe Pessoa

Para representar o titular da conta, criaremos uma classe Pessoa:

Atributos da Classe Pessoa:
>private String nome;  
private String cpf;  
private String rg;

### *Implementação da Classe Pessoa*

```java 
public class Pessoa {
    private String nome;
    private String cpf;
    private String rg;

    // Getters e Setters
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }
    public String getRg() { return rg; }
    public void setRg(String rg) { this.rg = rg; }
}
```
Atualizando a Classe Conta

Agora, vamos atualizar a classe Conta para incluir um atributo do tipo Pessoa:

Adicione `private Pessoa titular;`.

Modifique os construtores para aceitar um objeto `Pessoa`.

### Ajustes nos Testes
Com a nova estrutura, será necessário ajustar os testes unitários da classe `Conta` para incluir o titular:

Crie um objeto `Pessoa` para cada teste.

### Implementando a Classe Funcionário

Agora, vamos criar uma classe `Funcionário` que herda de Pessoa:

### *Atributos da Classe Funcionário:*
>private double salario;  
private String matricula;

### *Implementação da Classe Funcionário*

```java
public class Funcionario extends Pessoa {
    private double salario;
    private String matricula;

    public double getSalarioComBonificacao() {
        return salario * 1.1; // 10% de bonificação
    }
}
```

### Testando a Classe Funcionário
Crie testes para validar o cálculo da bonificação:

Cenário de Teste:
Verifique se o salário com bonificação está correto.

### Exemplo de Teste
```java 
@Test
public void deveCalcularSalarioComBonificacao() {
    Funcionario funcionario = new Funcionario();
    funcionario.setSalario(1000);
    double salarioComBonificacao = funcionario.getSalarioComBonificacao();
    assertEquals(1100, salarioComBonificacao, 0.01);
}
```

```java
public class TesteFuncionario {
    public static void main(String[] args) {
        Funcionario funcionario = new Funcionario();
        funcionario.setSalario(1000);
        System.out.println("Salário com bonificação: " + funcionario.getSalarioComBonificacao());
    }
}
```

## Aula 11 - Polimorfismo

### Revisão de Herança
Na aula anterior, discutimos herança, onde a classe Funcionário herda da classe Pessoa, e as classes Gerente e Vendedor herdam de Funcionário. Essa estrutura permite que Gerente e Vendedor sejam tipos especializados de Funcionário.

### Polimorfismo Estático
Sobrecarga de Métodos
O polimorfismo estático, também conhecido como sobrecarga, ocorre quando dois ou mais métodos têm o mesmo nome, mas diferentes assinaturas. Por exemplo:

```java 
public class Funcionario {
    private double salario;

    public double getSalarioComBonus() {
        return salario + 100; // Bônus padrão
    }

    public double getSalarioComBonus(double percentual) {
        return salario + (salario * percentual / 100); // Bônus dinâmico
    }
}
```

### Polimorfismo Dinâmico

Sobrescrita de Métodos
O polimorfismo dinâmico ocorre quando uma classe filha sobrescreve um método da classe pai. Por exemplo, um Gerente pode ter um cálculo de salário diferente:

```java
public class Gerente extends Funcionario {
    private boolean gerenteRegional;

    @Override
    public double getSalarioComBonus() {
        if (this.gerenteRegional) {
            return super.getSalarioComBonus(20); // Bônus de 20% para gerentes regionais
        }
        return super.getSalarioComBonus(); // Bônus padrão
    }
}
```
### Exemplo de Uso em Relatórios

Podemos criar um método que imprime dados de diferentes tipos de funcionários:

```java 
public void imprimirDados(Funcionario funcionario) {
    System.out.println("Nome: " + funcionario.getNome());
    System.out.println("Salário: " + funcionario.getSalario());
    System.out.println("Salário com Bônus: " + funcionario.getSalarioComBonus());
}
```

```java
public class PolimorfismoExemplo {
    public static void main(String[] args) {
        Funcionario funcionario = new Funcionario();
        funcionario.setSalario(1000);
        System.out.println("Salário com Bônus Padrão: " + funcionario.getSalarioComBonus());
        System.out.println("Salário com Bônus Dinâmico (15%): " + funcionario.getSalarioComBonus(15));

        Gerente gerente = new Gerente();
        gerente.setSalario(2000);
        gerente.setGerenteRegional(true);
        System.out.println("Salário com Bônus para Gerente Regional (20%): " + gerente.getSalarioComBonus());
    }
}
```

## Projeto - Mercado da Bola
>Devem existir obrigatóriamente na solução entregue testes unitários com os seguintes nomes:  
deveSerPossivelNegociarUmGoleiroComUmClubeQueTemSaldoEmCaixa  
naoDeveSerPossivelNegociarUmAtacanteComUmClubeQueTemReputacaoHistoricaMenorQueASua  
naoDeveSerPossivelNegociarPorFaltaDeCaixaDisponivel  
deveCalcularCorretamenteOPrecoDoMeioCampoComMenosDeTrintaAnos  
deveCalcularCorretamenteOPrecoDoMeioCampoComMaisDeTrintaAnos 


## Aula 12 - Array e Debug

### O que é um Array?

Um Array é uma estrutura de dados que permite armazenar múltiplos valores do mesmo tipo em uma única variável. As principais características dos Arrays são:

>1. Tamanho Fixo
O tamanho de um Array é definido no momento de sua criação e não pode ser alterado posteriormente. Por exemplo, um Array de tamanho 5 pode armazenar 5 elementos.  

>2. Acesso Posicional
Os elementos são acessados por meio de índices, que começam em 0. Assim, para um Array de tamanho 5, os índices vão de 0 a 4.

>3. Tipo Homogêneo
Todos os elementos de um Array devem ser do mesmo tipo. Por exemplo, um Array de inteiros não pode conter Strings ou outros tipos de dados.

### *Criando um Array em Java*
Para criar um Array em Java, utilizamos a seguinte sintaxe:

```java 
char[] nomePablo = new char[5];
```
Neste exemplo, estamos criando um Array de caracteres com 5 posições.

### *Atribuindo Valores*
Para atribuir valores a um Array, utilizamos a seguinte sintaxe:
```java 
nomePablo[0] = 'P';
nomePablo[1] = 'A';
nomePablo[2] = 'B';
nomePablo[3] = 'L';
nomePablo[4] = 'O';
```

### *Imprimindo Valores*
Para imprimir os valores de um Array, utilizamos:
```java
System.out.println(nomePablo[0]); // Imprime 'P'
```

### *Exemplo de Array de Inteiros*
```java
int[] numeros = new int[5];
numeros[0] = 5;
numeros[1] = 4;
numeros[2] = 3;
numeros[3] = 2;
numeros[4] = 1;
System.out.println(numeros[0]); // Imprime 5
```

### *Exemplo de Array de Strings*
```java
String[] nomes = new String[2];
nomes[0] = "Pablo";
nomes[1] = "Oliveira";
System.out.println(nomes[0] + " " + nomes[1]); // Imprime 'Pablo Oliveira'
```

### Erros Comuns
Um erro comum ao trabalhar com Arrays é acessar um índice que não existe:

`ArrayIndexOutOfBoundsException`: Isso ocorre quando tentamos acessar um índice fora do tamanho definido do Array.

### Utilizando Debug
A funcionalidade de Debug permite que você execute seu código passo a passo, analisando o estado das variáveis em cada etapa. Para usar o Debug:

`Coloque um breakpoint na linha desejada.` 
`Execute o programa em modo Debug.`   
`Utilize as opções de passo a passo para navegar pela execução.`

```java
public class ExemploArray {
    public static void main(String[] args) {
        char[] nomePablo = new char[5];
        nomePablo[0] = 'P';
        nomePablo[1] = 'A';
        nomePablo[2] = 'B';
        nomePablo[3] = 'L';
        nomePablo[4] = 'O';
        System.out.println(nomePablo[0]); // Imprime 'P'
    }
}
```

```java
public class ExemploNumeros {
    public static void main(String[] args) {
        int[] numeros = new int[5];
        numeros[0] = 5;
        numeros[1] = 4;
        numeros[2] = 3;
        numeros[3] = 2;
        numeros[4] = 1;
        System.out.println(numeros[0]); // Imprime 5
    }
}
```

```java
public class ExemploNomes {
    public static void main(String[] args) {
        String[] nomes = new String[2];
        nomes[0] = "Pablo";
        nomes[1] = "Oliveira";
        System.out.println(nomes[0] + " " + nomes[1]); // Imprime 'Pablo Oliveira'
    }
}
```


## Aula 13 - Laço For e Debug

### O que é um Laço For?
`Um laço for é uma estrutura de repetição que permite executar um bloco de código várias vezes, enquanto uma condição for verdadeira. Ele é composto por três partes principais:`

`Inicialização`: Define a variável de controle do laço.   
`Condição`: Determina quando o laço deve parar.   
`Incremento`: Atualiza a variável de controle após cada iteração.  
Estrutura do Laço For
A sintaxe básica do laço for é:

```java
for(inicialização; condição; incremento) {
    // código a ser executado
}
```

### Exemplo Básico de Laço For
Vamos criar um exemplo simples de um laço for que imprime números de 1 a 5:

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i &lt;= 5; i++) {
            System.out.println(i);
        }
    }
}
```

### Iterando sobre Arrays
Agora, vamos aplicar o laço for para percorrer um array de caracteres. Suponha que temos um array com o nome "Pablo":

```java
char[] nome = {'P', 'a', 'b', 'l', 'o'};
for(int i = 0; i &lt; nome.length; i++) {
    System.out.println(nome[i]);
}
```

### `Importante`: Acesso aos Índices
É crucial lembrar que os índices de arrays começam em 0. Portanto, ao iterar sobre um array, devemos garantir que a condição do laço não ultrapasse o tamanho do array.

### Debugging do Laço For
Utilizar o debug é uma excelente maneira de entender como o laço for funciona. Você pode adicionar breakpoints e acompanhar a execução do código passo a passo. Isso ajuda a identificar problemas, como acessar índices fora dos limites do array.

### Exemplo de Debug
Ao debugar o laço for, você pode observar:

`O valor da variável de controle em cada iteração.`  
`A condição que determina a continuidade do laço.`  
`O que acontece quando a condição não é mais verdadeira.`

```java
public class TesteFor {
    public static void main(String[] args) {
        for(int i = 1; i &lt;= 5; i++) {
            System.out.println(i);
        }
    }
}
```

```java
public class IterarArray {
    public static void main(String[] args) {
        char[] nome = {'P', 'a', 'b', 'l', 'o'};
        for(int i = 0; i &lt; nome.length; i++) {
            System.out.println(nome[i]);
        }
    }
}
```


## Aula 14 - Laço while e Debug

### Laço WHILE Determinado
O laço WHILE pode ser utilizado de forma semelhante ao FOR, mas possui uma estrutura diferente. Vamos ver um exemplo de um WHILE determinado:

### *Exemplo de WHILE Determinado*

```java 
int indiceWhile = 0;
while (indiceWhile &lt; 5) {
    System.out.println(indiceWhile);
    indiceWhile++;
}
```
Neste exemplo, o laço WHILE imprime o valor do índice enquanto ele for menor que 5. É importante lembrar que, se não incrementarmos o índice, o laço entrará em um loop infinito.

### Laço WHILE Indeterminado
O WHILE é ideal para situações onde o número de iterações não é conhecido previamente. Um exemplo clássico é a geração da sequência Fibonacci.

### *Exemplo de WHILE Indeterminado*

```java 
int anterior1 = 0;
int anterior2 = 1;
int proximo = 0;
int limite = 100;

System.out.println(anterior1);
System.out.println(anterior2);

while (proximo &lt; limite) {
    proximo = anterior1 + anterior2;
    System.out.println(proximo);
    anterior1 = anterior2;
    anterior2 = proximo;
}
```
Neste código, imprimimos a sequência Fibonacci até que o próximo número seja maior que 100. O laço continua até que a condição seja satisfeita, demonstrando sua natureza indeterminada.

### Debugging

Ao utilizar debug, podemos acompanhar a execução do laço e entender como as variáveis mudam em cada iteração. É uma ferramenta essencial para identificar problemas, como loops infinitos.

```jav
public class WhileDeterminado {
    public static void main(String[] args) {
        int indiceWhile = 0;
        while (indiceWhile &lt; 5) {
            System.out.println(indiceWhile);
            indiceWhile++;
        }
    }
}
```

```java
public class WhileIndeterminado {
    public static void main(String[] args) {
        int anterior1 = 0;
        int anterior2 = 1;
        int proximo = 0;
        int limite = 100;

        System.out.println(anterior1);
        System.out.println(anterior2);

        while (proximo &lt; limite) {
            proximo = anterior1 + anterior2;
            System.out.println(proximo);
            anterior1 = anterior2;
            anterior2 = proximo;
        }
    }
}
```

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


## Projeto - Exploração Espacial

Devido a eventos trágicos ocorridos no planeta Terra a raça humana se deparou com uma escacez de recursos naturais em seu habitat de origem e se viu obrigada a explorar outros planetas atrás destes recursos. O objetivo do trabalho é simular este cenário caótico.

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


## Projeto - Army Manager

Você será o responsavel por construir um sistema de simulação de custos de missoes militares, que deve atender as regras a seguir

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

## Aula 20 - Exceptions

### O que são Exceções?
Exceções são erros que ocorrem durante a execução de um programa. Em Java, esses erros são tratados como exceções, e o tratamento adequado é essencial para evitar o encerramento inesperado do programa.

### Exemplo de Código

Vamos criar um exemplo simples para ilustrar como as exceções funcionam:

### Criando a Classe

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Início do método 1");
        metodo2();
        System.out.println("Fim do método 1");
    }

    public static void metodo2() {
        System.out.println("Início do método 2");
        int resultado = 10 / 0; // Isso causará uma exceção
        System.out.println("Resultado: " + resultado);
    }
}
```

### Tratando Exceções com Try-Catch
Para tratar a exceção que ocorre ao tentar dividir por zero, utilizamos o bloco `try-catch`:

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Início do método 1");
        try {
            metodo2();
        } catch (ArithmeticException e) {
            System.out.println("Houve um erro ao calcular 10 / 0");
        }
        System.out.println("Fim do método 1");
    }

    public static void metodo2() {
        System.out.println("Início do método 2");
        int resultado = 10 / 0; // Isso causará uma exceção
        System.out.println("Resultado: " + resultado);
    }
}
```

### Entendendo a Pilha de Chamadas  
Quando ocorre uma exceção, o Java verifica se há um tratamento para ela na pilha de chamadas:

Se não houver tratamento, a exceção é lançada para o método que chamou o atual.

O processo continua até que um tratamento seja encontrado ou o programa seja encerrado.

### Exemplo de Pilha de Chamadas
Se o método `metodo2` lança uma exceção e não há tratamento, o controle volta para `metodo1`, e assim por diante. Se nenhum método na pilha tiver tratamento, o programa será encerrado.

```java
public class ExemploExcecao {
    public static void main(String[] args) {
        metodo1();
    }

    public static void metodo1() {
        System.out.println("Início do método 1");
        try {
            metodo2();
        } catch (ArithmeticException e) {
            System.out.println("Houve um erro ao calcular 10 / 0");
        }
        System.out.println("Fim do método 1");
    }

    public static void metodo2() {
        System.out.println("Início do método 2");
        int resultado = 10 / 0; // Isso causará uma exceção
        System.out.println("Resultado: " + resultado);
    }
}
```

## Projeto - Dicionário

Neste exercício vamos modelar um dicionário que armazena palavras em Português e sua respectiva tradução para o Inglês, bem como palavras do Inglês e sua equivalente em Português.