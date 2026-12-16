package br.com.konecta.service.comunidade;

import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class SairComunidadeService {

    public static final String NAO_PARTICIPA = "O usuário não participa desta comunidade";

    private final BuscarComunidadeService buscarComunidadeService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MembroComunidadeRepository membroComunidadeRepository;

    @Transactional
    public void sair(Long comunidadeId) {
        buscarComunidadeService.buscar(comunidadeId);

        MembroComunidade membro = membroComunidadeRepository
                .findByComunidadeIdAndUsuarioId(comunidadeId, usuarioAutenticadoService.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, NAO_PARTICIPA));

        membroComunidadeRepository.delete(membro);
    }
}
