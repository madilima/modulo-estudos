package br.com.konecta.service.auth;

import br.com.konecta.controller.request.LoginRequest;
import br.com.konecta.controller.response.LoginResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class LoginServiceTest {

    @InjectMocks
    private LoginService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtEncoder jwtEncoder;

    @Captor
    private ArgumentCaptor<JwtEncoderParameters> parametrosCaptor;

    @Test
    void deveGerarTokenComIdDoUsuarioNoSubject() {
        Usuario usuario = usuario();
        Jwt jwt = Jwt.withTokenValue("token-gerado").header("alg", "RS256").subject("7").build();
        when(usuarioRepository.findByEmailIgnoreCase("ana@konecta.com")).thenReturn(Optional.of(usuario));
        when(passwordEncoder.matches("123456", "senha-criptografada")).thenReturn(true);
        when(jwtEncoder.encode(any(JwtEncoderParameters.class))).thenReturn(jwt);

        LoginResponse response = tested.login(request(" ana@konecta.com ", "123456"));

        assertEquals("token-gerado", response.getAccessToken());
        assertEquals(600L, response.getExpiresIn());
        assertEquals("USER", response.getRole());

        verify(jwtEncoder).encode(parametrosCaptor.capture());
        JwtClaimsSet claims = parametrosCaptor.getValue().getClaims();
        assertEquals("7", claims.getSubject());
        assertEquals("ana@konecta.com", claims.getClaim("email"));
        assertEquals(List.of("USER"), claims.getClaim("scope"));
    }

    @Test
    void deveRetornar401QuandoSenhaErrada() {
        when(usuarioRepository.findByEmailIgnoreCase("ana@konecta.com")).thenReturn(Optional.of(usuario()));
        when(passwordEncoder.matches("errada", "senha-criptografada")).thenReturn(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.login(request("ana@konecta.com", "errada")));

        assertEquals(HttpStatus.UNAUTHORIZED, erro.getStatusCode());
        assertEquals(LoginService.CREDENCIAIS_INVALIDAS, erro.getReason());
        verify(jwtEncoder, never()).encode(any());
    }

    @Test
    void deveRetornar401QuandoEmailNaoCadastrado() {
        when(usuarioRepository.findByEmailIgnoreCase("ninguem@konecta.com")).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.login(request("ninguem@konecta.com", "123456")));

        assertEquals(HttpStatus.UNAUTHORIZED, erro.getStatusCode());
        verify(jwtEncoder, never()).encode(any());
    }

    private Usuario usuario() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setEmail("ana@konecta.com");
        usuario.setSenha("senha-criptografada");
        return usuario;
    }

    private LoginRequest request(String email, String senha) {
        LoginRequest request = new LoginRequest();
        request.setEmail(email);
        request.setSenha(senha);
        return request;
    }
}
