package br.com.konecta.validator;

import br.com.konecta.domain.Post;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
public class AutorPostValidator {

    static final String APENAS_AUTOR = "Apenas o autor pode alterar a visibilidade do post";

    public void validar(Post post, Long usuarioId) {
        if (!post.getAutor().getId().equals(usuarioId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, APENAS_AUTOR);
        }
    }
}
