package br.com.konecta.controller;

import br.com.konecta.controller.request.EnviarMensagemRequest;
import br.com.konecta.controller.response.ConversaResponse;
import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.service.mensagem.EnviarMensagemService;
import br.com.konecta.service.mensagem.ListarConversaService;
import br.com.konecta.service.mensagem.ListarConversasService;
import br.com.konecta.service.mensagem.ListarMensagensService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@PreAuthorize("hasAuthority('SCOPE_USER')")
@RequestMapping("/mensagens")
@RequiredArgsConstructor
public class MensagemController {

    private final ListarMensagensService listarMensagensService;
    private final EnviarMensagemService enviarMensagemService;
    private final ListarConversasService listarConversasService;
    private final ListarConversaService listarConversaService;

    @GetMapping
    public Page<MensagemResponse> listar(@PageableDefault(size = 10) Pageable pageable) {
        return listarMensagensService.listar(pageable);
    }

    @GetMapping("/conversas")
    public List<ConversaResponse> conversas() {
        return listarConversasService.listar();
    }

    @GetMapping("/{amigoId}")
    public Page<MensagemResponse> conversa(@PathVariable Long amigoId,
                                           @PageableDefault(size = 20) Pageable pageable) {
        return listarConversaService.listar(amigoId, pageable);
    }

    @PostMapping("/{usuarioId}")
    @ResponseStatus(HttpStatus.CREATED)
    public MensagemResponse enviar(@PathVariable Long usuarioId, @Valid @RequestBody EnviarMensagemRequest request) {
        return enviarMensagemService.enviar(usuarioId, request);
    }
}
