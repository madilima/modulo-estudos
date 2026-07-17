import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class MeioCampoTest {

    @Test
    public void deveCalcularCorretamenteOPrecoDoMeioCampoComMenosDeTrintaAnos() {

        // Idade <= 30: nao ha desconto (RN11), o valor de compra deve ser
        // igual ao calculo padrao (RN06). Com apetite Indiferente (0%),
        // o valor de compra deve ser igual ao proprio preco.
        MeioCampo meioCampo = new MeioCampo("Jovem Meia", 25, null, 5, new Indiferente(), BigDecimal.valueOf(1000));

        BigDecimal valorEsperado = BigDecimal.valueOf(1000);
        BigDecimal valorCalculado = meioCampo.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void deveCalcularCorretamenteOPrecoDoMeioCampoComMaisDeTrintaAnos() {

        // Idade > 30: incide o desconto de 30% (RN11) sobre o calculo padrao (RN06).
        // Com apetite Indiferente (0%), o calculo padrao e igual ao preco (1000),
        // logo o valor esperado com desconto e 1000 - 30% = 700.
        MeioCampo meioCampo = new MeioCampo("Meia Veterano", 31, null, 5, new Indiferente(), BigDecimal.valueOf(1000));

        BigDecimal valorEsperado = BigDecimal.valueOf(700);
        BigDecimal valorCalculado = meioCampo.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void deveCalcularCorretamenteOPrecoDoMeioCampoComApetiteConservador() {

        // RN06 + RN03 (Conservador = +40%): o calculo padrao ja deve refletir
        // o percentual do apetite financeiro antes de qualquer desconto por idade.
        // Idade <= 30, entao nenhum desconto da RN11 e aplicado.
        MeioCampo meioCampo = new MeioCampo("Meia Conservador", 28, null, 5, new Conservador(), BigDecimal.valueOf(1000));

        BigDecimal valorEsperado = BigDecimal.valueOf(1400); // 1000 + 40%
        BigDecimal valorCalculado = meioCampo.calcularValorCompra();

        assertEquals(0, valorEsperado.compareTo(valorCalculado));
    }

    @Test
    public void naoDeveTerInteresseEmClubeComReputacaoMenosDeDoisPontosMenorQueASua() {

        // RN12: o meio-campista so tem interesse em mudar de clube quando a
        // reputacao historica do time ofertante e, no minimo, 2 pontos menor
        // que a sua. Aqui a diferenca e de apenas 1 ponto, entao nao ha interesse.
        MeioCampo meioCampo = new MeioCampo("Meia Cobicado", 27, null, 8, new Indiferente(), BigDecimal.valueOf(1000));
        Clube clube = new Clube("Time Quase Pior", 7, BigDecimal.valueOf(100000));

        assertFalse(meioCampo.possuiInteresse(clube));
    }

    @Test
    public void deveTerInteresseEmClubeComReputacaoAoMenosDoisPontosMenorQueASua() {

        // RN12: quando a diferenca de reputacao e de exatamente 2 pontos (ou mais),
        // o meio-campista passa a ter interesse em se transferir.
        MeioCampo meioCampo = new MeioCampo("Meia Cobicado", 27, null, 8, new Indiferente(), BigDecimal.valueOf(1000));
        Clube clube = new Clube("Time Bem Pior", 6, BigDecimal.valueOf(100000));

        assertTrue(meioCampo.possuiInteresse(clube));
    }
}