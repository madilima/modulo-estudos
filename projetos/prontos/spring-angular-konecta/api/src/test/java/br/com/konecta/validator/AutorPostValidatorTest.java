package br.com.konecta.validator;

import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class AutorPostValidatorTest {

    private final AutorPostValidator tested = new AutorPostValidator();

    @Test
    void deveAceitarOAutorDoPost() {
        assertDoesNotThrow(() -> tested.validar(post(1L), 1L));
    }

    @Test
    void deveRecusarQuemNaoEOAutor() {
        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validar(post(1L), 2L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(AutorPostValidator.APENAS_AUTOR, erro.getReason());
    }

    private Post post(Long autorId) {
        Usuario autor = new Usuario();
        autor.setId(autorId);
        Post post = new Post();
        post.setAutor(autor);
        return post;
    }
}
