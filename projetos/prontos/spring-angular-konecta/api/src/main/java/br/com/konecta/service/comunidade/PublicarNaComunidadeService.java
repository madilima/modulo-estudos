package br.com.konecta.service.comunidade;

import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.mapper.PostMapper;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.post.MontarPostResponseService;
import br.com.konecta.validator.MembroComunidadeValidator;
import br.com.konecta.validator.PermissaoValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PublicarNaComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final PermissaoValidator permissaoValidator;
    private final MembroComunidadeValidator membroComunidadeValidator;
    private final PostRepository postRepository;
    private final MontarPostResponseService montarPostResponseService;

    @Transactional
    public PostResponse publicar(Long comunidadeId, IncluirPostRequest request) {
        Comunidade comunidade = buscarComunidadeService.buscar(comunidadeId);
        Usuario autor = usuarioAutenticadoService.get();

        permissaoValidator.validarPostar(autor);
        membroComunidadeValidator.validarMembro(comunidadeId, autor.getId());

        Post post = PostMapper.toEntity(request);
        post.setAutor(autor);
        post.setComunidade(comunidade);
        // Posts de comunidade são sempre públicos: quem abre a comunidade vê tudo.
        post.setVisibilidade(Visibilidade.PUBLICO);
        post.setDataPostagem(LocalDateTime.now());

        postRepository.save(post);

        return montarPostResponseService.montar(post, autor.getId());
    }
}
