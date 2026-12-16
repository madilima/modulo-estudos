package br.com.konecta.controller.request;

import br.com.konecta.domain.Visibilidade;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RequestsValidacaoTest {

    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test
    void deveAceitarCadastroValido() {
        assertTrue(validator.validate(usuarioValido()).isEmpty());
    }

    @Test
    void deveExigirCamposObrigatoriosDoCadastro() {
        Map<String, String> erros = erros(new IncluirUsuarioRequest());

        assertEquals("O nome completo é obrigatório", erros.get("nomeCompleto"));
        assertEquals("O e-mail é obrigatório", erros.get("email"));
        assertEquals("A data de nascimento é obrigatória", erros.get("dataNascimento"));
        assertEquals("A senha é obrigatória", erros.get("senha"));
    }

    @Test
    void deveRecusarEmailInvalidoENascimentoNoFuturo() {
        IncluirUsuarioRequest request = usuarioValido();
        request.setEmail("ana.konecta.com");
        request.setDataNascimento(LocalDate.now().plusDays(1));

        Map<String, String> erros = erros(request);

        assertEquals("O e-mail informado é inválido", erros.get("email"));
        assertEquals("A data de nascimento deve ser anterior a hoje", erros.get("dataNascimento"));
    }

    @Test
    void deveRecusarCamposMaioresQueOLimite() {
        IncluirUsuarioRequest request = usuarioValido();
        request.setNomeCompleto("a".repeat(256));
        request.setApelido("a".repeat(51));
        request.setImagemPerfil("a".repeat(2_000_001));

        Map<String, String> erros = erros(request);

        assertEquals("O nome completo deve ter no máximo 255 caracteres", erros.get("nomeCompleto"));
        assertEquals("O apelido deve ter no máximo 50 caracteres", erros.get("apelido"));
        assertEquals("A foto de perfil deve ter no máximo 1,5 MB", erros.get("imagemPerfil"));
    }

    @Test
    void deveExigirEmailESenhaNoLogin() {
        Map<String, String> erros = erros(new LoginRequest());

        assertEquals("O e-mail é obrigatório", erros.get("email"));
        assertEquals("A senha é obrigatória", erros.get("senha"));
    }

    @Test
    void deveValidarPost() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("   ");

        Map<String, String> erros = erros(request);

        assertEquals("O conteúdo do post é obrigatório", erros.get("conteudo"));
        assertEquals("A visibilidade é obrigatória", erros.get("visibilidade"));

        request.setConteudo("a".repeat(2001));
        request.setVisibilidade(Visibilidade.PUBLICO);
        assertEquals("O post deve ter no máximo 2000 caracteres", erros(request).get("conteudo"));

        request.setImagem("a".repeat(2_000_001));
        assertEquals("A foto deve ter no máximo 1,5 MB", erros(request).get("imagem"));
    }

    @Test
    void deveValidarTagsDoPost() {
        IncluirPostRequest request = new IncluirPostRequest();
        request.setConteudo("Post");
        request.setVisibilidade(Visibilidade.PUBLICO);

        request.setTags(java.util.List.of("#café", "vinil_2000"));
        assertTrue(erros(request).isEmpty());

        request.setTags(java.util.List.of("a", "b", "c", "d", "e", "f"));
        assertEquals("Use no máximo 5 tags", erros(request).get("tags"));

        request.setTags(java.util.List.of("com espaço"));
        assertTrue(erros(request).entrySet().stream().anyMatch(erro -> erro.getKey().startsWith("tags[0]")
                && erro.getValue().equals("Cada tag pode ter só letras, números ou _ (até 30)")));
    }

    @Test
    void deveValidarMensagem() {
        EnviarMensagemRequest request = new EnviarMensagemRequest();
        assertEquals("A mensagem é obrigatória", erros(request).get("conteudo"));

        request.setConteudo("a".repeat(1001));
        assertEquals("A mensagem deve ter no máximo 1000 caracteres", erros(request).get("conteudo"));
    }

    @Test
    void deveValidarComentario() {
        IncluirComentarioRequest request = new IncluirComentarioRequest();

        assertEquals("O comentário é obrigatório", erros(request).get("conteudo"));

        request.setConteudo("a".repeat(1001));
        assertEquals("O comentário deve ter no máximo 1000 caracteres", erros(request).get("conteudo"));
    }

    @Test
    void deveExigirVisibilidadeAoAlterar() {
        assertEquals("A visibilidade é obrigatória", erros(new AlterarVisibilidadeRequest()).get("visibilidade"));
    }

    @Test
    void deveExigirNomeNaEdicaoDePerfil() {
        EditarPerfilRequest request = new EditarPerfilRequest();
        request.setApelido("a".repeat(51));
        request.setDescricao("a".repeat(501));

        Map<String, String> erros = erros(request);

        assertEquals("O nome completo é obrigatório", erros.get("nomeCompleto"));
        assertEquals("O apelido deve ter no máximo 50 caracteres", erros.get("apelido"));
        assertEquals("A descrição deve ter no máximo 500 caracteres", erros.get("descricao"));
    }

    @Test
    void deveExigirTodasAsPermissoes() {
        Map<String, String> erros = erros(new AlterarPermissoesRequest());

        assertEquals(4, erros.size());
        assertEquals("Informe se o usuário pode postar", erros.get("permitePostar"));
    }

    @Test
    void deveValidarComunidade() {
        SalvarComunidadeRequest request = new SalvarComunidadeRequest();
        request.setNome("  ");
        request.setDescricao("a".repeat(501));
        request.setImagem("a".repeat(2_000_001));
        request.setCapa("a".repeat(2_000_001));

        Map<String, String> erros = erros(request);

        assertEquals("O nome da comunidade é obrigatório", erros.get("nome"));
        assertEquals("A descrição deve ter no máximo 500 caracteres", erros.get("descricao"));
        assertEquals("A foto deve ter no máximo 1,5 MB", erros.get("imagem"));
        assertEquals("A capa deve ter no máximo 1,5 MB", erros.get("capa"));

        request.setNome("a".repeat(81));
        assertEquals("O nome da comunidade deve ter no máximo 80 caracteres", erros(request).get("nome"));
    }

    private Map<String, String> erros(Object request) {
        Set<ConstraintViolation<Object>> violacoes = validator.validate(request);
        return violacoes.stream().collect(Collectors.toMap(
                violacao -> violacao.getPropertyPath().toString(),
                ConstraintViolation::getMessage,
                (primeira, segunda) -> primeira));
    }

    private IncluirUsuarioRequest usuarioValido() {
        IncluirUsuarioRequest request = new IncluirUsuarioRequest();
        request.setNomeCompleto("Ana Souza");
        request.setEmail("ana@konecta.com");
        request.setDataNascimento(LocalDate.of(1998, 3, 15));
        request.setSenha("123456");
        return request;
    }
}
