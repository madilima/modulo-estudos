package br.com.konecta.service.post;

import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Visibilidade;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.amizade.VerificarAmizadeService;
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
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarPostsDoPerfilServiceTest {

    @InjectMocks
    private ListarPostsDoPerfilService tested;

    @Mock
    private PostRepository postRepository;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private VerificarAmizadeService verificarAmizadeService;

    @Mock
    private MontarPostResponseService montarPostResponseService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarPostsPublicosEPrivadosDeAmigo() {
        Post post = new Post();
        PostResponse response = new PostResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.existsByIdAndRole(2L, Role.USER)).thenReturn(true);
        when(verificarAmizadeService.saoAmigos(1L, 2L)).thenReturn(true);
        when(postRepository.findByAutorId(eq(2L), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(post), PageRequest.of(0, 5), 1));
        when(montarPostResponseService.montar(post, 1L)).thenReturn(response);

        Page<PostResponse> pagina = tested.listar(2L, PageRequest.of(0, 5));

        assertSame(response, pagina.getContent().get(0));
        verify(postRepository).findByAutorId(eq(2L), pageableCaptor.capture());
        assertEquals(Sort.by(Sort.Direction.DESC, "dataPostagem").and(Sort.by(Sort.Direction.DESC, "id")),
                pageableCaptor.getValue().getSort());
        verify(postRepository, never()).findByAutorIdAndVisibilidade(anyLong(), any(), any());
    }

    @Test
    void deveListarApenasPostsPublicosDeQuemNaoEAmigo() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.existsByIdAndRole(6L, Role.USER)).thenReturn(true);
        when(verificarAmizadeService.saoAmigos(1L, 6L)).thenReturn(false);
        when(postRepository.findByAutorIdAndVisibilidade(eq(6L), eq(Visibilidade.PUBLICO), any(Pageable.class)))
                .thenReturn(Page.empty());

        tested.listar(6L, PageRequest.of(0, 10));

        verify(postRepository).findByAutorIdAndVisibilidade(eq(6L), eq(Visibilidade.PUBLICO), any(Pageable.class));
        verify(postRepository, never()).findByAutorId(anyLong(), any());
    }

    @Test
    void deveListarTodosOsPostsDoProprioPerfil() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.existsByIdAndRole(1L, Role.USER)).thenReturn(true);
        when(postRepository.findByAutorId(eq(1L), any(Pageable.class))).thenReturn(Page.empty());

        tested.listar(1L, PageRequest.of(0, 10));

        verify(postRepository).findByAutorId(eq(1L), any(Pageable.class));
        verifyNoInteractions(verificarAmizadeService);
    }

    @Test
    void deveRetornarNaoEncontradoQuandoUsuarioNaoExistir() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.existsByIdAndRole(99L, Role.USER)).thenReturn(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.listar(99L, PageRequest.of(0, 10)));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verifyNoInteractions(postRepository);
    }

    @Test
    void deveListarTodasAsFotosDeAmigo() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.existsByIdAndRole(2L, Role.USER)).thenReturn(true);
        when(verificarAmizadeService.saoAmigos(1L, 2L)).thenReturn(true);
        when(postRepository.findByAutorIdAndImagemIsNotNull(eq(2L), any(Pageable.class))).thenReturn(Page.empty());

        tested.listarFotos(2L, PageRequest.of(0, 12));

        verify(postRepository).findByAutorIdAndImagemIsNotNull(eq(2L), any(Pageable.class));
        verify(postRepository, never()).findByAutorIdAndVisibilidadeAndImagemIsNotNull(anyLong(), any(), any());
    }

    @Test
    void deveListarApenasFotosPublicasDeQuemNaoEAmigo() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.existsByIdAndRole(6L, Role.USER)).thenReturn(true);
        when(verificarAmizadeService.saoAmigos(1L, 6L)).thenReturn(false);
        when(postRepository.findByAutorIdAndVisibilidadeAndImagemIsNotNull(eq(6L), eq(Visibilidade.PUBLICO),
                any(Pageable.class))).thenReturn(Page.empty());

        tested.listarFotos(6L, PageRequest.of(0, 12));

        verify(postRepository).findByAutorIdAndVisibilidadeAndImagemIsNotNull(eq(6L), eq(Visibilidade.PUBLICO),
                any(Pageable.class));
        verify(postRepository, never()).findByAutorIdAndImagemIsNotNull(anyLong(), any());
    }
}
