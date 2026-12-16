package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DetalharComunidadeServiceTest {

    @InjectMocks
    private DetalharComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MontarComunidadeResponseService montarComunidadeResponseService;

    @Test
    void deveDetalharComunidade() {
        Comunidade comunidade = new Comunidade();
        ComunidadeResponse response = new ComunidadeResponse();
        when(buscarComunidadeService.buscar(1L)).thenReturn(comunidade);
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(montarComunidadeResponseService.montar(comunidade, 7L)).thenReturn(response);

        assertSame(response, tested.detalhar(1L));
    }
}
