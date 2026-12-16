package br.com.konecta.service.admin;

import br.com.konecta.domain.Comunidade;
import br.com.konecta.repository.ComentarioRepository;
import br.com.konecta.repository.ComunidadeRepository;
import br.com.konecta.repository.CurtidaRepository;
import br.com.konecta.repository.MembroComunidadeRepository;
import br.com.konecta.repository.PostRepository;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ExcluirComunidadeService {

    private final BuscarComunidadeService buscarComunidadeService;
    private final CurtidaRepository curtidaRepository;
    private final ComentarioRepository comentarioRepository;
    private final PostRepository postRepository;
    private final MembroComunidadeRepository membroComunidadeRepository;
    private final ComunidadeRepository comunidadeRepository;

    /** Apaga a comunidade com os posts (e as curtidas e comentários deles) e os membros. */
    @Transactional
    public void excluir(Long id) {
        Comunidade comunidade = buscarComunidadeService.buscar(id);

        curtidaRepository.deleteByPostComunidadeId(id);
        comentarioRepository.deleteByPostComunidadeId(id);
        postRepository.deleteByComunidadeId(id);
        membroComunidadeRepository.deleteByComunidadeId(id);
        comunidadeRepository.delete(comunidade);
    }
}
