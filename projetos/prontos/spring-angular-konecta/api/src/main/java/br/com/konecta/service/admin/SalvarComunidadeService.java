package br.com.konecta.service.admin;

import br.com.konecta.controller.request.SalvarComunidadeRequest;
import br.com.konecta.controller.response.ComunidadeResponse;
import br.com.konecta.domain.Comunidade;
import br.com.konecta.mapper.ComunidadeMapper;
import br.com.konecta.repository.ComunidadeRepository;
import br.com.konecta.service.auth.UsuarioAutenticadoService;
import br.com.konecta.service.comunidade.BuscarComunidadeService;
import br.com.konecta.service.comunidade.MontarComunidadeResponseService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/** Cria e edita comunidades (nome, descrição, foto e capa). Só o admin. */
@Service
@RequiredArgsConstructor
public class SalvarComunidadeService {

    private final ComunidadeRepository comunidadeRepository;
    private final BuscarComunidadeService buscarComunidadeService;
    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final MontarComunidadeResponseService montarComunidadeResponseService;

    @Transactional
    public ComunidadeResponse incluir(SalvarComunidadeRequest request) {
        Comunidade comunidade = ComunidadeMapper.toEntity(request);
        comunidade.setDataCriacao(LocalDateTime.now());

        comunidadeRepository.save(comunidade);

        return montarComunidadeResponseService.montar(comunidade, usuarioAutenticadoService.getId());
    }

    @Transactional
    public ComunidadeResponse editar(Long id, SalvarComunidadeRequest request) {
        Comunidade comunidade = buscarComunidadeService.buscar(id);

        ComunidadeMapper.atualizar(comunidade, request);
        comunidadeRepository.save(comunidade);

        return montarComunidadeResponseService.montar(comunidade, usuarioAutenticadoService.getId());
    }
}
