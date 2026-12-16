package br.com.konecta.service.mensagem;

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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarConversaServiceTest {

    @InjectMocks
    private ListarConversaService tested;

    @Mock
    private MensagemRepository mensagemRepository;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarHistoricoDoMaisRecenteParaOMaisAntigo() {
        Mensagem mensagem = new Mensagem();
        mensagem.setId(4L);
        mensagem.setRemetente(usuario(2L));
        mensagem.setDestinatario(usuario(1L));
        when(usuarioRepository.existsByIdAndRole(2L, Role.USER)).thenReturn(true);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(mensagemRepository.buscarConversa(eq(1L), eq(2L), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(mensagem)));

        Page<MensagemResponse> pagina = tested.listar(2L, PageRequest.of(1, 20));

        assertEquals(4L, pagina.getContent().get(0).getId());
        verify(mensagemRepository).buscarConversa(eq(1L), eq(2L), pageableCaptor.capture());
        assertEquals(1, pageableCaptor.getValue().getPageNumber());
        assertEquals(Sort.by(Sort.Direction.DESC, "id"), pageableCaptor.getValue().getSort());
    }

    @Test
    void deveRetornar404QuandoUsuarioNaoExiste() {
        when(usuarioRepository.existsByIdAndRole(99L, Role.USER)).thenReturn(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.listar(99L, PageRequest.of(0, 20)));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(mensagemRepository, never()).buscarConversa(anyLong(), anyLong(), any());
    }

    private Usuario usuario(Long id) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        return usuario;
    }
}
