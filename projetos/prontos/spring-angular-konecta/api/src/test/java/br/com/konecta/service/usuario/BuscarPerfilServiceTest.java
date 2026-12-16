package br.com.konecta.service.usuario;

import br.com.konecta.controller.response.PerfilResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.amizade.VerificarAmizadeService;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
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
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BuscarPerfilServiceTest {

    @InjectMocks
    private BuscarPerfilService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private VerificarAmizadeService verificarAmizadeService;

    @Test
    void deveBuscarPerfilDeAmigo() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(usuario(2L, "Bruno Lima")));
        when(verificarAmizadeService.saoAmigos(1L, 2L)).thenReturn(true);

        PerfilResponse response = tested.buscar(2L);

        assertEquals(2L, response.getId());
        assertEquals("Bruno Lima", response.getNomeCompleto());
        assertTrue(response.isAmigo());
    }

    @Test
    void deveBuscarPerfilDeQuemNaoEAmigo() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.findByIdAndRole(6L, Role.USER)).thenReturn(Optional.of(usuario(6L, "Elisa Rocha")));
        when(verificarAmizadeService.saoAmigos(1L, 6L)).thenReturn(false);

        PerfilResponse response = tested.buscar(6L);

        assertEquals("Elisa Rocha", response.getNomeCompleto());
        assertFalse(response.isAmigo());
    }

    @Test
    void deveRetornarNaoEncontradoQuandoUsuarioNaoExistir() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.findByIdAndRole(99L, Role.USER)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.buscar(99L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verifyNoInteractions(verificarAmizadeService);
    }

    private Usuario usuario(Long id, String nome) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        usuario.setNomeCompleto(nome);
        return usuario;
    }
}
