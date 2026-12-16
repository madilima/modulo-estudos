package br.com.konecta.service.post;

import br.com.konecta.controller.response.TagEmAltaResponse;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ListarTagsEmAltaService {

    static final int LIMITE = 8;

    private final PostRepository postRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional(readOnly = true)
    public List<TagEmAltaResponse> listar() {
        Long usuarioId = usuarioAutenticadoService.getId();
        return postRepository.buscarTagsEmAlta(usuarioId, StatusAmizade.ACEITA, PageRequest.of(0, LIMITE));
    }
}
