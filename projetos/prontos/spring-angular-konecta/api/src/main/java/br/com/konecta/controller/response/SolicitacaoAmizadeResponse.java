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
public class SolicitacaoAmizadeResponse {

    private Long id;
    private UsuarioResumoResponse solicitante;
    private LocalDateTime dataSolicitacao;
}
