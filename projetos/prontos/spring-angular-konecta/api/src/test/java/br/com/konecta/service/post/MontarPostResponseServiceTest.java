package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Comentario;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.repository.CurtidaRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MontarPostResponseServiceTest {

    @InjectMocks
    private MontarPostResponseService tested;

    @Mock
    private CurtidaRepository curtidaRepository;

    @Mock
    private ComentarioRepository comentarioRepository;

    @Test
    void deveMontarPostComCurtidasEComentarios() {
        Usuario autor = new Usuario();
        autor.setId(2L);
        autor.setNomeCompleto("Bruno Lima");

        Post post = new Post();
        post.setId(10L);
        post.setAutor(autor);
        post.setConteudo("Olá!");
        post.setVisibilidade(Visibilidade.PUBLICO);

        Comentario comentario = new Comentario();
        comentario.setId(5L);
        comentario.setAutor(autor);
        comentario.setConteudo("Primeiro!");

        when(curtidaRepository.countByPostId(10L)).thenReturn(3L);
        when(curtidaRepository.existsByPostIdAndUsuarioId(10L, 1L)).thenReturn(true);
        when(comentarioRepository.findByPostIdOrderByDataComentarioAscIdAsc(10L)).thenReturn(List.of(comentario));

        PostResponse response = tested.montar(post, 1L);

        assertEquals(10L, response.getId());
        assertEquals("Bruno Lima", response.getAutor().getNomeCompleto());
        assertEquals(3L, response.getTotalCurtidas());
        assertTrue(response.isCurtidoPorMim());
        assertEquals(1, response.getComentarios().size());
        assertEquals("Primeiro!", response.getComentarios().get(0).getConteudo());
    }
}
