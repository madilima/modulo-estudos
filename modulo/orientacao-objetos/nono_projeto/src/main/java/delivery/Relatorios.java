package delivery;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Duration;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.TreeMap;
import java.util.stream.Collectors;

/** Relatórios do dia, todos feitos com Streams sobre a lista de pedidos. */
public final class Relatorios {

    public record PratoVendido(String nome, int quantidade) {
    }

    private Relatorios() {
    }

    private static List<Pedido> entregues(List<Pedido> pedidos) {
        return pedidos.stream().filter(p -> p.status() == StatusPedido.ENTREGUE).toList();
    }

    public static BigDecimal faturamento(List<Pedido> pedidos) {
        return entregues(pedidos).stream().map(Pedido::total).reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public static Optional<BigDecimal> ticketMedio(List<Pedido> pedidos) {
        var entregues = entregues(pedidos);
        if (entregues.isEmpty()) return Optional.empty();
        return Optional.of(faturamento(pedidos).divide(BigDecimal.valueOf(entregues.size()), 2, RoundingMode.HALF_EVEN));
    }

    public static Map<LocalDate, BigDecimal> faturamentoPorDia(List<Pedido> pedidos) {
        return entregues(pedidos).stream().collect(Collectors.groupingBy(
                p -> p.criadoEm().toLocalDate(), TreeMap::new,
                Collectors.reducing(BigDecimal.ZERO, Pedido::total, BigDecimal::add)));
    }

    public static Map<StatusPedido, Long> pedidosPorStatus(List<Pedido> pedidos) {
        return pedidos.stream().collect(Collectors.groupingBy(
                Pedido::status, () -> new EnumMap<>(StatusPedido.class), Collectors.counting()));
    }

    /** Os N pratos com mais porções vendidas (pedidos cancelados não contam). */
    public static List<PratoVendido> maisVendidos(List<Pedido> pedidos, int quantidade) {
        Map<String, Integer> porPrato = pedidos.stream()
                .filter(p -> p.status() != StatusPedido.CANCELADO)
                .flatMap(p -> p.itens().stream())   // cada pedido vira os seus itens
                .collect(Collectors.groupingBy(i -> i.prato().nome(), Collectors.summingInt(ItemPedido::quantidade)));
        return porPrato.entrySet().stream()
                .map(e -> new PratoVendido(e.getKey(), e.getValue()))
                .sorted(Comparator.comparingInt(PratoVendido::quantidade).reversed().thenComparing(PratoVendido::nome))
                .limit(quantidade)
                .toList();
    }

    public static Optional<Duration> tempoMedioDeEntrega(List<Pedido> pedidos) {
        var tempos = pedidos.stream().flatMap(p -> p.tempoDeEntrega().stream()).toList();
        if (tempos.isEmpty()) return Optional.empty();
        long segundos = (long) tempos.stream().mapToLong(Duration::toSeconds).average().orElseThrow();
        return Optional.of(Duration.ofSeconds(segundos));
    }

    /** Clientes com pelo menos N pedidos entregues, do que mais pediu para o que menos pediu. */
    public static List<String> clientesFieis(List<Pedido> pedidos, int minimo) {
        return entregues(pedidos).stream()
                .collect(Collectors.groupingBy(Pedido::cliente, Collectors.counting()))
                .entrySet().stream()
                .filter(e -> e.getValue() >= minimo)
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey()))
                .map(Map.Entry::getKey)
                .toList();
    }
}
