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
public class PerfilResponse {

    private Long id;
    private String nomeCompleto;
    private String apelido;
    private String email;
    private String imagemPerfil;
    private String descricao;
    private LocalDate dataNascimento;
    private boolean amigo;
}
