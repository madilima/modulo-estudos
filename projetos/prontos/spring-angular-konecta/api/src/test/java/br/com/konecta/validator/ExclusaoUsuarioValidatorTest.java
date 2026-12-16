package br.com.konecta.validator;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ExclusaoUsuarioValidatorTest {

    private final ExclusaoUsuarioValidator tested = new ExclusaoUsuarioValidator();

    @Test
    void deveAceitarExcluirOutroUsuario() {
        assertDoesNotThrow(() -> tested.validar(1L, 2L));
    }

    @Test
    void deveRecusarExcluirAPropriaConta() {
        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validar(1L, 1L));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        assertEquals(ExclusaoUsuarioValidator.PROPRIA_CONTA, erro.getReason());
    }
}
