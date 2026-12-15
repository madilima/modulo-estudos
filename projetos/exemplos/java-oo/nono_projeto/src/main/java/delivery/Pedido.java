package delivery;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * Um pedido. Os itens, o cupom e o frete são definidos na criação; depois disso
 * só o status muda, e cada mudança fica registrada no histórico.
 */
public class Pedido {

    private final long id;
    private final String cliente;
    private final List<ItemPedido> itens;
    private final Cupom cupom;              // pode ser null; para fora, Optional
    private final BigDecimal freteBase;
    private final List<MudancaStatus> historico = new ArrayList<>();

    public Pedido(long id, String cliente, List<ItemPedido> itens, Cupom cupom, BigDecimal freteBase,
                  LocalDateTime criadoEm) {
        if (itens == null || itens.isEmpty()) throw new PedidoException("O pedido precisa de pelo menos um item");
        this.id = id;
        this.cliente = cliente;
        this.itens = List.copyOf(itens);    // cópia imutável: ninguém altera os itens por fora
        this.cupom = cupom;
        this.freteBase = freteBase;
        historico.add(new MudancaStatus(StatusPedido.RECEBIDO, criadoEm));
    }

    // ---------- Valores ----------

    public BigDecimal subtotal() {
        return itens.stream().map(ItemPedido::subtotal).reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_EVEN);
    }

    public BigDecimal desconto() {
        if (cupom == null || subtotal().compareTo(cupom.pedidoMinimo()) < 0) return BigDecimal.ZERO.setScale(2);
        // switch com padrões sobre um tipo sealed: cada tipo de cupom calcula do seu jeito
        BigDecimal desconto = switch (cupom) {
            case Cupom.Percentual p -> subtotal().multiply(BigDecimal.valueOf(p.percentual()))
                    .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_EVEN);
            case Cupom.ValorFixo v -> v.valor().min(subtotal());   // o desconto nunca passa do subtotal
            case Cupom.FreteGratis _ -> BigDecimal.ZERO;            // o benefício está no frete
        };
        return desconto.setScale(2, RoundingMode.HALF_EVEN);
    }

    public BigDecimal frete() {
        boolean freteGratis = cupom instanceof Cupom.FreteGratis f && subtotal().compareTo(f.pedidoMinimo()) >= 0;
        return freteGratis ? BigDecimal.ZERO.setScale(2) : freteBase;
    }

    public BigDecimal total() {
        return subtotal().subtract(desconto()).add(frete());
    }

    // ---------- Status ----------

    public StatusPedido status() {
        return historico.getLast().status();
    }

    /** synchronized: duas threads não podem mudar o status do mesmo pedido ao mesmo tempo. */
    public synchronized void mudarStatus(StatusPedido novo, LocalDateTime quando) {
        if (!status().podeIrPara(novo)) throw new PedidoException.TransicaoInvalida(id, status(), novo);
        historico.add(new MudancaStatus(novo, quando));
    }

    public LocalDateTime criadoEm() {
        return historico.getFirst().quando();
    }

    /** Quanto tempo levou da criação até a entrega (vazio se ainda não foi entregue). */
    public Optional<Duration> tempoDeEntrega() {
        return historico.stream()
                .filter(m -> m.status() == StatusPedido.ENTREGUE)
                .findFirst()
                .map(entrega -> Duration.between(criadoEm(), entrega.quando()));
    }

    // ---------- Consultas ----------

    public long id() {
        return id;
    }

    public String cliente() {
        return cliente;
    }

    public List<ItemPedido> itens() {
        return itens;
    }

    public Optional<Cupom> cupom() {
        return Optional.ofNullable(cupom);
    }

    public List<MudancaStatus> historico() {
        return List.copyOf(historico);
    }

    @Override
    public String toString() {
        return "Pedido #" + id + " de " + cliente + " (" + status() + "): R$ " + total();
    }
}
