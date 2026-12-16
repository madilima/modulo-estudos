package br.com.konecta.service.admin;

import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import br.com.konecta.service.comunidade.SairComunidadeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class RemoverMembroComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final MembroComunidadeRepository membroComunidadeRepository;

    /** Tira o usuário da comunidade. Os posts que ele fez lá continuam. */
    @Transactional
    public void remover(Long comunidadeId, Long usuarioId) {
        buscarComunidadeService.buscar(comunidadeId);

        MembroComunidade membro = membroComunidadeRepository.findByComunidadeIdAndUsuarioId(comunidadeId, usuarioId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        SairComunidadeService.NAO_PARTICIPA));

        membroComunidadeRepository.delete(membro);
    }
}
