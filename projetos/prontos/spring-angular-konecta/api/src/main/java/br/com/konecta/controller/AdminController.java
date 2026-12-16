package br.com.konecta.controller;

import br.com.konecta.controller.request.AlterarPermissoesRequest;
import br.com.konecta.controller.response.UsuarioAdminResponse;
import br.com.konecta.service.admin.AlterarPermissoesUsuarioService;
import br.com.konecta.service.admin.ExcluirUsuarioService;
import br.com.konecta.service.admin.ListarUsuariosAdminService;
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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@PreAuthorize("hasAuthority('SCOPE_ADMIN')")
@RequestMapping("/admin/usuarios")
@RequiredArgsConstructor
public class AdminController {

    private final ListarUsuariosAdminService listarUsuariosAdminService;
    private final AlterarPermissoesUsuarioService alterarPermissoesUsuarioService;
    private final ExcluirUsuarioService excluirUsuarioService;

    @GetMapping
    public Page<UsuarioAdminResponse> listar(@RequestParam(required = false) String busca,
                                             @PageableDefault(size = 10) Pageable pageable) {
        return listarUsuariosAdminService.listar(busca, pageable);
    }

    @PutMapping("/{id}/permissoes")
    public UsuarioAdminResponse alterarPermissoes(@PathVariable Long id,
                                                  @Valid @RequestBody AlterarPermissoesRequest request) {
        return alterarPermissoesUsuarioService.alterar(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        excluirUsuarioService.excluir(id);
    }
}
