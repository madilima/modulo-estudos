package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.repository.ComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.mensagem.BuscarContatosService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ListarComunidadesService {

    private final ComunidadeRepository comunidadeRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MontarComunidadeResponseService montarComunidadeResponseService;

    @Transactional(readOnly = true)
    public Page<ComunidadeResponse> listar(String busca, Pageable pageable) {
        Long usuarioId = usuarioAutenticadoService.getId();

        Pageable porNome = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by("nome").and(Sort.by("id")));

        return comunidadeRepository.buscarPorNome(BuscarContatosService.textoDaBusca(busca), porNome)
                .map(comunidade -> montarComunidadeResponseService.montar(comunidade, usuarioId));
    }
}
