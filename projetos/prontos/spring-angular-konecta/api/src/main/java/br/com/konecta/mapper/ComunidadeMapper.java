package br.com.konecta.mapper;

import br.com.konecta.controller.request.SalvarComunidadeRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.controller.response.ComunidadeResumoResponse;
import br.com.konecta.domain.Comunidade;

public class ComunidadeMapper {

    private ComunidadeMapper() {
    }

    public static Comunidade toEntity(SalvarComunidadeRequest request) {
        Comunidade comunidade = new Comunidade();
        atualizar(comunidade, request);
        return comunidade;
    }

    /** Foto, capa ou descrição vazias são apagadas (ficam null). */
    public static void atualizar(Comunidade comunidade, SalvarComunidadeRequest request) {
        comunidade.setNome(request.getNome().trim());
        comunidade.setDescricao(UsuarioMapper.textoOuNulo(request.getDescricao()));
        comunidade.setImagem(UsuarioMapper.textoOuNulo(request.getImagem()));
        comunidade.setCapa(UsuarioMapper.textoOuNulo(request.getCapa()));
    }

    public static ComunidadeResponse toResponse(Comunidade comunidade, long totalMembros, boolean membro) {
        return ComunidadeResponse.builder()
                .id(comunidade.getId())
                .nome(comunidade.getNome())
                .descricao(comunidade.getDescricao())
                .imagem(comunidade.getImagem())
                .capa(comunidade.getCapa())
                .dataCriacao(comunidade.getDataCriacao())
                .totalMembros(totalMembros)
                .membro(membro)
                .build();
    }

    public static ComunidadeResumoResponse toResumo(Comunidade comunidade) {
        return ComunidadeResumoResponse.builder()
                .id(comunidade.getId())
                .nome(comunidade.getNome())
                .imagem(comunidade.getImagem())
                .build();
    }
}
