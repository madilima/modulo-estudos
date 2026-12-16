package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.ComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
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
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarComunidadesServiceTest {

    @InjectMocks
    private ListarComunidadesService tested;

    @Mock
    private ComunidadeRepository comunidadeRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Mock
    private MontarComunidadeResponseService montarComunidadeResponseService;

    @Test
    void deveListarPorNomeComABuscaSemEspacos() {
        Comunidade comunidade = new Comunidade();
        ComunidadeResponse response = new ComunidadeResponse();
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(comunidadeRepository.buscarPorNome(eq("gato"), any())).thenReturn(new PageImpl<>(List.of(comunidade)));
        when(montarComunidadeResponseService.montar(comunidade, 7L)).thenReturn(response);

        Page<ComunidadeResponse> pagina = tested.listar("  gato ", PageRequest.of(1, 5));

        assertSame(response, pagina.getContent().get(0));

        ArgumentCaptor<Pageable> pageable = ArgumentCaptor.forClass(Pageable.class);
        verify(comunidadeRepository).buscarPorNome(eq("gato"), pageable.capture());
        assertEquals(1, pageable.getValue().getPageNumber());
        assertEquals(5, pageable.getValue().getPageSize());
        assertEquals(Sort.by("nome").and(Sort.by("id")), pageable.getValue().getSort());
    }

    @Test
    void deveListarTodasSemBusca() {
        when(usuarioAutenticadoService.getId()).thenReturn(7L);
        when(comunidadeRepository.buscarPorNome(eq(""), any())).thenReturn(Page.empty());

        assertEquals(0, tested.listar(null, PageRequest.of(0, 12)).getTotalElements());
    }
}
