package br.com.konecta.controller;

import br.com.konecta.controller.request.EditarPerfilRequest;
import br.com.konecta.controller.request.IncluirUsuarioRequest;
import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.controller.response.PerfilResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.service.mensagem.BuscarContatosService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import br.com.konecta.service.usuario.BuscarUsuarioLogadoService;
import br.com.konecta.service.usuario.EditarPerfilService;
import br.com.konecta.service.usuario.IncluirUsuarioService;
import br.com.konecta.service.amizade.ListarAmigosDoPerfilService;
import br.com.konecta.service.post.ListarPostsDoPerfilService;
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
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UsuarioControllerTest {

    @InjectMocks
    private UsuarioController tested;

    @Mock
    private IncluirUsuarioService incluirUsuarioService;

    @Mock
    private BuscarUsuarioLogadoService buscarUsuarioLogadoService;

    @Mock
    private BuscarContatosService buscarContatosService;

    @Mock
    private BuscarPerfilService buscarPerfilService;

    @Mock
    private ListarPostsDoPerfilService listarPostsDoPerfilService;

    @Mock
    private EditarPerfilService editarPerfilService;

    @Mock
    private ListarAmigosDoPerfilService listarAmigosDoPerfilService;

    @Test
    void deveIncluirUsuario() {
        IncluirUsuarioRequest request = new IncluirUsuarioRequest();
        UsuarioResponse response = new UsuarioResponse();
        when(incluirUsuarioService.incluir(request)).thenReturn(response);

        assertSame(response, tested.incluir(request));
    }

    @Test
    void deveBuscarUsuarioLogado() {
        UsuarioResponse response = new UsuarioResponse();
        when(buscarUsuarioLogadoService.buscar()).thenReturn(response);

        assertSame(response, tested.buscarLogado());
    }

    @Test
    void deveBuscarContatos() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<ContatoResponse> pagina = new PageImpl<>(List.of(new ContatoResponse()));
        when(buscarContatosService.buscar("bruno", pageable)).thenReturn(pagina);

        assertSame(pagina, tested.buscar("bruno", pageable));
    }

    @Test
    void deveBuscarPerfil() {
        PerfilResponse response = new PerfilResponse();
        when(buscarPerfilService.buscar(2L)).thenReturn(response);

        assertSame(response, tested.buscarPerfil(2L));
    }

    @Test
    void deveListarPostsDoPerfil() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<PostResponse> pagina = new PageImpl<>(List.of(new PostResponse()));
        when(listarPostsDoPerfilService.listar(2L, pageable)).thenReturn(pagina);

        assertSame(pagina, tested.postsDoPerfil(2L, pageable));
    }

    @Test
    void deveEditarPerfil() {
        EditarPerfilRequest request = new EditarPerfilRequest();
        UsuarioResponse response = new UsuarioResponse();
        when(editarPerfilService.editar(request)).thenReturn(response);

        assertSame(response, tested.editarPerfil(request));
    }

    @Test
    void deveListarFotosDoPerfil() {
        Pageable pageable = PageRequest.of(0, 12);
        Page<PostResponse> pagina = new PageImpl<>(List.of(new PostResponse()));
        when(listarPostsDoPerfilService.listarFotos(2L, pageable)).thenReturn(pagina);

        assertSame(pagina, tested.fotosDoPerfil(2L, pageable));
    }

    @Test
    void deveListarAmigosDoPerfil() {
        Pageable pageable = PageRequest.of(0, 8);
        Page<UsuarioResumoResponse> pagina = new PageImpl<>(List.of(new UsuarioResumoResponse()));
        when(listarAmigosDoPerfilService.listar(2L, pageable)).thenReturn(pagina);

        assertSame(pagina, tested.amigosDoPerfil(2L, pageable));
    }
}
