package br.com.konecta.service.amizade;

import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.AmizadeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VerificarAmizadeService {

    private final AmizadeRepository amizadeRepository;

    public boolean saoAmigos(Long usuarioId, Long outroId) {
        return amizadeRepository.buscarEntre(usuarioId, outroId)
                .filter(amizade -> amizade.getStatus() == StatusAmizade.ACEITA)
                .isPresent();
    }
}
