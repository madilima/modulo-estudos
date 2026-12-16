package br.com.konecta.controller;

import br.com.konecta.controller.request.SalvarComunidadeRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.service.admin.AdicionarMembroComunidadeService;
import br.com.konecta.service.admin.ExcluirComunidadeService;
import br.com.konecta.service.admin.ExcluirPostAdminService;
import br.com.konecta.service.admin.RemoverMembroComunidadeService;
import br.com.konecta.service.admin.SalvarComunidadeService;
import br.com.konecta.service.comunidade.DetalharComunidadeService;
import br.com.konecta.service.comunidade.ListarComunidadesService;
import br.com.konecta.service.comunidade.ListarMembrosComunidadeService;
import br.com.konecta.service.comunidade.ListarPostsComunidadeService;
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
class AdminComunidadeControllerTest {

    @InjectMocks
    private AdminComunidadeController tested;

    @Mock
    private ListarComunidadesService listarComunidadesService;

    @Mock
    private DetalharComunidadeService detalharComunidadeService;

    @Mock
    private SalvarComunidadeService salvarComunidadeService;

    @Mock
    private ExcluirComunidadeService excluirComunidadeService;

    @Mock
    private ListarMembrosComunidadeService listarMembrosComunidadeService;

    @Mock
    private AdicionarMembroComunidadeService adicionarMembroComunidadeService;

    @Mock
    private RemoverMembroComunidadeService removerMembroComunidadeService;

    @Mock
    private ListarPostsComunidadeService listarPostsComunidadeService;

    private final Pageable pageable = PageRequest.of(0, 10);

    @Test
    void deveListarDetalharCriarEditarEExcluir() {
        Page<ComunidadeResponse> pagina = new PageImpl<>(List.of(new ComunidadeResponse()));
        ComunidadeResponse comunidade = new ComunidadeResponse();
        SalvarComunidadeRequest request = new SalvarComunidadeRequest();
        when(listarComunidadesService.listar(null, pageable)).thenReturn(pagina);
        when(detalharComunidadeService.detalhar(1L)).thenReturn(comunidade);
        when(salvarComunidadeService.incluir(request)).thenReturn(comunidade);
        when(salvarComunidadeService.editar(1L, request)).thenReturn(comunidade);

        assertSame(pagina, tested.listar(null, pageable));
        assertSame(comunidade, tested.detalhar(1L));
        assertSame(comunidade, tested.incluir(request));
        assertSame(comunidade, tested.editar(1L, request));
        tested.excluir(1L);

        verify(excluirComunidadeService).excluir(1L);
    }

    @Test
    void deveGerenciarMembrosEListarPosts() {
        Page<UsuarioResumoResponse> membros = new PageImpl<>(List.of(new UsuarioResumoResponse()));
        Page<PostResponse> posts = new PageImpl<>(List.of(new PostResponse()));
        UsuarioResumoResponse membro = new UsuarioResumoResponse();
        when(listarMembrosComunidadeService.listar(1L, pageable)).thenReturn(membros);
        when(adicionarMembroComunidadeService.adicionar(1L, 2L)).thenReturn(membro);
        when(listarPostsComunidadeService.listar(1L, pageable)).thenReturn(posts);

        assertSame(membros, tested.membros(1L, pageable));
        assertSame(membro, tested.adicionarMembro(1L, 2L));
        assertSame(posts, tested.posts(1L, pageable));
        tested.removerMembro(1L, 2L);

        verify(removerMembroComunidadeService).remover(1L, 2L);
    }

    @Test
    void deveExcluirPostPeloAdmin() {
        ExcluirPostAdminService excluirPostAdminService = org.mockito.Mockito.mock(ExcluirPostAdminService.class);

        new AdminPostController(excluirPostAdminService).excluir(10L);

        verify(excluirPostAdminService).excluir(10L);
    }
}
