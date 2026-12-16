package br.com.konecta.service.mensagem;

import br.com.konecta.controller.request.EnviarMensagemRequest;
import br.com.konecta.controller.response.MensagemResponse;
import br.com.konecta.domain.Mensagem;
import br.com.konecta.domain.Role;
import br.com.konecta.domain.Usuario;
import br.com.konecta.mapper.MensagemMapper;
import br.com.konecta.repository.MensagemRepository;
import br.com.konecta.repository.UsuarioRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.usuario.BuscarPerfilService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class EnviarMensagemService {

    static final String PARA_SI_MESMO = "Você não pode enviar mensagens para si mesmo";

    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final UsuarioRepository usuarioRepository;
    private final MensagemRepository mensagemRepository;

    @Transactional
    public MensagemResponse enviar(Long destinatarioId, EnviarMensagemRequest request) {
        Usuario remetente = usuarioAutenticadoService.get();
        Usuario destinatario = usuarioRepository.findByIdAndRole(destinatarioId, Role.USER)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        BuscarPerfilService.USUARIO_NAO_ENCONTRADO));

        if (remetente.getId().equals(destinatario.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, PARA_SI_MESMO);
        }

        Mensagem mensagem = new Mensagem();
        mensagem.setRemetente(remetente);
        mensagem.setDestinatario(destinatario);
        mensagem.setConteudo(request.getConteudo().trim());
        mensagem.setDataEnvio(LocalDateTime.now());
        mensagemRepository.save(mensagem);

        return MensagemMapper.toResponse(mensagem);
    }
}
