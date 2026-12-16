package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarFeedServiceTest {

    @InjectMocks
    private ListarFeedService tested;

    @Mock
    private PostRepository postRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarFeedDoMaisRecenteParaOMaisAntigo() {
        Post post = new Post();
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(postRepository.buscarFeed(eq(1L), eq(StatusAmizade.ACEITA), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(post), PageRequest.of(2, 5), 11));
        when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

        Page<PostResponse> pagina = tested.listar(null, PageRequest.of(2, 5, Sort.by("conteudo")));

        assertEquals(1, pagina.getContent().size());
        assertSame(response, pagina.getContent().get(0));
        assertEquals(11, pagina.getTotalElements());

        verify(postRepository).buscarFeed(eq(1L), eq(StatusAmizade.ACEITA), pageableCaptor.capture());
        Pageable usado = pageableCaptor.getValue();
        assertEquals(2, usado.getPageNumber());
        assertEquals(5, usado.getPageSize());
        assertEquals(Sort.by(Sort.Direction.DESC, "dataPostagem").and(Sort.by(Sort.Direction.DESC, "id")),
                usado.getSort());
    }

    @Test
    void deveFiltrarFeedPelaTagNormalizada() {
        Post post = new Post();
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(postRepository.buscarFeedPorTag(eq(1L), eq(StatusAmizade.ACEITA), eq("café"), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(post)));
        when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

        Page<PostResponse> pagina = tested.listar(" #Café ", PageRequest.of(0, 10));

        assertSame(response, pagina.getContent().get(0));
        verify(postRepository, never()).buscarFeed(any(), any(), any());
    }
}
