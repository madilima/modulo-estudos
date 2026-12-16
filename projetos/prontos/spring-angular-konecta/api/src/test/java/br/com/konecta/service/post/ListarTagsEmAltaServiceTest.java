package br.com.konecta.service.post;

import br.com.konecta.controller.response.TagEmAltaResponse;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageRequest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListarTagsEmAltaServiceTest {

    @InjectMocks
    private ListarTagsEmAltaService tested;

    @Mock
    private PostRepository postRepository;

    @Mock
    private UsuarioAutenticadoService usuarioAutenticadoService;

    @Test
    void deveListarAsTagsMaisUsadasNoFeed() {
        List<TagEmAltaResponse> tags = List.of(new TagEmAltaResponse("cafe", 4L), new TagEmAltaResponse("vinil", 2L));
        when(usuarioAutenticadoService.getId()).thenReturn(1L);
        when(postRepository.buscarTagsEmAlta(1L, StatusAmizade.ACEITA,
                PageRequest.of(0, ListarTagsEmAltaService.LIMITE))).thenReturn(tags);

        assertSame(tags, tested.listar());
    }
}
