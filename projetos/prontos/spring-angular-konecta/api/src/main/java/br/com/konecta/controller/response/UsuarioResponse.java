package br.com.konecta.controller.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class UsuarioResponse {

    private Long id;
    private String nomeCompleto;
    private String email;
    private String apelido;
    private LocalDate dataNascimento;
    private String imagemPerfil;
    private String descricao;
}
