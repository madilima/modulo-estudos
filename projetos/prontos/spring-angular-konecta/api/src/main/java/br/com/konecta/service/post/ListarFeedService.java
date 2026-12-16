package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.mapper.PostMapper;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ListarFeedService {

    private final PostRepository postRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MontarPostResponseService montarPostResponseService;

    @Transactional(readOnly = true)
    public Page<PostResponse> listar(String tag, Pageable pageable) {
        Long usuarioId = usuarioAutenticadoService.getId();

        Pageable maisRecentesPrimeiro = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "dataPostagem").and(Sort.by(Sort.Direction.DESC, "id")));

        String tagNormalizada = tag == null ? "" : PostMapper.normalizarTag(tag);
        Page<Post> posts = tagNormalizada.isEmpty()
                ? postRepository.buscarFeed(usuarioId, StatusAmizade.ACEITA, maisRecentesPrimeiro)
                : postRepository.buscarFeedPorTag(usuarioId, StatusAmizade.ACEITA, tagNormalizada,
                        maisRecentesPrimeiro);

        return posts.map(post -> montarPostResponseService.montar(post, usuarioId));
    }
}
