package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MembroComunidadeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarMembrosComunidadeServiceTest {

    @InjectMocks
    private ListarMembrosComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Test
    void deveListarMembrosComoResumo() {
        Usuario usuario = new Usuario();
        usuario.setId(2L);
        usuario.setNomeCompleto("Ana Souza");
        MembroComunidade membro = new MembroComunidade();
        membro.setUsuario(usuario);
        when(membroComunidadeRepository.findByComunidadeId(eq(1L), any())).thenReturn(new PageImpl<>(List.of(membro)));

        Page<UsuarioResumoResponse> pagina = tested.listar(1L, PageRequest.of(0, 12));

        assertEquals(2L, pagina.getContent().get(0).getId());
        assertEquals("Ana Souza", pagina.getContent().get(0).getNomeCompleto());
    }

    @Test
    void deveRetornar404QuandoComunidadeNaoExiste() {
        when(buscarComunidadeService.buscar(1L)).thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.listar(1L, PageRequest.of(0, 12)));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verifyNoInteractions(membroComunidadeRepository);
    }
}
