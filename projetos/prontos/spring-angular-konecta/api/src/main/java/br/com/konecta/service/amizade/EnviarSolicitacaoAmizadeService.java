package br.com.konecta.service.amizade;

import br.com.konecta.domain.Amizade;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.StatusAmizade;
import br.com.konecta.domain.Usuario;
import br.com.konecta.repository.AmizadeRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import br.com.konecta.validator.PermissaoValidator;
import br.com.konecta.validator.SolicitacaoAmizadeValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class EnviarSolicitacaoAmizadeService {

    private final AmizadeRepository amizadeRepository;
    private final UsuarioRepository usuarioRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final PermissaoValidator permissaoValidator;
    private final SolicitacaoAmizadeValidator solicitacaoAmizadeValidator;

    @Transactional
    public void enviar(Long destinatarioId) {
        Usuario solicitante = usuarioAutenticadoService.get();

        permissaoValidator.validarSolicitarAmizade(solicitante);
        solicitacaoAmizadeValidator.validarDestinatario(solicitante.getId(), destinatarioId);

        Usuario destinatario = usuarioRepository.findByIdAndRole(destinatarioId, Role.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        BuscarPerfilService.USUARIO_NAO_ENCONTRADO));

        solicitacaoAmizadeValidator.validarVinculo(solicitante.getId(), destinatarioId);

        Amizade amizade = new Amizade();
        amizade.setSolicitante(solicitante);
        amizade.setDestinatario(destinatario);
        amizade.setStatus(StatusAmizade.PENDENTE);
        amizade.setDataSolicitacao(LocalDateTime.now());
        amizadeRepository.save(amizade);
    }
}
