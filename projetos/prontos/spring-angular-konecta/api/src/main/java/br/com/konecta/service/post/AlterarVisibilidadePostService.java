package br.com.konecta.service.post;

import br.com.konecta.controller.request.AlterarVisibilidadeRequest;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.AutorPostValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AlterarVisibilidadePostService {

    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final BuscarPostVisivelService buscarPostVisivelService;
    private final MontarPostResponseService montarPostResponseService;
    private final AutorPostValidator autorPostValidator;

    @Transactional
    public PostResponse alterar(Long postId, AlterarVisibilidadeRequest request) {
        Long usuarioId = usuarioAutenticadoService.getId();
        Post post = buscarPostVisivelService.buscar(postId, usuarioId);

        autorPostValidator.validar(post, usuarioId);

        post.setVisibilidade(request.getVisibilidade());

        return montarPostResponseService.montar(post, usuarioId);
    }
}
