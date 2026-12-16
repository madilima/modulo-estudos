package br.com.konecta.controller.request;

import br.com.konecta.domain.Visibilidade;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class IncluirPostRequest {

    @NotBlank(message = "O conteúdo do post é obrigatório")
    @Size(max = 2000, message = "O post deve ter no máximo 2000 caracteres")
    private String conteudo;

    @Size(max = 2_000_000, message = "A foto deve ter no máximo 1,5 MB")
    private String imagem;

    @Size(max = 5, message = "Use no máximo 5 tags")
    private List<@Pattern(regexp = "^#?[\\p{L}\\p{N}_]{1,30}$",
            message = "Cada tag pode ter só letras, números ou _ (até 30)") String> tags;

    @NotNull(message = "A visibilidade é obrigatória")
    private Visibilidade visibilidade;
}
