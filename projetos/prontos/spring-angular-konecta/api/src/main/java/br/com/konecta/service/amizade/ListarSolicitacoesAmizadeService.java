package br.com.konecta.service.amizade;

import br.com.konecta.controller.response.SolicitacaoAmizadeResponse;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.mapper.AmizadeMapper;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ListarSolicitacoesAmizadeService {

    private final AmizadeRepository amizadeRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional(readOnly = true)
    public List<SolicitacaoAmizadeResponse> listar() {
        Long usuarioId = usuarioAutenticadoService.getId();

        return amizadeRepository
                .findByDestinatarioIdAndStatusOrderByDataSolicitacaoDesc(usuarioId, StatusAmizade.PENDENTE)
                .stream()
                .map(AmizadeMapper::toSolicitacaoResponse)
                .toList();
    }
}
