package br.com.konecta.service.usuario;

import br.com.konecta.controller.response.UsuarioResponse;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class BuscarUsuarioLogadoService {

    private final UsuarioAutenticadoService usuarioAutenticadoService;

    @Transactional(readOnly = true)
    public UsuarioResponse buscar() {
        return UsuarioMapper.toResponse(usuarioAutenticadoService.get());
    }
}
