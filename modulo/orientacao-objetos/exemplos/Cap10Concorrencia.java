// Capítulo 10: concorrência (threads, virtual threads, executores, CompletableFuture).
// Rode com:  java Cap10Concorrencia.java

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

class ContadorInseguro {
    private int valor;
    void incrementar() { valor++; }          // ler, somar, gravar: três passos que podem se misturar
    int valor() { return valor; }
}

class ContadorSincronizado {
    private int valor;
    synchronized void incrementar() { valor++; }   // uma thread por vez
    synchronized int valor() { return valor; }
}

void main() throws Exception {
    condicaoDeCorrida();
    virtualThreads();
    completableFuture();
}

void rodarEmParalelo(int threads, int vezes, Runnable tarefa) throws InterruptedException {
    var lista = new ArrayList<Thread>();
    for (int t = 0; t < threads; t++) {
        lista.add(Thread.ofPlatform().start(() -> {
            for (int i = 0; i < vezes; i++) tarefa.run();
        }));
    }
    for (Thread thread : lista) thread.join();   // espera todas terminarem
}

void condicaoDeCorrida() throws InterruptedException {
    IO.println("--- Condição de corrida ---");
    var inseguro = new ContadorInseguro();
    var sincronizado = new ContadorSincronizado();
    var atomico = new AtomicInteger();

    rodarEmParalelo(8, 100_000, inseguro::incrementar);
    rodarEmParalelo(8, 100_000, sincronizado::incrementar);
    rodarEmParalelo(8, 100_000, atomico::incrementAndGet);

    IO.println("Esperado: 800000");
    IO.println("Sem proteção:  " + inseguro.valor() + (inseguro.valor() < 800_000 ? "   <- perdeu incrementos!" : "   (desta vez deu sorte)"));
    IO.println("synchronized:  " + sincronizado.valor());
    IO.println("AtomicInteger: " + atomico.get());
}

void virtualThreads() throws Exception {
    IO.println("--- Virtual threads (Java 21+) ---");
    // 10 mil tarefas que "esperam" 100 ms cada (como uma chamada de rede).
    // Com virtual threads, cada tarefa ganha a sua thread leve: termina em pouco mais de 100 ms.
    var concluidas = new AtomicInteger();
    long inicio = System.nanoTime();
    try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
        for (int i = 0; i < 10_000; i++) {
            executor.submit(() -> {
                Thread.sleep(100);
                return concluidas.incrementAndGet();
            });
        }
    } // o close() do executor espera todas as tarefas
    long ms = (System.nanoTime() - inicio) / 1_000_000;
    IO.println(concluidas.get() + " tarefas de 100 ms em " + (ms < 1000 ? "menos de 1 segundo" : ms + " ms"));

    try (var executor = Executors.newFixedThreadPool(4)) {   // pool fixo: bom para trabalho de CPU
        var futuro = executor.submit(() -> IntStream.rangeClosed(1, 1_000_000).asLongStream().sum());
        IO.println("Soma de 1 a 1.000.000 numa thread do pool: " + futuro.get());
    }
}

String buscar(String resultado, int ms) {
    try {
        Thread.sleep(ms);
    } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
    }
    return resultado;
}

void completableFuture() {
    IO.println("--- CompletableFuture: tarefas que se combinam ---");
    long inicio = System.nanoTime();
    var cliente = CompletableFuture.supplyAsync(() -> buscar("Maria", 300));
    var pedidos = CompletableFuture.supplyAsync(() -> buscar("3 pedidos", 300));

    String resumo = cliente.thenCombine(pedidos, (c, p) -> c + " tem " + p)   // quando os dois terminarem
            .thenApply(String::toUpperCase)
            .exceptionally(erro -> "falhou: " + erro.getMessage())
            .join();
    long ms = (System.nanoTime() - inicio) / 1_000_000;
    IO.println(resumo + " (as duas buscas de 300 ms rodaram juntas: " + (ms < 550 ? "menos de 550 ms" : ms + " ms") + ")");
}
