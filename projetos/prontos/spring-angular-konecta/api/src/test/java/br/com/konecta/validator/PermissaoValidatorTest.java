package br.com.konecta.validator;

import br.com.konecta.domain.Usuario;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class PermissaoValidatorTest {

    private final PermissaoValidator tested = new PermissaoValidator();

    @Test
    void deveAceitarUsuarioComTodasAsPermissoes() {
        Usuario usuario = new Usuario();

        assertDoesNotThrow(() -> tested.validarPostar(usuario));
        assertDoesNotThrow(() -> tested.validarCurtir(usuario));
        assertDoesNotThrow(() -> tested.validarComentar(usuario));
        assertDoesNotThrow(() -> tested.validarSolicitarAmizade(usuario));
    }

    @Test
    void deveRecusarPostarSemPermissao() {
        Usuario usuario = new Usuario();
        usuario.setPermitePostar(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarPostar(usuario));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(PermissaoValidator.SEM_PERMISSAO_POSTAR, erro.getReason());
    }

    @Test
    void deveRecusarCurtirSemPermissao() {
        Usuario usuario = new Usuario();
        usuario.setPermiteCurtir(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarCurtir(usuario));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(PermissaoValidator.SEM_PERMISSAO_CURTIR, erro.getReason());
    }

    @Test
    void deveRecusarComentarSemPermissao() {
        Usuario usuario = new Usuario();
        usuario.setPermiteComentar(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarComentar(usuario));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(PermissaoValidator.SEM_PERMISSAO_COMENTAR, erro.getReason());
    }

    @Test
    void deveRecusarSolicitarAmizadeSemPermissao() {
        Usuario usuario = new Usuario();
        usuario.setPermiteSolicitarAmizade(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarSolicitarAmizade(usuario));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(PermissaoValidator.SEM_PERMISSAO_SOLICITAR, erro.getReason());
    }
}
