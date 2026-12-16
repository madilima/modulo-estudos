package br.com.konecta.service.admin;

import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import br.com.konecta.validator.ExclusaoUsuarioValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class ExcluirUsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final CurtidaRepository curtidaRepository;
    private final ComentarioRepository comentarioRepository;
    private final PostRepository postRepository;
    private final AmizadeRepository amizadeRepository;
    private final MembroComunidadeRepository membroComunidadeRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final ExclusaoUsuarioValidator exclusaoUsuarioValidator;

    @Transactional
    public void excluir(Long id) {
        exclusaoUsuarioValidator.validar(usuarioAutenticadoService.getId(), id);

        Usuario usuario = usuarioRepository.findByIdAndRole(id, Role.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        BuscarPerfilService.USUARIO_NAO_ENCONTRADO));

        curtidaRepository.deleteByUsuarioId(id);
        curtidaRepository.deleteByPostAutorId(id);
        comentarioRepository.deleteByAutorId(id);
        comentarioRepository.deleteByPostAutorId(id);
        postRepository.deleteByAutorId(id);
        amizadeRepository.deleteBySolicitanteIdOrDestinatarioId(id, id);
        membroComunidadeRepository.deleteByUsuarioId(id);
        usuarioRepository.delete(usuario);
    }
}
