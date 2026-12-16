package br.com.konecta.validator;

import br.com.konecta.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
@RequiredArgsConstructor
public class EmailUnicoValidator {

    static final String EMAIL_JA_CADASTRADO = "Já existe um usuário cadastrado com este e-mail";

    private final UsuarioRepository usuarioRepository;

    public void validar(String email) {
        if (usuarioRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, EMAIL_JA_CADASTRADO);
        }
    }
}
