package br.com.konecta.service.admin;

import br.com.konecta.domain.Post;
import br.com.konecta.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

/** O admin pode excluir o post de qualquer pessoa (as curtidas e comentários saem pelo ON DELETE CASCADE). */
@Service
@RequiredArgsConstructor
public class ExcluirPostAdminService {

    static final String POST_NAO_ENCONTRADO = "Post não encontrado";

    private final PostRepository postRepository;

    @Transactional
    public void excluir(Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, POST_NAO_ENCONTRADO));

        postRepository.delete(post);
    }
}
