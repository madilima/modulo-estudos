package br.com.konecta.controller.response;

import br.com.konecta.domain.Visibilidade;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class PostResponse {

    private Long id;
    private UsuarioResumoResponse autor;
    /** Comunidade onde o post foi feito (null para posts do perfil). */
    private ComunidadeResumoResponse comunidade;
    private String conteudo;
    private String imagem;
    private List<String> tags;
    private Visibilidade visibilidade;
    private LocalDateTime dataPostagem;
    private long totalCurtidas;
    private boolean curtidoPorMim;
    private List<ComentarioResponse> comentarios;
}
