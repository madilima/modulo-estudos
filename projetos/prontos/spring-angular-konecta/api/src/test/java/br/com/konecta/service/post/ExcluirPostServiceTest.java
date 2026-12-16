package br.com.konecta.service.post;

import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.AutorPostValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExcluirPostServiceTest {

    @InjectMocks
    private ExcluirPostService tested;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private BuscarPostVisivelService buscarPostVisivelService;

    @Mock
    private AutorPostValidator autorPostValidator;

    @Mock
    private PostRepository postRepository;

    @Test
    void deveExcluirOProprioPost() {
        Post post = post(1L);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);

        tested.excluir(10L);

        verify(autorPostValidator).validar(post, 1L);
        verify(postRepository).delete(post);
    }

    @Test
    void deveRetornar403QuandoNaoEOAutor() {
        Post post = post(2L);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(autorPostValidator).validar(post, 1L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.excluir(10L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verify(postRepository, never()).delete(any());
    }

    @Test
    void deveRetornar404QuandoPostNaoExisteOuNaoEVisivel() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.excluir(10L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(postRepository, never()).delete(any());
    }

    private Post post(Long autorId) {
        Usuario autor = new Usuario();
        autor.setId(autorId);

        Post post = new Post();
        post.setId(10L);
        post.setAutor(autor);
        return post;
    }
}
