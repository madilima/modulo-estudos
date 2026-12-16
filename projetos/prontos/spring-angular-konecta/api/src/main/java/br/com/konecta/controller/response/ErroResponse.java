package br.com.konecta.controller.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.Map;

@Getter
@AllArgsConstructor
public class ErroResponse {

    private int status;
    private String mensagem;
    private Map<String, String> campos;
}
