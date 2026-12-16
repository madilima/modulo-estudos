package br.com.konecta.validator;

import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.AmizadeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

@Component
@RequiredArgsConstructor
public class SolicitacaoAmizadeValidator {

    static final String PARA_SI_MESMO = "Não é possível enviar solicitação de amizade para você mesmo";
    static final String JA_SAO_AMIGOS = "Vocês já são amigos";
    static final String SOLICITACAO_PENDENTE = "Já existe uma solicitação de amizade pendente entre vocês";

    private final AmizadeRepository amizadeRepository;

    public void validarDestinatario(Long solicitanteId, Long destinatarioId) {
        if (solicitanteId.equals(destinatarioId)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, PARA_SI_MESMO);
        }
    }

    public void validarVinculo(Long solicitanteId, Long destinatarioId) {
        amizadeRepository.buscarEntre(solicitanteId, destinatarioId).ifPresent(amizade -> {
            if (amizade.getStatus() == StatusAmizade.ACEITA) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, JA_SAO_AMIGOS);
            }
            throw new ResponseStatusException(HttpStatus.CONFLICT, SOLICITACAO_PENDENTE);
        });
    }
}
