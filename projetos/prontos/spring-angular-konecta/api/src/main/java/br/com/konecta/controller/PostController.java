package br.com.konecta.controller;

import br.com.konecta.controller.request.AlterarVisibilidadeRequest;
import br.com.konecta.controller.request.IncluirComentarioRequest;
import br.com.konecta.controller.request.IncluirPostRequest;
import br.com.konecta.controller.response.ComentarioResponse;
import br.com.konecta.controller.response.PostResponse;
import br.com.konecta.controller.response.TagEmAltaResponse;
import br.com.konecta.service.post.AlterarVisibilidadePostService;
import br.com.konecta.service.post.ComentarPostService;
import br.com.konecta.service.post.CurtirPostService;
import br.com.konecta.service.post.DescurtirPostService;
import br.com.konecta.service.post.ExcluirPostService;
import br.com.konecta.service.post.IncluirPostService;
import br.com.konecta.service.post.ListarFeedService;
import br.com.konecta.service.post.ListarTagsEmAltaService;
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

import java.util.List;

@RestController
@PreAuthorize("hasAuthority('SCOPE_USER')")
@RequestMapping("/posts")
@RequiredArgsConstructor
public class PostController {

    private final IncluirPostService incluirPostService;
    private final ListarFeedService listarFeedService;
    private final CurtirPostService curtirPostService;
    private final DescurtirPostService descurtirPostService;
    private final ComentarPostService comentarPostService;
    private final AlterarVisibilidadePostService alterarVisibilidadePostService;
    private final ExcluirPostService excluirPostService;
    private final ListarTagsEmAltaService listarTagsEmAltaService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PostResponse incluir(@Valid @RequestBody IncluirPostRequest request) {
        return incluirPostService.incluir(request);
    }

    @GetMapping("/feed")
    public Page<PostResponse> feed(@RequestParam(required = false) String tag,
                                   @PageableDefault(size = 10) Pageable pageable) {
        return listarFeedService.listar(tag, pageable);
    }

    @GetMapping("/tags/em-alta")
    public List<TagEmAltaResponse> tagsEmAlta() {
        return listarTagsEmAltaService.listar();
    }

    @PostMapping("/{id}/curtidas")
    public PostResponse curtir(@PathVariable Long id) {
        return curtirPostService.curtir(id);
    }

    @DeleteMapping("/{id}/curtidas")
    public PostResponse descurtir(@PathVariable Long id) {
        return descurtirPostService.descurtir(id);
    }

    @PostMapping("/{id}/comentarios")
    @ResponseStatus(HttpStatus.CREATED)
    public ComentarioResponse comentar(@PathVariable Long id, @Valid @RequestBody IncluirComentarioRequest request) {
        return comentarPostService.comentar(id, request);
    }

    @PutMapping("/{id}/visibilidade")
    public PostResponse alterarVisibilidade(@PathVariable Long id,
                                            @Valid @RequestBody AlterarVisibilidadeRequest request) {
        return alterarVisibilidadePostService.alterar(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        excluirPostService.excluir(id);
    }
}
