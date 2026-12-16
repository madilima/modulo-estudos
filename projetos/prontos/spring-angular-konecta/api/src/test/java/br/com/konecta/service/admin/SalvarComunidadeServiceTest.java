package br.com.konecta.service.admin;

import br.com.konecta.controller.request.SalvarComunidadeRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.ComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import br.com.konecta.service.comunidade.MontarComunidadeResponseService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SalvarComunidadeServiceTest {

    @InjectMocks
    private SalvarComunidadeService tested;

    @Mock
    private ComunidadeRepository comunidadeRepository;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MontarComunidadeResponseService montarComunidadeResponseService;

    @Test
    void deveCriarComunidade() {
        ComunidadeResponse response = new ComunidadeResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(montarComunidadeResponseService.montar(any(), any())).thenReturn(response);

        assertSame(response, tested.incluir(request()));

        ArgumentCaptor<Comunidade> comunidade = ArgumentCaptor.forClass(Comunidade.class);
        verify(comunidadeRepository).save(comunidade.capture());
        assertEquals("Amantes de Gatos", comunidade.getValue().getNome());
        assertEquals("/gatos/cama.jpg", comunidade.getValue().getCapa());
        assertNull(comunidade.getValue().getDescricao());
        assertNotNull(comunidade.getValue().getDataCriacao());
    }

    @Test
    void deveEditarFotoECapa() {
        Comunidade comunidade = new Comunidade();
        comunidade.setImagem("antiga.jpg");
        ComunidadeResponse response = new ComunidadeResponse();
        when(buscarComunidadeService.buscar(1L)).thenReturn(comunidade);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(montarComunidadeResponseService.montar(comunidade, 1L)).thenReturn(response);

        SalvarComunidadeRequest request = request();
        request.setImagem("  ");

        assertSame(response, tested.editar(1L, request));

        assertEquals("Amantes de Gatos", comunidade.getNome());
        assertNull(comunidade.getImagem());
        assertEquals("/gatos/cama.jpg", comunidade.getCapa());
        verify(comunidadeRepository).save(comunidade);
    }

    @Test
    void deveRetornar404AoEditarComunidadeInexistente() {
        when(buscarComunidadeService.buscar(1L)).thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));

        assertThrows(ResponseStatusException.class, () -> tested.editar(1L, request()));
        verify(comunidadeRepository, never()).save(any());
    }

    private SalvarComunidadeRequest request() {
        SalvarComunidadeRequest request = new SalvarComunidadeRequest();
        request.setNome(" Amantes de Gatos ");
        request.setDescricao("");
        request.setImagem("/gatos/banho-de-sol.jpg");
        request.setCapa("/gatos/cama.jpg");
        return request;
    }
}
