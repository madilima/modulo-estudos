package br.com.konecta.mapper;

import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.domain.Post;

import java.util.Collection;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

public class PostMapper {

    private PostMapper() {
    }

    public static Post toEntity(IncluirPostRequest request) {
        Post post = new Post();
        post.setConteudo(request.getConteudo().trim());
        post.setVisibilidade(request.getVisibilidade());
        post.setImagem(UsuarioMapper.textoOuNulo(request.getImagem()));
        post.setTags(normalizarTags(request.getTags()));
        return post;
    }

    /** Tira o #, os espaços e repetições, e deixa em minúsculas: "#Café" vira "café". */
    public static Set<String> normalizarTags(Collection<String> tags) {
        if (tags == null) {
            return new LinkedHashSet<>();
        }
        return tags.stream()
                .filter(Objects::nonNull)
                .map(PostMapper::normalizarTag)
                .filter(tag -> !tag.isEmpty())
                .collect(Collectors.toCollection(LinkedHashSet::new));
    }

    public static String normalizarTag(String tag) {
        String limpa = tag.trim();
        if (limpa.startsWith("#")) {
            limpa = limpa.substring(1);
        }
        return limpa.toLowerCase(Locale.ROOT);
    }

    public static PostResponse toResponse(Post post, long totalCurtidas, boolean curtidoPorMim,
                                          List<ComentarioResponse> comentarios) {
        return PostResponse.builder()
                .id(post.getId())
                .autor(UsuarioMapper.toResumo(post.getAutor()))
                .comunidade(post.getComunidade() == null ? null : ComunidadeMapper.toResumo(post.getComunidade()))
                .conteudo(post.getConteudo())
                .imagem(post.getImagem())
                .tags(post.getTags().stream().sorted().toList())
                .visibilidade(post.getVisibilidade())
                .dataPostagem(post.getDataPostagem())
                .totalCurtidas(totalCurtidas)
                .curtidoPorMim(curtidoPorMim)
                .comentarios(comentarios)
                .build();
    }
}
