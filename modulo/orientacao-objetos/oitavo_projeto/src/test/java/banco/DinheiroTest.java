package banco;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class DinheiroTest {

    @ParameterizedTest(name = "\"{0}\" vira {1}")
    @CsvSource(delimiter = '|', value = {
            "1234,56    | 1234.56",
            "1.234,56   | 1234.56",
            "R$ 10      | 10.00",
            "99.9       | 99.90",
            "0,005      | 0.00",   // arredondamento do banqueiro: 0,005 vai para o par mais próximo
            "0,015      | 0.02",
    })
    void entendeOsFormatosComuns(String texto, BigDecimal esperado) {
        assertEquals(esperado, Dinheiro.de(texto));
    }

    @Test
    void recusaTextoQueNaoEhNumero() {
        assertThrows(ValorInvalidoException.class, () -> Dinheiro.de("dez reais"));
    }

    @Test
    void formataEmReais() {
        assertEquals("R$ 1.234,50", Dinheiro.formatar(new BigDecimal("1234.5")));
    }
}
