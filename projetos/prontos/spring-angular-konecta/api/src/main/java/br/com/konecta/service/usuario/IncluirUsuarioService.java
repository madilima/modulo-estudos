package br.com.konecta.service.usuario;

import br.com.konecta.controller.request.IncluirUsuarioRequest;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.validator.EmailUnicoValidator;
import br.com.konecta.validator.SenhaValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class IncluirUsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailUnicoValidator emailUnicoValidator;
    private final SenhaValidator senhaValidator;

    @Transactional
    public UsuarioResponse incluir(IncluirUsuarioRequest request) {
        emailUnicoValidator.validar(UsuarioMapper.normalizarEmail(request.getEmail()));
        senhaValidator.validar(request.getSenha());

        Usuario usuario = UsuarioMapper.toEntity(request);
        usuario.setSenha(passwordEncoder.encode(request.getSenha()));

        usuarioRepository.save(usuario);

        return UsuarioMapper.toResponse(usuario);
    }
}
