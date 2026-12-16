package br.com.konecta.controller;

import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.service.comunidade.DetalharComunidadeService;
import br.com.konecta.service.comunidade.EntrarComunidadeService;
import br.com.konecta.service.comunidade.ListarComunidadesService;
import br.com.konecta.service.comunidade.ListarMembrosComunidadeService;
import br.com.konecta.service.comunidade.ListarPostsComunidadeService;
import br.com.konecta.service.comunidade.PublicarNaComunidadeService;
import br.com.konecta.service.comunidade.SairComunidadeService;
import jakarta.validation.Valid;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@PreAuthorize("hasAuthority('SCOPE_USER')")
@RequestMapping("/comunidades")
@RequiredArgsConstructor
public class ComunidadeController {

    private final ListarComunidadesService listarComunidadesService;
    private final DetalharComunidadeService detalharComunidadeService;
    private final ListarMembrosComunidadeService listarMembrosComunidadeService;
    private final ListarPostsComunidadeService listarPostsComunidadeService;
    private final EntrarComunidadeService entrarComunidadeService;
    private final SairComunidadeService sairComunidadeService;
    private final PublicarNaComunidadeService publicarNaComunidadeService;

    @GetMapping
    public Page<ComunidadeResponse> listar(@RequestParam(required = false) String busca,
                                           @PageableDefault(size = 12) Pageable pageable) {
        return listarComunidadesService.listar(busca, pageable);
    }

    @GetMapping("/{id}")
    public ComunidadeResponse detalhar(@PathVariable Long id) {
        return detalharComunidadeService.detalhar(id);
    }

    @GetMapping("/{id}/membros")
    public Page<UsuarioResumoResponse> membros(@PathVariable Long id, @PageableDefault(size = 12) Pageable pageable) {
        return listarMembrosComunidadeService.listar(id, pageable);
    }

    @GetMapping("/{id}/posts")
    public Page<PostResponse> posts(@PathVariable Long id, @PageableDefault(size = 10) Pageable pageable) {
        return listarPostsComunidadeService.listar(id, pageable);
    }

    @PostMapping("/{id}/posts")
    @ResponseStatus(HttpStatus.CREATED)
    public PostResponse publicar(@PathVariable Long id, @Valid @RequestBody IncluirPostRequest request) {
        return publicarNaComunidadeService.publicar(id, request);
    }

    @PostMapping("/{id}/membros")
    @ResponseStatus(HttpStatus.CREATED)
    public ComunidadeResponse entrar(@PathVariable Long id) {
        return entrarComunidadeService.entrar(id);
    }

    @DeleteMapping("/{id}/membros")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void sair(@PathVariable Long id) {
        sairComunidadeService.sair(id);
    }
}
