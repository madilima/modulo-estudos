# 7. Lambdas, Streams e Optional

Exemplo com tudo: [Cap07LambdasStreams.java](exemplos/Cap07LambdasStreams.java)

---

## Lambdas

Uma **lambda** é uma função escrita direto no lugar onde é usada:

```java
(a, b) -> a + b                 // recebe dois valores, devolve a soma
nome -> nome.toUpperCase()      // um parâmetro: sem parênteses
() -> LocalDate.now()           // nenhum parâmetro
(x) -> {                        // várias linhas: chaves e return
    var dobro = x * 2;
    return dobro + 1;
}
```

Uma lambda pode ser usada onde se espera uma **interface funcional**: uma interface com **um** método abstrato. As mais comuns já vêm prontas em `java.util.function`:

| Interface | Recebe → devolve | Método | Exemplo |
|---|---|---|---|
| `Predicate<T>` | `T` → `boolean` | `test` | `String::isBlank` |
| `Function<T, R>` | `T` → `R` | `apply` | `String::length` |
| `Consumer<T>` | `T` → nada | `accept` | `IO::println` |
| `Supplier<T>` | nada → `T` | `get` | `() -> LocalDate.now()` |
| `BinaryOperator<T>` | `T, T` → `T` | `apply` | `BigDecimal::add` |
| `Runnable` | nada → nada | `run` | Tarefa de uma thread |
| `Comparator<T>` | `T, T` → `int` | `compare` | Ordenação |

### Referências de método

Quando a lambda só chama um método, dá para escrever mais curto:

| Lambda | Referência de método |
|---|---|
| `s -> s.toUpperCase()` | `String::toUpperCase` |
| `x -> IO.println(x)` | `IO::println` |
| `v -> v.valor()` | `Venda::valor` |
| `() -> new ArrayList<>()` | `ArrayList::new` |

> 💡 Você também pode criar suas interfaces funcionais. A `CalculadoraFrete` do [Projeto 9](../../projetos/exemplos/java-oo/nono_projeto/src/main/java/delivery/CalculadoraFrete.java) tem um método só, então um frete promocional pode ser uma lambda: `km -> km < 10 ? new BigDecimal("3.00") : new BigDecimal("9.00")`.

---

## Streams

Um **Stream** é uma "esteira" de dados: você descreve **o que** fazer (filtrar, transformar, agrupar) e o Java executa. Ele não guarda dados nem altera a coleção original.

```java
var top3 = vendas.stream()                                     // 1. origem
        .filter(v -> v.valor().compareTo(new BigDecimal("1000")) > 0)   // 2. operações intermediárias
        .sorted(Comparator.comparing(Venda::valor).reversed())
        .limit(3)
        .map(Venda::produto)
        .toList();                                             // 3. operação final
```

| Operação | Faz | Tipo |
|---|---|---|
| `filter(predicado)` | Deixa passar só alguns | Intermediária |
| `map(função)` | Transforma cada elemento | Intermediária |
| `flatMap(função)` | Cada elemento vira vários (ex.: pedido → itens) | Intermediária |
| `sorted(comparador)`, `distinct()`, `limit(n)`, `skip(n)` | Ordenar, tirar repetidos, cortar | Intermediária |
| `toList()` | Junta numa lista (imutável) | Final |
| `count()`, `sum()`, `average()`, `max()`, `min()` | Totais | Final |
| `reduce(inicial, operação)` | Combina tudo num valor só | Final |
| `anyMatch`, `allMatch`, `noneMatch` | Perguntas de sim/não | Final |
| `findFirst()` | O primeiro (num `Optional`) | Final |
| `forEach(ação)` | Faz algo com cada um | Final |
| `collect(Collectors...)` | Agrupar, juntar texto, montar mapas | Final |

> ⚠️ Streams são **preguiçosos**: nada roda até a operação final. E um Stream só pode ser percorrido **uma vez**.

### Somando valores

```java
int itens = vendas.stream().mapToInt(Venda::quantidade).sum();     // streams de primitivos têm sum/average
BigDecimal total = vendas.stream().map(Venda::valor).reduce(BigDecimal.ZERO, BigDecimal::add);
```

### `Collectors`: agrupar e resumir

```java
// Total por vendedor (TreeMap: em ordem alfabética)
Map<String, BigDecimal> porVendedor = vendas.stream().collect(Collectors.groupingBy(
        Venda::vendedor, TreeMap::new,
        Collectors.reducing(BigDecimal.ZERO, Venda::valor, BigDecimal::add)));

// Quantas vendas por região
Map<String, Long> porRegiao = vendas.stream()
        .collect(Collectors.groupingBy(Venda::regiao, Collectors.counting()));

// Dividir em dois grupos (true/false)
Map<Boolean, List<Venda>> grandes = vendas.stream()
        .collect(Collectors.partitioningBy(v -> v.valor().compareTo(limite) >= 0));

// Juntar textos
String nomes = vendas.stream().map(Venda::vendedor).distinct().collect(Collectors.joining(", ", "[", "]"));
```

Saída real do exemplo:

```
Total por vendedor: {Ana=12000.00, Bruno=2150.00, Carla=4560.00}
Vendas por região: {Nordeste=2, Sudeste=2, Sul=2}
Vendas >= R$ 2.000: [Notebook, Monitor, Notebook] | menores: [Mouse, Teclado, Mouse]
Melhor vendedor: Ana (R$ 12000.00)
```

| Collector | Resultado |
|---|---|
| `toList()`, `toSet()` | Lista, conjunto |
| `toMap(chave, valor)` | Mapa (erro se a chave repetir; use o 3º argumento para juntar) |
| `groupingBy(classificador)` | `Map<chave, List<...>>` |
| `groupingBy(classificador, outroCollector)` | `Map<chave, resultado>`: `counting()`, `summingInt()`, `reducing()`, `mapping()` |
| `partitioningBy(predicado)` | `Map<Boolean, List<...>>` |
| `joining(separador)` | Uma String |

### Gatherers (Java 24+)

Para operações que os outros métodos não cobrem, como agrupar em "janelas":

```java
produtos.stream().gather(Gatherers.windowFixed(2)).toList();
// [[Notebook, Mouse], [Monitor, Notebook], [Teclado, Mouse]]
```

### Laço ou Stream?

| Prefira Stream | Prefira `for` |
|---|---|
| Filtrar, transformar, agrupar, somar | Lógica com muitos `if`, `break` e variáveis mudando |
| O código lê como a pergunta ("os 3 maiores acima de R$ 1.000") | Quando o stream ficaria difícil de ler |

---

## `Optional`: "pode não ter"

`Optional` deixa explícito que um valor **pode não existir**, em vez de devolver `null` (e arriscar um `NullPointerException`):

```java
Optional<Venda> buscarPorProduto(String produto) {
    return vendas.stream().filter(v -> v.produto().equals(produto)).findFirst();
}

buscarPorProduto("Monitor").map(Venda::vendedor).orElse("ninguém");   // "Ana"
buscarPorProduto("Cadeira").map(Venda::vendedor).orElse("ninguém");   // "ninguém"
buscarPorProduto("Teclado").ifPresent(v -> IO.println(v.vendedor()));
buscarPorProduto("Cadeira").orElseThrow(() -> new NoSuchElementException("Produto não vendido"));
```

| ✅ Use `Optional` | ❌ Evite |
|---|---|
| Como **retorno** de métodos de busca (`buscar`, `procurar`) | Como atributo de classe ou parâmetro de método |
| Com `map`, `orElse`, `orElseThrow`, `ifPresent` | `optional.get()` sem conferir (lança exceção se vazio) |

> 💡 No [Projeto 8](../../projetos/exemplos/java-oo/oitavo_projeto/src/main/java/banco/Banco.java), `procurar(numero)` devolve `Optional<Conta>`, e `buscar(numero)` usa `orElseThrow` para lançar `ContaNaoEncontradaException`.

---

## Exercícios

1. Dada `List<String> nomes`, faça uma lista com os nomes em maiúsculas que têm mais de 4 letras, em ordem alfabética.
2. Com a lista de vendas do exemplo, descubra o produto com mais **unidades** vendidas.
3. Monte um `Map<String, List<String>>` com os produtos vendidos por cada vendedor, sem repetir.
4. O que imprime `Stream.of(1, 2, 3).map(n -> n * 2);` sozinho? Por quê?
5. Reescreva usando `Optional`: `Cliente c = repositorio.buscar(id); if (c == null) return "anônimo"; return c.nome();`

<details>
<summary>Ver respostas</summary>

1. ```java
   nomes.stream().filter(n -> n.length() > 4).map(String::toUpperCase).sorted().toList();
   ```
2. ```java
   vendas.stream()
           .collect(Collectors.groupingBy(Venda::produto, Collectors.summingInt(Venda::quantidade)))
           .entrySet().stream()
           .max(Map.Entry.comparingByValue())
           .map(Map.Entry::getKey)
           .orElse("nenhum");   // "Mouse" (14 unidades)
   ```
3. ```java
   vendas.stream().collect(Collectors.groupingBy(Venda::vendedor, TreeMap::new,
           Collectors.mapping(Venda::produto, Collectors.collectingAndThen(Collectors.toCollection(TreeSet::new), List::copyOf))));
   ```
   (Mais simples, aceitando `Set`: `Collectors.mapping(Venda::produto, Collectors.toSet())`.)
4. Nada: não há operação final. Streams são preguiçosos, então o `map` nem chega a rodar.
5. ```java
   return repositorio.procurar(id).map(Cliente::nome).orElse("anônimo");
   ```
   (Com o repositório devolvendo `Optional<Cliente>`.)

</details>

---

⬅️ Anterior: [6. Coleções e generics](06-colecoes-e-generics.md) · ➡️ Próximo: [8. Exceções e arquivos](08-excecoes-e-arquivos.md)
