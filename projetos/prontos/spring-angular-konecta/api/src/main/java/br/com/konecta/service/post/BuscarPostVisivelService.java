package br.com.konecta.service.post;

import br.com.konecta.domain.Post;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class BuscarPostVisivelService {

    static final String POST_NAO_ENCONTRADO = "Post não encontrado";

    private final PostRepository postRepository;
    private final AmizadeRepository amizadeRepository;

    public Post buscar(Long postId, Long usuarioId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, POST_NAO_ENCONTRADO));

        Long autorId = post.getAutor().getId();
        boolean visivel = autorId.equals(usuarioId)
                || post.getVisibilidade() == Visibilidade.PUBLICO
                || saoAmigos(usuarioId, autorId);

        if (!visivel) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, POST_NAO_ENCONTRADO);
        }
        return post;
    }

    private boolean saoAmigos(Long usuarioId, Long outroId) {
        return amizadeRepository.existsBySolicitanteIdAndDestinatarioIdAndStatus(usuarioId, outroId, StatusAmizade.ACEITA)
                || amizadeRepository.existsBySolicitanteIdAndDestinatarioIdAndStatus(outroId, usuarioId, StatusAmizade.ACEITA);
    }
}
