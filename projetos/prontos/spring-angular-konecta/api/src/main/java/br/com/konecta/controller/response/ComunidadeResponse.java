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
public class ComunidadeResponse {

    private Long id;
    private String nome;
    private String descricao;
    private String imagem;
    private String capa;
    private LocalDateTime dataCriacao;
    private long totalMembros;
    /** Se quem está logado participa da comunidade. */
    private boolean membro;
}
