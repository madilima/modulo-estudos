package delivery;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.ZoneId;

/** Dados de teste reaproveitados pelas classes de teste. */
final class Fixtures {

    static final Prato FEIJOADA = new Prato("P1", "Feijoada", Categoria.PRATO_PRINCIPAL, new BigDecimal("50.00"));
    static final Prato MOQUECA = new Prato("P2", "Moqueca", Categoria.PRATO_PRINCIPAL, new BigDecimal("70.00"));
    static final Prato PUDIM = new Prato("S1", "Pudim", Categoria.SOBREMESA, new BigDecimal("15.00"));
    static final Prato SUCO = new Prato("B1", "Suco", Categoria.BEBIDA, new BigDecimal("10.00"));

    private Fixtures() {
    }

    static Cardapio cardapio() {
        return new Cardapio().adicionar(FEIJOADA).adicionar(MOQUECA).adicionar(PUDIM).adicionar(SUCO);
    }

    static RelogioAjustavel relogio() {
        return new RelogioAjustavel(Instant.parse("2026-10-17T15:00:00Z"), ZoneId.of("America/Sao_Paulo"));
    }
}
