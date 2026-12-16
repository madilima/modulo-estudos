package br.com.konecta.service.auth;

import br.com.konecta.controller.request.LoginRequest;
import br.com.konecta.controller.response.LoginResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LoginService {

    static final String CREDENCIAIS_INVALIDAS = "E-mail ou senha inválidos";
    private static final long EXPIRA_EM_SEGUNDOS = 600L;

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder jwtEncoder;

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByEmailIgnoreCase(request.getEmail().trim())
                .filter(u -> passwordEncoder.matches(request.getSenha(), u.getSenha()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, CREDENCIAIS_INVALIDAS));

        Instant agora = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("konecta-api")
                .subject(usuario.getId().toString())
                .claim("email", usuario.getEmail())
                .claim("scope", List.of(usuario.getRole().name()))
                .issuedAt(agora)
                .expiresAt(agora.plusSeconds(EXPIRA_EM_SEGUNDOS))
                .build();

        String token = jwtEncoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();

        return new LoginResponse(token, EXPIRA_EM_SEGUNDOS, usuario.getRole().name());
    }
}
