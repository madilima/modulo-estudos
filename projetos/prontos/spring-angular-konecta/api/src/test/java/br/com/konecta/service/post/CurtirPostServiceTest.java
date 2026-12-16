package br.com.konecta.service.post;

import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Curtida;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.CurtidaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import br.com.konecta.validator.PermissaoValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CurtirPostServiceTest {

    @InjectMocks
    private CurtirPostService tested;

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

    @Captor
    private ArgumentCaptor<Curtida> curtidaCaptor;

    @Test
    void deveCurtirPost() {
        Usuario usuario = usuario();
        Post post = new Post();
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.get()).thenReturn(usuario);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
        when(curtidaRepository.existsByPostIdAndUsuarioId(10L, 1L)).thenReturn(false);
        when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

        assertSame(response, tested.curtir(10L));

        verify(curtidaRepository).save(curtidaCaptor.capture());
        Curtida salva = curtidaCaptor.getValue();
        assertSame(post, salva.getPost());
        assertSame(usuario, salva.getUsuario());
        assertNotNull(salva.getDataCurtida());
    }

    @Test
    void naoDeveCurtirDuasVezes() {
        Post post = new Post();
        when(usuarioAutenticadoService.get()).thenReturn(usuario());
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
        when(curtidaRepository.existsByPostIdAndUsuarioId(10L, 1L)).thenReturn(true);

        tested.curtir(10L);

        verify(curtidaRepository, never()).save(any());
        verify(montarPostResponseService).montar(post, 1L);
    }

    private Usuario usuario() {
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        return usuario;
    }

    @Test
    void naoDeveCurtirSemPermissao() {
        Usuario usuario = usuario();
        when(usuarioAutenticadoService.get()).thenReturn(usuario);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(permissaoValidator).validarCurtir(usuario);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.curtir(10L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verifyNoInteractions(curtidaRepository, buscarPostVisivelService);
    }
}
