package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.post.MontarPostResponseService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ListarPostsComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final PostRepository postRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MontarPostResponseService montarPostResponseService;

    @Transactional(readOnly = true)
    public Page<PostResponse> listar(Long comunidadeId, Pageable pageable) {
        buscarComunidadeService.buscar(comunidadeId);
        Long usuarioId = usuarioAutenticadoService.getId();

        Pageable maisRecentesPrimeiro = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "dataPostagem").and(Sort.by(Sort.Direction.DESC, "id")));

        return postRepository.findByComunidadeId(comunidadeId, maisRecentesPrimeiro)
                .map(post -> montarPostResponseService.montar(post, usuarioId));
    }
}
