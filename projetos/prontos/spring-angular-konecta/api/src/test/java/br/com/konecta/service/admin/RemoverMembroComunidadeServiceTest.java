package br.com.konecta.service.admin;

import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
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
class RemoverMembroComunidadeServiceTest {

    @InjectMocks
    private RemoverMembroComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Test
    void deveRemoverMembro() {
        MembroComunidade membro = new MembroComunidade();
        when(membroComunidadeRepository.findByComunidadeIdAndUsuarioId(1L, 2L)).thenReturn(Optional.of(membro));

        tested.remover(1L, 2L);

        verify(buscarComunidadeService).buscar(1L);
        verify(membroComunidadeRepository).delete(membro);
    }

    @Test
    void deveRetornar404QuandoNaoParticipa() {
        when(membroComunidadeRepository.findByComunidadeIdAndUsuarioId(1L, 2L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.remover(1L, 2L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(membroComunidadeRepository, never()).delete(any());
    }
}
