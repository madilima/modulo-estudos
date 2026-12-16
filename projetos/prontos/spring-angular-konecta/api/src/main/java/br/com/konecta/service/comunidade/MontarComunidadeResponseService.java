package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.mapper.ComunidadeMapper;
import br.com.konecta.repository.MembroComunidadeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MontarComunidadeResponseService {

    private final MembroComunidadeRepository membroComunidadeRepository;

    public ComunidadeResponse montar(Comunidade comunidade, Long usuarioId) {
        long totalMembros = membroComunidadeRepository.countByComunidadeId(comunidade.getId());
        boolean membro = membroComunidadeRepository.existsByComunidadeIdAndUsuarioId(comunidade.getId(), usuarioId);
        return ComunidadeMapper.toResponse(comunidade, totalMembros, membro);
    }
}
