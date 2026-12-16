package br.com.konecta.validator;

import br.com.konecta.repository.MembroComunidadeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
@RequiredArgsConstructor
public class MembroComunidadeValidator {

    static final String NAO_E_MEMBRO = "Entre na comunidade para publicar";
    static final String JA_E_MEMBRO = "Você já participa desta comunidade";
    static final String USUARIO_JA_E_MEMBRO = "O usuário já participa desta comunidade";

    private final MembroComunidadeRepository membroComunidadeRepository;

    /** Só quem participa pode publicar na comunidade (403). */
    public void validarMembro(Long comunidadeId, Long usuarioId) {
        if (!membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(comunidadeId, usuarioId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, NAO_E_MEMBRO);
        }
    }

    /** O próprio usuário tentando entrar de novo (409). */
    public void validarNaoMembro(Long comunidadeId, Long usuarioId) {
        if (membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(comunidadeId, usuarioId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, JA_E_MEMBRO);
        }
    }

    /** O admin adicionando alguém que já participa (409). */
    public void validarUsuarioNaoMembro(Long comunidadeId, Long usuarioId) {
        if (membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(comunidadeId, usuarioId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, USUARIO_JA_E_MEMBRO);
        }
    }
}
