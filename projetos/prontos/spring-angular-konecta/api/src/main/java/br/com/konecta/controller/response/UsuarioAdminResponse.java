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
public class UsuarioAdminResponse {

    private Long id;
    private String nomeCompleto;
    private String apelido;
    private String email;
    private String imagemPerfil;
    private boolean permitePostar;
    private boolean permiteCurtir;
    private boolean permiteComentar;
    private boolean permiteSolicitarAmizade;
}
