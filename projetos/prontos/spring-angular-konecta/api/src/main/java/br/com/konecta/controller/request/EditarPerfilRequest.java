package br.com.konecta.controller.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EditarPerfilRequest {

    @NotBlank(message = "O nome completo é obrigatório")
    @Size(max = 255, message = "O nome completo deve ter no máximo 255 caracteres")
    private String nomeCompleto;

    @Size(max = 50, message = "O apelido deve ter no máximo 50 caracteres")
    private String apelido;

    @Size(max = 2_000_000, message = "A foto de perfil deve ter no máximo 1,5 MB")
    private String imagemPerfil;

    @Size(max = 500, message = "A descrição deve ter no máximo 500 caracteres")
    private String descricao;
}
