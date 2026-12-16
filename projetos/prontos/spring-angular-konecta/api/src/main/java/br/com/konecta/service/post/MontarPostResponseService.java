package br.com.konecta.service.post;

import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.mapper.ComentarioMapper;
import br.com.konecta.mapper.PostMapper;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.repository.CurtidaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MontarPostResponseService {

    private final CurtidaRepository curtidaRepository;
    private final ComentarioRepository comentarioRepository;

    public PostResponse montar(Post post, Long usuarioId) {
        long totalCurtidas = curtidaRepository.countByPostId(post.getId());
        boolean curtidoPorMim = curtidaRepository.existsByPostIdAndUsuarioId(post.getId(), usuarioId);

        List<ComentarioResponse> comentarios = comentarioRepository
                .findByPostIdOrderByDataComentarioAscIdAsc(post.getId())
                .stream()
                .map(ComentarioMapper::toResponse)
                .toList();

        return PostMapper.toResponse(post, totalCurtidas, curtidoPorMim, comentarios);
    }
}
