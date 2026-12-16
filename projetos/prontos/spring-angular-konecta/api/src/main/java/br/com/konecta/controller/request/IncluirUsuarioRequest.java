package br.com.konecta.controller.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class IncluirUsuarioRequest {

    @NotBlank(message = "O nome completo é obrigatório")
    @Size(max = 255, message = "O nome completo deve ter no máximo 255 caracteres")
    private String nomeCompleto;

    @NotBlank(message = "O e-mail é obrigatório")
    @Email(message = "O e-mail informado é inválido")
    @Size(max = 255, message = "O e-mail deve ter no máximo 255 caracteres")
    private String email;

    @Size(max = 50, message = "O apelido deve ter no máximo 50 caracteres")
    private String apelido;

    @NotNull(message = "A data de nascimento é obrigatória")
    @Past(message = "A data de nascimento deve ser anterior a hoje")
    private LocalDate dataNascimento;

    @NotBlank(message = "A senha é obrigatória")
    @Size(max = 72, message = "A senha deve ter no máximo 72 caracteres")
    private String senha;

    @Size(max = 2_000_000, message = "A foto de perfil deve ter no máximo 1,5 MB")
    private String imagemPerfil;
}
