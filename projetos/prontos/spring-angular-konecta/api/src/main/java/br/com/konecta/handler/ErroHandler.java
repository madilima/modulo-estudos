package br.com.konecta.handler;

import br.com.konecta.controller.response.ErroResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.validation.FieldError;
import org.springframework.web.ErrorResponse;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.LinkedHashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class ErroHandler {

    static final String ERRO_INESPERADO = "Ocorreu um erro inesperado. Tente novamente mais tarde.";

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ErroResponse> tratarErroDeRegra(ResponseStatusException e) {
        String mensagem = e.getReason() != null ? e.getReason() : "Erro ao processar a requisição";
        return resposta(e.getStatusCode(), mensagem);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErroResponse tratarCamposInvalidos(MethodArgumentNotValidException e) {
        Map<String, String> campos = new LinkedHashMap<>();
        for (FieldError erro : e.getBindingResult().getFieldErrors()) {
            campos.putIfAbsent(erro.getField(), erro.getDefaultMessage());
        }
        return new ErroResponse(HttpStatus.BAD_REQUEST.value(), "Verifique os dados informados", campos);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErroResponse tratarCorpoInvalido(HttpMessageNotReadableException e) {
        return new ErroResponse(HttpStatus.BAD_REQUEST.value(),
                "Os dados enviados estão em um formato inválido", Map.of());
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErroResponse tratarParametroInvalido(MethodArgumentTypeMismatchException e) {
        return new ErroResponse(HttpStatus.BAD_REQUEST.value(),
                "O parâmetro '" + e.getName() + "' é inválido", Map.of());
    }

    @ExceptionHandler(AccessDeniedException.class)
    @ResponseStatus(HttpStatus.FORBIDDEN)
    public ErroResponse tratarAcessoNegado(AccessDeniedException e) {
        return new ErroResponse(HttpStatus.FORBIDDEN.value(), "Acesso negado", Map.of());
    }

    @ExceptionHandler(NoResourceFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErroResponse tratarRotaInexistente(NoResourceFoundException e) {
        return new ErroResponse(HttpStatus.NOT_FOUND.value(), "Rota não encontrada", Map.of());
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    @ResponseStatus(HttpStatus.METHOD_NOT_ALLOWED)
    public ErroResponse tratarMetodoNaoSuportado(HttpRequestMethodNotSupportedException e) {
        return new ErroResponse(HttpStatus.METHOD_NOT_ALLOWED.value(),
                "Método " + e.getMethod() + " não é suportado nesta rota", Map.of());
    }

    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    @ResponseStatus(HttpStatus.UNSUPPORTED_MEDIA_TYPE)
    public ErroResponse tratarTipoNaoSuportado(HttpMediaTypeNotSupportedException e) {
        return new ErroResponse(HttpStatus.UNSUPPORTED_MEDIA_TYPE.value(),
                "Os dados devem ser enviados em JSON", Map.of());
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public ErroResponse tratarConflitoDeDados(DataIntegrityViolationException e) {
        return new ErroResponse(HttpStatus.CONFLICT.value(),
                "Não foi possível salvar, pois os dados conflitam com um registro existente", Map.of());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErroResponse> tratarErroInesperado(Exception e) {
        if (e instanceof ErrorResponse erroDoSpring && erroDoSpring.getStatusCode().is4xxClientError()) {
            return resposta(erroDoSpring.getStatusCode(), "Requisição inválida");
        }
        log.error("Erro inesperado", e);
        return resposta(HttpStatus.INTERNAL_SERVER_ERROR, ERRO_INESPERADO);
    }

    private ResponseEntity<ErroResponse> resposta(HttpStatusCode status, String mensagem) {
        return ResponseEntity.status(status).body(new ErroResponse(status.value(), mensagem, Map.of()));
    }
}
