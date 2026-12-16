package br.com.konecta.service.amizade;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.AmizadeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class VerificarAmizadeServiceTest {

    @InjectMocks
    private VerificarAmizadeService tested;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Test
    void deveSerAmigoQuandoAmizadeForAceita() {
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.of(amizade(StatusAmizade.ACEITA)));

        assertTrue(tested.saoAmigos(1L, 2L));
    }

    @Test
    void naoDeveSerAmigoQuandoSolicitacaoEstiverPendente() {
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.of(amizade(StatusAmizade.PENDENTE)));

        assertFalse(tested.saoAmigos(1L, 2L));
    }

    @Test
    void naoDeveSerAmigoQuandoNaoHouverVinculo() {
        when(amizadeRepository.buscarEntre(1L, 2L)).thenReturn(Optional.empty());

        assertFalse(tested.saoAmigos(1L, 2L));
    }

    private Amizade amizade(StatusAmizade status) {
        Amizade amizade = new Amizade();
        amizade.setStatus(status);
        return amizade;
    }
}
