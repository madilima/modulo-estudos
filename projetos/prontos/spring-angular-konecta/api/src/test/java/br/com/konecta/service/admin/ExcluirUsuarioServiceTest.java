package br.com.konecta.service.admin;

import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.ExclusaoUsuarioValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.mockito.Mockito.doThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.inOrder;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExcluirUsuarioServiceTest {

    @InjectMocks
    private ExcluirUsuarioService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private CurtidaRepository curtidaRepository;

    @Mock
    private ComentarioRepository comentarioRepository;

    @Mock
    private PostRepository postRepository;

    @Mock
    private AmizadeRepository amizadeRepository;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private ExclusaoUsuarioValidator exclusaoUsuarioValidator;

    @Test
    void deveExcluirUsuarioEVinculos() {
        Usuario usuario = new Usuario();
        usuario.setId(2L);
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(usuario));

        tested.excluir(2L);

        InOrder ordem = inOrder(curtidaRepository, comentarioRepository, postRepository, amizadeRepository,
                membroComunidadeRepository, usuarioRepository);
        ordem.verify(curtidaRepository).deleteByUsuarioId(2L);
        ordem.verify(curtidaRepository).deleteByPostAutorId(2L);
        ordem.verify(comentarioRepository).deleteByAutorId(2L);
        ordem.verify(comentarioRepository).deleteByPostAutorId(2L);
        ordem.verify(postRepository).deleteByAutorId(2L);
        ordem.verify(amizadeRepository).deleteBySolicitanteIdOrDestinatarioId(2L, 2L);
        ordem.verify(membroComunidadeRepository).deleteByUsuarioId(2L);
        ordem.verify(usuarioRepository).delete(usuario);
    }

    @Test
    void naoDeveExcluirAPropriaConta() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        doThrow(new ResponseStatusException(HttpStatus.BAD_REQUEST)).when(exclusaoUsuarioValidator).validar(1L, 1L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.excluir(1L));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        verifyNoInteractions(usuarioRepository, curtidaRepository, comentarioRepository, postRepository,
                amizadeRepository);
    }

    @Test
    void deveRetornarNaoEncontradoParaAdminOuInexistente() {
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(usuarioRepository.findByIdAndRole(5L, Role.USER)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.excluir(5L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verifyNoInteractions(curtidaRepository, comentarioRepository, postRepository, amizadeRepository);
    }
}
