package br.com.konecta.service.usuario;

import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BuscarUsuarioLogadoServiceTest {

    @InjectMocks
    private BuscarUsuarioLogadoService tested;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveRetornarDadosDoUsuarioLogado() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        usuario.setNomeCompleto("Ana Souza");
        usuario.setEmail("ana@konecta.com");
        usuario.setSenha("senha-criptografada");
        when(usuarioAutenticadoService.get()).thenReturn(usuario);

        UsuarioResponse response = tested.buscar();

        assertEquals(7L, response.getId());
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertEquals("ana@konecta.com", response.getEmail());
    }
}
