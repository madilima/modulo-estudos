package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.amizade.VerificarAmizadeService;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class ListarPostsDoPerfilService {

    private final PostRepository postRepository;
    private final UsuarioRepository usuarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final VerificarAmizadeService verificarAmizadeService;
    private final MontarPostResponseService montarPostResponseService;

    @Transactional(readOnly = true)
    public Page<PostResponse> listar(Long autorId, Pageable pageable) {
        return listar(autorId, pageable, false);
    }

    @Transactional(readOnly = true)
    public Page<PostResponse> listarFotos(Long autorId, Pageable pageable) {
        return listar(autorId, pageable, true);
    }

    private Page<PostResponse> listar(Long autorId, Pageable pageable, boolean somenteFotos) {
        Long usuarioId = usuarioAutenticadoService.getId();

        if (!usuarioRepository.existsByIdAndRole(autorId, Role.USER)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, BuscarPerfilService.USUARIO_NAO_ENCONTRADO);
        }

        Pageable maisRecentesPrimeiro = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "dataPostagem").and(Sort.by(Sort.Direction.DESC, "id")));

        boolean podeVerPrivados = usuarioId.equals(autorId) || verificarAmizadeService.saoAmigos(usuarioId, autorId);

        Page<Post> posts;
        if (somenteFotos) {
            posts = podeVerPrivados
                    ? postRepository.findByAutorIdAndImagemIsNotNull(autorId, maisRecentesPrimeiro)
                    : postRepository.findByAutorIdAndVisibilidadeAndImagemIsNotNull(autorId, Visibilidade.PUBLICO,
                    maisRecentesPrimeiro);
        } else {
            posts = podeVerPrivados
                    ? postRepository.findByAutorId(autorId, maisRecentesPrimeiro)
                    : postRepository.findByAutorIdAndVisibilidade(autorId, Visibilidade.PUBLICO, maisRecentesPrimeiro);
        }

        return posts.map(post -> montarPostResponseService.montar(post, usuarioId));
    }
}
