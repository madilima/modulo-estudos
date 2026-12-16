package br.com.konecta.service.amizade;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.PermissaoValidator;
import br.com.konecta.validator.SolicitacaoAmizadeValidator;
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
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EnviarSolicitacaoAmizadeServiceTest {

    @InjectMocks
    private EnviarSolicitacaoAmizadeService tested;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private PermissaoValidator permissaoValidator;

    @Mock
    private SolicitacaoAmizadeValidator solicitacaoAmizadeValidator;

    @Captor
    private ArgumentCaptor<Amizade> amizadeCaptor;

    @Test
    void deveEnviarSolicitacaoPendente() {
        Usuario solicitante = usuario(1L);
        Usuario destinatario = usuario(2L);
        when(usuarioAutenticadoService.get()).thenReturn(solicitante);
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(destinatario));

        tested.enviar(2L);

        verify(permissaoValidator).validarSolicitarAmizade(solicitante);
        verify(solicitacaoAmizadeValidator).validarDestinatario(1L, 2L);
        verify(solicitacaoAmizadeValidator).validarVinculo(1L, 2L);
        verify(amizadeRepository).save(amizadeCaptor.capture());
        Amizade amizade = amizadeCaptor.getValue();
        assertSame(solicitante, amizade.getSolicitante());
        assertSame(destinatario, amizade.getDestinatario());
        assertEquals(StatusAmizade.PENDENTE, amizade.getStatus());
        assertNotNull(amizade.getDataSolicitacao());
    }

    @Test
    void naoDeveEnviarSolicitacaoSemPermissao() {
        Usuario solicitante = usuario(1L);
        when(usuarioAutenticadoService.get()).thenReturn(solicitante);
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN))
                .when(permissaoValidator).validarSolicitarAmizade(solicitante);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.enviar(2L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        verifyNoInteractions(usuarioRepository, amizadeRepository, solicitacaoAmizadeValidator);
    }

    @Test
    void naoDeveEnviarSolicitacaoParaSiMesmo() {
        when(usuarioAutenticadoService.get()).thenReturn(usuario(1L));
        doThrow(new ResponseStatusException(HttpStatus.BAD_REQUEST))
                .when(solicitacaoAmizadeValidator).validarDestinatario(1L, 1L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.enviar(1L));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        verifyNoInteractions(usuarioRepository, amizadeRepository);
    }

    @Test
    void deveRetornarNaoEncontradoQuandoDestinatarioNaoExistirOuForAdmin() {
        when(usuarioAutenticadoService.get()).thenReturn(usuario(2L));
        when(usuarioRepository.findByIdAndRole(1L, Role.USER)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.enviar(1L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(solicitacaoAmizadeValidator, never()).validarVinculo(any(), any());
        verifyNoInteractions(amizadeRepository);
    }

    @Test
    void naoDeveEnviarSolicitacaoQuandoJaHouverVinculo() {
        when(usuarioAutenticadoService.get()).thenReturn(usuario(1L));
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(usuario(2L)));
        doThrow(new ResponseStatusException(HttpStatus.CONFLICT))
                .when(solicitacaoAmizadeValidator).validarVinculo(1L, 2L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.enviar(2L));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        verify(amizadeRepository, never()).save(any());
    }

    private Usuario usuario(Long id) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        return usuario;
    }
}
