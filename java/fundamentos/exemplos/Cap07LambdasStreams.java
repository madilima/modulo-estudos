// Capítulo 7: lambdas, referências de método, Streams e Optional.
// Rode com:  java Cap07LambdasStreams.java

import java.util.function.BinaryOperator;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;
import java.util.stream.Collectors;
import java.util.stream.Gatherers;
import java.util.stream.IntStream;

record Venda(String vendedor, String regiao, String produto, int quantidade, BigDecimal valor) {}

final List<Venda> VENDAS = List.of(
        new Venda("Ana", "Sul", "Notebook", 2, new BigDecimal("8400.00")),
        new Venda("Bruno", "Sudeste", "Mouse", 10, new BigDecimal("900.00")),
        new Venda("Ana", "Sul", "Monitor", 3, new BigDecimal("3600.00")),
        new Venda("Carla", "Nordeste", "Notebook", 1, new BigDecimal("4200.00")),
        new Venda("Bruno", "Sudeste", "Teclado", 5, new BigDecimal("1250.00")),
        new Venda("Carla", "Nordeste", "Mouse", 4, new BigDecimal("360.00")));

void main() {
    lambdas();
    streamsBasicos();
    coletores();
    optional();
    outros();
}

void lambdas() {
    IO.println("--- Lambdas e interfaces funcionais ---");
    Predicate<String> vazio = String::isBlank;                 // recebe T, devolve boolean
    Function<String, Integer> tamanho = String::length;        // recebe T, devolve R
    Supplier<LocalDate> hoje = () -> LocalDate.of(2026, 10, 17); // não recebe nada, devolve algo
    BinaryOperator<Integer> soma = (a, b) -> a + b;            // dois do mesmo tipo -> um

    IO.println("vazio('  ')? " + vazio.test("  ") + " | tamanho('Java') = " + tamanho.apply("Java")
            + " | hoje = " + hoje.get() + " | soma(2, 3) = " + soma.apply(2, 3));

    Predicate<String> curto = s -> s.length() <= 4;
    Predicate<String> comecaComA = s -> s.startsWith("a");
    var palavras = List.of("asa", "abacate", "bola", "ar", "casa");
    IO.println("curtas E começam com 'a': " + palavras.stream().filter(curto.and(comecaComA)).toList());
}

void streamsBasicos() {
    IO.println("--- Streams: filter, map, sorted, limit ---");
    // Pergunta: quais os 3 maiores valores de venda acima de R$ 1.000? (só os nomes dos produtos)
    var top3 = VENDAS.stream()
            .filter(v -> v.valor().compareTo(new BigDecimal("1000")) > 0)
            .sorted(Comparator.comparing(Venda::valor).reversed())
            .limit(3)
            .map(Venda::produto)
            .toList();
    IO.println("Top 3 acima de R$ 1.000: " + top3);

    var total = VENDAS.stream().map(Venda::valor).reduce(BigDecimal.ZERO, BigDecimal::add);
    IO.println("Total vendido: R$ " + total);

    int itens = VENDAS.stream().mapToInt(Venda::quantidade).sum();
    IO.println("Itens vendidos: " + itens + " | média por venda: "
            + VENDAS.stream().mapToInt(Venda::quantidade).average().orElse(0));

    IO.println("Alguma venda no Norte? " + VENDAS.stream().anyMatch(v -> v.regiao().equals("Norte"))
            + " | todas com quantidade > 0? " + VENDAS.stream().allMatch(v -> v.quantidade() > 0));
    IO.println("Produtos distintos: " + VENDAS.stream().map(Venda::produto).distinct().sorted().toList());
}

void coletores() {
    IO.println("--- Collectors: agrupar, somar, juntar ---");
    Map<String, BigDecimal> porVendedor = VENDAS.stream().collect(Collectors.groupingBy(
            Venda::vendedor, TreeMap::new,
            Collectors.reducing(BigDecimal.ZERO, Venda::valor, BigDecimal::add)));
    IO.println("Total por vendedor: " + porVendedor);

    Map<String, Long> vendasPorRegiao = VENDAS.stream()
            .collect(Collectors.groupingBy(Venda::regiao, TreeMap::new, Collectors.counting()));
    IO.println("Vendas por região: " + vendasPorRegiao);

    Map<Boolean, List<String>> grandes = VENDAS.stream().collect(Collectors.partitioningBy(
            v -> v.valor().compareTo(new BigDecimal("2000")) >= 0,
            Collectors.mapping(Venda::produto, Collectors.toList())));
    IO.println("Vendas >= R$ 2.000: " + grandes.get(true) + " | menores: " + grandes.get(false));

    IO.println("Vendedores: " + VENDAS.stream().map(Venda::vendedor).distinct()
            .collect(Collectors.joining(", ", "[", "]")));

    var melhor = porVendedor.entrySet().stream().max(Map.Entry.comparingByValue()).orElseThrow();
    IO.println("Melhor vendedor: " + melhor.getKey() + " (R$ " + melhor.getValue() + ")");
}

Optional<Venda> buscarPorProduto(String produto) {
    return VENDAS.stream().filter(v -> v.produto().equals(produto)).findFirst();
}

void optional() {
    IO.println("--- Optional: \"pode não ter\" sem null ---");
    IO.println("Monitor: " + buscarPorProduto("Monitor").map(Venda::vendedor).orElse("ninguém"));
    IO.println("Cadeira: " + buscarPorProduto("Cadeira").map(Venda::vendedor).orElse("ninguém"));
    buscarPorProduto("Teclado").ifPresent(v -> IO.println("Teclado vendido por " + v.vendedor()));
    try {
        buscarPorProduto("Cadeira").orElseThrow(() -> new NoSuchElementException("Produto não vendido"));
    } catch (NoSuchElementException e) {
        IO.println("orElseThrow: " + e.getMessage());
    }
}

void outros() {
    IO.println("--- Outros streams ---");
    IO.println("Quadrados de 1 a 5: " + IntStream.rangeClosed(1, 5).map(n -> n * n).boxed().toList());
    IO.println("Letras de 'banana' sem repetir: " + "banana".chars().distinct()
            .mapToObj(c -> String.valueOf((char) c)).collect(Collectors.joining()));
    // Gatherers (Java 24+): agrupar em "janelas" de tamanho fixo
    IO.println("Em grupos de 2: " + VENDAS.stream().map(Venda::produto).gather(Gatherers.windowFixed(2)).toList());
    // Streams são preguiçosos: nada roda até a operação final (toList, sum, forEach...)
    var passos = new ArrayList<String>();
    var resultado = Stream.of("a", "b", "c").peek(s -> passos.add("viu " + s)).filter(s -> !s.equals("b")).findFirst();
    IO.println("findFirst parou cedo: " + passos + " -> " + resultado.orElseThrow());
}
