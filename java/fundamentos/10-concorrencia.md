# 10. Concorrência: threads, virtual threads e tarefas assíncronas

Um servidor atende **várias pessoas ao mesmo tempo**. Cada requisição roda numa **thread** (uma "linha de execução"). Quando threads mexem nos mesmos dados, surgem bugs que não aparecem em programas de uma thread só.

Exemplo com tudo: [Cap10Concorrencia.java](exemplos/Cap10Concorrencia.java)

---

## O problema: condição de corrida

```java
class ContadorInseguro {
    private int valor;
    void incrementar() { valor++; }   // parece um passo, mas são três: ler, somar, gravar
}
```

8 threads, cada uma incrementando 100.000 vezes. Saída real:

```
Esperado: 800000
Sem proteção:  133684   <- perdeu incrementos!
synchronized:  800000
AtomicInteger: 800000
```

Duas threads leem o mesmo valor (digamos 41), as duas somam 1 e as duas gravam 42: um incremento sumiu. Isso é uma **condição de corrida** (*race condition*). O pior: o resultado muda a cada execução, e às vezes até dá certo.

---

## As soluções

### `synchronized`: uma thread por vez

```java
class ContadorSincronizado {
    private int valor;
    synchronized void incrementar() { valor++; }
    synchronized int valor() { return valor; }
}
```

Só uma thread por vez entra num método `synchronized` do mesmo objeto. É simples e correto, mas as outras threads **esperam**.

### Classes atômicas

```java
var contador = new AtomicInteger();
contador.incrementAndGet();      // ler + somar + gravar num passo só, sem trava
```

`AtomicInteger`, `AtomicLong` e `AtomicReference` são ideais para contadores e ids. O `RepositorioEmMemoria` do [Projeto 9](../../projetos/exemplos/java-oo/nono_projeto/src/main/java/delivery/RepositorioEmMemoria.java) gera os ids dos pedidos com um `AtomicLong`.

### Coleções concorrentes

```java
Map<String, Integer> porcoes = new ConcurrentHashMap<>();
porcoes.merge("P1", -1, Integer::sum);   // atualização atômica de uma chave
```

| Em vez de | Com várias threads, use |
|---|---|
| `HashMap` | `ConcurrentHashMap` |
| `ArrayList` (muitas leituras) | `CopyOnWriteArrayList` |
| `ArrayList` (adições de várias threads) | `Collections.synchronizedList(...)` |
| Fila | `LinkedBlockingQueue`, `ConcurrentLinkedQueue` |

> ⚠️ **Operações compostas continuam precisando de trava.** Cada chamada de um `ConcurrentHashMap` é segura, mas "conferir o estoque de todos os itens e depois reservar" são várias chamadas. Entre a conferência e a reserva, outra thread pode passar na frente. Por isso o `Estoque.reservar` do Projeto 9 é `synchronized`: a conferência e a reserva acontecem juntas. O teste com 100 pedidos simultâneos falha sem ele (cap. 9).

### Imutabilidade: o jeito mais simples

Objetos que **não mudam** (records, `String`, `BigDecimal`, `LocalDate`, `List.of(...)`) podem ser compartilhados entre threads sem nenhum cuidado. Quanto mais imutável o seu modelo, menos travas você precisa.

---

## Executores: não crie threads na mão

```java
try (ExecutorService executor = Executors.newFixedThreadPool(4)) {
    Future<Long> futuro = executor.submit(() -> calcularAlgoPesado());
    Long resultado = futuro.get();   // espera o resultado
}   // fechar o executor espera as tarefas terminarem
```

Um **executor** mantém um conjunto (*pool*) de threads e distribui as tarefas entre elas.

| Executor | Bom para |
|---|---|
| `newFixedThreadPool(n)` | Tarefas que usam **CPU** (cálculos): n ≈ número de núcleos |
| `newVirtualThreadPerTaskExecutor()` | Tarefas que **esperam** (rede, banco de dados, arquivo): uma virtual thread por tarefa |
| `newSingleThreadExecutor()` | Tarefas em fila, uma de cada vez |

---

## Virtual threads (Java 21+)

Uma thread "normal" do Java é uma thread do sistema operacional: pesada (cerca de 1 MB de memória), e um servidor aguenta alguns milhares. Uma **virtual thread** é gerenciada pela JVM: leve, dá para ter **milhões**. Quando ela espera (rede, `sleep`, banco), a JVM usa a thread real para outra tarefa.

```java
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 10_000; i++) {
        executor.submit(() -> {
            Thread.sleep(100);            // simula uma chamada de rede
            return concluidas.incrementAndGet();
        });
    }
}
```

Saída real: `10000 tarefas de 100 ms em menos de 1 segundo`. Com um pool de 100 threads normais, levaria uns 10 segundos.

**Resposta direta:** para código que passa a maior parte do tempo **esperando** (o caso da maioria dos sistemas web), use virtual threads e escreva código "normal", sequencial. Para cálculo pesado, elas não ajudam: o limite é o número de núcleos.

O `Main` do [Projeto 9](../../projetos/exemplos/java-oo/nono_projeto/src/main/java/delivery/Main.java) faz 40 pedidos chegarem ao mesmo tempo, cada um numa virtual thread.

---

## `CompletableFuture`: combinando tarefas

```java
var cliente = CompletableFuture.supplyAsync(() -> buscarCliente(id));     // começa agora
var pedidos = CompletableFuture.supplyAsync(() -> buscarPedidos(id));     // em paralelo

String resumo = cliente.thenCombine(pedidos, (c, p) -> c + " tem " + p)  // quando as duas terminarem
        .thenApply(String::toUpperCase)
        .exceptionally(erro -> "falhou: " + erro.getMessage())
        .join();
```

As duas buscas de 300 ms rodam juntas: o total fica perto de 300 ms, não 600.

| Método | Faz |
|---|---|
| `supplyAsync(() -> ...)` | Começa uma tarefa que devolve um valor |
| `thenApply(f)` | Transforma o resultado |
| `thenCompose(f)` | Encadeia outra tarefa assíncrona |
| `thenCombine(outra, f)` | Junta o resultado de duas |
| `allOf(...)` | Espera várias |
| `exceptionally(f)` | Trata erro |
| `join()` / `get()` | Espera e pega o resultado |

---

## Outras ferramentas (para conhecer)

| Ferramenta | Para quê |
|---|---|
| `volatile` | Garante que todas as threads vejam o valor mais recente de um campo (usado no `RelogioAjustavel` do Projeto 9) |
| `ReentrantLock` | Trava com mais recursos que `synchronized` (tentar por um tempo, várias condições) |
| `CountDownLatch`, `Semaphore` | Coordenar threads ("espere as 5 terminarem", "no máximo 3 ao mesmo tempo") |
| `ScopedValue` (Java 25) | Compartilhar um valor (o usuário logado, por exemplo) com as tarefas de uma requisição, sem passá-lo em todo método |
| Structured concurrency (preview) | Tratar um grupo de tarefas como uma unidade: se uma falha, as outras são canceladas |

---

## Exercícios

1. Por que `valor++` não é seguro com várias threads?
2. Quando usar `AtomicInteger` e quando usar `synchronized`?
3. Um sistema faz 5.000 chamadas a uma API externa, cada uma demorando 200 ms. Que executor você usaria? E para redimensionar 5.000 imagens?
4. Por que um `ConcurrentHashMap` sozinho não resolve o problema do estoque do Projeto 9?
5. Use `CompletableFuture` para buscar em paralelo o endereço (por CEP) e o histórico de pedidos de um cliente, e juntar os dois numa frase.

<details>
<summary>Ver respostas</summary>

1. Porque são três passos (ler, somar, gravar). Duas threads podem ler o mesmo valor antes de qualquer uma gravar, e um incremento se perde.
2. `AtomicInteger` para um único valor (contadores, ids). `synchronized` quando várias operações precisam acontecer juntas (conferir e alterar, mexer em vários campos).
3. Para as chamadas à API (tempo esperando a rede): `Executors.newVirtualThreadPerTaskExecutor()`. Para as imagens (cálculo): `Executors.newFixedThreadPool(Runtime.getRuntime().availableProcessors())`.
4. Porque reservar um pedido são várias operações (conferir todos os itens e depois descontar cada um). Cada operação do mapa é segura, mas outra thread pode agir **entre** elas. O método inteiro precisa ser atômico (`synchronized`).
5. ```java
   var endereco = CompletableFuture.supplyAsync(() -> buscarEndereco(cep));
   var historico = CompletableFuture.supplyAsync(() -> buscarPedidos(clienteId));
   String frase = endereco.thenCombine(historico,
           (e, h) -> "Entregar em " + e + " (" + h.size() + " pedidos anteriores)").join();
   ```

</details>

---

⬅️ Anterior: [9. Testes com JUnit](09-testes-junit.md) · ➡️ Próximo: [11. Coisas úteis](11-coisas-uteis.md)
