package br.com.konecta.controller.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class MensagemResponse {

    private Long id;
    private UsuarioResumoResponse remetente;
    private UsuarioResumoResponse destinatario;
    private String conteudo;
    private LocalDateTime dataEnvio;
}
