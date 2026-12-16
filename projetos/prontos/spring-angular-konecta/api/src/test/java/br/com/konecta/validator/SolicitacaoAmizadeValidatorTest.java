package br.com.konecta.validator;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.AmizadeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SolicitacaoAmizadeValidatorTest {

    @InjectMocks
    private SolicitacaoAmizadeValidator tested;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Test
    void deveAceitarDestinatarioDiferenteDoSolicitante() {
        assertDoesNotThrow(() -> tested.validarDestinatario(1L, 2L));
    }

    @Test
    void deveRecusarSolicitacaoParaSiMesmo() {
        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarDestinatario(1L, 1L));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        assertEquals(SolicitacaoAmizadeValidator.PARA_SI_MESMO, erro.getReason());
    }

    @Test
    void deveAceitarQuandoNaoHouverVinculo() {
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.empty());

        assertDoesNotThrow(() -> tested.validarVinculo(1L, 2L));
    }

    @Test
    void deveRecusarQuandoJaForemAmigos() {
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.of(amizade(StatusAmizade.ACEITA)));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarVinculo(1L, 2L));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        assertEquals(SolicitacaoAmizadeValidator.JA_SAO_AMIGOS, erro.getReason());
    }

    @Test
    void deveRecusarQuandoHouverSolicitacaoPendente() {
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.of(amizade(StatusAmizade.PENDENTE)));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarVinculo(1L, 2L));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        assertEquals(SolicitacaoAmizadeValidator.SOLICITACAO_PENDENTE, erro.getReason());
    }

    private Amizade amizade(StatusAmizade status) {
        Amizade amizade = new Amizade();
        amizade.setStatus(status);
        return amizade;
    }
}
