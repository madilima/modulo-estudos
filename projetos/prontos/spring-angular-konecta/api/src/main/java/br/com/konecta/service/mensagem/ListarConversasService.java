package br.com.konecta.service.mensagem;

import br.com.konecta.controller.response.ConversaResponse;
import br.com.konecta.domain.Mensagem;
import br.com.konecta.mapper.MensagemMapper;
import br.com.konecta.mapper.UsuarioMapper;
import br.com.konecta.repository.MensagemRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ListarConversasService {

    private final MensagemRepository mensagemRepository;
    private final UsuarioAutenticadoService usuarioAutenticadoService;

    /** Uma linha por pessoa com quem o usuário já trocou mensagens, a conversa mais recente primeiro. */
    @Transactional(readOnly = true)
    public List<ConversaResponse> listar() {
        Long usuarioId = usuarioAutenticadoService.getId();

        return mensagemRepository.buscarUltimasDasConversas(usuarioId).stream()
                .map(mensagem -> toConversa(mensagem, usuarioId))
                .toList();
    }

    private ConversaResponse toConversa(Mensagem mensagem, Long usuarioId) {
        boolean enviadaPorMim = mensagem.getRemetente().getId().equals(usuarioId);
        return ConversaResponse.builder()
                .amigo(UsuarioMapper.toResumo(enviadaPorMim ? mensagem.getDestinatario() : mensagem.getRemetente()))
                .ultimaMensagem(MensagemMapper.toResponse(mensagem))
                .build();
    }
}
