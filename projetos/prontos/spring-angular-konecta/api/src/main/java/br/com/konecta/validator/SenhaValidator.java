package br.com.konecta.validator;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;

@Component
public class SenhaValidator {

    static final String SENHA_MUITO_LONGA = "A senha deve ter no máximo 72 caracteres";
    private static final int LIMITE_BYTES_BCRYPT = 72;

    public void validar(String senha) {
        if (senha.getBytes(StandardCharsets.UTF_8).length > LIMITE_BYTES_BCRYPT) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, SENHA_MUITO_LONGA);
        }
    }
}
