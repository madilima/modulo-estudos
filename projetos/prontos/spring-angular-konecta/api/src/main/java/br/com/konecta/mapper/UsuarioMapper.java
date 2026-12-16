package br.com.konecta.mapper;

import br.com.konecta.controller.request.AlterarPermissoesRequest;
import br.com.konecta.controller.request.EditarPerfilRequest;
import br.com.konecta.controller.request.IncluirUsuarioRequest;
import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.controller.response.PerfilResponse;
import br.com.konecta.controller.response.UsuarioAdminResponse;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.Usuario;

public class UsuarioMapper {

    private UsuarioMapper() {
    }

    public static Usuario toEntity(IncluirUsuarioRequest request) {
        Usuario usuario = new Usuario();
        usuario.setNomeCompleto(request.getNomeCompleto().trim());
        usuario.setEmail(normalizarEmail(request.getEmail()));
        usuario.setApelido(textoOuNulo(request.getApelido()));
        usuario.setDataNascimento(request.getDataNascimento());
        usuario.setImagemPerfil(textoOuNulo(request.getImagemPerfil()));
        return usuario;
    }

    public static UsuarioResponse toResponse(Usuario usuario) {
        return UsuarioResponse.builder()
                .id(usuario.getId())
                .nomeCompleto(usuario.getNomeCompleto())
                .email(usuario.getEmail())
                .apelido(usuario.getApelido())
                .dataNascimento(usuario.getDataNascimento())
                .imagemPerfil(usuario.getImagemPerfil())
                .descricao(usuario.getDescricao())
                .build();
    }

    public static UsuarioResumoResponse toResumo(Usuario usuario) {
        return UsuarioResumoResponse.builder()
                .id(usuario.getId())
                .nomeCompleto(usuario.getNomeCompleto())
                .apelido(usuario.getApelido())
                .imagemPerfil(usuario.getImagemPerfil())
                .build();
    }

    public static ContatoResponse toContato(Usuario usuario) {
        return ContatoResponse.builder()
                .id(usuario.getId())
                .nomeCompleto(usuario.getNomeCompleto())
                .apelido(usuario.getApelido())
                .email(usuario.getEmail())
                .imagemPerfil(usuario.getImagemPerfil())
                .build();
    }

    public static PerfilResponse toPerfil(Usuario usuario, boolean amigo) {
        return PerfilResponse.builder()
                .id(usuario.getId())
                .nomeCompleto(usuario.getNomeCompleto())
                .apelido(usuario.getApelido())
                .email(usuario.getEmail())
                .imagemPerfil(usuario.getImagemPerfil())
                .descricao(usuario.getDescricao())
                .dataNascimento(usuario.getDataNascimento())
                .amigo(amigo)
                .build();
    }

    public static void atualizarPerfil(Usuario usuario, EditarPerfilRequest request) {
        usuario.setNomeCompleto(request.getNomeCompleto().trim());
        usuario.setApelido(textoOuNulo(request.getApelido()));
        usuario.setImagemPerfil(textoOuNulo(request.getImagemPerfil()));
        usuario.setDescricao(textoOuNulo(request.getDescricao()));
    }

    public static UsuarioAdminResponse toAdminResponse(Usuario usuario) {
        return UsuarioAdminResponse.builder()
                .id(usuario.getId())
                .nomeCompleto(usuario.getNomeCompleto())
                .apelido(usuario.getApelido())
                .email(usuario.getEmail())
                .imagemPerfil(usuario.getImagemPerfil())
                .permitePostar(usuario.isPermitePostar())
                .permiteCurtir(usuario.isPermiteCurtir())
                .permiteComentar(usuario.isPermiteComentar())
                .permiteSolicitarAmizade(usuario.isPermiteSolicitarAmizade())
                .build();
    }

    public static void atualizarPermissoes(Usuario usuario, AlterarPermissoesRequest request) {
        usuario.setPermitePostar(request.getPermitePostar());
        usuario.setPermiteCurtir(request.getPermiteCurtir());
        usuario.setPermiteComentar(request.getPermiteComentar());
        usuario.setPermiteSolicitarAmizade(request.getPermiteSolicitarAmizade());
    }

    public static String normalizarEmail(String email) {
        return email.trim().toLowerCase();
    }

    public static String textoOuNulo(String valor) {
        return valor == null || valor.isBlank() ? null : valor.trim();
    }
}
