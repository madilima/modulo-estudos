package br.com.konecta.service.mensagem;

import br.com.konecta.controller.request.EnviarMensagemRequest;
import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.domain.Mensagem;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MensagemRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EnviarMensagemServiceTest {

    @InjectMocks
    private EnviarMensagemService tested;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private MensagemRepository mensagemRepository;

    @Captor
    private ArgumentCaptor<Mensagem> mensagemCaptor;

    @Test
    void deveEnviarMensagemParaQualquerUsuario() {
        Usuario eu = usuario(1L);
        Usuario amigo = usuario(2L);
        when(usuarioAutenticadoService.get()).thenReturn(eu);
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(amigo));

        MensagemResponse response = tested.enviar(2L, request("  Oi, tudo bem?  "));

        verify(mensagemRepository).save(mensagemCaptor.capture());
        Mensagem salva = mensagemCaptor.getValue();
        assertSame(eu, salva.getRemetente());
        assertSame(amigo, salva.getDestinatario());
        assertEquals("Oi, tudo bem?", salva.getConteudo());
        assertNotNull(salva.getDataEnvio());
        assertEquals("Oi, tudo bem?", response.getConteudo());
        assertEquals(2L, response.getDestinatario().getId());
    }

    @Test
    void deveRetornar400QuandoEnviaParaSiMesmo() {
        when(usuarioAutenticadoService.get()).thenReturn(usuario(1L));
        when(usuarioRepository.findByIdAndRole(1L, Role.USER)).thenReturn(Optional.of(usuario(1L)));

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.enviar(1L, request("Oi")));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        assertEquals(EnviarMensagemService.PARA_SI_MESMO, erro.getReason());
        verify(mensagemRepository, never()).save(any());
    }

    @Test
    void deveRetornar404QuandoDestinatarioNaoExiste() {
        when(usuarioAutenticadoService.get()).thenReturn(usuario(1L));
        when(usuarioRepository.findByIdAndRole(99L, Role.USER)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.enviar(99L, request("Oi")));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(mensagemRepository, never()).save(any());
    }

    private Usuario usuario(Long id) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        usuario.setNomeCompleto("Usuário " + id);
        return usuario;
    }

    private EnviarMensagemRequest request(String conteudo) {
        EnviarMensagemRequest request = new EnviarMensagemRequest();
        request.setConteudo(conteudo);
        return request;
    }
}
