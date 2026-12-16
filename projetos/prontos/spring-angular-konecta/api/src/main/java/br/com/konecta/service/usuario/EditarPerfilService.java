package br.com.konecta.service.usuario;

import br.com.konecta.controller.request.EditarPerfilRequest;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class EditarPerfilService {

    private final UsuarioRepository usuarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional
    public UsuarioResponse editar(EditarPerfilRequest request) {
        Usuario usuario = usuarioAutenticadoService.get();

        UsuarioMapper.atualizarPerfil(usuario, request);
        usuarioRepository.save(usuario);

        return UsuarioMapper.toResponse(usuario);
    }
}
