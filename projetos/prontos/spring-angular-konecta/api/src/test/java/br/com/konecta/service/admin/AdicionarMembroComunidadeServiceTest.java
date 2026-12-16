package br.com.konecta.service.admin;

import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import br.com.konecta.validator.MembroComunidadeValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AdicionarMembroComunidadeServiceTest {

    @InjectMocks
    private AdicionarMembroComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private MembroComunidadeValidator membroComunidadeValidator;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Test
    void deveAdicionarMembro() {
        Comunidade comunidade = new Comunidade();
        Usuario usuario = new Usuario();
        usuario.setId(2L);
        usuario.setNomeCompleto("Ana Souza");
        when(buscarComunidadeService.buscar(1L)).thenReturn(comunidade);
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(usuario));

        UsuarioResumoResponse response = tested.adicionar(1L, 2L);

        assertEquals(2L, response.getId());
        ArgumentCaptor<MembroComunidade> membro = ArgumentCaptor.forClass(MembroComunidade.class);
        verify(membroComunidadeRepository).save(membro.capture());
        assertSame(comunidade, membro.getValue().getComunidade());
        assertSame(usuario, membro.getValue().getUsuario());
    }

    @Test
    void deveRetornar404ParaUsuarioInexistenteOuAdmin() {
        when(buscarComunidadeService.buscar(1L)).thenReturn(new Comunidade());
        when(usuarioRepository.findByIdAndRole(9L, Role.USER)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.adicionar(1L, 9L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(membroComunidadeRepository, never()).save(any());
    }

    @Test
    void deveRetornar409QuandoJaParticipa() {
        when(buscarComunidadeService.buscar(1L)).thenReturn(new Comunidade());
        when(usuarioRepository.findByIdAndRole(2L, Role.USER)).thenReturn(Optional.of(new Usuario()));
        doThrow(new ResponseStatusException(HttpStatus.CONFLICT))
                .when(membroComunidadeValidator).validarUsuarioNaoMembro(1L, 2L);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.adicionar(1L, 2L));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        verify(membroComunidadeRepository, never()).save(any());
    }
}
