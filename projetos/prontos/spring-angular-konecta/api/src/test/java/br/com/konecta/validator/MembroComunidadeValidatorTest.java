package br.com.konecta.validator;

import br.com.konecta.repository.MembroComunidadeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MembroComunidadeValidatorTest {

    @InjectMocks
    private MembroComunidadeValidator tested;

    @Mock
    private MembroComunidadeRepository membroComunidadeRepository;

    @Test
    void devePermitirMembroPublicar() {
        when(membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(1L, 2L)).thenReturn(true);

        assertDoesNotThrow(() -> tested.validarMembro(1L, 2L));
    }

    @Test
    void deveRetornar403QuandoNaoEMembro() {
        when(membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(1L, 2L)).thenReturn(false);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class, () -> tested.validarMembro(1L, 2L));

        assertEquals(HttpStatus.FORBIDDEN, erro.getStatusCode());
        assertEquals(MembroComunidadeValidator.NAO_E_MEMBRO, erro.getReason());
    }

    @Test
    void deveRetornar409QuandoJaParticipa() {
        when(membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(1L, 2L)).thenReturn(true);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validarNaoMembro(1L, 2L));
        ResponseStatusException erroAdmin = assertThrows(ResponseStatusException.class,
                () -> tested.validarUsuarioNaoMembro(1L, 2L));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        assertEquals(MembroComunidadeValidator.JA_E_MEMBRO, erro.getReason());
        assertEquals(MembroComunidadeValidator.USUARIO_JA_E_MEMBRO, erroAdmin.getReason());
    }

    @Test
    void devePermitirEntrarQuemNaoParticipa() {
        when(membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(1L, 2L)).thenReturn(false);

        assertDoesNotThrow(() -> tested.validarNaoMembro(1L, 2L));
        assertDoesNotThrow(() -> tested.validarUsuarioNaoMembro(1L, 2L));
    }
}
