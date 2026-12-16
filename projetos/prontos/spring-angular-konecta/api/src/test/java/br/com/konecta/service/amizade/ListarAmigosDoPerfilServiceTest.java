package br.com.konecta.service.amizade;

import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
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
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarAmigosDoPerfilServiceTest {

    @InjectMocks
    private ListarAmigosDoPerfilService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarAmigosDoPerfilOrdenadosPorNome() {
        Usuario amigo = new Usuario();
        amigo.setId(3L);
        amigo.setNomeCompleto("Bruno Lima");
        when(usuarioRepository.existsByIdAndRole(2L, Role.USER)).thenReturn(true);
        when(usuarioRepository.buscarAmigos(eq(2L), eq(StatusAmizade.ACEITA), eq(""), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(amigo), PageRequest.of(0, 8), 1));

        Page<UsuarioResumoResponse> pagina = tested.listar(2L, PageRequest.of(0, 8));

        assertEquals(3L, pagina.getContent().get(0).getId());
        assertEquals("Bruno Lima", pagina.getContent().get(0).getNomeCompleto());
        verify(usuarioRepository).buscarAmigos(eq(2L), eq(StatusAmizade.ACEITA), eq(""), pageableCaptor.capture());
        assertEquals(Sort.by("nomeCompleto").and(Sort.by("id")), pageableCaptor.getValue().getSort());
        assertEquals(8, pageableCaptor.getValue().getPageSize());
    }

    @Test
    void deveRetornarNaoEncontradoQuandoUsuarioNaoExistir() {
        when(usuarioRepository.existsByIdAndRole(99L, Role.USER)).thenReturn(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.listar(99L, PageRequest.of(0, 8)));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(usuarioRepository, never()).buscarAmigos(anyLong(), any(), anyString(), any());
    }
}
