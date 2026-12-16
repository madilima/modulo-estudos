package br.com.konecta.validator;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class SenhaValidatorTest {

    private final SenhaValidator tested = new SenhaValidator();

    @Test
    void deveAceitarSenhaDeAte72Bytes() {
        assertDoesNotThrow(() -> tested.validar("a".repeat(72)));
    }

    @Test
    void deveRecusarSenhaComMaisDe72Bytes() {
        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validar("a".repeat(73)));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        assertEquals(SenhaValidator.SENHA_MUITO_LONGA, erro.getReason());
    }

    @Test
    void deveContarBytesDeLetrasAcentuadas() {
        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validar("é".repeat(40)));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
    }
}
