package br.com.konecta.controller;

import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.controller.response.SolicitacaoAmizadeResponse;
import br.com.konecta.service.amizade.AceitarSolicitacaoAmizadeService;
import br.com.konecta.service.amizade.DesfazerAmizadeService;
import br.com.konecta.service.amizade.EnviarSolicitacaoAmizadeService;
import br.com.konecta.service.amizade.ListarAmigosService;
import br.com.konecta.service.amizade.ListarSolicitacoesAmizadeService;
import br.com.konecta.service.amizade.RecusarSolicitacaoAmizadeService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AmizadeControllerTest {

    @InjectMocks
    private AmizadeController tested;

    @Mock
    private ListarSolicitacoesAmizadeService listarSolicitacoesAmizadeService;

    @Mock
    private EnviarSolicitacaoAmizadeService enviarSolicitacaoAmizadeService;

    @Mock
    private AceitarSolicitacaoAmizadeService aceitarSolicitacaoAmizadeService;

    @Mock
    private RecusarSolicitacaoAmizadeService recusarSolicitacaoAmizadeService;

    @Mock
    private ListarAmigosService listarAmigosService;

    @Mock
    private DesfazerAmizadeService desfazerAmizadeService;

    @Test
    void deveListarSolicitacoesRecebidas() {
        List<SolicitacaoAmizadeResponse> solicitacoes = List.of(new SolicitacaoAmizadeResponse());
        when(listarSolicitacoesAmizadeService.listar()).thenReturn(solicitacoes);

        assertSame(solicitacoes, tested.solicitacoesRecebidas());
    }

    @Test
    void deveEnviarSolicitacao() {
        tested.enviarSolicitacao(2L);

        verify(enviarSolicitacaoAmizadeService).enviar(2L);
    }

    @Test
    void deveAceitarSolicitacao() {
        tested.aceitarSolicitacao(10L);

        verify(aceitarSolicitacaoAmizadeService).aceitar(10L);
    }

    @Test
    void deveRecusarSolicitacao() {
        tested.recusarSolicitacao(10L);

        verify(recusarSolicitacaoAmizadeService).recusar(10L);
    }

    @Test
    void deveListarAmigos() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<ContatoResponse> pagina = new PageImpl<>(List.of(new ContatoResponse()));
        when(listarAmigosService.listar("ana", pageable)).thenReturn(pagina);

        assertSame(pagina, tested.amigos("ana", pageable));
    }

    @Test
    void deveDesfazerAmizade() {
        tested.desfazer(3L);

        verify(desfazerAmizadeService).desfazer(3L);
    }
}
