package br.com.konecta.controller.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EnviarMensagemRequest {

    @NotBlank(message = "A mensagem é obrigatória")
    @Size(max = 1000, message = "A mensagem deve ter no máximo 1000 caracteres")
    private String conteudo;
}
