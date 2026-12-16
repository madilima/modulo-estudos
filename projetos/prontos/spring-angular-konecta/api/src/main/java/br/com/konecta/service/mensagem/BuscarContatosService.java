package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.UsuarioRepository;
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
public class BuscarContatosService {

    private final UsuarioRepository usuarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional(readOnly = true)
    public Page<ContatoResponse> buscar(String busca, Pageable pageable) {
        Long usuarioId = usuarioAutenticadoService.getId();

        Pageable porNome = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by("nomeCompleto").and(Sort.by("id")));

        return usuarioRepository.buscarPorNomeOuEmail(usuarioId, Role.USER, textoDaBusca(busca), porNome)
                .map(UsuarioMapper::toContato);
    }

    public static String textoDaBusca(String busca) {
        return busca == null ? "" : busca.trim();
    }
}
