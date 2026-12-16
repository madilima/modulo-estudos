package br.com.konecta.validator;

import br.com.konecta.domain.Usuario;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
public class PermissaoValidator {

    static final String SEM_PERMISSAO_POSTAR = "Você não tem permissão para postar";
    static final String SEM_PERMISSAO_CURTIR = "Você não tem permissão para curtir ou descurtir posts";
    static final String SEM_PERMISSAO_COMENTAR = "Você não tem permissão para comentar";
    static final String SEM_PERMISSAO_SOLICITAR = "Você não tem permissão para enviar solicitações de amizade";

    public void validarPostar(Usuario usuario) {
        validar(usuario.isPermitePostar(), SEM_PERMISSAO_POSTAR);
    }

    public void validarCurtir(Usuario usuario) {
        validar(usuario.isPermiteCurtir(), SEM_PERMISSAO_CURTIR);
    }

    public void validarComentar(Usuario usuario) {
        validar(usuario.isPermiteComentar(), SEM_PERMISSAO_COMENTAR);
    }

    public void validarSolicitarAmizade(Usuario usuario) {
        validar(usuario.isPermiteSolicitarAmizade(), SEM_PERMISSAO_SOLICITAR);
    }

    private void validar(boolean permitido, String mensagem) {
        if (!permitido) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, mensagem);
        }
    }
}
