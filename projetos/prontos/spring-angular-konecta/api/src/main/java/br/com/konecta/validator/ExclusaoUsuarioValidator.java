package br.com.konecta.validator;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
public class ExclusaoUsuarioValidator {

    static final String PROPRIA_CONTA = "Não é possível excluir a sua própria conta";

    public void validar(Long adminId, Long usuarioId) {
        if (adminId.equals(usuarioId)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, PROPRIA_CONTA);
        }
    }
}
