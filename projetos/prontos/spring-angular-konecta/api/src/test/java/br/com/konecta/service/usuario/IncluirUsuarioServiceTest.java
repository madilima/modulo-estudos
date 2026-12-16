package br.com.konecta.service.usuario;

import br.com.konecta.controller.request.IncluirUsuarioRequest;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.validator.EmailUnicoValidator;
import br.com.konecta.validator.SenhaValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;

import static org.mockito.Mockito.doThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class IncluirUsuarioServiceTest {

    @InjectMocks
    private IncluirUsuarioService tested;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private EmailUnicoValidator emailUnicoValidator;

    @Mock
    private SenhaValidator senhaValidator;

    @Captor
    private ArgumentCaptor<Usuario> usuarioCaptor;

    @Test
    void deveIncluirUsuarioComSenhaCriptografada() {
        IncluirUsuarioRequest request = request("minhaSenha123");
        when(passwordEncoder.encode("minhaSenha123")).thenReturn("senha-criptografada");

        UsuarioResponse response = tested.incluir(request);

        verify(usuarioRepository).save(usuarioCaptor.capture());
        Usuario salvo = usuarioCaptor.getValue();
        assertEquals("ana@konecta.com", salvo.getEmail());
        assertEquals("senha-criptografada", salvo.getSenha());
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertEquals("ana@konecta.com", response.getEmail());
        verify(emailUnicoValidator).validar("ana@konecta.com");
        verify(senhaValidator).validar("minhaSenha123");
    }

    @Test
    void deveRetornar409QuandoEmailJaCadastrado() {
        doThrow(new ResponseStatusException(HttpStatus.CONFLICT)).when(emailUnicoValidator).validar("ana@konecta.com");

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.incluir(request("minhaSenha123")));

        assertEquals(HttpStatus.CONFLICT, erro.getStatusCode());
        verify(usuarioRepository, never()).save(any());
    }

    @Test
    void deveRetornar400QuandoSenhaPassaDe72Bytes() {
        String senha = "é".repeat(40);
        doThrow(new ResponseStatusException(HttpStatus.BAD_REQUEST)).when(senhaValidator).validar(senha);

        ResponseStatusException erro = assertThrows(ResponseStatusException.class,
                () -> tested.incluir(request(senha)));

        assertEquals(HttpStatus.BAD_REQUEST, erro.getStatusCode());
        verify(usuarioRepository, never()).save(any());
    }

    private IncluirUsuarioRequest request(String senha) {
        IncluirUsuarioRequest request = new IncluirUsuarioRequest();
        request.setNomeCompleto("Ana Souza");
        request.setEmail("Ana@Konecta.com");
        request.setDataNascimento(LocalDate.of(1998, 3, 15));
        request.setSenha(senha);
        return request;
    }
}
