package br.com.konecta.service.comunidade;

import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.ComunidadeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BuscarComunidadeServiceTest {

    @InjectMocks
    private BuscarComunidadeService tested;

    @Mock
    private ComunidadeRepository comunidadeRepository;

    @Test
    void deveBuscarComunidade() {
        Comunidade comunidade = new Comunidade();
        when(comunidadeRepository.findById(1L)).thenReturn(Optional.of(comunidade));

        assertSame(comunidade, tested.buscar(1L));
    }

    @Test
    void deveRetornar404QuandoNaoExiste() {
        when(comunidadeRepository.findById(1L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.buscar(1L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        assertEquals(BuscarComunidadeService.COMUNIDADE_NAO_ENCONTRADA, erro.getReason());
    }
}
