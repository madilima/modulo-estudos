package br.com.konecta.service.amizade;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DesfazerAmizadeServiceTest {

    @InjectMocks
    private DesfazerAmizadeService tested;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveDesfazerAmizadeAceita() {
        Amizade amizade = amizade(StatusAmizade.ACEITA);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.of(amizade));

        tested.desfazer(2L);

        verify(amizadeRepository).delete(amizade);
    }

    @Test
    void deveRetornarNaoEncontradoQuandoNaoForemAmigos() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.desfazer(2L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(amizadeRepository, never()).delete(any());
    }

    @Test
    void naoDeveDesfazerSolicitacaoPendente() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.of(amizade(StatusAmizade.PENDENTE)));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.desfazer(2L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(amizadeRepository, never()).delete(any());
    }

    private Amizade amizade(StatusAmizade status) {
        Amizade amizade = new Amizade();
        amizade.setStatus(status);
        return amizade;
    }
}
