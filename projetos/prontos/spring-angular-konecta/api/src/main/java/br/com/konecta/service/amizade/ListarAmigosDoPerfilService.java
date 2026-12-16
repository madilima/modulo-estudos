package br.com.konecta.service.amizade;

import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.UsuarioRepository;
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
public class ListarAmigosDoPerfilService {

    private final UsuarioRepository usuarioRepository;

    @Transactional(readOnly = true)
    public Page<UsuarioResumoResponse> listar(Long usuarioId, Pageable pageable) {
        if (!usuarioRepository.existsByIdAndRole(usuarioId, Role.USER)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, BuscarPerfilService.USUARIO_NAO_ENCONTRADO);
        }

        Pageable porNome = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(),
                Sort.by("nomeCompleto").and(Sort.by("id")));

        return usuarioRepository.buscarAmigos(usuarioId, StatusAmizade.ACEITA, "", porNome)
                .map(UsuarioMapper::toResumo);
    }
}
