package br.com.konecta.service.post;

import br.com.konecta.controller.request.AlterarVisibilidadeRequest;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.AutorPostValidator;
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
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AlterarVisibilidadePostServiceTest {

    @InjectMocks
    private AlterarVisibilidadePostService tested;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private BuscarPostVisivelService buscarPostVisivelService;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Mock
    private AutorPostValidator autorPostValidator;

    @Test
    void deveAlterarVisibilidadeDoProprioPost() {
        Post post = post(1L, Visibilidade.PUBLICO);
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
        when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

        assertSame(response, tested.alterar(10L, request(Visibilidade.PRIVADO)));
        assertEquals(Visibilidade.PRIVADO, post.getVisibilidade());
    }

    @Test
    void deveRetornar403QuandoNaoEOAutor() {
        Post post = post(2L, Visibilidade.PUBLICO);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(buscarPostVisivelService.buscar(10L, 1L)).thenReturn(post);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(autorPostValidator).validar(post, 1L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.alterar(10L, request(Visibilidade.PRIVADO)));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(Visibilidade.PUBLICO, post.getVisibilidade());
        verify(montarPostResponseService, never()).montar(any(), anyLong());
    }

    private Post post(Long autorId, Visibilidade visibilidade) {
        Usuario autor = new Usuario();
        autor.setId(autorId);

        Post post = new Post();
        post.setId(10L);
        post.setAutor(autor);
        post.setVisibilidade(visibilidade);
        return post;
    }

    private AlterarVisibilidadeRequest request(Visibilidade visibilidade) {
        AlterarVisibilidadeRequest request = new AlterarVisibilidadeRequest();
        request.setVisibilidade(visibilidade);
        return request;
    }
}
