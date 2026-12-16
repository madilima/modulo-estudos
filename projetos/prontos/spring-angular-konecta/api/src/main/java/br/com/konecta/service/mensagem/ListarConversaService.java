package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.mapper.MensagemMapper;
import br.com.konecta.repository.MensagemRepository;
import br.com.konecta.repository.UsuarioRepository;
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
public class ListarConversaService {

    private final MensagemRepository mensagemRepository;
    private final UsuarioRepository usuarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    /** Histórico com uma pessoa na ordem de envio (id), mais recentes primeiro; o front inverte para mostrar. */
    @Transactional(readOnly = true)
    public Page<MensagemResponse> listar(Long amigoId, Pageable pageable) {
        if (!usuarioRepository.existsByIdAndRole(amigoId, Role.USER)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, BuscarPerfilService.USUARIO_NAO_ENCONTRADO);
        }

        Pageable maisRecentesPrimeiro = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "id"));

        return mensagemRepository.buscarConversa(usuarioAutenticadoService.getId(), amigoId, maisRecentesPrimeiro)
                .map(MensagemMapper::toResponse);
    }
}
