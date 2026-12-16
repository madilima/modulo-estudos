package br.com.konecta.controller.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AlterarPermissoesRequest {

    @NotNull(message = "Informe se o usuário pode postar")
    private Boolean permitePostar;

    @NotNull(message = "Informe se o usuário pode curtir")
    private Boolean permiteCurtir;

    @NotNull(message = "Informe se o usuário pode comentar")
    private Boolean permiteComentar;

    @NotNull(message = "Informe se o usuário pode solicitar amizade")
    private Boolean permiteSolicitarAmizade;
}
