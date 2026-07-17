import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class LateralTest {

    @Test
    public void deveCalcularCorretamenteOPrecoDoLateralComMenosDeVinteEOitoAnos() {

        // RN14: acrescimo de 2% por cruzamento certeiro sobre o calculo padrao (RN06).
        // Idade <= 28: nao ha desconto da RN15.
        // Com apetite Indiferente (0%): padrao = 1000; com 10 cruzamentos (+20%) = 1200.
        Lateral lateral = new Lateral("Lateral Jovem", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000), 10);

        BigDecimal valorEsperado = BigDecimal.valueOf(1200);
        BigDecimal valorCalculado = lateral.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void deveCalcularCorretamenteOPrecoDoLateralComMaisDeVinteEOitoAnos() {

        // RN15: sobre o valor ja calculado com os acrescimos da RN14, incide
        // um desconto de 30%, mas apenas para atletas com mais de 28 anos.
        // Com apetite Indiferente (0%) e 10 cruzamentos: 1000 -> 1200 -> 1200 - 30% = 840.
        Lateral lateral = new Lateral("Lateral Veterano", 30, null, 5, new Indiferente(), BigDecimal.valueOf(1000), 10);

        BigDecimal valorEsperado = BigDecimal.valueOf(840);
        BigDecimal valorCalculado = lateral.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void deveCalcularCorretamenteOPrecoDoLateralComApetiteMercenario() {

        // RN03 (Mercenario = +80%) combinado com RN14 (lateral, +2% por cruzamento).
        // Idade <= 28: sem desconto da RN15.
        // Padrao: 1000 + 80% = 1800. Com 5 cruzamentos (+10%): 1800 + 10% = 1980.
        Lateral lateral = new Lateral("Lateral Mercenario", 24, null, 5, new Mercenario(), BigDecimal.valueOf(1000), 5);

        BigDecimal valorEsperado = BigDecimal.valueOf(1980);
        BigDecimal valorCalculado = lateral.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }
}