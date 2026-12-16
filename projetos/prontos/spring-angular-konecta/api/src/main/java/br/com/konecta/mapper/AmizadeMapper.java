package br.com.konecta.mapper;

import br.com.konecta.controller.response.SolicitacaoAmizadeResponse;
import br.com.konecta.domain.Amizade;

public class AmizadeMapper {

    private AmizadeMapper() {
    }

    public static SolicitacaoAmizadeResponse toSolicitacaoResponse(Amizade amizade) {
        return SolicitacaoAmizadeResponse.builder()
                .id(amizade.getId())
                .solicitante(UsuarioMapper.toResumo(amizade.getSolicitante()))
                .dataSolicitacao(amizade.getDataSolicitacao())
                .build();
    }
}
