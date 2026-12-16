package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.MembroComunidadeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MontarComunidadeResponseServiceTest {

    @InjectMocks
    private MontarComunidadeResponseService tested;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Test
    void deveMontarComTotalDeMembrosESeParticipa() {
        Comunidade comunidade = new Comunidade();
        comunidade.setId(3L);
        comunidade.setNome("Clube do Livro");
        when(membroComunidadeRepository.countByComunidadeId(3L)).thenReturn(6L);
        when(membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(3L, 7L)).thenReturn(true);

        ComunidadeResponse response = tested.montar(comunidade, 7L);

        assertEquals(3L, response.getId());
        assertEquals("Clube do Livro", response.getNome());
        assertEquals(6L, response.getTotalMembros());
        assertTrue(response.isMembro());
    }
}
