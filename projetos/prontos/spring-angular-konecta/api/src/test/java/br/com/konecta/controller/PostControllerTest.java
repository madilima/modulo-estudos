package br.com.konecta.controller;

import br.com.konecta.controller.request.AlterarVisibilidadeRequest;
import br.com.konecta.controller.request.IncluirComentarioRequest;
import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.TagEmAltaResponse;
import br.com.konecta.service.post.AlterarVisibilidadePostService;
import br.com.konecta.service.post.ComentarPostService;
import br.com.konecta.service.post.CurtirPostService;
import br.com.konecta.service.post.DescurtirPostService;
import br.com.konecta.service.post.ExcluirPostService;
import br.com.konecta.service.post.IncluirPostService;
import br.com.konecta.service.post.ListarFeedService;
import br.com.konecta.service.post.ListarTagsEmAltaService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PostControllerTest {

    @InjectMocks
    private PostController tested;

    @Mock
    private IncluirPostService incluirPostService;

    @Mock
    private ListarFeedService listarFeedService;

    @Mock
    private CurtirPostService curtirPostService;

    @Mock
    private DescurtirPostService descurtirPostService;

    @Mock
    private ComentarPostService comentarPostService;

    @Mock
    private AlterarVisibilidadePostService alterarVisibilidadePostService;

    @Mock
    private ExcluirPostService excluirPostService;

    @Mock
    private ListarTagsEmAltaService listarTagsEmAltaService;

    @Test
    void deveIncluirPost() {
        IncluirPostRequest request = new IncluirPostRequest();
        PostResponse response = new PostResponse();
        when(incluirPostService.incluir(request)).thenReturn(response);

        assertSame(response, tested.incluir(request));
    }

    @Test
    void deveListarFeed() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<PostResponse> pagina = new PageImpl<>(List.of(new PostResponse()));
        when(listarFeedService.listar("cafe", pageable)).thenReturn(pagina);

        assertSame(pagina, tested.feed("cafe", pageable));
    }

    @Test
    void deveCurtirPost() {
        PostResponse response = new PostResponse();
        when(curtirPostService.curtir(1L)).thenReturn(response);

        assertSame(response, tested.curtir(1L));
    }

    @Test
    void deveDescurtirPost() {
        PostResponse response = new PostResponse();
        when(descurtirPostService.descurtir(1L)).thenReturn(response);

        assertSame(response, tested.descurtir(1L));
    }

    @Test
    void deveComentarPost() {
        IncluirComentarioRequest request = new IncluirComentarioRequest();
        ComentarioResponse response = new ComentarioResponse();
        when(comentarPostService.comentar(1L, request)).thenReturn(response);

        assertSame(response, tested.comentar(1L, request));
    }

    @Test
    void deveAlterarVisibilidade() {
        AlterarVisibilidadeRequest request = new AlterarVisibilidadeRequest();
        PostResponse response = new PostResponse();
        when(alterarVisibilidadePostService.alterar(1L, request)).thenReturn(response);

        assertSame(response, tested.alterarVisibilidade(1L, request));
    }

    @Test
    void deveExcluirPost() {
        tested.excluir(1L);

        verify(excluirPostService).excluir(1L);
    }

    @Test
    void deveListarTagsEmAlta() {
        List<TagEmAltaResponse> tags = List.of(new TagEmAltaResponse("cafe", 3L));
        when(listarTagsEmAltaService.listar()).thenReturn(tags);

        assertSame(tags, tested.tagsEmAlta());
    }
}
