package br.com.konecta.repository;

import br.com.konecta.domain.Curtida;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CurtidaRepository extends JpaRepository<Curtida, Long> {

    boolean existsByPostIdAndUsuarioId(Long postId, Long usuarioId);

    long countByPostId(Long postId);

    void deleteByPostIdAndUsuarioId(Long postId, Long usuarioId);

    void deleteByUsuarioId(Long usuarioId);

    void deleteByPostAutorId(Long autorId);

    void deleteByPostComunidadeId(Long comunidadeId);
}
