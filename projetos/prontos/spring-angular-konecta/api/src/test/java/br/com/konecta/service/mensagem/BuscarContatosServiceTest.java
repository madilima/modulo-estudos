package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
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
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BuscarContatosServiceTest {

    @InjectMocks
    private BuscarContatosService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveBuscarUsuariosPorNomeOuEmailOrdenadosPorNome() {
        Usuario usuario = new Usuario();
        usuario.setId(3L);
        usuario.setNomeCompleto("Bruno Lima");
        usuario.setEmail("bruno@konecta.com");

        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.buscarPorNomeOuEmail(eq(1L), eq(Role.USER), eq("bru"), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(usuario), PageRequest.of(0, 10), 1));

        Page<ContatoResponse> pagina = tested.buscar("  bru ", PageRequest.of(0, 10, Sort.by("senha")));

        assertEquals(1, pagina.getContent().size());
        assertEquals("Bruno Lima", pagina.getContent().get(0).getNomeCompleto());
        assertEquals("bruno@konecta.com", pagina.getContent().get(0).getEmail());

        verify(usuarioRepository).buscarPorNomeOuEmail(eq(1L), eq(Role.USER), eq("bru"), pageableCaptor.capture());
        assertEquals(Sort.by("nomeCompleto").and(Sort.by("id")), pageableCaptor.getValue().getSort());
    }

    @Test
    void deveBuscarTodosQuandoNaoInformarBusca() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.buscarPorNomeOuEmail(eq(1L), eq(Role.USER), eq(""), any(Pageable.class)))
                .thenReturn(Page.empty());

        tested.buscar(null, PageRequest.of(0, 10));

        verify(usuarioRepository).buscarPorNomeOuEmail(eq(1L), eq(Role.USER), eq(""), any(Pageable.class));
    }
}
