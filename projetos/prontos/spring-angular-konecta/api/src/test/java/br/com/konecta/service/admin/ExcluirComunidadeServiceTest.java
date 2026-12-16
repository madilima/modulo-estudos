package br.com.konecta.service.admin;

import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.repository.ComunidadeRepository;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.inOrder;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExcluirComunidadeServiceTest {

    @InjectMocks
    private ExcluirComunidadeService tested;

    @Mock
    private BuscarComunidadeService buscarComunidadeService;

    @Mock
    private CurtidaRepository curtidaRepository;

    @Mock
    private ComentarioRepository comentarioRepository;

    @Mock
    private PostRepository postRepository;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Mock
    private ComunidadeRepository comunidadeRepository;

    @Test
    void deveExcluirComunidadeComPostsEMembros() {
        Comunidade comunidade = new Comunidade();
        when(buscarComunidadeService.buscar(1L)).thenReturn(comunidade);

        tested.excluir(1L);

        InOrder ordem = inOrder(curtidaRepository, comentarioRepository, postRepository, membroComunidadeRepository,
                comunidadeRepository);
        ordem.verify(curtidaRepository).deleteByPostComunidadeId(1L);
        ordem.verify(comentarioRepository).deleteByPostComunidadeId(1L);
        ordem.verify(postRepository).deleteByComunidadeId(1L);
        ordem.verify(membroComunidadeRepository).deleteByComunidadeId(1L);
        ordem.verify(comunidadeRepository).delete(comunidade);
    }

    @Test
    void deveRetornar404QuandoNaoExiste() {
        when(buscarComunidadeService.buscar(1L)).thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));

        assertThrows(ResponseStatusException.class, () -> tested.excluir(1L));
        verifyNoInteractions(curtidaRepository, comentarioRepository, postRepository, membroComunidadeRepository,
                comunidadeRepository);
    }
}
