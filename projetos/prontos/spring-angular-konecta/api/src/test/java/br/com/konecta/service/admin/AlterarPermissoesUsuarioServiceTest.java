package br.com.konecta.service.admin;

import br.com.konecta.controller.request.AlterarPermissoesRequest;
import br.com.konecta.controller.response.UsuarioAdminResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AlterarPermissoesUsuarioServiceTest {

    @InjectMocks
    private AlterarPermissoesUsuarioService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Test
    void deveAlterarPermissoesDoUsuario() {
        Usuario usuario = new Usuario();
        usuario.setId(2L);
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(usuario));

        UsuarioAdminResponse response = tested.alterar(2L, request(false, true, false, true));

        verify(usuarioRepository).save(usuario);
        assertFalse(usuario.isPermitePostar());
        assertTrue(usuario.isPermiteCurtir());
        assertFalse(usuario.isPermiteComentar());
        assertTrue(usuario.isPermiteSolicitarAmizade());
        assertFalse(response.isPermitePostar());
        assertFalse(response.isPermiteComentar());
    }

    @Test
    void deveRetornarNaoEncontradoParaAdminOuInexistente() {
        when(usuarioRepository.findByIdAndRole(1L, Role.USER)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.alterar(1L, request(true, true, true, true)));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(usuarioRepository, never()).save(any());
    }

    private AlterarPermissoesRequest request(boolean postar, boolean curtir, boolean comentar, boolean solicitar) {
        AlterarPermissoesRequest request = new AlterarPermissoesRequest();
        request.setPermitePostar(postar);
        request.setPermiteCurtir(curtir);
        request.setPermiteComentar(comentar);
        request.setPermiteSolicitarAmizade(solicitar);
        return request;
    }
}
