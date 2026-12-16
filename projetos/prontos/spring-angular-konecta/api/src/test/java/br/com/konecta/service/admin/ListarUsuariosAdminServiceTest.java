package br.com.konecta.service.admin;

import br.com.konecta.controller.response.UsuarioAdminResponse;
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
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarUsuariosAdminServiceTest {

    @InjectMocks
    private ListarUsuariosAdminService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarApenasUsuariosComunsComPermissoes() {
        Usuario usuario = new Usuario();
        usuario.setId(2L);
        usuario.setNomeCompleto("Ana Souza");
        usuario.setPermiteComentar(false);

        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.buscarPorNomeOuEmail(eq(1L), eq(Role.USER), eq("ana"), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(usuario), PageRequest.of(0, 10), 1));

        Page<UsuarioAdminResponse> pagina = tested.listar(" ana ", PageRequest.of(0, 10));

        UsuarioAdminResponse response = pagina.getContent().get(0);
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertTrue(response.isPermitePostar());
        assertFalse(response.isPermiteComentar());

        verify(usuarioRepository).buscarPorNomeOuEmail(eq(1L), eq(Role.USER), eq("ana"), pageableCaptor.capture());
        assertEquals(Sort.by("nomeCompleto").and(Sort.by("id")), pageableCaptor.getValue().getSort());
    }
}
