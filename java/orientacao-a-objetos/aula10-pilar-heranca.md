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