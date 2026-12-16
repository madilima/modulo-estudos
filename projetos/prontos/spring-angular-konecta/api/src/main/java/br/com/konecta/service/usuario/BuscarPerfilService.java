package br.com.konecta.service.usuario;

import br.com.konecta.controller.response.PerfilResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.amizade.VerificarAmizadeService;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class BuscarPerfilService {

    public static final String USUARIO_NAO_ENCONTRADO = "Usuário não encontrado";

    private final UsuarioRepository usuarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final VerificarAmizadeService verificarAmizadeService;

    @Transactional(readOnly = true)
    public PerfilResponse buscar(Long id) {
        Long usuarioId = usuarioAutenticadoService.getId();

        Usuario usuario = usuarioRepository.findByIdAndRole(id, Role.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, USUARIO_NAO_ENCONTRADO));

        return UsuarioMapper.toPerfil(usuario, verificarAmizadeService.saoAmigos(usuarioId, id));
    }
}
