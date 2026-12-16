package br.com.konecta.service.usuario;

import br.com.konecta.controller.request.EditarPerfilRequest;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EditarPerfilServiceTest {

    @InjectMocks
    private EditarPerfilService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveEditarNomeApelidoEImagem() {
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setNomeCompleto("Ana Souza");
        usuario.setEmail("ana@konecta.com");
        usuario.setApelido("aninha");
        when(usuarioAutenticadoService.get()).thenReturn(usuario);

        EditarPerfilRequest request = new EditarPerfilRequest();
        request.setNomeCompleto(" Ana Souza Lima ");
        request.setApelido("ana");
        request.setImagemPerfil("https://exemplo.com/ana.png");

        UsuarioResponse response = tested.editar(request);

        verify(usuarioRepository).save(usuario);
        assertEquals("Ana Souza Lima", response.getNomeCompleto());
        assertEquals("ana", response.getApelido());
        assertEquals("https://exemplo.com/ana.png", response.getImagemPerfil());
        assertEquals("ana@konecta.com", response.getEmail());
    }
}
