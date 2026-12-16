package br.com.konecta.controller;

import br.com.konecta.controller.request.EnviarMensagemRequest;
import br.com.konecta.controller.response.ConversaResponse;
import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.service.mensagem.EnviarMensagemService;
import br.com.konecta.service.mensagem.ListarConversaService;
import br.com.konecta.service.mensagem.ListarConversasService;
import br.com.konecta.service.mensagem.ListarMensagensService;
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
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MensagemControllerTest {

    @InjectMocks
    private MensagemController tested;

    @Mock
    private ListarMensagensService listarMensagensService;

    @Mock
    private EnviarMensagemService enviarMensagemService;

    @Mock
    private ListarConversasService listarConversasService;

    @Mock
    private ListarConversaService listarConversaService;

    @Test
    void deveListarMensagens() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<MensagemResponse> pagina = new PageImpl<>(List.of(new MensagemResponse()));
        when(listarMensagensService.listar(pageable)).thenReturn(pagina);

        assertSame(pagina, tested.listar(pageable));
    }

    @Test
    void deveEnviarMensagem() {
        EnviarMensagemRequest request = new EnviarMensagemRequest();
        MensagemResponse response = new MensagemResponse();
        when(enviarMensagemService.enviar(2L, request)).thenReturn(response);

        assertSame(response, tested.enviar(2L, request));
    }

    @Test
    void deveListarConversas() {
        List<ConversaResponse> conversas = List.of(new ConversaResponse());
        when(listarConversasService.listar()).thenReturn(conversas);

        assertSame(conversas, tested.conversas());
    }

    @Test
    void deveListarHistoricoComUmAmigo() {
        Pageable pageable = PageRequest.of(0, 20);
        Page<MensagemResponse> pagina = new PageImpl<>(List.of(new MensagemResponse()));
        when(listarConversaService.listar(2L, pageable)).thenReturn(pagina);

        assertSame(pagina, tested.conversa(2L, pageable));
    }
}
