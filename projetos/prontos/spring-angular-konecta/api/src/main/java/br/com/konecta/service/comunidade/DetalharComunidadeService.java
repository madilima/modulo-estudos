package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DetalharComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MontarComunidadeResponseService montarComunidadeResponseService;

    @Transactional(readOnly = true)
    public ComunidadeResponse detalhar(Long id) {
        return montarComunidadeResponseService.montar(buscarComunidadeService.buscar(id),
                usuarioAutenticadoService.getId());
    }
}
