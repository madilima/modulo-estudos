package br.com.konecta.validator;

import br.com.konecta.repository.UsuarioRepository;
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
class EmailUnicoValidatorTest {

    @InjectMocks
    private EmailUnicoValidator tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Test
    void deveAceitarEmailNaoCadastrado() {
        when(usuarioRepository.existsByEmailIgnoreCase("novo@konecta.com")).thenReturn(false);

        assertDoesNotThrow(() -> tested.validar("novo@konecta.com"));
    }

    @Test
    void deveRecusarEmailJaCadastrado() {
        when(usuarioRepository.existsByEmailIgnoreCase("ana@konecta.com")).thenReturn(true);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.validar("ana@konecta.com"));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        assertEquals(EmailUnicoValidator.EMAIL_JA_CADASTRADO, erro.getReason());
    }
}
