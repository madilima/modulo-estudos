# 6. Coleções e generics

As aulas de [listas](../orientacao-a-objetos/aula15-lista.md) e [mapas](../orientacao-a-objetos/aula16-map.md) apresentam `ArrayList` e `HashMap`. Aqui está o mapa completo das coleções, com o que escolher em cada caso.

Exemplo com tudo: [Cap06Colecoes.java](exemplos/Cap06Colecoes.java)

---

## Qual coleção usar?

| Preciso de... | Use | Observação |
|---|---|---|
| Uma lista em ordem, com repetidos, acesso por posição | `ArrayList` | A mais usada |
| Itens sem repetir | `HashSet` | Sem ordem garantida |
| Sem repetir, na ordem em que entraram | `LinkedHashSet` | |
| Sem repetir, sempre ordenados | `TreeSet` | |
| Chave → valor | `HashMap` | Sem ordem garantida |
| Chave → valor na ordem de inserção | `LinkedHashMap` | |
| Chave → valor ordenado pela chave | `TreeMap` | Bom para relatórios |
| Chave → valor com chaves `enum` | `EnumMap` | Rápido e na ordem do enum |
| Fila (primeiro a entrar, primeiro a sair) | `ArrayDeque` (`offer`/`poll`) | |
| Pilha (último a entrar, primeiro a sair) | `ArrayDeque` (`push`/`pop`) | Não use a classe antiga `Stack` |
| Sempre tirar o maior/menor primeiro | `PriorityQueue` | |
| Várias threads ao mesmo tempo | `ConcurrentHashMap`, `CopyOnWriteArrayList` | Cap. 10 |

> 💡 Declare pela **interface** e crie pela **implementação**: `List<String> nomes = new ArrayList<>();`. Assim dá para trocar a implementação sem mexer no resto do código.

---

## `List`

```java
List<String> tarefas = new ArrayList<>();
tarefas.add("estudar");
tarefas.add(0, "acordar");          // numa posição
tarefas.get(0);
tarefas.remove("estudar");
tarefas.contains("treinar");
tarefas.getFirst(); tarefas.getLast(); tarefas.reversed();   // Java 21+
tarefas.removeIf(t -> t.isBlank());
```

### Listas imutáveis

```java
List<String> fixa = List.of("a", "b");      // não aceita add/remove (UnsupportedOperationException)
List<String> copia = List.copyOf(outra);    // cópia imutável
```

Use imutáveis sempre que a lista não precisar mudar: evita que alguém altere sem querer.

### ⚠️ Remover enquanto percorre

```java
for (Integer n : numeros) {
    if (n % 2 == 0) numeros.remove(n);      // ❌ ConcurrentModificationException
}
numeros.removeIf(n -> n % 2 == 0);          // ✅
```

---

## `Set`

```java
var visitantes = new HashSet<>(List.of("ana", "bruno", "ana"));   // 2 elementos
new TreeSet<>(List.of("c", "a", "b"));                            // [a, b, c]
```

O `Set` usa `equals` e `hashCode` para saber se dois objetos são "o mesmo" (cap. 5). Records já trazem os dois prontos.

---

## `Map`

```java
Map<String, Integer> estoque = new HashMap<>();
estoque.put("caneta", 10);
estoque.get("caneta");                        // 10
estoque.getOrDefault("borracha", 0);          // 0 (em vez de null)
estoque.containsKey("caneta");
estoque.putIfAbsent("lápis", 5);              // só coloca se não existir
estoque.merge("caneta", 1, Integer::sum);     // soma 1 (ou começa com 1)

for (var entrada : estoque.entrySet()) {
    entrada.getKey(); entrada.getValue();
}
```

Dois padrões que economizam muitos `if`:

```java
// Contar ocorrências
contagem.merge(palavra, 1, Integer::sum);

// Agrupar: cria a lista na primeira vez que a chave aparece
porTurma.computeIfAbsent(aluno.turma(), t -> new ArrayList<>()).add(aluno.nome());
```

Saída real:

```
Contagem: {a=1, de=1, do=1, o=2, rato=2, rei=1, roeu=1, roma=1, roupa=1}
Por turma: {A=[Ana, Caio], B=[Bia]}
```

> ⚠️ `map.get(chave)` devolve `null` se a chave não existe. Somar esse `null` num `int` lança `NullPointerException`. Prefira `getOrDefault`, `merge` ou `computeIfAbsent`.

---

## Ordenando com `Comparator`

```java
alunos.sort(Comparator.comparing(Aluno::nota).reversed().thenComparing(Aluno::nome));
```

- `Comparator.comparing(Aluno::nota)`: compara pela nota.
- `.reversed()`: do maior para o menor.
- `.thenComparing(Aluno::nome)`: em caso de empate, pelo nome.

Uma classe também pode ter uma **ordem natural** implementando `Comparable` (`String`, números e datas já têm).

---

## Generics

Os `< >` dizem **de que tipo** são os elementos. O compilador confere, e você não precisa de conversões (*casts*):

```java
List<String> nomes = new ArrayList<>();
nomes.add(42);              // ❌ não compila
String primeiro = nomes.get(0);   // sem cast
```

### Métodos e classes genéricos

```java
// T é um tipo qualquer que saiba se comparar
<T extends Comparable<T>> T maior(List<T> itens) { ... }

maior(List.of("pera", "uva", "abacaxi"));   // "uva" (ordem alfabética)
maior(List.of(3, 42, 7));                   // 42

record Par<A, B>(A primeiro, B segundo) {}   // um record genérico
```

### Curingas (`?`)

```java
double somar(List<? extends Number> numeros)   // aceita List<Integer>, List<Double>...
```

| Forma | Leia como | Uso |
|---|---|---|
| `List<Number>` | Exatamente lista de Number | — |
| `List<? extends Number>` | Lista de algum tipo de Number | Só **ler** (produtor) |
| `List<? super Integer>` | Lista que aceita Integer | **Escrever** (consumidor) |

---

## Exercícios

1. Qual coleção usar para: (a) o histórico do botão "voltar" do navegador; (b) os CPFs já cadastrados; (c) o ranking de vendas por vendedor em ordem alfabética?
2. Conte quantas vezes cada letra aparece em "paralelepipedo" usando um `Map`.
3. Ordene uma lista de `Produto(nome, preco)` do mais caro para o mais barato e, no empate, pelo nome.
4. Por que `new HashSet<>(List.of(new Aluno("1"), new Aluno("1"))).size()` pode dar 2?
5. Escreva um método genérico `<T> T ultimo(List<T> lista)` que devolva o último elemento.

<details>
<summary>Ver respostas</summary>

1. (a) `ArrayDeque` usada como pilha (`push`/`pop`); (b) `HashSet<Cpf>`; (c) `TreeMap<String, BigDecimal>`.
2. ```java
   var contagem = new TreeMap<Character, Integer>();
   for (char c : "paralelepipedo".toCharArray()) contagem.merge(c, 1, Integer::sum);
   // {a=2, d=1, e=3, i=1, l=2, o=1, p=3, r=1}
   ```
3. ```java
   produtos.sort(Comparator.comparing(Produto::preco).reversed().thenComparing(Produto::nome));
   ```
4. Porque a classe `Aluno` não sobrescreveu `equals` e `hashCode`: para o `HashSet`, são dois objetos diferentes. Com um `record` ou com os dois métodos sobrescritos, o tamanho seria 1.
5. ```java
   <T> T ultimo(List<T> lista) {
       return lista.getLast();   // ou lista.get(lista.size() - 1) antes do Java 21
   }
   ```

</details>

---

⬅️ Anterior: [5. Orientação a objetos](05-orientacao-a-objetos.md) · ➡️ Próximo: [7. Lambdas e Streams](07-lambdas-e-streams.md)
