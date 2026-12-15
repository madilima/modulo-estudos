package banco;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class CpfTest {

    @Test
    void aceitaComOuSemPontuacaoEFormata() {
        assertEquals("123.456.789-09", new Cpf("12345678909").formatado());
        assertEquals(new Cpf("12345678909"), new Cpf("123.456.789-09"));   // record: equals pelo conteúdo
    }

    // Um teste, vários casos: roda uma vez para cada valor
    @ParameterizedTest
    @ValueSource(strings = {"123.456.789-00", "111.111.111-11", "1234567890", "abc", ""})
    void recusaCpfInvalido(String cpf) {
        assertThrows(ValorInvalidoException.class, () -> new Cpf(cpf));
    }
}
