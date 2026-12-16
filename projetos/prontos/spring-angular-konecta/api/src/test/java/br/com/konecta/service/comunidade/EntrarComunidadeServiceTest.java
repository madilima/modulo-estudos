package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.MembroComunidadeValidator;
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
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EntrarComunidadeServiceTest {

    @InjectMocks
    private EntrarComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MembroComunidadeValidator membroComunidadeValidator;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Mock
    private MontarComunidadeResponseService montarComunidadeResponseService;

    @Test
    void deveEntrarNaComunidade() {
        Comunidade comunidade = new Comunidade();
        Usuario usuario = usuario();
        ComunidadeResponse response = new ComunidadeResponse();
        when(buscarComunidadeService.buscar(1L)).thenReturn(comunidade);
        when(usuarioAutenticadoService.get()).thenReturn(usuario);
        when(montarComunidadeResponseService.montar(comunidade, 7L)).thenReturn(response);

        assertSame(response, tested.entrar(1L));

        ArgumentCaptor<MembroComunidade> membro = ArgumentCaptor.forClass(MembroComunidade.class);
        verify(membroComunidadeRepository).save(membro.capture());
        assertSame(comunidade, membro.getValue().getComunidade());
        assertSame(usuario, membro.getValue().getUsuario());
        assertNotNull(membro.getValue().getDataEntrada());
    }

    @Test
    void deveRetornar409QuandoJaParticipa() {
        when(buscarComunidadeService.buscar(1L)).thenReturn(new Comunidade());
        when(usuarioAutenticadoService.get()).thenReturn(usuario());
        doThrow(new ResponseStatusException(HttpStatus.CONFLICT)).when(membroComunidadeValidator).validarNaoMembro(1L, 7L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.entrar(1L));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        verify(membroComunidadeRepository, never()).save(any());
    }

    private Usuario usuario() {
        Usuario usuario = new Usuario();
        usuario.setId(7L);
        return usuario;
    }
}
