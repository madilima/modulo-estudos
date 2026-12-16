package br.com.konecta.service.auth;

import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UsuarioAutenticadoServiceTest {

    @InjectMocks
    private UsuarioAutenticadoService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @BeforeEach
    void autenticar() {
        Jwt jwt = Jwt.withTokenValue("token").header("alg", "RS256").subject("7").build();
        SecurityContextHolder.getContext().setAuthentication(new JwtAuthenticationToken(jwt));
    }

    @AfterEach
    void limparAutenticacao() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void deveRetornarIdDoSubjectDoToken() {
        assertEquals(7L, tested.getId());
    }

    @Test
    void deveBuscarUsuarioDoToken() {
        Usuario usuario = new Usuario();
        when(usuarioRepository.findById(7L)).thenReturn(Optional.of(usuario));

        assertSame(usuario, tested.get());
    }

    @Test
    void deveRetornar401QuandoUsuarioDoTokenNaoExiste() {
        when(usuarioRepository.findById(7L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.get());

        assertEquals(HttpStatus.UNAUTHORIZED, erro.getStatusCode());
    }
}
