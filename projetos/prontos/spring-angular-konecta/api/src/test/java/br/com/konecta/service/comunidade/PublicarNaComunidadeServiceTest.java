package br.com.konecta.service.comunidade;

import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.post.MontarPostResponseService;
import br.com.konecta.validator.MembroComunidadeValidator;
import br.com.konecta.validator.PermissaoValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PublicarNaComunidadeServiceTest {

    @InjectMocks
    private PublicarNaComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private PermissaoValidator permissaoValidator;

    @Mock
    private MembroComunidadeValidator membroComunidadeValidator;

    @Mock
    private PostRepository postRepository;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Test
    void devePublicarSempreComoPublico() {
        Comunidade comunidade = new Comunidade();
        Usuario autor = autor();
        PostResponse response = new PostResponse();
        when(buscarComunidadeService.buscar(1L)).thenReturn(comunidade);
        when(usuarioAutenticadoService.get()).thenReturn(autor);
        when(montarPostResponseService.montar(any(), any())).thenReturn(response);

        IncluirPostRequest request = request();
        request.setVisibilidade(Visibilidade.PRIVADO);

        assertSame(response, tested.publicar(1L, request));

        ArgumentCaptor<Post> post = ArgumentCaptor.forClass(Post.class);
        verify(postRepository).save(post.capture());
        assertSame(autor, post.getValue().getAutor());
        assertSame(comunidade, post.getValue().getComunidade());
        assertEquals(Visibilidade.PUBLICO, post.getValue().getVisibilidade());
        assertEquals("Oi, pessoal!", post.getValue().getConteudo());
        assertNotNull(post.getValue().getDataPostagem());
        verify(permissaoValidator).validarPostar(autor);
        verify(membroComunidadeValidator).validarMembro(1L, 7L);
    }

    @Test
    void deveRetornar403QuandoNaoEMembro() {
        when(buscarComunidadeService.buscar(1L)).thenReturn(new Comunidade());
        when(usuarioAutenticadoService.get()).thenReturn(autor());
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(membroComunidadeValidator).validarMembro(1L, 7L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.publicar(1L, request()));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verify(postRepository, never()).save(any());
    }

    private Usuario autor() {
        Usuario autor = new Usuario();
        autor.setId(7L);
        return autor;
    }

    private IncluirPostRequest request() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("  Oi, pessoal! ");
        request.setVisibilidade(Visibilidade.PUBLICO);
        request.setTags(List.of());
        return request;
    }
}
