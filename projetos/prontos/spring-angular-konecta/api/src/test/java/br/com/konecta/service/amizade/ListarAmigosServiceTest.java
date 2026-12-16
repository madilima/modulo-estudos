package br.com.konecta.service.amizade;

import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.domain.StatusAmizade;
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
class ListarAmigosServiceTest {

    @InjectMocks
    private ListarAmigosService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarAmigosFiltrandoPorNomeOuEmail() {
        Usuario amigo = new Usuario();
        amigo.setId(4L);
        amigo.setNomeCompleto("Carla Mendes");
        amigo.setEmail("carla@konecta.com");

        when(usuarioAutenticadoService.getId()).thenReturn(2L);
        when(usuarioRepository.buscarAmigos(eq(2L), eq(StatusAmizade.ACEITA), eq("carla"), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(amigo), PageRequest.of(1, 5), 6));

        Page<ContatoResponse> pagina = tested.listar(" carla ", PageRequest.of(1, 5));

        assertEquals(1, pagina.getContent().size());
        assertEquals(4L, pagina.getContent().get(0).getId());
        assertEquals(6, pagina.getTotalElements());

        verify(usuarioRepository).buscarAmigos(eq(2L), eq(StatusAmizade.ACEITA), eq("carla"), pageableCaptor.capture());
        Pageable usado = pageableCaptor.getValue();
        assertEquals(1, usado.getPageNumber());
        assertEquals(5, usado.getPageSize());
        assertEquals(Sort.by("nomeCompleto").and(Sort.by("id")), usado.getSort());
    }
}
