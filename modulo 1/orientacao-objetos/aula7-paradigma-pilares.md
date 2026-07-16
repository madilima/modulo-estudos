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