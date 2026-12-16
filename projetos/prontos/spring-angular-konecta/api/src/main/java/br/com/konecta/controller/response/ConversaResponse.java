package br.com.konecta.controller.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** Uma conversa da lista do chat: com quem é e a última mensagem trocada. */
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class ConversaResponse {

    private UsuarioResumoResponse amigo;
    private MensagemResponse ultimaMensagem;
}
