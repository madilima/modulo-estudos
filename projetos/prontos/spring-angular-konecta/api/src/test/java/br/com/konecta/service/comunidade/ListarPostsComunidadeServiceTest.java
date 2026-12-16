package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.post.MontarPostResponseService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarPostsComunidadeServiceTest {

    @InjectMocks
    private ListarPostsComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private PostRepository postRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Test
    void deveListarMaisRecentesPrimeiro() {
        Post post = new Post();
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(postRepository.findByComunidadeId(eq(1L), any())).thenReturn(new PageImpl<>(List.of(post)));
        when(montarPostResponseService.montar(post, 7L)).thenReturn(response);

        assertSame(response, tested.listar(1L, PageRequest.of(0, 10)).getContent().get(0));

        ArgumentCaptor<Pageable> pageable = ArgumentCaptor.forClass(Pageable.class);
        verify(buscarComunidadeService).buscar(1L);
        verify(postRepository).findByComunidadeId(eq(1L), pageable.capture());
        assertEquals(Sort.by(Sort.Direction.DESC, "dataPostagem").and(Sort.by(Sort.Direction.DESC, "id")),
                pageable.getValue().getSort());
    }
}
