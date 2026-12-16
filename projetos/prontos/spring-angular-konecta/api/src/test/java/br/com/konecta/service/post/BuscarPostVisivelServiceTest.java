package br.com.konecta.service.post;

import br.com.konecta.domain.Post;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.repository.PostRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BuscarPostVisivelServiceTest {

    private static final Long USUARIO_ID = 1L;
    private static final Long AUTOR_ID = 2L;

    @InjectMocks
    private BuscarPostVisivelService tested;

    @Mock
    private PostRepository postRepository;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Test
    void deveRetornarPostDoProprioUsuario() {
        Post post = post(USUARIO_ID, Visibilidade.PRIVADO);
        when(postRepository.findById(10L)).thenReturn(Optional.of(post));

        assertSame(post, tested.buscar(10L, USUARIO_ID));
        verifyNoInteractions(amizadeRepository);
    }

    @Test
    void deveRetornarPostPublicoDeQualquerUsuario() {
        Post post = post(AUTOR_ID, Visibilidade.PUBLICO);
        when(postRepository.findById(10L)).thenReturn(Optional.of(post));

        assertSame(post, tested.buscar(10L, USUARIO_ID));
        verifyNoInteractions(amizadeRepository);
    }

    @Test
    void deveRetornarPostPrivadoDeAmigo() {
        Post post = post(AUTOR_ID, Visibilidade.PRIVADO);
        when(postRepository.findById(10L)).thenReturn(Optional.of(post));
        when(amizadeRepository.existsBySolicitanteIdAndDestinatarioIdAndStatus(USUARIO_ID, AUTOR_ID, StatusAmizade.ACEITA))
                .thenReturn(false);
        when(amizadeRepository.existsBySolicitanteIdAndDestinatarioIdAndStatus(AUTOR_ID, USUARIO_ID, StatusAmizade.ACEITA))
                .thenReturn(true);

        assertSame(post, tested.buscar(10L, USUARIO_ID));
    }

    @Test
    void deveRetornar404ParaPostPrivadoDeQuemNaoEAmigo() {
        when(postRepository.findById(10L)).thenReturn(Optional.of(post(AUTOR_ID, Visibilidade.PRIVADO)));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.buscar(10L, USUARIO_ID));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        assertEquals(BuscarPostVisivelService.POST_NAO_ENCONTRADO, erro.getReason());
    }

    @Test
    void deveRetornar404QuandoPostNaoExiste() {
        when(postRepository.findById(10L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.buscar(10L, USUARIO_ID));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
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
}
