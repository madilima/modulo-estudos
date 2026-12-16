package br.com.konecta.service.post;

import br.com.konecta.controller.request.IncluirComentarioRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.domain.Comentario;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ComentarPostServiceTest {

    @InjectMocks
    private ComentarPostService tested;

    @Mock
    private ComentarioRepository comentarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private BuscarPostVisivelService buscarPostVisivelService;

    @Mock
    private PermissaoValidator permissaoValidator;

    @Captor
    private ArgumentCaptor<Comentario> comentarioCaptor;

    @Test
    void deveComentarPost() {
        Usuario autor = usuario();
        Post post = new Post();
        when(usuarioAutenticadoService.get()).thenReturn(autor);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);

        ComentarioResponse response = tested.comentar(10L, request("  Que legal!  "));

        verify(comentarioRepository).save(comentarioCaptor.capture());
        Comentario salvo = comentarioCaptor.getValue();
        assertSame(post, salvo.getPost());
        assertSame(autor, salvo.getAutor());
        assertEquals("Que legal!", salvo.getConteudo());
        assertNotNull(salvo.getDataComentario());
        assertEquals("Que legal!", response.getConteudo());
        assertEquals(1L, response.getAutor().getId());
    }

    @Test
    void naoDeveComentarPostQueOUsuarioNaoPodeVer() {
        when(usuarioAutenticadoService.get()).thenReturn(usuario());
        when(buscarPostVisivelService.buscar(10L, 1L))
                .thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND, "Post não encontrado"));

        assertThrows(ResponseStatusException.class, () -> tested.comentar(10L, request("Oi")));

        verify(comentarioRepository, never()).save(any());
    }

    private Usuario usuario() {
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setNomeCompleto("Ana Souza");
        return usuario;
    }

    private IncluirComentarioRequest request(String conteudo) {
        IncluirComentarioRequest request = new IncluirComentarioRequest();
        request.setConteudo(conteudo);
        return request;
    }

    @Test
    void naoDeveComentarSemPermissao() {
        Usuario autor = usuario();
        when(usuarioAutenticadoService.get()).thenReturn(autor);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(permissaoValidator).validarComentar(autor);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.comentar(10L, request("Oi")));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verifyNoInteractions(comentarioRepository, buscarPostVisivelService);
    }
}
