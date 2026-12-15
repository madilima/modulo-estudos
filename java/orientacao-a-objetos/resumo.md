# Resumo Java e Orientação a Objetos — Respostas Diretas

Guia de consulta rápida do módulo. Cada tópico responde três perguntas: **O que é**, **Como usa**, **Por que usa**.

Cobre todo o conteúdo da pasta (aulas 01 a 20 + os sete projetos) e o que mais é preciso saber para programar um sistema inteiro em Java.

---

## Sumário

1. [Fundamentos](#1-fundamentos)
2. [Variáveis e tipos primitivos](#2-variáveis-e-tipos-primitivos)
3. [Conversão de tipos (casting)](#3-conversão-de-tipos-casting)
4. [Constantes e `final`](#4-constantes-e-final)
5. [Strings](#5-strings)
6. [Operadores aritméticos](#6-operadores-aritméticos)
7. [Operadores relacionais](#7-operadores-relacionais)
8. [Operadores lógicos](#8-operadores-lógicos)
9. [Condicionais](#9-condicionais)
10. [Laço `for`](#10-laço-for)
11. [Laço `while`](#11-laço-while)
12. [Arrays](#12-arrays)
13. [O paradigma de OO e seus quatro pilares](#13-o-paradigma-de-oo-e-seus-quatro-pilares)
14. [Pilar 1 — Abstração: classes e objetos](#14-pilar-1--abstração-classes-e-objetos)
15. [Pilar 2 — Encapsulamento](#15-pilar-2--encapsulamento)
16. [Construtores](#16-construtores)
17. [Pilar 3 — Herança](#17-pilar-3--herança)
18. [Composição](#18-composição)
19. [Pilar 4 — Polimorfismo](#19-pilar-4--polimorfismo)
20. [Interfaces](#20-interfaces)
21. [Classes abstratas](#21-classes-abstratas)
22. [Interface ou classe abstrata?](#22-interface-ou-classe-abstrata)
23. [Enum](#23-enum)
24. [Listas (`List` / `ArrayList`)](#24-listas-list--arraylist)
25. [Mapas (`Map` / `HashMap`)](#25-mapas-map--hashmap)
26. [`Set` e as outras coleções](#26-set-e-as-outras-coleções)
27. [Generics](#27-generics)
28. [Exceptions](#28-exceptions)
29. [Métodos herdados de `Object`](#29-métodos-herdados-de-object)
30. [Modificadores: acesso, `static` e `final`](#30-modificadores-acesso-static-e-final)
31. [`BigDecimal` e `LocalDate`](#31-bigdecimal-e-localdate)
32. [`Optional` e Streams](#32-optional-e-streams)
33. [Testes unitários com JUnit](#33-testes-unitários-com-junit)
34. [Maven, pacotes e estrutura de projeto](#34-maven-pacotes-e-estrutura-de-projeto)
35. [Debug](#35-debug)
36. [Padrões de projeto que aparecem nos exercícios](#36-padrões-de-projeto-que-aparecem-nos-exercícios)
37. [Como modelar um sistema do zero](#37-como-modelar-um-sistema-do-zero)
38. [Os sete projetos do módulo](#38-os-sete-projetos-do-módulo)
39. [Boas práticas e erros comuns](#39-boas-práticas-e-erros-comuns)
40. [Checklist final](#40-checklist-final)

---

## 1. Fundamentos

### Java

- **O que é:** linguagem compilada, **estaticamente tipada** e orientada a objetos, criada em 1995. O código-fonte (`.java`) é compilado para *bytecode* (`.class`), que roda na **JVM** (Java Virtual Machine).
- **Como usa:** `javac Arquivo.java` compila, `java Arquivo` executa. Na prática, o IDE e o Maven fazem isso por você.
- **Por que usa:** o bytecode roda em qualquer sistema que tenha JVM — é o famoso *"write once, run anywhere"*. E, por ser estaticamente tipada, boa parte dos erros aparece **na compilação**, antes de o programa rodar.

### JDK, JRE e JVM

| Sigla | O que é | Quando importa |
|---|---|---|
| **JVM** | A máquina virtual que executa o bytecode | É ela que procura o `main` para começar |
| **JRE** | JVM + bibliotecas padrão | Só para **rodar** programas |
| **JDK** | JRE + compilador (`javac`) + ferramentas | É o que você **instala para programar** |

### Diferença para JavaScript

Vale ter isso claro, já que o módulo anterior foi de JS:

| | Java | JavaScript |
|---|---|---|
| Tipagem | Estática (declarada) | Dinâmica |
| Execução | Compilada para bytecode | Interpretada |
| Erro de tipo | Aparece ao compilar | Aparece ao rodar (ou nunca) |
| Código solto | Não existe — tudo dentro de classe | Permitido |
| Ponto de entrada | `main` obrigatório | Primeira linha do arquivo |

### Hello World

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

| Trecho | O que é | Por que é assim |
|---|---|---|
| `public class HelloWorld` | Declaração de classe | Java não tem código solto: tudo vive dentro de uma classe. O nome **precisa** ser igual ao do arquivo (`HelloWorld.java`) |
| `public static void main(String[] args)` | Ponto de entrada | A JVM procura exatamente essa assinatura. `static` = pertence à classe, então roda sem instanciar nada. `void` = não retorna valor. `String[] args` = argumentos da linha de comando |
| `System.out.println(...)` | Impressão no console | `System` é a classe, `out` é o objeto de saída, `println` imprime e pula linha. Use `print` para não pular |

### Sintaxe básica

- **Ponto e vírgula:** obrigatório ao fim de cada instrução (diferente de JS, aqui não é opcional).
- **Case-sensitive:** `nome` e `Nome` são coisas diferentes.
- **Comentários:** `// uma linha`, `/* várias linhas */` e `/** Javadoc */` (documentação de método/classe).
- **Convenção de nomes:**

| Elemento | Convenção | Exemplo |
|---|---|---|
| Classe / Interface / Enum | `PascalCase` | `ContaCorrente`, `PodePilotarAviao` |
| Método e variável | `camelCase` | `calcularComissao`, `nivelBateria` |
| Constante | `MAIUSCULA_COM_UNDERLINE` | `CUSTO_ENERGIA_LIGACAO` |
| Pacote | tudo minúsculo | `batalha`, `dicionario` |
| Arquivo | igual ao nome da classe pública | `Conta.java` |

---

## 2. Variáveis e tipos primitivos

- **O que é:** um nome, **com tipo declarado**, que aponta para um valor na memória.
- **Como usa:** `tipo nome = valor;`

```java
int idade = 25;
System.out.println(idade); // 25
idade = 29;                // o tipo não se repete na reatribuição
System.out.println(idade); // 29
```

### Os 8 tipos primitivos

| Tipo | Guarda | Tamanho | Exemplo |
|---|---|---|---|
| `int` | Inteiro | 32 bits | `int idade = 25;` |
| `long` | Inteiro grande | 64 bits | `long populacao = 8_000_000_000L;` |
| `double` | Decimal | 64 bits | `double pi = 3.14159;` |
| `float` | Decimal menor | 32 bits | `float taxa = 1.5f;` |
| `boolean` | `true` / `false` | — | `boolean ativo = true;` |
| `char` | **Um** caractere, aspas simples | 16 bits | `char sexo = 'F';` |
| `byte` | Inteiro minúsculo | 8 bits | `byte nivel = 100;` |
| `short` | Inteiro pequeno | 16 bits | `short ano = 2026;` |

- **Por que existem tantos:** cada tipo reserva uma quantidade diferente de memória. No dia a dia você usa `int`, `double`, `boolean` e `char`; os demais são para casos específicos.
- **Atenção:** `long` precisa do sufixo `L` e `float` do sufixo `f` quando o valor é literal.

### Wrappers (as versões objeto)

- **O que é:** cada primitivo tem uma classe equivalente: `int` → `Integer`, `double` → `Double`, `boolean` → `Boolean`, `char` → `Character`.
- **Por que usa:** **coleções não aceitam primitivos.** Não existe `List<int>` — tem que ser `List<Integer>`. Também são os wrappers que permitem o valor `null`.
- **Autoboxing:** o Java converte automaticamente nos dois sentidos.

```java
List<Integer> numeros = new ArrayList<>();
numeros.add(10);            // autoboxing: int 10 vira Integer
int primeiro = numeros.get(0); // unboxing: Integer vira int
```

- **Pegadinha:** compare wrappers com `.equals()`, nunca com `==` (o `==` compara referências, não valores).

### Cópia entre variáveis primitivas

```java
int i = 2;
int j = i;   // copia o VALOR
i = 3;
System.out.println(i); // 3
System.out.println(j); // 2 — independente
```

- **Por que importa:** primitivos são copiados **por valor** (cada variável tem seu espaço). **Objetos são copiados por referência** — duas variáveis podem apontar para o mesmo objeto, e alterar por uma altera "as duas". É a causa nº 1 de bug silencioso.

---

## 3. Conversão de tipos (casting)

- **O que é:** transformar um valor de um tipo em outro.

### Widening (automático)

```java
int inteiro = 10;
double decimal = inteiro; // 10.0 — cabe, o Java faz sozinho
```

### Narrowing (explícito, com `(tipo)`)

```java
double pi = 3.14159;
int piInteiro = (int) pi;
System.out.println(piInteiro); // 3 — TRUNCA, não arredonda
```

- **Por que precisa do cast:** ir de um tipo "maior" para um "menor" pode perder informação, então o Java exige que você declare a intenção. E ele **corta** a parte decimal — para arredondar use `Math.round()`.

### A pegadinha da divisão inteira

```java
int a = 8, b = 3;
System.out.println(a / b);            // 2   ← divisão INTEIRA
System.out.println((double) a / b);   // 2.6666666666666665
```

- **Por que acontece:** se os dois operandos são `int`, o resultado é `int`. Basta um deles ser `double` para o resultado ser `double`.

### Texto ↔ número

```java
int n = Integer.parseInt("42");
double d = Double.parseDouble("3.5");
String s = String.valueOf(42);   // ou "" + 42
```

---

## 4. Constantes e `final`

- **O que é:** `final` trava a variável: o valor só pode ser atribuído **uma vez**.

```java
final double PI = 3.14;
PI = 2; // erro de compilação: cannot assign a value to final variable
```

- **Como usa:** por convenção, nome em MAIÚSCULAS com underline. Como atributo de classe, costuma vir com `static`:

```java
private static final double CUSTO_ENERGIA_LIGACAO = 2;
```

- **Por que usa:** elimina "números mágicos" espalhados pelo código. Se a regra mudar, você altera **um** lugar. E o compilador impede que alguém sobrescreva por engano.
- **Detalhe importante:** em um objeto, `final` impede a **reatribuição**, não a **mutação** — igual ao `const` do JavaScript:

```java
private final List<Movimento> movimentos = new ArrayList<>();
movimentos.add(m);              // ✅ permitido — a lista mudou
movimentos = new ArrayList<>(); // ❌ erro — a variável não pode apontar para outra lista
```

---

## 5. Strings

- **O que é:** `String` **não é primitivo** — é uma classe. Representa texto entre aspas **duplas**.
- **Como usa:** `String nome = "Pablo Oliveira";`
- **Por que importa:** `String` é **imutável**. Todo método que "altera" na verdade devolve uma String nova.

### Métodos essenciais

| Método | O que faz | Exemplo |
|---|---|---|
| `.length()` | Tamanho | `"Java".length()` → `4` |
| `.equals(outra)` | Compara **conteúdo** | `nome.equals("Ana")` |
| `.equalsIgnoreCase(outra)` | Compara ignorando maiúsculas | usado no projeto Dicionário |
| `.toLowerCase()` / `.toUpperCase()` | Troca a caixa | `"ABC".toLowerCase()` → `"abc"` |
| `.trim()` | Remove espaços das pontas | `" x ".trim()` → `"x"` |
| `.isEmpty()` / `.isBlank()` | Vazia / só espaços | — |
| `.charAt(i)` | Caractere na posição | `"Java".charAt(0)` → `'J'` |
| `.substring(i, f)` | Pedaço do texto | `"Java".substring(0,2)` → `"Ja"` |
| `.contains(t)` | Contém o trecho | `nome.contains("va")` |
| `.split(sep)` | Quebra em array | `"a,b".split(",")` |
| `.replace(a, b)` | Troca trechos | — |
| `String.format(...)` | Monta texto formatado | `String.format("R$ %.2f", 10.5)` |

### `==` vs `.equals()` — o erro clássico

O método substring(0, 2) retorna os caracteres do índice inicial (inclusive) até o índice final (exclusivo).

Para a string "Java":

índice:  0   1   2   3
letra:   J   a   v   a

substring(0, 2) pega os caracteres do índice 0 até o 2, sem incluir o 2, ou seja:

índice 0 → J
índice 1 → a
índice 2 → não entra (é o limite, exclusivo)

Resultado: "Ja".

Se você quisesse "Jav", teria que usar substring(0, 3).

```java
String a = new String("Java");
String b = new String("Java");
System.out.println(a == b);      // false ← compara se é o MESMO objeto na memória
System.out.println(a.equals(b)); // true  ← compara o CONTEÚDO
```

- **Regra:** **para texto (e qualquer objeto) use sempre `.equals()`.** O `==` só serve para primitivos e enums.

### Concatenação

```java
System.out.println("Soma: " + (a + b));  // parênteses importam!
System.out.println("Soma: " + a + b);    // sem eles vira "Soma: 83"
```

- **Por que:** o `+` avalia da esquerda para a direita; ao encontrar uma String, tudo que vem depois vira texto.

---

## 6. Operadores aritméticos

| Operador | Nome | Exemplo (`a = 8`, `b = 3`) |
|---|---|---|
| `+` | Soma | `11` |
| `-` | Subtração | `5` |
| `*` | Multiplicação | `24` |
| `/` | Divisão | `2` (inteira!) |
| `%` | Módulo (resto) | `2` |

- **`%` — por que usa:** testar paridade (`n % 2 == 0`), ciclos (`rodada % 4 == 0` para "a cada 4 rodadas"), distribuir em faixas.

### Incremento e atribuição composta

```java
int i = 0;
i++;        // i = i + 1  (pós-incremento)
++i;        // pré-incremento: incrementa antes de usar o valor na expressão
saldo += 100;   // saldo = saldo + 100
saldo -= 50;    // -=, *=, /=, %= seguem a mesma ideia
```

### `Math` — a caixa de ferramentas numérica

```java
Math.abs(-5);        // 5
Math.max(a, b);      // maior
Math.min(a, b);      // menor
Math.pow(2, 10);     // 1024.0
Math.sqrt(16);       // 4.0
Math.round(3.6);     // 4
Math.floor(3.9);     // 3.0
Math.ceil(3.1);      // 4.0
Math.random();       // decimal entre 0.0 e 1.0
```

---

## 7. Operadores relacionais

- **O que é:** comparam dois valores e devolvem `boolean`.

| Operador | Significa | Exemplo | Resultado |
|---|---|---|---|
| `>` | maior que | `3 > 7` | `false` |
| `>=` | maior ou igual | `3 >= 7` | `false` |
| `<` | menor que | `3 < 4` | `true` |
| `<=` | menor ou igual | `3 <= 3` | `true` |
| `==` | igual a | `4 == 4` | `true` |
| `!=` | diferente de | `4 != 5` | `true` |

- **Cuidado:** `==` em **objetos** compara referências, não conteúdo. Para objetos, `.equals()`.

---

## 8. Operadores lógicos

- **O que é:** combinam expressões booleanas.

### AND (`&&`) — só é verdadeiro se **ambos** forem

| Condição 1 | Condição 2 | Resultado |
|:---|:---|:---|
| TRUE | TRUE | **TRUE** |
| TRUE | FALSE | FALSE |
| FALSE | TRUE | FALSE |
| FALSE | FALSE | FALSE |

### OR (`||`) — verdadeiro se **pelo menos um** for

| Condição 1 | Condição 2 | Resultado |
|:---|:---|:---|
| TRUE | TRUE | **TRUE** |
| TRUE | FALSE | **TRUE** |
| FALSE | TRUE | **TRUE** |
| FALSE | FALSE | FALSE |

### XOR (`^`) — verdadeiro se **exatamente um** for

| Condição 1 | Condição 2 | Resultado |
|:---|:---|:---|
| TRUE | TRUE | FALSE |
| TRUE | FALSE | **TRUE** |
| FALSE | TRUE | **TRUE** |
| FALSE | FALSE | FALSE |

### NOT (`!`) — inverte

| Condição | Resultado |
|:---|:---|
| TRUE | FALSE |
| FALSE | TRUE |

```java
boolean a = true, b = false;
System.out.println(a && b); // false
System.out.println(a || b); // true
System.out.println(a ^ b);  // true
System.out.println(!a);     // false
```

### Curto-circuito — o detalhe que evita crash

- **O que é:** `&&` e `||` param de avaliar assim que o resultado já está decidido.
- **Por que importa:** permite proteger a segunda condição:

```java
if (conta != null && conta.getSaldo() > 0) { ... }
```

Se `conta` for `null`, a segunda parte **nem é avaliada** — sem isso viria `NullPointerException`. (`&` e `|` simples avaliam sempre os dois lados; use `&&` e `||`.)

---

## 9. Condicionais

### `if` / `else if` / `else`

```java
public boolean sacar(double valor) {
    if (this.saldo >= valor && valor > 0) {
        this.saldo -= valor;
        return true;
    }
    return false;
}
```

- **Por que usa:** proteger a integridade do dado. Nesse exemplo, a condicional é o que impede a conta de ficar negativa — a regra de negócio vive **dentro** do objeto, não em quem o chama.

### Operador ternário

```java
String status = saldo > 0 ? "positivo" : "negativo";
```

- **Por que usa:** substitui um `if/else` curto que só escolhe um valor. Não use aninhado — vira ilegível.

### `switch`

```java
switch (operacao) {
    case "soma":
        resultado = a + b;
        break;          // sem o break, executa os cases seguintes!
    case "subtracao":
        resultado = a - b;
        break;
    default:
        throw new IllegalArgumentException("Operação inválida");
}
```

- **Por que usa:** mais legível que uma cadeia de `if/else` quando se compara **uma variável** contra vários valores fixos.
- **Aviso de OO:** se o `switch` é sobre o **tipo** de um objeto, provavelmente ele deveria ser polimorfismo (ver seção 19). No projeto Pokémon, a decisão de comportamento por personalidade foi resolvida com enum polimórfico justamente para não ter `if/else` espalhado.

---

## 10. Laço `for`

- **O que é:** repete um bloco um número **conhecido** de vezes. Tem três partes:

```java
for (inicialização; condição; incremento) {
    // código
}
```

| Parte | Papel |
|---|---|
| Inicialização | Cria a variável de controle (roda 1x) |
| Condição | Testada **antes** de cada volta; quando fica falsa, o laço para |
| Incremento | Executado **ao fim** de cada volta |

```java
for (int i = 1; i <= 5; i++) {
    System.out.println(i); // 1 2 3 4 5
}
```

### Percorrendo array

```java
char[] nome = {'P', 'a', 'b', 'l', 'o'};
for (int i = 0; i < nome.length; i++) {
    System.out.println(nome[i]);
}
```

- **Por que `i = 0` e `<` (não `<=`):** índices começam em **0** e vão até `length - 1`. Usar `<=` estoura em `ArrayIndexOutOfBoundsException`.

### `for-each` (for aprimorado)

```java
for (String nome : nomes) {
    System.out.println(nome);
}
```

- **Por que usa:** quando você só quer **ler** cada elemento, sem precisar do índice. É mais curto e não tem como errar o limite.
- **Quando NÃO usar:** se precisa do índice, ou se vai **remover** itens durante a iteração (dá `ConcurrentModificationException`).

### `break` e `continue`

- `break` — sai do laço imediatamente.
- `continue` — pula para a próxima volta.

---

## 11. Laço `while`

- **O que é:** repete **enquanto** a condição for verdadeira. Ideal quando você **não sabe** quantas voltas serão.

### `while` determinado (equivalente ao for)

```java
int indice = 0;
while (indice < 5) {
    System.out.println(indice);
    indice++;   // ESQUECER ISSO = loop infinito
}
```

### `while` indeterminado — o caso de uso real

```java
int anterior1 = 0, anterior2 = 1, proximo = 0;
int limite = 100;

while (proximo < limite) {          // não sabemos quantos Fibonacci cabem até 100
    proximo = anterior1 + anterior2;
    System.out.println(proximo);
    anterior1 = anterior2;
    anterior2 = proximo;
}
```

### `do-while`

```java
do {
    // executa ao menos UMA vez
} while (condicao);
```

- **Por que usa:** quando o bloco precisa rodar pelo menos uma vez antes do teste (menu, leitura de entrada).

### `for` ou `while`?

| Situação | Use |
|---|---|
| Número de voltas conhecido | `for` |
| Percorrer array/lista inteira | `for-each` |
| Repetir até uma condição mudar | `while` |
| Precisa rodar ao menos uma vez | `do-while` |

---

## 12. Arrays

- **O que é:** estrutura que guarda **vários valores do mesmo tipo** em uma única variável.

### As três características

1. **Tamanho fixo** — definido na criação, **não pode mudar**.
2. **Acesso posicional** — por índice, começando em **0** (um array de 5 vai de 0 a 4).
3. **Tipo homogêneo** — todos os elementos do mesmo tipo.

### Criando e usando

```java
char[] nomePablo = new char[5];   // 5 posições vazias
nomePablo[0] = 'P';
nomePablo[1] = 'A';
System.out.println(nomePablo[0]); // P

int[] numeros = {5, 4, 3, 2, 1};  // criação com valores já definidos
System.out.println(numeros.length); // 5 ← propriedade, SEM parênteses
```

- **Detalhe:** array usa `.length` (atributo), String usa `.length()` (método) e List usa `.size()`. Confundir os três é comum.

### Valores padrão

Um array recém-criado já vem preenchido: `0` para numéricos, `false` para `boolean`, `null` para objetos.

### Erro clássico

```java
int[] numeros = new int[5];
numeros[5] = 10; // ArrayIndexOutOfBoundsException — o último índice válido é 4
```

### Array ou List?

| | Array | `List` |
|---|---|---|
| Tamanho | Fixo | Cresce e diminui |
| Sintaxe | `[]` | Métodos (`add`, `get`) |
| Primitivos | Aceita | Só wrappers |
| Uso real | Raro, casos de performance | **Padrão no dia a dia** |

---

## 13. O paradigma de OO e seus quatro pilares

- **O que é:** paradigma definido por Alan Kay como "desenvolver sistemas que funcionam como seres vivos": cada objeto é uma **unidade autônoma** que se comunica com as outras por **mensagens** (chamadas de método).
- **Por que usa:** permite **abstrair elementos do mundo real** em código. Uma pessoa vira uma classe com nome, idade e comportamentos; um produto vira uma classe com preço e descrição.

| Pilar | O que é | Pergunta que responde |
|---|---|---|
| **Abstração** | Pensar o problema e definir as estruturas de dados necessárias | *O que existe no meu domínio?* |
| **Encapsulamento** | Organizar o objeto e proteger suas informações, de modo que um não interfira no outro | *Quem pode mexer nesse dado?* |
| **Herança** | Especializar comportamentos: uma classe filha herda da pai e acrescenta o seu | *O que é comum e o que é específico?* |
| **Polimorfismo** | Objetos diferentes respondem de maneira distinta à mesma mensagem | *Como variar o comportamento sem `if`?* |

---

## 14. Pilar 1 — Abstração: classes e objetos

- **O que é:** simplificar a complexidade do problema focando só no que é **relevante para ele**. A mesma coisa gera abstrações diferentes conforme o observador: para a dona do gato importam alimentação e higiene; para o veterinário, anatomia e saúde.

### As três perguntas centrais

1. **Qual o problema a ser resolvido?**
2. **Quais são os dados necessários para resolver este problema?** → viram **atributos**
3. **Quais são as funções que precisam ser implementadas com esses dados?** → viram **métodos**

### Classe vs objeto

- **Classe:** o **molde**. Define estrutura (atributos) e comportamento (métodos).
- **Objeto:** uma **instância** da classe, com dados específicos.

```java
public class Pessoa {
    public String nome;
    public int idade;

    public void apresentar() {
        System.out.println("Meu nome é " + nome + " e tenho " + idade + " anos.");
    }
}
```

```java
Pessoa pablo = new Pessoa();   // new = instancia (cria o objeto na memória)
pablo.nome = "Pablo";
pablo.idade = 18;
pablo.apresentar();

Pessoa maria = new Pessoa();   // outro objeto, mesmo molde, dados próprios
maria.nome = "Maria";
maria.idade = 20;
maria.apresentar();
```

### Abstraindo regra de negócio (não só "coisas")

Classe não precisa representar objeto físico — pode representar um **cálculo**:

```java
public class CalculadorComissao {
    public double valorVendido;
    public double percentualComissao;

    public double calcularComissao() {
        return (valorVendido * percentualComissao) / 100.0;
    }
}
```

- **Por que importa:** isolar a regra em uma classe própria permite testá-la sozinha e reaproveitá-la.

> ⚠️ Os atributos `public` acima são didáticos, do início do módulo. A partir do encapsulamento eles viram `private`.

---

## 15. Pilar 2 — Encapsulamento

- **O que é:** ocultar a implementação interna do objeto. Quem saca dinheiro não precisa saber **como** o saldo é atualizado por dentro.
- **Como usa:** atributos `private` + métodos `public` que representam **operações do negócio**.

```java
public class Conta {
    private double saldo;   // ninguém de fora enxerga ou altera diretamente

    public void depositar(double valor) {
        if (valor > 0) {                 // a regra mora aqui dentro
            this.saldo += valor;
        }
    }

    public boolean sacar(double valor) {
        if (this.saldo >= valor && valor > 0) {
            this.saldo -= valor;
            return true;
        }
        return false;                    // avisa que a operação não aconteceu
    }

    public boolean transferir(Conta destino, double valor) {
        if (this.sacar(valor)) {         // reaproveita a lógica já encapsulada
            destino.depositar(valor);
            return true;
        }
        return false;
    }

    public double getSaldo() {           // leitura segura
        return this.saldo;
    }
}
```

- **Por que usa:** o objeto passa a ser responsável por **manter seus próprios dados válidos**. Com `saldo` público, qualquer parte do sistema poderia escrever `conta.saldo = -9999` e ninguém saberia de onde veio o bug.

### Getters e setters

```java
public double getSaldo() {          // getter: leitura
    return saldo;
}

public void setNumero(int numero) { // setter: escrita
    this.numero = numero;
}
```

- **A regra que mais se erra:** **não crie getter e setter para tudo automaticamente.** No exemplo acima, `setSaldo()` **não existe de propósito** — o saldo só muda por `depositar()`, `sacar()` e `transferir()`, que carregam as regras. Um `setSaldo()` público jogaria o encapsulamento fora.
- **Critério:** só exponha o que precisa ser exposto. Getter sim (para leitura e para os testes); setter, só quando a alteração livre daquele campo fizer sentido no negócio.

### `this`

- **O que é:** referência ao **próprio objeto** que está executando o método.
- **Por que usa:** desambiguar quando o parâmetro tem o mesmo nome do atributo, e deixar explícito que se trata de um atributo da instância.

```java
public void setNumero(int numero) {
    this.numero = numero;  // this.numero = atributo | numero = parâmetro
}
```

---

## 16. Construtores

- **O que é:** método especial que roda ao criar o objeto. Tem o **mesmo nome da classe** e **não tem tipo de retorno**.
- **Por que usa:** garantir que o objeto **nasça válido**, com tudo que é obrigatório já preenchido.

```java
public class Conta {
    private int numero;
    private double saldo;

    public Conta(int numero) {                       // construtor 1
        this.numero = numero;
        this.saldo = 0.0;
    }

    public Conta(int numero, double saldoInicial) {  // construtor 2 (sobrecarga)
        this.numero = numero;
        this.saldo = saldoInicial;
    }
}
```

```java
Conta conta1 = new Conta(123);
Conta conta2 = new Conta(456, 500.0);
```

- **Sobrecarga de construtor:** vários construtores com **assinaturas diferentes**, para cenários diferentes de criação.
- **Construtor padrão:** se você **não** declarar nenhum, o Java cria um vazio automaticamente. Assim que você declara um, o automático **some** — por isso `new Conta()` para de compilar.
- **Encadeamento com `this(...)`:** um construtor pode chamar outro, evitando código repetido. É o que o projeto Pokémon faz para injetar um sorteador padrão:

```java
protected Pokemon(String nome, Tipo tipo, Atributos atributos, List<Movimento> movimentos) {
    this(nome, tipo, atributos, movimentos, new SorteadorAleatorio());
}
```

### Objeto de parâmetros — evitando construtor gigante

No projeto Pokémon, os 6 atributos numéricos (vida, ataque, defesa, ataque especial, defesa especial, velocidade) foram agrupados em um objeto `Atributos` em vez de virarem 6 parâmetros soltos.

- **Por que:** construtor com muitos parâmetros é ilegível e fácil de errar a ordem (dois `int` seguidos trocados o compilador não pega). Agrupar em um objeto com nome resolve os dois problemas.

---

## 17. Pilar 3 — Herança

- **O que é:** uma classe filha **herda** atributos e métodos da classe pai e acrescenta os seus.
- **Como usa:** palavra-chave `extends`.

```java
public class Funcionario extends Pessoa {   // Funcionario É UMA Pessoa
    private double salario;
    private String matricula;

    public double getSalarioComBonificacao() {
        return salario * 1.1;   // 10% de bonificação
    }
}
```

Um `Funcionario` já tem `nome`, `cpf` e `rg` sem redeclarar — veio de `Pessoa`.

- **Por que usa:** eliminar duplicação e criar uma hierarquia de especialização. No projeto Army Manager, `Militar` é a base e `Elite`, `PilotoAviao`, `EspecialistaTerrestre` etc. são as especializações; no Mercado da Bola, `Jogador` é a base de `Goleiro`, `Zagueiro`, `Lateral`, `MeioCampo` e `Atacante`.

### `super`

```java
public Elite(BigDecimal salario, LocalDate licencaAviao, ...) {
    super(salario);              // chama o construtor da classe pai
    this.licencaAviao = licencaAviao;
}
```

- `super(...)` — chama o **construtor** do pai. Precisa ser a **primeira linha** do construtor filho.
- `super.metodo()` — chama a **implementação do pai**, útil quando você sobrescreve mas ainda quer aproveitar o comportamento original.

### O teste do "É UM"

- **Como decidir se cabe herança:** a frase *"filha **É UMA** pai"* precisa fazer sentido. `Funcionario` é uma `Pessoa` ✅. `Conta` é uma `Pessoa`? ❌ — nesse caso é composição.
- **Limite do Java:** **herança simples**. Uma classe só pode `extends` **uma** classe. Para "herdar" de vários contratos, use interfaces (seção 20).

---

## 18. Composição

- **O que é:** em vez de herdar, o objeto **tem** outro objeto como atributo.

```java
public class Conta {
    private int numero;
    private double saldo;
    private Pessoa titular;   // a Conta TEM UM titular

    public Conta(int numero, Pessoa titular) {
        this.numero = numero;
        this.titular = titular;
    }
}
```

- **Por que usa:** modela a relação **"TEM UM"**, que é muito mais comum que "É UM". A conta não *é* uma pessoa — ela *tem* um titular.
- **Regra prática:** *"prefira composição a herança"*. Composição é mais flexível (dá para trocar a peça em tempo de execução) e não amarra a classe a uma hierarquia. Use herança só quando o "É UM" for verdadeiro e o comportamento realmente for compartilhado.

Exemplos no módulo: `Veiculo` **tem um** `piloto` e **tem uma** `tripulacao`; `Ninja` **tem um** `Jutsu`; `Planeta` **tem uma** lista de `Recurso`; `Treinador` **tem** Pokémons e itens.

---

## 19. Pilar 4 — Polimorfismo

- **O que é:** "muitas formas" — objetos diferentes respondem de maneira distinta à **mesma** mensagem.

### Polimorfismo estático (sobrecarga / *overload*)

- **O que é:** vários métodos com o **mesmo nome** e **assinaturas diferentes** (tipo ou quantidade de parâmetros).

```java
public class Funcionario {
    private double salario;

    public double getSalarioComBonus() {
        return salario + 100;                          // bônus padrão
    }

    public double getSalarioComBonus(double percentual) {
        return salario + (salario * percentual / 100); // bônus dinâmico
    }
}
```

- **Como o Java escolhe:** pela assinatura, **em tempo de compilação** (por isso "estático").
- **Por que usa:** oferecer variações convenientes da mesma operação — como a `Calculadora` do primeiro projeto, com `soma(int, int)` e `soma(double, double)`.

### Polimorfismo dinâmico (sobrescrita / *override*)

- **O que é:** a classe filha **substitui** a implementação de um método do pai. A assinatura é **idêntica**.

```java
public class Gerente extends Funcionario {
    private boolean gerenteRegional;

    @Override
    public double getSalarioComBonus() {
        if (this.gerenteRegional) {
            return super.getSalarioComBonus(20);  // 20% para gerente regional
        }
        return super.getSalarioComBonus();        // senão, o bônus padrão
    }
}
```

- **`@Override`:** anotação opcional mas **sempre recomendada** — se você errar o nome ou a assinatura, o compilador acusa na hora, em vez de criar silenciosamente um método novo que nunca é chamado.
- **Como o Java escolhe:** **em tempo de execução**, pelo tipo **real** do objeto (por isso "dinâmico").

### O ganho real: código que não muda quando o sistema cresce

```java
public void imprimirDados(Funcionario funcionario) {    // aceita QUALQUER subtipo
    System.out.println("Nome: " + funcionario.getNome());
    System.out.println("Salário com Bônus: " + funcionario.getSalarioComBonus());
}
```

- **Por que isso é o coração da OO:** esse método funciona para `Funcionario`, `Gerente`, `Vendedor` **e para qualquer novo tipo criado amanhã** — sem uma linha de `if`. Cada classe já sabe calcular o próprio bônus.
- **Sinal de alerta:** se você está escrevendo `if (obj instanceof Gerente) ... else if (obj instanceof Vendedor)`, quase certamente falta polimorfismo ali. Foi exatamente isso que o enunciado do projeto Pokémon proibiu ao exigir que a solução *"não dependa de verificações pelo nome concreto de um Pokémon"*.

| | Sobrecarga (estático) | Sobrescrita (dinâmico) |
|---|---|---|
| Assinatura | **Diferente** | **Idêntica** |
| Onde | Mesma classe (ou herdada) | Sempre entre pai e filha |
| Resolvido em | Compilação | Execução |
| Anotação | — | `@Override` |

---

## 20. Interfaces

- **O que é:** um **contrato**. Define **quais** métodos uma classe deve ter, sem dizer **como** eles funcionam.
- **Como usa:** `interface` para declarar, `implements` para assinar o contrato.

```java
public interface Camera {
    void ativarCamera();      // sem corpo: só a assinatura
    void desativarCamera();
    void capturarFoto();
}
```

```java
public class Nokia6101 extends Celular implements Camera {
    private boolean cameraAtiva;

    public Nokia6101(String nome) {
        super(nome);
    }

    @Override public void ativarCamera()    { cameraAtiva = true; }
    @Override public void desativarCamera() { cameraAtiva = false; }

    @Override
    public void capturarFoto() {
        if (cameraAtiva) {
            gastarBateria(CUSTO_ENERGIA_FOTO);
        }
    }
}
```

- **Por que usa:**
  1. **Uma classe pode implementar VÁRIAS interfaces** — é a forma de contornar o limite de herança simples. No Army Manager, `Elite extends Militar implements PodePilotarAviao, PodePilotarCaminhao, PodePilotarHelicoptero, PodePilotarTanque`.
  2. **Desacopla quem usa de quem implementa.** Quem depende da interface não precisa saber qual classe concreta está atrás.

### Interface como ponto de troca (o caso do `Sorteador`)

O projeto Pokémon precisa de acerto crítico aleatório — mas teste com `Random` de verdade é imprevisível. A solução foi declarar a aleatoriedade como interface:

```java
public interface Sorteador {
    boolean sortear(double probabilidade);
}
```

Em produção entra `SorteadorAleatorio` (usa `Random`); nos testes entra um sorteador falso que sempre devolve `true` ou sempre `false`. Assim dá para testar separadamente "o que acontece quando ocorre crítico" e "quando não ocorre".

- **Nome disso:** **injeção de dependência**. A classe **recebe** o que precisa em vez de **criar** por dentro (`new Random()`). É o que torna o código testável.

### Detalhes de sintaxe

- Métodos de interface são `public abstract` implicitamente — não precisa escrever.
- Atributos são `public static final` implicitamente (ou seja: constantes).
- Desde o Java 8 existem `default` e `static` methods (com corpo) dentro de interfaces, para evoluir contratos sem quebrar quem já implementa.
- Convenção de nome: substantivo (`Item`, `Sorteador`) ou adjetivo/capacidade (`PodePilotarAviao`, `Comparable`).

---

## 21. Classes abstratas

- **O que é:** uma classe que **não pode ser instanciada** — serve de modelo para as filhas. Pode ter atributos, construtores, métodos prontos **e** métodos abstratos.

```java
public abstract class Celular {
    protected String nome;
    protected double nivelBateria;   // estado compartilhado por todos os celulares

    public abstract void conectarOperadora();  // sem corpo: cada filha implementa

    public void chamar() {                     // com corpo: comportamento comum
        this.nivelBateria -= 2;
    }
}
```

```java
public class GalaxyS20 extends Celular {
    @Override
    public void conectarOperadora() {
        System.out.println("Conectando Galaxy S20 à operadora.");
    }
}
```

```java
Celular galaxy = new GalaxyS20();   // ✅ variável do tipo abstrato, objeto concreto
galaxy.conectarOperadora();
Celular c = new Celular();          // ❌ erro de compilação: Celular is abstract
```

- **Método abstrato:** declarado sem corpo. **Obriga** toda filha concreta a implementá-lo — o compilador garante que ninguém esqueça.
- **Por que usa:** quando existe comportamento **comum** para compartilhar (`chamar()`, os atributos) **e** um comportamento que **cada filha faz do seu jeito** (`conectarOperadora()`).

No módulo: `Pokemon`, `Veiculo`, `Jogador`, `ApetiteFinanceiro`, `Militar` seguem esse desenho.

---

## 22. Interface ou classe abstrata?

| | Interface | Classe abstrata |
|---|---|---|
| Palavra-chave | `implements` | `extends` |
| Quantas por classe | **Várias** | **Uma só** |
| Atributos de estado | Não (só constantes) | **Sim** |
| Construtor | Não | **Sim** |
| Métodos com corpo | Só `default`/`static` | Sim, à vontade |
| Relação que expressa | **"é CAPAZ de"** | **"É UM"** |

**Como escolher:**

- Vários tipos não relacionados precisam da mesma **capacidade** → **interface**. (`PodePilotarAviao` serve para `Elite` e para `PilotoAviao`, que não têm outra relação entre si.)
- Existe **estado e código comum** para compartilhar entre parentes → **classe abstrata**. (`Pokemon` guarda vida e implementa o cálculo de dano para todos.)
- **Frequentemente os dois juntos:** `Nokia6101 extends Celular implements Camera` — herda o que é comum a celulares e assina o contrato extra de câmera.

---

## 23. Enum

- **O que é:** um tipo com um **conjunto fixo e conhecido de constantes**.

```java
public enum TipoAparelho {
    COMUM,
    SMARTPHONE
}
```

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

```java
if (celular.getTipoAparelho() == TipoAparelho.COMUM) { ... }  // == é OK em enum
```

- **Por que usa:** substituir "strings mágicas" e números soltos. Com `String tipo = "smartfone"` o erro de digitação só aparece em produção; com enum, **não compila**. E o IDE autocompleta as opções.
- **Comparação:** enum é o único caso de objeto em que `==` é idiomático (cada constante existe uma única vez na memória).

### Métodos úteis

```java
TipoAparelho.values()               // array com todas as constantes
TipoAparelho.valueOf("COMUM")       // converte String em constante
tipo.name()                         // "COMUM"
tipo.ordinal()                      // posição (0, 1, ...) — evite depender disso
```

### Enum com atributos e construtor

Enum é uma classe completa: pode ter campos, construtor e métodos.

```java
public enum Moeda {
    REAL("R$", 1.0),
    DOLAR("US$", 5.4),
    EURO("€", 5.9);

    private final String simbolo;
    private final double cotacao;

    Moeda(String simbolo, double cotacao) {   // construtor é sempre privado
        this.simbolo = simbolo;
        this.cotacao = cotacao;
    }

    public String getSimbolo() { return simbolo; }
    public double getCotacao() { return cotacao; }
}
```

- **Quando o enum não serve:** se as constantes precisarem ser criadas dinamicamente ou combinadas com outras iguais, use uma **classe final com constantes `static final`**. É o desenho do `Recurso` no projeto de Exploração Espacial:

```java
public final class Recurso {
    public static final Recurso AGUA = new Recurso("Água", 180, 10);
    public static final Recurso OXIGENIO = new Recurso("Oxigênio", 300, 2);
    // ...
    private final String nome;
    private final int valor;
    private final int peso;
}
```

Mesma ideia de "conjunto pré-definido e imutável", mas com o construtor público disponível para criar recursos novos nos testes — o que um enum não permitiria.

### Enum polimórfico — a técnica avançada do projeto Pokémon

Cada constante pode ter **seu próprio corpo**, sobrescrevendo métodos:

```java
public enum Personalidade {

    IMPRUDENTE {
        @Override
        public boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca) {
            return false;              // nunca troca
        }
    },

    CAUTELOSO {
        @Override
        public boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca) {
            return turnoAtual - turnoUltimaTroca >= 5;   // no máximo 1 troca a cada 5 turnos
        }
    };

    public abstract boolean podeTrocarVoluntariamente(int turnoAtual, int turnoUltimaTroca);
}
```

- **Por que usa:** evita qualquer `if (personalidade == CAUTELOSO)` espalhado pelo sistema. Cada personalidade **carrega o próprio comportamento**, e a Arena só chama o método. É polimorfismo aplicado a constantes.

---

## 24. Listas (`List` / `ArrayList`)

- **O que é:** coleção **ordenada** e de **tamanho variável** — o array que cresce.
- **Como usa:**

```java
import java.util.ArrayList;
import java.util.List;

List<String> nomes = new ArrayList<>();
```

- **Por que declarar `List` e instanciar `ArrayList`:** você programa contra a **interface** (`List`) e escolhe a implementação (`ArrayList`). Se um dia precisar trocar por `LinkedList`, muda **uma** linha e o resto do código continua igual.

### Operações essenciais

```java
nomes.add("Pablo");            // adiciona no fim
nomes.add("César");
nomes.size();                  // 2 ← quantidade (List usa size(), array usa length)
nomes.get(1);                  // "César" ← acesso por índice, começa em 0
nomes.set(0, "Paulo");         // substitui a posição 0
nomes.remove(1);               // remove pelo ÍNDICE
nomes.remove("Pablo");         // remove pelo OBJETO
nomes.contains("Pablo");       // true/false
nomes.indexOf("Pablo");        // índice ou -1
nomes.isEmpty();               // true se vazia
nomes.clear();                 // esvazia
```

### Percorrendo

```java
for (int i = 0; i < nomes.size(); i++) {   // quando precisa do índice
    System.out.println(nomes.get(i));
}

for (String nome : nomes) {                 // for-each: mais limpo, o padrão
    System.out.println(nome);
}
```

- **Cuidado com o `remove(int)`:** em `List<Integer>`, `remove(1)` remove a **posição** 1, não o **valor** 1. Para remover o valor, use `remove(Integer.valueOf(1))`.
- **Cuidado ao remover dentro do for-each:** dá `ConcurrentModificationException`. Use `Iterator.remove()` ou `removeIf(...)`.

---

## 25. Mapas (`Map` / `HashMap`)

- **O que é:** estrutura que associa **chaves a valores** (pares chave-valor). Cada chave é única.
- **Como usa:**

```java
import java.util.HashMap;
import java.util.Map;

Map<Integer, String> jogadores = new HashMap<>();   // chave Integer, valor String
```

### Operações essenciais

```java
jogadores.put(1, "Tafarel");             // insere (ou SUBSTITUI se a chave já existe)
jogadores.put(10, "D'Alessandro");
jogadores.put(9, "Fernandão");

String nome = jogadores.get(10);         // "D'Alessandro"
jogadores.get(77);                       // null ← chave inexistente devolve null
jogadores.getOrDefault(77, "Sem dono");  // valor padrão em vez de null

jogadores.remove(10);                    // remove pela chave
jogadores.containsKey(9);                // true
jogadores.containsValue("D'Alessandro"); // false (já foi removido)
jogadores.size();
```

### Percorrendo

```java
for (Integer chave : jogadores.keySet()) {          // só as chaves
    System.out.println("Camisa " + chave + ", Nome: " + jogadores.get(chave));
}

for (Map.Entry<Integer, String> e : jogadores.entrySet()) {  // chave e valor juntos
    System.out.println(e.getKey() + " -> " + e.getValue());
}
```

- **Por que usa:** busca por chave é praticamente instantânea (O(1) em média), muito melhor que varrer uma lista inteira. Use sempre que o acesso natural for *"dado X, me devolva Y"*.
- **`HashMap` não tem ordem.** Se a ordem importa: `LinkedHashMap` (ordem de inserção) ou `TreeMap` (ordenado pela chave).

### O caso do projeto Dicionário

Dois mapas separados — um para cada idioma — em vez de um só misturando tudo:

```java
private final Map<String, String> dicionarioIngles;
private final Map<String, String> dicionarioPortugues;
```

E a chave é sempre gravada em minúsculas (`palavra.toLowerCase()`), para que a busca funcione sem diferenciar maiúsculas: `"Carro"`, `"CARRO"` e `"carro"` viram a mesma chave.

---

## 26. `Set` e as outras coleções

- **`Set`** — coleção **sem elementos repetidos** e sem índice. Use quando o que importa é *"esse item já está aqui?"*.

```java
Set<String> nomes = new HashSet<>();
nomes.add("Ana");
nomes.add("Ana");          // ignorado
System.out.println(nomes.size()); // 1
```

- **`Queue` / `Deque`** — fila (primeiro a entrar, primeiro a sair) e fila dupla.

### Escolhendo a coleção

| Preciso de… | Use |
|---|---|
| Ordem e itens repetidos | `List` (`ArrayList`) |
| Itens únicos, sem ordem | `Set` (`HashSet`) |
| Itens únicos, ordem de inserção | `LinkedHashSet` |
| Buscar por uma chave | `Map` (`HashMap`) |
| Chaves ordenadas | `TreeMap` |
| Chaves que são enum | `EnumMap` (mais rápido e leve) |

O projeto Pokémon usa `EnumMap` para a tabela de efetividade justamente por isso — as chaves são constantes de `Tipo`.

---

## 27. Generics

- **O que é:** o `<Tipo>` das coleções. Diz ao compilador **qual tipo** aquela estrutura guarda.

```java
List<String> nomes = new ArrayList<>();
nomes.add("Ana");
nomes.add(42);              // ❌ nem compila
String primeiro = nomes.get(0);   // sem cast, o compilador já sabe que é String
```

- **Por que usa:** transfere o erro do tempo de execução para o tempo de compilação e elimina casts. Sem generics, tudo sairia como `Object`.
- **`<>` (diamond operator):** do lado direito você pode omitir o tipo — `new ArrayList<>()` — porque o compilador infere do lado esquerdo.
- **Só aceita objetos:** `List<int>` não existe; use `List<Integer>`.

### Criando algo genérico (nível intermediário)

```java
public class Caixa<T> {
    private T conteudo;
    public void guardar(T item) { this.conteudo = item; }
    public T abrir()            { return conteudo; }
}

Caixa<String> caixa = new Caixa<>();
```

---

## 28. Exceptions

- **O que é:** erros que acontecem **durante a execução**. Em Java são objetos que podem ser lançados e capturados.
- **Por que importa:** sem tratamento, a exceção **encerra o programa**.

### Como a exceção sobe a pilha de chamadas

```java
public static void main(String[] args) { metodo1(); }

public static void metodo1() {
    System.out.println("Início do método 1");
    metodo2();
    System.out.println("Fim do método 1");   // NUNCA executa se metodo2 explodir
}

public static void metodo2() {
    int resultado = 10 / 0;                  // ArithmeticException
}
```

- **O que acontece:** o Java procura tratamento em `metodo2`; não achando, devolve para `metodo1`; não achando lá, vai para `main`; sem tratamento em lugar nenhum, **o programa encerra** e imprime o *stack trace*.

### `try` / `catch`

```java
public static void metodo1() {
    System.out.println("Início do método 1");
    try {
        metodo2();
    } catch (ArithmeticException e) {
        System.out.println("Houve um erro ao calcular 10 / 0");
    }
    System.out.println("Fim do método 1");   // agora executa normalmente
}
```

- **`try`** — o trecho que pode falhar.
- **`catch`** — o que fazer quando falha. Pode haver vários, do mais específico para o mais genérico.
- **`finally`** — bloco que roda **sempre**, com ou sem erro (fechar arquivo, conexão).

```java
try {
    // ...
} catch (ArithmeticException e) {
    System.out.println("Erro: " + e.getMessage());
} finally {
    System.out.println("Sempre executa");
}
```

### Checked vs unchecked — a distinção que mais cai

| | Checked | Unchecked |
|---|---|---|
| Herda de | `Exception` | `RuntimeException` |
| Compilador exige tratar? | **Sim** (`try/catch` ou `throws`) | Não |
| Representa | Situação externa previsível (arquivo ausente, rede) | Erro de programação ou regra de negócio |
| Exemplos | `IOException`, `SQLException` | `NullPointerException`, `ArithmeticException`, `IllegalArgumentException` |

### `throw` e `throws`

```java
public void sacar(double valor) throws SaldoInsuficienteException {  // AVISA que pode lançar
    if (valor > saldo) {
        throw new SaldoInsuficienteException(valor);                  // LANÇA agora
    }
    saldo -= valor;
}
```

- `throw` (sem s) — **lança** uma exceção neste ponto.
- `throws` (com s) — **declara** na assinatura que o método pode lançar aquilo.

### Criando exceção própria

Do projeto Dicionário:

```java
public class PalavraNaoEncontradaException extends RuntimeException {
    public PalavraNaoEncontradaException(String palavra) {
        super("A palavra '" + palavra + "' não foi encontrada no dicionário.");
    }
}
```

- **Por que `RuntimeException` e não `Exception`:** para ser **unchecked** — quem chama `traduzir()` não é obrigado pelo compilador a escrever `try/catch` nem a declarar `throws`. Era requisito explícito do exercício.
- **Por que uma classe própria e não `NoSuchElementException`:** o nome de domínio deixa claro o que houve e permite capturar **especificamente** esse erro, sem confundir com outros "não encontrado" vindos de outras partes do sistema. A mensagem incluir a palavra pesquisada ajuda na depuração.

### Exceções que você vai encontrar

| Exceção | Causa típica |
|---|---|
| `NullPointerException` | Usar método de uma variável `null` |
| `ArrayIndexOutOfBoundsException` | Índice fora do array |
| `IndexOutOfBoundsException` | Índice fora da `List` |
| `ArithmeticException` | Divisão inteira por zero |
| `NumberFormatException` | `Integer.parseInt("abc")` |
| `IllegalArgumentException` | Parâmetro inválido (ótima para validar regra de negócio) |
| `ConcurrentModificationException` | Remover de uma coleção durante o for-each |
| `ClassCastException` | Cast para um tipo incompatível |

- **Boa prática:** nunca escreva `catch (Exception e) { }` vazio. Isso engole o erro e transforma um bug de 5 minutos em uma investigação de horas.

---

## 29. Métodos herdados de `Object`

- **O que é:** toda classe em Java herda de `Object`, mesmo sem `extends`. De lá vêm três métodos que valem sobrescrever.

### `toString()`

```java
@Override
public String toString() {
    return "Objeto Pessoa -> Nome: " + nome + " | Idade: " + idade;
}
```

- **Por que:** sem isso, imprimir um objeto mostra algo como `Pessoa@1b6d3586`. Com `toString()`, `System.out.println(pessoa)` mostra informação útil — e o depurador também.

### `equals()` e `hashCode()`

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (o == null || getClass() != o.getClass()) return false;
    Pessoa outra = (Pessoa) o;
    return cpf.equals(outra.cpf);      // dois objetos são "iguais" se o CPF é o mesmo
}

@Override
public int hashCode() {
    return Objects.hash(cpf);
}
```

- **Por que:** por padrão, `equals()` compara **referências** — dois objetos com exatamente os mesmos dados são considerados diferentes. Sobrescrever define o que é igualdade **no seu domínio**.
- **A regra de ouro:** **sempre sobrescreva os dois juntos.** `HashMap` e `HashSet` usam `hashCode()` para achar o "balde" e `equals()` para confirmar. Sobrescrever só um quebra as coleções de forma silenciosa e difícil de rastrear.

---

## 30. Modificadores: acesso, `static` e `final`

### Modificadores de acesso

| Modificador | Enxerga | Quando usar |
|---|---|---|
| `private` | Só a própria classe | **Padrão para atributos** |
| *(nenhum)* | Classes do mesmo pacote | Raro e implícito |
| `protected` | Pacote + subclasses | Atributo/método que as filhas precisam |
| `public` | Todo mundo | API da classe: métodos que são a "interface" dela |

- **Regra prática:** comece tudo `private` e só abra o que for necessário. É o encapsulamento em forma de palavra-chave.

### `static`

- **O que é:** pertence à **classe**, não ao objeto. Existe uma única cópia, compartilhada.

```java
public class Contador {
    private static int total = 0;         // um só para todos os objetos
    public static void resetar() { total = 0; }
}

Contador.resetar();   // chamado na CLASSE, sem instanciar
```

- **Por que usa:** constantes (`static final`), métodos utilitários (`Math.abs`) e o próprio `main`.
- **Atenção:** método `static` **não enxerga** atributos de instância (não existe `this`). É o motivo do erro "non-static variable cannot be referenced from a static context".

### `final` nas três posições

| Onde | Efeito |
|---|---|
| Variável / atributo | Valor atribuído uma única vez |
| Método | Não pode ser sobrescrito |
| Classe | Não pode ser estendida (ex.: `String`) |

### Bloco `static`

Roda uma única vez, quando a classe é carregada. É como a `MatrizEfetividade` do projeto Pokémon preenche a tabela de tipos:

```java
private static final Map<Tipo, Map<Tipo, Double>> TABELA = new EnumMap<>(Tipo.class);

static {
    registrar(Tipo.FOGO, Tipo.GRAMA, 2.0);
    registrar(Tipo.AGUA, Tipo.FOGO, 2.0);
    // ...
}
```

---

## 31. `BigDecimal` e `LocalDate`

### `BigDecimal` — dinheiro

- **O problema:** `double` é binário e **não representa decimais exatamente**. `0.1 + 0.2` não dá `0.3`. Em cálculo financeiro, isso vira diferença de centavos.

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

BigDecimal preco = new BigDecimal("10.50");    // SEMPRE via String
BigDecimal total = preco.multiply(new BigDecimal("3"));
BigDecimal media = total.divide(new BigDecimal("7"), 2, RoundingMode.HALF_UP);
```

- **Por que usa:** precisão exata. É o tipo usado no Army Manager para salários e custos de combustível.
- **Cuidados:**
  - Construa a partir de `String` (`new BigDecimal("0.1")`), nunca de `double`.
  - É **imutável**: `preco.add(x)` não altera `preco`, devolve um novo — você precisa atribuir o resultado.
  - Compare com `.compareTo(outro) == 0`, não com `.equals()` (que considera a escala: `2.0` ≠ `2.00`).
  - `divide` sem arredondamento definido pode lançar exceção em dízimas.

### `LocalDate` — datas

```java
import java.time.LocalDate;

LocalDate hoje = LocalDate.now();
LocalDate validade = LocalDate.of(2027, 5, 20);

validade.isAfter(hoje);        // licença ainda válida?
validade.isBefore(hoje);       // venceu?
hoje.plusDays(30);             // imutável: devolve nova data
```

- **Por que usa:** é assim que o Army Manager verifica se a licença de pilotagem do militar está válida na data da missão. Use `LocalDate` (data), `LocalTime` (hora) ou `LocalDateTime` (ambos) — a antiga classe `Date` está obsoleta.

---

## 32. `Optional` e Streams

### `Optional` — "pode não haver resultado"

- **O que é:** uma caixa que contém um valor **ou** nada, tornando explícito no tipo que a ausência é possível.

```java
Optional<Movimento> escolhido = EstrategiaMovimento.escolherComMaiorDano(disponiveis, atual, adversario);

Movimento m = escolhido.orElseGet(() -> disponiveis.get(0));  // fallback
escolhido.isPresent();                                        // tem valor?
escolhido.ifPresent(mov -> usar(mov));                        // executa só se tiver
```

- **Por que usa:** substitui o `null` silencioso. Quem lê a assinatura já sabe que o retorno pode ser vazio, e o compilador força a decidir o que fazer nesse caso — matando `NullPointerException` na raiz.

### Streams — processar coleções declarativamente

- **O que é:** o equivalente do `map`/`filter`/`reduce` do JavaScript.

```java
return disponiveis.stream()
        .filter(m -> m.getCategoria() != Categoria.STATUS)          // descarta status
        .max(Comparator.comparingInt(m -> atual.estimarDano(adversario, m)));
```

### Operações mais usadas

```java
lista.stream().filter(p -> p.getIdade() > 18).toList();          // filtra
lista.stream().map(Pessoa::getNome).toList();                     // transforma
lista.stream().anyMatch(p -> p.isAtivo());                        // algum?
lista.stream().allMatch(p -> p.isAtivo());                        // todos?
lista.stream().count();                                           // quantos
lista.stream().mapToInt(Pessoa::getIdade).sum();                  // soma
lista.stream().sorted(Comparator.comparing(Pessoa::getNome)).toList();
lista.stream().max(Comparator.comparingInt(Pessoa::getIdade));    // devolve Optional
```

- **Lambda:** `m -> m.getCategoria()` é uma função anônima — o parâmetro à esquerda da seta, o corpo à direita.
- **Method reference:** `Pessoa::getNome` é atalho para `p -> p.getNome()`.
- **Por que usa:** expressa **o que** você quer, não **como** iterar. Menos código de laço, menos chance de errar índice.
- **Quando não usar:** lógica com muito estado acumulado ou efeito colateral — aí um `for` comum é mais claro.

---

## 33. Testes unitários com JUnit

- **O que é:** código que verifica automaticamente se outro código funciona.
- **Por que usa:** garante que cada parte funciona como esperado e, principalmente, avisa quando uma alteração **quebra** algo que já funcionava.

### O padrão AAA

Todo teste se organiza em três blocos:

| Bloco | O que faz |
|---|---|
| **Arrange** | Preparação dos dados necessários |
| **Act** | A ação que queremos testar |
| **Assert** | Validação do resultado |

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

- **`@Test`:** anotação que marca o método como teste. Sem ela, o JUnit ignora.
- **Nome do método:** frase descrevendo o cenário — `deveSomarCorretamenteQuandoNumerosInteiros`, `deveLancarExceptionQuandoUmaPalavraNaoForEncontrada`. Quando o teste falha, o nome já explica o que quebrou.

### O `delta` em números decimais

```java
double resultadoEsperado = 3.5;
double delta = 0.01;
Assert.assertEquals(resultadoEsperado, soma, delta);
```

- **Por que existe:** `double` tem imprecisão binária, então comparar por igualdade exata falha sem motivo aparente. O `delta` é a **margem de erro tolerada**. Em `assertEquals` com `double`, ele é **obrigatório**.

### JUnit 4 vs JUnit 5

O módulo usa as duas versões — repare no `import`:

| | JUnit 4 | JUnit 5 (Jupiter) |
|---|---|---|
| Import do `@Test` | `org.junit.Test` | `org.junit.jupiter.api.Test` |
| Import dos asserts | `org.junit.Assert` | `org.junit.jupiter.api.Assertions` |
| Testar exceção | `@Test(expected = X.class)` | `assertThrows(X.class, () -> ...)` |
| Antes de cada teste | `@Before` | `@BeforeEach` |
| Antes de todos | `@BeforeClass` | `@BeforeAll` |
| Ignorar | `@Ignore` | `@Disabled` |

```java
// JUnit 4
@Test(expected = PalavraNaoEncontradaException.class)
public void deveLancarExceptionQuandoUmaPalavraNaoForEncontrada() {
    dicionario.traduzir("Caneta", TipoDicionario.INGLES);
}

// JUnit 5
@Test
void deveLancarExceptionQuandoUmaPalavraNaoForEncontrada() {
    assertThrows(PalavraNaoEncontradaException.class,
            () -> dicionario.traduzir("Caneta", TipoDicionario.INGLES));
}
```

### Principais assertions

```java
assertEquals(esperado, obtido);           // valores iguais
assertEquals(esperado, obtido, delta);    // decimais
assertTrue(condicao);                     // é verdadeiro
assertFalse(condicao);
assertNull(objeto);   assertNotNull(objeto);
assertNotEquals(a, b);
assertThrows(Exception.class, () -> ...); // lança a exceção esperada (JUnit 5)
```

### Organização

- **Uma classe de teste por classe de produção:** `Conta` → `ContaTest`. Os projetos do módulo seguem isso (`NaveTest`, `JogadorTest`, `MovimentoTest`).
- **Testes ficam em `src/test/java`**, espelhando os pacotes de `src/main/java`.
- **Cada teste independente:** monte o cenário dentro do próprio teste (ou em `@BeforeEach`). Teste que depende de outro falha conforme a ordem de execução.
- **Teste comportamento, não implementação:** verifique o resultado do método público, não o valor de um campo interno.

### Fixtures — dados de teste compartilhados

Quando vários testes usam o mesmo cenário, extraia para um método ou classe auxiliar (o projeto Pokémon tem `TestFixtures` e `PokemonDeTeste`). Isso evita repetir vinte linhas de montagem em cada teste e mantém os números do enunciado em um lugar só.

---

## 34. Maven, pacotes e estrutura de projeto

### Criando o projeto Maven

1. **Inicie o IDE** e vá em `File > New Project`.
2. **Selecione Maven** (costuma vir marcado por padrão) e avance.
3. O Maven cria a **estrutura padrão**, incluindo o arquivo `pom.xml`.

### A estrutura padrão

```
projeto/
├── pom.xml                 ← dependências e configurações
└── src/
    ├── main/java/          ← código de produção
    └── test/java/          ← testes unitários
```

- **Por que essa separação:** o código de teste **não vai** para o pacote final entregue. Manter as pastas separadas é o que permite isso automaticamente.
- **`pom.xml`:** declara as dependências (JUnit, por exemplo), a versão do Java e como o projeto é construído. É o `package.json` do mundo Java.

```xml
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.10.0</version>
    <scope>test</scope>          <!-- só existe durante os testes -->
</dependency>
```

### Comandos Maven

```bash
mvn clean            # apaga o que foi compilado antes
mvn compile          # compila src/main/java
mvn test             # roda os testes
mvn package          # gera o .jar
```

### Pacotes

- **O que é:** o "diretório lógico" das classes. Declarado na primeira linha do arquivo:

```java
package batalha;

import java.util.List;
import java.util.Optional;
```

- **Por que usa:** organiza o projeto e evita conflito de nomes (duas classes `Item` em pacotes diferentes convivem).
- **Regra:** a estrutura de pastas precisa espelhar o pacote — `package batalha;` mora em `src/main/java/batalha/`.
- **`import`:** traz uma classe de outro pacote. Classes de `java.lang` (`String`, `System`, `Math`, `Integer`) são importadas automaticamente.

---

## 35. Debug

- **O que é:** executar o programa **passo a passo**, inspecionando o valor das variáveis em cada etapa.
- **Como usa:**
  1. Coloque um **breakpoint** clicando na margem esquerda da linha desejada.
  2. Execute em **modo Debug** (não em Run).
  3. Navegue com os controles de passo a passo.

| Comando | O que faz |
|---|---|
| **Step Over** | Executa a linha inteira e vai para a próxima |
| **Step Into** | Entra dentro do método chamado na linha |
| **Step Out** | Sai do método atual e volta para quem chamou |
| **Resume** | Continua até o próximo breakpoint |

- **Por que usa:** é a forma mais rápida de entender um laço, um cálculo errado ou um `null` inesperado. Em um `for`, dá para ver a variável de controle a cada volta, a condição sendo avaliada e o exato momento em que o laço para — muito mais eficiente que encher o código de `System.out.println`.
- **Onde mais ajuda:** identificar `ArrayIndexOutOfBoundsException` (vendo o índice crescer além do limite) e loops infinitos (vendo que a variável de controle nunca é incrementada).

---

## 36. Padrões de projeto que aparecem nos exercícios

Não são "teoria extra" — são as soluções que os enunciados do módulo forçam você a descobrir.

### Injeção de dependência

- **O problema:** uma classe que dá `new` em tudo o que precisa fica impossível de testar.
- **A solução:** **receber** a dependência (por construtor) em vez de criá-la.

```java
protected Pokemon(String nome, Tipo tipo, Atributos atributos,
                  List<Movimento> movimentos, Sorteador sorteador) { ... }
```

Em produção entra o sorteador aleatório de verdade; no teste, um controlado.

### Strategy (estratégia)

- **O problema:** o mesmo algoritmo com variações que se escolhem em tempo de execução.
- **A solução:** cada variação em um objeto próprio, todas com a mesma interface. `Personalidade` (IMPRUDENTE, CAUTELOSO...) decide como escolher movimento sem que a Arena saiba dos detalhes; `ApetiteFinanceiro` (Indiferente, Conservador, Mercenário) define o percentual de acréscimo sem que o `Jogador` precise de `if`.

### Tabela de dados no lugar de `if/else`

- **O problema:** uma matriz de regras (tipo A contra tipo B) vira dezenas de condicionais.
- **A solução:** virar **estrutura de dados**.

```java
private static final Map<Tipo, Map<Tipo, Double>> TABELA = new EnumMap<>(Tipo.class);
// TABELA[tipoDoMovimento][tipoDoDefensor] = multiplicador
```

Adicionar um tipo novo passa a ser registrar uma linha na tabela — nenhuma outra classe muda.

### Programar contra abstrações

```java
List<String> nomes = new ArrayList<>();       // declara a interface
public void explorar(Planeta planeta) { ... } // recebe o tipo mais genérico possível
```

- **Por que:** quem recebe `Funcionario` funciona com `Gerente`; quem declara `List` pode trocar a implementação. Depender do concreto amarra o sistema.

### Objetos imutáveis

```java
private final String nome;
private final Tipo tipo;
private final int pontosDeSaudeIniciais;
```

- **Por que:** o enunciado do projeto de Exploração Espacial exige que recursos e planetas **não possam ser alterados depois de criados**. Objeto imutável (atributos `final`, sem setters, tudo pelo construtor) não tem como entrar em estado inválido nem ser corrompido por outra parte do código.

---

## 37. Como modelar um sistema do zero

O roteiro que os sete projetos treinam, na ordem:

**1. Leia o enunciado e liste os substantivos.** Eles são candidatos a **classe**: Ninja, Jutsu, Batalha, Planeta, Nave, Recurso, Jogador, Clube, Pokémon, Movimento, Treinador.

**2. Liste os verbos.** Eles são candidatos a **método**: atacar, receberGolpe, lutar, explorar, traduzir, calcularDano, transferir.

**3. Para cada classe, responda as três perguntas da abstração:** qual problema resolve, quais dados precisa, quais funções precisa.

**4. Defina o que é fixo.** Atributo que "não pode ser alterado depois de criado" → `final` + valor só pelo construtor + sem setter.

**5. Encapsule.** Todos os atributos `private`. Métodos públicos só os que fazem parte do contrato — no projeto Dicionário, apenas `adicionarPalavra()` e `traduzir()` são públicos; o resto é detalhe interno.

**6. Procure o que se repete entre classes.** Se várias compartilham dados e comportamento → **classe abstrata**. Se compartilham só uma capacidade → **interface**.

**7. Procure os `if` que decidem por tipo.** Cada um deles é polimorfismo esperando para acontecer.

**8. Escolha as estruturas de dados.** Conjunto fixo de opções → `enum`. Coleção ordenada → `List`. Busca por chave → `Map`.

**9. Trate os erros do domínio.** O que é situação excepcional (palavra não encontrada) vira `Exception`; o que é resultado normal previsto (saque negado) vira `boolean` ou objeto de retorno.

**10. Escreva o teste junto com a classe.** Um teste por regra de negócio do enunciado, com nome descrevendo o cenário. Se a classe é difícil de testar, o desenho está errado — geralmente porque ela cria por dentro algo que deveria receber.

---

## 38. Os sete projetos do módulo

| # | Projeto | O que treina | Conceito central |
|---|---|---|---|
| 1 | **Calculadora** | Métodos, retorno, sobrecarga | Primeiro contato com teste unitário e AAA |
| 2 | **Naruto — Batalha Ninja** | Classes, atributos imutáveis, objetos que se comunicam | Encapsulamento: `atacar()` invoca `receberGolpe()` do oponente |
| 3 | **Mercado da Bola** | Herança, classe abstrata, regras por especialização | Polimorfismo: `Jogador` abstrato com Goleiro, Zagueiro, Lateral, MeioCampo, Atacante; `ApetiteFinanceiro` como estratégia |
| 4 | **Exploração Espacial** | Imutabilidade, listas, cálculo sobre coleção | Objetos imutáveis + enum `Prioridade` decidindo a ordem de exploração |
| 5 | **Army Manager** | Múltiplas interfaces, hierarquia larga, `BigDecimal`, `LocalDate` | Interface como capacidade: `PodePilotarAviao`, `PodePilotarTanque`… e `Elite` implementando todas |
| 6 | **Dicionário** | `Map`, exceção própria, API pública mínima | `HashMap` + `PalavraNaoEncontradaException` unchecked + busca case-insensitive |
| 7 | **Batalha Pokémon** | Tudo junto | Enum polimórfico, injeção de dependência, `EnumMap`, `Optional`, Streams, proibição explícita de `if` por nome concreto |

**A progressão:** dos métodos isolados (1) para objetos que conversam (2), depois hierarquias (3), imutabilidade (4), contratos múltiplos (5), estruturas de dados e erros (6) e, por fim, um sistema completo em que nenhuma decisão pode depender de verificar o tipo concreto (7).

---

## 39. Boas práticas e erros comuns

### Boas práticas

- Atributos **sempre** `private`; abra só o necessário.
- Getter quando precisar ler; setter **só** quando a alteração livre fizer sentido no negócio.
- `final` em tudo que não muda depois de criado.
- Construtor que garante objeto válido — nada de objeto "pela metade".
- `@Override` sempre que sobrescrever.
- `.equals()` para comparar objetos e Strings; `==` só para primitivos e enum.
- Programe contra a interface: `List`, não `ArrayList`.
- Enum no lugar de String ou número mágico.
- Constante nomeada no lugar de número solto no meio do código.
- Uma classe, uma responsabilidade. Método curto, com nome em verbo.
- Prefira composição ("TEM UM") a herança ("É UM").
- Se aparecer `if (x instanceof Tipo)`, pergunte se não falta polimorfismo.
- Uma classe de teste por classe, testes independentes entre si.
- `BigDecimal` para dinheiro, nunca `double`.
- Trate a exceção ou deixe-a subir — nunca `catch` vazio.

### Erros comuns

| Erro | Consequência | Correção |
|---|---|---|
| Comparar String com `==` | `false` mesmo com texto igual | `.equals()` |
| `assertEquals` com `double` sem delta | Não compila ou falha por imprecisão | Passe o `delta` |
| Esquecer `break` no `switch` | Executa os cases seguintes | Adicione `break` |
| Esquecer de incrementar no `while` | Loop infinito | `i++` dentro do laço |
| `<=` no laço sobre array | `ArrayIndexOutOfBoundsException` | `i < array.length` |
| `array.length()` / `list.length` | Não compila | `array.length`, `list.size()`, `string.length()` |
| Dividir dois `int` esperando decimal | `8/3` dá `2` | `(double) a / b` |
| Usar `double` para dinheiro | Erro de centavos | `BigDecimal` |
| `List<int>` | Não compila | `List<Integer>` |
| Comparar `Integer` com `==` | `false` inesperado acima de 127 | `.equals()` |
| Sobrescrever `equals` sem `hashCode` | `HashMap`/`HashSet` param de funcionar | Sobrescreva os dois |
| Chamar método de instância em contexto `static` | "non-static variable cannot be referenced" | Instancie o objeto ou torne o método `static` |
| Declarar construtor e depois usar `new Classe()` | Não compila | O construtor padrão some ao declarar outro |
| Esquecer `super(...)` no construtor filho | Não compila se o pai não tem construtor vazio | Chame `super(...)` na primeira linha |
| Remover item dentro do for-each | `ConcurrentModificationException` | `removeIf(...)` ou `Iterator` |
| `remove(1)` em `List<Integer>` | Remove a posição, não o valor | `remove(Integer.valueOf(1))` |
| Nome do arquivo ≠ nome da classe pública | Não compila | Renomeie um dos dois |
| `catch (Exception e) { }` vazio | Erro sumindo silenciosamente | Trate ou relance |
| Getter e setter para todos os campos | Encapsulamento anulado | Exponha só o necessário |
| Cadeia de `if` verificando tipo | Código que quebra a cada tipo novo | Polimorfismo |

---

## 40. Checklist final

Antes de considerar um sistema pronto:

- [ ] Todos os atributos são `private`
- [ ] Nenhum setter desnecessário (o que é imutável tem `final` e só construtor)
- [ ] Todo objeto nasce válido pelo construtor
- [ ] `@Override` em toda sobrescrita
- [ ] Nenhuma String comparada com `==`
- [ ] Nenhum número ou texto mágico — constante nomeada ou enum
- [ ] Nenhum `if`/`switch` decidindo comportamento pelo tipo concreto
- [ ] `equals()` e `hashCode()` sobrescritos juntos, quando sobrescritos
- [ ] Coleções declaradas pela interface (`List`, `Map`, `Set`)
- [ ] `BigDecimal` em todo cálculo monetário
- [ ] Exceções de domínio com nome próprio e mensagem útil
- [ ] Nenhum `catch` vazio
- [ ] Uma classe de teste por classe, seguindo AAA
- [ ] Testes com nome descrevendo o cenário, independentes entre si
- [ ] `assertEquals` com delta em toda comparação de `double`
- [ ] Testes em `src/test/java`, produção em `src/main/java`
- [ ] Todos os testes passando (`mvn test`)
- [ ] Nenhum `System.out.println` de debug esquecido

---

## Regra de ouro

**Atributo `private` até provar o contrário. `.equals()` sempre. Se você está perguntando de que tipo o objeto é, falta polimorfismo.**

Um objeto que deixa qualquer um alterar seus dados por fora não tem como garantir as próprias regras — e quando o sistema quebrar, não haverá um lugar único para procurar o culpado.

---

## Onde encontrar o resto

| Assunto | Arquivo |
|---|---|
| Aulas 01–20 explicadas linha a linha | [OO-by-claude.md](OO-by-claude.md) |
| Conteúdo original das aulas | `aula1.md` a `aula20-exceptions.md`, e `OO.md` (tudo reunido) |
| Enunciados dos projetos | [projetos/exemplos/java-oo/](../../projetos/exemplos/java-oo/) |
| Criação do projeto Maven | [criando-projeto.md](criando-projeto.md) |
| JavaScript (módulo anterior) | [front-end/javascript/resumo.md](../../front-end/javascript/resumo.md) |
| Java com Spring (backend) | [03-backend-java-spring-python-flask.md](../../fundamentos/web/03-backend-java-spring-python-flask.md) |
| Banco de dados | [04-banco-de-dados.md](../../fundamentos/web/04-banco-de-dados.md) |
| Soluções em Java no LeetCode | [solucoes_leetcode_java.md](../../fundamentos/algoritmos/leetcode/solucoes_leetcode_java.md) |
