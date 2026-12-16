package br.com.konecta.service.amizade;

import br.com.konecta.controller.response.SolicitacaoAmizadeResponse;
import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarSolicitacoesAmizadeServiceTest {

    @InjectMocks
    private ListarSolicitacoesAmizadeService tested;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveListarSolicitacoesPendentesRecebidas() {
        Usuario solicitante = new Usuario();
        solicitante.setId(3L);
        solicitante.setNomeCompleto("Elisa Rocha");

        Amizade amizade = new Amizade();
        amizade.setId(9L);
        amizade.setSolicitante(solicitante);
        amizade.setDataSolicitacao(LocalDateTime.of(2026, 11, 27, 9, 0));

        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(amizadeRepository.findByDestinatarioIdAndStatusOrderByDataSolicitacaoDesc(1L, StatusAmizade.PENDENTE))
                .thenReturn(List.of(amizade));

        List<SolicitacaoAmizadeResponse> response = tested.listar();

        assertEquals(1, response.size());
        assertEquals(9L, response.get(0).getId());
        assertEquals("Elisa Rocha", response.get(0).getSolicitante().getNomeCompleto());
    }
}
