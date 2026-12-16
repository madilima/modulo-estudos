package br.com.konecta.service.comunidade;

import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.domain.MembroComunidade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.validator.MembroComunidadeValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class EntrarComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MembroComunidadeValidator membroComunidadeValidator;
    private final MembroComunidadeRepository membroComunidadeRepository;
    private final MontarComunidadeResponseService montarComunidadeResponseService;

    @Transactional
    public ComunidadeResponse entrar(Long comunidadeId) {
        Comunidade comunidade = buscarComunidadeService.buscar(comunidadeId);
        Usuario usuario = usuarioAutenticadoService.get();

        membroComunidadeValidator.validarNaoMembro(comunidadeId, usuario.getId());

        MembroComunidade membro = new MembroComunidade();
        membro.setComunidade(comunidade);
        membro.setUsuario(usuario);
        membro.setDataEntrada(LocalDateTime.now());
        membroComunidadeRepository.save(membro);

        return montarComunidadeResponseService.montar(comunidade, usuario.getId());
    }
}
