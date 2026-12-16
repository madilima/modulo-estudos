package br.com.konecta.service.post;

import br.com.konecta.domain.Post;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.AutorPostValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ExcluirPostService {

    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final BuscarPostVisivelService buscarPostVisivelService;
    private final AutorPostValidator autorPostValidator;
    private final PostRepository postRepository;

    @Transactional
    public void excluir(Long postId) {
        Long usuarioId = usuarioAutenticadoService.getId();
        Post post = buscarPostVisivelService.buscar(postId, usuarioId);

        autorPostValidator.validar(post, usuarioId);

        postRepository.delete(post);
    }
}
