# 3. Sintaxe essencial (revisão rápida + o jeito atual)

Este capítulo revisa o básico em poucas páginas e mostra o que mudou nas versões novas. Para cada assunto com calma, veja as aulas: [variáveis](../orientacao-a-objetos/aula2-variaveis.md), [operadores](../orientacao-a-objetos/aula3-operadores.md), [lógicos](../orientacao-a-objetos/aula5-operadores-logicos.md), [relacionais](../orientacao-a-objetos/aula6-operadores-relacionais.md), [arrays](../orientacao-a-objetos/aula12-array.md), [`for`](../orientacao-a-objetos/aula13-laco-for.md) e [`while`](../orientacao-a-objetos/aula14-laco-while.md).

Exemplo com tudo deste capítulo: [Cap03Sintaxe.java](exemplos/Cap03Sintaxe.java)

---

## Tipos

| Tipo | Guarda | Exemplo |
|---|---|---|
| `int` | Inteiro (até ~2,1 bilhões) | `int idade = 30;` |
| `long` | Inteiro grande | `long populacao = 213_000_000L;` |
| `double` | Número com casas decimais (**aproximado**) | `double media = 7.5;` |
| `boolean` | `true` ou `false` | `boolean ativo = true;` |
| `char` | Um caractere | `char letra = 'A';` |
| `String` | Texto (é um **objeto**, não primitivo) | `String nome = "Maria";` |

Os oito **primitivos** (`byte`, `short`, `int`, `long`, `float`, `double`, `boolean`, `char`) guardam o valor direto. Todo o resto é **objeto** (referência), inclusive `String`, arrays e listas. Cada primitivo tem uma classe "embrulho" (`Integer`, `Double`, `Boolean`...) usada nas coleções: `List<Integer>`, nunca `List<int>`.

### `var`

```java
var cidade = "Porto Alegre";          // o compilador deduz: String
var precos = new ArrayList<Double>(); // ArrayList<Double>
```

`var` não deixa o Java dinâmico: o tipo é decidido na compilação e não muda. Use quando o tipo é óbvio pelo lado direito.

### `final`

```java
final int MAXIMO = 10;      // não pode receber outro valor
static final double PI = 3.14159; // constante de classe (nome em MAIÚSCULAS)
```

---

## Operadores: as pegadinhas

Saída real do exemplo:

```
7 / 2 = 3   (divisão de inteiros corta a parte decimal)
7 / 2.0 = 3.5
7 % 2 = 1   (resto)
0.1 + 0.2 = 0.30000000000000004   (double é aproximado: dinheiro usa BigDecimal)
Integer.MAX_VALUE + 1 = -2147483648   (estouro: volta para o negativo!)
```

| Pegadinha | Por quê | Solução |
|---|---|---|
| `7 / 2` dá `3` | Divisão entre inteiros descarta a parte decimal | Um dos lados `double`: `7 / 2.0` ou `(double) a / b` |
| `0.1 + 0.2 != 0.3` | `double` é binário e aproximado | `BigDecimal` para dinheiro (cap. 4) |
| `Integer.MAX_VALUE + 1` vira negativo | Estouro (*overflow*) silencioso | `long`, ou `Math.addExact` (que lança exceção) |
| `"a" == "a"` às vezes dá `false` | `==` compara **referência** em objetos | `equals` para comparar conteúdo (cap. 4) |

Operadores lógicos: `&&` (e), `||` (ou), `!` (não). Os dois primeiros são "curto-circuito": em `x != null && x.ativo()`, se `x` for `null`, a segunda parte nem roda.

---

## Condicionais

```java
if (nota >= 7) {
    situacao = "aprovado";
} else if (nota >= 5) {
    situacao = "recuperação";
} else {
    situacao = "reprovado";
}

// Operador ternário: um if que devolve valor
String situacao = nota >= 7 ? "aprovado" : "reprovado";
```

### `switch` moderno (expressão, com setas)

```java
String tipo = switch (dia) {
    case SATURDAY, SUNDAY -> "fim de semana";
    case FRIDAY -> "quase fim de semana";
    default -> "dia útil";
};

int dias = switch (mes) {
    case 2 -> {
        boolean bissexto = Year.isLeap(ano);
        yield bissexto ? 29 : 28;      // yield: o valor de um caso com várias linhas
    }
    case 4, 6, 9, 11 -> 30;
    default -> 31;
};
```

| `switch` antigo (`case X:`) | `switch` com setas (`case X ->`) |
|---|---|
| Precisa de `break`, senão "cai" no próximo caso | Nunca cai no próximo caso |
| Só comando | Pode **devolver um valor** |
| — | Com enums e tipos `sealed`, o compilador avisa se faltar um caso |

> 💡 O `switch` também aceita **padrões** (tipos e records) desde o Java 21. Isso aparece no [capítulo 5](05-orientacao-a-objetos.md).

---

## Laços

```java
for (int i = 1; i <= 3; i++) { ... }        // contador

while (contador > 0) { contador--; }       // enquanto a condição for verdadeira

do { ... } while (condicao);                // roda pelo menos uma vez

for (String fruta : frutas) { ... }         // for-each: percorre arrays e coleções

break;      // sai do laço
continue;   // pula para a próxima volta
```

---

## Arrays

```java
int[] notas = {8, 6, 10, 7};
int[] vazio = new int[5];              // 5 posições, todas 0
String[][] tabuleiro = new String[2][3];

notas.length                           // tamanho (atributo, sem parênteses)
Arrays.toString(notas)                 // "[8, 6, 10, 7]"
Arrays.sort(notas)                     // ordena o PRÓPRIO array
notas.clone()                          // cópia
```

> ⚠️ Array tem **tamanho fixo**. Para listas que crescem, use `ArrayList` (cap. 6). Acessar uma posição que não existe lança `ArrayIndexOutOfBoundsException`.

---

## Text blocks

Textos de várias linhas sem `\n` e sem `+`:

```java
String json = """
    {
      "nome": "Maria",
      "curso": "Java"
    }
    """;
```

A indentação comum (a da linha do `"""` final) é removida automaticamente.

---

## Métodos

```java
static double media(int[] valores) {          // static: pertence à classe, não a um objeto
    int soma = 0;
    for (int v : valores) soma += v;
    return (double) soma / valores.length;
}

static int somar(int... numeros) { ... }      // varargs: somar(1, 2, 3)
```

Java passa **tudo por valor**: o método recebe uma cópia da variável. Para objetos, a cópia é da **referência**, então o método consegue alterar o objeto, mas não trocar qual objeto a variável de fora aponta.

---

## Exercícios

1. Por que `int media = (8 + 7) / 2;` dá `7`? Como obter `7.5`?
2. Reescreva com `switch` de setas: um método que recebe o número do mês e devolve o trimestre ("1º trimestre"...).
3. Some os números pares de 1 a 100 com um `for` e depois com um `while`.
4. Dado `int[] temperaturas = {22, 25, 19, 30, 28}`, mostre a maior temperatura e o dia (posição) em que ela aconteceu.
5. O que imprime este código? `var x = 10; x = "dez";`

<details>
<summary>Ver respostas</summary>

1. Porque `15 / 2` é divisão de inteiros: o resultado é `7`, e a parte decimal some. Correção: `double media = (8 + 7) / 2.0;`
2. ```java
   static String trimestre(int mes) {
       return switch (mes) {
           case 1, 2, 3 -> "1º trimestre";
           case 4, 5, 6 -> "2º trimestre";
           case 7, 8, 9 -> "3º trimestre";
           case 10, 11, 12 -> "4º trimestre";
           default -> throw new IllegalArgumentException("Mês inválido: " + mes);
       };
   }
   ```
3. ```java
   int soma = 0;
   for (int i = 2; i <= 100; i += 2) soma += i;     // 2550

   int soma2 = 0, n = 1;
   while (n <= 100) {
       if (n % 2 == 0) soma2 += n;
       n++;
   }
   ```
4. ```java
   int posicaoMaior = 0;
   for (int i = 1; i < temperaturas.length; i++) {
       if (temperaturas[i] > temperaturas[posicaoMaior]) posicaoMaior = i;
   }
   IO.println("Maior: " + temperaturas[posicaoMaior] + " no dia " + (posicaoMaior + 1));   // 30 no dia 4
   ```
5. Nada: o código **não compila**. `var x = 10` faz `x` ser `int` para sempre; `var` não é tipagem dinâmica.

</details>

---

⬅️ Anterior: [2. Ambiente e Maven](02-ambiente-maven.md) · ➡️ Próximo: [4. Strings, números e datas](04-strings-numeros-datas.md)
