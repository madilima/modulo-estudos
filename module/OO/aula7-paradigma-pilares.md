## Lesson 07 - Paradigm and Pillars of OO

### The Object-Oriented Paradigm

`In the context of programming, the object-oriented paradigm was defined by Alan Kay as developing systems that work like living beings. Each object is an autonomous unit that communicates with other objects through messages, allowing real-world elements to be abstracted into code.`

Examples of Abstraction
We can abstract several everyday elements, such as:

`A person: With characteristics like name and age, and behaviors like walking and speaking.
A product: Which can have attributes such as price and description.
The Four Pillars of Object Orientation
Object orientation is supported by four fundamental pillars:`

**1. Abstraction** 
`Abstraction involves thinking about the problem to be solved and defining the necessary data structures. For example, when performing a financial calculation, we must identify which data and behaviors are needed to represent accounts and transactions.`

**2. Encapsulation**
`Encapsulation refers to the organization of objects and their information, ensuring that one object does not interfere with the behavior of another, while they can still communicate through messages.`

**3. Inheritance**
`Inheritance allows the specialization of behaviors. A parent class can have child classes that inherit behaviors, but also have their own specific characteristics.`

**4. Polymorphism**
`Polymorphism allows behaviors to be changed within inheritance relationships, making it possible for different objects to respond in distinct ways to the same message.`
```java
public class ExemploAbstracao {
    public static void main(String[] args) {
        System.out.println("--- OBJECT ABSTRACTION TEST ---");
        
        // Instantiating objects based on our abstractions (Classes)
        Pessoa pessoa = new Pessoa("João", 30);
        Produto produto = new Produto("Laptop", 2500.00);
        
        System.out.println("\nDisplaying the objects created in memory:");
        System.out.println(pessoa.toString());
        System.out.println(produto.toString());
    }
}

// 1. Abstraction of the real world: Pessoa class
class Pessoa {
    // Encapsulation (private attributes)
    private String nome;
    private int idade;

    // Constructor
    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    // Behavior
    @Override
    public String toString() {
        return "Pessoa object -> Name: " + nome + " | Age: " + idade;
    }
}
```