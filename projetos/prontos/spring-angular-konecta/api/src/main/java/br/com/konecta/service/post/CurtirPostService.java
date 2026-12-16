package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Curtida;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class CurtirPostService {

    private final CurtidaRepository curtidaRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final BuscarPostVisivelService buscarPostVisivelService;
    private final MontarPostResponseService montarPostResponseService;
    private final PermissaoValidator permissaoValidator;

    @Transactional
    public PostResponse curtir(Long postId) {
        Usuario usuario = usuarioAutenticadoService.get();

        permissaoValidator.validarCurtir(usuario);

        Post post = buscarPostVisivelService.buscar(postId, usuario.getId());

        if (!curtidaRepository.existsByPostIdAndUsuarioId(postId, usuario.getId())) {
            Curtida curtida = new Curtida();
            curtida.setPost(post);
            curtida.setUsuario(usuario);
            curtida.setDataCurtida(LocalDateTime.now());
            curtidaRepository.save(curtida);
        }

        return montarPostResponseService.montar(post, usuario.getId());
    }
}
