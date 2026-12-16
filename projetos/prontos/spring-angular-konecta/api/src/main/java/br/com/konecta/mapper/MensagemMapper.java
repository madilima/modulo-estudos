package br.com.konecta.mapper;

import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.domain.Mensagem;

public class MensagemMapper {

    private MensagemMapper() {
    }

    public static MensagemResponse toResponse(Mensagem mensagem) {
        return MensagemResponse.builder()
                .id(mensagem.getId())
                .remetente(UsuarioMapper.toResumo(mensagem.getRemetente()))
                .destinatario(UsuarioMapper.toResumo(mensagem.getDestinatario()))
                .conteudo(mensagem.getConteudo())
                .dataEnvio(mensagem.getDataEnvio())
                .build();
    }
}
