package br.com.konecta.controller;

import br.com.konecta.controller.request.EditarPerfilRequest;
import br.com.konecta.controller.request.IncluirUsuarioRequest;
import br.com.konecta.controller.response.ContatoResponse;
import br.com.konecta.controller.response.PerfilResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.controller.response.UsuarioResumoResponse;
import br.com.konecta.service.mensagem.BuscarContatosService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import br.com.konecta.service.usuario.BuscarUsuarioLogadoService;
import br.com.konecta.service.usuario.EditarPerfilService;
import br.com.konecta.service.usuario.IncluirUsuarioService;
import br.com.konecta.service.amizade.ListarAmigosDoPerfilService;
import br.com.konecta.service.post.ListarPostsDoPerfilService;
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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final IncluirUsuarioService incluirUsuarioService;
    private final BuscarUsuarioLogadoService buscarUsuarioLogadoService;
    private final BuscarContatosService buscarContatosService;
    private final BuscarPerfilService buscarPerfilService;
    private final ListarPostsDoPerfilService listarPostsDoPerfilService;
    private final EditarPerfilService editarPerfilService;
    private final ListarAmigosDoPerfilService listarAmigosDoPerfilService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioResponse incluir(@Valid @RequestBody IncluirUsuarioRequest request) {
        return incluirUsuarioService.incluir(request);
    }

    @GetMapping("/me")
    public UsuarioResponse buscarLogado() {
        return buscarUsuarioLogadoService.buscar();
    }

    @PutMapping("/me")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public UsuarioResponse editarPerfil(@Valid @RequestBody EditarPerfilRequest request) {
        return editarPerfilService.editar(request);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public Page<ContatoResponse> buscar(@RequestParam(required = false) String busca,
                                        @PageableDefault(size = 10) Pageable pageable) {
        return buscarContatosService.buscar(busca, pageable);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public PerfilResponse buscarPerfil(@PathVariable Long id) {
        return buscarPerfilService.buscar(id);
    }

    @GetMapping("/{id}/posts")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public Page<PostResponse> postsDoPerfil(@PathVariable Long id, @PageableDefault(size = 10) Pageable pageable) {
        return listarPostsDoPerfilService.listar(id, pageable);
    }

    @GetMapping("/{id}/fotos")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public Page<PostResponse> fotosDoPerfil(@PathVariable Long id, @PageableDefault(size = 12) Pageable pageable) {
        return listarPostsDoPerfilService.listarFotos(id, pageable);
    }

    @GetMapping("/{id}/amigos")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public Page<UsuarioResumoResponse> amigosDoPerfil(@PathVariable Long id,
                                                      @PageableDefault(size = 10) Pageable pageable) {
        return listarAmigosDoPerfilService.listar(id, pageable);
    }
}
