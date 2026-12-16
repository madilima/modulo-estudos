package br.com.konecta.service.comunidade;

import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.ComunidadeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class BuscarComunidadeService {

    public static final String COMUNIDADE_NAO_ENCONTRADA = "Comunidade não encontrada";

    private final ComunidadeRepository comunidadeRepository;

    public Comunidade buscar(Long id) {
        return comunidadeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, COMUNIDADE_NAO_ENCONTRADA));
    }
}
