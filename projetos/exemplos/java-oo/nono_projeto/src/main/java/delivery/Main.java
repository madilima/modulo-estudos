package delivery;

import java.math.BigDecimal;
import java.text.NumberFormat;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Simula um dia do restaurante: 40 clientes pedem AO MESMO TEMPO (uma virtual thread para cada),
 * alguns ficam sem estoque, a cozinha prepara, os entregadores entregam e no fim sai o relatório.
 * Os 40 pedidos são sempre os mesmos (Random com semente fixa), mas QUAIS são aceitos pode mudar
 * de uma execução para outra: depende da ordem em que as threads chegam ao estoque.
 */
public class Main {

    private static final NumberFormat REAIS = NumberFormat.getCurrencyInstance(Locale.of("pt", "BR"));

    public static void main(String[] args) throws InterruptedException {
        var fuso = ZoneId.of("America/Sao_Paulo");
        var relogio = new RelogioAjustavel(LocalDateTime.of(2026, 10, 17, 11, 0).atZone(fuso).toInstant(), fuso);

        var cardapio = new Cardapio()
                .adicionar(new Prato("E1", "Bolinho de aipim", Categoria.ENTRADA, new BigDecimal("24.90")))
                .adicionar(new Prato("P1", "Feijoada", Categoria.PRATO_PRINCIPAL, new BigDecimal("54.90")))
                .adicionar(new Prato("P2", "Moqueca", Categoria.PRATO_PRINCIPAL, new BigDecimal("69.90")))
                .adicionar(new Prato("P3", "Escondidinho", Categoria.PRATO_PRINCIPAL, new BigDecimal("42.00")))
                .adicionar(new Prato("S1", "Pudim", Categoria.SOBREMESA, new BigDecimal("14.50")))
                .adicionar(new Prato("B1", "Suco de caju", Categoria.BEBIDA, new BigDecimal("9.90")));

        var estoque = new Estoque();
        Map.of("E1", 30, "P1", 12, "P2", 8, "P3", 20, "S1", 25, "B1", 60).forEach(estoque::definir);

        var restaurante = new Restaurante(cardapio, estoque, new RepositorioEmMemoria(),
                CalculadoraFrete.porDistancia(new BigDecimal("5.00"), new BigDecimal("1.20"), 2.0), relogio)
                .cadastrarCupom(new Cupom.Percentual("BEMVINDO10", 10, new BigDecimal("50")))
                .cadastrarCupom(new Cupom.ValorFixo("MENOS15", new BigDecimal("15"), new BigDecimal("80")))
                .cadastrarCupom(new Cupom.FreteGratis("FRETEZERO", new BigDecimal("60")));

        imprimirCardapio(cardapio);

        // ---------- 1. Os pedidos chegam ao mesmo tempo ----------
        var aleatorio = new Random(42);
        var codigos = List.of("E1", "P1", "P2", "P3", "S1", "B1");
        var cuponsPossiveis = new String[]{null, null, "BEMVINDO10", "MENOS15", "FRETEZERO"};
        var pedidosParaFazer = new ArrayList<Runnable>();
        var recusados = Collections.synchronizedList(new ArrayList<String>());
        var aceitos = new AtomicInteger();

        for (int i = 1; i <= 40; i++) {
            String cliente = "Cliente " + (1 + aleatorio.nextInt(15));
            double distancia = Math.round(aleatorio.nextDouble() * 80) / 10.0;   // 0 a 8 km
            var itens = new LinkedHashMap<String, Integer>();
            int quantosPratos = 1 + aleatorio.nextInt(3);
            for (int j = 0; j < quantosPratos; j++) {
                itens.merge(codigos.get(aleatorio.nextInt(codigos.size())), 1 + aleatorio.nextInt(2), Integer::sum);
            }
            String cupom = cuponsPossiveis[aleatorio.nextInt(cuponsPossiveis.length)];
            pedidosParaFazer.add(() -> {
                try {
                    restaurante.fazerPedido(cliente, distancia, itens, cupom);
                    aceitos.incrementAndGet();
                } catch (PedidoException e) {
                    recusados.add(e.getMessage());
                }
            });
        }

        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            pedidosParaFazer.forEach(executor::submit);
        }   // fechar o executor espera todos os pedidos terminarem

        System.out.println("\n=== Pedidos ===");
        System.out.println("Aceitos: " + aceitos.get() + " | recusados: " + recusados.size());
        recusados.stream().map(m -> m.replaceAll("disponível \\d+", "disponível acabou")).distinct().sorted()
                .forEach(m -> System.out.println("  recusa: " + m));

        // ---------- 2. Cozinha e entregas (o relógio simulado anda) ----------
        var pedidos = restaurante.pedidos();
        for (Pedido pedido : pedidos) {
            relogio.avancar(Duration.ofMinutes(1));
            restaurante.mudarStatus(pedido.id(), StatusPedido.EM_PREPARO);
        }
        for (int i = 0; i < pedidos.size(); i++) {
            Pedido pedido = pedidos.get(i);
            if (i % 9 == 4) {   // de vez em quando, um cliente desiste
                restaurante.cancelar(pedido.id());
                continue;
            }
            relogio.avancar(Duration.ofMinutes(1));
            restaurante.mudarStatus(pedido.id(), StatusPedido.SAIU_PARA_ENTREGA);
            if (i % 7 != 6) {   // e alguns ainda estão a caminho quando o dia "acaba"
                relogio.avancar(Duration.ofMinutes(1));
                restaurante.mudarStatus(pedido.id(), StatusPedido.ENTREGUE);
            }
        }

        // ---------- 3. Relatório ----------
        var todos = restaurante.pedidos();
        System.out.println("\n=== Relatório do dia ===");
        System.out.println("Por status: " + Relatorios.pedidosPorStatus(todos));
        System.out.println("Faturamento (entregues): " + REAIS.format(Relatorios.faturamento(todos)));
        Relatorios.ticketMedio(todos).ifPresent(t -> System.out.println("Ticket médio: " + REAIS.format(t)));
        Relatorios.tempoMedioDeEntrega(todos).ifPresent(t ->
                System.out.println("Tempo médio até a entrega: " + t.toHours() + "h" + "%02d".formatted(t.toMinutesPart()) + "min"));
        System.out.println("Mais vendidos:");
        Relatorios.maisVendidos(todos, 3).forEach(p -> System.out.println("  " + p.quantidade() + "x " + p.nome()));
        System.out.println("Clientes com 2+ pedidos entregues: " + Relatorios.clientesFieis(todos, 2));
        System.out.println("Estoque que sobrou de Moqueca: " + estoque.disponivel("P2")
                + " | de Feijoada: " + estoque.disponivel("P1"));

        var exemplo = todos.stream().filter(p -> p.cupom().isPresent() && p.status() == StatusPedido.ENTREGUE)
                .findFirst().orElseThrow();
        System.out.println("\nExemplo: " + exemplo);
        exemplo.itens().forEach(i -> System.out.println("  " + i.quantidade() + "x " + i.prato().nome()
                + " = " + REAIS.format(i.subtotal())));
        System.out.println("  subtotal " + REAIS.format(exemplo.subtotal()) + " - desconto " + REAIS.format(exemplo.desconto())
                + " (" + exemplo.cupom().orElseThrow().codigo() + ") + frete " + REAIS.format(exemplo.frete())
                + " = " + REAIS.format(exemplo.total()));
        exemplo.historico().forEach(m -> System.out.println("  " + m.quando().toLocalTime() + " " + m.status()));
    }

    private static void imprimirCardapio(Cardapio cardapio) {
        System.out.println("=== Cardápio ===");
        cardapio.porCategoria().forEach((categoria, pratos) -> {
            System.out.println(categoria.titulo());
            pratos.forEach(p -> System.out.println("  " + p.codigo() + "  " + p.nome() + "  " + REAIS.format(p.preco())));
        });
    }
}
