package br.com.konecta.controller;

import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.controller.response.SolicitacaoAmizadeResponse;
import br.com.konecta.service.amizade.AceitarSolicitacaoAmizadeService;
import br.com.konecta.service.amizade.DesfazerAmizadeService;
import br.com.konecta.service.amizade.EnviarSolicitacaoAmizadeService;
import br.com.konecta.service.amizade.ListarAmigosService;
import br.com.konecta.service.amizade.ListarSolicitacoesAmizadeService;
import br.com.konecta.service.amizade.RecusarSolicitacaoAmizadeService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@PreAuthorize("hasAuthority('SCOPE_USER')")
@RequestMapping("/amizades")
@RequiredArgsConstructor
public class AmizadeController {

    private final ListarSolicitacoesAmizadeService listarSolicitacoesAmizadeService;
    private final EnviarSolicitacaoAmizadeService enviarSolicitacaoAmizadeService;
    private final AceitarSolicitacaoAmizadeService aceitarSolicitacaoAmizadeService;
    private final RecusarSolicitacaoAmizadeService recusarSolicitacaoAmizadeService;
    private final ListarAmigosService listarAmigosService;
    private final DesfazerAmizadeService desfazerAmizadeService;

    @GetMapping("/solicitacoes")
    public List<SolicitacaoAmizadeResponse> solicitacoesRecebidas() {
        return listarSolicitacoesAmizadeService.listar();
    }

    @PostMapping("/solicitacoes/{usuarioId}")
    @ResponseStatus(HttpStatus.CREATED)
    public void enviarSolicitacao(@PathVariable Long usuarioId) {
        enviarSolicitacaoAmizadeService.enviar(usuarioId);
    }

    @PutMapping("/solicitacoes/{solicitacaoId}/aceitar")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void aceitarSolicitacao(@PathVariable Long solicitacaoId) {
        aceitarSolicitacaoAmizadeService.aceitar(solicitacaoId);
    }

    @DeleteMapping("/solicitacoes/{solicitacaoId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void recusarSolicitacao(@PathVariable Long solicitacaoId) {
        recusarSolicitacaoAmizadeService.recusar(solicitacaoId);
    }

    @GetMapping
    public Page<ContatoResponse> amigos(@RequestParam(required = false) String busca,
                                        @PageableDefault(size = 10) Pageable pageable) {
        return listarAmigosService.listar(busca, pageable);
    }

    @DeleteMapping("/{amigoId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void desfazer(@PathVariable Long amigoId) {
        desfazerAmizadeService.desfazer(amigoId);
    }
}
