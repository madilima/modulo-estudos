package br.com.konecta.service.post;

import br.com.konecta.controller.request.IncluirComentarioRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.domain.Comentario;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.ComentarioMapper;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ComentarPostService {

    private final ComentarioRepository comentarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final BuscarPostVisivelService buscarPostVisivelService;
    private final PermissaoValidator permissaoValidator;

    @Transactional
    public ComentarioResponse comentar(Long postId, IncluirComentarioRequest request) {
        Usuario autor = usuarioAutenticadoService.get();

        permissaoValidator.validarComentar(autor);

        Post post = buscarPostVisivelService.buscar(postId, autor.getId());

        Comentario comentario = ComentarioMapper.toEntity(request);
        comentario.setPost(post);
        comentario.setAutor(autor);
        comentario.setDataComentario(LocalDateTime.now());

        comentarioRepository.save(comentario);

        return ComentarioMapper.toResponse(comentario);
    }
}
