# Base de Estudos — Java (Aula 01 a Aula 20)

> Guia de referência linha a linha: o **quê**, o **como** e o **porquê** de cada trecho de código.

---

## Aula 01 — Primeiro Programa (Hello World)

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World");
        System.out.println("Teste de execução");
    }
}
```

| Linha | O que é | Como funciona | Por quê |
|---|---|---|---|
| `public class HelloWorld` | Declaração de classe | Toda linha de código em Java precisa estar dentro de uma classe. `public` significa que a classe pode ser acessada de qualquer lugar. O nome da classe deve ser igual ao nome do arquivo (`HelloWorld.java`) | Java é 100% orientado a objetos — não existe código "solto", tudo vive dentro de uma classe |
| `public static void main(String[] args)` | Método principal (ponto de entrada) | A JVM (máquina virtual Java) procura exatamente por esse método para começar a execução. `static` significa que o método pertence à classe e não a um objeto — por isso pode ser chamado sem instanciar nada. `void` indica que o método não retorna valor. `String[] args` é um array de argumentos que podem ser passados via linha de comando | É o "contrato" que o Java exige para saber onde começar a rodar o programa |
| `System.out.println("Hello World");` | Chamada de método | `System` é uma classe do Java; `out` é um objeto de saída (representa o console); `println` é o método que imprime o texto e pula uma linha | Forma padrão de exibir informação no console para debug e feedback visual |

---

## Aula 02 — Variáveis e Tipos Primitivos

### Declarando e alterando uma variável

```java
int idade = 25;
System.out.println(idade);
idade = 29;
System.out.println(idade);
```

- `int idade = 25;` → declara uma variável do tipo `int` (número inteiro) chamada `idade` e **atribui** o valor 25 a ela. O tipo define quanto espaço em memória será reservado e que tipo de valor pode ser guardado.
- `idade = 29;` → como a variável já existe, não repetimos o tipo; apenas sobrescrevemos o valor anterior (25) pelo novo (29). Variáveis são "caixas" que podem ter seu conteúdo trocado.

### Comentários

```java
// Este é um comentário de uma linha
/* Este é um comentário
de múltiplas linhas */
```
Comentários **não são executados**; servem para explicar o código para humanos. `//` comenta até o fim da linha; `/* ... */` comenta um bloco inteiro, mesmo em várias linhas.

### Tipos primitivos usados

- **`int`** → números inteiros (sem casas decimais).
- **`double`** → números com casas decimais (ponto flutuante).
- **`boolean`** → apenas `true` ou `false`.
- **`char`** → um único caractere, entre aspas simples (`'A'`).

Cada tipo existe porque a memória é reservada de forma diferente para cada um — usar o tipo certo evita desperdício e erros de cálculo.

### Cálculo com variáveis (área de um retângulo)

```java
int ladoA = 2;
int ladoB = 3;
int area = ladoA * ladoB;
System.out.println(area);
```
`area` recebe o resultado da **multiplicação** de `ladoA` por `ladoB`. O Java calcula o lado direito do `=` primeiro e só depois guarda o resultado na variável da esquerda.

### Cópia de valores entre variáveis

```java
int i = 2;
int j = i;
i = 3;
System.out.println(i); // 3
System.out.println(j); // 2
```
- `int j = i;` copia o **valor atual** de `i` (2) para `j`. A partir daqui, `i` e `j` são independentes.
- Mudar `i` para 3 **não** afeta `j`, porque tipos primitivos são copiados por valor (cada variável tem seu próprio espaço de memória).

### Conversão de tipos (casting)

```java
double pi = 3.14159;
int piInteiro = (int) pi;
System.out.println(pi);        // 3.14159
System.out.println(piInteiro); // 3
```
`(int) pi` é um **cast explícito**: converte um `double` para `int` **truncando** (cortando) a parte decimal, sem arredondar. É necessário porque Java não converte automaticamente tipos "maiores" (double) para "menores" (int), já que isso pode perder informação.

### Strings

```java
String nome = "Pablo Oliveira";
System.out.println(nome);
```
`String` não é um tipo primitivo, é uma **classe** — representa uma sequência de caracteres entre aspas duplas.

---

## Aula 03 — Operadores Aritméticos e Constantes

### Constantes

```java
final double PI = 3.14;
PI = 2; // Erro: não é possível atribuir um valor a uma variável final
```
`final` transforma a variável em **constante**: o valor só pode ser atribuído uma vez. Tentar mudar depois gera erro de compilação. Por convenção, nomes de constantes ficam em MAIÚSCULAS (`PI`).

### Operadores aritméticos

```java
int a = 8;
int b = 3;
System.out.println("Soma: " + (a + b));         // 11
System.out.println("Subtração: " + (a - b));    // 5
System.out.println("Multiplicação: " + (a * b));// 24
System.out.println("Divisão: " + (a / b));       // 2 (divisão inteira!)
System.out.println("Módulo: " + (a % b));        // 2 (resto da divisão)
```
- `+` `-` `*` funcionam como na matemática comum.
- `/` entre dois `int` faz **divisão inteira**: descarta a parte decimal (8/3 = 2, não 2.66).
- `%` (módulo) retorna o **resto** da divisão (8 dividido por 3 dá 2 e sobra 2).
- O `+` dentro de `System.out.println("Soma: " + (a+b))` está **concatenando** texto com número: o Java converte o número em texto automaticamente para juntar as duas partes.
- Os parênteses em `(a + b)` garantem que a soma aconteça **antes** da concatenação com a string (senão a ordem das operações mudaria o resultado).

### Operadores com `double`

```java
double x = 2.1;
double y = 3.2;
System.out.println("Divisão: " + (x / y));  // divisão "de verdade", com decimais
System.out.println("Módulo: " + (y % x));   // resto também com decimais
```
Com `double`, a divisão **preserva as casas decimais** — diferente da divisão inteira do exemplo acima.

---

## Aula 04 — Testes Unitários e Padrão AAA

### O padrão AAA
- **Arrange** → preparar os dados/objetos necessários para o teste.
- **Act** → executar a ação que está sendo testada.
- **Assert** → verificar se o resultado é o esperado.

### Classe de produção

```java
public class Calculadora {
    public int soma(int valorA, int valorB) {
        return valorA + valorB;
    }
}
```
- `public int soma(...)` → método público que **retorna** um `int` (por isso `return`).
- `return valorA + valorB;` → devolve a soma para quem chamou o método, encerrando a execução do método nesse ponto.

### Classe de teste

```java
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
```
- `import org.junit.Assert;` e `import org.junit.Test;` → trazem para o arquivo as classes/funcionalidades do JUnit (framework de testes) que não pertencem ao pacote padrão do Java.
- `@Test` → uma **anotação**; avisa ao JUnit que o método abaixo dela é um teste e deve ser executado automaticamente pelo motor de testes.
- `Calculadora calculadora = new Calculadora();` → cria (**instancia**) um objeto da classe `Calculadora` usando `new`. Isso reserva memória para um objeto real seguindo o "molde" da classe.
- `calculadora.soma(valorA, valorB)` → chama o método `soma` **naquele objeto específico**, passando os dois valores como argumentos.
- `Assert.assertEquals(resultadoEsperado, soma);` → compara o valor esperado com o valor obtido; se forem diferentes, o teste **falha** e o JUnit reporta o erro.

### Teste com `delta` (para números decimais)

```java
Assert.assertEquals(resultadoEsperado, soma, delta);
```
Ao comparar `double`, não se usa `==` nem `assertEquals` simples, porque números de ponto flutuante têm imprecisões de arredondamento. O `delta` é a **margem de erro aceitável** (ex: `0.01`) — o teste passa se a diferença entre esperado e obtido for menor que esse valor.

### Sobrecarga de métodos (Overload)

```java
class Calculadora {
    public int soma(int valorA, int valorB) { return valorA + valorB; }
    public double soma(double valorA, double valorB) { return valorA + valorB; }
}
```
Dois métodos com o **mesmo nome**, mas parâmetros de tipos diferentes. O Java decide qual usar de acordo com o tipo dos argumentos passados na chamada — isso é chamado de **sobrecarga (overload)**, uma forma de polimorfismo estático.

---

## Aula 05 — Operadores Lógicos

Trabalham com valores `boolean` (`true`/`false`) e retornam `boolean`.

### AND (`&&`)
```java
boolean resultado = cond1 && cond2;
```
Só é `true` se **as duas** condições forem verdadeiras. Usado quando **todas** as regras precisam ser satisfeitas ao mesmo tempo.

### OR (`||`)
```java
boolean resultado = cond1 || cond2;
```
É `true` se **pelo menos uma** condição for verdadeira. Usado quando basta **uma** regra ser satisfeita.

### XOR (`^`)
```java
boolean resultado = cond1 ^ cond2;
```
É `true` somente quando as condições são **diferentes** entre si (uma true e outra false). Útil para "ou exclusivo": só um dos dois pode acontecer.

### NOT (`!`)
```java
boolean resultado = !cond;
```
**Inverte** o valor: transforma `true` em `false` e vice-versa. Usado para negar uma condição sem reescrevê-la.

```java
boolean cond1 = (1 > 0); // true
boolean cond2 = (1 > -1); // true
```
Aqui `cond1` e `cond2` não recebem `true`/`false` diretamente — recebem o **resultado de uma comparação**, que já é um valor booleano.

---

## Aula 06 — Operadores Relacionais

Comparam dois valores e sempre retornam `boolean`:

| Operador | Significado | Exemplo | Resultado |
|---|---|---|---|
| `>` | maior que | `3 > 7` | `false` |
| `>=` | maior ou igual | `3 >= 7` | `false` |
| `<` | menor que | `3 < 4` | `true` |
| `<=` | menor ou igual | `3 <= 3` | `true` |
| `==` | igual a | `4 == 4` | `true` |
| `!=` | diferente de | `4 != 5` | `true` |

**Atenção importante**: `==` compara **valores** (funciona bem para primitivos como `int`, `double`); é diferente de `=`, que **atribui** um valor. Confundir os dois é um erro comum de iniciante (`if (x = 5)` é atribuição, não comparação, e nem compila para `boolean`).

---

## Aula 07 — Paradigma de Orientação a Objetos (OO)

**Ideia central**: modelar o código como um conjunto de "objetos" que representam elementos do mundo real (uma pessoa, um produto, uma conta), cada um com **características** (atributos) e **comportamentos** (métodos), comunicando-se entre si.

### Os quatro pilares da OO
1. **Abstração** — focar no que é essencial para resolver o problema, ignorando detalhes irrelevantes.
2. **Encapsulamento** — proteger os dados internos de um objeto, controlando como eles são acessados/alterados.
3. **Herança** — permitir que uma classe "filha" reaproveite comportamentos de uma classe "pai".
4. **Polimorfismo** — permitir que objetos diferentes respondam de formas diferentes à mesma "mensagem" (chamada de método).

### Exemplo de abstração

```java
class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    @Override
    public String toString() {
        return "Objeto Pessoa -> Nome: " + nome + " | Idade: " + idade;
    }
}
```
- `private String nome;` → atributo **privado**: só pode ser acessado de dentro da própria classe (isso já é encapsulamento aparecendo).
- `public Pessoa(String nome, int idade) { ... }` → **construtor**: método especial, com o mesmo nome da classe e sem tipo de retorno, chamado automaticamente quando fazemos `new Pessoa(...)`. Serve para inicializar o objeto com valores.
- `this.nome = nome;` → `this` se refere **ao próprio objeto sendo criado**. Como o parâmetro do construtor se chama igual ao atributo (`nome`), usamos `this.nome` para dizer "o atributo da classe" e diferenciar do parâmetro recebido.
- `@Override` → anotação que avisa que este método está **substituindo** um método já existente na superclasse (`Object`, da qual toda classe Java herda implicitamente).
- `public String toString()` → método padrão de qualquer objeto Java; define como o objeto deve ser representado em texto quando impresso.

```java
Pessoa pessoa = new Pessoa("João", 30);
System.out.println(pessoa.toString());
```
`new Pessoa("João", 30)` cria um objeto novo na memória, executando o construtor com esses valores.

---

## Aula 08 — Pilar da Abstração

### As três perguntas da abstração
1. Qual o problema a resolver?
2. Quais dados são necessários?
3. Quais funções (comportamentos) são necessárias?

### Estrutura de classe simples (atributos públicos)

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
Aqui os atributos são `public` (ainda sem encapsulamento — isso é abordado só na Aula 09). `apresentar()` é um **método de instância**: usa os atributos do objeto no qual for chamado.

```java
Pessoa pablo = new Pessoa();
pablo.nome = "Pablo";
pablo.idade = 18;
pablo.apresentar();
```
- `new Pessoa()` cria um objeto vazio (usando o construtor padrão, já que a classe não define um construtor próprio).
- `pablo.nome = "Pablo";` acessa e define o atributo diretamente (possível porque é `public`).
- `pablo.apresentar();` executa o método **usando os dados daquele objeto específico** (`pablo`) — por isso, se criarmos outro objeto `maria`, o mesmo método imprimirá dados diferentes.

### Classe x Objeto
- **Classe**: o molde/planta (define quais atributos e métodos existem).
- **Objeto**: uma instância real, concreta, criada a partir da classe, com valores próprios.

### Cálculo de comissão

```java
public class CalculadorComissao {
    public double valorVendido;
    public double percentualComissao;

    public double calcularComissao() {
        return (valorVendido * percentualComissao) / 100;
    }
}
```
`calcularComissao()` não recebe parâmetros porque usa diretamente os **atributos do próprio objeto** (`valorVendido` e `percentualComissao`) que já foram definidos antes de chamar o método. A fórmula é a regra de negócio: percentual sobre o valor vendido.

---

## Estrutura de projeto Maven

- `src/main/java` → onde fica o **código de produção** (as classes reais do sistema).
- `src/test/java` → onde ficam as **classes de teste**.
- `pom.xml` → arquivo de configuração do Maven; declara dependências (como o JUnit) e como o projeto deve ser construído.

O Maven organiza tudo automaticamente para separar código de produção do código de teste, e gerencia bibliotecas externas sem precisar baixá-las manualmente.

---

## Aula 09 — Encapsulamento, Condicionais e Construtores

### Encapsulamento na prática

```java
class Conta {
    private double saldo;

    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    public boolean sacar(double valor) {
        if (this.saldo >= valor && valor > 0) {
            this.saldo -= valor;
            return true;
        }
        return false;
    }

    public double getSaldo() {
        return this.saldo;
    }
}
```
- `private double saldo;` → o atributo fica **oculto** do mundo externo; ninguém fora da classe pode alterar `saldo` diretamente (`conta.saldo = 999999` não compila).
- `if (valor > 0)` → **condicional**: só executa o bloco de dentro se a condição for verdadeira. Aqui impede depósitos negativos.
- `this.saldo += valor;` → é o mesmo que `this.saldo = this.saldo + valor;` (operador de atribuição composta): soma `valor` ao saldo atual e guarda o resultado de volta em `saldo`.
- `if (this.saldo >= valor && valor > 0)` → só permite o saque se **houver saldo suficiente E** o valor solicitado for positivo (uso do `&&` da Aula 05).
- `this.saldo -= valor;` → subtrai o valor sacado do saldo.
- `return true;` / `return false;` → o método `sacar` **avisa quem chamou** se a operação deu certo ou não, permitindo tratar o caso de falha (ex: saldo insuficiente).
- `getSaldo()` → um **getter**: método público que permite **ler** um atributo privado sem poder alterá-lo diretamente. Essa é a essência do encapsulamento: controlar como o dado é acessado.

### Transferência (reaproveitando métodos)

```java
public boolean transferir(Conta destino, double valor) {
    if (this.sacar(valor)) {
        destino.depositar(valor);
        return true;
    }
    return false;
}
```
- `Conta destino` → o parâmetro é **outro objeto** do tipo `Conta` (a conta que vai receber o dinheiro).
- `this.sacar(valor)` → reaproveita a lógica já escrita no método `sacar`, evitando duplicar a validação de saldo.
- Se o saque desse na própria conta (`this`) funcionar, deposita na conta `destino`. Isso mostra objetos "conversando" entre si — um pilar da OO (mensagens entre objetos).

### Getters e Setters

```java
public int getNumero() { return this.numero; }
public void setNumero(int numero) { this.numero = numero; }
```
- **Getter** (`getX`) → devolve o valor do atributo (leitura).
- **Setter** (`setX`) → recebe um novo valor e o atribui ao atributo (escrita).
Nem todo atributo precisa dos dois: por exemplo, `Conta` não tem `setSaldo()` de propósito — o saldo só deve mudar através das regras de negócio (`depositar`/`sacar`), nunca diretamente, para proteger a integridade dos dados.

### Construtores (sobrecarregados)

```java
public Conta(int numero) {
    this.numero = numero;
    this.saldo = 0.0;
}

public Conta(int numero, double saldoInicial) {
    this.numero = numero;
    this.saldo = saldoInicial;
}
```
Dois construtores com **assinaturas diferentes** (quantidade/tipo de parâmetros): dão flexibilidade para criar o objeto de mais de uma forma — `new Conta(123)` (saldo começa em zero) ou `new Conta(456, 500.0)` (já nasce com saldo).

---

## Aula 10 — Herança e Composição

### Composição (um objeto "tem" outro objeto)

```java
public class Pessoa {
    private String nome;
    private String cpf;
    private String rg;
    // getters e setters
}
```
E depois, dentro de `Conta`:
```
private Pessoa titular;
```
Isso é **composição**: a classe `Conta` **tem** um atributo do tipo `Pessoa`. Representa a relação "Conta possui um Titular" — diferente de herança, que representa "é um tipo de".

### Herança

```java
public class Funcionario extends Pessoa {
    private double salario;
    private String matricula;

    public double getSalarioComBonificacao() {
        return salario * 1.1;
    }
}
```
- `extends Pessoa` → `Funcionario` **herda** todos os atributos e métodos públicos/protegidos de `Pessoa` automaticamente, e ainda pode ter os seus próprios (`salario`, `matricula`). Representa a relação "Funcionário **é uma** Pessoa".
- `salario * 1.1` → multiplica o salário por 1.1 para aplicar 10% de bonificação (110% do valor original).
- Não é necessário reescrever `nome`, `cpf`, `rg` — eles já "vêm" da classe pai.

```java
Funcionario funcionario = new Funcionario();
funcionario.setSalario(1000);
double salarioComBonificacao = funcionario.getSalarioComBonificacao();
```
`setSalario` provavelmente vem de um getter/setter definido na própria classe `Funcionario` (não mostrado, mas seguindo o padrão das aulas anteriores).

---

## Aula 11 — Polimorfismo

### Polimorfismo estático (sobrecarga — já visto na Aula 04)

```java
public double getSalarioComBonus() {
    return salario + 100;
}

public double getSalarioComBonus(double percentual) {
    return salario + (salario * percentual / 100);
}
```
Mesmo nome de método, mas parâmetros diferentes (um sem argumento, outro com `double percentual`). O Java escolhe qual executar de acordo com **o que foi passado na chamada**.

### Polimorfismo dinâmico (sobrescrita)

```java
public class Gerente extends Funcionario {
    private boolean gerenteRegional;

    @Override
    public double getSalarioComBonus() {
        if (this.gerenteRegional) {
            return super.getSalarioComBonus(20);
        }
        return super.getSalarioComBonus();
    }
}
```
- `@Override` → `Gerente` está **redefinindo** o comportamento de um método que já existia em `Funcionario`.
- `super.getSalarioComBonus(20)` → `super` chama o método **da classe pai** (não o de `Gerente`), evitando recursão infinita e reaproveitando a lógica original com um argumento diferente.
- O `if` decide qual versão de bônus aplicar dependendo do estado do próprio objeto (`gerenteRegional`).

**Por que isso é poderoso**: se tivermos uma lista de `Funcionario` contendo objetos `Gerente` e `Vendedor` misturados, e chamarmos `funcionario.getSalarioComBonus()` para cada um, o Java executa **automaticamente a versão certa** para cada objeto — isso é o polimorfismo dinâmico "decidindo em tempo de execução" qual método rodar.

```java
public void imprimirDados(Funcionario funcionario) {
    System.out.println("Salário com Bônus: " + funcionario.getSalarioComBonus());
}
```
Esse método aceita **qualquer subtipo** de `Funcionario` (inclusive `Gerente`), porque toda subclasse **é um** `Funcionario` (herança) — outro exemplo de polimorfismo.

---

## Aula 12 — Arrays

### Características
1. **Tamanho fixo** — definido na criação, não muda depois.
2. **Acesso posicional** — por índice, começando em `0`.
3. **Tipo homogêneo** — todos os elementos são do mesmo tipo.

```java
char[] nomePablo = new char[5];
nomePablo[0] = 'P';
nomePablo[1] = 'A';
nomePablo[2] = 'B';
nomePablo[3] = 'L';
nomePablo[4] = 'O';
System.out.println(nomePablo[0]); // 'P'
```
- `char[] nomePablo` → declara uma variável do tipo "array de char".
- `new char[5]` → **aloca memória** para 5 posições de `char`, todas inicialmente com valor padrão (`'\u0000'` para char).
- `nomePablo[0] = 'P';` → atribui o valor ao **índice 0** (primeira posição). Como o array tem 5 posições, os índices válidos vão de `0` a `4`.
- Acessar um índice fora do intervalo (ex: `nomePablo[5]`) gera `ArrayIndexOutOfBoundsException` — um erro em tempo de execução, não de compilação.

### Debug
Ferramenta para executar o código **passo a passo**, colocando um *breakpoint* (ponto de parada) em uma linha e observando o valor das variáveis a cada instante. Essencial para entender por que um array (ou qualquer lógica) não está se comportando como esperado.

---

## Aula 13 — Laço `for`

```java
for (inicialização; condição; incremento) {
    // código a ser executado
}
```
- **Inicialização** → executa **uma vez**, antes do laço começar (ex: `int i = 1`).
- **Condição** → verificada **antes de cada repetição**; enquanto for `true`, o laço continua.
- **Incremento** → executado **ao final de cada repetição** (ex: `i++`, que soma 1 a `i`).

```java
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}
```
Passo a passo: `i` começa em 1 → imprime 1 → `i` vira 2 (após o bloco) → verifica `2 <= 5` (true) → imprime 2 → ... até `i = 6`, quando `6 <= 5` é `false` e o laço para.

### Iterando um array com `for`

```java
char[] nome = {'P', 'a', 'b', 'l', 'o'};
for (int i = 0; i < nome.length; i++) {
    System.out.println(nome[i]);
}
```
- `{'P', 'a', 'b', 'l', 'o'}` → forma resumida de criar e já popular um array.
- `nome.length` → propriedade que devolve o **tamanho** do array (5, nesse caso).
- Usar `i < nome.length` (e não `<=`) é o que evita o erro `ArrayIndexOutOfBoundsException`, já que os índices válidos vão de `0` a `length - 1`.

---

## Aula 14 — Laço `while`

### While determinado

```java
int indiceWhile = 0;
while (indiceWhile < 5) {
    System.out.println(indiceWhile);
    indiceWhile++;
}
```
Diferente do `for`, o `while` só tem a **condição** explícita — a inicialização e o incremento ficam fora/dentro do bloco manualmente. Se esquecermos `indiceWhile++`, a condição nunca vira `false` e temos um **loop infinito**.

### While indeterminado (Fibonacci)

```java
int anterior1 = 0;
int anterior2 = 1;
int proximo = 0;
int limite = 100;

while (proximo < limite) {
    proximo = anterior1 + anterior2;
    System.out.println(proximo);
    anterior1 = anterior2;
    anterior2 = proximo;
}
```
- Aqui não sabemos **de antemão** quantas repetições vão acontecer — depende de quando `proximo` ultrapassar `limite`. Por isso é "indeterminado", ideal para `while`.
- `proximo = anterior1 + anterior2;` → calcula o próximo número da sequência de Fibonacci (soma dos dois anteriores).
- `anterior1 = anterior2; anterior2 = proximo;` → "desliza" a janela: o que era o segundo anterior vira o primeiro, e o número recém-calculado vira o segundo, preparando a próxima iteração.

---

## Aula 15 — Listas (`ArrayList`)

```java
import java.util.ArrayList;
import java.util.List;

List<String> nomes = new ArrayList<>();
```
- `List` é uma **interface** (um contrato: "algo que se comporta como lista"); `ArrayList` é uma **implementação concreta** dessa interface. Programa-se pensando na interface (`List<String>`) para manter o código flexível, mas instancia-se a implementação (`new ArrayList<>()`).
- `<String>` → **generics**: define que essa lista só vai guardar objetos do tipo `String`, evitando erros de tipo em tempo de compilação.
- Diferente de array, **listas não têm tamanho fixo** — crescem e diminuem dinamicamente.

```java
nomes.add("Pablo");
nomes.add("César");
System.out.println(nomes.size());  // 2
System.out.println(nomes.get(1));  // "César" (índice 1 = segundo elemento)
nomes.remove(1);                    // remove o elemento no índice 1
nomes.clear();                      // remove todos os elementos
```
- `add()` → insere um elemento no final da lista.
- `size()` → devolve a quantidade atual de elementos.
- `get(indice)` → devolve o elemento naquela posição (índices também começam em 0).
- `remove(indice)` → remove o elemento daquele índice, e os elementos seguintes "deslizam" uma posição para trás.
- `clear()` → esvazia a lista inteira.

```java
for (String nome : nomes) {
    System.out.println(nome);
}
```
Laço **for-each**: percorre cada elemento da lista automaticamente, sem precisar controlar índice manualmente — mais simples e menos propenso a erros que o `for` tradicional quando só precisamos ler os valores.

---

## Aula 16 — `Map` (Mapas / Dicionários)

```java
import java.util.HashMap;
import java.util.Map;

Map<Integer, String> jogadores = new HashMap<>();
```
Um `Map` guarda pares **chave → valor**. Aqui, a chave é `Integer` (número da camisa) e o valor é `String` (nome do jogador). Diferente de listas, o acesso não é por posição, e sim pela **chave**.

```java
jogadores.put(1, "Tafarel");
jogadores.put(10, "D'Alessandro");
String nome = jogadores.get(10); // "D'Alessandro"
jogadores.remove(10);
boolean temJogador = jogadores.containsKey(9);
boolean temDali = jogadores.containsValue("D'Alessandro");
```
- `put(chave, valor)` → adiciona (ou substitui, se a chave já existir) um par no mapa.
- `get(chave)` → devolve o valor associado àquela chave (ou `null` se a chave não existir).
- `remove(chave)` → remove o par correspondente àquela chave.
- `containsKey()` / `containsValue()` → verificam a **existência** de uma chave ou de um valor no mapa, retornando `boolean`.

```java
for (Integer chave : jogadores.keySet()) {
    System.out.println("Camisa " + chave + ", Nome: " + jogadores.get(chave));
}
```
- `keySet()` → devolve o conjunto de **todas as chaves** do mapa.
- O for-each percorre cada chave, e dentro do laço usamos `get(chave)` para buscar o valor correspondente — assim conseguimos imprimir pares chave/valor completos.

---

## Aula 17 — Interfaces

```java
public interface Camera {
    void ativarCamera();
    void desativarCamera();
    void capturarFoto();
}
```
- Uma **interface** define **o quê** deve ser feito (a "assinatura" dos métodos), mas não **como** — não tem corpo/implementação, só a declaração (termina com `;`, sem chaves).
- É um **contrato**: qualquer classe que "assine" esse contrato (`implements Camera`) é **obrigada** a implementar todos os métodos declarados.

```java
public class Nokia6101 extends Celular implements Camera {
    private boolean cameraAtiva;

    public Nokia6101(String nome) {
        super(nome);
    }

    public void ativarCamera() { cameraAtiva = true; }
    public void desativarCamera() { cameraAtiva = false; }

    public void capturarFoto() {
        if (cameraAtiva) {
            this.nivelBateria -= CUSTO_ENERGIA_FOTO;
        }
    }
}
```
- `extends Celular implements Camera` → uma classe pode **herdar de apenas uma classe** (`extends`), mas **implementar várias interfaces** (`implements`) ao mesmo tempo — assim ela ganha comportamentos de mais de uma "fonte".
- `super(nome);` → chama o **construtor da classe pai** (`Celular`), passando `nome` adiante. É obrigatório quando a classe pai não tem construtor sem argumentos.
- Cada método da interface precisa ter sua implementação real aqui, senão o código não compila.
- `capturarFoto()` só desconta bateria **se a câmera estiver ativa** — regra de negócio controlada pelo estado interno do objeto (`cameraAtiva`).

**Por que usar interface em vez de só herança**: permite tratar objetos muito diferentes (um celular, uma máquina fotográfica, um drone) de forma uniforme, desde que todos implementem `Camera` — é outra forma de alcançar polimorfismo.

---

## Aula 18 — Classe Abstrata e Método Abstrato

```java
public abstract class Celular {
    public abstract void conectarOperadora();
}
```
- `abstract class` → uma classe que **não pode ser instanciada diretamente** (`new Celular()` não compila). Serve só como "molde" para outras classes.
- `abstract void conectarOperadora();` → **método abstrato**: só a assinatura, sem corpo. Toda subclasse concreta (não abstrata) é **obrigada** a implementá-lo.

```java
public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Conectando Galaxy S20 à operadora.");
    }
}
```
Cada subclasse concreta dá **sua própria implementação** ao mesmo método abstrato — de novo, polimorfismo em ação.

```java
Celular galaxy = new GalaxyS20();
galaxy.conectarOperadora();
```
Repare que a variável é declarada como `Celular` (o tipo abstrato/pai), mas o objeto real é `GalaxyS20`. Quando `conectarOperadora()` é chamado, o Java executa a versão específica de `GalaxyS20` — isso é possível graças ao polimorfismo dinâmico.

**Diferença entre interface e classe abstrata**: uma classe abstrata pode ter atributos, construtores e métodos **já implementados**, além dos abstratos; uma interface (tradicionalmente) só define contratos. Usa-se classe abstrata quando existe comportamento comum para compartilhar; interface quando só se quer garantir um contrato entre classes não necessariamente relacionadas.

---

## Aula 19 — Enum

```java
public enum TipoAparelho {
    COMUM,
    SMARTPHONE
}
```
`enum` (enumeração) define um **conjunto fixo e nomeado de constantes** — aqui, um aparelho só pode ser `COMUM` ou `SMARTPHONE`, nada mais. Isso evita erros como usar strings soltas (`"comum"`, `"Comum"`, `"COMUM "`) que poderiam ter erros de digitação.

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
O construtor recebe um valor do enum e guarda no atributo — o `Celular` agora "sabe" que tipo de aparelho ele é.

```java
public void conectarAparelho(Celular celular) {
    if (celular.getTipoAparelho() == TipoAparelho.COMUM) {
        aparelhosComunsConectados.add(celular);
    } else if (celular.getTipoAparelho() == TipoAparelho.SMARTPHONE) {
        smartphonesConectados.add(celular);
    }
}
```
- `if / else if` → **condicional encadeada**: testa a primeira condição; se for falsa, testa a próxima; útil quando há mais de duas possibilidades.
- Comparar valores de `enum` com `==` é seguro (diferente de `String`, onde normalmente se usa `.equals()`), porque cada constante do enum é um **único objeto** compartilhado na memória.
- Dependendo do tipo, o celular é adicionado numa lista diferente (`aparelhosComunsConectados` ou `smartphonesConectados`).

```java
public int getQuantidadeAparelhos() {
    return aparelhosComunsConectados.size() + smartphonesConectados.size();
}
```
Soma o tamanho das duas listas para saber o total de aparelhos conectados, não importando o tipo.

---

## Aula 20 — Exceptions (Exceções)

```java
public static void metodo2() {
    System.out.println("Início do método 2");
    int resultado = 10 / 0; // Isso causará uma exceção
    System.out.println("Resultado: " + resultado);
}
```
Dividir um `int` por zero não é matematicamente definido, então o Java lança (`throw`) uma **exceção** — nesse caso, `ArithmeticException` — interrompendo a execução normal do método naquele ponto (a linha seguinte nunca é executada).

### Tratando com `try-catch`

```java
try {
    metodo2();
} catch (ArithmeticException e) {
    System.out.println("Houve um erro ao calcular 10 / 0");
}
```
- `try { ... }` → bloco "tentativa": o código que **pode** lançar uma exceção fica aqui dentro.
- `catch (ArithmeticException e) { ... }` → se, e somente se, uma exceção do tipo `ArithmeticException` (ou subtipo) for lançada dentro do `try`, a execução **pula direto** para dentro do `catch`, sem quebrar o programa inteiro.
- `e` é o objeto da exceção capturada — carrega informações sobre o erro (mensagem, tipo, etc.), que podem ser usadas se necessário (`e.getMessage()`, por exemplo).
- O código após o `try-catch` continua normalmente ("Fim do método 1" ainda é impresso).

### Pilha de chamadas (Call Stack)
Quando uma exceção ocorre dentro de `metodo2`, o Java verifica: "existe um `catch` aqui?" Se não, a exceção **sobe** para quem chamou `metodo2` (`metodo1`), e assim sucessivamente. Se nenhum método da cadeia tratar a exceção, o programa é encerrado abruptamente e o erro (stack trace) é exibido no console. Tratar a exceção no nível certo evita que o programa "quebre" por um erro previsível.

---

## Resumo rápido de conceitos-chave (glossário)

| Termo | Definição curta |
|---|---|
| **Classe** | Molde que define atributos e métodos de um tipo de objeto |
| **Objeto** | Instância concreta de uma classe, criada com `new` |
| **Atributo** | Variável que pertence a um objeto/classe (representa um dado) |
| **Método** | Função que pertence a uma classe/objeto (representa um comportamento) |
| **Construtor** | Método especial chamado ao criar (`new`) um objeto, para inicializá-lo |
| **`this`** | Referência ao próprio objeto em que o código está rodando |
| **`super`** | Referência à classe pai (usada para chamar construtor ou método herdado) |
| **Encapsulamento** | Ocultar atributos (`private`) e controlar acesso via getters/setters |
| **Herança (`extends`)** | Classe filha reaproveita atributos/métodos da classe pai |
| **Interface (`implements`)** | Contrato de métodos que a classe é obrigada a implementar |
| **Classe abstrata** | Classe não instanciável, serve de base com métodos abstratos e/ou concretos |
| **Polimorfismo** | Mesmo nome/mensagem gerando comportamentos diferentes conforme o objeto |
| **Sobrecarga (overload)** | Vários métodos com mesmo nome, parâmetros diferentes |
| **Sobrescrita (override)** | Subclasse redefine um método herdado da superclasse |
| **`static`** | Pertence à classe, não a uma instância específica |
| **`final`** | Valor não pode ser reatribuído (constante) |
| **Array** | Estrutura de tamanho fixo, mesmo tipo, acesso por índice |
| **List/ArrayList** | Estrutura de tamanho dinâmico, acesso por índice |
| **Map/HashMap** | Estrutura de pares chave-valor |
| **Enum** | Conjunto fixo de constantes nomeadas |
| **Exception** | Erro em tempo de execução; tratado com `try-catch` |
| **JUnit / `@Test`** | Framework e anotação para escrever testes automatizados |
| **AAA (Arrange-Act-Assert)** | Padrão de organização de testes unitários |

---

### Dica de estudo
Para fixar de verdade: pegue cada exemplo de código acima, **apague os comentários e a explicação**, e tente reescrever o "porquê" de cada linha com suas próprias palavras antes de conferir aqui. Depois, tente modificar pequenos detalhes (ex: trocar `int` por `double`, mudar uma condição de `&&` para `||`) e prever o que vai acontecer antes de rodar.