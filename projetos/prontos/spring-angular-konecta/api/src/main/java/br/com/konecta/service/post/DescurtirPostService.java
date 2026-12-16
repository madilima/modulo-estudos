package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DescurtirPostService {

    private final CurtidaRepository curtidaRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final BuscarPostVisivelService buscarPostVisivelService;
    private final MontarPostResponseService montarPostResponseService;
    private final PermissaoValidator permissaoValidator;

    @Transactional
    public PostResponse descurtir(Long postId) {
        Usuario usuario = usuarioAutenticadoService.get();

        permissaoValidator.validarCurtir(usuario);

        Long usuarioId = usuario.getId();
        Post post = buscarPostVisivelService.buscar(postId, usuarioId);

        curtidaRepository.deleteByPostIdAndUsuarioId(postId, usuarioId);

        return montarPostResponseService.montar(post, usuarioId);
    }
}
