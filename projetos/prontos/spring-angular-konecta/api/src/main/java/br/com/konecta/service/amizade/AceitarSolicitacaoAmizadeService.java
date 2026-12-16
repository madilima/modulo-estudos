package br.com.konecta.service.amizade;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AceitarSolicitacaoAmizadeService {

    static final String NAO_ENCONTRADA = "Solicitação de amizade não encontrada";

    private final AmizadeRepository amizadeRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional
    public void aceitar(Long solicitacaoId) {
        Long usuarioId = usuarioAutenticadoService.getId();

        // Só quem recebeu a solicitação pode aceitá-la
        Amizade amizade = amizadeRepository
                .findByIdAndDestinatarioIdAndStatus(solicitacaoId, usuarioId, StatusAmizade.PENDENTE)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, NAO_ENCONTRADA));

        amizade.setStatus(StatusAmizade.ACEITA);
        amizade.setDataResposta(LocalDateTime.now());
        amizadeRepository.save(amizade);
    }
}
