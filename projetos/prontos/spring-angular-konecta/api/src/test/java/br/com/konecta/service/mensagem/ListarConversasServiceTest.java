package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.ConversaResponse;
import br.com.konecta.domain.Mensagem;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MensagemRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarConversasServiceTest {

    @InjectMocks
    private ListarConversasService tested;

    @Mock
    private MensagemRepository mensagemRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveMostrarAOutraPessoaDeCadaConversa() {
        Usuario eu = usuario(1L);
        Mensagem recebida = mensagem(10L, usuario(2L), eu, "Oi!");
        Mensagem enviada = mensagem(9L, eu, usuario(3L), "Tudo bem?");
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(mensagemRepository.buscarUltimasDasConversas(1L)).thenReturn(List.of(recebida, enviada));

        List<ConversaResponse> conversas = tested.listar();

        assertEquals(2, conversas.size());
        assertEquals(2L, conversas.get(0).getAmigo().getId());
        assertEquals("Oi!", conversas.get(0).getUltimaMensagem().getConteudo());
        assertEquals(3L, conversas.get(1).getAmigo().getId());
        assertEquals(9L, conversas.get(1).getUltimaMensagem().getId());
    }

    private Mensagem mensagem(Long id, Usuario remetente, Usuario destinatario, String conteudo) {
        Mensagem mensagem = new Mensagem();
        mensagem.setId(id);
        mensagem.setRemetente(remetente);
        mensagem.setDestinatario(destinatario);
        mensagem.setConteudo(conteudo);
        return mensagem;
    }

    private Usuario usuario(Long id) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        return usuario;
    }
}
