package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.mockito.Mockito.doThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DescurtirPostServiceTest {

    @InjectMocks
    private DescurtirPostService tested;

    @Mock
    private CurtidaRepository curtidaRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private BuscarPostVisivelService buscarPostVisivelService;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Mock
    private PermissaoValidator permissaoValidator;

    @Test
    void deveRemoverCurtidaDoUsuarioLogado() {
        Post post = new Post();
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.get()).thenReturn(usuario(true));
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
        when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

        assertSame(response, tested.descurtir(10L));

        verify(curtidaRepository).deleteByPostIdAndUsuarioId(10L, 1L);
    }

    @Test
    void naoDeveDescurtirSemPermissao() {
        Usuario usuario = usuario(false);
        when(usuarioAutenticadoService.get()).thenReturn(usuario);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(permissaoValidator).validarCurtir(usuario);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.descurtir(10L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verifyNoInteractions(curtidaRepository, buscarPostVisivelService);
    }

    private Usuario usuario(boolean permiteCurtir) {
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setPermiteCurtir(permiteCurtir);
        return usuario;
    }
}
