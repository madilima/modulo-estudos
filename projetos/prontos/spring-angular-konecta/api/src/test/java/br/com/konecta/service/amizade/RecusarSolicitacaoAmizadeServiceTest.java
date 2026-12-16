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
class RecusarSolicitacaoAmizadeServiceTest {

    @InjectMocks
    private RecusarSolicitacaoAmizadeService tested;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveRecusarSolicitacaoRecebida() {
        Amizade amizade = new Amizade();
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(amizadeRepository.findByIdAndDestinatarioIdAndStatus(10L, 7L, StatusAmizade.PENDENTE))
                .thenReturn(Optional.of(amizade));

        tested.recusar(10L);

        verify(amizadeRepository).delete(amizade);
    }

    @Test
    void deveRetornarNaoEncontradoQuandoSolicitacaoNaoForDoUsuario() {
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(amizadeRepository.findByIdAndDestinatarioIdAndStatus(10L, 7L, StatusAmizade.PENDENTE))
                .thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.recusar(10L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        assertEquals(RecusarSolicitacaoAmizadeService.NAO_ENCONTRADA, erro.getReason());
        verify(amizadeRepository, never()).delete(any());
    }
}
