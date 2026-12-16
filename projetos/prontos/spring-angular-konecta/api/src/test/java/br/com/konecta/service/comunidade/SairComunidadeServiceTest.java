package br.com.konecta.service.comunidade;

import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.repository.MembroComunidadeRepository;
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
class SairComunidadeServiceTest {

    @InjectMocks
    private SairComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Test
    void deveSairDaComunidade() {
        MembroComunidade membro = new MembroComunidade();
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(membroComunidadeRepository.findByComunidadeIdAndUsuarioId(1L, 7L)).thenReturn(Optional.of(membro));

        tested.sair(1L);

        verify(buscarComunidadeService).buscar(1L);
        verify(membroComunidadeRepository).delete(membro);
    }

    @Test
    void deveRetornar404QuandoNaoParticipa() {
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(membroComunidadeRepository.findByComunidadeIdAndUsuarioId(1L, 7L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.sair(1L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        assertEquals(SairComunidadeService.NAO_PARTICIPA, erro.getReason());
        verify(membroComunidadeRepository, never()).delete(any());
    }
}
