package br.com.konecta.controller.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class UsuarioResumoResponse {

    private Long id;
    private String nomeCompleto;
    private String apelido;
    private String imagemPerfil;
}
