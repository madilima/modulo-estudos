package br.com.konecta.controller.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SalvarComunidadeRequest {

    @NotBlank(message = "O nome da comunidade é obrigatório")
    @Size(max = 80, message = "O nome da comunidade deve ter no máximo 80 caracteres")
    private String nome;

    @Size(max = 500, message = "A descrição deve ter no máximo 500 caracteres")
    private String descricao;

    @Size(max = 2_000_000, message = "A foto deve ter no máximo 1,5 MB")
    private String imagem;

    @Size(max = 2_000_000, message = "A capa deve ter no máximo 1,5 MB")
    private String capa;
}
