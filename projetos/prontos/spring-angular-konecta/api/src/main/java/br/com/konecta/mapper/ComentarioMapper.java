package br.com.konecta.mapper;

import br.com.konecta.controller.request.IncluirComentarioRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.domain.Comentario;

public class ComentarioMapper {

    private ComentarioMapper() {
    }

    public static Comentario toEntity(IncluirComentarioRequest request) {
        Comentario comentario = new Comentario();
        comentario.setConteudo(request.getConteudo().trim());
        return comentario;
    }

    public static ComentarioResponse toResponse(Comentario comentario) {
        return ComentarioResponse.builder()
                .id(comentario.getId())
                .autor(UsuarioMapper.toResumo(comentario.getAutor()))
                .conteudo(comentario.getConteudo())
                .dataComentario(comentario.getDataComentario())
                .build();
    }
}
