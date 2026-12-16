package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.MembroComunidadeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ListarMembrosComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final MembroComunidadeRepository membroComunidadeRepository;

    @Transactional(readOnly = true)
    public Page<UsuarioResumoResponse> listar(Long comunidadeId, Pageable pageable) {
        buscarComunidadeService.buscar(comunidadeId);

        Pageable porNome = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by("usuario.nomeCompleto").and(Sort.by("id")));

        return membroComunidadeRepository.findByComunidadeId(comunidadeId, porNome)
                .map(membro -> UsuarioMapper.toResumo(membro.getUsuario()));
    }
}
