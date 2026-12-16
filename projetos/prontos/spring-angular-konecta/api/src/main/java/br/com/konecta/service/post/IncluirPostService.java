package br.com.konecta.service.post;

import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.PostMapper;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class IncluirPostService {

    private final PostRepository postRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MontarPostResponseService montarPostResponseService;
    private final PermissaoValidator permissaoValidator;

    @Transactional
    public PostResponse incluir(IncluirPostRequest request) {
        Usuario autor = usuarioAutenticadoService.get();

        permissaoValidator.validarPostar(autor);

        Post post = PostMapper.toEntity(request);
        post.setAutor(autor);
        post.setDataPostagem(LocalDateTime.now());

        postRepository.save(post);

        return montarPostResponseService.montar(post, autor.getId());
    }
}
