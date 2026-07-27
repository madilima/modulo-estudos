import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class LateralTest {

    @Test
    void deveCalcularCorretamenteOPrecoDoLateralComMenosDeVinteEOitoAnos() {

        // RN14: 2% increase per accurate cross over the standard calculation (RN06).
        // Age <= 28: there is no RN15 discount.
        // With Indiferente appetite (0%): standard = 1000; with 10 crosses (+20%) = 1200.
        Lateral lateral = new Lateral("Lateral Jovem", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000), 10);

        BigDecimal valorEsperado = BigDecimal.valueOf(1200);
        BigDecimal valorCalculado = lateral.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    void deveCalcularCorretamenteOPrecoDoLateralComMaisDeVinteEOitoAnos() {

        // RN15: over the value already calculated with the RN14 increases, a
        // 30% discount applies, but only for athletes over 28 years old.
        // With Indiferente appetite (0%) and 10 crosses: 1000 -> 1200 -> 1200 - 30% = 840.
        Lateral lateral = new Lateral("Lateral Veterano", 30, null, 5, new Indiferente(), BigDecimal.valueOf(1000), 10);

        BigDecimal valorEsperado = BigDecimal.valueOf(840);
        BigDecimal valorCalculado = lateral.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    void deveCalcularCorretamenteOPrecoDoLateralComApetiteMercenario() {

        // RN03 (Mercenario = +80%) combined with RN14 (full-back, +2% per cross).
        // Age <= 28: no RN15 discount.
        // Standard: 1000 + 80% = 1800. With 5 crosses (+10%): 1800 + 10% = 1980.
        Lateral lateral = new Lateral("Lateral Mercenario", 24, null, 5, new Mercenario(), BigDecimal.valueOf(1000), 5);

        BigDecimal valorEsperado = BigDecimal.valueOf(1980);
        BigDecimal valorCalculado = lateral.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }
}