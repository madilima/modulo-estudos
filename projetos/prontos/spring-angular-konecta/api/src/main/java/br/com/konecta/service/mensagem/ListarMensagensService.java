package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.mapper.MensagemMapper;
import br.com.konecta.repository.MensagemRepository;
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
public class ListarMensagensService {

    private final MensagemRepository mensagemRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    /** Mensagens enviadas e recebidas pelo usuário logado, mais recentes primeiro. */
    @Transactional(readOnly = true)
    public Page<MensagemResponse> listar(Pageable pageable) {
        Pageable maisRecentesPrimeiro = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "dataEnvio").and(Sort.by(Sort.Direction.DESC, "id")));

        return mensagemRepository.buscarDoUsuario(usuarioAutenticadoService.getId(), maisRecentesPrimeiro)
                .map(MensagemMapper::toResponse);
    }
}
