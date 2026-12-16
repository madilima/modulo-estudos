package br.com.konecta.mapper;

import br.com.konecta.controller.request.AlterarPermissoesRequest;
import br.com.konecta.controller.request.EditarPerfilRequest;
import br.com.konecta.controller.request.IncluirComentarioRequest;
import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.request.IncluirUsuarioRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.controller.response.PerfilResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.SolicitacaoAmizadeResponse;
import br.com.konecta.controller.response.UsuarioAdminResponse;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.Comentario;
import br.com.konecta.domain.Mensagem;
import br.com.konecta.domain.Post;
import br.com.konecta.domain.Usuario;
import br.com.konecta.domain.Visibilidade;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MappersTest {

    private static final LocalDateTime DATA = LocalDateTime.of(2026, 11, 27, 10, 30);

    @Test
    void deveConverterRequestDeUsuarioEmEntidade() {
        IncluirUsuarioRequest request = new IncluirUsuarioRequest();
        request.setNomeCompleto("  Ana Souza  ");
        request.setEmail("  Ana@Konecta.com ");
        request.setApelido("   ");
        request.setDataNascimento(LocalDate.of(1998, 3, 15));
        request.setImagemPerfil(" https://exemplo.com/ana.png ");

        Usuario usuario = UsuarioMapper.toEntity(request);

        assertEquals("Ana Souza", usuario.getNomeCompleto());
        assertEquals("ana@konecta.com", usuario.getEmail());
        assertNull(usuario.getApelido());
        assertEquals(LocalDate.of(1998, 3, 15), usuario.getDataNascimento());
        assertEquals("https://exemplo.com/ana.png", usuario.getImagemPerfil());
        assertNull(usuario.getSenha());
    }

    @Test
    void deveConverterUsuarioEmResponse() {
        Usuario usuario = usuario(1L, "Ana Souza");

        UsuarioResponse response = UsuarioMapper.toResponse(usuario);

        assertEquals(1L, response.getId());
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertEquals("ana@konecta.com", response.getEmail());
        assertEquals("aninha", response.getApelido());
        assertEquals(LocalDate.of(1998, 3, 15), response.getDataNascimento());
    }

    @Test
    void deveConverterUsuarioEmResumo() {
        UsuarioResumoResponse response = UsuarioMapper.toResumo(usuario(2L, "Bruno Lima"));

        assertEquals(2L, response.getId());
        assertEquals("Bruno Lima", response.getNomeCompleto());
        assertEquals("aninha", response.getApelido());
    }

    @Test
    void deveConverterUsuarioEmContato() {
        ContatoResponse response = UsuarioMapper.toContato(usuario(2L, "Ana Souza"));

        assertEquals(2L, response.getId());
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertEquals("aninha", response.getApelido());
        assertEquals("ana@konecta.com", response.getEmail());
    }

    @Test
    void deveConverterUsuarioEmPerfil() {
        Usuario usuario = usuario(2L, "Ana Souza");
        usuario.setDescricao("Amo café");

        PerfilResponse response = UsuarioMapper.toPerfil(usuario, true);

        assertEquals(2L, response.getId());
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertEquals("aninha", response.getApelido());
        assertEquals("ana@konecta.com", response.getEmail());
        assertEquals("Amo café", response.getDescricao());
        assertEquals(LocalDate.of(1998, 3, 15), response.getDataNascimento());
        assertTrue(response.isAmigo());
    }

    @Test
    void deveAtualizarPerfilDoUsuario() {
        Usuario usuario = usuario(2L, "Ana Souza");
        EditarPerfilRequest request = new EditarPerfilRequest();
        request.setNomeCompleto("  Ana Souza Lima ");
        request.setApelido("   ");
        request.setImagemPerfil(" https://exemplo.com/nova.png ");
        request.setDescricao("  Amo café  ");

        UsuarioMapper.atualizarPerfil(usuario, request);

        assertEquals("Ana Souza Lima", usuario.getNomeCompleto());
        assertNull(usuario.getApelido());
        assertEquals("https://exemplo.com/nova.png", usuario.getImagemPerfil());
        assertEquals("Amo café", usuario.getDescricao());
        assertEquals("ana@konecta.com", usuario.getEmail());
    }

    @Test
    void deveConverterUsuarioEmResponseDoAdmin() {
        Usuario usuario = usuario(2L, "Ana Souza");
        usuario.setPermiteCurtir(false);

        UsuarioAdminResponse response = UsuarioMapper.toAdminResponse(usuario);

        assertEquals(2L, response.getId());
        assertEquals("Ana Souza", response.getNomeCompleto());
        assertEquals("ana@konecta.com", response.getEmail());
        assertTrue(response.isPermitePostar());
        assertFalse(response.isPermiteCurtir());
        assertTrue(response.isPermiteComentar());
        assertTrue(response.isPermiteSolicitarAmizade());
    }

    @Test
    void deveAtualizarPermissoesDoUsuario() {
        Usuario usuario = usuario(2L, "Ana Souza");
        AlterarPermissoesRequest request = new AlterarPermissoesRequest();
        request.setPermitePostar(false);
        request.setPermiteCurtir(true);
        request.setPermiteComentar(false);
        request.setPermiteSolicitarAmizade(true);

        UsuarioMapper.atualizarPermissoes(usuario, request);

        assertFalse(usuario.isPermitePostar());
        assertTrue(usuario.isPermiteCurtir());
        assertFalse(usuario.isPermiteComentar());
        assertTrue(usuario.isPermiteSolicitarAmizade());
    }

    @Test
    void deveNormalizarEmail() {
        assertEquals("ana@konecta.com", UsuarioMapper.normalizarEmail("  Ana@Konecta.COM "));
    }

    @Test
    void deveConverterSolicitacaoDeAmizade() {
        Amizade amizade = new Amizade();
        amizade.setId(5L);
        amizade.setSolicitante(usuario(3L, "Carla Dias"));
        amizade.setDataSolicitacao(DATA);

        SolicitacaoAmizadeResponse response = AmizadeMapper.toSolicitacaoResponse(amizade);

        assertEquals(5L, response.getId());
        assertEquals(3L, response.getSolicitante().getId());
        assertEquals(DATA, response.getDataSolicitacao());
    }

    @Test
    void deveConverterRequestDePostEmEntidade() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("  Olá, mundo!  ");
        request.setVisibilidade(Visibilidade.PRIVADO);
        request.setImagem(" https://exemplo.com/foto.png ");

        Post post = PostMapper.toEntity(request);

        assertEquals("Olá, mundo!", post.getConteudo());
        assertEquals(Visibilidade.PRIVADO, post.getVisibilidade());
        assertEquals("https://exemplo.com/foto.png", post.getImagem());
    }

    @Test
    void deveIgnorarImagemEmBrancoNoPost() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("Sem foto");
        request.setVisibilidade(Visibilidade.PUBLICO);
        request.setImagem("   ");

        assertNull(PostMapper.toEntity(request).getImagem());
    }

    @Test
    void deveNormalizarTagsDoPost() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("Com tags");
        request.setVisibilidade(Visibilidade.PUBLICO);
        request.setTags(java.util.Arrays.asList("#Café", " vinil ", "café", "#", null));

        assertEquals(List.of("café", "vinil"), List.copyOf(PostMapper.toEntity(request).getTags()));
    }

    @Test
    void deveCriarPostSemTagsQuandoNaoInformadas() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("Sem tags");
        request.setVisibilidade(Visibilidade.PUBLICO);

        assertTrue(PostMapper.toEntity(request).getTags().isEmpty());
    }

    @Test
    void deveConverterMensagemEmResponse() {
        Mensagem mensagem = new Mensagem();
        mensagem.setId(5L);
        mensagem.setRemetente(usuario(1L, "Ana Souza"));
        mensagem.setDestinatario(usuario(2L, "Bruno Lima"));
        mensagem.setConteudo("Oi!");
        mensagem.setDataEnvio(DATA);

        MensagemResponse response = MensagemMapper.toResponse(mensagem);

        assertEquals(5L, response.getId());
        assertEquals(1L, response.getRemetente().getId());
        assertEquals(2L, response.getDestinatario().getId());
        assertEquals("Oi!", response.getConteudo());
        assertEquals(DATA, response.getDataEnvio());
    }

    @Test
    void deveConverterPostEmResponse() {
        Post post = new Post();
        post.setId(10L);
        post.setAutor(usuario(1L, "Ana Souza"));
        post.setConteudo("Olá, mundo!");
        post.setVisibilidade(Visibilidade.PUBLICO);
        post.setDataPostagem(DATA);
        post.setImagem("https://exemplo.com/foto.png");
        post.getTags().addAll(List.of("vinil", "cafe"));
        List<ComentarioResponse> comentarios = List.of(new ComentarioResponse());

        PostResponse response = PostMapper.toResponse(post, 3L, true, comentarios);

        assertEquals(10L, response.getId());
        assertEquals(1L, response.getAutor().getId());
        assertEquals("Olá, mundo!", response.getConteudo());
        assertEquals("https://exemplo.com/foto.png", response.getImagem());
        assertEquals(List.of("cafe", "vinil"), response.getTags());
        assertEquals(Visibilidade.PUBLICO, response.getVisibilidade());
        assertEquals(DATA, response.getDataPostagem());
        assertEquals(3L, response.getTotalCurtidas());
        assertTrue(response.isCurtidoPorMim());
        assertSame(comentarios, response.getComentarios());
    }

    @Test
    void deveConverterRequestDeComentarioEmEntidade() {
        IncluirComentarioRequest request = new IncluirComentarioRequest();
        request.setConteudo("  Que legal!  ");

        Comentario comentario = ComentarioMapper.toEntity(request);

        assertEquals("Que legal!", comentario.getConteudo());
    }

    @Test
    void deveConverterComentarioEmResponse() {
        Comentario comentario = new Comentario();
        comentario.setId(7L);
        comentario.setAutor(usuario(2L, "Bruno Lima"));
        comentario.setConteudo("Que legal!");
        comentario.setDataComentario(DATA);

        ComentarioResponse response = ComentarioMapper.toResponse(comentario);

        assertEquals(7L, response.getId());
        assertEquals(2L, response.getAutor().getId());
        assertEquals("Que legal!", response.getConteudo());
        assertEquals(DATA, response.getDataComentario());
    }

    private Usuario usuario(Long id, String nome) {
        Usuario usuario = new Usuario();
        usuario.setId(id);
        usuario.setNomeCompleto(nome);
        usuario.setEmail("ana@konecta.com");
        usuario.setApelido("aninha");
        usuario.setDataNascimento(LocalDate.of(1998, 3, 15));
        return usuario;
    }

    @Test
    void deveConverterComunidade() {
        br.com.konecta.controller.request.SalvarComunidadeRequest request =
                new br.com.konecta.controller.request.SalvarComunidadeRequest();
        request.setNome("  Clube do Livro ");
        request.setDescricao("   ");
        request.setImagem(" foto.jpg ");
        request.setCapa(null);

        br.com.konecta.domain.Comunidade comunidade = ComunidadeMapper.toEntity(request);
        comunidade.setId(2L);

        assertEquals("Clube do Livro", comunidade.getNome());
        assertNull(comunidade.getDescricao());
        assertEquals("foto.jpg", comunidade.getImagem());
        assertNull(comunidade.getCapa());

        br.com.konecta.controller.response.ComunidadeResponse response = ComunidadeMapper.toResponse(comunidade, 6L, true);
        assertEquals(2L, response.getId());
        assertEquals(6L, response.getTotalMembros());
        assertTrue(response.isMembro());

        Usuario autor = new Usuario();
        autor.setId(7L);
        autor.setNomeCompleto("Madi");
        Post post = new Post();
        post.setAutor(autor);
        post.setComunidade(comunidade);
        post.setVisibilidade(Visibilidade.PUBLICO);

        PostResponse postResponse = PostMapper.toResponse(post, 0L, false, List.of());
        assertEquals(2L, postResponse.getComunidade().getId());
        assertEquals("Clube do Livro", postResponse.getComunidade().getNome());
    }
}
