package br.com.konecta.controller;

import br.com.konecta.controller.request.SalvarComunidadeRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.service.admin.AdicionarMembroComunidadeService;
import br.com.konecta.service.admin.ExcluirComunidadeService;
import br.com.konecta.service.admin.RemoverMembroComunidadeService;
import br.com.konecta.service.admin.SalvarComunidadeService;
import br.com.konecta.service.comunidade.DetalharComunidadeService;
import br.com.konecta.service.comunidade.ListarComunidadesService;
import br.com.konecta.service.comunidade.ListarMembrosComunidadeService;
import br.com.konecta.service.comunidade.ListarPostsComunidadeService;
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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@PreAuthorize("hasAuthority('SCOPE_ADMIN')")
@RequestMapping("/admin/comunidades")
@RequiredArgsConstructor
public class AdminComunidadeController {

    private final ListarComunidadesService listarComunidadesService;
    private final DetalharComunidadeService detalharComunidadeService;
    private final SalvarComunidadeService salvarComunidadeService;
    private final ExcluirComunidadeService excluirComunidadeService;
    private final ListarMembrosComunidadeService listarMembrosComunidadeService;
    private final AdicionarMembroComunidadeService adicionarMembroComunidadeService;
    private final RemoverMembroComunidadeService removerMembroComunidadeService;
    private final ListarPostsComunidadeService listarPostsComunidadeService;

    @GetMapping
    public Page<ComunidadeResponse> listar(@RequestParam(required = false) String busca,
                                           @PageableDefault(size = 12) Pageable pageable) {
        return listarComunidadesService.listar(busca, pageable);
    }

    @GetMapping("/{id}")
    public ComunidadeResponse detalhar(@PathVariable Long id) {
        return detalharComunidadeService.detalhar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComunidadeResponse incluir(@Valid @RequestBody SalvarComunidadeRequest request) {
        return salvarComunidadeService.incluir(request);
    }

    @PutMapping("/{id}")
    public ComunidadeResponse editar(@PathVariable Long id, @Valid @RequestBody SalvarComunidadeRequest request) {
        return salvarComunidadeService.editar(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        excluirComunidadeService.excluir(id);
    }

    @GetMapping("/{id}/membros")
    public Page<UsuarioResumoResponse> membros(@PathVariable Long id, @PageableDefault(size = 20) Pageable pageable) {
        return listarMembrosComunidadeService.listar(id, pageable);
    }

    @PostMapping("/{id}/membros/{usuarioId}")
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioResumoResponse adicionarMembro(@PathVariable Long id, @PathVariable Long usuarioId) {
        return adicionarMembroComunidadeService.adicionar(id, usuarioId);
    }

    @DeleteMapping("/{id}/membros/{usuarioId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removerMembro(@PathVariable Long id, @PathVariable Long usuarioId) {
        removerMembroComunidadeService.remover(id, usuarioId);
    }

    @GetMapping("/{id}/posts")
    public Page<PostResponse> posts(@PathVariable Long id, @PageableDefault(size = 10) Pageable pageable) {
        return listarPostsComunidadeService.listar(id, pageable);
    }
}
