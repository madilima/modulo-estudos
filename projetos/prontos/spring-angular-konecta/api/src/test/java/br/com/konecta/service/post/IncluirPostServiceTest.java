package br.com.konecta.service.post;

import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.PostRepository;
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
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class IncluirPostServiceTest {

    @InjectMocks
    private IncluirPostService tested;

    @Mock
    private PostRepository postRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Mock
    private PermissaoValidator permissaoValidator;

    @Captor
    private ArgumentCaptor<Post> postCaptor;

    @Test
    void deveIncluirPostDoUsuarioLogado() {
        Usuario autor = new Usuario();
        autor.setId(1L);

        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("  Meu primeiro post  ");
        request.setVisibilidade(Visibilidade.PRIVADO);

        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.get()).thenReturn(autor);
        when(montarPostResponseService.montar(any(Post.class), eq(1L))).thenReturn(response);

        assertSame(response, tested.incluir(request));

        verify(postRepository).save(postCaptor.capture());
        Post salvo = postCaptor.getValue();
        assertSame(autor, salvo.getAutor());
        assertEquals("Meu primeiro post", salvo.getConteudo());
        assertEquals(Visibilidade.PRIVADO, salvo.getVisibilidade());
        assertNotNull(salvo.getDataPostagem());
    }

    @Test
    void naoDevePostarSemPermissao() {
        Usuario autor = new Usuario();
        autor.setId(1L);
        when(usuarioAutenticadoService.get()).thenReturn(autor);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(permissaoValidator).validarPostar(autor);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.incluir(new IncluirPostRequest()));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verifyNoInteractions(postRepository);
    }
}
