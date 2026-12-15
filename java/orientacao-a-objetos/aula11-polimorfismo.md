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