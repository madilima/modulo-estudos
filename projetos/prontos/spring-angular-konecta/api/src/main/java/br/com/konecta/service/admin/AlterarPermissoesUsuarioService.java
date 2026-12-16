package br.com.konecta.service.admin;

import br.com.konecta.controller.request.AlterarPermissoesRequest;
import br.com.konecta.controller.response.UsuarioAdminResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.usuario.BuscarPerfilService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AlterarPermissoesUsuarioService {

    private final UsuarioRepository usuarioRepository;

    @Transactional
    public UsuarioAdminResponse alterar(Long id, AlterarPermissoesRequest request) {
        Usuario usuario = usuarioRepository.findByIdAndRole(id, Role.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        BuscarPerfilService.USUARIO_NAO_ENCONTRADO));

        UsuarioMapper.atualizarPermissoes(usuario, request);
        usuarioRepository.save(usuario);

        return UsuarioMapper.toAdminResponse(usuario);
    }
}
