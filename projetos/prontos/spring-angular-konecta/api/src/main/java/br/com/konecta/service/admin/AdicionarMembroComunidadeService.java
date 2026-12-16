package br.com.konecta.service.admin;

import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import br.com.konecta.validator.MembroComunidadeValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AdicionarMembroComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final UsuarioRepository usuarioRepository;
    private final MembroComunidadeValidator membroComunidadeValidator;
    private final MembroComunidadeRepository membroComunidadeRepository;

    @Transactional
    public UsuarioResumoResponse adicionar(Long comunidadeId, Long usuarioId) {
        Comunidade comunidade = buscarComunidadeService.buscar(comunidadeId);
        Usuario usuario = usuarioRepository.findByIdAndRole(usuarioId, Role.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        BuscarPerfilService.USUARIO_NAO_ENCONTRADO));

        membroComunidadeValidator.validarUsuarioNaoMembro(comunidadeId, usuarioId);

        MembroComunidade membro = new MembroComunidade();
        membro.setComunidade(comunidade);
        membro.setUsuario(usuario);
        membro.setDataEntrada(LocalDateTime.now());
        membroComunidadeRepository.save(membro);

        return UsuarioMapper.toResumo(usuario);
    }
}
