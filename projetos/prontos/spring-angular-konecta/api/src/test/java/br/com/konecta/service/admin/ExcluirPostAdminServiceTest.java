package br.com.konecta.service.admin;

import br.com.konecta.domain.Post;
import br.com.konecta.repository.PostRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExcluirPostAdminServiceTest {

    @InjectMocks
    private ExcluirPostAdminService tested;

    @Mock
    private PostRepository postRepository;

    @Test
    void deveExcluirPostDeQualquerPessoa() {
        Post post = new Post();
        when(postRepository.findById(10L)).thenReturn(Optional.of(post));

        tested.excluir(10L);

        verify(postRepository).delete(post);
    }

    @Test
    void deveRetornar404QuandoPostNaoExiste() {
        when(postRepository.findById(10L)).thenReturn(Optional.empty());

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.excluir(10L));

        assertEquals(HttpStatus.NOT_FOUND, erro.getStatusCode());
        verify(postRepository, never()).delete(any());
    }
}
