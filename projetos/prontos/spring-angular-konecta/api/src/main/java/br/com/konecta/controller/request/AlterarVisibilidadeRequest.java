package br.com.konecta.controller.request;

import br.com.konecta.domain.Visibilidade;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AlterarVisibilidadeRequest {

    @NotNull(message = "A visibilidade é obrigatória")
    private Visibilidade visibilidade;
}
