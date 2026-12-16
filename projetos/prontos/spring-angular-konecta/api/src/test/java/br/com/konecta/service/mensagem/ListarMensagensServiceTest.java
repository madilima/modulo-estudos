package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.domain.Mensagem;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MensagemRepository;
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

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarMensagensServiceTest {

    @InjectMocks
    private ListarMensagensService tested;

    @Mock
    private MensagemRepository mensagemRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Captor
    private ArgumentCaptor<Pageable> pageableCaptor;

    @Test
    void deveListarMensagensDoMaisRecenteParaOMaisAntigo() {
        Mensagem mensagem = new Mensagem();
        mensagem.setId(7L);
        mensagem.setRemetente(usuario(2L));
        mensagem.setDestinatario(usuario(1L));
        mensagem.setConteudo("Oi!");
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(mensagemRepository.buscarDoUsuario(eq(1L), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(mensagem)));

        Page<MensagemResponse> pagina = tested.listar(PageRequest.of(1, 5));

        assertEquals(7L, pagina.getContent().get(0).getId());
        assertEquals("Oi!", pagina.getContent().get(0).getConteudo());

        verify(mensagemRepository).buscarDoUsuario(eq(1L), pageableCaptor.capture());
        Pageable usado = pageableCaptor.getValue();
        assertEquals(1, usado.getPageNumber());
        assertEquals(5, usado.getPageSize());
        assertEquals(Sort.by(Sort.Direction.DESC, "dataEnvio").and(Sort.by(Sort.Direction.DESC, "id")),
                usado.getSort());
    }

    private Usuario usuario(Long id) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        return usuario;
    }
}
