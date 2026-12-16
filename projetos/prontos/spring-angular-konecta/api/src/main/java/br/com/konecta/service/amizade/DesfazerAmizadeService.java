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

@Service
@RequiredArgsConstructor
public class DesfazerAmizadeService {

    private final AmizadeRepository amizadeRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional
    public void desfazer(Long amigoId) {
        Long usuarioId = usuarioAutenticadoService.getId();

        Amizade amizade = amizadeRepository.buscarEntre(usuarioId, amigoId)
                .filter(encontrada -> encontrada.getStatus() == StatusAmizade.ACEITA)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Amizade não encontrada"));

        amizadeRepository.delete(amizade);
    }
}
