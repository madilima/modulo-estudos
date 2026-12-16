package br.com.konecta.controller;

import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.service.comunidade.DetalharComunidadeService;
import br.com.konecta.service.comunidade.EntrarComunidadeService;
import br.com.konecta.service.comunidade.ListarComunidadesService;
import br.com.konecta.service.comunidade.ListarMembrosComunidadeService;
import br.com.konecta.service.comunidade.ListarPostsComunidadeService;
import br.com.konecta.service.comunidade.PublicarNaComunidadeService;
import br.com.konecta.service.comunidade.SairComunidadeService;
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
class ComunidadeControllerTest {

    @InjectMocks
    private ComunidadeController tested;

    @Mock
    private ListarComunidadesService listarComunidadesService;

    @Mock
    private DetalharComunidadeService detalharComunidadeService;

    @Mock
    private ListarMembrosComunidadeService listarMembrosComunidadeService;

    @Mock
    private ListarPostsComunidadeService listarPostsComunidadeService;

    @Mock
    private EntrarComunidadeService entrarComunidadeService;

    @Mock
    private SairComunidadeService sairComunidadeService;

    @Mock
    private PublicarNaComunidadeService publicarNaComunidadeService;

    private final Pageable pageable = PageRequest.of(0, 10);

    @Test
    void deveListarEDetalhar() {
        Page<ComunidadeResponse> pagina = new PageImpl<>(List.of(new ComunidadeResponse()));
        ComunidadeResponse comunidade = new ComunidadeResponse();
        when(listarComunidadesService.listar("gato", pageable)).thenReturn(pagina);
        when(detalharComunidadeService.detalhar(1L)).thenReturn(comunidade);

        assertSame(pagina, tested.listar("gato", pageable));
        assertSame(comunidade, tested.detalhar(1L));
    }

    @Test
    void deveListarMembrosEPosts() {
        Page<UsuarioResumoResponse> membros = new PageImpl<>(List.of(new UsuarioResumoResponse()));
        Page<PostResponse> posts = new PageImpl<>(List.of(new PostResponse()));
        when(listarMembrosComunidadeService.listar(1L, pageable)).thenReturn(membros);
        when(listarPostsComunidadeService.listar(1L, pageable)).thenReturn(posts);

        assertSame(membros, tested.membros(1L, pageable));
        assertSame(posts, tested.posts(1L, pageable));
    }

    @Test
    void devePublicarEntrarESair() {
        IncluirPostRequest request = new IncluirPostRequest();
        PostResponse post = new PostResponse();
        ComunidadeResponse comunidade = new ComunidadeResponse();
        when(publicarNaComunidadeService.publicar(1L, request)).thenReturn(post);
        when(entrarComunidadeService.entrar(1L)).thenReturn(comunidade);

        assertSame(post, tested.publicar(1L, request));
        assertSame(comunidade, tested.entrar(1L));
        tested.sair(1L);

        verify(sairComunidadeService).sair(1L);
    }
}
